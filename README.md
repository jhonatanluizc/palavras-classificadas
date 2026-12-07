# Palavras Classificadas

Um jogo para treinar **classes gramaticais** da língua portuguesa. Você recebe uma frase, pinta cada palavra com a classe que acha certa (substantivo, verbo, adjetivo…) e confere o resultado, ganhando XP, estrelas e conquistas pelo caminho.

Roda direto no navegador, sem instalar nada e sem servidor.

# Site

O jogo está disponível online em: [https://jhonatanluizc.github.io/palavras-classificadas/](https://jhonatanluizc.github.io/palavras-classificadas/)

## Por que este projeto existe

Eu queria praticar classificação de palavras com **muitas frases diferentes**, e não encontrei algo assim pronto: os exercícios que achei traziam poucas frases, sempre as mesmas, e raramente davam feedback palavra por palavra.

A ideia aqui é ter um **banco grande de frases reais** (hoje, mais de 2.000) sorteadas aleatoriamente, para que dê para praticar à vontade sem decorar as respostas.

## Como funciona

1. Escolha uma classe na paleta de baixo (ou use o atalho do teclado).
2. Clique nas palavras da frase para pintá-las com essa classe.
3. Clique em **Conferir** para ver o gabarito: acertos ficam em verde, erros em vermelho com a classe correta e uma explicação.
4. Vá para a próxima frase e continue.

### Gamificação

- **XP e nível:** 10 XP por palavra acertada, com bônus para frases perfeitas.
- **Estrelas:** de 0 a 3 por frase, conforme a porcentagem de acertos.
- **Sequência 🔥:** frases perfeitas seguidas aumentam o bônus.
- **Dica 💡:** revela uma palavra, que não rende XP.
- **Conquistas 🏆:** 8 medalhas para desbloquear.
- **Progresso salvo:** fica no seu navegador (`localStorage`). Ao repetir uma frase, não há XP novamente.

### Treino de crase

Além das classes gramaticais, há uma segunda página, [`crase.html`](crase.html), com mais de 1.000 frases para decidir se cada **a** leva crase. O banco cobre os principais cenários: crase obrigatória, proibida e facultativa, além de casos que dependem do contexto, como **casa**, **terra** e **distância**. Nos casos facultativos, as duas respostas são aceitas. Ao conferir, cada erro vem com a regra explicada. A mecânica, o XP e as conquistas são os mesmos, mas o progresso é salvo separadamente.

As frases ficam em `js/data/sentences.crase.js`, escritas como texto com a lacuna entre chaves e a explicação depois da barra. Casos facultativos aceitam as duas respostas, com as grafias separadas por `/`:

```js
"Fui {à|'Ir' pede 'a' e 'escola' aceita artigo.} escola de bicicleta.",   // com crase
"Começou {a|Antes de verbo nunca há crase.} chover forte de repente.",     // sem crase
"Entreguei o livro {à/a|Antes de possessivo feminino, o artigo pode ser usado ou omitido.} minha irmã." // facultativa; aceita as duas
```

### Treino de pontuação

A terceira página, [`pontuacao.html`](pontuacao.html), traz frases em que você decide o que vai em cada posição marcada com **·**: vírgula, ponto e vírgula, dois-pontos, ponto final, interrogação, exclamação, reticências ou **Sem sinal** (por exemplo, entre sujeito e verbo). Cobre vocativo, aposto, enumeração, adjunto adverbial deslocado, conjunções, orações adjetivas restritivas e explicativas, pergunta direta e indireta, entre outros casos. Ao conferir, cada erro vem com a regra explicada, e o progresso é salvo separadamente.

As frases ficam em `js/data/sentences.pontuacao.js`, escritas como texto com cada posição entre chaves, colada à palavra anterior, e a explicação depois da barra. `_` significa sem sinal, e alternativas aceitas são separadas por `/`. O ponto final que encerra a frase já vem pronto na tela; só os demais sinais são decisão sua:

```js
"Pedro{,|O vocativo é separado por vírgula.} você já fez a lição{?|Pergunta direta termina em interrogação.}",
"A menina{_|Não se separa o sujeito do verbo por vírgula.} comprou um livro{.|}"
```

### Treino de acentuação

A quarta página, [`acentuacao.html`](acentuacao.html), mostra palavras sem acento e você escolhe qual sinal cada uma leva: agudo, circunflexo, til, cedilha ou **Sem acento**. Cobre oxítonas, paroxítonas, proparoxítonas, hiatos, ditongos abertos, monossílabos tônicos, acento diferencial (pôr/por, têm/tem) e as mudanças do Acordo Ortográfico de 2009 (ideia, voo, leem…). Ao conferir, cada erro vem com a regra explicada, e o progresso é salvo separadamente.

As frases ficam em `js/data/sentences.acentuacao.js`, com a palavra entre chaves já escrita corretamente: o sinal é descoberto pela própria grafia. Palavras sem acento usam `@n` para indicar a letra (1, 2, 3…) onde o aluno poderia errar. Se a palavra tem cedilha e outro sinal (ação, açúcar), a cedilha já vem pronta:

```js
"Ele tomou um {café|Oxítona terminada em 'e' leva acento agudo.} sem {açúcar|Paroxítona terminada em 'r' leva acento.}.",
"A {ideia@3|Em paroxítonas, o ditongo 'ei' não leva mais acento.} foi boa."
```

### Treino de concordância

A quinta página, [`concordancia.html`](concordancia.html), traz frases em que você flexiona verbos e adjetivos: singular, plural, masculino, feminino ou **Invariável**. Cobre sujeito composto e posposto, coletivos, verbos impessoais (haver, fazer), partícula **se**, verbo **ser**, adjetivos com mais de um substantivo, palavras como **meio**, **bastante**, **obrigado** e **anexo**, numerais, cores e plurais de compostos. Ao conferir, cada erro vem com a regra explicada, e o progresso é salvo separadamente.

As frases ficam em `js/data/sentences.concordancia.js`. Cada palavra traz a forma-base, as formas possíveis (`S` singular, `P` plural, `M` masculino, `F` feminino, `I` invariável) e a correta marcada com `*`:

```js
"Os alunos {chegar>S=chegou/P=*chegaram|O verbo concorda com o núcleo do sujeito.} cedo."
```

### Treino de regência

A sexta página, [`regencia.html`](regencia.html), pede a preposição que o verbo ou o nome exige: **a, de, em, com, para, por, sobre** ou **Sem preposição**. A contração com o artigo é montada sozinha (a + o = **ao**, em + a = **na**, por + o = **pelo**). Cobre regência verbal (assistir **a**, preferir **a**, esquecer-se **de**, visitar sem preposição…) e nominal (medo **de**, aversão **a**, capaz **de**…). Ao conferir, cada erro vem com a regra explicada, e o progresso é salvo separadamente.

As frases ficam em `js/data/sentences.regencia.js`. A lacuna traz a preposição correta e, depois do `+`, o artigo que se junta a ela. `-` é sem preposição, e alternativas aceitas são separadas por `/`:

```js
"Ontem assisti {a+o|'Assistir' no sentido de ver pede a.} filme.",   // "ao"
"Visitei {-+a|'Visitar' é transitivo direto.} minha avó.",            // só "a"
"Informei o cliente {de/sobre+o|Pede de ou sobre.} problema."         // aceita as duas
```

### Treino de colocação pronominal

A sétima página, [`colocacao.html`](colocacao.html), mostra o verbo com o pronome entre parênteses (por exemplo, `disse (me)`) e você escolhe **próclise** (me disse), **ênclise** (disse-me) ou **mesóclise** (dir-me-ia). Cobre palavras atrativas, verbo no início da frase, imperativo afirmativo, gerúndio, futuro do presente e do pretérito e locuções verbais. Ao conferir, cada erro vem com a regra explicada, e o progresso é salvo separadamente.

As frases ficam em `js/data/sentences.colocacao.js`. A lacuna traz o verbo com o pronome já na posição correta, e a classe é descoberta pela grafia:

```js
"Ninguém {me disse|Palavra negativa atrai o pronome.} a verdade.",   // próclise
"{Diga-me|Imperativo afirmativo: ênclise.} a verdade.",               // ênclise
"{Dar-lhe-ei|Futuro iniciando a frase: mesóclise.} uma resposta."    // mesóclise
```

### Atalhos de teclado

| Tecla | Ação |
|---|---|
| `1`–`9` e `0` | Escolhe a classe (`0` = Interjeição); na crase, `1`–`2`; na pontuação, `1`–`8`; na acentuação e na concordância, `1`–`5`; na regência, `1`–`8`; na colocação pronominal, `1`–`3` |
| `E` | Borracha |
| `H` | Dica |
| `Enter` | Conferir / próxima frase |

## Como rodar

Abra o arquivo `index.html` no navegador. O CSS do Tailwind já está compilado em `css/tailwind.css`, então não é preciso instalar nada para jogar.

Para alterar ou adicionar classes utilitárias do Tailwind, instale as dependências e recompile o CSS:

```bash
npm install
npm run build:css
```

## De onde vêm as frases

Há dois conjuntos de frases:

- **Frases autorais** (`js/data/sentences.curated.js`): poucas, com comentários escritos à mão sobre cada palavra.
- **Frases do corpus [UD Portuguese-Bosque](https://github.com/UniversalDependencies/UD_Portuguese-Bosque)** (`js/data/sentences.bosque.js`): somente a fonte brasileira CETENFolha; frases com erros ortográficos sinalizados são descartadas e algumas grafias pré-Acordo Ortográfico são atualizadas. As anotações gramaticais vêm do corpus, sob licença **CC BY-SA 4.0**.

O script `tools/build_corpus.py` converte as anotações do corpus para as 10 classes usadas aqui:

| No corpus | No jogo |
|---|---|
| Substantivo e nome próprio | Substantivo |
| Adjetivo | Adjetivo (ordinal vira Numeral) |
| Determinante | Artigo ou Pronome |
| Numeral | Numeral |
| Pronome | Pronome |
| Verbo e auxiliar | Verbo |
| Advérbio | Advérbio |
| Preposição | Preposição |
| Conjunção (coordenativa e subordinativa) | Conjunção |
| Interjeição | Interjeição |
| Pontuação | Sem marcação |

Para gerar mais (ou menos) frases, é preciso Python 3 e internet:

```bash
python tools/build_corpus.py 2500
```

> **Atenção:** a anotação do corpus é automática. Em casos pontuais, a classe pode ser discutível (por exemplo, palavras que mudam de classe conforme o contexto). Se achar algo errado, abra uma issue ou corrija.

**Contrações** (do, na, pelo…) aparecem separadas, como **d|o** (preposição + artigo), para dar para marcar cada parte.

## Estrutura (MVVM)

```
index.html                  marcação da página de classes gramaticais
crase.html                  marcação da página de crase
pontuacao.html              marcação da página de pontuação
acentuacao.html             marcação da página de acentuação
concordancia.html           marcação da página de concordância
regencia.html               marcação da página de regência
colocacao.html              marcação da página de colocação pronominal
css/styles.css              visual (compartilhado)
js/
  data/                     frases (curated + bosque, este gerado pelo script; crase escrita à mão)
  model/                    regras e dados, sem DOM
    classCatalog.js           fábrica de catálogos de classes (paleta + borracha)
    grammarClasses.js         as 10 classes gramaticais
    craseClasses.js           "com crase" e "sem crase"
    craseSentenceParser.js    converte frases de crase escritas em texto em tokens
    punctuationClasses.js     os 7 sinais de pontuação e "sem sinal"
    punctuationSentenceParser.js  converte frases de pontuação escritas em texto em tokens
    accentClasses.js          agudo, circunflexo, til, cedilha e "sem acento"
    accentSentenceParser.js   converte frases de acentuação escritas em texto em tokens
    agreementClasses.js       singular, plural, masculino, feminino e invariável
    agreementSentenceParser.js  converte frases de concordância escritas em texto em tokens
    governmentClasses.js      as preposições e "sem preposição"
    governmentSentenceParser.js converte frases de regência em tokens (monta as contrações)
    placementClasses.js       próclise, ênclise e mesóclise
    placementSentenceParser.js  converte frases de colocação pronominal em tokens
    sentenceRepository.js     sorteio de frases
    exercise.js               respostas, dicas e correção
    player.js                 XP, nível, sequência, conquistas, persistência
  viewmodel/
    exerciseViewModel.js    estado da tela e comandos (sem DOM)
  view/
    exerciseView.js         desenha o ViewModel e liga os eventos
  main.js                   conecta as peças (classes gramaticais)
  crase.js                  conecta as peças (crase)
  pontuacao.js              conecta as peças (pontuação)
  acentuacao.js             conecta as peças (acentuação)
  concordancia.js           conecta as peças (concordância)
  regencia.js               conecta as peças (regência)
  colocacao.js              conecta as peças (colocação pronominal)
tools/build_corpus.py       gera o banco de frases
```

Usa JavaScript puro, sem dependências em tempo de execução. O Tailwind é usado apenas para gerar o CSS; os scripts continuam carregados na ordem do `index.html` (e não como módulos ES), para o projeto funcionar ao abrir o arquivo direto, sem servidor.

## Contribuindo e ideias

Estou **aberto a modificações e sugestões** para deixar o projeto melhor e mais completo. Algumas ideias:

- Frases com **comentários didáticos** em mais palavras, não só nas autorais
- Filtros por **dificuldade** ou por **classe** (ex.: treinar só verbos e advérbios)
- **Subclassificação** (substantivo próprio/comum, tipos de pronome, conjunção coordenativa/subordinativa…)
- Revisão das classes de palavras ambíguas no corpus
- Modo **cronometrado** e ranking
- Frases de outras fontes (literatura, provas, vestibulares)
- Mais conquistas, desafios diários e modo escuro/claro
- Testes automatizados

Qualquer pessoa pode propor mudanças: abra uma issue ou um pull request.

## Créditos

- Corpus: [Universal Dependencies – Portuguese Bosque](https://github.com/UniversalDependencies/UD_Portuguese-Bosque) (CC BY-SA 4.0). As frases do arquivo gerado herdam essa licença.
