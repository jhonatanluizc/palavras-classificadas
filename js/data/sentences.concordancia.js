// Frases de concordância verbal e nominal. Cada palavra a flexionar vem entre chaves:
//   {chegar>S=chegou/P=*chegaram|explicação}   * marca a forma correta
// Chaves: S singular • P plural • M masculino • F feminino • I invariável
// O texto é convertido em tokens por js/model/agreementSentenceParser.js.
window.App = window.App || {};
App.agreementSentenceTexts = [
  // ---- Concordância verbal: sujeito simples, composto e posposto ----
  "Os alunos {chegar>S=chegou/P=*chegaram|O verbo concorda com o núcleo do sujeito ('alunos'): plural.} cedo e a professora {sorrir>S=*sorriu/P=sorriram|O núcleo do sujeito ('professora') está no singular.} para eles.",
  "Maria e João {viajar>S=viajou/P=*viajaram|Sujeito composto antes do verbo leva o verbo no plural.} ontem, mas o irmão {ficar>S=*ficou/P=ficaram|O sujeito 'o irmão' é singular.} em casa.",
  "{Chegar>S=Chegou/P=*Chegaram|Sujeito posposto: o verbo concorda com ele ('as encomendas'), no plural.} as encomendas e {faltar>S=faltou/P=*faltaram|O sujeito posposto 'duas caixas' é plural.} duas caixas.",
  "Tanto o filho quanto o pai {gostar>S=gosta/P=*gostam|Sujeito composto: o verbo vai ao plural.} de futebol.",
  "Naquela casa {morar>S=mora/P=*moram|O sujeito posposto 'cinco pessoas' é plural.} cinco pessoas e {sobrar>S=sobrou/P=*sobraram|O sujeito posposto 'poucos quartos' é plural.} poucos quartos.",
  "{Bastar>S=Basta/P=*Bastam|O verbo concorda com o sujeito posposto 'dois minutos'.} dois minutos para resolver, mas {faltar>S=*falta/P=faltam|O sujeito posposto 'coragem' é singular.} coragem.",
  "Dois e dois {ser>S=é/P=*são|Soma de números: o verbo vai ao plural.} quatro.",
  "Ela {vir>S=*vem/P=vêm|No singular, 'vem' não leva acento.} de ônibus e eles {ter>S=tem/P=*têm|Na 3ª pessoa do plural, 'têm' leva circunflexo.} carro.",

  // ---- Concordância verbal: coletivos e expressões ----
  "A multidão {gritar>S=*gritou/P=gritaram|Coletivo no singular ('multidão') pede verbo no singular.} de alegria quando o time {entrar>S=*entrou/P=entraram|O sujeito 'o time' é singular.} em campo.",
  "A turma toda {ir>S=*foi/P=foram|Coletivo no singular ('turma') pede verbo no singular.} ao museu, e os professores {acompanhar>S=acompanhou/P=*acompanharam|O sujeito 'os professores' é plural.} os alunos.",
  "Mais de um aluno {faltar>S=*faltou/P=faltaram|Com 'mais de um', o verbo fica no singular.} ontem, mas menos de dez {faltar>S=faltou/P=*faltaram|Com 'menos de dez' (numeral plural), o verbo vai ao plural.} nesta semana.",
  "Cerca de mil pessoas {assistir>S=assistiu/P=*assistiram|Com 'cerca de', o verbo concorda com o numeral (plural).} ao show, e {sobrar>S=sobrou/P=*sobraram|O sujeito posposto 'poucos ingressos' é plural.} poucos ingressos.",
  "Ela é uma das alunas que mais {estudar>S=estuda/P=*estudam|Em 'uma das... que', o verbo vai ao plural: o sujeito de 'estudam' é 'que' (= as alunas).} na escola.",
  "Os Estados Unidos {ficar>S=fica/P=*ficam|Nome próprio plural com artigo plural pede verbo no plural.} na América do Norte, e o Brasil {ficar>S=*fica/P=ficam|O sujeito 'o Brasil' é singular.} na do Sul.",
  "A gente {ir>S=*vai/P=vão|'A gente' é singular e pede verbo no singular.} ao cinema, e os meninos {querer>S=quer/P=*querem|O sujeito 'os meninos' é plural.} ir também.",

  // ---- Concordância verbal: verbos impessoais ----
  "{Haver>S=*Há/P=Hão|'Haver' no sentido de existir é impessoal: fica no singular.} muitas pessoas na fila, mas ontem {haver>S=*houve/P=houveram|'Haver' no sentido de existir é impessoal: fica no singular.} poucas.",
  "{Fazer>S=*Faz/P=Fazem|'Fazer' indicando tempo decorrido é impessoal: fica no singular.} dois anos que moro aqui e {fazer>S=*fazia/P=faziam|'Fazer' indicando fenômeno da natureza é impessoal: fica no singular.} frio quando cheguei.",
  "{Dever>S=*Deve/P=Devem|O auxiliar acompanha 'haver' impessoal e fica no singular.} haver soluções, e {poder>S=pode/P=*podem|Com 'existir' (verbo pessoal), o auxiliar concorda com o sujeito plural.} existir várias.",
  "Naquela região {existir>S=existe/P=*existem|'Existir' é pessoal: concorda com o sujeito 'muitos rios'.} muitos rios e {haver>S=*há/P=hão|'Haver' no sentido de existir é impessoal: fica no singular.} pouca chuva.",
  "{Parecer>S=*Parece/P=Parecem|O sujeito é a oração 'que...': o verbo fica no singular.} que os alunos {entender>S=entendeu/P=*entenderam|O sujeito 'os alunos' é plural.} a matéria.",

  // ---- Concordância verbal: partícula 'se' e verbo 'ser' ----
  "{Vender>S=Vende-se/P=*Vendem-se|Com 'se' apassivador, o verbo concorda com o sujeito paciente ('casas').} casas nesta rua e {precisar>S=*precisa-se/P=precisam-se|Com verbo que pede preposição ('de'), o 'se' indetermina o sujeito: verbo no singular.} de pedreiros.",
  "{Alugar>S=Aluga-se/P=*Alugam-se|Com 'se' apassivador, o verbo concorda com o sujeito paciente ('salas').} salas comerciais e consertam-se computadores.",
  "{Falar>S=Fala-se/P=*Falam-se|Com 'se' apassivador, o verbo concorda com o sujeito paciente ('várias línguas').} várias línguas nesta cidade.",
  "Hoje {ser>S=é/P=*são|Em datas, 'ser' concorda com o numeral ('dez').} dez de março e já {ser>S=*é/P=são|Com 'uma hora', 'ser' fica no singular.} uma hora da tarde.",
  "{Ser>S=Era/P=*Eram|Com horas, 'ser' concorda com o numeral ('duas horas').} duas horas da tarde quando a aula {terminar>S=*terminou/P=terminaram|O sujeito 'a aula' é singular.}.",

  // ---- Concordância nominal: adjetivos e substantivos ----
  "Os meninos e as meninas {simpático>M=*simpáticos/F=simpáticas|Adjetivo referido a substantivos de gêneros diferentes vai ao masculino plural.} ajudaram na festa.",
  "A camisa e a saia {amarelo>M=amarelos/F=*amarelas|Adjetivo referido a dois substantivos femininos vai ao feminino plural.} custaram pouco.",
  "O livro e a revista {interessante>S=interessante/P=*interessantes|Adjetivo referido a dois substantivos vai ao plural.} chegaram hoje.",
  "A professora e as alunas ficaram {cansado>M=cansados/F=*cansadas|Adjetivo referido a substantivos femininos vai ao feminino plural.}.",
  "Os pais e a avó ficaram {contente>S=contente/P=*contentes|Adjetivo referido a mais de um substantivo vai ao plural.} com a notícia.",
  "As paredes estão {limpo>M=limpos/F=*limpas|O adjetivo concorda com 'paredes' (feminino plural).} e a cozinha está {arrumado>M=arrumado/F=*arrumada|O adjetivo concorda com 'cozinha' (feminino singular).}.",
  "Comprei {meio>M=meio/F=*meia|Como numeral (= metade), 'meio' concorda com o substantivo: meia pizza.} pizza e ela está {meio>I=*meio/F=meia|Como advérbio (= um pouco), 'meio' é invariável.} cansada.",
  "Elas estudaram {bastante>I=*bastante/P=bastantes|Como advérbio (= muito), 'bastante' é invariável.} e fizeram {bastante>S=bastante/P=*bastantes|Como adjetivo, 'bastante' concorda com o substantivo: bastantes exercícios.} exercícios.",
  "Ela estava {muito>I=*muito/F=muita|Como advérbio ('muito cansada'), 'muito' é invariável.} cansada e tinha {muito>M=muito/F=*muita|Como pronome, 'muito' concorda com o substantivo: muita fome.} fome.",
  "Maria sorriu e disse: muito {obrigado>M=obrigado/F=*obrigada|'Obrigado' concorda com quem fala: Maria é mulher.}!",
  "Seguem {anexo>S=anexo/P=*anexos|'Anexo' concorda com o substantivo a que se refere ('documentos').} os documentos, e a planilha {anexo>M=anexo/F=*anexa|'Anexo' concorda com o substantivo a que se refere ('planilha').} também.",
  "Os impostos estão {incluso>S=incluso/P=*inclusos|'Incluso' concorda com o substantivo ('impostos').} no preço e a taxa está {incluso>M=incluso/F=*inclusa|'Incluso' concorda com o substantivo ('taxa').} também.",
  "Elas {mesmo>M=mesmos/F=*mesmas|Em 'elas mesmas', 'mesmo' concorda com o pronome (feminino plural).} fizeram o bolo.",
  "Elas ficaram {só>S=só/P=*sós|Como adjetivo (= sozinhas), 'só' concorda com o sujeito: sós.} em casa.",
  "Hoje há {menos>I=*menos/F=menas|'Menos' é sempre invariável: não existe 'menas'.} gente na rua.",
  "É {necessário>M=*necessário/F=necessária|Sem artigo ou determinante, 'necessário' fica invariável (masculino).} paciência, mas a paciência é {necessário>M=necessário/F=*necessária|Com artigo ('a paciência'), o adjetivo concorda com o sujeito.}.",
  "É {proibido>M=*proibido/F=proibida|Sem artigo ou determinante, 'proibido' fica invariável (masculino).} entrada de animais, mas é {proibido>M=proibido/F=*proibida|Com artigo ('a entrada'), o adjetivo concorda com o sujeito.} a entrada de menores.",

  // ---- Concordância nominal: numerais, cores e compostos ----
  "{Duzentos>M=Duzentos/F=*Duzentas|Os numerais 'duzentos', 'trezentos' etc. concordam em gênero: duzentas pessoas.} pessoas e {dois>M=dois/F=*duas|Os numerais 'um' e 'dois' concordam em gênero: duas crianças.} crianças chegaram.",
  "Compraram {dois>M=dois/F=*duas|Os numerais 'um' e 'dois' concordam em gênero: duas canetas.} canetas e {trezentos>M=trezentos/F=*trezentas|Os numerais 'trezentos', 'quatrocentos' etc. concordam em gênero: trezentas folhas.} folhas.",
  "Ela tem olhos {verde-claro>S=verde-claro/P=*verde-claros|Em adjetivo composto de cor (adjetivo + adjetivo), só o último elemento varia.} e comprou duas camisas {azul-marinho>I=*azul-marinho/P=azul-marinhos|Cor formada por substantivo (marinho) fica invariável.}.",
  "Comprei dois {guarda-roupa>S=guarda-roupa/P=*guarda-roupas|Em compostos de verbo + substantivo, só o substantivo vai ao plural.} e vi três {beija-flor>S=beija-flor/P=*beija-flores|Em compostos de verbo + substantivo, só o substantivo vai ao plural.} no jardim.",
  "As {couve-flor>S=couve-flor/P=*couves-flores|Em compostos de substantivo + substantivo, os dois elementos variam.} estavam frescas e as {segunda-feira>S=segunda-feira/P=*segundas-feiras|Em compostos de numeral + substantivo, os dois elementos variam.} são corridas."
];

App.agreementSentences = App.AgreementSentenceParser.parseAll(App.agreementSentenceTexts);
