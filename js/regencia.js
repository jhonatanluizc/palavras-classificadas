(function () {
  const repository = new App.SentenceRepository([App.governmentSentences]);
  const player = new App.Player(new App.ProgressStore("regencia.v1"));
  const viewModel = new App.ExerciseViewModel(repository, player, App.GovernmentClasses);
  new App.ExerciseView(viewModel, document);
  viewModel.nextSentence();
})();
