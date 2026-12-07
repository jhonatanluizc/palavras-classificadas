window.App = window.App || {};

// Model: converte frases escritas à mão em tokens do jogo.
// A lacuna vem entre chaves, com a grafia correta e uma explicação opcional:
//   {à|Fui a + a escola}   com crase (começa com à/À)
//   {a|Antes de verbo}     sem crase
//   {à/a|Uso facultativo}  aceita as duas grafias
// Cada lacuna vira [palavra, classe, nota, colado, variantes, classes aceitas].
// As variantes exibem a grafia conforme a escolha (1 = com crase, 2 = sem crase).
App.CraseSentenceParser = (function () {
  const WITH_CRASE = 1;
  const WITHOUT_CRASE = 2;
  const PIECE = /\{[^}]+\}|[\p{L}\p{N}][\p{L}\p{N}'’-]*|\S/gu;

  function gap(raw, glued) {
    const [spellingText, ...noteParts] = raw.slice(1, -1).split("|");
    const note = noteParts.join("|").trim();
    const spellings = spellingText.split("/");
    const forms = spellings.map((spelling) => {
      const first = spelling[0];
      const withCrase = first === "à" || first === "À";
      const upper = first === "À" || first === "A";
      return {
        spelling,
        classId: withCrase ? WITH_CRASE : WITHOUT_CRASE,
        plain: (upper ? "A" : "a") + spelling.slice(1),
        crased: (upper ? "À" : "à") + spelling.slice(1)
      };
    });
    if (
      forms.length > 2 ||
      forms.some((form) => form.plain !== forms[0].plain) ||
      (forms.length === 2 && forms[0].classId === forms[1].classId)
    ) {
      throw new Error(`Invalid crase alternatives: ${spellingText}`);
    }
    const { spelling, classId, plain, crased } = forms[0];
    return [
      classId === WITH_CRASE ? plain : spelling,
      classId,
      note,
      glued,
      { [WITH_CRASE]: crased, [WITHOUT_CRASE]: plain },
      [...new Set(forms.map((form) => form.classId))]
    ];
  }

  function parse(text) {
    const tokens = [];
    let cursor = 0;
    let previousWasWord = false;
    for (const match of text.matchAll(PIECE)) {
      const piece = match[0];
      const glued = previousWasWord && match.index === cursor;
      const isWord = /^[\p{L}\p{N}{]/u.test(piece);
      tokens.push(piece[0] === "{" ? gap(piece, glued) : [piece, 0, "", isWord && glued]);
      previousWasWord = isWord;
      cursor = match.index + piece.length;
    }
    return tokens;
  }

  return { parse, parseAll: (texts) => texts.map(parse) };
})();
