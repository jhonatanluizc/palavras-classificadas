window.App = window.App || {};

// Model: uma frase em exercício, as respostas do aluno e as dicas usadas.
App.Exercise = class Exercise {
  constructor(tokens) {
    this.tokens = tokens;
    this.answers = new Array(tokens.length).fill(0);
    this.hinted = new Set();
    this.checked = false;
    this.rewarded = false;
  }

  isMarkable(index) {
    return this.tokens[index].classId !== null;
  }

  get totalMarkable() {
    return this.tokens.filter((t) => t.classId !== null).length;
  }

  get markedCount() {
    return this.tokens.filter((t, i) => t.classId !== null && this.answers[i] !== 0).length;
  }

  mark(index, classId) {
    if (this.checked || !this.isMarkable(index) || this.hinted.has(index)) return false;
    this.answers[index] = classId;
    return true;
  }

  // Preenche a próxima palavra ainda errada ou sem marcação; ela não rende XP.
  hint() {
    if (this.checked) return -1;
    const index = this.tokens.findIndex(
      (t, i) => t.classId !== null && !t.acceptedClassIds.includes(this.answers[i])
    );
    if (index === -1) return -1;
    this.answers[index] = this.tokens[index].classId;
    this.hinted.add(index);
    return index;
  }

  clear() {
    this.answers.fill(0);
    this.hinted.clear();
    this.checked = false;
  }

  check() {
    this.checked = true;
    const results = [];
    this.tokens.forEach((token, index) => {
      if (!this.isMarkable(index)) return;
      results.push({
        index,
        word: token.word,
        chosen: this.answers[index],
        expected: token.classId,
        note: token.note,
        hinted: this.hinted.has(index),
        correct: token.acceptedClassIds.includes(this.answers[index])
      });
    });
    return {
      total: results.length,
      hits: results.filter((r) => r.correct && !r.hinted).length,
      hints: this.hinted.size,
      results
    };
  }
};
