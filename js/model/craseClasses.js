window.App = window.App || {};

// Model: as duas escolhas possíveis em cada lacuna do exercício de crase.
App.CraseClasses = App.createClassCatalog({
  defaultId: 1,
  unit: "lacunas",
  classes: {
    1: { id: 1, key: "1", label: "Com crase", variable: true, cssClass: "c1", hint: "Preposição a + artigo a (ou aquele, aquela, aquilo): à, às, àquele…" },
    2: { id: 2, key: "2", label: "Sem crase", variable: true, cssClass: "c2", hint: "Só a preposição, só o artigo ou nenhum dos dois: a, as, aquele…" }
  }
});
