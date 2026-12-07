// Frases de regência verbal e nominal. Cada lacuna cobre a preposição (e o artigo que se junta a ela):
//   {a|...} preposição a • {a+o|...} a + o = ao • {-+o|...} sem preposição • {a/para+o|...} aceita as duas
// O texto é convertido em tokens por js/model/governmentSentenceParser.js.
window.App = window.App || {};
App.governmentSentenceTexts = [
  // ---- Regência verbal: preposição a ----
  "Ontem assisti {a+o|'Assistir' no sentido de ver é transitivo indireto: pede a.} filme com meus primos.",
  "Prefiro café {a|'Preferir' pede a: prefere-se uma coisa a outra.} chá.",
  "Eles obedecem {a+as|'Obedecer' pede a.} regras da escola e respondem {a+a|'Responder' pede a.} pergunta com educação.",
  "Aspiro {a+um|'Aspirar' no sentido de desejar pede a.} cargo melhor.",
  "Aspirei {-+o|'Aspirar' no sentido de inalar é transitivo direto: sem preposição.} perfume das flores.",
  "Referi-me {a+o|'Referir-se' pede a.} assunto na reunião.",
  "O professor visa {a|'Visar' no sentido de ter como objetivo pede a.} melhorar o ensino.",
  "Esse filme agrada {a+os|'Agradar' no sentido de satisfazer pede a.} jovens.",
  "Cheguei {a+o|'Chegar' pede a para indicar o destino.} aeroporto cedo e fui {a+o|'Ir' pede a para indicar o destino.} balcão.",
  "Procedi {a+o|'Proceder' no sentido de dar início pede a.} exame com cuidado.",
  "Paguei {-+a|'Pagar' o que se deve (coisa) é transitivo direto.} conta e agradeci {a+o|'Agradecer' a alguém pede a.} atendente.",

  // ---- Regência verbal: preposição de ----
  "Esqueci-me {de+o|'Esquecer-se' pede de.} nome dele, mas lembro-me {de+a|'Lembrar-se' pede de.} infância com carinho.",
  "Esqueci {-+o|'Esquecer' (sem o pronome) é transitivo direto: sem preposição.} nome dele no caminho.",
  "Gosto {de|'Gostar' pede de.} música clássica.",
  "Preciso {de+o|'Precisar' pede de.} seu apoio e ela depende {de+os|'Depender' pede de.} pais.",
  "Desconfio {de|'Desconfiar' pede de.} você, e ele se queixou {de+o|'Queixar-se' pede de.} barulho.",
  "Informei o cliente {de/sobre+o|'Informar' alguém pede de ou sobre para o assunto.} problema.",
  "Avisei-o {de+o|'Avisar' alguém pede de para o assunto.} horário da reunião.",

  // ---- Regência verbal: outras preposições ----
  "Simpatizo {com|'Simpatizar' pede com.} seu irmão e ela se casou {com|'Casar-se' pede com.} um colega.",
  "Ela sonha {com|'Sonhar' pede com.} uma viagem longa.",
  "Confio {em|'Confiar' pede em.} você e acredito {em|'Acreditar' pede em.} milagres.",
  "Eles insistiram {em|'Insistir' pede em.} sair cedo e residem {em|'Residir' pede em.} São Paulo.",
  "Pense {em/sobre+o|'Pensar' no sentido de refletir pede em ou sobre.} futuro com calma.",
  "Entrei {em+a|'Entrar' pede em.} sala e conversei {com|'Conversar' pede com.} meu chefe {sobre+o|'Conversar' pede sobre ou de para o assunto.} salário.",
  "Ele se apaixonou {por|'Apaixonar-se' pede por.} ela e interessou-se {por/em|'Interessar-se' pede por ou em.} sua história.",
  "Lutei {por|'Lutar' pede por para indicar o objetivo.} meus direitos.",
  "Eu o convidei {para+a|'Convidar' pede para (o evento).} festa e ele aceitou na hora.",
  "Ela se mudou {para+o|'Mudar-se' pede para, indicando o destino.} Canadá e viajamos {para+a|'Viajar' pede para, indicando o destino.} Bahia nas férias.",
  "Falamos {sobre/de+o|'Falar' pede sobre ou de para o assunto.} tema da palestra e escrevi um artigo {sobre+o|'Escrever' pede sobre para o assunto.} meio ambiente.",
  "Ela optou {por|'Optar' pede por.} estudar à noite e se esforçou {para|'Esforçar-se' pede para (finalidade).} passar.",

  // ---- Regência verbal: sem preposição (transitivo direto) ----
  "Visitei {-+a|'Visitar' é transitivo direto: sem preposição.} minha avó no domingo.",
  "Ele namora {-+a|'Namorar' é transitivo direto: sem preposição.} vizinha há dois anos.",
  "Essa decisão implica {-+o|'Implicar' no sentido de acarretar é transitivo direto.} aumento de custos.",
  "Meu irmão vive implicando {com|'Implicar' no sentido de hostilizar pede com.} os amigos.",

  // ---- Regência nominal ----
  "Tenho medo {de|'Medo' pede de.} escuro e horror {a|'Horror' pede a.} injustiças.",
  "Ela tem aversão {a|'Aversão' pede a.} barulho e tem pena {de|'Pena' pede de.} animais abandonados.",
  "O jogador é favorável {a+a|'Favorável' pede a.} mudança e eu sou contrário {a+o|'Contrário' pede a.} projeto.",
  "Ele é capaz {de|'Capaz' pede de.} grandes feitos e está ciente {de+o|'Ciente' pede de.} prazo.",
  "Ela é apta {a/para+o|'Apto' pede a ou para.} cargo.",
  "Tenho necessidade {de|'Necessidade' pede de.} descanso e direito {a|'Direito' pede a.} férias.",
  "Tenho respeito {a/por+os|'Respeito' pede a ou por.} idosos.",
  "Sinto paixão {por|'Paixão' pede por.} futebol e interesse {em/por|'Interesse' pede em ou por.} línguas.",
  "Ele demonstrou preferência {por|'Preferência' pede por.} música popular.",
  "Nunca perdi a fé {em|'Fé' pede em.} Deus e tenho afinidade {com|'Afinidade' pede com ou entre.} ela.",
  "Dê atenção {a/para+os|'Atenção' pede a ou para.} detalhes do contrato.",
  "Sinto saudade {de+a|'Saudade' pede de.} infância.",
  "O prefeito é responsável {por+as|'Responsável' pede por.} obras da cidade.",
  "Estou ansioso {por/para|'Ansioso' pede por ou para.} ver você e orgulhoso {de|'Orgulhoso' pede de.} seu esforço.",
  "Ela é boa {em|'Bom' pede em para indicar a área.} matemática e fiel {a+o|'Fiel' pede a.} marido.",
  "Estou satisfeito {com/de+o|'Satisfeito' pede com ou de.} resultado.",
  "Há obediência {a+as|'Obediência' pede a.} leis neste país."
];

App.governmentSentences = App.GovernmentSentenceParser.parseAll(App.governmentSentenceTexts);
