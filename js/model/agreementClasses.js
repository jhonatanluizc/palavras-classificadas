window.App = window.App || {};

// Model: as flexões possíveis em cada palavra do exercício de concordância.
App.AgreementClasses = App.createClassCatalog({
  defaultId: 1,
  unit: "palavras",
  classes: {
    1: { id: 1, key: "1", label: "Singular", variable: true, cssClass: "c1", hint: "Concorda com um só elemento (um verbo ou nome no singular)" },
    2: { id: 2, key: "2", label: "Plural", variable: true, cssClass: "c2", hint: "Concorda com mais de um elemento (verbo ou nome no plural)" },
    3: { id: 3, key: "3", label: "Masculino", variable: true, cssClass: "c3", hint: "Concorda com um substantivo masculino" },
    4: { id: 4, key: "4", label: "Feminino", variable: true, cssClass: "c4", hint: "Concorda com um substantivo feminino" },
    5: { id: 5, key: "5", label: "Invariável", variable: true, cssClass: "c5", hint: "A palavra não varia neste uso" }
  }
});
