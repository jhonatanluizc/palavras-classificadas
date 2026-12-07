window.App = window.App || {};

// Model: converte frases de acentuação escritas à mão em tokens do jogo.
// A palavra a decidir vem entre chaves, com a grafia correta e uma explicação opcional:
//   {café|Oxítona terminada em 'e'}   leva acento (o sinal é descoberto pela grafia)
//   {ideia@3|Ditongo em paroxítona}   sem acento; @3 indica a letra (1, 2, 3…) onde o aluno
//                                     poderia errar. Sem "@", vale a primeira vogal.
// Se a palavra tem cedilha e outro sinal (ação, açúcar), a cedilha já vem pronta e o outro é a decisão.
// Cada palavra vira [palavra sem o sinal, classe, nota, colado, variantes, classes aceitas].
// As variantes exibem a palavra conforme a escolha do aluno.
App.AccentSentenceParser = (function () {
  const ACUTE = 1;
  const CEDILLA = 4;
  const NONE = 5;
  const COMBINING = { 1: "\u0301", 2: "\u0302", 3: "\u0303", 4: "\u0327" };
  const CLASS_OF = { "\u0301": 1, "\u0302": 2, "\u0303": 3, "\u0327": 4 };
  const PIECE = /\{[^}]+\}|[\p{L}\p{N}][\p{L}\p{N}'’-]*|\S/gu;

  function gap(raw, glued) {
    const [spelling, ...noteParts] = raw.slice(1, -1).split("|");
    const note = noteParts.join("|").trim();
    const [text, at] = spelling.split("@");
    const letters = Array.from(text.normalize("NFC"));

    const sites = [];
    letters.forEach((letter, index) => {
      const marks = letter.normalize("NFD").slice(1);
      if (!marks) return;
      if (!CLASS_OF[marks]) throw new Error(`Unsupported mark: ${text}`);
      sites.push({ index, classId: CLASS_OF[marks] });
    });
    const decided = sites.length > 1 ? sites.filter((site) => site.classId !== CEDILLA) : sites;
    if (decided.length > 1 || (sites.length > 1 && decided.length === 0) || (at && decided.length)) {
      throw new Error(`Ambiguous accent: ${text}`);
    }

    let site;
    let classId;
    if (decided.length) {
      ({ index: site, classId } = decided[0]);
    } else {
      classId = NONE;
      site = at ? Number(at) - 1 : letters.findIndex((letter) => /[aeiou]/i.test(letter));
      if (!letters[site]) throw new Error(`Invalid position: ${spelling}`);
    }

    const base = letters[site].normalize("NFD")[0];
    const withLetter = (replacement) => letters.map((l, i) => (i === site ? replacement : l)).join("");
    const plain = withLetter(base);
    const variants = { [NONE]: plain };
    for (let id = ACUTE; id <= CEDILLA; id++) variants[id] = withLetter((base + COMBINING[id]).normalize("NFC"));
    return [plain, classId, note, glued, variants, [classId]];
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
