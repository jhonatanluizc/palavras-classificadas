// Frases de acentuação. Cada palavra a decidir vem entre chaves, com a grafia correta e uma explicação:
//   {café|...} leva acento • {ideia@3|...} sem acento (@3 = letra onde o aluno poderia errar)
// O texto é convertido em tokens por js/model/accentSentenceParser.js.
window.App = window.App || {};
App.accentSentenceTexts = [
  // ---- Oxítonas terminadas em a, e, o, em ----
  "Ele tomou um {café|Oxítona terminada em 'e' leva acento; o som é aberto, então o acento é agudo.} sem {açúcar|Paroxítona terminada em 'r' leva acento (a-çú-car). A cedilha já está pronta.} hoje de {manhã|A vogal nasal 'ã' leva til.}.",
  "{Você|Oxítona terminada em 'e' leva acento; o som é fechado, então o acento é circunflexo.} deixou o {sofá|Oxítona terminada em 'a' leva acento agudo.} na {sala|Paroxítona terminada em 'a' não leva acento.}.",
  "Meu {avô|Oxítona terminada em 'o' leva acento; o som é fechado, então o acento é circunflexo.} e minha {avó|Oxítona terminada em 'o' leva acento; o som é aberto, então o acento é agudo.} moram {aqui|Oxítona terminada em 'i' não leva acento.}.",
  "{Alguém|Oxítona terminada em 'em' leva acento agudo.} viu o {bebê|Oxítona terminada em 'e' leva acento; o som é fechado, então o acento é circunflexo.} chorando {também|Oxítona terminada em 'em' leva acento agudo.}.",
  "Vi um {jacaré|Oxítona terminada em 'e' leva acento agudo.} no {rio|Paroxítona terminada em 'o' não leva acento.} ontem.",
  "Recebi {parabéns|Oxítona terminada em 'ens' leva acento agudo.} do meu {chefe|Paroxítona terminada em 'e' não leva acento.}.",
  "{Ninguém|Oxítona terminada em 'em' leva acento agudo.} soube que o {robô|Oxítona terminada em 'o' leva acento; o som é fechado, então o acento é circunflexo.} {quebrou@3|Oxítona terminada em 'ou' (ditongo) não leva acento.}.",
  "Ela serviu {purê|Oxítona terminada em 'e' leva acento; o som é fechado, então o acento é circunflexo.} com {pão|A vogal nasal 'ão' leva til.} fresquinho.",
  "Viajamos de {trem|Monossílabo terminado em 'em' não leva acento.} {até|Oxítona terminada em 'e' leva acento agudo.} {Belém|Oxítona terminada em 'em' leva acento agudo.}.",
  "O {português|Oxítona terminada em 'es' leva acento; o som é fechado, então o acento é circunflexo.} é falado em {vários|Paroxítona terminada em ditongo ('ios') leva acento.} {países|O 'i' tônico em hiato ('a-í') leva acento.}.",

  // ---- Paroxítonas ----
  "A prova de hoje foi {difícil|Paroxítona terminada em 'l' leva acento.}, mas o {resultado|Paroxítona terminada em 'o' não leva acento.} foi {ótimo|Proparoxítona: todas levam acento.}.",
  "Esse {hífen|Paroxítona terminada em 'n' leva acento.} é muito {pequeno|Paroxítona terminada em 'o' não leva acento.}, mas os {hifens|Paroxítona terminada em 'ens' não leva acento.} são {úteis|Paroxítona terminada em 'eis' leva acento.}.",
  "O {lápis|Paroxítona terminada em 'is' leva acento.} caiu no {chão|A vogal nasal 'ão' leva til.} do {táxi|Paroxítona terminada em 'i' leva acento.}.",
  "O {tênis|Paroxítona terminada em 'is' leva acento; o 'e' é fechado, então o acento é circunflexo.} novo custou {caro|Paroxítona terminada em 'o' não leva acento.}.",
  "O {júri|Paroxítona terminada em 'i' leva acento.} chegou a um {veredito|Paroxítona terminada em 'o' não leva acento.} {rápido|Proparoxítona: todas levam acento.}.",
  "Trouxe um {álbum|Paroxítona terminada em 'um' leva acento.} de {fotos|Paroxítona terminada em 'os' não leva acento.} para o {fórum|Paroxítona terminada em 'um' leva acento.}.",
  "O {bíceps|Paroxítona terminada em 'ps' leva acento.} e o {tórax|Paroxítona terminada em 'x' leva acento.} formam o {tronco|Paroxítona terminada em 'o' não leva acento.}.",
  "O {vírus|Paroxítona terminada em 'us' leva acento.} causa uma {doença|Antes de 'a', 'o' e 'u', o som de 's' é escrito com 'ç'.} {grave|Paroxítona terminada em 'e' não leva acento.}.",
  "Passei a {série|Paroxítona terminada em ditongo ('ie') leva acento.} inteira num {sábado|Proparoxítona: todas levam acento.} {chuvoso|Paroxítona terminada em 'o' não leva acento.}.",
  "Os {túneis|Paroxítona terminada em 'eis' leva acento.} da cidade são muito {longos|Paroxítona terminada em 'os' não leva acento.}.",
  "O {automóvel|Paroxítona terminada em 'l' leva acento.} parou em frente ao {hotel|Oxítona terminada em 'l' não leva acento.}.",
  "O {gênio|Paroxítona terminada em ditongo ('io') leva acento; o 'e' é fechado, então o acento é circunflexo.} da turma tirou nota {dez|Monossílabo terminado em 'z' não leva acento.}.",
  "Moro em uma {área|Paroxítona terminada em ditongo ('ea') leva acento.} {tranquila|Paroxítona terminada em 'a' não leva acento.} em {Brasília|Paroxítona terminada em ditongo ('ia') leva acento.}.",
  "No {rádio|Paroxítona terminada em ditongo ('io') leva acento.} tocava uma {música|Proparoxítona: todas levam acento.} {alegre|Paroxítona terminada em 'e' não leva acento.}.",
  "Ele é {ágil|Paroxítona terminada em 'l' leva acento.} e {gentil|Oxítona terminada em 'l' não leva acento.} com todos.",
  "A {água|Paroxítona terminada em ditongo ('ua') leva acento.} do {rio|Paroxítona terminada em 'o' não leva acento.} está {gelada|Paroxítona terminada em 'a' não leva acento.}.",
  "A {gíria|Paroxítona terminada em ditongo ('ia') leva acento.} dos {jovens|Paroxítona terminada em 'ens' não leva acento.} muda sempre.",
  "Conferi os {itens|Paroxítona terminada em 'ens' não leva acento.} da {lista|Paroxítona terminada em 'a' não leva acento.} um a {um|Monossílabo terminado em 'm' não leva acento.}.",

  // ---- Proparoxítonas ----
  "O {médico|Proparoxítona: todas levam acento.} receitou um {remédio|Paroxítona terminada em ditongo ('io') leva acento.} {forte|Paroxítona terminada em 'e' não leva acento.}.",
  "A {lâmpada|Proparoxítona: todas levam acento; o 'a' é fechado, então o acento é circunflexo.} queimou e a casa ficou no {escuro|Paroxítona terminada em 'o' não leva acento.}.",
  "Um {pássaro|Proparoxítona: todas levam acento.} pousou na {árvore|Proparoxítona: todas levam acento.} do {quintal@6|Oxítona terminada em 'l' não leva acento.}.",
  "No {sábado|Proparoxítona: todas levam acento.} comprei o {número|Proparoxítona: todas levam acento.} da {sorte|Paroxítona terminada em 'e' não leva acento.}.",
  "Ela cantou uma {música|Proparoxítona: todas levam acento.} e chorou uma {lágrima|Proparoxítona: todas levam acento.} {sincera|Paroxítona terminada em 'a' não leva acento.}.",
  "O {exército|Proparoxítona: todas levam acento.} teve {êxito|Proparoxítona: todas levam acento; o 'e' é fechado, então o acento é circunflexo.} na {missão|A vogal nasal 'ão' leva til.}.",
  "O {ônibus|Proparoxítona: todas levam acento; o 'o' é fechado, então o acento é circunflexo.} estava {lotado|Paroxítona terminada em 'o' não leva acento.} e o {cobrador|Oxítona terminada em 'r' não leva acento.} estava cansado.",
  "O {estômago|Proparoxítona: todas levam acento; o 'o' é fechado, então o acento é circunflexo.} {dói|Monossílabo tônico terminado em 'ói' leva acento agudo.} quando como {depressa|Paroxítona terminada em 'a' não leva acento.}.",
  "A {pérola|Proparoxítona: todas levam acento.} estava na {mão|A vogal nasal 'ão' leva til.} da {menina|Paroxítona terminada em 'a' não leva acento.}.",
  "A {cédula|Proparoxítona: todas levam acento.} caiu no {chão|A vogal nasal 'ão' leva til.} da {estação|A vogal nasal 'ão' leva til; a cedilha já está pronta.}.",

  // ---- Hiatos ----
  "A {saída|O 'i' tônico em hiato ('a-í') leva acento.} fica no {térreo|Paroxítona terminada em ditongo ('eo') leva acento.}.",
  "O {país|O 'i' tônico em hiato, seguido de 's', leva acento.} tem uma {baía|O 'i' tônico em hiato ('a-í') leva acento.} {linda|Paroxítona terminada em 'a' não leva acento.}.",
  "Guardei o {baú|O 'u' tônico em hiato ('a-ú') leva acento.} no {quarto@3|Paroxítona terminada em 'o' não leva acento.} de {Luís|O 'i' tônico em hiato, seguido de 's', leva acento.}.",
  "O {juiz@3|O 'i' tônico seguido de 'z' não leva acento.} cuidou da {saúde|O 'u' tônico em hiato ('a-ú') leva acento.} do jogador.",
  "Ela notou a {feiura@4|Depois de ditongo, o 'i' ou 'u' tônico não leva mais acento.} da {fachada|Paroxítona terminada em 'a' não leva acento.}.",
  "O {ruído|O 'i' tônico em hiato ('u-í') leva acento.} incomodou a {viúva|O 'u' tônico em hiato ('i-ú') leva acento.} e toda a {vizinhança|Antes de 'a', 'o' e 'u', o som de 's' é escrito com 'ç'.}.",
  "O {egoísta|O 'i' tônico em hiato ('o-í') leva acento.} só pensa em {si|Monossílabo terminado em 'i' não leva acento.}.",
  "A {heroína|O 'i' tônico em hiato ('o-í') leva acento.} salvou o {herói|Oxítona terminada em 'ói' leva acento agudo.}.",

  // ---- Monossílabos tônicos e acento diferencial ----
  "Ele {já|Monossílabo tônico terminado em 'a' leva acento.} saiu, mas eu fiquei {lá|Monossílabo tônico terminado em 'a' leva acento.}.",
  "Perdi {só|Monossílabo tônico terminado em 'o' leva acento.} um {pé|Monossílabo tônico terminado em 'e' leva acento.} do {sapato|Paroxítona terminada em 'o' não leva acento.}.",
  "Vou {pôr|O verbo 'pôr' leva circunflexo para se diferenciar da preposição 'por'.} a mesa {por|A preposição 'por' não leva acento.} favor.",
  "Ontem ele não {pôde|O pretérito 'pôde' leva circunflexo; o presente 'pode' não leva acento.} vir, mas hoje ele {pode|O presente 'pode' não leva acento.}.",
  "Ele {tem|Na 3ª pessoa do singular, 'tem' não leva acento.} pressa e elas {têm|Na 3ª pessoa do plural, 'têm' leva circunflexo.} fome.",
  "Ela {vem|Na 3ª pessoa do singular, 'vem' não leva acento.} de carro e eles {vêm|Na 3ª pessoa do plural, 'vêm' leva circunflexo.} de {ônibus|Proparoxítona: todas levam acento; o 'o' é fechado, então o acento é circunflexo.}.",
  "A caixa {contém|3ª pessoa do singular: oxítona terminada em 'em' leva acento agudo.} brinquedos e as caixas {contêm|3ª pessoa do plural: leva circunflexo.} livros.",
  "Esse {mês|Monossílabo tônico terminado em 'es' leva acento; o som é fechado, então o acento é circunflexo.} tem {três|Monossílabo tônico terminado em 'es' leva acento circunflexo.} feriados e {nós|Monossílabo tônico terminado em 'os' leva acento agudo.} vamos {viajar|Oxítona terminada em 'r' não leva acento.}.",
  "O {sol|Monossílabo terminado em 'l' não leva acento.} nasce e o {mar|Monossílabo terminado em 'r' não leva acento.} brilha {lá|Monossílabo tônico terminado em 'a' leva acento.}.",
  "Gosto de ver o {pôr|Leva circunflexo para se diferenciar da preposição 'por'.} do sol {por|A preposição 'por' não leva acento.} aqui.",
  "Ele {para|Desde 2009, o verbo 'parar' não leva mais acento diferencial.} o carro e olha {pelo|Desde 2009, 'pelo' não leva mais acento diferencial.} retrovisor.",
  "Eles {veem|Os verbos terminados em 'eem' não levam mais acento.} o mar e {leem|Os verbos terminados em 'eem' não levam mais acento.} um {livro|Paroxítona terminada em 'o' não leva acento.}.",
  "No {voo|Palavras terminadas em 'oo' não levam mais acento.} de volta, o {enjoo@4|Palavras terminadas em 'oo' não levam mais acento.} passou.",

  // ---- Ditongos abertos ----
  "Ele ganhou um {troféu|Oxítona terminada em 'éu' leva acento agudo.} e um {chapéu|Oxítona terminada em 'éu' leva acento agudo.}.",
  "As estrelas brilham no {céu|Monossílabo tônico terminado em 'éu' leva acento agudo.} {escuro|Paroxítona terminada em 'o' não leva acento.}.",
  "Guardei os {papéis|Oxítona terminada em 'éis' leva acento agudo.} na {gaveta|Paroxítona terminada em 'a' não leva acento.}.",
  "Ela usa dois {anéis|Oxítona terminada em 'éis' leva acento agudo.} e um {colar|Oxítona terminada em 'r' não leva acento.}.",
  "Troquei os {lençóis|Oxítona terminada em 'óis' leva acento agudo.} da {cama|Paroxítona terminada em 'a' não leva acento.}.",
  "Quem {constrói|Oxítona terminada em 'ói' leva acento agudo.} com carinho nunca {destrói|Oxítona terminada em 'ói' leva acento agudo.} o que fez.",
  "A {ideia@3|Em paroxítonas, o ditongo 'ei' não leva mais acento.} da {assembleia@8|Em paroxítonas, o ditongo 'ei' não leva mais acento.} foi boa.",
  "Ela ganhou uma {joia@2|Em paroxítonas, o ditongo 'oi' não leva mais acento.} na {estreia@5|Em paroxítonas, o ditongo 'ei' não leva mais acento.} do filme.",
  "O soldado {heroico@4|Em paroxítonas, o ditongo 'oi' não leva mais acento.} salvou a {boia@2|Em paroxítonas, o ditongo 'oi' não leva mais acento.}.",

  // ---- Til e cedilha ----
  "Minha {mãe|Usa-se til na vogal nasal 'ãe'.} e minha {irmã|Usa-se til na vogal nasal 'ã'.} fizeram {bolo|Paroxítona terminada em 'o' não leva acento.} de {limão|Usa-se til na vogal nasal 'ão'.}.",
  "Comi uma {maçã|Usa-se til na vogal nasal 'ã'; a cedilha já está pronta.} e um {pedaço|Antes de 'a', 'o' e 'u', o som de 's' é escrito com 'ç'.} de {pão|Usa-se til na vogal nasal 'ão'.}.",
  "Fiquei com o {coração|Usa-se til na vogal nasal 'ão'; a cedilha já está pronta.} acelerado ao deixar a {cidade@1|Antes de 'e' e 'i' escreve-se 'c', sem cedilha.}.",
  "Ela tem uma {cabeça|Antes de 'a', 'o' e 'u', o som de 's' é escrito com 'ç'.} boa e uma {memória|Paroxítona terminada em ditongo ('ia') leva acento.} {excelente|Paroxítona terminada em 'e' não leva acento.}.",
  "A {força|Antes de 'a', 'o' e 'u', o som de 's' é escrito com 'ç'.} do {braço|Antes de 'a', 'o' e 'u', o som de 's' é escrito com 'ç'.} vem da {alimentação|Usa-se til na vogal nasal 'ão'; a cedilha já está pronta.}.",
  "Hoje estudamos a {lição|Usa-se til na vogal nasal 'ão'; a cedilha já está pronta.} sobre {ação|Usa-se til na vogal nasal 'ão'; a cedilha já está pronta.} com {certeza|Paroxítona terminada em 'a' não leva acento.}.",
  "Meus {irmãos|Usa-se til na vogal nasal 'ão'.} ganharam {balões|Usa-se til na vogal nasal 'õe'.} na {festa|Paroxítona terminada em 'a' não leva acento.}.",
  "Os {cães|Usa-se til na vogal nasal 'ães'.} dos {alemães|Usa-se til na vogal nasal 'ães'.} são {grandes|Paroxítona terminada em 'es' não leva acento.}."
];

App.accentSentences = App.AccentSentenceParser.parseAll(App.accentSentenceTexts);
