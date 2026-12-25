// Gerado a partir de data/questions.json para funcionar também em file:// sem erros de CORS
(function (root) {
  const CATEGORIES = {
    todas: { id: "todas", label: "Todas as Categorias", short: "Todas" },
    selecoes: { id: "selecoes", label: "Mundial & Euro", short: "Seleções" },
    champions: { id: "champions", label: "Liga dos Campeões", short: "Champions" },
    portugal: { id: "portugal", label: "Futebol Português", short: "Portugal" },
    lendas: { id: "lendas", label: "Lendas & Clubes", short: "Lendas" }
  };

  const QUESTIONS = [
  {
    "id": "sel-f-01",
    "categoria": "selecoes",
    "dificuldade": "facil",
    "pergunta": "Que seleção venceu o Campeonato do Mundo de 2018 na Rússia?",
    "opcoes": [
      "Brasil",
      "França",
      "Alemanha",
      "Croácia"
    ],
    "correta": 1,
    "dica": "Foi uma final com seis golos em Moscovo frente à Croácia, liderada por Mbappé e Griezmann.",
    "curiosidade": "A França derrotou a Croácia por 4-2 na final e conquistou o seu segundo título mundial."
  },
  {
    "id": "sel-f-02",
    "categoria": "selecoes",
    "dificuldade": "facil",
    "pergunta": "Em que ano conquistou Portugal o seu primeiro Campeonato da Europa?",
    "opcoes": [
      "2004",
      "2012",
      "2016",
      "2020"
    ],
    "correta": 2,
    "dica": "O torneio decorreu em França e a final foi decidida no prolongamento no Stade de France.",
    "curiosidade": "Portugal bateu a anfitriã França por 1-0 em Saint-Denis no dia 10 de julho de 2016."
  },
  {
    "id": "sel-f-03",
    "categoria": "selecoes",
    "dificuldade": "facil",
    "pergunta": "Que país acolheu o Campeonato do Mundo de 2014?",
    "opcoes": [
      "Brasil",
      "Rússia",
      "África do Sul",
      "Alemanha"
    ],
    "correta": 0,
    "dica": "A final foi disputada no mítico Estádio do Maracanã.",
    "curiosidade": "O Brasil organizou o Mundial pela segunda vez (a primeira foi em 1950), com a Alemanha a sagrar-se campeã."
  },
  {
    "id": "sel-f-04",
    "categoria": "selecoes",
    "dificuldade": "facil",
    "pergunta": "Qual é a seleção com mais títulos do Campeonato do Mundo da FIFA?",
    "opcoes": [
      "Alemanha",
      "Itália",
      "Brasil",
      "Argentina"
    ],
    "correta": 2,
    "dica": "É a única seleção pentacampeã mundial, com triunfos entre 1958 e 2002.",
    "curiosidade": "O Brasil soma cinco títulos mundiais: 1958, 1962, 1970, 1994 e 2002."
  },
  {
    "id": "sel-f-05",
    "categoria": "selecoes",
    "dificuldade": "facil",
    "pergunta": "Que seleção venceu o Campeonato do Mundo de 2022 no Catar?",
    "opcoes": [
      "França",
      "Argentina",
      "Croácia",
      "Marrocos"
    ],
    "correta": 1,
    "dica": "Foi o torneio que coroou finalmente Lionel Messi como campeão do mundo.",
    "curiosidade": "Após um empate épico por 3-3, a Argentina venceu a França por 4-2 nos penáltis em Lusail."
  },
  {
    "id": "sel-f-06",
    "categoria": "selecoes",
    "dificuldade": "facil",
    "pergunta": "Que jogador marcou o golo da vitória de Portugal na final do Euro 2016?",
    "opcoes": [
      "Cristiano Ronaldo",
      "Nani",
      "Ricardo Quaresma",
      "Éder"
    ],
    "correta": 3,
    "dica": "Entrou na segunda parte e disparou um remate rasteiro fora da área aos 109 minutos.",
    "curiosidade": "O remate de Éder aos 109 minutos deu a Portugal o primeiro grande troféu internacional da sua história."
  },
  {
    "id": "sel-f-07",
    "categoria": "selecoes",
    "dificuldade": "facil",
    "pergunta": "Que seleção conquistou o Campeonato da Europa de 2024 na Alemanha?",
    "opcoes": [
      "Inglaterra",
      "Espanha",
      "Alemanha",
      "França"
    ],
    "correta": 1,
    "dica": "Venceu todos os sete jogos do torneio, com jovens talentos como Lamine Yamal e Nico Williams.",
    "curiosidade": "A Espanha bateu a Inglaterra por 2-1 em Berlim e tornou-se a primeira seleção com quatro títulos europeus."
  },
  {
    "id": "sel-m-01",
    "categoria": "selecoes",
    "dificuldade": "medio",
    "pergunta": "Que jogador detém o recorde de mais golos marcados em fases finais do Mundial?",
    "opcoes": [
      "Pelé",
      "Miroslav Klose",
      "Ronaldo Nazário",
      "Gerd Müller"
    ],
    "correta": 1,
    "dica": "Um ponta-de-lança alemão que superou o recorde de Ronaldo precisamente no Brasil, em 2014.",
    "curiosidade": "Miroslav Klose apontou 16 golos em quatro Campeonatos do Mundo (2002, 2006, 2010 e 2014)."
  },
  {
    "id": "sel-m-02",
    "categoria": "selecoes",
    "dificuldade": "medio",
    "pergunta": "Que país acolheu e venceu o primeiro Campeonato do Mundo da FIFA, em 1930?",
    "opcoes": [
      "Brasil",
      "Uruguai",
      "Itália",
      "Argentina"
    ],
    "correta": 1,
    "dica": "O Estádio Centenário, em Montevideu, foi construído especialmente para essa edição inaugural.",
    "curiosidade": "O Uruguai bateu a Argentina por 4-2 na final de 1930, celebrando o centenário da sua Constituição."
  },
  {
    "id": "sel-m-03",
    "categoria": "selecoes",
    "dificuldade": "medio",
    "pergunta": "Quem marcou o golo decisivo da Alemanha na final do Mundial de 2014?",
    "opcoes": [
      "Mario Götze",
      "Thomas Müller",
      "Miroslav Klose",
      "André Schürrle"
    ],
    "correta": 0,
    "dica": "Recebeu de peito um cruzamento de Schürrle aos 113 minutos e finalizou de pé esquerdo.",
    "curiosidade": "Aos 22 anos, Mario Götze tornou-se o primeiro suplente a marcar o golo da vitória numa final de Mundial."
  },
  {
    "id": "sel-m-04",
    "categoria": "selecoes",
    "dificuldade": "medio",
    "pergunta": "Que seleção venceu o Euro 2004 disputado em Portugal?",
    "opcoes": [
      "República Checa",
      "Países Baixos",
      "Grécia",
      "Portugal"
    ],
    "correta": 2,
    "dica": "Orientada por Otto Rehhagel, protagonizou uma das maiores surpresas da história do futebol.",
    "curiosidade": "A Grécia venceu Portugal na abertura (2-1) e na final do Estádio da Luz (1-0, golo de Charisteas)."
  },
  {
    "id": "sel-m-05",
    "categoria": "selecoes",
    "dificuldade": "medio",
    "pergunta": "Quem era o selecionador de França na conquista do Mundial de 2018?",
    "opcoes": [
      "Laurent Blanc",
      "Didier Deschamps",
      "Aimé Jacquet",
      "Zinédine Zidane"
    ],
    "correta": 1,
    "dica": "Também já tinha erguido o troféu como capitão francês vinte anos antes, em 1998.",
    "curiosidade": "Didier Deschamps juntou-se a Zagallo e Beckenbauer no restrito clube de campeões mundiais como jogador e treinador."
  },
  {
    "id": "sel-m-06",
    "categoria": "selecoes",
    "dificuldade": "medio",
    "pergunta": "Que seleção venceu o Euro 1992 após ser chamada de última hora em substituição da Jugoslávia?",
    "opcoes": [
      "Suécia",
      "Dinamarca",
      "Países Baixos",
      "Escócia"
    ],
    "correta": 1,
    "dica": "Contava com Peter Schmeichel na baliza e Brian Laudrup no ataque.",
    "curiosidade": "A Dinamarca não se tinha apurado em campo, mas venceu a Alemanha por 2-0 na final em Gotemburgo."
  },
  {
    "id": "sel-m-07",
    "categoria": "selecoes",
    "dificuldade": "medio",
    "pergunta": "Quem foi o capitão da seleção brasileira campeã do mundo em 1994?",
    "opcoes": [
      "Dunga",
      "Romário",
      "Taffarel",
      "Cafu"
    ],
    "correta": 0,
    "dica": "Médio-defensivo aguerrido que anos mais tarde também orientou a seleção como técnico.",
    "curiosidade": "Dunga ergueu o tetra em Pasadena após a vitória sobre a Itália nos penáltis (3-2 depois de 0-0)."
  },
  {
    "id": "sel-d-01",
    "categoria": "selecoes",
    "dificuldade": "dificil",
    "pergunta": "Que jogador marcou o golo mais rápido da história dos Mundiais (aos 11 segundos, em 2002)?",
    "opcoes": [
      "Hakan Şükür",
      "Clint Dempsey",
      "Bryan Robson",
      "Václav Mašek"
    ],
    "correta": 0,
    "dica": "Foi o ponta-de-lança da Turquia no jogo de atribuição do 3.º lugar frente à Coreia do Sul.",
    "curiosidade": "Hakan Şükür precisou de apenas 10,89 segundos para inaugurar o marcador frente à Coreia do Sul em Daegu."
  },
  {
    "id": "sel-d-02",
    "categoria": "selecoes",
    "dificuldade": "dificil",
    "pergunta": "Que avançado detém o recorde de mais golos numa única edição do Mundial (13 golos em 1958)?",
    "opcoes": [
      "Sándor Kocsis",
      "Just Fontaine",
      "Gerd Müller",
      "Eusébio"
    ],
    "correta": 1,
    "dica": "Jogava pela França no Mundial da Suécia e, curiosamente, usou botas emprestadas durante o torneio.",
    "curiosidade": "Just Fontaine marcou 13 golos em apenas seis jogos no Mundial de 1958, um recorde que permanece intacto."
  },
  {
    "id": "sel-d-03",
    "categoria": "selecoes",
    "dificuldade": "dificil",
    "pergunta": "Qual foi a seleção vencedora do primeiro Campeonato da Europa, disputado em 1960?",
    "opcoes": [
      "Jugoslávia",
      "Checoslováquia",
      "União Soviética",
      "França"
    ],
    "correta": 2,
    "dica": "Tinha na baliza o lendário Lev Yashin e venceu a final em Paris após prolongamento.",
    "curiosidade": "A União Soviética derrotou a Jugoslávia por 2-1 no Parque dos Príncipes, com golo decisivo de Viktor Ponedelnik."
  },
  {
    "id": "sel-d-04",
    "categoria": "selecoes",
    "dificuldade": "dificil",
    "pergunta": "Em que Mundial marcou Geoff Hurst o primeiro hat-trick de sempre numa final?",
    "opcoes": [
      "1954",
      "1962",
      "1966",
      "1970"
    ],
    "correta": 2,
    "dica": "Aconteceu em Wembley, num duelo memorável entre Inglaterra e Alemanha Ocidental.",
    "curiosidade": "A Inglaterra venceu por 4-2 em 1966; só 56 anos depois (Mbappé em 2022) voltou a haver um hat-trick numa final."
  },
  {
    "id": "sel-d-05",
    "categoria": "selecoes",
    "dificuldade": "dificil",
    "pergunta": "Que guarda-redes italiano foi o capitão campeão do mundo em 1982, aos 40 anos?",
    "opcoes": [
      "Walter Zenga",
      "Dino Zoff",
      "Gianluca Pagliuca",
      "Enrico Albertosi"
    ],
    "correta": 1,
    "dica": "É até hoje o futebolista mais velho de sempre a conquistar um Campeonato do Mundo.",
    "curiosidade": "Dino Zoff ergueu a taça em Madrid com 40 anos e 133 dias, coroando a vitória italiana por 3-1 sobre a Alemanha Ocidental."
  },
  {
    "id": "sel-d-06",
    "categoria": "selecoes",
    "dificuldade": "dificil",
    "pergunta": "Que seleção venceu a Copa América de 2015 nos penáltis, somando o seu primeiro grande título?",
    "opcoes": [
      "Colômbia",
      "Peru",
      "Chile",
      "Paraguai"
    ],
    "correta": 2,
    "dica": "Jogava em casa, em Santiago, e Alexis Sánchez bateu o penálti decisivo à Panenka frente à Argentina.",
    "curiosidade": "O Chile bateu a Argentina nos penáltis em 2015 e repetiu a proeza logo no ano seguinte, na Copa América Centenário."
  },
  {
    "id": "ucl-f-01",
    "categoria": "champions",
    "dificuldade": "facil",
    "pergunta": "Que clube detém o recorde absoluto de títulos da Liga dos Campeões?",
    "opcoes": [
      "FC Barcelona",
      "Liverpool FC",
      "Real Madrid",
      "AC Milan"
    ],
    "correta": 2,
    "dica": "O gigante espanhol do Santiago Bernabéu domina a prova desde a edição inaugural de 1956.",
    "curiosidade": "O Real Madrid lidera isolado o palmarés europeu, tendo conquistado o seu 15.º título em 2024 em Wembley."
  },
  {
    "id": "ucl-f-02",
    "categoria": "champions",
    "dificuldade": "facil",
    "pergunta": "Por que clube venceu Cristiano Ronaldo a sua primeira Liga dos Campeões, em 2008?",
    "opcoes": [
      "Real Madrid",
      "Manchester United",
      "Juventus",
      "Sporting CP"
    ],
    "correta": 1,
    "dica": "Foi em Moscovo, frente ao Chelsea, sob o comando de Sir Alex Ferguson.",
    "curiosidade": "Ronaldo marcou de cabeça o golo do Manchester United no empate 1-1 antes do triunfo nos penáltis."
  },
  {
    "id": "ucl-f-03",
    "categoria": "champions",
    "dificuldade": "facil",
    "pergunta": "Que clube inglês conquistou a sua primeira Liga dos Campeões em 2023, completando o triplete?",
    "opcoes": [
      "Arsenal",
      "Chelsea",
      "Manchester City",
      "Tottenham"
    ],
    "correta": 2,
    "dica": "Orientado por Pep Guardiola, contou com os portugueses Rúben Dias e Bernardo Silva na final.",
    "curiosidade": "O Manchester City venceu o Inter de Milão por 1-0 em Istambul com um golo de Rodri aos 68 minutos."
  },
  {
    "id": "ucl-f-04",
    "categoria": "champions",
    "dificuldade": "facil",
    "pergunta": "Qual é o clube italiano com mais títulos da Liga dos Campeões?",
    "opcoes": [
      "Juventus",
      "Inter de Milão",
      "AC Milan",
      "AS Roma"
    ],
    "correta": 2,
    "dica": "É o segundo clube mais titulado de toda a Europa, com sete troféus no museu de San Siro.",
    "curiosidade": "O AC Milan soma sete Taças/Ligas dos Campeões (1963, 1969, 1989, 1990, 1994, 2003 e 2007)."
  },
  {
    "id": "ucl-f-05",
    "categoria": "champions",
    "dificuldade": "facil",
    "pergunta": "Que treinador liderou o Real Madrid na conquista de três Champions consecutivas (2016–2018)?",
    "opcoes": [
      "Carlo Ancelotti",
      "Zinédine Zidane",
      "José Mourinho",
      "Vicente del Bosque"
    ],
    "correta": 1,
    "dica": "Antigo número 5 dos merengues, assumiu o comando técnico a meio da época 2015/16.",
    "curiosidade": "Zinédine Zidane é o único treinador da era moderna da Liga dos Campeões a vencer três edições seguidas."
  },
  {
    "id": "ucl-f-06",
    "categoria": "champions",
    "dificuldade": "facil",
    "pergunta": "Que jogador marcou um célebre golo de pontapé de bicicleta na final da Champions de 2018?",
    "opcoes": [
      "Cristiano Ronaldo",
      "Karim Benzema",
      "Gareth Bale",
      "Sadio Mané"
    ],
    "correta": 2,
    "dica": "O extremo galês entrou como suplente em Kiev e bisou frente ao Liverpool.",
    "curiosidade": "Gareth Bale precisou de menos de três minutos em campo para executar o pontapé de bicicleta após cruzamento de Marcelo."
  },
  {
    "id": "ucl-f-07",
    "categoria": "champions",
    "dificuldade": "facil",
    "pergunta": "Que clube português venceu a Liga dos Campeões em 2004 sob o comando de José Mourinho?",
    "opcoes": [
      "SL Benfica",
      "Sporting CP",
      "FC Porto",
      "SC Braga"
    ],
    "correta": 2,
    "dica": "Venceu o Mónaco por 3-0 em Gelsenkirchen com golos de Carlos Alberto, Deco e Alenichev.",
    "curiosidade": "O FC Porto conquistou o seu segundo título europeu em 2004, um ano após vencer a Taça UEFA."
  },
  {
    "id": "ucl-m-01",
    "categoria": "champions",
    "dificuldade": "medio",
    "pergunta": "Quem marcou o golo da reviravolta nos descontos da final da Champions de 1999 pelo Manchester United?",
    "opcoes": [
      "Ole Gunnar Solskjær",
      "Teddy Sheringham",
      "Ryan Giggs",
      "David Beckham"
    ],
    "correta": 0,
    "dica": "Sheringham empatou aos 90+1 minutos e o avançado norueguês selou o 2-1 dois minutos depois.",
    "curiosidade": "O Manchester United deu a volta frente ao Bayern Munique em Camp Nou em apenas 102 segundos de descontos."
  },
  {
    "id": "ucl-m-02",
    "categoria": "champions",
    "dificuldade": "medio",
    "pergunta": "Em que cidade decorreu a final de 2005 em que o Liverpool recuperou de 0-3 frente ao AC Milan?",
    "opcoes": [
      "Atenas",
      "Istambul",
      "Moscovo",
      "Roma"
    ],
    "correta": 1,
    "dica": "O jogo ficou eternizado na história do futebol como o 'Milagre de...' no Estádio Olímpico Atatürk.",
    "curiosidade": "O Liverpool marcou três golos em seis minutos na segunda parte e venceu nos penáltis com Jerzy Dudek em destaque."
  },
  {
    "id": "ucl-m-03",
    "categoria": "champions",
    "dificuldade": "medio",
    "pergunta": "Qual foi o primeiro clube francês a vencer a Liga dos Campeões, em 1993?",
    "opcoes": [
      "Paris Saint-Germain",
      "AS Mónaco",
      "Olympique de Marselha",
      "Olympique Lyon"
    ],
    "correta": 2,
    "dica": "Derrotou o poderoso AC Milan em Munique por 1-0, com um cabeceamento de Basile Boli.",
    "curiosidade": "O Olympique de Marselha venceu a primeira edição rebatizada de UEFA Champions League, na época 1992/93."
  },
  {
    "id": "ucl-m-04",
    "categoria": "champions",
    "dificuldade": "medio",
    "pergunta": "Que jogador marcou o único golo da final da Champions de 2021 no Estádio do Dragão?",
    "opcoes": [
      "Mason Mount",
      "Kai Havertz",
      "Timo Werner",
      "N'Golo Kanté"
    ],
    "correta": 1,
    "dica": "O médio-ofensivo alemão do Chelsea contornou Ederson aos 42 minutos após passe de Mason Mount.",
    "curiosidade": "O Chelsea bateu o Manchester City por 1-0 no Porto, conquistando o seu segundo troféu da Liga dos Campeões."
  },
  {
    "id": "ucl-m-05",
    "categoria": "champions",
    "dificuldade": "medio",
    "pergunta": "Que clube alemão venceu a final da Champions de 1997 frente à Juventus (3-1)?",
    "opcoes": [
      "Bayern Munique",
      "Borussia Dortmund",
      "Hamburgo",
      "Bayer Leverkusen"
    ],
    "correta": 1,
    "dica": "O português Paulo Sousa alinhou a titular nessa equipa amarela e negra orientada por Ottmar Hitzfeld.",
    "curiosidade": "Karl-Heinz Riedle bisou e o jovem Lars Ricken marcou um chapéu inesquecível 16 segundos após entrar em campo."
  },
  {
    "id": "ucl-m-06",
    "categoria": "champions",
    "dificuldade": "medio",
    "pergunta": "Que clube venceu a Champions de 2020 no Estádio da Luz com um registo 100% vitorioso?",
    "opcoes": [
      "Paris Saint-Germain",
      "Liverpool FC",
      "Bayern Munique",
      "RB Leipzig"
    ],
    "correta": 2,
    "dica": "Bateu o PSG por 1-0 na final de Lisboa, com golo de Kingsley Coman.",
    "curiosidade": "O Bayern Munique venceu todos os 11 jogos da edição 2019/20, um feito inédito na história da competição."
  },
  {
    "id": "ucl-m-07",
    "categoria": "champions",
    "dificuldade": "medio",
    "pergunta": "Quem é o único futebolista a conquistar a Liga dos Campeões por três clubes diferentes?",
    "opcoes": [
      "Cristiano Ronaldo",
      "Clarence Seedorf",
      "Toni Kroos",
      "Samuel Eto'o"
    ],
    "correta": 1,
    "dica": "Médio neerlandês que ergueu a taça em clubes dos Países Baixos, Espanha e Itália.",
    "curiosidade": "Clarence Seedorf venceu a prova pelo Ajax (1995), pelo Real Madrid (1998) e pelo AC Milan (2003 e 2007)."
  },
  {
    "id": "ucl-d-01",
    "categoria": "champions",
    "dificuldade": "dificil",
    "pergunta": "Que avançado húngaro marcou quatro golos na lendária final de 1960 (Real Madrid 7-3 Eintracht Frankfurt)?",
    "opcoes": [
      "Sándor Kocsis",
      "Ferenc Puskás",
      "Nándor Hidegkuti",
      "László Kubala"
    ],
    "correta": 1,
    "dica": "Hoje o prémio da FIFA para o golo mais bonito do ano tem o seu nome.",
    "curiosidade": "Em Hampden Park, Puskás fez quatro golos e Alfredo Di Stéfano três na vitória do Real Madrid perante 127 mil adeptos."
  },
  {
    "id": "ucl-d-02",
    "categoria": "champions",
    "dificuldade": "dificil",
    "pergunta": "Que clube romeno venceu a Taça dos Campeões Europeus de 1986 frente ao Barcelona nos penáltis?",
    "opcoes": [
      "Dinamo Bucareste",
      "Steaua Bucareste",
      "CFR Cluj",
      "Rapid Bucareste"
    ],
    "correta": 1,
    "dica": "O seu guarda-redes Helmuth Duckadam ficou na história ao defender quatro penáltis consecutivos em Sevilha.",
    "curiosidade": "O Steaua Bucareste tornou-se o primeiro clube da Europa de Leste a erguer a Taça dos Campeões Europeus."
  },
  {
    "id": "ucl-d-03",
    "categoria": "champions",
    "dificuldade": "dificil",
    "pergunta": "Qual foi o primeiro clube britânico a vencer a Taça dos Campeões Europeus, em 1967, em Lisboa?",
    "opcoes": [
      "Manchester United",
      "Liverpool FC",
      "Celtic",
      "Rangers"
    ],
    "correta": 2,
    "dica": "Os jogadores dessa equipa escocesa ficaram imortalizados como os 'Leões de Lisboa'.",
    "curiosidade": "O Celtic bateu o Inter de Milão por 2-1 no Estádio Nacional do Jamor com um plantel nascido todo a menos de 50 km de Glasgow."
  },
  {
    "id": "ucl-d-04",
    "categoria": "champions",
    "dificuldade": "dificil",
    "pergunta": "Que clube inglês conquistou duas Taças dos Campeões consecutivas (1979 e 1980) com Brian Clough?",
    "opcoes": [
      "Aston Villa",
      "Leeds United",
      "Nottingham Forest",
      "Everton"
    ],
    "correta": 2,
    "dica": "Tem a curiosidade única de possuir mais títulos europeus (2) do que campeonatos ingleses (1).",
    "curiosidade": "Recém-promovido da segunda divisão em 1977, o Nottingham Forest foi campeão inglês em 1978 e bicampeão europeu em 1979 e 1980."
  },
  {
    "id": "ucl-d-05",
    "categoria": "champions",
    "dificuldade": "dificil",
    "pergunta": "Que jogador marcou de calcanhar na final de 1987, empatando o jogo antes da vitória do FC Porto sobre o Bayern?",
    "opcoes": [
      "Paulo Futre",
      "Rabah Madjer",
      "Juary",
      "Fernando Gomes"
    ],
    "correta": 1,
    "dica": "Internacional argelino cujo gesto técnico em Viena passou a ser chamado pelo seu próprio apelido.",
    "curiosidade": "Madjer empatou aos 77 minutos de calcanhar e assistiu Juary três minutos depois para o 2-1 final do FC Porto."
  },
  {
    "id": "ucl-d-06",
    "categoria": "champions",
    "dificuldade": "dificil",
    "pergunta": "Que guarda-redes espanhol se tornou em 2000 o mais jovem de sempre a vencer uma final da Champions (aos 19 anos)?",
    "opcoes": [
      "Víctor Valdés",
      "Iker Casillas",
      "Santiago Cañizares",
      "Pepe Reina"
    ],
    "correta": 1,
    "dica": "Festejou o seu 19.º aniversário apenas quatro dias antes da final Real Madrid–Valência em Paris.",
    "curiosidade": "Iker Casillas manteve a baliza a zeros no 3-0 sobre o Valência, iniciando uma carreira lendária com três Champions no currículo."
  },
  {
    "id": "pt-f-01",
    "categoria": "portugal",
    "dificuldade": "facil",
    "pergunta": "Em que clube português iniciou Cristiano Ronaldo a sua carreira profissional sénior?",
    "opcoes": [
      "SL Benfica",
      "FC Porto",
      "Sporting CP",
      "CD Nacional"
    ],
    "correta": 2,
    "dica": "Formou-se em Alcochete e deslumbrou na inauguração do novo Estádio José Alvalade em 2003.",
    "curiosidade": "Depois de brilhar frente ao Manchester United num particular de inauguração em agosto de 2003, Ronaldo foi contratado dias depois."
  },
  {
    "id": "pt-f-02",
    "categoria": "portugal",
    "dificuldade": "facil",
    "pergunta": "Que ícone português venceu a Bola de Ouro em 1965 e ficou conhecido como o 'Pantera Negra'?",
    "opcoes": [
      "Luís Figo",
      "Eusébio",
      "Mário Coluna",
      "Paulo Futre"
    ],
    "correta": 1,
    "dica": "Nascido em Moçambique, tornou-se a maior figura histórica do SL Benfica e do Mundial de 1966.",
    "curiosidade": "Eusébio foi o primeiro jogador português a vencer a Bola de Ouro e ganhou duas Botas de Ouro europeias."
  },
  {
    "id": "pt-f-03",
    "categoria": "portugal",
    "dificuldade": "facil",
    "pergunta": "Qual é o clube com mais títulos de campeão nacional da Primeira Liga portuguesa?",
    "opcoes": [
      "FC Porto",
      "Sporting CP",
      "SL Benfica",
      "Boavista FC"
    ],
    "correta": 2,
    "dica": "Conhecido como as 'Águias', lidera o ranking histórico do campeonato desde a década de 1960.",
    "curiosidade": "O SL Benfica lidera o palmarés nacional com mais de três dezenas de campeonatos conquistados."
  },
  {
    "id": "pt-f-04",
    "categoria": "portugal",
    "dificuldade": "facil",
    "pergunta": "Em que dois anos conquistou o SL Benfica a Taça dos Campeões Europeus?",
    "opcoes": [
      "1958 e 1959",
      "1961 e 1962",
      "1965 e 1966",
      "1968 e 1969"
    ],
    "correta": 1,
    "dica": "Quebrou a hegemonia de cinco títulos seguidos do Real Madrid, batendo primeiro o Barcelona e depois os merengues.",
    "curiosidade": "O Benfica bateu o Barcelona (3-2) em Berna em 1961 e o Real Madrid (5-3) em Amesterdão em 1962."
  },
  {
    "id": "pt-f-05",
    "categoria": "portugal",
    "dificuldade": "facil",
    "pergunta": "Que treinador português venceu a Liga dos Campeões por dois clubes diferentes?",
    "opcoes": [
      "Jorge Jesus",
      "Fernando Santos",
      "José Mourinho",
      "André Villas-Boas"
    ],
    "correta": 2,
    "dica": "Alcançou o feito pelo FC Porto em 2004 e pelo Inter de Milão em 2010.",
    "curiosidade": "José Mourinho foi também o primeiro treinador a conquistar todas as três grandes competições europeias da UEFA (Champions, Liga Europa e Liga Conferência)."
  },
  {
    "id": "pt-f-06",
    "categoria": "portugal",
    "dificuldade": "facil",
    "pergunta": "Que competição internacional conquistou Portugal em 2019 no Estádio do Dragão?",
    "opcoes": [
      "Taça das Confederações",
      "Liga das Nações da UEFA",
      "Campeonato da Europa",
      "Torneio Olímpico"
    ],
    "correta": 1,
    "dica": "Foi a edição inaugural desta prova da UEFA, decidida com um golo de Gonçalo Guedes frente aos Países Baixos.",
    "curiosidade": "Portugal venceu a Suíça (3-1 com hat-trick de Ronaldo) e os Países Baixos (1-0) para inaugurar o palmarés da Liga das Nações."
  },
  {
    "id": "pt-f-07",
    "categoria": "portugal",
    "dificuldade": "facil",
    "pergunta": "Que clube português conquistou a Taça UEFA de 2003 frente ao Celtic em Sevilha?",
    "opcoes": [
      "Sporting CP",
      "SL Benfica",
      "FC Porto",
      "Boavista FC"
    ],
    "correta": 2,
    "dica": "Derlei marcou o célebre 'golo de prata' no prolongamento para selar o 3-2 final.",
    "curiosidade": "A vitória de 2003 em Sevilha iniciou a caminhada europeia que culminaria na Champions de 2004."
  },
  {
    "id": "pt-m-01",
    "categoria": "portugal",
    "dificuldade": "medio",
    "pergunta": "Que futebolista português conquistou a Bola de Ouro no ano 2000?",
    "opcoes": [
      "Rui Costa",
      "Luís Figo",
      "Deco",
      "Paulo Sousa"
    ],
    "correta": 1,
    "dica": "Brilhou no Euro 2000 pela Seleção e protagonizou nesse verão a transferência mais mediática entre Barcelona e Real Madrid.",
    "curiosidade": "Luís Figo superou Zinédine Zidane na votação de 2000 e venceu também o prémio FIFA World Player em 2001."
  },
  {
    "id": "pt-m-02",
    "categoria": "portugal",
    "dificuldade": "medio",
    "pergunta": "Qual foi o único clube fora dos 'três grandes' a vencer a Primeira Liga no século XXI?",
    "opcoes": [
      "SC Braga",
      "Vitória SC",
      "Boavista FC",
      "CF Os Belenenses"
    ],
    "correta": 2,
    "dica": "As 'Panteras' do Estádio do Bessa sagraram-se campeãs em 2000/01 sob orientação de Jaime Pacheco.",
    "curiosidade": "O Boavista FC terminou a época 2000/01 com 77 pontos, um a mais do que o FC Porto, num marco inesquecível do futebol português."
  },
  {
    "id": "pt-m-03",
    "categoria": "portugal",
    "dificuldade": "medio",
    "pergunta": "Em que Campeonato do Mundo alcançou Portugal o 3.º lugar, a sua melhor classificação histórica?",
    "opcoes": [
      "1966",
      "1986",
      "2006",
      "2018"
    ],
    "correta": 0,
    "dica": "A equipa dos 'Magriços' estreou-se nessa edição em Inglaterra e só caiu nas meias-finais frente aos anfitriões.",
    "curiosidade": "Portugal bateu a União Soviética por 2-1 no jogo do 3.º lugar em Wembley, com Eusébio a sagrar-se melhor marcador (9 golos)."
  },
  {
    "id": "pt-m-04",
    "categoria": "portugal",
    "dificuldade": "medio",
    "pergunta": "Que clube português venceu a Taça das Taças em 1964 frente ao MTK Budapeste?",
    "opcoes": [
      "SL Benfica",
      "FC Porto",
      "Sporting CP",
      "Académica"
    ],
    "correta": 2,
    "dica": "O golo decisivo no jogo de desempate em Antuérpia foi marcado diretamente de pontapé de canto por João Morais.",
    "curiosidade": "O lendário 'cantinho do Morais' selou a vitória por 1-0 do Sporting CP após um empate 3-3 na primeira final em Bruxelas."
  },
  {
    "id": "pt-m-05",
    "categoria": "portugal",
    "dificuldade": "medio",
    "pergunta": "Que avançado marcou quatro golos na reviravolta de Portugal por 5-3 frente à Coreia do Norte em 1966?",
    "opcoes": [
      "José Torres",
      "Eusébio",
      "José Augusto",
      "Simões"
    ],
    "correta": 1,
    "dica": "Portugal perdia por 0-3 aos 25 minutos nos quartos-de-final em Liverpool antes da sua exibição lendária.",
    "curiosidade": "Eusébio marcou quatro golos consecutivos entre os minutos 27 e 59, e José Augusto fechou o marcador em 5-3."
  },
  {
    "id": "pt-m-06",
    "categoria": "portugal",
    "dificuldade": "medio",
    "pergunta": "Que clube russo derrotou o Sporting CP na final da Taça UEFA de 2005 em Alvalade?",
    "opcoes": [
      "Zenit",
      "CSKA Moscovo",
      "Spartak Moscovo",
      "Lokomotiv Moscovo"
    ],
    "correta": 1,
    "dica": "O Sporting chegou a estar a vencer por 1-0 com golo de Rogério, mas sofreu três golos na segunda parte.",
    "curiosidade": "O CSKA Moscovo venceu por 3-1 no Estádio José Alvalade, tornando-se o primeiro clube russo a conquistar um troféu europeu."
  },
  {
    "id": "pt-m-07",
    "categoria": "portugal",
    "dificuldade": "medio",
    "pergunta": "Quem marcou o único golo da final portuguesa da Liga Europa de 2011 (FC Porto 1-0 SC Braga)?",
    "opcoes": [
      "Hulk",
      "Radamel Falcao",
      "Fredy Guarín",
      "James Rodríguez"
    ],
    "correta": 1,
    "dica": "Avançado colombiano que cabeceou certeiro após cruzamento de Guarín em Dublin.",
    "curiosidade": "Radamel Falcao terminou a Liga Europa 2010/11 com 17 golos, estabelecendo o recorde absoluto numa só edição da prova."
  },
  {
    "id": "pt-d-01",
    "categoria": "portugal",
    "dificuldade": "dificil",
    "pergunta": "Além do Boavista, qual é o único outro clube fora dos 'três grandes' a vencer a Primeira Liga portuguesa?",
    "opcoes": [
      "Vitória de Setúbal",
      "CF Os Belenenses",
      "SC Braga",
      "Académica de Coimbra"
    ],
    "correta": 1,
    "dica": "Conquistou o título nacional na época de 1945/46, sediado na zona de Belém, em Lisboa.",
    "curiosidade": "O Belenenses sagrou-se campeão nacional em 1945/46, superando o Benfica por um ponto na última jornada."
  },
  {
    "id": "pt-d-02",
    "categoria": "portugal",
    "dificuldade": "dificil",
    "pergunta": "Em que anos conquistou Portugal o bicampeonato mundial de Sub-20 sob comando de Carlos Queiroz?",
    "opcoes": [
      "1987 e 1989",
      "1989 e 1991",
      "1991 e 1993",
      "1993 e 1995"
    ],
    "correta": 1,
    "dica": "A primeira conquista foi em Riade e a segunda perante 127 mil espetadores no antigo Estádio da Luz.",
    "curiosidade": "As conquistas de 1989 e 1991 revelaram a famosa 'Geração de Ouro', com nomes como Luís Figo, Rui Costa, João Pinto e Paulo Sousa."
  },
  {
    "id": "pt-d-03",
    "categoria": "portugal",
    "dificuldade": "dificil",
    "pergunta": "Quem é o melhor marcador de sempre da história da Primeira Liga portuguesa (331 golos)?",
    "opcoes": [
      "Eusébio",
      "Fernando Gomes",
      "Fernando Peyroteo",
      "Matateu"
    ],
    "correta": 2,
    "dica": "Liderou a famosa linha avançada dos 'Cinco Violinos' do Sporting CP com uma média superior a 1,6 golos por jogo.",
    "curiosidade": "Fernando Peyroteo apontou 331 golos em apenas 197 jogos de campeonato, um dos rácios mais extraordinários do futebol mundial."
  },
  {
    "id": "pt-d-04",
    "categoria": "portugal",
    "dificuldade": "dificil",
    "pergunta": "Que treinador húngaro conduziu o SL Benfica aos títulos europeus de 1961 e 1962?",
    "opcoes": [
      "Gusztáv Sebes",
      "Béla Guttmann",
      "Otto Glória",
      "Lajos Czeizler"
    ],
    "correta": 1,
    "dica": "Ficou também famoso pela lendária frase proferida ao sair do clube sobre os '100 anos'.",
    "curiosidade": "Béla Guttmann também foi campeão nacional pelo FC Porto em 1958/59 antes de rumar ao Benfica e revolucionar o futebol europeu."
  },
  {
    "id": "pt-d-05",
    "categoria": "portugal",
    "dificuldade": "dificil",
    "pergunta": "Que guarda-redes português defendeu um penálti sem luvas e marcou logo depois frente à Inglaterra no Euro 2004?",
    "opcoes": [
      "Vítor Baía",
      "Ricardo",
      "Quim",
      "Eduardo"
    ],
    "correta": 1,
    "dica": "Aconteceu nos quartos-de-final no Estádio da Luz, travando o remate de Darius Vassell.",
    "curiosidade": "Ricardo tirou as luvas antes do remate de Vassell, defendeu com as mãos nuas e converteu de imediato o penálti decisivo."
  },
  {
    "id": "pt-d-06",
    "categoria": "portugal",
    "dificuldade": "dificil",
    "pergunta": "Que jogador marcou no prolongamento sob neve intensa o golo da vitória do FC Porto na Intercontinental de 1987?",
    "opcoes": [
      "Fernando Gomes",
      "Rabah Madjer",
      "António Sousa",
      "Rui Barros"
    ],
    "correta": 1,
    "dica": "Fernando Gomes marcou o primeiro golo, mas o chapéu decisivo frente ao Peñarol em Tóquio foi do craque argelino.",
    "curiosidade": "Sob forte nevão em Tóquio, o FC Porto bateu o Peñarol por 2-1, com Madjer a faturar aos 109 minutos."
  },
  {
    "id": "len-f-01",
    "categoria": "lendas",
    "dificuldade": "facil",
    "pergunta": "Que avançado brasileiro ficou mundialmente conhecido pela alcunha de 'O Fenómeno'?",
    "opcoes": [
      "Ronaldinho Gaúcho",
      "Ronaldo Nazário",
      "Romário",
      "Rivaldo"
    ],
    "correta": 1,
    "dica": "Venceu duas Bolas de Ouro e foi o melhor marcador do Mundial de 2002 com 8 golos.",
    "curiosidade": "Ronaldo Nazário recebeu a alcunha 'Il Fenomeno' em Itália, durante a sua passagem explosiva pelo Inter de Milão."
  },
  {
    "id": "len-f-02",
    "categoria": "lendas",
    "dificuldade": "facil",
    "pergunta": "Que clube inglês surpreendeu o mundo ao vencer a Premier League de 2015/16?",
    "opcoes": [
      "Chelsea",
      "Manchester City",
      "Leicester City",
      "Tottenham"
    ],
    "correta": 2,
    "dica": "Treinado por Claudio Ranieri, teve em Jamie Vardy, Riyad Mahrez e N'Golo Kanté as suas grandes figuras.",
    "curiosidade": "O Leicester City arrancou a época com probabilidades de 5000 para 1 nas casas de apostas britânicas."
  },
  {
    "id": "len-f-03",
    "categoria": "lendas",
    "dificuldade": "facil",
    "pergunta": "Que jogador detém o recorde absoluto de mais Bolas de Ouro conquistadas?",
    "opcoes": [
      "Cristiano Ronaldo",
      "Lionel Messi",
      "Michel Platini",
      "Johan Cruyff"
    ],
    "correta": 1,
    "dica": "O astro argentino soma oito troféus, conquistados entre 2009 e 2023.",
    "curiosidade": "Lionel Messi venceu oito Bolas de Ouro (2009, 2010, 2011, 2012, 2015, 2019, 2021 e 2023), seguido por Cristiano Ronaldo com cinco."
  },
  {
    "id": "len-f-04",
    "categoria": "lendas",
    "dificuldade": "facil",
    "pergunta": "Como é mundialmente conhecido o emblemático estádio do Boca Juniors em Buenos Aires?",
    "opcoes": [
      "El Monumental",
      "La Bombonera",
      "Maracanã",
      "Estádio Azteca"
    ],
    "correta": 1,
    "dica": "O nome popular deve-se à sua forma compacta e vertical, semelhante a uma caixa de bombons.",
    "curiosidade": "Inaugurado em 1940, o Estádio Alberto J. Armando é famoso pela acústica intensa e pela vibração das bancadas."
  },
  {
    "id": "len-f-05",
    "categoria": "lendas",
    "dificuldade": "facil",
    "pergunta": "Que lenda do futebol mundial ficou eternizada como o 'Rei do Futebol'?",
    "opcoes": [
      "Pelé",
      "Diego Maradona",
      "Alfredo Di Stéfano",
      "Johan Cruyff"
    ],
    "correta": 0,
    "dica": "É até hoje o único jogador da história a conquistar três Campeonatos do Mundo.",
    "curiosidade": "Edson Arantes do Nascimento, Pelé, venceu os Mundiais de 1958 (aos 17 anos), 1962 e 1970 pelo Brasil."
  },
  {
    "id": "len-f-06",
    "categoria": "lendas",
    "dificuldade": "facil",
    "pergunta": "Que clube conquistou a Libertadores de 2019 sob comando do treinador português Jorge Jesus?",
    "opcoes": [
      "Boca Juniors",
      "River Plate",
      "Flamengo",
      "Palmeiras"
    ],
    "correta": 2,
    "dica": "Gabigol marcou dois golos nos últimos minutos da final em Lima para virar o jogo frente ao River Plate.",
    "curiosidade": "Jorge Jesus tornou-se em 2019 o primeiro treinador europeu a conquistar a Taça Libertadores em quase três décadas."
  },
  {
    "id": "len-f-07",
    "categoria": "lendas",
    "dificuldade": "facil",
    "pergunta": "Quem se tornou em 2023 o melhor marcador oficial da história da Seleção Brasileira segundo a FIFA?",
    "opcoes": [
      "Romário",
      "Pelé",
      "Neymar",
      "Ronaldo Nazário"
    ],
    "correta": 2,
    "dica": "Bisou frente à Bolívia em setembro de 2023 para chegar aos 79 golos em jogos oficiais pela 'Canarinha'.",
    "curiosidade": "Neymar ultrapassou a marca oficial da FIFA de 77 golos de Pelé em Belém, no apuramento para o Mundial."
  },
  {
    "id": "len-m-01",
    "categoria": "lendas",
    "dificuldade": "medio",
    "pergunta": "Que clube inglês venceu a Premier League de 2003/04 sem qualquer derrota ('Os Invencíveis')?",
    "opcoes": [
      "Manchester United",
      "Chelsea",
      "Arsenal",
      "Liverpool"
    ],
    "correta": 2,
    "dica": "Orientado por Arsène Wenger, contava com Thierry Henry, Dennis Bergkamp e Patrick Vieira.",
    "curiosidade": "O Arsenal terminou a liga com 26 vitórias e 12 empates, recebendo um troféu dourado especial da Premier League."
  },
  {
    "id": "len-m-02",
    "categoria": "lendas",
    "dificuldade": "medio",
    "pergunta": "Quem é até hoje o único guarda-redes da história a conquistar a Bola de Ouro (1963)?",
    "opcoes": [
      "Gordon Banks",
      "Lev Yashin",
      "Gianluigi Buffon",
      "Manuel Neuer"
    ],
    "correta": 1,
    "dica": "Ícone soviético conhecido como a 'Aranha Negra' pelo seu equipamento totalmente preto.",
    "curiosidade": "Em sua homenagem, a revista France Football atribui hoje o Troféu Yashin ao melhor guarda-redes do mundo."
  },
  {
    "id": "len-m-03",
    "categoria": "lendas",
    "dificuldade": "medio",
    "pergunta": "Em que clube neerlandês iniciou Johan Cruyff a sua carreira profissional, vencendo três Taças dos Campeões?",
    "opcoes": [
      "PSV Eindhoven",
      "Feyenoord",
      "Ajax",
      "AZ Alkmaar"
    ],
    "correta": 2,
    "dica": "O estádio do clube em Amesterdão tem hoje o nome do lendário número 14.",
    "curiosidade": "Cruyff liderou o Ajax ao tricampeonato europeu (1971–1973) antes de revolucionar também o FC Barcelona como jogador e treinador."
  },
  {
    "id": "len-m-04",
    "categoria": "lendas",
    "dificuldade": "medio",
    "pergunta": "Que clube argentino detém o recorde absoluto de títulos da Taça Libertadores (7 troféus)?",
    "opcoes": [
      "Boca Juniors",
      "River Plate",
      "Independiente",
      "Estudiantes"
    ],
    "correta": 2,
    "dica": "Apelidado de 'Rey de Copas', venceu todas as sete finais que disputou, incluindo quatro seguidas nos anos 70.",
    "curiosidade": "O Club Atlético Independiente, de Avellaneda, mantém um registo imaculado de 7 vitórias em 7 finais da Libertadores."
  },
  {
    "id": "len-m-05",
    "categoria": "lendas",
    "dificuldade": "medio",
    "pergunta": "Quem marcou o golo do Internacional de Porto Alegre na final do Mundial de Clubes de 2006 frente ao Barcelona?",
    "opcoes": [
      "Fernandão",
      "Iarley",
      "Adriano Gabiru",
      "Alexandre Pato"
    ],
    "correta": 2,
    "dica": "Entrou na segunda parte para o lugar de Fernandão e finalizou aos 82 minutos após assistência de Iarley.",
    "curiosidade": "O Internacional derrotou o Barcelona de Ronaldinho e Deco por 1-0 em Yokohama para conquistar o título mundial."
  },
  {
    "id": "len-m-06",
    "categoria": "lendas",
    "dificuldade": "medio",
    "pergunta": "Que defesa-central italiano conquistou a Bola de Ouro em 2006?",
    "opcoes": [
      "Paolo Maldini",
      "Alessandro Nesta",
      "Fabio Cannavaro",
      "Marco Materazzi"
    ],
    "correta": 2,
    "dica": "Foi o capitão da seleção italiana na conquista do Mundial da Alemanha nesse mesmo ano.",
    "curiosidade": "Fabio Cannavaro é um dos apenas três defesas da história a vencer a Bola de Ouro (juntamente com Beckenbauer e Sammer)."
  },
  {
    "id": "len-m-07",
    "categoria": "lendas",
    "dificuldade": "medio",
    "pergunta": "Que treinador escocês comandou o Manchester United durante 26 anos, conquistando 13 títulos da Premier League?",
    "opcoes": [
      "Matt Busby",
      "Sir Alex Ferguson",
      "Kenny Dalglish",
      "Bill Shankly"
    ],
    "correta": 1,
    "dica": "Chegou a Old Trafford em 1986 e retirou-se em 2013 como o técnico mais titulado do futebol britânico.",
    "curiosidade": "Ao serviço do Manchester United, Sir Alex Ferguson somou 38 troféus principais, incluindo duas Ligas dos Campeões."
  },
  {
    "id": "len-d-01",
    "categoria": "lendas",
    "dificuldade": "dificil",
    "pergunta": "Que avançado liberiano foi o primeiro jogador africano a conquistar a Bola de Ouro, em 1995?",
    "opcoes": [
      "Roger Milla",
      "George Weah",
      "Samuel Eto'o",
      "Didier Drogba"
    ],
    "correta": 1,
    "dica": "Brilhou no PSG e no AC Milan e, décadas mais tarde, foi eleito Presidente da Libéria.",
    "curiosidade": "Em 1995 a Bola de Ouro abriu pela primeira vez a jogadores não europeus a atuar na Europa, e George Weah venceu logo nessa edição."
  },
  {
    "id": "len-d-02",
    "categoria": "lendas",
    "dificuldade": "dificil",
    "pergunta": "Qual foi o primeiro clube da história a terminar uma época inteira da Bundesliga sem qualquer derrota (2023/24)?",
    "opcoes": [
      "Bayern Munique",
      "Borussia Dortmund",
      "Bayer Leverkusen",
      "RB Leipzig"
    ],
    "correta": 2,
    "dica": "Orientado por Xabi Alonso, quebrou onze anos de hegemonia do Bayern com 28 vitórias e 6 empates.",
    "curiosidade": "O Bayer Leverkusen estabeleceu ainda um recorde europeu de 51 jogos oficiais consecutivos sem perder nessa época."
  },
  {
    "id": "len-d-03",
    "categoria": "lendas",
    "dificuldade": "dificil",
    "pergunta": "Que guarda-redes brasileiro marcou mais de 130 golos oficiais na carreira, recorde absoluto na sua posição?",
    "opcoes": [
      "José Luis Chilavert",
      "Rogério Ceni",
      "René Higuita",
      "Jorge Campos"
    ],
    "correta": 1,
    "dica": "Jogou toda a carreira profissional pelo São Paulo FC, destacando-se em livres diretos e penáltis.",
    "curiosidade": "Rogério Ceni apontou 131 golos oficiais (61 de livre direto e 70 de penálti) em mais de 1200 jogos pelo São Paulo."
  },
  {
    "id": "len-d-04",
    "categoria": "lendas",
    "dificuldade": "dificil",
    "pergunta": "Que clube representou Francesco Totti durante toda a sua carreira profissional de 25 temporadas?",
    "opcoes": [
      "Lazio",
      "AS Roma",
      "Fiorentina",
      "AC Milan"
    ],
    "correta": 1,
    "dica": "Conhecido como 'Il Capitano', conquistou o Scudetto de 2000/01 na capital italiana.",
    "curiosidade": "Totti disputou 786 jogos e marcou 307 golos pela AS Roma entre 1992 e 2017, recusando várias ofertas de gigantes europeus."
  },
  {
    "id": "len-d-05",
    "categoria": "lendas",
    "dificuldade": "dificil",
    "pergunta": "Que clube escocês derrotou o Real Madrid na final da Taça das Taças de 1983, treinado por Alex Ferguson?",
    "opcoes": [
      "Celtic",
      "Rangers",
      "Aberdeen",
      "Dundee United"
    ],
    "correta": 2,
    "dica": "Antes de rumar a Manchester, Ferguson quebrou o domínio de Celtic e Rangers na Escócia com este clube do nordeste.",
    "curiosidade": "O Aberdeen venceu o Real Madrid de Di Stéfano por 2-1 no prolongamento em Gotemburgo e ganhou ainda a Supertaça Europeia."
  },
  {
    "id": "len-d-06",
    "categoria": "lendas",
    "dificuldade": "dificil",
    "pergunta": "Que médio alemão conquistou a Bola de Ouro em 1990 após capitanear a Alemanha Ocidental no Mundial de Itália?",
    "opcoes": [
      "Andreas Brehme",
      "Jürgen Klinsmann",
      "Lothar Matthäus",
      "Rudi Völler"
    ],
    "correta": 2,
    "dica": "Participou em cinco Campeonatos do Mundo (1982–1998) e somou 150 internacionalizações pela Alemanha.",
    "curiosidade": "Lothar Matthäus foi eleito o primeiro FIFA World Player of the Year em 1991, depois de conquistar a Bola de Ouro de 1990."
  }
];

  const api = { CATEGORIES, QUESTIONS };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.QuizData = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
