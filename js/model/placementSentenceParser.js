window.App = window.App || {};

// Model: converte frases de colocação pronominal escritas à mão em tokens do jogo.
// A lacuna traz o verbo com o pronome já na posição correta, e a classe é descoberta pela grafia:
//   {me disse|...}      próclise (pronome antes)
//   {disse-me|...}      ênclise (pronome depois, com hífen)
//   {dir-me-ia|...}     mesóclise (pronome no meio, entre dois hífens)
// Cada lacuna vira [verbo (pronome), classe, nota, colado, variantes, classes aceitas].
// As variantes montam o verbo e o pronome de cada jeito, conforme a escolha do aluno.
App.PlacementSentenceParser = (function () {
  const PROCLISIS = 1;
  const ENCLISIS = 2;
  const MESOCLISIS = 3;
  const FUTURE = /^(.*r)(ias|iam|ia|íamos|íeis|ei|ás|á|emos|eis|ão)$/;
  const PIECE = /\{[^}]+\}|[\p{L}\p{N}][\p{L}\p{N}'’-]*|\S/gu;

  function capitalize(text) {
    return text[0].toUpperCase() + text.slice(1);
  }

  function gap(raw, glued) {
    const [spelling, ...noteParts] = raw.slice(1, -1).split("|");
    const note = noteParts.join("|").trim();
    const hyphens = spelling.split("-");
    let verb;
    let pronoun;
    let classId;
    if (hyphens.length === 3) {
      [verb, pronoun] = [hyphens[0] + hyphens[2], hyphens[1]];
      classId = MESOCLISIS;
    } else if (hyphens.length === 2) {
      [verb, pronoun] = hyphens;
      classId = ENCLISIS;
    } else {
      const [first, ...rest] = spelling.split(" ");
      [verb, pronoun] = [rest.join(" "), first];
      classId = PROCLISIS;
    }
    if (!verb || !pronoun) throw new Error(`Invalid placement: ${spelling}`);

    const startsSentence = classId !== PROCLISIS && verb[0] === verb[0].toUpperCase();
    const lowerVerb = startsSentence ? verb[0].toLowerCase() + verb.slice(1) : verb;
    const split = FUTURE.exec(verb) || [null, verb.slice(0, -1), verb.slice(-1)];
    const variants = {
      [PROCLISIS]: startsSentence ? `${capitalize(pronoun)} ${lowerVerb}` : `${pronoun} ${verb}`,
      [ENCLISIS]: `${verb}-${pronoun}`,
      [MESOCLISIS]: `${split[1]}-${pronoun}-${split[2]}`
    };
    return [`${verb} (${pronoun})`, classId, note, glued, variants, [classId]];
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
