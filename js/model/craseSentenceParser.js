window.App = window.App || {};

// Model: converte frases escritas à mão em tokens do jogo.
// A lacuna vem entre chaves, com a grafia correta e uma explicação opcional:
//   {à|Fui a + a escola}   com crase (começa com à/À)
//   {a|Antes de verbo}     sem crase
// Cada lacuna vira [palavra, classe, nota, colado, variantes], em que as variantes
// dão a grafia exibida conforme a escolha do aluno (1 = com crase, 2 = sem crase).
App.CraseSentenceParser = (function () {
  const WITH_CRASE = 1;
  const WITHOUT_CRASE = 2;
  const PIECE = /\{[^}]+\}|[\p{L}\p{N}][\p{L}\p{N}'’-]*|\S/gu;

  function gap(raw, glued) {
    const [spelling, ...noteParts] = raw.slice(1, -1).split("|");
    const note = noteParts.join("|").trim();
    const first = spelling[0];
    const withCrase = first === "à" || first === "À";
    const upper = first === "À" || first === "A";
    const plain = (upper ? "A" : "a") + spelling.slice(1);
    const crased = (upper ? "À" : "à") + spelling.slice(1);
    return [
      withCrase ? plain : spelling,
      withCrase ? WITH_CRASE : WITHOUT_CRASE,
      note,
      glued,
      { [WITH_CRASE]: withCrase ? spelling : crased, [WITHOUT_CRASE]: plain }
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
