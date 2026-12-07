window.App = window.App || {};

// Model: converte frases de concordância escritas à mão em tokens do jogo.
// A palavra a flexionar vem entre chaves, com a forma-base, as formas possíveis e uma explicação opcional:
//   {chegar>S=chegou/P=*chegaram|Sujeito plural}   * marca a forma correta
// Chaves das formas: S singular, P plural, M masculino, F feminino, I invariável.
// Cada palavra vira [forma-base, classe, nota, colado, variantes, classes aceitas].
// Escolhas que não estão entre as formas listadas mantêm a forma-base na tela.
App.AgreementSentenceParser = (function () {
  const KEYS = { S: 1, P: 2, M: 3, F: 4, I: 5 };
  const PIECE = /\{[^}]+\}|[\p{L}\p{N}][\p{L}\p{N}'’-]*|\S/gu;

  function gap(raw, glued) {
    const [head, ...noteParts] = raw.slice(1, -1).split("|");
    const note = noteParts.join("|").trim();
    const [lemma, spec] = head.split(">");
    const variants = {};
    let correct = 0;
    spec.split("/").forEach((part) => {
      const [key, form] = part.split("=");
      const classId = KEYS[key];
      const isCorrect = form.startsWith("*");
      if (!classId || variants[classId]) throw new Error(`Invalid form: ${part}`);
      variants[classId] = isCorrect ? form.slice(1) : form;
      if (isCorrect) correct = classId;
    });
    if (!correct || Object.keys(variants).length < 2) throw new Error(`Invalid agreement gap: ${raw}`);
    return [lemma, correct, note, glued, variants, [correct]];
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
