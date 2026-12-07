(function () {
  const repository = new App.SentenceRepository([App.accentSentences]);
  const player = new App.Player(new App.ProgressStore("acentuacao.v1"));
  const viewModel = new App.ExerciseViewModel(repository, player, App.AccentClasses);
  new App.ExerciseView(viewModel, document);
  viewModel.nextSentence();
})();
