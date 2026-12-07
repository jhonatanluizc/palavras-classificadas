(function () {
  const repository = new App.SentenceRepository([App.curatedSentences, App.bosqueSentences]);
  const player = new App.Player(new App.ProgressStore());
  const viewModel = new App.ExerciseViewModel(repository, player);
  new App.ExerciseView(viewModel, document);
  viewModel.nextSentence();
})();
