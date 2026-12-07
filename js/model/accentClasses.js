window.App = window.App || {};

// Model: os acentos e sinais gráficos possíveis em cada palavra do exercício de acentuação.
App.AccentClasses = App.createClassCatalog({
  defaultId: 1,
  unit: "palavras",
  classes: {
    1: { id: 1, key: "1", label: "Agudo (´)", variable: true, cssClass: "c1", hint: "Vogais abertas: á, é, í, ó, ú" },
    2: { id: 2, key: "2", label: "Circunflexo (^)", variable: true, cssClass: "c2", hint: "Vogais fechadas: â, ê, ô" },
    3: { id: 3, key: "3", label: "Til (~)", variable: true, cssClass: "c3", hint: "Vogais nasais: ã, õ" },
    4: { id: 4, key: "4", label: "Cedilha (ç)", variable: true, cssClass: "c4", hint: "ç antes de a, o, u, com som de s" },
    5: { id: 5, key: "5", label: "Sem acento", variable: true, cssClass: "c5", hint: "A palavra não leva acento nem sinal" }
  }
});
