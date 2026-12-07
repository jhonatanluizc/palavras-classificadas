window.App = window.App || {};

// Model: converte frases de regência escritas à mão em tokens do jogo.
// A lacuna cobre a preposição (e o artigo ou pronome que se junta a ela, se houver):
//   {a|...}          preposição a, sem artigo           {a+o|...}   a + o  → "ao"
//   {de+a|...}       de + a → "da"                      {-+o|...}   sem preposição, fica só "o"
//   {a/para+o|...}   aceita as duas respostas (a primeira aparece no gabarito)
// Preposições: a, de, em, com, para, por, sobre e - (sem preposição).
// Cada lacuna vira [palavra, classe, nota, colado, variantes, classes aceitas].
// As variantes mostram a preposição já contraída com o artigo, conforme a escolha do aluno.
App.GovernmentSentenceParser = (function () {
  const PREPOSITIONS = { a: 1, de: 2, em: 3, com: 4, para: 5, por: 6, sobre: 7, "-": 8 };
  const NAMES = { 1: "a", 2: "de", 3: "em", 4: "com", 5: "para", 6: "por", 7: "sobre", 8: "-" };
  const ARTICLE = /^(o|a|os|as)$/;
  const INDEFINITE = /^(um|uma|uns|umas)$/;
  const CONTRACTS = /^(este|esta|estes|estas|esse|essa|esses|essas|aquele|aquela|aqueles|aquelas|isto|isso|aquilo|ele|ela|eles|elas)$/;
  const PIECE = /\{[^}]+\}|[\p{L}\p{N}][\p{L}\p{N}'’-]*|\S/gu;

  function combine(preposition, word) {
    if (preposition === "-") return word || "∅";
    if (!word) return preposition;
    if (preposition === "a") {
      if (ARTICLE.test(word)) return word === "o" ? "ao" : word === "os" ? "aos" : word === "a" ? "à" : "às";
      return /^aquel|^aquil/.test(word) ? `à${word.slice(1)}` : `a ${word}`;
    }
    if (preposition === "de") return ARTICLE.test(word) || CONTRACTS.test(word) ? `d${word}` : `de ${word}`;
    if (preposition === "em") return ARTICLE.test(word) || INDEFINITE.test(word) || CONTRACTS.test(word) ? `n${word}` : `em ${word}`;
    if (preposition === "por" && ARTICLE.test(word)) return `pel${word}`;
    return `${preposition} ${word}`;
  }

  function gap(raw, glued) {
    const [head, ...noteParts] = raw.slice(1, -1).split("|");
    const note = noteParts.join("|").trim();
    const [prepositionText, word = ""] = head.split("+");
    const accepted = prepositionText.split("/").map((name) => PREPOSITIONS[name]);
    if (accepted.some((id) => !id) || (prepositionText === "-" && !word)) throw new Error(`Invalid preposition: ${head}`);
    const variants = {};
    Object.entries(NAMES).forEach(([id, name]) => (variants[id] = combine(name, word)));
    return [word ? `___ ${word}` : "___", accepted[0], note, glued, variants, accepted];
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
