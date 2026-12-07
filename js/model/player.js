window.App = window.App || {};

// Model: persistência local do progresso.
App.ProgressStore = class ProgressStore {
  constructor(key = "classquest.v1") {
    this._key = key;
  }

  load() {
    try {
      return JSON.parse(localStorage.getItem(this._key)) || {};
    } catch (e) {
      return {};
    }
  }

  save(data) {
    try {
      localStorage.setItem(this._key, JSON.stringify(data));
    } catch (e) {
      /* armazenamento indisponível: o progresso vale só nesta sessão */
    }
  }
};

App.Achievements = [
  { id: "first", icon: "🌱", title: "Primeiros passos", desc: "Confira sua primeira frase", test: (p) => p.sentences >= 1 },
  { id: "perfect", icon: "🎯", title: "Na mosca", desc: "Acerte uma frase sem erros nem dicas", test: (p) => p.perfects >= 1 },
  { id: "streak3", icon: "🔥", title: "Pegando fogo", desc: "3 frases perfeitas seguidas", test: (p) => p.bestStreak >= 3 },
  { id: "streak7", icon: "⚡", title: "Imparável", desc: "7 frases perfeitas seguidas", test: (p) => p.bestStreak >= 7 },
  { id: "s10", icon: "📚", title: "Estudioso", desc: "Complete 10 frases", test: (p) => p.sentences >= 10 },
  { id: "s50", icon: "🏅", title: "Maratonista", desc: "Complete 50 frases", test: (p) => p.sentences >= 50 },
  { id: "lvl5", icon: "👑", title: "Mestre das classes", desc: "Chegue ao nível 5", test: (p) => p.level >= 5 },
  { id: "xp1000", icon: "💎", title: "Mil de XP", desc: "Acumule 1000 XP", test: (p) => p.xp >= 1000 }
];

// Model: XP, nível, sequência e conquistas do jogador.
App.Player = class Player {
  static XP_PER_WORD = 10;

  constructor(store) {
    this._store = store;
    const saved = store.load();
    this.xp = saved.xp || 0;
    this.streak = saved.streak || 0;
    this.bestStreak = saved.bestStreak || 0;
    this.sentences = saved.sentences || 0;
    this.perfects = saved.perfects || 0;
    this.badges = saved.badges || [];
  }

  get level() {
    return Math.floor(Math.sqrt(this.xp / 300)) + 1;
  }

  get levelStartXp() {
    return 300 * (this.level - 1) ** 2;
  }

  get levelEndXp() {
    return 300 * this.level ** 2;
  }

  get levelProgress() {
    return (this.xp - this.levelStartXp) / (this.levelEndXp - this.levelStartXp);
  }

  recordSentence({ hits, total }) {
    const levelBefore = this.level;
    const perfect = total > 0 && hits === total;
    this.sentences++;
    if (perfect) {
      this.perfects++;
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
    } else {
      this.streak = 0;
    }

    const base = hits * Player.XP_PER_WORD;
    const bonus = perfect ? 20 + Math.min(this.streak - 1, 5) * 5 : 0;
    this.xp += base + bonus;

    const newBadges = App.Achievements.filter((a) => !this.badges.includes(a.id) && a.test(this));
    this.badges.push(...newBadges.map((a) => a.id));
    this._save();

    const ratio = total ? hits / total : 0;
    return {
      base,
      bonus,
      xp: base + bonus,
      perfect,
      stars: ratio === 1 ? 3 : ratio >= 0.8 ? 2 : ratio >= 0.5 ? 1 : 0,
      streak: this.streak,
      levelUp: this.level > levelBefore,
      level: this.level,
      newBadges
    };
  }

  _save() {
    this._store.save({
      xp: this.xp,
      streak: this.streak,
      bestStreak: this.bestStreak,
      sentences: this.sentences,
      perfects: this.perfects,
      badges: this.badges
    });
  }
};
