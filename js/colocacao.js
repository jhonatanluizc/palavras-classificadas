(function () {
  const repository = new App.SentenceRepository([App.placementSentences]);
  const player = new App.Player(new App.ProgressStore("colocacao.v1"));
  const viewModel = new App.ExerciseViewModel(repository, player, App.PlacementClasses);
  new App.ExerciseView(viewModel, document);
  viewModel.nextSentence();
})();
