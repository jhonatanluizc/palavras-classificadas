(function () {
  const repository = new App.SentenceRepository([App.punctuationSentences]);
  const player = new App.Player(new App.ProgressStore("pontuacao.v1"));
  const viewModel = new App.ExerciseViewModel(repository, player, App.PunctuationClasses);
  new App.ExerciseView(viewModel, document);
  viewModel.nextSentence();
})();
