window.App = window.App || {};

// ViewModel: estado da tela e comandos. Não conhece o DOM.
App.ExerciseViewModel = class ExerciseViewModel {
  constructor(repository, player, classes = App.GrammarClasses) {
    this._repository = repository;
    this._player = player;
    this.classes = classes;
    this._listeners = [];
    this._sentenceIndex = -1;
    this._exercise = null;
    this._lastMarked = -1;
    this.selectedClassId = classes.DEFAULT_ID;
    this.result = null;
    this.reward = null;
  }

  // Os ouvintes recebem (viewModel, evento) com evento em: "select", "mark", "hint", "clear", "next", "checked".
  subscribe(listener) {
    this._listeners.push(listener);
  }

  _notify(event) {
    this._listeners.forEach((l) => l(this, event));
  }

  get checked() {
    return this._exercise.checked;
  }

  get tokens() {
    return this._exercise.tokens.map((token, index) => {
      const chosen = this._exercise.answers[index];
      const verdict = this.result && this.result.results.find((r) => r.index === index);
      let status = "";
      if (verdict) status = verdict.hinted ? "hinted" : verdict.correct ? "correct" : "wrong";
      else if (this._exercise.hinted.has(index)) status = "hinted";
      return {
        index,
        word: (chosen && token.variants && token.variants[chosen]) || token.word,
        glued: token.glued,
        markable: this._exercise.isMarkable(index),
        cssClass: chosen ? this.classes.get(chosen).cssClass : "",
        justMarked: index === this._lastMarked,
        status,
        expected: verdict && status === "wrong" ? this.classes.get(verdict.expected) : null,
        note: verdict ? verdict.note : ""
      };
    });
  }

  get progress() {
    const total = this._exercise.totalMarkable;
    const marked = this._exercise.markedCount;
    return { marked, total, percent: total ? Math.round((marked / total) * 100) : 0 };
  }

  get selectedClass() {
    return this.classes.get(this.selectedClassId);
  }

  get canCheck() {
    return !this.checked && this._exercise.markedCount > 0;
  }

  get canHint() {
    return !this.checked;
  }

  get player() {
    const p = this._player;
    return {
      level: p.level,
      xp: p.xp,
      xpIntoLevel: p.xp - p.levelStartXp,
      xpLevelSize: p.levelEndXp - p.levelStartXp,
      levelProgress: p.levelProgress,
      streak: p.streak,
      bestStreak: p.bestStreak,
      sentences: p.sentences,
      perfects: p.perfects
    };
  }

  get achievements() {
    return App.Achievements.map((a) => ({ ...a, unlocked: this._player.badges.includes(a.id) }));
  }

  get summary() {
    if (!this.result) return null;
    const errors = this.result.results
      .filter((r) => !r.correct)
      .map((r) => {
        const token = this._exercise.tokens[r.index];
        const shown = (token.variants && token.variants[r.expected]) || r.word;
        const before = this.classes.contextual && r.index > 0 ? this._exercise.tokens[r.index - 1].word : "";
        return {
          word: before ? `${before} ${shown}` : shown,
          chosenLabel: r.chosen ? this.classes.get(r.chosen).label : "Sem marcação",
          expected: this.classes.get(r.expected),
          note: r.note
        };
      });
    const stars = this.reward ? this.reward.stars : this._starsFor(this.result);
    return {
      hits: this.result.hits,
      total: this.result.total,
      hints: this.result.hints,
      stars,
      title: ["Vamos revisar!", "Quase lá!", "Muito bem!", "Perfeito!"][stars],
      reward: this.reward,
      errors
    };
  }

  _starsFor({ hits, total }) {
    const ratio = total ? hits / total : 0;
    return ratio === 1 ? 3 : ratio >= 0.8 ? 2 : ratio >= 0.5 ? 1 : 0;
  }

  selectClass(classId) {
    this.selectedClassId = classId;
    this._notify("select");
  }

  markToken(index) {
    if (!this._exercise.mark(index, this.selectedClassId)) return;
    this._lastMarked = index;
    this._notify("mark");
  }

  useHint() {
    const index = this._exercise.hint();
    if (index === -1) return;
    this._lastMarked = index;
    this._notify("hint");
  }

  nextSentence() {
    const next = this._repository.getRandom(this._sentenceIndex);
    this._sentenceIndex = next.index;
    this._exercise = new App.Exercise(next.tokens);
    this._lastMarked = -1;
    this.result = null;
    this.reward = null;
    this._notify("next");
  }

  clearMarks() {
    this._exercise.clear();
    this._lastMarked = -1;
    this.result = null;
    this.reward = null;
    this._notify("clear");
  }

  checkAnswers() {
    if (!this.canCheck) return;
    this.result = this._exercise.check();
    // XP só na primeira conferência de cada frase.
    if (!this._exercise.rewarded) {
      this._exercise.rewarded = true;
      this.reward = this._player.recordSentence(this.result);
    }
    this._notify("checked");
  }

  primaryAction() {
    if (this.checked) this.nextSentence();
    else this.checkAnswers();
  }
};
