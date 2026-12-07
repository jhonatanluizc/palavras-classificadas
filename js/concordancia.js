(function () {
  const repository = new App.SentenceRepository([App.agreementSentences]);
  const player = new App.Player(new App.ProgressStore("concordancia.v1"));
  const viewModel = new App.ExerciseViewModel(repository, player, App.AgreementClasses);
  new App.ExerciseView(viewModel, document);
  viewModel.nextSentence();
})();
