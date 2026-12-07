// Frases de crase. A lacuna vem entre chaves, com a grafia correta e uma explicação:
//   {à|...} com crase  •  {a|...} sem crase
// O texto é convertido em tokens por js/model/craseSentenceParser.js.
window.App = window.App || {};
App.craseSentenceTexts = [
  // ---- Preposição a + artigo a(s): verbo ou nome que pede "a" + palavra feminina com artigo ----
  "Fui {à|O verbo 'ir' pede a preposição 'a' e 'escola' aceita o artigo 'a'. Teste: 'Fui ao colégio' (com 'ao', há crase).} escola de bicicleta.",
  "Entreguei o prêmio {à|'Entregar' pede 'a' e 'vencedora' aceita artigo. Teste: 'entreguei ao vencedor'.} vencedora do concurso.",
  "Eles obedecem {às|'Obedecer' pede 'a' e 'regras' aceita artigo. Teste: 'obedecem aos regulamentos'.} regras da casa.",
  "Assistimos {à|'Assistir' no sentido de 'ver' pede 'a'. Teste: 'assistimos ao filme'.} peça de teatro ontem à noite.",
  "Respondi {às|'Responder' pede 'a' e 'perguntas' aceita artigo. Teste: 'respondi aos questionários'.} perguntas com calma.",
  "Dedico-me {à|'Dedicar-se' pede 'a' e 'música' aceita artigo. Teste: 'dedico-me ao esporte'.} música desde criança.",
  "Agradeci {à|'Agradecer' pede 'a' (a alguém) e 'professora' aceita artigo. Teste: 'agradeci ao professor'.} professora pelo apoio.",
  "Dei comida {à|'Dar' pede 'a' (a alguém) e 'gata' aceita artigo. Teste: 'dei comida ao cachorro'.} gata e saí de casa.",
  "Pedi desculpas {à|'Pedir desculpas' pede 'a' e 'turma' aceita artigo. Teste: 'pedi desculpas ao grupo'.} turma inteira.",
  "Os alunos estão atentos {às|'Atento' pede 'a' e 'explicações' aceita artigo. Teste: 'atentos aos avisos'.} explicações do professor.",
  "O diretor deu ordens {às|'Dar ordens' pede 'a' e 'funcionárias' aceita artigo. Teste: 'deu ordens aos funcionários'.} funcionárias da escola.",
  "Ela é muito fiel {à|'Fiel' pede 'a' e 'pátria' aceita artigo. Teste: 'fiel ao país'.} pátria.",
  "Ele foi condenado {à|'Condenado' pede 'a' e 'prisão' aceita artigo. Teste: 'condenado ao castigo'.} prisão.",
  "Cheguei {à|'Chegar' pede 'a' e 'conclusão' aceita artigo. Teste: 'cheguei ao resultado'.} conclusão de que estava errado.",
  "Fomos {à|'Ir' pede 'a' e 'praia' aceita artigo. Teste: 'fomos ao clube'.} praia no domingo.",
  "Vamos {à|'Ir' pede 'a' e 'França' leva artigo (vim da França). Teste: 'vamos ao Brasil'.} França nas próximas férias.",
  "Voltei {à|'Voltar' pede 'a' e 'Bahia' leva artigo (venho da Bahia). Teste: 'voltei ao Ceará'.} Bahia depois de dez anos.",
  "Chegou {à|Aqui 'casa' está especificada ('dos avós'), então aceita artigo: crase. Sem especificação seria 'chegou a casa'.} casa dos avós ao meio-dia.",
  "Não me acostumei {àquele|'Acostumar-se' pede 'a' + demonstrativo 'aquele': a + aquele = àquele.} barulho todo.",
  "Ele fez alusão {àquilo|'Aludir' pede 'a' + demonstrativo 'aquilo': a + aquilo = àquilo.} que aconteceu ontem.",
  "Referi-me {àquela|'Referir-se' pede 'a' + demonstrativo 'aquela': a + aquela = àquela.} moça que chegou cedo.",
  "Seu jeito de falar é semelhante {àquele|'Semelhante' pede 'a' + 'aquele': a + aquele = àquele.} do irmão.",

  // ---- Horas ----
  "Acordo {às|Horas determinadas pedem crase: 'às seis horas'.} seis horas todos os dias.",
  "A reunião termina {às|Horas determinadas pedem crase: 'às 18h'.} 18h.",
  "Trabalharemos das oito {às|Em 'das... às...' o horário determinado pede crase.} dez horas.",

  // ---- Locuções adverbiais femininas ----
  "Estudo {à|Locução adverbial feminina: 'à noite'.} noite porque trabalho de dia.",
  "{À|Locução adverbial feminina: 'à tarde'.} tarde, as crianças brincam no quintal.",
  "{Às|Locução adverbial feminina: 'às vezes'.} vezes ele esquece as chaves.",
  "Ele pagou {à|Locução adverbial feminina: 'à vista'.} vista, sem parcelar.",
  "Não me sinto {à|Locução adverbial feminina: 'à vontade'.} vontade com tanta gente.",
  "Vire {à|Locução adverbial feminina: 'à direita'.} direita no próximo semáforo.",
  "Sentou-se {à|Locução adverbial feminina: 'à esquerda'.} esquerda da professora.",
  "Cumpriu o combinado {à|Locução adverbial feminina: 'à risca'.} risca.",
  "O ladrão entrou {à|Locução adverbial feminina: 'à força'.} força na casa.",
  "Estudamos {às|Locução adverbial feminina: 'às pressas'.} pressas porque a prova era amanhã.",
  "Ela ficou {à|Locução adverbial feminina: 'à toa'.} toa, sem nada para fazer.",
  "O bolo foi feito {à|Locução adverbial feminina: 'à mão', consagrada pelo uso.} mão, sem batedeira.",
  "Ela se vestiu {à|Locução adverbial feminina ('à moda antiga'): sempre com crase.} moda antiga.",
  "{À|Locução conjuntiva feminina: 'à medida que'.} medida que os dias passavam, a ansiedade aumentava.",

  // ---- Locuções prepositivas femininas ----
  "Ficamos {à|Locução prepositiva feminina: 'à espera de'.} espera do ônibus por uma hora.",
  "O policial saiu {à|Locução prepositiva feminina: 'à procura de'.} procura do fugitivo.",
  "O ator estava {à|Locução prepositiva feminina: 'à frente de'.} frente do desfile.",
  "Este prato é feito {à|Locução prepositiva feminina: 'à base de'.} base de legumes.",
  "Compramos o carro {à|Locução prepositiva feminina: 'à custa de'.} custa de muito esforço.",
  "Moramos {à|Locução prepositiva feminina: 'à beira de'.} beira do lago.",
  "Ele ficou {à|Locução prepositiva feminina: 'à margem de'.} margem da discussão.",
  "Lia o jornal {à|Locução prepositiva feminina: 'à luz de'.} luz de velas.",
  "Estamos {à|Locução prepositiva feminina: 'à disposição de'.} disposição para ajudar.",

  // ---- Sem crase: antes de palavras masculinas, verbos, pronomes e expressões fixas ----
  "Fui {a|'Pé' é masculino e não aceita artigo: 'a pé' não tem crase.} pé até o centro.",
  "Os viajantes seguiram {a|'Cavalo' é masculino: 'a cavalo' não tem crase.} cavalo pela estrada.",
  "Escreva {a|'Lápis' é masculino: 'a lápis' não tem crase.} lápis, para poder apagar.",
  "Pagou {a|'Prazo' é masculino: 'a prazo' não tem crase.} prazo e ainda ganhou desconto.",
  "Chegamos {a|'Tempo' é masculino: 'a tempo' não tem crase.} tempo de ver o show.",
  "Estamos {a|'Bordo' é masculino: 'a bordo' não tem crase.} bordo do navio desde ontem.",
  "Fizeram o bolo {a|'Pedido' é masculino: 'a pedido de' não tem crase.} pedido da minha mãe.",
  "Eles viajam {a|'Serviço' é masculino: 'a serviço de' não tem crase.} serviço da empresa.",
  "Estamos {a|Antes de 'um' (artigo indefinido) nunca há crase.} um passo da vitória.",
  "Ela melhorava dia {a|Palavras repetidas não têm crase: 'dia a dia'.} dia.",
  "Gota {a|Palavras repetidas não têm crase: 'gota a gota'.} gota, o balde encheu.",
  "Ficaram face {a|Palavras repetidas não têm crase: 'face a face'.} face depois de anos.",
  "Os ingressos custam de dez {a|Antes de numeral (sem artigo) não há crase: 'de dez a vinte'.} vinte reais.",
  "A ideia surgiu {a|Locução prepositiva com palavra masculina: 'a partir de'.} partir de uma conversa.",
  "Estou escrevendo {a|Locução prepositiva: 'a respeito de' não tem crase.} respeito do meio ambiente.",
  "Estudo muito {a|Locução prepositiva: 'a fim de' não tem crase.} fim de passar na prova.",
  "Votei {a|Locução prepositiva: 'a favor de' não tem crase.} favor da proposta.",
  "Começou {a|Antes de verbo nunca há crase.} chover forte de repente.",
  "Ela se dedica {a|Antes de verbo nunca há crase.} ajudar os outros.",
  "Prefiro estudar {a|Antes de verbo nunca há crase: 'preferir X a Y'.} perder tempo.",
  "Falei {a|Antes de pronome pessoal (ela) nunca há crase.} ela sobre o plano.",
  "Entreguei o convite {a|Antes de pronome de tratamento/pessoal (você) nunca há crase.} você ontem.",
  "Isso aconteceu {a|Antes de pronome pessoal (mim) nunca há crase.} mim várias vezes.",
  "Dirijo-me {a|Antes de pronome de tratamento (Vossa Senhoria) não há crase.} Vossa Senhoria para pedir autorização.",
  "Refiro-me {a|Antes de demonstrativo 'esta' não há crase (só 'aquela/aquele/aquilo' fundem).} esta moça de camisa azul.",
  "Ela entregou o recado {a|Antes de 'quem' nunca há crase.} quem chegou primeiro.",
  "Ele não obedece {a|Antes de pronome indefinido (ninguém) não há crase.} ninguém.",
  "Estou disposto {a|Antes de pronome indefinido (tudo) não há crase.} tudo por você.",
  "Ele não vai {a|Antes de pronome indefinido (nenhuma) não há crase.} nenhuma festa este mês.",
  "Assisti {a|Antes de 'todas' (indefinido) não há crase; o 'as' depois é só artigo.} todas as aulas do curso.",
  "Respondi {a|Antes de artigo indefinido (uma) nunca há crase.} uma pergunta difícil.",
  "Ofereci ajuda {a|Antes de 'várias' (indefinido) não há crase.} várias pessoas do bairro.",
  "Entreguei um livro {a|Antes de 'cada' não há crase.} cada aluna da sala.",
  "Vou {a|Cidades sem artigo não têm crase (venho de Roma).} Roma no próximo ano.",
  "Chegamos {a|Cidades sem artigo não têm crase (venho de Brasília).} Brasília no domingo.",
  "Cheguei {a|'Casa' sem especificação (sem adjetivo ou complemento) não aceita artigo: 'cheguei a casa'.} casa depois da meia-noite.",

  // ---- Sem crase: só o artigo, só a preposição ou demonstrativo sem preposição ----
  "{A|Aqui 'a' é só o artigo do sujeito 'noite'; não há preposição.} noite estava fria e silenciosa.",
  "Encontrei {a|'Encontrar' não pede preposição; 'a' é só artigo do objeto direto.} professora no corredor.",
  "Vi {a|'Ver' não pede preposição; 'a' é só artigo diante do nome próprio.} Maria saindo apressada.",
  "Cantamos {a|'Cantar' não pede preposição; 'a' é só artigo do objeto direto.} música preferida do grupo.",
  "Entreguei {a|'Entregar' aqui tem objeto direto (a carta); 'a' é só artigo. A preposição vem em 'ao carteiro'.} carta ao carteiro.",
  "Comprei {aquela|'Comprar' não pede preposição, então 'aquela' fica sem crase.} casa velha na praia.",
  "Conversei com {a|'Com' + 'a' não forma crase: só a fusão de 'a' + 'a' forma.} professora depois da aula.",
  "Ela adora ler desde {a|'Desde' não se junta ao artigo para formar crase.} infância.",

  // ---- Frases com mais de uma lacuna ----
  "Depois de ir {à|'Ir' pede 'a' e 'escola' aceita artigo: crase. Teste: 'ir ao colégio'.} escola, voltei {a|'Pé' é masculino: 'a pé' não tem crase.} pé para casa.",
  "Ela chegou {à|'Chegar' pede 'a' e 'cidade' aceita artigo: crase. Teste: 'chegou ao bairro'.} cidade {a|'Cavalo' é masculino: 'a cavalo' não tem crase.} cavalo, quando o sol se punha.",
  "Das nove {às|Horário determinado em 'das... às...': crase.} onze, assistimos {a|Antes de 'um' (artigo indefinido) nunca há crase.} um filme na sala.",
  "{À|Locução adverbial feminina: 'à noite'.} noite, vou {a|Antes de 'um' (artigo indefinido) nunca há crase.} um restaurante com meus pais.",
  "Entreguei a prova {à|'Entregar' pede 'a' e 'professora' aceita artigo. Teste: 'entreguei ao professor'.} professora e saí {a|'Passos' é masculino plural: 'a passos largos' não tem crase.} passos largos.",
  "Falei {a|Antes de pronome pessoal (ele) nunca há crase.} ele sobre a viagem {à|'Viagem' pede 'a' e 'Itália' leva artigo (volto da Itália): crase.} Itália.",
  "{À|Locução conjuntiva feminina: 'à medida que'.} medida que a prova se aproximava, ela estudava {a|Antes de 'toda' (indefinido) não há crase: 'a toda hora'.} toda hora.",
  "Refiro-me {àquela|'Referir-se' pede 'a' + 'aquela': a + aquela = àquela.} reunião, não {a|Antes de demonstrativo 'esta' não há crase.} esta.",
  "Depois de ir {à|'Ir' pede 'a' e 'padaria' aceita artigo. Teste: 'ir ao mercado'.} padaria, cheguei {a|'Casa' sem especificação não aceita artigo: 'cheguei a casa'.} casa cansado.",

  // ---- Mais exemplos: regência, horas, lugares e locuções ----
  "A diretora fez referência {à|'Fazer referência' pede 'a' e 'notícia' aceita artigo.} notícia publicada ontem.",
  "O relatório foi entregue {à|'Entregar algo a alguém': 'comissão' aceita artigo. Teste: 'entregue ao conselho'.} comissão responsável.",
  "A criança dedicou o desenho {à|'Dedicar algo a alguém': 'avó' aceita artigo. Teste: 'dedicou ao avô'.} avó.",
  "O trem chegou {à|'Chegar' pede 'a' e 'estação' aceita artigo. Teste: 'chegou ao terminal'.} estação no horário.",
  "A palestra começa {às|Horário determinado: 'às 14h'.} 14h.",
  "O portão será fechado {à|Hora determinada: 'à meia-noite'.} meia-noite.",
  "Chegamos {à|'Chegar' pede 'a' e 'universidade' aceita artigo. Teste: 'chegamos ao colégio'.} universidade antes da chuva.",
  "A equipe viajou {à|'Viajar' pede 'a' e Argentina leva artigo (voltei da Argentina).} Argentina para disputar o torneio.",
  "A pesquisadora voltou {à|'Voltar' pede 'a' e Amazônia aceita artigo. Teste: 'voltou ao Pantanal'.} Amazônia no verão.",
  "A encomenda foi enviada {à|'Enviar algo a alguém': 'destinatária' aceita artigo. Teste: 'enviada ao destinatário'.} destinatária correta.",
  "O estudante recorreu {à|'Recorrer' pede 'a' e 'direção' aceita artigo. Teste: 'recorreu ao conselho'.} direção da escola.",
  "Este tecido é resistente {à|'Resistente' pede 'a' e 'água' aceita artigo. Teste: 'resistente ao calor'.} água.",
  "A proposta é contrária {à|'Contrário' pede 'a' e 'regra' aceita artigo. Teste: 'contrário ao regulamento'.} regra do edital.",
  "Esta é a cidade {à qual|'Referir-se' pede 'a' + 'a qual': a + a qual = à qual.} me referi na entrevista.",
  "Estas são as normas {às quais|'Obedecer' pede 'a' + 'as quais': a + as quais = às quais.} todos devem obedecer.",
  "O contrato faz menção {àquela|'Fazer menção' pede 'a' + 'aquela': a + aquela = àquela.} cláusula específica.",
  "O acesso {à|'Acesso' pede 'a' e 'internet' aceita artigo.} internet é gratuito para os alunos.",
  "A sala ficará {à|Locução 'à disposição de' sempre leva crase.} disposição dos participantes.",
  "O chef preparou o peixe {à|Expressão 'à moda de' com nome feminino: 'à moda portuguesa'.} portuguesa.",
  "O artista desenhou o retrato {à|Locução 'à maneira de' leva crase.} maneira dos mestres antigos.",
  "Os moradores ficaram {à|Locução prepositiva feminina: 'à espera de'.} espera de notícias.",
  "A turma saiu {à|Locução adverbial feminina: 'à noite'.} noite depois da apresentação.",
  "O trem parte de segunda {a|Em 'de... a...' sem artigo antes do último dia: 'de segunda a sexta'.} sexta-feira.",
  "O atendimento funciona de terça {a|Em 'de... a...' sem artigo: 'de terça a domingo'.} domingo.",
  "O trecho vai da página cinco {à|Em 'da... à...', a preposição e o artigo se repetem; 'página' é feminina.} página dez.",
  "O ônibus passa {a|Na expressão 'a cada', há apenas preposição antes de pronome indefinido.} cada meia hora.",
  "A loja fica aberta daqui {a|A expressão 'daqui a pouco' indica tempo futuro e não leva crase.} a pouco.",
  "A entrega foi marcada para {a|Depois de 'para', há somente o artigo 'a': 'para a próxima semana'.} próxima semana.",
  "A carta foi endereçada {a|Antes do pronome pessoal 'ela' não ocorre crase.} ela.",
  "O gerente agradeceu {a|Antes do pronome indefinido 'todos' não ocorre crase.} todos os clientes.",
  "A regra se aplica {a|Antes do pronome indefinido 'qualquer' não ocorre crase.} qualquer pessoa.",
  "O aviso foi enviado {a|Antes de 'várias', pronome indefinido, não ocorre crase.} várias famílias.",
  "A notícia chegou {a|Antes do pronome indefinido 'muitas' não ocorre crase.} muitas cidades.",
  "Referimo-nos {a|Antes do demonstrativo 'essa' não ocorre crase.} essa hipótese durante a reunião.",
  "A aluna dedicou atenção {a|Antes do demonstrativo 'esta' não ocorre crase.} esta atividade.",
  "A comissão analisou {a|'Analisar' é transitivo direto; aqui 'a' é apenas artigo do objeto.} proposta com cuidado.",
  "O atleta alcançou {a|'Alcançar' é transitivo direto; aqui 'a' é apenas artigo do objeto.} marca necessária.",
  "A chuva alagou {a|'Alagar' é transitivo direto; aqui 'a' é apenas artigo do objeto.} rua principal.",
  "A editora publicou {a|'Publicar' é transitivo direto; aqui 'a' é apenas artigo do objeto.} obra no mês passado.",
  "O bebê começou {a|Antes de verbo no infinitivo, não ocorre crase.} andar com apoio.",
  "Estamos prontos {a|Antes de verbo no infinitivo, não ocorre crase.} iniciar a atividade.",
  "Não tenho nada {a|Antes de verbo no infinitivo, não ocorre crase.} acrescentar ao relatório.",
  "A equipe está disposta {a|Antes de verbo no infinitivo, não ocorre crase.} colaborar com o projeto.",
  "O grupo atravessou o parque lado {a|Palavras repetidas não levam crase: 'lado a lado'.} lado.",
  "O preço varia de trinta {a|Em intervalos com numerais sem artigo, não ocorre crase: 'de... a...'.} cinquenta reais.",
  "O pacote será entregue {a|Antes do pronome indefinido 'quem' não ocorre crase.} quem fez o pedido.",
  "A visita ao laboratório será feita {a|Antes do verbo no infinitivo, não ocorre crase.} partir das dez.",
  "O novo trajeto é mais curto que o caminho {a|Antes do verbo no infinitivo, não ocorre crase: 'caminho a percorrer'.} percorrer.",
  "O formulário pode ser preenchido {a|Antes de verbo no infinitivo, não ocorre crase.} qualquer momento.",
  "A orientação vale para {a|Depois de 'para', 'a' é artigo; não há fusão com preposição 'a'.} maioria dos participantes."
];

