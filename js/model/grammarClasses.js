window.App = window.App || {};

// Model: classes gramaticais (dados puros, sem DOM).
App.GrammarClasses = (function () {
  const ERASER_ID = 0;

  const ALL = {
    1: { id: 1, key: "1", label: "Substantivo", variable: true, cssClass: "c1", hint: "Nomeia seres, lugares, coisas, sentimentos" },
    2: { id: 2, key: "2", label: "Adjetivo", variable: true, cssClass: "c2", hint: "Caracteriza o substantivo" },
    3: { id: 3, key: "3", label: "Artigo", variable: true, cssClass: "c3", hint: "o, a, os, as, um, uma…" },
    4: { id: 4, key: "4", label: "Numeral", variable: true, cssClass: "c4", hint: "Quantidade ou ordem" },
    5: { id: 5, key: "5", label: "Pronome", variable: true, cssClass: "c5", hint: "Substitui ou acompanha o substantivo" },
    6: { id: 6, key: "6", label: "Verbo", variable: true, cssClass: "c6", hint: "Ação, estado ou fenômeno" },
    7: { id: 7, key: "7", label: "Advérbio", variable: false, cssClass: "c7", hint: "Modifica verbo, adjetivo ou advérbio" },
    8: { id: 8, key: "8", label: "Preposição", variable: false, cssClass: "c8", hint: "Liga termos: de, em, com, para…" },
    9: { id: 9, key: "9", label: "Conjunção", variable: false, cssClass: "c9", hint: "Liga orações ou palavras: e, mas, que…" },
    10: { id: 10, key: "0", label: "Interjeição", variable: false, cssClass: "c10", hint: "Expressa emoção: ufa, oba, ai!" },
    [ERASER_ID]: { id: ERASER_ID, key: "E", label: "Borracha", variable: false, cssClass: "eraser", hint: "Remove a marcação" }
  };

  return {
    ERASER_ID,
    DEFAULT_ID: 1,
    get: (id) => ALL[id],
    list: () => Object.values(ALL),
    byKey: (key) => Object.values(ALL).find((c) => c.key === key.toUpperCase())
  };
})();
