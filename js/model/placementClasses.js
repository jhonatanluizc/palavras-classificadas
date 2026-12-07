window.App = window.App || {};

// Model: as três posições do pronome oblíquo átono em relação ao verbo.
App.PlacementClasses = App.createClassCatalog({
  defaultId: 1,
  unit: "verbos",
  classes: {
    1: { id: 1, key: "1", label: "Próclise", variable: true, cssClass: "c1", hint: "Pronome antes do verbo: me disse" },
    2: { id: 2, key: "2", label: "Ênclise", variable: true, cssClass: "c2", hint: "Pronome depois do verbo: disse-me" },
    3: { id: 3, key: "3", label: "Mesóclise", variable: true, cssClass: "c3", hint: "Pronome no meio do verbo (futuro): dir-me-ia" }
  }
});
