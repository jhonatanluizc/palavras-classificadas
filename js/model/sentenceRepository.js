window.App = window.App || {};

// Model: acesso às frases. Aceita várias fontes no formato
// [palavra, classe (0 = pontuação), nota, colado].
App.SentenceRepository = class SentenceRepository {
  constructor(sources) {
    this._sentences = sources.flat().map((raw) => raw.map(SentenceRepository._toToken));
  }

  static _toToken([word, classId, note, glued]) {
    return { word, classId: classId || null, note: note || "", glued: Boolean(glued) };
  }

  get size() {
    return this._sentences.length;
  }

  getRandom(excludeIndex = -1) {
    let index;
    do {
      index = Math.floor(Math.random() * this._sentences.length);
    } while (index === excludeIndex && this._sentences.length > 1);
    return { index, tokens: this._sentences[index] };
  }
};