(function () {
  const add = (template, values) => {
    values.forEach((value) => App.craseSentenceTexts.push(template.replace("@", value)));
  };
  const addSentences = (sentences) => App.craseSentenceTexts.push(...sentences);

  // Regência verbal, nominal, horas, demonstrativos e locuções: crase obrigatória.
  add("Depois da aula, a turma foi {à|'Ir' pede a preposição 'a' e o destino feminino aceita artigo.} @.", [
    "biblioteca", "escola", "feira", "farmácia", "praça", "estação", "universidade", "rodoviária", "padaria", "livraria",
    "oficina", "galeria", "clínica", "prefeitura", "delegacia", "academia", "piscina", "igreja", "capela", "sala de leitura",
    "sede do clube", "cozinha", "varanda", "reunião", "aula de música", "consulta", "audiência", "exposição", "cerimônia", "conferência"
  ]);
  add("A visitante chegou {à|'Chegar' pede 'a' e o substantivo feminino aceita artigo.} @ antes do fechamento.", [
    "portaria", "recepção", "entrada principal", "sala de espera", "sede da empresa", "parada de ônibus", "estação central", "universidade",
    "biblioteca municipal", "clínica do bairro", "sala de reunião", "quadra da escola", "praça central", "rua principal", "ponte nova",
    "margem do rio", "beira do lago", "porta da frente", "janela da cozinha", "linha de chegada", "capital do estado", "cidade vizinha",
    "ilha principal", "região serrana", "costa brasileira", "fronteira norte", "comunidade local", "assembleia", "delegacia", "oficina"
  ]);
  add("A plateia assistiu {à|'Assistir', no sentido de ver, pede 'a'; o evento feminino aceita artigo.} @ em silêncio.", [
    "palestra", "apresentação", "peça", "aula", "sessão", "cerimônia", "entrevista", "conferência", "transmissão", "demonstração",
    "competição", "final", "estreia", "exibição", "narração", "leitura dramática", "audição", "prova", "disputa", "celebração",
    "reunião pública", "assembleia", "conversa", "entrevista coletiva", "aula inaugural", "apresentação musical", "premiação", "dança",
    "encenação", "reportagem"
  ]);
  add("Os estudantes obedeceram {às|'Obedecer' pede 'a' e o substantivo feminino plural aceita artigo.} @ durante a atividade.", [
    "regras", "normas", "leis", "orientações", "instruções", "determinações", "recomendações", "exigências", "condições", "restrições",
    "cláusulas", "diretrizes", "convenções", "decisões", "ordens", "medidas", "resoluções", "regras de segurança", "normas da escola",
    "instruções do manual", "recomendações médicas", "regras do jogo", "orientações da equipe", "exigências do edital", "condições do contrato",
    "determinações da comissão", "normas do laboratório", "regras de convivência", "leis locais", "diretrizes oficiais"
  ]);
  add("O paciente recorreu {à|'Recorrer' pede 'a' e o termo feminino aceita artigo.} @ para receber orientação.", [
    "equipe médica", "direção", "coordenação", "administração", "defensoria", "ouvidoria", "comissão", "mediação", "arbitragem",
    "assistência social", "ajuda profissional", "tecnologia", "estratégia alternativa", "memória", "experiência", "pesquisa",
    "terapia", "cirurgia", "hipótese inicial", "solução proposta", "plataforma digital", "documentação", "legislação vigente",
    "instituição parceira", "entidade local", "assembleia", "autoridade competente", "clínica especializada", "unidade de saúde", "justiça"
  ]);
  add("O relatório faz referência {à|'Fazer referência' pede 'a' e o substantivo feminino aceita artigo.} @ no primeiro parágrafo.", [
    "pesquisa", "proposta", "questão", "informação", "regra", "norma", "lei", "resposta", "mudança", "decisão", "experiência", "história",
    "escola", "data", "obra", "teoria", "hipótese", "cláusula", "etapa", "situação", "iniciativa", "autora", "campanha", "matéria",
    "conferência", "medida", "declaração", "descoberta", "reunião", "atividade"
  ]);
  add("Os alunos responderam {às|'Responder' pede 'a' e o substantivo feminino plural aceita artigo.} @ com atenção.", [
    "perguntas", "dúvidas", "mensagens", "cartas", "solicitações", "críticas", "reclamações", "recomendações", "expectativas", "questões",
    "demandas", "consultas", "entrevistas", "provas", "atividades", "pesquisas", "enquetes", "chamadas", "notificações", "propostas",
    "perguntas da professora", "dúvidas da turma", "cartas recebidas", "solicitações formais", "questões do formulário", "críticas construtivas",
    "mensagens urgentes", "perguntas frequentes", "demandas locais", "consultas públicas"
  ]);
  add("A equipe ficou atenta {às|'Atento' rege a preposição 'a'; o substantivo feminino plural aceita artigo.} @ durante o trabalho.", [
    "mudanças", "instruções", "novidades", "mensagens", "regras", "alterações", "condições", "etapas", "necessidades", "solicitações",
    "propostas", "demandas", "recomendações", "opiniões", "críticas", "informações", "oportunidades", "possibilidades", "consequências",
    "diferenças", "questões", "normas", "exigências", "tendências", "notícias", "atualizações", "pistas", "ameaças", "variações", "respostas"
  ]);
  add("A prova começa {à|Horário determinado no singular: usa-se crase.} @.", [
    "uma hora", "uma e meia", "uma e quinze", "uma e quarenta", "uma hora da tarde", "uma hora da manhã", "uma hora em ponto",
    "uma hora e dez minutos", "uma hora e vinte minutos", "uma hora e meia da tarde"
  ]);
  add("A prova começa {às|Horário determinado no plural: usa-se crase.} @.", [
    "seis horas", "sete horas", "oito horas", "nove horas", "dez horas", "onze horas", "doze horas", "treze horas", "quatorze horas",
    "quinze horas", "dezesseis horas", "dezessete horas", "dezoito horas", "dezenove horas", "vinte horas", "6h", "7h", "8h", "9h",
    "10h", "11h", "12h", "13h", "14h", "15h", "16h", "17h", "18h", "19h", "20h"
  ]);
  add("Esta é a norma {à qual|'Obedecer' pede 'a' + 'a qual': a + a qual = à qual.} @.", [
    "a equipe obedeceu", "o grupo se submeteu", "a diretora fez referência", "o texto aludiu", "a comissão deu atenção",
    "o regulamento se refere", "a estudante recorreu", "a professora fez menção", "o conselho deu preferência", "a comunidade aderiu",
    "a pesquisadora se dedicou", "a escola se adaptou", "a empresa se vinculou", "a decisão deu cumprimento", "o projeto se subordinou",
    "a proposta se ajustou", "a regra se aplica", "a equipe se ateve", "a direção fez alusão", "a turma se referiu",
    "a organização deu prioridade", "o relatório fez menção", "a instituição se opôs", "a comissão deu cumprimento", "a legislação se aplica",
    "a autora se referiu", "a medida se ajusta", "a política dá preferência", "a regra se relaciona", "a orientação faz referência"
  ]);
  add("O artigo faz referência {àquela|'Fazer referência' pede 'a' + 'aquela': a + aquela = àquela.} @.", [
    "regra", "decisão", "mudança", "reunião", "possibilidade", "proposta", "pesquisa", "cláusula", "atividade", "escola", "cidade",
    "situação", "resposta", "hipótese", "notícia", "autora", "exposição", "medida", "declaração", "ideia", "professora", "comissão",
    "instituição", "campanha", "iniciativa", "questão", "alternativa", "experiência", "entrevista", "descoberta"
  ]);
  addSentences([
    "O casaco foi costurado {à|Locução adverbial feminina: 'à mão'.} mão.",
    "A carta foi datilografada {à|Locução adverbial feminina: 'à máquina'.} máquina.",
    "O pagamento foi feito {à|Locução adverbial feminina: 'à vista'.} vista.",
    "A equipe terminou o relatório {às|Locução adverbial feminina: 'às pressas'.} pressas.",
    "O grupo conversou {às|Locução adverbial feminina: 'às claras'.} claras sobre o problema.",
    "A criança caminhou {às|Locução adverbial feminina: 'às cegas'.} cegas pelo corredor escuro.",
    "A pesquisadora saiu {à|Locução adverbial feminina: 'à procura de'.} procura de novas fontes.",
    "Os voluntários ficaram {à|Locução prepositiva feminina: 'à espera de'.} espera de notícias.",
    "A equipe trabalhou {à|Locução prepositiva feminina: 'à disposição de'.} disposição da comunidade.",
    "O ciclista parou {à|Locução prepositiva feminina: 'à beira de'.} beira da estrada.",
    "O debate ficou {à|Locução prepositiva feminina: 'à margem de'.} margem da pauta principal.",
    "A cidade foi iluminada {à|Locução prepositiva feminina: 'à luz de'.} luz de velas durante a queda de energia.",
    "O prato foi preparado {à|Expressão 'à moda de' com termo feminino: 'à moda caseira'.} moda caseira.",
    "A atriz se vestiu {à|Expressão 'à moda de' com termo feminino: 'à moda antiga'.} moda antiga.",
    "O artista trabalhou {à|Locução 'à maneira de' leva crase.} maneira dos pintores clássicos.",
    "A decisão foi tomada {à|Locução adverbial feminina: 'à força'.} força.",
    "O funcionário respondeu {à|Locução adverbial feminina: 'à altura de'.} altura do desafio.",
    "A criança ficou {à|Locução adverbial feminina: 'à vontade'.} vontade na casa dos primos.",
    "O estudante deixou o material {à|Locução adverbial feminina: 'à disposição'.} disposição da equipe.",
    "{À|Locução conjuntiva feminina: 'à medida que'.} medida que o tempo passava, o céu escurecia.",
    "{À|Locução conjuntiva feminina: 'à proporção que'.} proporção que a trilha subia, o ar ficava mais frio.",
    "A notícia se espalhou {à|Locução adverbial feminina: 'à boca pequena'.} boca pequena.",
    "O fiscal verificou os documentos {à|Locução adverbial feminina: 'à parte'.} parte.",
    "O atleta chegou {à|Locução adverbial feminina: 'à frente'.} frente dos demais.",
    "O artista pintou a paisagem {à|Locução 'à maneira de' leva crase.} maneira renascentista.",
    "A equipe refez os cálculos {à|Locução adverbial feminina: 'à risca'.} risca.",
    "O visitante entrou {à|Locução adverbial feminina: 'à paisana'.} paisana no evento.",
    "A família viajou {à|Locução adverbial feminina: 'à tarde'.} tarde.",
    "O grupo se encontrou {à|Locução adverbial feminina: 'à noite'.} noite.",
    "{À|Locução adverbial feminina: 'às vezes'.} vezes, uma pausa ajuda a pensar."
  ]);

  // Sem crase: infinitivo, expressões masculinas, pronomes, artigo simples e ausência de artigo.
  add("A equipe começou {a|Antes de verbo no infinitivo, não ocorre crase.} @.", [
    "trabalhar cedo", "preparar o salão", "organizar os arquivos", "revisar o contrato", "estudar para a prova", "montar o equipamento",
    "conversar com a turma", "planejar a viagem", "limpar a sala", "escrever o relatório", "resolver o problema", "conferir os dados",
    "desenhar o projeto", "ensaiar a apresentação", "pesquisar o assunto", "separar os materiais", "reunir os documentos", "atender os clientes",
    "analisar a proposta", "corrigir os exercícios", "arrumar a biblioteca", "construir uma maquete", "preparar o jantar", "organizar a feira",
    "visitar o museu", "rever as instruções", "desenvolver o aplicativo", "aprender uma técnica", "concluir a tarefa", "entregar o trabalho"
  ]);
  addSentences([
    "O viajante seguiu {a|'Pé' é masculino: a pé não leva crase.} pé pela trilha.",
    "A criança passeou {a|'Cavalo' é masculino: a cavalo não leva crase.} cavalo.",
    "O passageiro permaneceu {a|Expressão masculina: 'a bordo'.} bordo durante a viagem.",
    "O cliente pagou {a|Expressão masculina: 'a prazo'.} prazo.",
    "A família comprou os móveis {a|Expressão masculina: 'a crédito'.} crédito.",
    "O restaurante aceita pagamento {a|Expressão masculina: 'a débito'.} débito.",
    "O avião decolou {a|Expressão masculina: 'a jato'.} jato.",
    "O navio era movido {a|Expressão masculina: 'a vapor'.} vapor.",
    "O carro funciona {a|Expressão masculina: 'a diesel'.} diesel.",
    "O gerador funciona {a|Expressão masculina: 'a gasolina'.} gasolina.",
    "O equipamento funciona {a|Expressão masculina: 'a álcool'.} álcool.",
    "O serviço será realizado {a|Expressão masculina: 'a pedido'.} pedido do cliente.",
    "A equipe viajou {a|Expressão masculina: 'a serviço'.} serviço da empresa.",
    "A nova regra vale {a|Locução prepositiva: 'a partir de' não leva crase.} partir de hoje.",
    "O texto fala {a|Locução prepositiva: 'a respeito de' não leva crase.} respeito da preservação ambiental.",
    "A proposta foi aprovada {a|Locução prepositiva: 'a favor de' não leva crase.} favor da comunidade.",
    "O estudante treinou {a|Locução prepositiva: 'a fim de' não leva crase.} fim de melhorar a escrita.",
    "A equipe chegou {a|Expressão masculina: 'a tempo'.} tempo para a abertura.",
    "O corredor avançou {a|Expressão masculina: 'a galope'.} galope pela pista.",
    "O barco navegou {a|Expressão masculina: 'a remo'.} remo até a margem.",
    "O grupo caminhou {a|Expressão masculina: 'a passo'.} passo pela estrada.",
    "O carro passou {a|Expressão masculina: 'a toda velocidade'.} toda velocidade pela avenida.",
    "O documento foi escrito {a|Antes de palavra masculina, não ocorre crase: 'a lápis'.} lápis.",
    "A equipe agiu {a|Expressão masculina: 'a pedido de'.} pedido da diretora.",
    "O trabalhador saiu {a|Expressão masculina: 'a contragosto'.} contragosto.",
    "A solução apareceu {a|Expressão masculina: 'a custo'.} custo de muito esforço.",
    "O grupo caminhou {a|Expressão masculina: 'a esmo'.} esmo pelo centro.",
    "O estudante identificou o detalhe {a|Expressão masculina: 'a olho nu'.} olho nu.",
    "A equipe revisará o plano {a|Expressão masculina: 'a curto prazo'.} curto prazo.",
    "A empresa ampliará o atendimento {a|Expressão masculina: 'a longo prazo'.} longo prazo."
  ]);
  add("A diretora enviou o convite {a|Antes do pronome pessoal 'ela', não ocorre crase.} @.", [
    "ela", "você", "mim", "ti", "si", "nós", "vós", "eles", "elas", "quem chegou primeiro", "quem organizou o evento",
    "alguém da equipe", "ninguém em particular", "cada participante", "qualquer estudante", "toda pessoa inscrita", "várias famílias",
    "muitas crianças", "algumas professoras", "poucas alunas", "todas as convidadas", "ambas as diretoras", "outra pessoa",
    "certa funcionária", "nenhuma candidata", "uma colega", "duas pesquisadoras", "uma de suas amigas", "a quem fez a inscrição",
    "quem pediu informações"
  ]);
  add("A comissão revisou {a|'Revisar' é transitivo direto; 'a' é apenas o artigo do objeto.} @ antes da publicação.", [
    "proposta", "minuta", "resposta", "regra", "norma", "cláusula", "atividade", "planilha", "lista", "agenda", "pauta", "decisão",
    "declaração", "pesquisa", "entrevista", "campanha", "mensagem", "carta", "notícia", "publicação", "fotografia", "ilustração",
    "tradução", "avaliação", "redação", "solicitação", "recomendação", "conclusão", "questão", "alternativa"
  ]);
  add("O regulamento se aplica {a|Antes de pronome indefinido ou expressão sem artigo definido, não ocorre crase.} @.", [
    "qualquer visitante", "toda pessoa", "cada inscrito", "algumas turmas", "várias equipes", "muitas escolas", "poucas empresas",
    "todas as famílias", "ambas as unidades", "quem participar", "quem solicitar", "alguém interessado", "ninguém em especial",
    "nenhuma candidata", "certa categoria", "outra instituição", "uma pessoa", "duas comunidades", "diversas organizações",
    "quaisquer participantes", "cada uma das equipes", "todas as pessoas", "certas situações", "algumas regiões", "muitas cidades",
    "poucos grupos", "qualquer pessoa inscrita", "quem tiver dúvidas", "cada unidade escolar", "todas as escolas públicas"
  ]);
  add("A pesquisadora viajou {a|A cidade não admite artigo (teste: 'voltei de' + o nome da cidade); por isso, não ocorre crase.} @ no verão.", [
    "Brasília", "Curitiba", "Campinas", "Paris", "Roma", "Lisboa", "Berlim", "Tóquio", "Londres", "Madri", "Barcelona", "Viena",
    "Praga", "Dublin", "Amsterdã", "Buenos Aires", "Montevidéu", "Santiago", "Lima", "Bogotá", "Caracas", "La Paz", "Quito",
    "Nova York", "Washington", "Toronto", "Ottawa", "Havana", "Copenhague", "Estocolmo"
  ]);
  addSentences([
    "A entrega aconteceu gota {a|Palavras repetidas não levam crase: 'gota a gota'.} gota.",
    "O diálogo ocorreu cara {a|Palavras repetidas não levam crase: 'cara a cara'.} cara.",
    "O casal caminhou lado {a|Palavras repetidas não levam crase: 'lado a lado'.} lado.",
    "O técnico explicou o processo passo {a|Palavras repetidas não levam crase: 'passo a passo'.} passo.",
    "Os atletas ficaram frente {a|Palavras repetidas não levam crase: 'frente a frente'.} frente.",
    "O grupo trabalhou dia {a|Palavras repetidas não levam crase: 'dia a dia'.} dia.",
    "A notícia se espalhou boca {a|Palavras repetidas não levam crase: 'boca a boca'.} boca.",
    "A costureira alinhavou o tecido ponto {a|Palavras repetidas não levam crase: 'ponto a ponto'.} ponto.",
    "A equipe conferiu o estoque peça {a|Palavras repetidas não levam crase: 'peça a peça'.} peça.",
    "O professor chamou os alunos um {a|Palavras repetidas não levam crase: 'um a um'.} um.",
    "Os vizinhos se olharam frente {a|Palavras repetidas não levam crase: 'frente a frente'.} frente.",
    "O grupo avançou trecho {a|Palavras repetidas não levam crase: 'trecho a trecho'.} trecho.",
    "As peças foram separadas uma {a|Palavras repetidas não levam crase: 'uma a uma'.} uma.",
    "Os participantes foram chamados um {a|Palavras repetidas não levam crase: 'um a um'.} um.",
    "O jornal acompanhou o caso dia {a|Palavras repetidas não levam crase: 'dia a dia'.} dia.",
    "A equipe examinou o mapa ponto {a|Palavras repetidas não levam crase: 'ponto a ponto'.} ponto.",
    "Os dois ficaram face {a|Palavras repetidas não levam crase: 'face a face'.} face.",
    "O carteiro fez a entrega porta {a|Palavras repetidas não levam crase: 'porta a porta'.} porta.",
    "O guia mostrou a trilha parte {a|Palavras repetidas não levam crase: 'parte a parte'.} parte.",
    "A turma revisou a matéria linha {a|Palavras repetidas não levam crase: 'linha a linha'.} linha.",
    "A equipe avaliou cada proposta uma {a|Palavras repetidas não levam crase: 'uma a uma'.} uma.",
    "Os bailarinos dançaram par {a|Palavras repetidas não levam crase: 'par a par'.} par.",
    "O grupo passou de etapa {a|Palavras repetidas não levam crase: 'de etapa a etapa'.} etapa.",
    "O fiscal percorreu a feira banca {a|Palavras repetidas não levam crase: 'banca a banca'.} banca.",
    "O pesquisador comparou os dados caso {a|Palavras repetidas não levam crase: 'caso a caso'.} caso.",
    "Os estudantes trocaram ideias de grupo {a|Palavras repetidas não levam crase: 'de grupo a grupo'.} grupo.",
    "O pintor coloriu o desenho área {a|Palavras repetidas não levam crase: 'área a área'.} área.",
    "As equipes se enfrentaram turno {a|Palavras repetidas não levam crase: 'turno a turno'.} turno.",
    "O carteiro percorreu a rua casa {a|Palavras repetidas não levam crase: 'casa a casa'.} casa.",
    "A comissão avaliou as inscrições uma {a|Palavras repetidas não levam crase: 'uma a uma'.} uma."
  ]);
  add("A quantidade variou de cinco {a|Em intervalos com numerais sem artigo, não ocorre crase.} @.", [
    "seis unidades", "sete unidades", "oito unidades", "nove unidades", "dez unidades", "onze unidades", "doze unidades", "treze unidades",
    "quatorze unidades", "quinze unidades", "dezesseis unidades", "dezessete unidades", "dezoito unidades", "dezenove unidades",
    "vinte unidades", "vinte e uma unidades", "vinte e duas unidades", "vinte e três unidades", "vinte e quatro unidades",
    "vinte e cinco unidades", "vinte e seis unidades", "vinte e sete unidades", "vinte e oito unidades", "vinte e nove unidades",
    "trinta unidades", "trinta e uma unidades", "trinta e duas unidades", "trinta e três unidades", "trinta e quatro unidades",
    "trinta e cinco unidades"
  ]);
  add("O documento foi encaminhado para {a|Depois da preposição 'para', há artigo, mas não ocorre fusão com outro 'a'.} @.", [
    "diretoria", "secretaria", "coordenação", "gerência", "comissão", "equipe", "professora", "biblioteca", "escola", "universidade",
    "empresa", "instituição", "prefeitura", "delegacia", "clínica", "unidade de saúde", "associação", "organização", "fundação",
    "comunidade", "família", "editora", "redação", "administração", "ouvidoria", "assembleia", "paróquia", "agência", "embaixada",
    "representante legal"
  ]);
  add("O relatório se refere {a|Antes dos demonstrativos 'este/esta/esse/essa/isto/isso', não ocorre crase.} @.", [
    "esta questão", "esta proposta", "esta regra", "esta atividade", "esta reunião", "esta hipótese", "esta pesquisa", "esta notícia",
    "esta decisão", "esta autora", "essa questão", "essa proposta", "essa regra", "essa atividade", "essa reunião", "essa hipótese",
    "essa pesquisa", "essa notícia", "essa decisão", "essa autora", "este caso", "esse tema", "este assunto", "esse problema",
    "isto", "isso", "estas conclusões", "essas medidas", "estes dados", "esses documentos"
  ]);

  // Contexto altera a regra: casa sem especificação, casa determinada e distância definida.
  add("Depois do expediente, o morador voltou {a|'Casa', sem especificação, não aceita artigo: 'voltou a casa'.} casa @.", [
    "antes do jantar", "depois do trabalho", "ao anoitecer", "bem tarde", "ainda cedo", "sem fazer barulho", "com os filhos",
    "de ônibus", "a pé", "em segurança", "sozinho", "com pressa", "no fim do dia", "após a reunião", "antes da chuva", "depois da aula",
    "ao meio-dia", "naquela noite", "no domingo", "durante as férias", "para descansar", "sem demora", "com a família", "após a viagem",
    "depois do passeio", "antes da meia-noite", "ao final do turno", "quando escureceu", "após o treino", "no fim de semana"
  ]);
  add("A família voltou {à|'Casa' especificada por complemento aceita artigo: ocorre crase.} casa @.", [
    "dos avós", "da tia", "da irmã", "do padrinho", "da madrinha", "dos pais", "da professora", "do vizinho", "da amiga", "do colega",
    "onde a mãe nasceu", "em que todos cresceram", "de campo", "de praia", "da fazenda", "da infância", "que fica na colina",
    "com varanda azul", "perto do rio", "no bairro antigo", "que herdaram", "da família", "da avó materna", "do tio distante",
    "da prima mais velha", "onde passaram as férias", "que alugaram no verão", "de madeira", "com jardim amplo", "que visitavam todo ano",
    "onde se conheceram", "da comunidade", "que fica no centro"
  ]);
  addSentences([
    "Depois de meses no mar, os marinheiros chegaram {a|No sentido de desembarcar, usa-se 'chegar a terra', sem artigo e sem crase.} terra.",
    "Ao fim da travessia, a tripulação começou {a|Antes do verbo no infinitivo, não ocorre crase.} descansar em terra firme.",
    "O navio retornou {a|Na expressão náutica 'voltar a terra', terra se opõe a bordo e não recebe artigo.} terra ao amanhecer.",
    "Os passageiros desceram {a|No sentido de desembarcar, 'a terra' não recebe artigo.} terra com cuidado.",
    "A embarcação levou os viajantes {a|Na expressão náutica, 'levar a terra' não tem artigo.} terra depois da tempestade.",
    "O capitão autorizou a tripulação {a|Antes de infinitivo, não ocorre crase.} descer a terra.",
    "Após a longa viagem, todos queriam {a|Antes do verbo no infinitivo, não ocorre crase.} pisar em terra.",
    "O barco trouxe os exploradores {a|No sentido de desembarcar, usa-se 'a terra' sem artigo.} terra.",
    "A equipe saiu {a|Na locução náutica 'sair a terra', não há artigo.} terra para buscar mantimentos.",
    "Os pescadores voltaram {a|No sentido de desembarcar, 'terra' não recebe artigo.} terra antes da noite.",
    "O marinheiro sonhava em regressar {a|Na locução náutica, 'regressar a terra' não leva artigo.} terra.",
    "A tripulação chegou {a|No contexto de desembarque, não se usa artigo antes de 'terra'.} terra depois de três dias.",
    "O comandante convidou todos {a|Antes de infinitivo, não ocorre crase.} desembarcar.",
    "A embarcação levou os turistas {a|Na expressão náutica, não há artigo antes de 'terra'.} terra.",
    "Depois da inspeção, os viajantes foram {a|No sentido de desembarcar, usa-se 'ir a terra'.} terra.",
    "O veículo parou {à|Com distância determinada ('a cinco metros'), a crase é obrigatória.} distância de cinco metros.",
    "A câmera ficou {à|Com distância determinada ('a dez metros'), a crase é obrigatória.} distância de dez metros.",
    "O portão estava {à|Com distância determinada ('a quinze metros'), a crase é obrigatória.} distância de quinze metros.",
    "A placa foi instalada {à|Com distância determinada ('a vinte metros'), a crase é obrigatória.} distância de vinte metros.",
    "O barco permaneceu {à|Com distância determinada ('a cinquenta metros'), a crase é obrigatória.} distância de cinquenta metros.",
    "A equipe observou o farol {à|Com distância determinada ('a cem metros'), a crase é obrigatória.} distância de cem metros.",
    "O ciclista parou {à|Com distância determinada ('a trinta metros'), a crase é obrigatória.} distância de trinta metros.",
    "A câmera registrou a ave {à|Com distância determinada ('a quarenta metros'), a crase é obrigatória.} distância de quarenta metros.",
    "O veículo ficou {à|Com distância determinada ('a oito metros'), a crase é obrigatória.} distância de oito metros.",
    "A casa foi construída {à|Com distância determinada ('a duzentos metros'), a crase é obrigatória.} distância de duzentos metros.",
    "O grupo observou a cachoeira {à|Com distância determinada ('a três quilômetros'), a crase é obrigatória.} distância de três quilômetros.",
    "A estação fica {à|Com distância determinada ('a quatro quilômetros'), a crase é obrigatória.} distância de quatro quilômetros.",
    "O barco ancorou {à|Com distância determinada ('a cem braças'), a crase é obrigatória.} distância de cem braças.",
    "A equipe instalou o sensor {à|Com distância determinada ('a dois metros'), a crase é obrigatória.} distância de dois metros.",
    "A torre foi erguida {à|Com distância determinada ('a cinquenta quilômetros'), a crase é obrigatória.} distância de cinquenta quilômetros.",
    "O fotógrafo posicionou a lente {à|Com distância determinada ('a um metro'), a crase é obrigatória.} distância de um metro.",
    "A placa ficou {à|Com distância determinada ('a doze metros'), a crase é obrigatória.} distância de doze metros.",
    "O observatório está {à|Com distância determinada ('a seis quilômetros'), a crase é obrigatória.} distância de seis quilômetros."
  ]);

  // Facultativo: artigo antes de possessivo feminino, nome próprio feminino e depois de 'até'.
  add("A diretora enviou o convite {à/a|Antes de possessivo feminino, o artigo pode ser usado ou omitido; as duas formas são aceitas.} sua @.", [
    "irmã", "colega", "filha", "prima", "vizinha", "amiga", "professora", "orientadora", "secretária", "assistente", "mãe", "avó",
    "sobrinha", "afilhada", "aluna", "advogada", "médica", "pesquisadora", "editora", "chefe", "companheira", "esposa", "neta",
    "parceira", "tutora", "consultora", "contadora", "representante", "coordenadora", "gerente"
  ]);
  add("A equipe entregou o prêmio {à/a|Antes de nome próprio feminino que admite artigo, o uso do artigo é facultativo.} @.", [
    "Ana", "Beatriz", "Camila", "Daniela", "Eduarda", "Fernanda", "Gabriela", "Helena", "Isabela", "Joana", "Karina", "Larissa",
    "Mariana", "Natália", "Olívia", "Patrícia", "Quitéria", "Rafaela", "Sabrina", "Teresa", "Úrsula", "Valéria", "Wanda", "Ximena",
    "Yara", "Zélia", "Alice", "Bruna", "Carolina", "Débora"
  ]);
  add("Caminhamos até {à/a|Depois de 'até', pode-se empregar ou omitir a preposição 'a'; as duas formas são aceitas.} @.", [
    "entrada principal", "praça", "biblioteca", "escola", "estação", "ponte", "praia", "portaria", "recepção",
    "sala de aula", "universidade", "igreja", "feira", "farmácia", "prefeitura", "clínica", "galeria", "rodoviária",
    "parada", "esquina", "avenida", "margem do rio", "beira do lago", "linha de chegada", "porta dos fundos",
    "casa da avó", "sede do clube", "colina", "cachoeira", "fronteira"
  ]);
})();

App.craseSentences = App.CraseSentenceParser.parseAll(App.craseSentenceTexts);
