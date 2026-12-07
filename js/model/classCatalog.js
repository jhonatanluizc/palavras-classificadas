window.App = window.App || {};

// Model: fábrica de catálogos de classes (dados puros, sem DOM). Cada página
// (classes gramaticais, crase…) define o seu e reaproveita ViewModel e View.
App.createClassCatalog = function ({ classes, defaultId, unit }) {
  const ERASER_ID = 0;
  const all = {
    ...classes,
    [ERASER_ID]: { id: ERASER_ID, key: "E", label: "Borracha", variable: false, cssClass: "eraser", hint: "Remove a marcação" }
  };

  return {
    ERASER_ID,
    DEFAULT_ID: defaultId,
    unit,
    get: (id) => all[id],
    list: () => Object.values(all),
    byKey: (key) => Object.values(all).find((c) => c.key === key.toUpperCase())
  };
};
