window.App = window.App || {};

// Model: os sinais de pontuação possíveis em cada posição do exercício.
App.PunctuationClasses = App.createClassCatalog({
  defaultId: 1,
  unit: "posições",
  contextual: true,
  classes: {
    1: { id: 1, key: "1", label: "Vírgula (,)", variable: true, cssClass: "c1", hint: "Vocativo, aposto, enumeração, adjunto deslocado, conjunções…" },
    2: { id: 2, key: "2", label: "Ponto e vírgula (;)", variable: true, cssClass: "c2", hint: "Pausa maior que a vírgula: itens longos, ideias contrastantes ou conclusivas" },
    3: { id: 3, key: "3", label: "Dois-pontos (:)", variable: true, cssClass: "c3", hint: "Introduz enumeração, explicação ou fala" },
    4: { id: 4, key: "4", label: "Ponto final (.)", variable: true, cssClass: "c4", hint: "Encerra a frase declarativa (ou a pergunta indireta)" },
    5: { id: 5, key: "5", label: "Interrogação (?)", variable: true, cssClass: "c5", hint: "Encerra a pergunta direta" },
    6: { id: 6, key: "6", label: "Exclamação (!)", variable: true, cssClass: "c6", hint: "Surpresa, ordem, emoção, apelo ou interjeição" },
    7: { id: 7, key: "7", label: "Reticências (…)", variable: true, cssClass: "c7", hint: "Suspensão, hesitação ou ideia em aberto" },
    8: { id: 8, key: "8", label: "Sem sinal", variable: true, cssClass: "c8", hint: "Nenhum sinal: não se separa sujeito de verbo, nem verbo de complemento" }
  }
});
