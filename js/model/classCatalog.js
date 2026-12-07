window.App = window.App || {};

// Model: fábrica de catálogos de classes (dados puros, sem DOM). Cada página
// (classes gramaticais, crase, pontuação…) define o seu e reaproveita ViewModel e View.
// "contextual" indica que o gabarito só faz sentido junto da palavra anterior (ex.: pontuação).
App.createClassCatalog = function ({ classes, defaultId, unit, contextual = false }) {
  const ERASER_ID = 0;
  const all = {
    ...classes,
    [ERASER_ID]: { id: ERASER_ID, key: "E", label: "Borracha", variable: false, cssClass: "eraser", hint: "Remove a marcação" }
  };

  return {
    ERASER_ID,
    DEFAULT_ID: defaultId,
    unit,
    contextual,
    get: (id) => all[id],
    list: () => Object.values(all),
    byKey: (key) => Object.values(all).find((c) => c.key === key.toUpperCase())
  };
};
