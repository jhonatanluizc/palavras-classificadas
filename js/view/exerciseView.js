window.App = window.App || {};

// View: renderiza o ViewModel no DOM e encaminha eventos para ele.
App.ExerciseView = class ExerciseView {
  constructor(viewModel, doc) {
    this._vm = viewModel;
    this._doc = doc;
    const $ = (id) => doc.getElementById(id);
    this._els = {
      board: $("board"),
      varPills: $("var-pills"),
      invPills: $("inv-pills"),
      toolPills: $("tool-pills"),
      brush: $("brush"),
      progressFill: $("progress-fill"),
      progressText: $("progress-text"),
      result: $("result"),
      primary: $("btn-primary"),
      hint: $("btn-hint"),
      streak: $("streak"),
      streakValue: $("streak-value"),
      levelBadge: $("level-badge"),
      levelText: $("level-text"),
      xpText: $("xp-text"),
      xpFill: $("xp-fill"),
      toasts: $("toasts"),
      confetti: $("confetti"),
      dialog: $("badges-dialog"),
      dialogStats: $("dialog-stats"),
      badgesList: $("badges-list")
    };
    this._chips = new Map();
    this._renderedResult = null;

    this._buildPalette();
    $("btn-hint").onclick = () => viewModel.useHint();
    $("btn-clear").onclick = () => viewModel.clearMarks();
    $("btn-skip").onclick = () => viewModel.nextSentence();
    $("btn-primary").onclick = () => viewModel.primaryAction();
    $("btn-badges").onclick = () => this._openBadges();
    $("btn-close-badges").onclick = () => this._els.dialog.close();
    this._els.dialog.addEventListener("click", (e) => {
      if (e.target === this._els.dialog) this._els.dialog.close();
    });
    doc.addEventListener("keydown", (e) => this._onKey(e));
    viewModel.subscribe((vm, event) => this.render(event));
  }

  _el(tag, className, text) {
    const node = this._doc.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  _buildPalette() {
    const classes = this._vm.classes;
    classes.list().forEach((info) => {
      const chip = this._el("button", `chip ${info.cssClass}`);
      chip.type = "button";
      chip.title = info.hint;
      chip.append(this._el("kbd", "", info.key), this._el("span", "", info.label));
      chip.onclick = () => this._vm.selectClass(info.id);
      this._chips.set(info.id, chip);
      const group = info.id === classes.ERASER_ID ? this._els.toolPills : info.variable ? this._els.varPills : this._els.invPills;
      group.appendChild(chip);
    });
  }

  _onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || this._els.dialog.open) return;
    const key = e.key;
    if (key === "Enter") {
      if (e.target.tagName === "BUTTON") return;
      e.preventDefault();
      this._vm.primaryAction();
      return;
    }
    if (key.toLowerCase() === "h") return this._vm.useHint();
    const info = key.length === 1 && this._vm.classes.byKey(key);
    if (info) this._vm.selectClass(info.id);
  }

  render(event) {
    const vm = this._vm;
    const els = this._els;

    this._chips.forEach((chip, id) => chip.classList.toggle("active", id === vm.selectedClassId));
    const brush = vm.selectedClass;
    els.brush.className = `brush ${brush.cssClass}`;
    els.brush.textContent = brush.id === vm.classes.ERASER_ID ? "🧽 Borracha" : `🖌 ${brush.label}`;

    this._renderPlayer(event);
    this._renderBoard();

    const progress = vm.progress;
    els.progressFill.style.width = `${progress.percent}%`;
    els.progressText.textContent = `${progress.marked} de ${progress.total} ${vm.classes.unit} marcadas`;

    els.primary.textContent = vm.checked ? "Próxima frase →" : "Conferir ✓";
    els.primary.disabled = !vm.checked && !vm.canCheck;
    els.hint.disabled = !vm.canHint;

    this._renderResult();
    if (event === "checked") this._celebrate();
  }

  _renderPlayer(event) {
    const p = this._vm.player;
    const els = this._els;
    els.levelBadge.textContent = p.level;
    els.levelText.textContent = p.level;
    els.xpText.textContent = `${p.xpIntoLevel} / ${p.xpLevelSize} XP`;
    els.xpFill.style.width = `${Math.round(p.levelProgress * 100)}%`;
    els.streakValue.textContent = p.streak;
    els.streak.classList.toggle("hot", p.streak >= 3);
    if (event === "checked") {
      els.streak.classList.remove("bump");
      void els.streak.offsetWidth;
      els.streak.classList.add("bump");
    }
  }

  _renderBoard() {
    const board = this._els.board;
    board.replaceChildren();
    const OPENING = new Set(["«", "“", "(", "¿", "¡"]);
    const PUNCTUATION = /^[^\p{L}\p{N}]+$/u;
    let chunk = null; // palavra + pontuação/contração coladas: nunca quebram em linhas diferentes
    let pendingOpen = [];

    const startChunk = () => {
      chunk = this._el("span", "chunk");
      board.appendChild(chunk);
      pendingOpen.forEach((p) => chunk.appendChild(p));
      pendingOpen = [];
    };

    this._vm.tokens.forEach((t) => {
      if (!t.markable) {
        // Palavra sem marcação (ex.: o contexto da frase de crase) vira texto comum.
        if (!PUNCTUATION.test(t.word)) {
          if (!t.glued || !chunk) startChunk();
          chunk.appendChild(this._el("span", "plain", t.word));
          return;
        }
        const punct = this._el("span", "punct", t.word);
        if (OPENING.has(t.word)) {
          punct.classList.add("open");
          pendingOpen.push(punct);
        } else {
          if (!chunk) startChunk();
          chunk.appendChild(punct);
        }
        return;
      }
      const btn = this._el(
        "button",
        ["token", t.cssClass, t.glued ? "glued" : "", t.status, t.justMarked ? "pop" : ""].filter(Boolean).join(" ")
      );
      btn.type = "button";
      btn.append(this._el("span", "word", t.word));
      if (t.expected) btn.append(this._el("span", `tag ${t.expected.cssClass}`, t.expected.label));
      if (t.note && this._vm.checked) btn.title = t.note;
      btn.onclick = () => this._vm.markToken(t.index);
      if (!t.glued || !chunk) startChunk();
      chunk.appendChild(btn);
    });
  }

  _renderResult() {
    const summary = this._vm.summary;
    const box = this._els.result;
    if (!summary) {
      box.hidden = true;
      this._renderedResult = null;
      return;
    }
    if (this._renderedResult === this._vm.result) return;
    this._renderedResult = this._vm.result;

    box.hidden = false;
    box.className = `result stars-${summary.stars}`;
    box.replaceChildren();

    const stars = this._el("div", "stars");
    for (let i = 0; i < 3; i++) stars.append(this._el("span", i < summary.stars ? "star on" : "star", "★"));

    const head = this._el("div", "result-head");
    const titles = this._el("div");
    titles.append(this._el("h3", "", summary.title), this._el("p", "", `${summary.hits} de ${summary.total} acertos` + (summary.hints ? ` • ${summary.hints} dica(s)` : "")));
    head.append(stars, titles);

    const rewards = this._el("div", "rewards");
    const r = summary.reward;
    if (r) {
      rewards.append(this._el("span", "reward xp", `+${r.xp} XP`));
      if (r.bonus) rewards.append(this._el("span", "reward bonus", `🎯 Bônus perfeito +${r.bonus}`));
      if (r.streak >= 2) rewards.append(this._el("span", "reward streak", `🔥 Sequência x${r.streak}`));
      if (r.levelUp) rewards.append(this._el("span", "reward level", `⬆ Nível ${r.level}!`));
    } else {
      rewards.append(this._el("span", "reward muted", "Repetição: sem XP desta vez"));
    }
    box.append(head, rewards);

    if (summary.errors.length) {
      const list = this._el("ul", "errors");
      summary.errors.forEach((e) => {
        const li = this._el("li");
        li.append(
          this._el("strong", "", e.word),
          " — você marcou ",
          this._el("em", "", e.chosenLabel),
          ", era ",
          this._el("span", `mini ${e.expected.cssClass}`, e.expected.label),
          this._el("small", "", e.note)
        );
        list.appendChild(li);
      });
      box.append(this._el("div", "errors-title", `Revise estas ${this._vm.classes.unit}:`), list);
    }
  }

  _celebrate() {
    const r = this._vm.reward;
    if (!r) return;
    if (r.stars === 3) this._confetti();
    if (r.levelUp) this._toast("⬆", `Subiu para o nível ${r.level}!`, "Continue assim");
    r.newBadges.forEach((b) => this._toast(b.icon, `Conquista: ${b.title}`, b.desc));
  }

  _toast(icon, title, text) {
    const toast = this._el("div", "toast");
    const body = this._el("div");
    body.append(this._el("b", "", title), this._el("span", "", text));
    toast.append(this._el("span", "toast-icon", icon), body);
    this._els.toasts.appendChild(toast);
    setTimeout(() => toast.classList.add("out"), 3600);
    setTimeout(() => toast.remove(), 4100);
  }

  _confetti() {
    const colors = ["#f5b8f5", "#99f6f6", "#a3f77b", "#f7e36b", "#f7c391", "#b8b5f7", "#f26bd8"];
    const box = this._els.confetti;
    for (let i = 0; i < 70; i++) {
      const piece = this._el("i");
      piece.style.setProperty("--x", `${Math.random() * 100}vw`);
      piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 240}px`);
      piece.style.setProperty("--r", `${Math.random() * 720 - 360}deg`);
      piece.style.setProperty("--d", `${1.6 + Math.random() * 1.4}s`);
      piece.style.setProperty("--delay", `${Math.random() * 0.3}s`);
      piece.style.background = colors[i % colors.length];
      box.appendChild(piece);
    }
    setTimeout(() => box.replaceChildren(), 3500);
  }

  _openBadges() {
    const p = this._vm.player;
    const els = this._els;
    els.dialogStats.replaceChildren();
    [
      ["XP total", p.xp],
      ["Frases", p.sentences],
      ["Perfeitas", p.perfects],
      ["Melhor sequência", p.bestStreak]
    ].forEach(([label, value]) => {
      const box = this._el("div", "mini-stat");
      box.append(this._el("b", "", String(value)), this._el("span", "", label));
      els.dialogStats.appendChild(box);
    });

    els.badgesList.replaceChildren();
    this._vm.achievements.forEach((a) => {
      const item = this._el("div", a.unlocked ? "badge on" : "badge");
      const text = this._el("div");
      text.append(this._el("b", "", a.title), this._el("span", "", a.desc));
      item.append(this._el("span", "badge-icon", a.unlocked ? a.icon : "🔒"), text);
      els.badgesList.appendChild(item);
    });
    els.dialog.showModal();
  }
};
