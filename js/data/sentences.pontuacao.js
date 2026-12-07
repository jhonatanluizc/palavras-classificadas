// Frases de pontuação. Cada posição a decidir vem entre chaves, colada à palavra anterior:
//   {,|...} vírgula • {;|...} ponto e vírgula • {:|...} dois-pontos • {.|...} ponto final
//   {?|...} interrogação • {!|...} exclamação • {…|...} reticências • {_|...} sem sinal
// O texto é convertido em tokens por js/model/punctuationSentenceParser.js.
window.App = window.App || {};
App.punctuationSentenceTexts = [
  // ---- Vírgula: vocativo ----
  "Pedro{,|O vocativo (chamamento) é separado por vírgula.} você já fez a lição{?|Pergunta direta termina em ponto de interrogação.}",
  "Venha cá{,|O vocativo no fim da frase também vem depois de vírgula.} meu filho{!|Ordem e chamamento enfático pedem exclamação.}",
  "Obrigada{,|O vocativo (doutor) é separado por vírgula.} doutor{.|Frase declarativa termina em ponto final.}",
  "Meus amigos{,|O vocativo é separado por vírgula.} é hora de começar{!|}",
  "Professora{,|O vocativo é separado por vírgula.} posso sair{?|Pergunta direta termina em ponto de interrogação.}",
  "Não se preocupe{,|O vocativo (querida) fica depois de vírgula.} querida{.|}",
  "Cuidado{,|O vocativo é separado por vírgula.} Pedro{!|Advertência pede exclamação.}",

  // ---- Vírgula: aposto ----
  "Machado de Assis{,|O aposto explicativo (autor de Dom Casmurro) vem entre vírgulas.} autor de Dom Casmurro{,|O aposto explicativo vem entre vírgulas.} nasceu no Rio de Janeiro{.|}",
  "Brasília{,|O aposto explicativo vem entre vírgulas.} capital do Brasil{,|O aposto explicativo vem entre vírgulas.} foi inaugurada em 1960{.|}",
  "Meu irmão{,|O aposto explicativo vem entre vírgulas.} engenheiro{,|O aposto explicativo vem entre vírgulas.} mora em Curitiba{.|}",
  "O Sol{,|O aposto explicativo vem entre vírgulas.} uma estrela{,|O aposto explicativo vem entre vírgulas.} é o centro do sistema solar{.|}",
  "Conheci Ana{,|O aposto explicativo vem entre vírgulas.} a nova diretora{,|O aposto explicativo vem entre vírgulas.} na reunião de ontem{.|}",
  "Ela é bilíngue{,|Expressões explicativas (isto é, ou seja) ficam entre vírgulas.} isto é{,|Expressões explicativas (isto é, ou seja) ficam entre vírgulas.} fala duas línguas{.|}",

  // ---- Vírgula: enumeração ----
  "Comprei pão{,|Itens de uma enumeração são separados por vírgula.} leite{,|Itens de uma enumeração são separados por vírgula.} queijo{_|Antes do 'e' que liga o último item não se usa vírgula.} e café{.|}",
  "Ela estudou matemática{,|Itens de uma enumeração são separados por vírgula.} física{_|Antes do 'e' que liga o último item não se usa vírgula.} e química{.|}",
  "O dia estava quente{,|Itens de uma enumeração são separados por vírgula.} abafado{_|Antes do 'e' que liga o último item não se usa vírgula.} e sem vento{.|}",
  "Trouxe maçãs{,|Itens de uma enumeração são separados por vírgula.} peras{,|Itens de uma enumeração são separados por vírgula.} uvas{_|Antes do 'e' que liga o último item não se usa vírgula.} e laranjas{.|}",
  "Na feira havia frutas{,|Itens de uma enumeração são separados por vírgula.} verduras{,|Itens de uma enumeração são separados por vírgula.} queijos{_|Antes do 'e' que liga o último item não se usa vírgula.} e flores{.|}",
  "Gosto de ler{,|Termos de mesma função em enumeração são separados por vírgula.} escrever{_|Antes do 'e' que liga o último item não se usa vírgula.} e desenhar{.|}",

  // ---- Vírgula: adjunto adverbial e orações deslocadas ----
  "Ontem à noite{,|Adjunto adverbial deslocado para o início costuma ser seguido de vírgula.} choveu muito{.|}",
  "Na semana passada{,|Adjunto adverbial deslocado para o início costuma ser seguido de vírgula.} viajamos para Salvador{.|}",
  "Com muito esforço{,|Adjunto adverbial deslocado para o início costuma ser seguido de vírgula.} ela venceu a prova{.|}",
  "Em minha casa{,|Adjunto adverbial deslocado para o início costuma ser seguido de vírgula.} ninguém fuma{.|}",
  "Quando o sinal tocou{,|Oração subordinada adverbial antes da principal é separada por vírgula.} todos saíram{.|}",
  "Se chover amanhã{,|Oração subordinada adverbial antes da principal é separada por vírgula.} cancelaremos o passeio{.|}",
  "Embora estivesse cansado{,|Oração subordinada adverbial antes da principal é separada por vírgula.} ele terminou o trabalho{.|}",
  "Chegando em casa{,|Oração reduzida deslocada antes da principal é separada por vírgula.} tomei um banho{.|}",
  "Terminado o trabalho{,|Oração reduzida deslocada antes da principal é separada por vírgula.} saímos para jantar{.|}",
  "Ela saiu{_|O verbo não é separado do seu complemento.} de casa cedo{.|}",

  // ---- Vírgula: conjunções e expressões ----
  "Estudei muito{,|Antes de 'mas' (adversativa) usa-se vírgula.} mas não passei{.|}",
  "Queria viajar{,|Antes de 'porém' (adversativa) usa-se vírgula.} porém não tinha dinheiro{.|}",
  "Vamos embora{,|A oração explicativa (pois) vem separada por vírgula.} pois já é tarde{.|}",
  "Penso{,|A conclusiva 'logo' vem separada por vírgula.} logo existo{.|}",
  "Sim{,|'Sim' e 'não' no início da resposta são separados por vírgula.} eu aceito o convite{.|}",
  "Não{,|'Sim' e 'não' no início da resposta são separados por vírgula.} obrigado{.|}",
  "Ai{,|A interjeição é separada por vírgula ou exclamação.} que dor{!|}",

  // ---- Vírgula: orações adjetivas ----
  "Minha avó{,|A oração adjetiva explicativa vem entre vírgulas.} que mora no interior{,|A oração adjetiva explicativa vem entre vírgulas.} faz um bolo delicioso{.|}",
  "Os gatos{,|A oração adjetiva explicativa (vale para todos) vem entre vírgulas.} que são mamíferos{,|A oração adjetiva explicativa vem entre vírgulas.} têm pelos{.|}",
  "Os alunos{_|A oração adjetiva restritiva (só alguns alunos) não leva vírgula.} que estudaram{_|A oração adjetiva restritiva não leva vírgula.} passaram{.|}",
  "O livro{_|A oração adjetiva restritiva não leva vírgula.} que você me emprestou{_|A oração adjetiva restritiva não leva vírgula.} é ótimo{.|}",

  // ---- Vírgula: data, local e verbo omitido ----
  "Recife{,|Vírgula separa o local da data.} 10 de março de 2023{.|}",
  "Rua das Flores{,|Vírgula separa o nome da rua do número.} 120{.|}",

  // ---- Sem sinal: não separar termos essenciais ----
  "A menina{_|Não se separa o sujeito do verbo por vírgula.} de cabelos longos{_|Não se separa o sujeito do verbo por vírgula.} comprou um livro{_|Não se separa o verbo do complemento.} novo{.|}",
  "O professor{_|Não se separa o sujeito do verbo por vírgula.} explicou{_|Não se separa o verbo do complemento.} a matéria{.|}",
  "Meus pais{_|Não se separa o sujeito do verbo por vírgula.} moram{_|Não se separa o verbo do complemento.} em Recife{.|}",
  "Todos os convidados{_|Não se separa o sujeito do verbo por vírgula.} chegaram{_|Não se separa o verbo do complemento.} ao mesmo tempo{.|}",
  "O barulho da rua{_|Não se separa o sujeito do verbo por vírgula.} atrapalhou{_|Não se separa o verbo do complemento.} o sono do bebê{.|}",
  "Eu acho{_|A oração subordinada substantiva (que...) não é separada por vírgula.} que ele já chegou{.|}",
  "Ela disse{_|A oração subordinada substantiva (que...) não é separada por vírgula.} que voltaria{_|Não se separa o verbo do complemento.} amanhã{.|}",
  "É importante{_|A oração subordinada substantiva (que...) não é separada por vírgula.} que todos participem{.|}",
  "Quero{_|A oração subordinada substantiva (que...) não é separada por vírgula.} que você venha{.|}",

  // ---- Ponto e vírgula ----
  "Uns gostam de praia{;|O ponto e vírgula separa ideias contrastantes ou paralelas.} outros preferem a montanha{.|}",
  "O trânsito estava parado{;|Antes de conjunção conclusiva (portanto, logo) usa-se ponto e vírgula.} portanto{,|A conjunção conclusiva no meio da oração fica entre vírgulas ou seguida de vírgula.} chegamos atrasados{.|}",
  "Estudou a noite toda{;|Antes de conjunção adversativa deslocada (no entanto, todavia) usa-se ponto e vírgula.} no entanto{,|A conjunção adversativa deslocada é seguida de vírgula.} não passou{.|}",
  "A casa era pequena{;|O ponto e vírgula separa orações paralelas.} o quintal{,|A vírgula marca a omissão do verbo 'era' (zeugma).} enorme{.|}",
  "Eu gosto de café{;|O ponto e vírgula separa orações paralelas.} ela{,|A vírgula marca a omissão do verbo 'gosta' (zeugma).} de chá{.|}",
  "O primeiro lugar ficou com Rita{;|O ponto e vírgula separa os itens de uma enumeração de orações.} o segundo{,|A vírgula marca a omissão do verbo.} com João{;|O ponto e vírgula separa os itens de uma enumeração de orações.} o terceiro{,|A vírgula marca a omissão do verbo.} com Lúcia{.|}",
  "Chegou cansado{;|O ponto e vírgula separa a ideia seguinte, introduzida por expressão de contraste.} mesmo assim{,|A expressão de contraste deslocada é seguida de vírgula.} ajudou todo mundo{.|}",

  // ---- Dois-pontos ----
  "Ele trouxe três coisas{:|Os dois-pontos introduzem uma enumeração.} pão{,|} leite{_|Antes do 'e' que liga o último item não se usa vírgula.} e café{.|}",
  "Material necessário{:|Os dois-pontos introduzem uma enumeração.} caderno{,|} lápis{_|Antes do 'e' que liga o último item não se usa vírgula.} e borracha{.|}",
  "Os pontos cardeais são quatro{:|Os dois-pontos introduzem uma enumeração.} norte{,|} sul{,|} leste{_|Antes do 'e' que liga o último item não se usa vírgula.} e oeste{.|}",
  "Os convidados eram{_|Não se usam dois-pontos entre o verbo e o seu complemento.} Ana{,|} Pedro{_|Antes do 'e' que liga o último item não se usa vírgula.} e Rita{.|}",
  "Só existe um caminho{:|Os dois-pontos introduzem uma explicação ou esclarecimento.} a persistência{.|}",
  "O médico foi claro{:|Os dois-pontos introduzem uma explicação ou esclarecimento.} é preciso repousar{.|}",
  "Ela perguntou{:|Os dois-pontos introduzem a fala (discurso direto).} “Você vem{?|}”",
  "O pai disse ao filho{:|Os dois-pontos introduzem a fala (discurso direto).} “Estude bastante{!|}”",
  "Prezado senhor{:|Depois do vocativo em cartas e e-mails usam-se dois-pontos.} informamos que sua compra foi enviada{.|}",

  // ---- Ponto final, interrogação e exclamação ----
  "Acordei cedo{.|O ponto final encerra a frase declarativa; a seguinte começa com maiúscula.} Depois fui correr{.|}",
  "Cheguei em casa{.|O ponto final encerra a frase declarativa; a seguinte começa com maiúscula.} Estava exausto{,|Antes de 'mas' (adversativa) usa-se vírgula.} mas feliz{.|}",
  "O filme acabou{.|O ponto final encerra a frase declarativa; a seguinte começa com maiúscula.} Todos aplaudiram{.|}",
  "Choveu a noite inteira{.|O ponto final encerra a frase declarativa; a seguinte começa com maiúscula.} De manhã{,|Adjunto adverbial deslocado para o início costuma ser seguido de vírgula.} o céu estava limpo{.|}",
  "Que horas são{?|Pergunta direta termina em ponto de interrogação.} Já estou atrasado{.|}",
  "Você viu meu celular{?|Pergunta direta termina em ponto de interrogação.} Deixei aqui na mesa{.|}",
  "Quem foi que ligou{?|Pergunta direta termina em ponto de interrogação.} Ninguém atendeu{.|}",
  "Onde você mora{?|Pergunta direta termina em ponto de interrogação.} Em Fortaleza{.|}",
  "Ele perguntou se você vem{.|Pergunta indireta termina em ponto final, não em interrogação.} Respondi que sim{.|}",
  "Quero saber quem chegou{.|Pergunta indireta termina em ponto final, não em interrogação.} Ninguém me avisou{.|}",
  "Que dia lindo{!|Exclamação expressa emoção ou admiração.} Vamos à praia{.|}",
  "Socorro{!|Apelo e emoção forte pedem exclamação.} Alguém me ajude{!|}",
  "Parabéns{!|Felicitação pede exclamação.} Você conseguiu{!|}",
  "Cuidado{!|Advertência pede exclamação.} O chão está molhado{.|}",
  "Ufa{!|A interjeição pede exclamação.} Passei na prova{!|}",

  // ---- Reticências ----
  "Era uma vez{…|As reticências marcam suspensão, criando expectativa.} um príncipe muito corajoso{.|}",
  "Bem{…|As reticências indicam hesitação.} acho que vou ficar em casa{.|}",
  "Eu queria dizer{…|As reticências indicam interrupção ou hesitação.} mas não consegui{.|}",
  "Foram à festa{,|Itens de uma enumeração são separados por vírgula.} dançaram{,|Itens de uma enumeração são separados por vírgula.} cantaram{,|Itens de uma enumeração são separados por vírgula.} riram{…|As reticências sugerem que a lista continua, em aberto.}"
];

App.punctuationSentences = App.PunctuationSentenceParser.parseAll(App.punctuationSentenceTexts);
