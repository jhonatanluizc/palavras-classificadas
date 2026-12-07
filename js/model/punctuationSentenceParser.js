window.App = window.App || {};

// Model: converte frases de pontuação escritas à mão em tokens do jogo.
// A posição a decidir vem entre chaves, colada à palavra anterior, com o sinal correto
// e uma explicação opcional:
//   {,|Vocativo}          vírgula        {;|...}  ponto e vírgula   {:|...}  dois-pontos
//   {.|...}               ponto final    {?|...}  interrogação      {!|...}  exclamação
//   {…|...}               reticências    {_|...}  sem sinal
//   {,/_|Uso facultativo} aceita as duas respostas (a primeira é a exibida no gabarito)
// O ponto final que encerra a frase já vem pronto na tela, mesmo se escrito como {.|...} no fim.
// Cada posição vira [palavra, classe, nota, colado, variantes, classes aceitas].
// As variantes exibem o sinal conforme a escolha do aluno.
App.PunctuationSentenceParser = (function () {
  const MARKS = { ",": 1, ";": 2, ":": 3, ".": 4, "?": 5, "!": 6, "…": 7, "...": 7, "_": 8 };
  const SHOWN = { 1: ",", 2: ";", 3: ":", 4: ".", 5: "?", 6: "!", 7: "…", 8: "∅" };
  const EMPTY_SLOT = "·";
  const PIECE = /\{[^}]+\}|[\p{L}\p{N}][\p{L}\p{N}'’-]*|\S/gu;

  function gap(raw, glued) {
    const [marksText, ...noteParts] = raw.slice(1, -1).split("|");
    const note = noteParts.join("|").trim();
    const classIds = marksText.split("/").map((mark) => MARKS[mark.trim()]);
    if (classIds.some((id) => !id) || new Set(classIds).size !== classIds.length) {
      throw new Error(`Invalid punctuation: ${marksText}`);
    }
    return [EMPTY_SLOT, classIds[0], note, glued, SHOWN, classIds];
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
    // O ponto final que fecha a frase já vem pronto: não é uma decisão do aluno.
    const last = tokens[tokens.length - 1];
    if (last && last[1] === MARKS["."] && last[5].length === 1) tokens[tokens.length - 1] = [".", 0, "", false];
    return tokens;
  }

  return { parse, parseAll: (texts) => texts.map(parse) };
})();
