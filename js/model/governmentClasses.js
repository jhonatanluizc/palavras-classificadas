window.App = window.App || {};

// Model: as preposições possíveis em cada lacuna do exercício de regência.
App.GovernmentClasses = App.createClassCatalog({
  defaultId: 1,
  unit: "lacunas",
  classes: {
    1: { id: 1, key: "1", label: "a", variable: true, cssClass: "c1", hint: "Preposição a (ao, à, aos, às): destino, objeto indireto…" },
    2: { id: 2, key: "2", label: "de", variable: true, cssClass: "c2", hint: "Preposição de (do, da, dos, das): origem, assunto, posse…" },
    3: { id: 3, key: "3", label: "em", variable: true, cssClass: "c3", hint: "Preposição em (no, na, nos, nas): lugar, base, confiança…" },
    4: { id: 4, key: "4", label: "com", variable: true, cssClass: "c4", hint: "Preposição com: companhia, relação, instrumento" },
    5: { id: 5, key: "5", label: "para", variable: true, cssClass: "c5", hint: "Preposição para: destino, finalidade" },
    6: { id: 6, key: "6", label: "por", variable: true, cssClass: "c6", hint: "Preposição por (pelo, pela…): causa, favor, agente" },
    7: { id: 7, key: "7", label: "sobre", variable: true, cssClass: "c7", hint: "Preposição sobre: assunto" },
    8: { id: 8, key: "8", label: "Sem preposição", variable: true, cssClass: "c8", hint: "Complemento direto: o termo vem sem preposição" }
  }
});
