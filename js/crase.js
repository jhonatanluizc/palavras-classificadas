(function () {
  const repository = new App.SentenceRepository([App.craseSentences]);
  const player = new App.Player(new App.ProgressStore("crase.v1"));
  const viewModel = new App.ExerciseViewModel(repository, player, App.CraseClasses);
  new App.ExerciseView(viewModel, document);
  viewModel.nextSentence();
})();
