// Frases de colocação pronominal. Cada lacuna traz o verbo com o pronome já na posição correta:
//   {me disse|...} próclise • {disse-me|...} ênclise • {dir-me-ia|...} mesóclise
// O texto é convertido em tokens por js/model/placementSentenceParser.js.
window.App = window.App || {};
App.placementSentenceTexts = [
  // ---- Próclise: palavras atrativas ----
  "Ninguém {me disse|Palavra negativa ('ninguém') atrai o pronome: próclise.} a verdade.",
  "Não {me diga|A negação 'não' atrai o pronome: próclise.} isso agora.",
  "Nunca {lhe contei|A palavra negativa 'nunca' atrai o pronome: próclise.} esse segredo.",
  "Eles não {se esqueceram|A negação 'não' atrai o pronome: próclise.} de nós.",
  "O livro que {me emprestou|O pronome relativo 'que' atrai o pronome: próclise.} é ótimo.",
  "Esta é a casa em que {me criei|O pronome relativo 'que' atrai o pronome: próclise.}.",
  "Quem {te ensinou|O pronome interrogativo 'quem' atrai o pronome: próclise.} a nadar?",
  "Como {se chama|O advérbio interrogativo 'como' atrai o pronome: próclise.} aquela cidade?",
  "Espero que {se divirtam|A conjunção subordinativa 'que' atrai o pronome: próclise.} muito.",
  "Chorou porque {se machucou|A conjunção subordinativa 'porque' atrai o pronome: próclise.}.",
  "Embora {me custe|A conjunção subordinativa 'embora' atrai o pronome: próclise.} admitir, errei.",
  "Quando {me viu|A conjunção subordinativa 'quando' atrai o pronome: próclise.}, sorriu.",
  "Se você {me ajudar|A conjunção subordinativa 'se' atrai o pronome: próclise.}, termino cedo.",
  "Todos {nos ajudaram|O pronome indefinido 'todos' atrai o pronome: próclise.} muito.",
  "Alguém {me chamou|O pronome indefinido 'alguém' atrai o pronome: próclise.} agora há pouco.",
  "Tudo {me parece|O pronome indefinido 'tudo' atrai o pronome: próclise.} estranho hoje.",
  "Sempre {te esperei|O advérbio 'sempre' atrai o pronome: próclise.} na esquina.",
  "Já {lhe disse|O advérbio 'já' atrai o pronome: próclise.} que não vou.",
  "Talvez {lhe interesse|O advérbio de dúvida 'talvez' atrai o pronome: próclise.} esse assunto.",
  "Aqui {se fala|O advérbio 'aqui', sem pausa, atrai o pronome: próclise.} português.",
  "Deus {o abençoe|Frase optativa (de desejo): próclise.}!",
  "Que Deus {te proteja|Oração optativa (de desejo), iniciada por 'que': próclise.}!",
  "Em {se tratando|O gerúndio precedido de 'em' pede próclise.} de futebol, ele entende de tudo.",
  "Nunca {te direi|A palavra negativa atrai o pronome, mesmo com o verbo no futuro: próclise.} nada.",
  "Ninguém {me ajudará|A palavra negativa atrai o pronome, mesmo com o verbo no futuro: próclise.} nessa tarefa.",
  "Ela disse que {me ligaria|A conjunção 'que' atrai o pronome, mesmo com o verbo no futuro do pretérito: próclise.} mais tarde.",
  "Não {se tinham|A negação atrai o pronome, que fica antes do verbo auxiliar: próclise.} preparado bem para a prova.",

  // ---- Ênclise: verbo no início, imperativo, gerúndio ----
  "{Entregue-me|Imperativo afirmativo: ênclise.} o documento amanhã.",
  "{Diga-me|Imperativo afirmativo: ênclise.} a verdade.",
  "{Fale-lhe|Imperativo afirmativo: ênclise.} com carinho.",
  "{Sente-se|Imperativo afirmativo: ênclise.} aqui, por favor.",
  "{Acalme-se|Imperativo afirmativo: ênclise.} e respire fundo.",
  "{Levante-se|Imperativo afirmativo: ênclise.} agora.",
  "Se não for possível, {avise-me|Imperativo afirmativo: ênclise.}.",
  "{Chamaram-me|Verbo no início da frase: ênclise (não se começa frase com pronome átono).} ontem à noite.",
  "{Vi-o|Verbo no início da frase: ênclise.} chegando ontem.",
  "{Pediram-me|Verbo no início da frase: ênclise.} segredo.",
  "{Fiz-lhe|Verbo no início da frase: ênclise.} um favor.",
  "{Ajudaram-nos|Verbo no início da frase: ênclise.} muito.",
  "{Esqueceu-se|Verbo no início da frase: ênclise.} de mim, como sempre.",
  "{Tinha-me|Auxiliar no início da frase: o pronome vem depois dele (ênclise).} avisado, mas esqueci.",
  "Ontem, {encontrei-o|Depois de pausa (vírgula), com o verbo iniciando a oração: ênclise.} no mercado.",
  "Cansado, {deitou-se|Depois de pausa (vírgula), com o verbo iniciando a oração: ênclise.} cedo.",
  "O professor saiu, {despedindo-se|Gerúndio sem palavra atrativa: ênclise.} dos alunos.",
  "Ele passou o dia {queixando-se|Gerúndio sem palavra atrativa: ênclise.} do calor.",
  "Estou em casa, {esperando-o|Gerúndio sem palavra atrativa: ênclise.}.",
  "Venha {sentar-se|Infinitivo sem palavra atrativa: ênclise.} conosco.",

  // ---- Mesóclise: futuro do presente e do pretérito ----
  "{Dar-lhe-ei|Futuro do presente iniciando a frase: mesóclise.} uma resposta amanhã.",
  "{Falar-me-ia|Futuro do pretérito iniciando a frase: mesóclise.} a verdade, se pudesse.",
  "{Encontrar-nos-emos|Futuro do presente iniciando a frase: mesóclise.} na estação.",
  "{Dir-se-ia|Futuro do pretérito iniciando a frase: mesóclise.} que ele ensaiou.",
  "{Contar-te-ei|Futuro do presente iniciando a frase: mesóclise.} tudo depois.",
  "Amanhã, {avisar-te-ei|Futuro do presente depois de pausa, sem palavra atrativa: mesóclise.} do resultado.",
  "{Realizar-se-á|Futuro do presente iniciando a frase: mesóclise.} a reunião na sexta.",
  "{Ver-nos-emos|Futuro do presente iniciando a frase: mesóclise.} em breve.",
  "{Fazer-lhe-íamos|Futuro do pretérito iniciando a frase: mesóclise.} uma surpresa."
];

App.placementSentences = App.PlacementSentenceParser.parseAll(App.placementSentenceTexts);
