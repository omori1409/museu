/* ===== DADOS ===== */
const T=32,GW=42,GH=24;
const CATS={clean:{label:"Limpeza"},errors:{label:"Erros"},quiz:{label:"Perguntas"}};
// Mapa fiel à planta (tiles). views = uma "tela" por sala (câmera estilo Isaac). Índices museu: 0 S1,1 S2,2 hall,3 recepção,4 S4,5 S5.
const MAPS={
 museu:{rooms:[[1,1,11,8],[1,11,11,11],[15,12,10,10],[18,8,4,4],[30,13,10,9],[30,7,10,5],[30,1,10,5]],
  doors:[[6,9,2,2],[12,17,3,2],[25,19,5,2],[33,12,3,1],[33,6,3,1],[40,19,2,2]],
  views:[[1,1,11,8],[1,11,11,11],[15,8,12,14],[28,13,12,9],[30,7,10,5],[30,1,10,5]],
  names:["Sala de Exposição 1","Sala de Exposição 2","Hall (Bilheteria e Guarda-volumes)","Recepção","Sala de Exposição 4","Sala de Exposição 5 — Cruz e Sousa"],
  labels:[["Sala 1",6.5,2.5],["Sala 2",6.5,12.5],["Hall",20,19.5],["Recepção",35,20.5],["Sala 4",35,8.5],["Sala 5",35,2.5]],stairs:[18,8,4,4]},
 brasil:{rooms:[[2,2,12,8]],doors:[[7,10,3,1]],views:[[2,2,12,8]],names:["Sala de Arte Brasileira"],labels:[["Sala de Arte Brasileira",8,6]]}};
// Obras: placeholders. NÃO inserir dados históricos inventados. img.correct/exposed = URL das imagens definitivas.
const DESC_PH="História da obra a preencher com informações verificadas. Aqui ficará a resposta das perguntas históricas.";
const gen=k=>{const ex=.15+((k*29)%50)/100,ey=.15+((k*17)%45)/100;return{errors:[k%2?{poly:[[ex,ey+.16],[ex+.09,ey],[ex+.18,ey+.16]]}:{rect:[ex,ey,.18,.16]}],dirt:[[.2+(k%3)*.1,.3,.08],[.55,.25+(k%4)*.08,.1],[.4,.65,.09],[.75,.7,.07]],quiz:{q:"Pergunta provisória "+k+": qual alternativa está correta?",options:["Alternativa A","Alternativa B","Alternativa C","Alternativa D"],answer:k%4}}};
const mk=(id,map,pos,title,k,o={})=>({id,map,pos,title,artist:"Artista a definir",year:"----",desc:DESC_PH,img:{correct:null,exposed:null},...gen(k),...o});
// Sala 1: 3 obras · Sala 2: 4 obras · Sala 4: 2 obras (total 9)
const WORKS=[[4,0],[8,0],[0,5],[0,14],[0,18],[5,22],[9,22],[31,6],[38,6]].map((p,i)=>mk("w"+(i+1),"museu",p,"Obra provisória "+(i+1),i+1));
// Sala extra: 7 obras (3 hoje fora do Brasil, 4 no Brasil)
const BRW=[[4,1],[8,1],[12,1],[1,4],[1,7],[14,4],[14,7]].map((p,i)=>mk("b"+(i+1),"brasil",p,"Obra brasileira provisória "+(i+1),i+16,{where:i<3?"Obra hoje fora do Brasil (provisório)":"Obra hoje no Brasil (provisório)"}));
// Sala 5 (Cruz e Sousa): 3 objetivos fixos
const CS=[mk("c_art","museu",[35,0],"Retrato de Cruz e Sousa (provisório)",30,{shape:"art",fix:"errors"}),
 mk("c_stat","museu",[38,3],"Busto de Cruz e Sousa",31,{shape:"statue",fix:"clean",desc:"",where:"Sala Cruz e Sousa",dirt:[[0.545, 0.122, 0.058], [0.176, 0.641, 0.072], [0.802, 0.659, 0.067], [0.501, 0.77, 0.082], [0.573, 0.946, 0.106]],dirtMap:[[0.501, 0.114, 0.063], [0.094, 0.354, 0.051], [0.906, 0.354, 0.051], [0.507, 0.562, 0.074], [0.507, 0.781, 0.097]]}),
 mk("c_urn","museu",[35,3],"Urna de Cruz e Sousa — restos mortais",32,{shape:"urn",fix:"quiz",desc:"",where:"Sala Cruz e Sousa",quiz:{q:"Em que ano Cruz e Sousa faleceu? (leia a escritura na parede)",options:["1887","1898","1905","1912"],answer:1}})];

// Obras reais (fornecidas pelo museu). 7 delas entram, a cada jogo novo, em posições ALEATÓRIAS das 9 obras do acervo principal (Salas 1, 2 e 4);
// a Sala Extra e a Sala Cruz e Sousa não são sorteadas. "rect" = região (0–1, relativa à imagem) onde a versão adulterada (alt) difere da original (ok).
const ART={
 duelo:{id:"duelo",title:"Duelo Cósmico",artist:"Meyer Filho",year:"1973",tech:"Óleo sobre eucatex",dim:"59,5 x 66,5 cm",w:492,h:444,rect:[0.378, 0.331, 0.154, 0.171],
  desc:"Ernesto Meyer Filho, nasceu em Itajaí em 1919 e logo se mudou para Florianópolis. Decidiu seguir a carreira artística após se encantar por uma exposição modernista francesa. A mudança foi estratégica: Florianópolis pulsava com o movimento da arte moderna, impulsionado por entidades como o Círculo de Arte Moderna e o Grupo Sul, do qual Meyer Filho se tornou membro influente. Suas pinturas e desenhos, ricos em imagética e força narrativa, desafiaram convenções e estabeleceram novas fronteiras para a arte em Santa Catarina. Um dos seus trabalhos mais emblemáticos, “Duelo Cósmico” de 1973, está no acervo do Museu de Arte de Santa Catarina (MHSC).",
  quiz:{q:"Em que cidade nasceu Meyer Filho, autor de “Duelo Cósmico”?",options:["Florianópolis","Blumenau","Itajaí","Joinville"],answer:2}},
 garibaldi:{id:"garibaldi",title:"Garibaldi e Anita",artist:"Dakir Parreiras",year:"1921",tech:"Óleo sobre tela",dim:"234 x 178 cm",w:447,h:600,rect:[0.621, 0.2, 0.138, 0.073],
  desc:"Em 1921, celebrando o centenário do nascimento de Anita Garibaldi (1821–1849), o Dakir Parreiras (1894–1967) deu vida a um dos primeiros encontros do casal Anita e Giuseppe Garibaldi. Nessa obra, a jovem Anita é retratada como uma jovem tranquila, sentada com as pernas cruzadas e segurando uma flor vermelha. Suas roupas modestas contrastam com o traje militar de Garibaldi ao seu lado. Apesar das origens distintas, a conexão entre os dois é evidente no encontro. A composição de Parreiras transcende o tempo, preenchendo poeticamente as lacunas deixadas pelo registro histórico. O resultado não é uma ilustração de fatos, mas sim a construção imaginativa de uma cena que nos convida a viajar pelo tempo e espaço da vida do casal dos dois mundos.",
  quiz:{q:"O que Anita segura na pintura “Garibaldi e Anita”?",options:["Um leque","Uma flor vermelha","Um chapéu","Uma carta"],answer:1}},
 gaucho:{id:"gaucho",title:"Gaúcho",artist:"Martinho de Haro",year:"1936",tech:"Óleo sobre tela",dim:"91,0 x 74,5 cm",w:507,h:600,rect:[0.683, 0.161, 0.171, 0.183],
  desc:"O Gaúcho, de Martinho de Haro datada de 1936. A pintura foi realizada enquanto Martinho estudava na Escola Nacional de Belas Artes no Rio de Janeiro e se diferencia das demais obras do pintor por ser a única pintura de Gênero do acervo, retratando um dia qualquer de um peão e seu fiel companheiro.",
  quiz:{q:"Onde Martinho de Haro estudava quando pintou “Gaúcho”?",options:["Escola Nacional de Belas Artes","Grupo Sul","Círculo de Arte Moderna","Academia Julian"],answer:0}},
 exterminio:{id:"exterminio",title:"Extermínio da Família de Dias Velho",artist:"Dakir Parreiras",year:"1927",tech:"Óleo sobre tela",dim:"216,7 x 165,6 cm",w:461,h:600,rect:[0.037, 0.515, 0.168, 0.211],
  desc:"Também de Dakir Parreiras, Massacre da Família de Dias Velho, de 1927. Em 1687, o capitão-mor Francisco Dias Velho capturou um navio pirata inglês e apreendeu seus bens, levando os piratas presos para Santos, onde foram interrogados em 1688. No entanto, em 1692, esses mesmos piratas retornaram à ilha de Santa Catarina e realizaram um violento ataque que resultou na trágica morte de Francisco Dias Velho. O pintor fluminense Dakir Parreiras eternizou essa história em uma pintura que retrata o momento em que os piratas atacaram a família de Dias Velho, ameaçando-os com suas armas. A cena se desenrola diante da modesta capela de Nossa Senhora do Desterro, que posteriormente deu nome ao povoado, e ao lado da igreja, há uma cruz de madeira. A pintura está exposta no Museu Histórico de Santa Catarina, apenas a alguns metros do local onde esse evento aconteceu.",
  quiz:{q:"Diante de qual capela se desenrola a cena do ataque dos piratas?",options:["Nossa Senhora do Desterro","São Francisco de Assis","Nossa Senhora da Lapa","Santo Antônio de Lisboa"],answer:0}},
 jeronimo:{id:"jeronimo",title:"Meditação de São Jerônimo",artist:"Sebastião Vieira Fernandes",year:"1884-1887",tech:"Óleo sobre tela",dim:"95,0 x 128,5 cm",w:656,h:492,rect:[0.36, 0.55, 0.18, 0.18],
  desc:"A pintura de Sebastião Meditação de São Jerônimo retrata o santo no deserto, enfrentando fome e privações físicas em um ambiente hostil. A imagem reflete a humildade e sacrifício de Jerônimo, com seu corpo quase se fundindo às rochas e seu rosto sereno em um momento de prece diante de uma rocha que serve como altar. A presença de um crânio e um livro, possivelmente uma Bíblia, evoca reflexões sobre a efemeridade da vida humana e a devoção de Jerônimo como o grande tradutor do livro sagrado. A pintura foi concebida por Sebastião enquanto estudante na AIBA.",
  quiz:{q:"Quais objetos aparecem ao lado de São Jerônimo em “Meditação de São Jerônimo”?",options:["Um crânio e um livro", "Uma espada e um escudo", "Uma vela e um cálice", "Uma cruz e uma âncora"],answer:0}},
 ribeirao:{id:"ribeirao",title:"Igreja do Ribeirão da Ilha",artist:"Semy Braga",year:"1987",tech:"Óleo sobre tela colado em eucatex",dim:"95,4 x 65,8 cm",w:405,h:494,rect:[0.48, 0.05, 0.16, 0.15],
  desc:"Na obra presente no MHSC vemos a Igreja do Ribeirão da ilha, com um ser alado, em forma de mulher, sobrevoando a cena. Certamente se percebe a memória impregnada por lembranças do boi-de-mamão e das estórias de boitatás contadas por velhos pescadores. A cultura popular é portadora de significados complexos que precisam ser reconhecidos e estudados em profundidade, algo presente em seus trabalhos.",
  quiz:{q:"O que sobrevoa a Igreja do Ribeirão da Ilha na obra de Semy Braga?",options:["Um ser alado em forma de mulher", "Uma grande gaivota", "Um boitatá de fogo", "Um barco de pescadores"],answer:0}},
 sabino:{id:"sabino",title:"Vera Sabino",artist:"Vera Sabino",year:"1976",tech:"Aquarela sobre papel",dim:"95,4 x 65,8 cm",w:454,h:666,rect:[0.58, 0.5, 0.24, 0.13],
  desc:"Sua obra é profundamente enraizada na cultura e folclore catarinense, especialmente inspirada pelas histórias que ouvia na juventude, como as bruxas de Cascaes e as tradições açorianas que circulam por Florianópolis. Seu trabalho não apenas se concentra no real, mas também no irreal e no fantástico. A natureza, os seres marinhos, as flores e os frutos são elementos recorrentes em suas pinturas, todos entrelaçados com o patrimônio cultural da ilha. Ela também é conhecida por incorporar referências de artistas do “GAPF” (Grupo de Artistas Plásticos de Florianópolis, modernista, que surgiu nos anos 1950) em seu trabalho, com a mulher rendeira emergindo como figura central em sua arte. Em meio ao cenário contemporâneo, onde o patrimônio cultural é frequentemente ameaçado, a arte de Vera Sabino serve como um relicário, preservando e exibindo a cultura de sua terra natal.",
  quiz:{q:"Qual figura emerge como central na arte de Vera Sabino?",options:["A mulher rendeira", "O pescador", "O tropeiro", "O vaqueiro"],answer:0}}};
Object.assign(ART,{
 "garibaldi2":{id:"garibaldi2",title:"Garibaldi e Anita",artist:"Dakir Parreiras",year:"1921",tech:"Óleo sobre tela",dim:"234 x 178 cm",w:700,h:580,rect:[0.53, 0.07, 0.13, 0.13],
  desc:"A pintura foi produzida em 1921, justamente no centenário do nascimento de Anita Garibaldi. Mas existe um detalhe interessante: a cena representada não é uma reprodução fiel de um acontecimento histórico documentado. Dakir Parreiras criou uma representação artística e imaginativa de um dos primeiros encontros do casal. A flor vermelha que Anita segura também chama atenção, sendo interpretada como um símbolo de amor e renascimento.",
  quiz:{q:"Qual centenário a pintura de Dakir Parreiras celebra?",options:["O nascimento de Anita Garibaldi", "A Proclamação da República", "A fundação de Desterro", "A chegada de Garibaldi ao Brasil"],answer:0}},
 "desterro":{id:"desterro",title:"Vista de Desterro",artist:"Joseph Brüggemann",year:"1866",tech:"Óleo sobre tela",dim:"114,7 x 150,5 cm",w:700,h:465,rect:[0.4, 0.48, 0.16, 0.18],
  desc:"A obra retrata a antiga cidade de Nossa Senhora do Desterro, nome que Florianópolis recebeu antes de 1894. Naquela época, Desterro era a capital da Província de Santa Catarina e tinha características muito diferentes das que conhecemos atualmente.",
  quiz:{q:"Que nome tinha a cidade de Florianópolis antes de 1894?",options:["Nossa Senhora do Desterro", "São Francisco do Sul", "Santa Catarina de Alexandria", "Vila de Laguna"],answer:0}}});
// Sala Extra (Sala de Arte Brasileira): 7 obras FIXAS, na ordem de BRW (b1..b7). Não entram no sorteio do acervo principal.
const BR_ORDER=["abaporu","operarios","lavrador","retirantes","batalha","mestico","missa"];
const BRART={
 "abaporu":{id:"abaporu",title:"Abaporu",artist:"Tarsila do Amaral",year:"1928",w:515,h:600,rect:[0.39, 0.005, 0.22, 0.2],
  desc:"A obra foi criada por Tarsila do Amaral como presente de aniversário para seu marido, Oswald de Andrade. Seu nome vem da língua indígena tupi-guarani e significa “homem que come gente”. A pintura inspirou o Movimento Antropofágico, que defendia a valorização da cultura brasileira.",
  quiz:{q:"O que significa “Abaporu” na língua tupi-guarani?",options:["Homem que come gente", "Filho da terra", "Senhor do sol", "Homem que planta"],answer:0}},
 "operarios":{id:"operarios",title:"Operários",artist:"Tarsila do Amaral",year:"1933",w:596,h:600,rect:[0.23, 0.4, 0.15, 0.09],
  desc:"A pintura representa trabalhadores de diferentes origens reunidos em frente a fábricas. Tarsila quis mostrar o crescimento industrial do Brasil e as diferenças sociais existentes na época, destacando a importância dos trabalhadores para o país.",
  quiz:{q:"O que aparece atrás dos trabalhadores na pintura “Operários”?",options:["Fábricas", "Uma plantação", "Um navio", "Uma igreja"],answer:0}},
 "lavrador":{id:"lavrador",title:"O Lavrador de Café",artist:"Cândido Portinari",year:"1934",w:490,h:600,rect:[0.75, 0.5, 0.15, 0.19],
  desc:"A obra retrata um trabalhador rural em uma plantação de café. Portinari procurou representar a importância dos trabalhadores do campo para a economia brasileira, além de mostrar a realidade difícil de quem trabalhava nas lavouras.",
  quiz:{q:"Quem Portinari retrata em “O Lavrador de Café”?",options:["Um trabalhador rural em uma plantação de café", "Um comerciante de grãos", "Um soldado em batalha", "Um pescador no mar"],answer:0}},
 "retirantes":{id:"retirantes",title:"Retirantes",artist:"Cândido Portinari",year:"1944",w:572,h:600,rect:[0.84, 0.14, 0.12, 0.1],
  desc:"A pintura mostra uma família nordestina que precisa abandonar sua terra por causa da seca, da fome e da pobreza. Portinari quis chamar a atenção para o sofrimento das pessoas que precisavam deixar suas casas em busca de condições melhores de vida.",
  quiz:{q:"Por que a família de “Retirantes” precisa abandonar sua terra?",options:["Por causa da seca, da fome e da pobreza", "Por causa de uma guerra", "Por causa de uma enchente", "Por causa de um incêndio"],answer:0}},
 "batalha":{id:"batalha",title:"Batalha do Avaí",artist:"Pedro Américo",year:"1877",w:577,h:600,rect:[0.46, 0.42, 0.11, 0.07],
  desc:"A pintura representa um episódio da Guerra do Paraguai, mostrando soldados brasileiros e paraguaios durante o conflito. Pedro Américo criou uma composição grandiosa para representar a batalha e destacar a dimensão histórica daquele acontecimento.",
  quiz:{q:"Qual guerra é retratada em “Batalha do Avaí”?",options:["Guerra do Paraguai", "Guerra de Canudos", "Guerra dos Farrapos", "Guerra do Contestado"],answer:0}},
 "mestico":{id:"mestico",title:"Mestiço",artist:"Cândido Portinari",year:"1934",w:700,h:401,rect:[0.7, 0.4, 0.2, 0.34],
  desc:"A pintura retrata um homem mestiço ligado ao trabalho rural. Portinari procurou representar a diversidade da população brasileira e a importância dos trabalhadores do campo, valorizando pessoas que muitas vezes eram pouco reconhecidas pela sociedade.",
  quiz:{q:"A pintura “Mestiço” retrata um homem ligado a que tipo de trabalho?",options:["Trabalho rural", "Trabalho no mar", "Trabalho em fábrica", "Trabalho no comércio"],answer:0}},
 "missa":{id:"missa",title:"Primeira Missa no Brasil",artist:"Sebastião Vieira Fernandes",year:"1907",tech:"Óleo sobre tela",dim:"113 x 148 cm",w:700,h:528,rect:[0.3, 0.08, 0.1, 0.3],
  desc:"A cópia da primeira Missa do Brasil, realizada por Sebastião Fernandes, é uma representação fiel da obra original de Victor Meirelles, traduzindo visualmente o fragmento da narrativa de Pero Vaz de Caminha ao rei de Portugal, Dom Manuel. Esta cena histórica ocorreu em 26 de abril de 1500, poucos dias após a chegada de Cabral ao litoral baiano, na praia da Coroa Vermelha em Santa Cruz de Cabrália. Apesar de escrita em 1500, a carta de Caminha só foi publicada 300 anos depois, em 1817. Inicialmente encomendada por Lauro Müller, a pintura retornou às mãos do pintor devido a desacordos financeiros. Essa cópia é um documento visual valioso que transcende a capacidade da fotografia em transmitir plenamente a experiência estética da obra original. Sebastião Fernandes deixou um legado fundamental, assegurando que essa imagem não se perdesse no tempo, tornando-a acessível às futuras gerações, não apenas aos cariocas, mas também aos catarinenses, como parte essencial da história do Brasil.",
  quiz:{q:"Quem pintou a obra original da “Primeira Missa no Brasil”, da qual esta é uma cópia?",options:["Victor Meirelles", "Pedro Américo", "Cândido Portinari", "Dakir Parreiras"],answer:0}}};
for(const k in ART){ART[k].ok=ARTIMG[k].ok;ART[k].alt=ARTIMG[k].alt}
for(const k in BRART){BRART[k].ok=ARTIMG[k].ok;BRART[k].alt=ARTIMG[k].alt}
// MODO LIVRE: posições FIXAS, iguais para todo jogador (sem sorteio). Vaga do acervo principal -> obra real.
// w1-w3 = Sala 1 · w4-w7 = Sala 2 · w8-w9 = Sala 4. w6 e w7 ainda não têm obra real (continuam provisórias). Para trocar uma obra de sala, edite aqui.
const FREE_ART={w1:"duelo",w2:"garibaldi",w3:"gaucho",w4:"ribeirao",w5:"sabino",w6:"desterro",w7:"garibaldi2",w8:"exterminio",w9:"jeronimo"};
// Retrato de Cruz e Sousa (Tibielli, 1990): obra FIXA da Sala Cruz e Sousa (não entra no sorteio acima).
Object.assign(CS[0],{title:"Figura de Cruz e Sousa",artist:"",year:"",where:"Sala Cruz e Sousa",ar:384/391,
 desc:"",
 img:{correct:ARTIMG.tibielli.ok,exposed:ARTIMG.tibielli.alt},errors:[{rect:[0.42, 0.7, 0.22, 0.2]}]});
// Urna de Cruz e Sousa: foto real no painel/livro; sprite em pixel art no mundo.
Object.assign(CS[2],{img:{correct:IMG.urnPhoto,exposed:IMG.urnPhoto},ar:IMG.urnAr});
const URN=new Image();URN.src=IMG.urnSpr;
const BASE=WORKS.map(w=>({title:w.title,artist:w.artist,year:w.year,desc:w.desc,img:{...w.img},errors:w.errors,quiz:w.quiz}));
const ALL=[...WORKS,...CS,...BRW];
const PIECES=[[10,7],[3,20],[22,18],[36,15],[38,10]];
// Papéis rasgados da Sala Cruz e Sousa (modo normal), tiles dentro da Sala 5: o papel i devolve ao livro a página da obra CS[i].
const CPAPERS=[[32,2],[37,5],[39,1]];
const OPT={skin:[{},{h:28,s:.85,l:.78},{h:26,s:.8,l:.5}],shirtM:[{},{h:0},{h:42}],shirtF:[{},{h:185},{h:275}],pants:[{},{s:.08},{h:28,s:1.1}]};
const SWATCH={skin:["#eec79e","#b98a62","#7a512f"],shirtM:["#2a95a3","#c33a3a","#cfa22f"],shirtF:["#e16295","#2a95a3","#8a4bc0"],pants:["#353f76","#55555c","#6a4a2c"]};
// Sprites (atlas 3 colunas x 4 linhas: baixo, esquerda, direita, cima) e texturas do hall embutidos.
const SPR={m:{w:13,h:24,src:ASSETS.spr.m},f:{w:13,h:24,src:ASSETS.spr.f},r:{w:13,h:23,src:ASSETS.spr.r},g:{w:22,h:34,src:ASSETS.spr.g}};
const TEX=ASSETS.tex;
const TUT={clean:["Obra suja","Este quadro foi vandalizado. Segure o botão esquerdo do mouse e arraste de um lado para o outro sobre as manchas para limpar."],
 errors:["Obra adulterada","Este quadro pode ter um erro. Examine-o, abra o livro (Q) e compare com a versão original. Depois volte ao quadro e clique onde está o erro."],
 quiz:["Pergunta histórica","Esta obra tem uma pergunta. A resposta está na história da obra: abra o livro (Q), leia e volte aqui para responder. Atenção: se você errar, ficará 1 minuto sem poder responder a essa pergunta."]};


/* ===== SPRITES ===== */
const sprImg={};for(const k in SPR){const im=new Image();im.onload=()=>{if(typeof drawPrev=="function")drawPrev()};im.src=SPR[k].src;sprImg[k]=im}
function hls(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!=mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx==r?(g-b)/d+(g<b?6:0):mx==g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,l,s]}
function rgbOf(h,l,s){const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);return(l-a*Math.max(-1,Math.min(k-3,9-k,1)))*255};return[f(0),f(8),f(4)]}
function grp(k,h,l,s){if(h>=20&&h<=45&&l>=.5&&s>=.4)return"skin";if(k=="m"&&h>=170&&h<=205&&s>=.3)return"shirt";if(k=="f"&&h>=322&&h<=346&&s>=.45&&l>=.3)return"shirt";if(h>=220&&h<=242&&s>=.35)return"pants";return null}
const shCache={};
function getSheet(k,lk){const key=k+(lk?lk.skin+"-"+lk.shirt+"-"+lk.pants:"");if(shCache[key])return shCache[key];const im=sprImg[k];if(!im||!im.complete||!im.naturalWidth)return null;
 const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext("2d");x.drawImage(im,0,0);
 if(lk&&(k=="m"||k=="f")){const id=x.getImageData(0,0,c.width,c.height),d=id.data,O={skin:OPT.skin[lk.skin],shirt:OPT[k=="m"?"shirtM":"shirtF"][lk.shirt],pants:OPT.pants[lk.pants]};
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const[hh,l,s]=hls(d[i],d[i+1],d[i+2]),gr=grp(k,hh,l,s),o=gr&&O[gr];if(!o||!Object.keys(o).length)continue;
   const[r,g,b]=rgbOf(o.h??hh,Math.min(1,l*(o.l??1)),Math.min(1,s*(o.s??1)));d[i]=r;d[i+1]=g;d[i+2]=b}x.putImageData(id,0,0)}
 return shCache[key]={cv:c,w:SPR[k].w,h:SPR[k].h}}
function drawSpr(c,sh,dir,fr,x,y,sc){c.imageSmoothingEnabled=false;c.drawImage(sh.cv,fr*sh.w,dir*sh.h,sh.w,sh.h,x-sh.w*sc/2,y-sh.h*sc,sh.w*sc,sh.h*sc)}
const dirOf=(dx,dy)=>Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);
let pdir=0,pmove=false,ndir=0,nmove=false,gdir=0,gmove=false,wt=0;
const wfr=m=>m?[0,1,0,2][Math.floor(wt*8)%4]:0;

/* ===== ESTADO ===== */
// Dois saves independentes: o modo livre NUNCA grava no save do modo normal (e vice-versa).
const KEYS={normal:"museu_cruz_sousa_v4",free:"museu_cruz_sousa_livre_v1"};let S=null;
const keyOf=m=>m==="free"?KEYS.free:KEYS.normal;
const save=()=>{if(!S)return;try{S.nx=Math.round(NPC.x);S.ny=Math.round(NPC.y);localStorage.setItem(keyOf(S.mode),JSON.stringify(S))}catch(e){}};
// saves antigos (sem "mode"/"cp") continuam válidos: viram modo normal com 0 páginas recuperadas
function migrate(s){s.mode=s.mode==="free"?"free":"normal";s.cp=s.cp||{};s.got=s.got||{};s.seen=s.seen||{};
 if(s.mode==="free"){s.art={...FREE_ART};s.assign={};s.dirt={};s.done={}} // modo livre: obras fixas e sem desafios (inclusive em saves antigos)
 return s}
const loadSave=m=>{try{const s=JSON.parse(localStorage.getItem(keyOf(m)));return s&&s.assign?migrate(s):null}catch(e){return null}};
const isFree=()=>!!S&&S.mode==="free";
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Distribui as obras o mais igualmente possível entre as categorias (9 = 3+3+3; 7 = 3+2+2 com sorteio de quem fica com 3).
function distribute(L){const cs=Object.keys(CATS),base=Math.floor(L.length/cs.length),ex=shuffle(cs).slice(0,L.length%cs.length),pool=[];
 for(const c of cs)for(let j=0;j<base+(ex.includes(c)?1:0);j++)pool.push(c);shuffle(pool).forEach((c,i)=>S.assign[L[i].id]=c)}
function newGame(name,gender,look,mode){S={name,gender,look,mode:mode==="free"?"free":"normal",assign:{},done:{},dirt:{},seen:{},got:{},cp:{},stage:"intro",art:mode==="free"?{...FREE_ART}:assignArt(),map:"museu",px:1328,py:640,items:false,book2:false,s5:false,inscr:false,npcAt:"recep"};
 if(S.mode!=="free"){distribute(WORKS);distribute(BRW);for(const w of CS)S.assign[w.id]=w.fix} // modo livre: nenhuma obra tem tarefa
 for(const w of ALL)if(S.assign[w.id]=="clean")S.dirt[w.id]=w.dirt.map(()=>1);
 // modo livre: tudo liberado desde o início (sala extra, Sala Cruz e Sousa, livro completo), sem depender da progressão do modo normal
 if(S.mode==="free")Object.assign(S,{stage:"unlocked",items:true,book2:true,s5:true,inscr:true,px:1250,py:560});
 applyArt();save()}
const cat=w=>S&&S.assign[w.id];
// sorteia em quais das 9 obras do acervo principal entram as obras reais (posições diferentes a cada jogo novo)
function assignArt(){const slots=shuffle(WORKS.map(w=>w.id)),ids=shuffle(Object.keys(ART)),m={};ids.forEach((a,i)=>m[slots[i]]=a);return m}
// saves antigos com menos obras reais: as obras novas ocupam vagas ainda provisórias (as já sorteadas não mudam)
function topUpArt(){const used=new Set(Object.values(S.art)),miss=Object.keys(ART).filter(k=>!used.has(k)),free=shuffle(WORKS.map(w=>w.id).filter(id=>!S.art[id]));
 miss.forEach((k,i)=>{if(free[i])S.art[free[i]]=k});return miss.length>0}
// aplica nas obras (WORKS) os dados reais sorteados; as demais voltam ao texto provisório
function applyArt(){WORKS.forEach((w,i)=>{Object.assign(w,BASE[i],{img:{...BASE[i].img}});delete w.art;delete w.tech;delete w.dim;delete w.ar;
  const a=ART[S.art&&S.art[w.id]];if(!a)return;const c=cat(w);
  Object.assign(w,{title:a.title,artist:a.artist,year:a.year,tech:a.tech,dim:a.dim,desc:a.desc,quiz:a.quiz,art:a.id,ar:a.w/a.h,img:{correct:a.ok,exposed:c=="errors"?a.alt:a.ok}});
  if(c=="errors")w.errors=[{rect:a.rect}]});
 BRW.forEach((w,i)=>{const a=BRART[BR_ORDER[i]];if(!a)return;const c=cat(w);
  Object.assign(w,{title:a.title,artist:a.artist,year:a.year,tech:a.tech,dim:a.dim,desc:a.desc,quiz:a.quiz,art:a.id,ar:a.w/a.h,where:"Sala de Arte Brasileira",img:{correct:a.ok,exposed:c=="errors"?a.alt:a.ok}});
  if(c=="errors")w.errors=[{rect:a.rect}]})}
const metaOf=w=>[w.artist,w.year,w.tech,w.dim].filter(Boolean).join(" | ");
// Obras do HUD/livro: modo normal = livro atual (Livro 1 ou Sala Extra); modo livre = todas as obras.
const convWorks=()=>isFree()?ALL:(S.book2?BRW:WORKS);
const counts=(L=WORKS)=>{const r={};for(const c in CATS)r[c]=[0,0];for(const w of L){const c=S.assign[w.id];if(c){r[c][1]++;if(S.done[w.id])r[c][0]++}}return r};
const allDone=()=>WORKS.every(w=>S.done[w.id]);
const cpCount=()=>Object.keys(S.cp).length;
function markDone(id){S.done[id]=true;save();hud();toast("Objetivo concluído!");
 if(S.stage=="sacred"&&CS.every(w=>S.done[w.id]))setTimeout(()=>{closeInv();startQuest()},500)}

/* ===== UI ===== */
const $=id=>document.getElementById(id);
function toast(t,ms=2000){const e=$("toast");e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,ms)}
let hudHidden=false;
function hud(){if(!S)return;const c=counts(convWorks());$("hud").hidden=hudHidden;$("loc").hidden=hudHidden;
 let t=isFree()?"★ MODO LIVRE · explore e conheça as obras":Object.keys(CATS).map(k=>CATS[k].label+": "+c[k][0]+"/"+c[k][1]).join("\n");
 if(!isFree()){
  if(S.stage=="sacred")t+="\nSala Cruz e Sousa: "+CS.filter(w=>S.done[w.id]).length+"/"+CS.length;
  if(S.stage=="quest")t+="\nPedaços de folha: "+Object.keys(S.got).length+"/5";
  if(S.s5)t+="\nPáginas recuperadas: "+cpCount()+"/"+CS.length}
 $("hud").textContent=t+"\n[WASD] mover  [Shift] correr  [E] interagir  [Q] livro\n[H] ocultar este menu  [Esc] pausa"}
const show=id=>{for(const s of ["menu","create"])$(s).hidden=s!=id};

/* ===== ARTE (pixelada no mundo / normal na investigação) ===== */
const imgs={};
function imgOf(w,v){const u=w.img&&w.img[v];if(!u)return null;if(!imgs[u]){const i=new Image();i.onload=()=>{if(inv)drawInv();if(bookOpen)drawBookArt()};i.src=u;imgs[u]=i}return imgs[u]}
const hash=s=>{let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h};
function poly(c,p,W,H){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x*W,y*H):c.moveTo(x*W,y*H));c.closePath()}
// imagem real: "contain" (sem distorcer; no painel e no livro) ou "cover" no quadradinho minúsculo do mundo
function artImg(c,im,W,H){const k=W<=40?Math.max(W/im.naturalWidth,H/im.naturalHeight):Math.min(W/im.naturalWidth,H/im.naturalHeight),dw=im.naturalWidth*k,dh=im.naturalHeight*k;
 if(W>40){c.fillStyle="#d8d2c4";c.fillRect(0,0,W,H)}c.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh)}
/* ===== MANCHAS DE BARRO ===== */
const MUD=BARRO.map(u=>{const i=new Image();i.onload=()=>{if(inv)drawInv()};i.src=u;return i});
function barro(c,n,x,y,R,nivel){if(!(nivel>.02))return;const im=MUD[Math.abs(n)%MUD.length],w=R*2.7,h=w*im.height/im.width;
 c.save();c.globalAlpha=.3+.7*nivel;c.imageSmoothingEnabled=false;c.translate(x,y);if(n%2)c.scale(-1,1);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
function renderArt(c,W,H,w,v){if(w.shape=="statue")return drawStatue(c,W,H,w,v);const im=imgOf(w,v);
 if(im&&im.complete&&im.naturalWidth)artImg(c,im,W,H);
 else{c.fillStyle="#e6e6e6";c.fillRect(0,0,W,H);let s=hash(w.id);const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
  for(let k=0;k<6;k++){c.fillStyle="hsl(0 0% "+(20+r()*60)+"%)";const x=r()*W*.7,y=r()*H*.7,a=r()*W*.4+W*.1,b=r()*H*.4+H*.1;
   if(k%2){c.beginPath();c.ellipse(x+a/2,y+b/2,a/2,b/2,0,0,7);c.fill()}else c.fillRect(x,y,a,b)}
  if(v=="exposed"&&cat(w)=="errors"){c.fillStyle="#000";for(const e of w.errors){if(e.rect)c.fillRect(e.rect[0]*W,e.rect[1]*H,e.rect[2]*W,e.rect[3]*H);else{poly(c,e.poly,W,H);c.fill()}}}
  if(W>100){c.fillStyle="#000";c.font="bold 14px sans-serif";c.fillText("[placeholder] "+w.title,10,H-10)}}
 const d=v=="exposed"&&S.dirt[w.id];
 if(d)w.dirt.forEach(([x,y,rad],i)=>barro(c,i+hash(w.id),x*W,y*H,rad*W,d[i]))}
const px=document.createElement("canvas");px.width=24;px.height=18;const pctx=px.getContext("2d");

/* ===== BUSTO DE CRUZ E SOUSA (imagens + sujeira presa à silhueta) ===== */
const STAT={ar:1.3012,sw:132,sh:172,big:new Image(),spr:new Image()};STAT.big.onload=()=>{if(inv)drawInv()};STAT.big.src=ASSETS.statue.big;STAT.spr.src=ASSETS.statue.spr;
const DO=document.createElement("canvas"),DOx=DO.getContext("2d");
// desenha as manchas num canvas auxiliar e recorta pela transparência da imagem => a sujeira só existe SOBRE a estátua
function dustOn(c,img,x,y,W,H,spots,lv,dw,dh){if(!lv||!lv.some(v=>v>.02))return;DO.width=Math.max(1,Math.round(W));DO.height=Math.max(1,Math.round(H));DOx.globalCompositeOperation="source-over";
 spots.forEach(([sx,sy,r],i)=>barro(DOx,i,sx*W,sy*H,r*W,lv[i]));
 DOx.globalCompositeOperation="destination-in";DOx.drawImage(img,0,0,W,H);c.drawImage(DO,x,y,dw||W,dh||H)}
function drawStatue(c,W,H,w,v){c.fillStyle=v=="correct"?"#efe6d0":"#fff";c.fillRect(0,0,W,H);const im=STAT.big;if(!(im.complete&&im.naturalWidth))return;
 // "contain": mantém a proporção (no livro o quadro é paisagem; no painel de investigação é vertical)
 const k=Math.min(W/im.naturalWidth,H/im.naturalHeight),dw=im.naturalWidth*k,dh=im.naturalHeight*k,x=(W-dw)/2,y=(H-dh)/2;
 c.drawImage(im,x,y,dw,dh);const d=v=="exposed"&&S.dirt[w.id];if(d)dustOn(c,im,x,y,dw,dh,w.dirt,d)}
function drawStatueWorld(c,x,y,w){const im=STAT.spr;if(!(im.complete&&im.naturalWidth))return;const dw=48,dh=Math.round(dw*im.naturalHeight/im.naturalWidth),px0=x-dw/2,py0=y+16-dh;
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(x,y+15,dw*.42,5,0,0,7);c.fill();c.drawImage(im,px0,py0,dw,dh);
 const d=S.dirt[w.id];if(d)dustOn(c,im,px0,py0,im.naturalWidth,im.naturalHeight,w.dirtMap,d,dw,dh);c.restore()}

/* ===== MUNDO ===== */
const RECEP={x:1104,y:512},HALL={x:656,y:496};const cv=$("game"),ctx=cv.getContext("2d");const TEXR={};for(const k in TEX){const im=new Image();im.onload=()=>{TEXR[k]=im;if(k=="floor")TEXR.fp=ctx.createPattern(im,"repeat");if(k=="floor2")TEXR.fp2=ctx.createPattern(im,"repeat")};im.src=TEX[k]}
const inHall=(i,j)=>S.map=="museu"&&i>=14&&i<=25&&j>=7&&j<=22;const inNew=(i,j)=>S.map=="brasil"||(S.map=="museu"&&!inHall(i,j));let grid,paintings,NPC={...RECEP},ghost=null,cinema=false,cv_=-1;
function buildGrid(m){const g=Array.from({length:GH},()=>Array(GW).fill(1));for(const [x,y,w,h] of [...m.rooms,...m.doors])for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)g[j][i]=0;return g}
function loadMap(n){S.map=n;grid=buildGrid(MAPS[n]);paintings=ALL.filter(w=>w.map==n);cv_=-1}
const inR=(r,x,y)=>x>=r[0]*T&&x<(r[0]+r[2])*T&&y>=r[1]*T&&y<(r[1]+r[3])*T;
const inStairs=(x,y)=>inR(MAPS.museu.stairs,x,y);
function solid(x,y){const i=Math.floor(x/T),j=Math.floor(y/T);if(i<0||i>=GW||j<0||j>=GH||grid[j][i])return true;
 if(S.map=="museu"){if(S.stage!="unlocked"&&inStairs(x,y))return true;if(!S.s5&&inR([33,6,3,1],x,y))return true;if(s4Locked()&&cv_==4&&inR([33,12,3,1],x,y))return true}return false}
function hits(x,y){const h=9;for(const [a,b] of [[-h,-h],[h,-h],[-h,h],[h,h]])if(solid(x+a,y+b))return true;
 return S.map=="museu"&&!auto&&Math.abs(x-NPC.x)<22&&Math.abs(y-NPC.y)<22}
function step(dx,dy){const nx=S.px+dx,ny=S.py+dy;if(!hits(nx,ny)){S.px=nx;S.py=ny}}
/* ===== TRANSIÇÃO ENTRE SALAS ===== (TRANS_S = duração em segundos) */
const TRANS_S=.45,velho=document.createElement("canvas"),novo=document.createElement("canvas");
velho.width=novo.width=960;velho.height=novo.height=544;
let trans=null,vista=null;
function iniciaTrans(i){const v=MAPS[S.map].views[i];let dx,dy;
 if(vista.map!=S.map){dx=0;dy=S.map=="brasil"?-1:1}
 else{const a=MAPS[S.map].views[vista.i];dx=v[0]+v[2]/2-a[0]-a[2]/2;dy=v[1]+v[3]/2-a[1]-a[3]/2;
  if(Math.abs(dx)>Math.abs(dy)){dx=Math.sign(dx);dy=0}else{dy=Math.sign(dy);dx=0}}
 const c=velho.getContext("2d");c.drawImage($("game"),0,0);trans={t:0,dx,dy}}
function desenhaTrans(){const p=Math.min(1,trans.t/TRANS_S),e=p*p*(3-2*p),{dx,dy}=trans;
 novo.getContext("2d").drawImage($("game"),0,0);ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle="#000";ctx.fillRect(0,0,960,544);
 ctx.drawImage(velho,-dx*960*e,-dy*544*e);ctx.drawImage(novo,dx*960*(1-e),dy*544*(1-e));
 if(cinema){ctx.fillRect(0,0,960,64);ctx.fillRect(0,480,960,64)}
 if(p>=1)trans=null}
function updView(fx,fy){const vs=MAPS[S.map].views,i=vs.findIndex(([a,b,w,h])=>fx/T>=a&&fx/T<a+w&&fy/T>=b&&fy/T<b+h);if(i>=0&&i!=cv_){if(vista&&(vista.map!=S.map||vista.i!=i))iniciaTrans(i);vista={map:S.map,i};cv_=i;onView()}}
function onView(){$("locN").textContent=MAPS[S.map].names[cv_];if(isFree()&&ghost)ghostPlace(cv_);if(S.map!="museu")return;
 if(S.stage=="thanks"&&cv_==3&&!cut.length)startGhost()}

/* ===== CUTSCENES / DIÁLOGOS ===== */
/* ===== SONS ===== (volumes de 0 a 1: ajuste aqui) */
const VOL={certo:.25,capa:.45,fala:.2,errado:.2,pagina:.3,limpar:.18,passos:.15,musica:.07};
const mkS=(u,v)=>{const a=new Audio(u);a.volume=v;a.preload="auto";return a};
const SFX={};for(const k in VOL)if(k!="passos"&&k!="musica")SFX[k]=mkS(SONS[k],VOL[k]);
const STEPS=SONS.passos.map(u=>mkS(u,VOL.passos));SFX.fala.loop=SFX.limpar.loop=true;
const som=a=>{a.currentTime=0;a.play().catch(()=>{})};
const liga=a=>{if(a.paused)a.play().catch(()=>{})};
const para=a=>{a.pause();a.currentTime=0};
const musica=mkS(MUSICA,VOL.musica);musica.loop=true;
let stepN=0,lastFr=null,wipeT=0;
// texto letra por letra (estilo Undertale)
let typing=0,fullText="";
function stopType(){clearInterval(typing);typing=0;para(SFX.fala)}
function typeText(t,voz){stopType();fullText=t;let n=0;$("dt").textContent="";if(voz)som(SFX.fala);
 typing=setInterval(()=>{$("dt").textContent=t.slice(0,++n);if(n>=t.length)stopType()},28)}
// 1º toque completa a frase, 2º avança
function advance(){if(typing){stopType();$("dt").textContent=fullText}else next()}
let cut=[],auto=null,dlgOpen=false;
const WHO=()=>({npc:"Recepcionista",me:S.name,gh:"Cruz e Sousa (fantasma)"});
function play(steps){cut=steps.slice();next()}
function next(){const s=cut.shift();if(!s){dlgOpen=false;$("dlg").hidden=true;return}
 if(s.say){dlgOpen=true;$("dlg").hidden=false;$("dn").textContent=WHO()[s.say[0]]||s.say[0];typeText(s.say[1].replace("{n}",S.name),s.say[0]!="me")}
 else{dlgOpen=false;$("dlg").hidden=true;
  if(s.fn){s.fn();next()}
  else auto={p:s.follow?[...s.follow,s.end]:(s.go||[]).slice(),n:s.follow?s.follow.slice():(s.nGo?s.nGo():null),g:s.g?s.g.slice():null,d:s.follow?.5:0,t:0}}}
const npcS=t=>({say:["npc",t]}),meS=t=>({say:["me",t]}),ghS=t=>({say:["gh",t]});
function startIntro(){S.px=1328;S.py=640;loadMap("museu");NPC={...RECEP};S.npcAt="recep";cinema=true;play([
 {go:[[1200,640],[1104,580]]},
 npcS("Chegou. Sou o recepcionista. Não tenho tempo a perder, {n}."),
 npcS("Vandalizaram o acervo. Descubra o que fizeram. E rápido."),
 npcS("Pegue o livro e o espanador. E não estrague nada."),
 {fn:()=>{S.items=true;toast("Recebido: livro de referências + espanador")}},
 npcS("W, A, S, D ou as setas para andar. Só isso."),
 npcS("Me siga. Não vou repetir."),
 {follow:[[1104,400],[1104,300]],end:[1104,352]},
 {fn:()=>{S.npcAt="s4"}},
 npcS("Sala 4. Chegue perto daquela obra e aperte E. Vá."),
 {fn:()=>{cinema=false;S.stage="explore";save();hud()}}])}
function npcTalk(){
 if(isFree())play([npcS(pick("free",FREE_L))]);
 else if(chaseStage()){if(npcB.m=="chase")caught();else if(!npcB.armed)play([npcS("Já terminou. Vá embora, {n}.")]);else npcSight()}
 else if(S.stage=="unlocked")play([npcS("A escadaria está aberta. Agora não me atrapalhe, {n}.")]);
 else{const c=counts();play([npcS("Ainda não acabou, {n}. Limpeza "+c.clean[0]+"/"+c.clean[1]+", erros "+c.errors[0]+"/"+c.errors[1]+", perguntas "+c.quiz[0]+"/"+c.quiz[1]+". Volte ao trabalho.")])}}
function startGhost(){npcB.m="idle";cinema=true;ghost={x:1000,y:560,vis:true,a:0};S.stage="ghost1";play([
 {g:[[1104,560],[1104,330],[1104,250]]},
 {fn:()=>{S.s5=true;toast("A porta da Sala 5 se abriu...")}},
 {g:[[1104,120]]},
 {fn:()=>{ghost=null;cinema=false;S.stage="sacred";save();hud()}}])}
function startQuest(){npcB.m="idle";ghost=questGhost();ghost.a=0;play([
 ghS("Olá, {n}! Que prazer enfim conversar com alguém. Perdoe a aparência: faz mais de um século que não recebo visitas tão atenciosas."),
 ghS("Vi como você cuidou de cada obra deste museu. Gosto de quem observa os detalhes. Eu também fui assim a vida inteira."),
 ghS("Mas algo me aflige: a minha história se rasgou em 5 pedaços de folha, e eles estão espalhados pelo museu. Será que você pode procurá-los? Eu os conserto."),
 {fn:()=>{S.stage="quest";save();hud()}}])}
function ghostTalk(){if(isFree())return ghostChat();const n=Object.keys(S.got).length;
 if(n<5)return play([ghS("Faltam "+(5-n)+" pedaços de folha. Sem pressa, {n}: olhe com curiosidade, às vezes o que procuramos está num canto que ninguém espiou.")]);
 play([ghS("Que alegria, você os encontrou! Deixe-me juntar as partes... pronto."),{fn:()=>{S.inscr=true;toast("A folha foi colocada na parede")}},
  ghS("Minha história voltou para a parede, {n}. Leia com calma. Obrigado, de coração."),
  {fn:()=>{npcB.m="idle";NPC={x:1104,y:262};S.npcAt="s5"}}, // vem da Sala 4 (fora do enquadramento) e entra andando pela porta da Sala 5
  {nGo:()=>[[1104,160],[S.px+(S.px<1200?44:-44),S.py]]},
  {fn:()=>{if(ghost)ghost.fo=1}}, // o recepcionista chegou: o fantasma some em fade out
  npcS("Você ainda aqui? Mandei ir embora, {n}."),
  npcS("...Espere. Essa escritura na parede. A relíquia que sumiu. Foi você quem achou?"),
  npcS("...Obrigado. De verdade. (pigarreia) Não conte a ninguém que eu disse isso. Há ainda a Sala Extra, com obras brasileiras."),
  npcS("Leve este livro. Explica as 7 obras da sala extra."),
  {fn:()=>{S.book2=true;bp=0;toast("Novo livro recebido!")}},
  npcS("A escadaria, no hall, está liberada. Vá."),
  {fn:()=>{S.stage="unlocked";S.npcAt="recep";save();hud()}}])}

/* ===== RECEPCIONISTA: anda de verdade, vigia a Sala 4 e persegue ===== */
// Ele NUNCA teleporta: todo deslocamento é uma caminhada por pontos (CH) que passam pelas portas, na velocidade do jogo.
const ROOMR=[[1,1,11,8],[1,11,11,11],[15,12,10,10],[30,13,10,9],[30,7,10,5],[30,1,10,5]]; // S1, S2, Hall, Recepção, S4, S5
function roomAt(x,y){if(inR([18,8,4,4],x,y))return 2;for(let k=0;k<ROOMR.length;k++)if(inR(ROOMR[k],x,y))return k;return -1}
// cadeia linear S1 → S5 [x,y,sala]: cada porta tem um ponto de cada lado, alinhado ao eixo dela
const CH=[[208,160,0],[224,260,0],[224,380,1],[208,528,1],[340,576,1],[500,576,2],[656,496,2],[760,640,2],[1000,640,3],[1104,512,3],[1104,440,3],[1104,360,4],[1104,300,4],[1104,240,4],[1104,180,5],[1104,100,5]];
function chNear(x,y){const r=roomAt(x,y);let b=0,bd=1e9;CH.forEach((p,i)=>{if(r>=0&&p[2]!=r)return;const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=i}});return b}
// lista de pontos para ir de (fx,fy) a (tx,ty) sem atravessar paredes
function pathTo(fx,fy,tx,ty){const rf=roomAt(fx,fy),rt=roomAt(tx,ty);if(rf>=0&&rf==rt)return[[tx,ty]];
 const a=chNear(fx,fy),b=chNear(tx,ty),d=a<=b?1:-1,P=[];for(let i=a;;i+=d){P.push(CH[i]);if(i==b)break}
 while(P.length>1&&rf>=0&&P[1][2]==rf)P.shift();
 const k=rt>=0?P.findIndex(q=>q[2]==rt):-1;if(k>=0)P.length=k+1;
 return[...P.map(q=>[q[0],q[1]]),[tx,ty]]}
const S4W=WORKS.filter(w=>w.pos[0]>=30); // as 2 obras da Sala 4
const s4Done=()=>S4W.every(w=>S.done[w.id]);
const s4Locked=()=>!!S&&S.stage=="explore"&&S.npcAt=="s4"&&!s4Done(); // enquanto as 2 obras não terminam, ele não deixa sair da Sala 4
const POST={recep:RECEP,s4:{x:1104,y:300},hall:HALL};
const CHASE_ST={thanks:1,ghost1:1,sacred:1,quest:1}; // depois de mandar o jogador embora, ele passa a perseguir
const chaseStage=()=>!!S&&S.mode!=="free"&&!!CHASE_ST[S.stage];
let npcB;function resetNpc(cd){npcB={m:"idle",dest:null,route:[],cd:cd||0,rt:0,unseen:0,grace:0,armed:false}}resetNpc(2);
const lastPick={};function pick(k,L){let i;do{i=Math.floor(Math.random()*L.length)}while(L.length>1&&i===lastPick[k]);lastPick[k]=i;return L[i]}
const FREE_L=["Ah, é você de novo. Olha, eu nem queria estar aqui. Está tudo aberto, olha o que quiser e me deixa em paz.",
 "Eu não sou guia turístico, {n}. Leia as plaquinhas, abra o livro, faça o que quiser. Só não me encha.",
 "Sabe o que eu queria? Estar em casa dormindo. Mas não, tenho que ficar aqui vendo gente olhar quadro.",
 "Dúvida sobre as obras? Não sei e não me pagam pra saber. Leia o livro (Q) e pare de me incomodar.",
 "Meu trabalho é ficar sentado, e você está atrapalhando. Anda logo com isso.",
 "Que sono... Não encoste em nada e vá embora quando cansar. Ou vá agora, tanto faz."];
const AGAIN=["Você ainda tá aqui? Isso é invasão de propriedade!","De novo você?! Isso é invasão de propriedade! Pare aí!","Eu já mandei ir embora! Isso é invasão de propriedade, {n}!","Você ainda tá aqui?! Chega! Isso é invasão de propriedade! Venha cá!"];
const CAUGHT=["Te peguei! Fora daqui, {n}! E não volte tão cedo!","Chega! Eu mesmo te levo até a porta. Rua!","Pronto. Agora saia do meu museu, {n}. Fora!"];
const s4Line=r=>pick("s4",["Ei! Volte aqui! Tu não completou seu trabalho!","Aonde pensa que vai, {n}? Volte aqui e termine o que começou!","Volte aqui, tu não completou seu trabalho! "+(r==1?"Falta ainda 1 obra":"Faltam ainda "+r+" obras")+"! Preguiçoso!","Nem pense em sair! Eu não mostrei essas obras pra você passear. Volte aqui!"]);
const npcSees=()=>{if(S.map!="museu")return false;const a=roomAt(NPC.x,NPC.y);return a>=0&&a==roomAt(S.px,S.py)};
function npcStep(tx,ty,spd,dt){const dx=tx-NPC.x,dy=ty-NPC.y,d=Math.hypot(dx,dy);if(d<3)return true;const m=Math.min(d,spd*dt);NPC.x+=dx/d*m;NPC.y+=dy/d*m;ndir=dirOf(dx,dy);nmove=true;return d-m<3}
function npcGo(name){const p=POST[name];npcB.m="walk";npcB.dest=name;S.npcAt=name;npcB.route=pathTo(NPC.x,NPC.y,p.x,p.y)}
function desiredPost(){const st=S.stage;
 if(st=="explore")return allDone()?"hall":(S.npcAt=="s4"&&!s4Done()?"s4":"recep");
 if(CHASE_ST[st])return"hall";if(st=="unlocked")return"recep";return null}
function startThanks(){play([npcS("Terminou tudo. Hm. Obrigado, {n}."),npcS("Agora pode ir embora. Agradeço pelo serviço. Só isso."),{fn:()=>{S.stage="thanks";npcB.armed=false;npcB.m="idle";save()}}])}
// ele viu o jogador de novo: 1ª vez pergunta por que ainda está ali; nas próximas, acusa invasão. Depois da fala, a perseguição começa.
function npcSight(){const n=S.nseen||0;S.nseen=n+1;
 const L=n==0?[npcS("Você?! Ainda aqui? Eu mandei você embora, {n}! Por que ainda está aí?"),npcS("Isso é invasão de propriedade! Venha cá, vou te colocar pra fora!")]:[npcS(pick("again",AGAIN))];
 npcB.m="idle";play([...L,{fn:startChase}])}
function startChase(){npcB.m="chase";npcB.unseen=0;npcB.rt=0;npcB.route=[];npcB.grace=.6;toast("Corra! Segure [Shift] para correr.",2600)}
function caught(){npcB.m="idle";npcB.cd=8;play([npcS(pick("caught",CAUGHT)),{fn:expel}])}
function expel(){S.px=1328;S.py=640;pdir=1;npcB.armed=true;npcB.cd=8;toast("O recepcionista te colocou para fora do museu!",3200);save()}
function giveUp(){npcB.m="idle";npcB.cd=5;toast("O recepcionista perdeu você de vista...",2400)}
const CHASE_SP=132; // andando (110) ele alcança; correndo (165) o jogador escapa
function chaseTick(dt){const B=npcB;if(B.grace>0){B.grace-=dt;return}
 const sees=npcSees(),d=Math.hypot(S.px-NPC.x,S.py-NPC.y);B.unseen=sees?0:B.unseen+dt;
 if(d<28)return caught();if(B.unseen>6||d>480)return giveUp();
 let tx=S.px,ty=S.py;
 if(!sees){const tg=chNear(S.px,S.py);if(!B.route.length||B.tg!==tg){B.route=pathTo(NPC.x,NPC.y,S.px,S.py);B.tg=tg} // só recalcula o caminho quando o jogador muda de trecho (evita voltar a pontos já passados)
  while(B.route.length>1&&Math.hypot(B.route[0][0]-NPC.x,B.route[0][1]-NPC.y)<6)B.route.shift(); // ignora pontos que ele já alcançou
  const t=B.route[0];if(t){tx=t[0];ty=t[1]}}
 npcStep(tx,ty,CHASE_SP,dt)}
function npcBrain(dt){if(S.map!="museu"||isFree())return;const B=npcB,st=S.stage;B.cd=Math.max(0,B.cd-dt);
 if(!chaseStage()&&B.m=="chase")B.m="idle";
 if(chaseStage()){const sees=npcSees();if(!sees)B.armed=true; // só volta a vê-lo depois que o jogador saiu da sala dele pelo menos uma vez
  if(B.m=="chase"){chaseTick(dt);return}
  if(sees&&B.armed&&B.cd<=0){npcSight();return}}
 if(st=="explore"){
  if(S.npcAt=="s4"&&s4Done()&&!allDone()){play([npcS("Essas duas já foram. Agora ande, resolva o resto do museu. E não fique parado."),{fn:()=>{S.npcAt="recep";save()}}]);return}
  if(s4Locked()&&cv_==4&&S.py>12*T-30&&S.px>33*T-10&&S.px<36*T+10&&B.cd<=0){B.cd=4;play([npcS(s4Line(S4W.filter(w=>!S.done[w.id]).length))]);return}}
 const want=desiredPost();
 if(want&&(B.m=="idle"?Math.hypot(NPC.x-POST[want].x,NPC.y-POST[want].y)>6:B.m=="walk"&&B.dest!==want))npcGo(want);
 if(B.m=="walk"){const t=B.route[0];if(t&&npcStep(t[0],t[1],110,dt))B.route.shift();if(!B.route.length)B.m="idle"}
 if(st=="explore"&&allDone()&&B.m=="idle"&&cv_==2&&Math.hypot(NPC.x-HALL.x,NPC.y-HALL.y)<8)startThanks()}

/* ===== FANTASMA: posicionamento seguro ===== */
// O fantasma nunca fica na frente de obras, papéis, portas, escadaria, escritura ou do recepcionista:
// não tampa a visão, não rouba o [E] (ver target()) e não atrapalha a circulação.
const GHOST_R=78; // distância mínima (px) de qualquer ponto de interação
function ghostBlockers(){const L=[];for(const w of paintings)L.push({x:(w.pos[0]+.5)*T,y:(w.pos[1]+.5)*T,r:GHOST_R});
 for(const[a,b,w,h]of MAPS[S.map].doors)L.push({x:(a+w/2)*T,y:(b+h/2)*T,r:56}); // áreas de circulação (portas)
 if(S.map=="museu"){L.push({x:NPC.x,y:NPC.y,r:84});L.push({x:29.5*T,y:3.5*T,r:70});
  const[sa,sb,sw,sh]=MAPS.museu.stairs;L.push({x:(sa+sw/2)*T,y:(sb+sh/2)*T,r:100});
  if(S.stage=="quest")PIECES.forEach((p,k)=>{if(!S.got[k])L.push({x:(p[0]+.5)*T,y:(p[1]+.5)*T,r:56})});
  if(S.s5&&!isFree())CPAPERS.forEach((p,i)=>{if(!S.cp[i])L.push({x:(p[0]+.5)*T,y:(p[1]+.5)*T,r:56})})}
 return L}
// folga (px) entre o fantasma e o ponto de interação mais próximo; < 0 = encostado/na frente de algo
const gClear=(x,y,B=ghostBlockers())=>{let m=1e9;for(const b of B){const d=Math.hypot(x-b.x,(y-12-b.y)*1.1)-b.r;if(d<m)m=d}return m};
const openTile=(i,j)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!grid[j+b]||grid[j+b][i+a]!==0)return false;return true}; // sem paredes por perto
function ghostCands(vi){const[vx,vy,vw,vh]=MAPS[S.map].views[vi],B=ghostBlockers(),o=[];
 for(let j=vy;j<vy+vh;j++)for(let i=vx;i<vx+vw;i++)if(openTile(i,j)){const x=(i+.5)*T,y=(j+.5)*T;o.push({x,y,c:gClear(x,y,B)})}
 return o.sort((a,b)=>b.c-a.c)}
function ghostSpot(vi){const c=ghostCands(vi);return c.find(s=>s.c>=0)||c[0]||{x:(MAPS[S.map].views[vi][0]+1.5)*T,y:(MAPS[S.map].views[vi][1]+1.5)*T}}
const questGhost=()=>{const s=ghostSpot(5);return{x:s.x,y:s.y,vis:true}};
// modo livre: ao entrar numa sala o fantasma "aparece" num ponto seguro dela e fica passeando só por pontos seguros
function ghostPlace(vi){if(!ghost)return;const safe=ghostCands(vi).filter(s=>s.c>=0),pool=safe.slice(0,Math.max(1,Math.ceil(safe.length*.5))),s=pool.length?pool[Math.floor(Math.random()*pool.length)]:ghostSpot(vi);
 Object.assign(ghost,{x:s.x,y:s.y,a:0,tx:null,ty:null,wait:1.5,flee:false})}
function ghostPick(vi,x,y){const B=ghostBlockers(),L=ghostCands(vi).filter(s=>s.c>=0&&Math.hypot(s.x-x,s.y-y)>70).filter(s=>{for(let t=.1;t<=1;t+=.1)if(gClear(x+(s.x-x)*t,y+(s.y-y)*t,B)<0)return false;return true});
 return L.length?L[Math.floor(Math.random()*L.length)]:null}
function ghostFree(dt){if(!isFree()||!ghost||cinema||auto||cv_<0)return;const g=ghost;g.a=Math.min(1,(g.a??1)+dt*.8);
 if(!g.flee&&gClear(g.x,g.y)<0){const s=ghostPick(cv_,g.x,g.y)||ghostSpot(cv_);g.tx=s.x;g.ty=s.y;g.flee=true} // algo ficou perto demais: sai da frente
 if(g.tx!=null){const dx=g.tx-g.x,dy=g.ty-g.y,d=Math.hypot(dx,dy);
  if(d<3){g.tx=g.ty=null;g.flee=false;g.wait=2+Math.random()*3}else{const sp=(g.flee?70:26)*dt;g.x+=dx/d*sp;g.y+=dy/d*sp;gdir=dirOf(dx,dy);gmove=true}}
 else{g.wait=(g.wait??1)-dt;if(g.wait<=0){const s=ghostPick(cv_,g.x,g.y);if(s){g.tx=s.x;g.ty=s.y}else g.wait=3}}}
function ghostChat(){play([ghS("Seja bem-vindo ao museu, {n}! Fique à vontade. Cada obra aqui guarda uma história, e eu adoro saber qual delas chamou a sua atenção.")])}

/* ===== TUTORIAL ===== */
let tutW=null;
function showTut(w){tutW=w;const c=cat(w);$("tT").textContent=TUT[c][0];$("tD").textContent=TUT[c][1];$("tut").hidden=false;}
$("tOk").onclick=()=>{S.seen[cat(tutW)]=true;save();$("tut").hidden=true;const w=tutW;tutW=null;openInv(w)};

/* ===== INVESTIGAÇÃO (visualizar a obra / fazer a tarefa) ===== */
// Visualizar e concluir tarefa são coisas separadas: a obra SEMPRE pode ser revista; a tarefa só aparece enquanto estiver pendente.
let inv=null,bookOpen=false,drag=false,invView="exposed";const ic=$("invC"),ix=ic.getContext("2d");
const descOf=w=>w.desc!=null?w.desc:DESC_PH;
function setBadge(){const b=$("iB"),d=!!S.done[inv.id],c=cat(inv);if(isFree()){b.textContent="🔍 Modo livre · explore à vontade";b.className="badge view";return}
 b.textContent=d?"👁 Visualização · tarefa concluída ✔":"📝 Tarefa pendente · "+(CATS[c]?CATS[c].label:"Examinar");b.className="badge "+(d?"view":"task")}
// pergunta errada: bloqueia aquela pergunta por 1 minuto (o horário fica salvo)
const LOCK_MS=60000;let lockTimer=0;
const lockLeft=w=>Math.max(0,((S.lock&&S.lock[w.id])||0)-Date.now());
function quizLockUI(w){clearInterval(lockTimer);const btns=[...$("iQ").querySelectorAll("button")];
 const upd=()=>{const l=lockLeft(w);if(l<=0){clearInterval(lockTimer);btns.forEach(b=>b.disabled=false);$("iM").textContent="";return}
  btns.forEach(b=>b.disabled=true);const t=Math.ceil(l/1000);$("iM").textContent="Resposta incorreta. Você poderá tentar de novo em "+Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
 upd();if(lockLeft(w)>0)lockTimer=setInterval(()=>{if(inv!==w){clearInterval(lockTimer);return}upd()},250)}
function openInv(w){inv=w;invView=isFree()?"correct":"exposed";$("inv").hidden=false;const ar=w.shape=="statue"?1/STAT.ar:(w.ar||4/3),tall=w.shape=="statue"||ar<.9;
 ic.width=tall?300:400;ic.height=Math.round(ic.width/ar);ic.classList.toggle("tall",tall);$("inv").classList.toggle("tall",tall);ic.style.height=tall?Math.round($("wrap").clientHeight*.74)+"px":"";
 $("iM").textContent="";const c=cat(w),d=!!S.done[w.id];setBadge();
 $("iT").textContent=w.title;$("iA").textContent=metaOf(w);
 $("iF").textContent="🏛 "+(w.where||(w.map=="museu"?"Acervo do Museu Histórico de Santa Catarina":""));
 $("iD").textContent=(c=="quiz"&&!d)?"":descOf(w); // obras de pergunta: a história fica só no livro até a tarefa ser concluída
 $("iH").textContent=d?"✔ Objetivo concluído. Você pode rever esta obra sempre que quiser.":c=="clean"?"Segure o botão esquerdo do mouse e arraste de um lado para o outro sobre as manchas.":c=="errors"?"Clique na região onde acredita estar o erro.":"";
 const tg=$("iV");tg.hidden=!(d&&c=="errors");tg.textContent="🔁 Ver versão original (do livro)";
 const q=$("iQ");q.innerHTML="";
 if(c=="quiz"&&!d){const h=document.createElement("p");h.textContent=w.quiz.q;q.appendChild(h);
  shuffle(w.quiz.options.map((_,i)=>i)).forEach(i=>{const o=w.quiz.options[i];const b=document.createElement("button");b.textContent=o;b.onclick=()=>{
   if(i==w.quiz.answer){som(SFX.certo);markDone(w.id);setBadge();$("iM").textContent="Correto!";q.innerHTML="";$("iH").textContent="✔ Objetivo concluído. Você pode rever esta obra sempre que quiser.";$("iD").textContent=descOf(w)}else{som(SFX.errado);S.lock=S.lock||{};S.lock[w.id]=Date.now()+LOCK_MS;save();quizLockUI(w)}};q.appendChild(b)});quizLockUI(w)}
 drawInv()}
function drawInv(){ix.clearRect(0,0,ic.width,ic.height);renderArt(ix,ic.width,ic.height,inv,invView);
 if(invView=="exposed"&&cat(inv)=="errors"&&S.done[inv.id]){ix.strokeStyle="#fff";ix.lineWidth=4;for(const e of inv.errors){if(e.rect)ix.strokeRect(e.rect[0]*ic.width,e.rect[1]*ic.height,e.rect[2]*ic.width,e.rect[3]*ic.height);else{poly(ix,e.poly,ic.width,ic.height);ix.stroke()}}}}
$("iV").onclick=()=>{invView=invView=="exposed"?"correct":"exposed";$("iV").textContent=invView=="exposed"?"🔁 Ver versão original (do livro)":"🔁 Ver versão exposta (na parede)";drawInv()};
const rel=e=>{const r=ic.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
function inPoly(p,x,y){let o=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)o=!o}return o}
// quanto maior FORCA, mais difícil limpar (distância de arrasto necessária, em larguras do quadro)
const FORCA=2.2;let ultimo=null;
function dust(e){if(!inv||cat(inv)!="clean"||S.done[inv.id]||!S.items)return;const[x,y]=rel(e),L=S.dirt[inv.id];
 const k=ic.height/ic.width,dist=ultimo?Math.min(.08,Math.hypot(x-ultimo[0],(y-ultimo[1])*k)):0;ultimo=[x,y];
 let sobre=false;inv.dirt.forEach(([bx,by,r],i)=>{if(Math.hypot(x-bx,(y-by)*ic.height/ic.width)<r+.05){if(L[i]>.02)sobre=true;L[i]=Math.max(0,L[i]-dist/FORCA)}});
 if(sobre){liga(SFX.limpar);clearTimeout(wipeT);wipeT=setTimeout(()=>SFX.limpar.pause(),160)}else SFX.limpar.pause();
 drawInv();if(L.every(v=>v<=.02)){L.fill(0);drawInv();$("iH").textContent="✔ Obra limpa. Você pode rever esta obra sempre que quiser.";markDone(inv.id);setBadge()}else save()}
ic.onpointerdown=e=>{if(e.button!==0)return;drag=true;ultimo=null;dust(e)};ic.onpointermove=e=>{if(drag&&(e.buttons&1))dust(e)};addEventListener("pointerup",()=>{drag=false;SFX.limpar.pause()});
ic.onclick=e=>{if(!inv||cat(inv)!="errors"||S.done[inv.id])return;const[x,y]=rel(e);
 const ok=inv.errors.some(r=>r.rect?(x>=r.rect[0]&&x<=r.rect[0]+r.rect[2]&&y>=r.rect[1]&&y<=r.rect[1]+r.rect[3]):inPoly(r.poly,x,y));
 if(ok){som(SFX.certo);markDone(inv.id);setBadge();$("iM").textContent="Você encontrou a diferença!";$("iH").textContent="✔ Objetivo concluído. Você pode rever esta obra sempre que quiser.";$("iV").hidden=false;drawInv()}
 else{som(SFX.errado);$("iM").textContent="Hmm… nada de errado aqui.";clearTimeout(dust.t);dust.t=setTimeout(()=>$("iM").textContent="",1500)}};
const closeInv=()=>{SFX.limpar.pause();inv=null;drag=false;$("inv").hidden=true};

/* ===== LIVRO — animado com os GIFs (frames) ===== */
const BKIMG=ASSETS.book;
let bp=0;const bc=$("bkC"),bx=bc.getContext("2d"),bf=$("bkF"),bfx=bf.getContext("2d");
// Páginas = páginas CONVENCIONAIS do livro atual (intactas) + seção "Sala Cruz e Sousa" logo depois da última delas:
// 1 página de identificação + 1 página por obra da sala (CS). Sem papel recolhido, a página da obra continua rasgada.
function bookPages(){const conv=isFree()?[...WORKS,...BRW]:(S.book2?BRW:WORKS),P=conv.map(w=>({t:"w",w}));
 P.push({t:"sec"});CS.forEach((w,i)=>P.push({t:"cs",w,i}));return P}
const csOpen=i=>isFree()||!!S.cp[i];
const pageWork=p=>(p.t=="w"||(p.t=="cs"&&csOpen(p.i)))?p.w:null;
const bkImgs={};for(const k in BKIMG)bkImgs[k]=BKIMG[k].map(u=>{const i=new Image();i.src=u;return i});
const bkReady=Promise.all([...bkImgs.open,...bkImgs.flip,...(bkImgs.open2||[])].map(i=>i.decode?i.decode().catch(()=>{}):Promise.resolve()));
let bkState="closed",bkTimer=0;
const OPEN_N=bkImgs.open.length,FLIP_N=bkImgs.flip.length;
// tempo (ms) de cada frame do GIF de abertura (o primeiro e os "holds" foram encurtados)
const OPEN_MS=i=>i==0?150:i==14?220:i<14?70:60,FLIP_MS=32;
// livro novo (Obras nacionais): os frames da capa (0-6) usam a capa amarela
const bkK=i=>S&&S.book2&&!isFree()&&bkImgs.open2&&i<=6?"open2":"open";
function bkDraw(k,i){bfx.clearRect(0,0,606,468);bfx.drawImage(bkImgs[k][i],0,0)}
function bkPlay(seq,done){let n=0;clearTimeout(bkTimer);(function go(){const[k,i,ms]=seq[n++];bkDraw(k,i);bkTimer=setTimeout(n<seq.length?go:done,ms)})()}
function bkFit(){const w=$("wrap");$("bkStage").style.setProperty("--bs",Math.min(w.clientHeight*.93/468,w.clientWidth*.97/606))}
addEventListener("resize",()=>{if(bookOpen)bkFit()});

/* --- páginas "desenhadas" (identificação da seção e páginas rasgadas) --- */
const INK="#4a3a2b",PAPER="#f3ecd9",FXW=376,FXH=632;
const rng=seed=>{let s=seed>>>0||1;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296};
const fxC={L:$("bkFxL").getContext("2d"),R:$("bkFxR").getContext("2d")};
const fxClear=c=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,FXW,FXH);c.shadowColor="transparent";c.shadowBlur=0;c.shadowOffsetX=0}
const handFont=px=>"italic "+px+"px 'Segoe Script','Bradley Hand','Snell Roundhand','Segoe Print','Comic Sans MS',cursive";
function ink(c,pts,j,r){c.beginPath();pts.forEach(([x,y],i)=>{const X=x+(r()-.5)*j,Y=y+(r()-.5)*j;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke()}
function inkEllipse(c,cx,cy,rx,ry,r){const pts=[];for(let k=0;k<=32;k++){const a=k/32*Math.PI*2.08,q=1+(r()-.5)*.06;pts.push([cx+Math.cos(a)*rx*q,cy+Math.sin(a)*ry*q])}ink(c,pts,2,r)}
function sparkle(c,x,y,s,r){ink(c,[[x,y-s],[x,y+s]],2,r);ink(c,[[x-s,y],[x+s,y]],2,r);ink(c,[[x-s*.5,y-s*.5],[x+s*.5,y+s*.5]],1.5,r);ink(c,[[x-s*.5,y+s*.5],[x+s*.5,y-s*.5]],1.5,r)}
// Página de identificação: em branco, com um rabisco feito à mão (busto, pena, estrelinhas) e a inscrição "Sala Cruz e Sousa".
function drawSecPages(){const r=rng(77),L=fxC.L,R=fxC.R;fxClear(L);fxClear(R);
 L.strokeStyle=INK;L.lineWidth=3;L.lineCap=L.lineJoin="round";
 inkEllipse(L,176,236,46,56,r);ink(L,[[132,216],[146,188],[176,178],[208,188],[220,216]],3,r);   // cabeça e cabelo
 ink(L,[[150,290],[142,320],[98,338],[84,380],[94,428]],3,r);ink(L,[[202,290],[212,320],[256,338],[268,380],[258,428]],3,r); // ombros
 ink(L,[[158,312],[176,384],[194,312]],3,r);ink(L,[[176,330],[176,404]],2.5,r);                     // gola e gravata
 ink(L,[[94,428],[176,442],[258,428]],3,r);ink(L,[[104,446],[104,556],[248,556],[248,446],[104,446]],3,r);ink(L,[[140,500],[212,500]],2,r); // pedestal
 for(let k=0;k<6;k++)ink(L,[[132+k*4,230+k*10],[150+k*4,222+k*10]],2,r);                          // hachuras
 ink(L,[[292,74],[236,150]],3,r);ink(L,[[292,74],[300,112],[262,128],[236,150]],2.5,r);ink(L,[[286,86],[258,118]],2,r);ink(L,[[278,98],[252,128]],2,r); // pena
 sparkle(L,70,120,12,r);sparkle(L,300,200,9,r);sparkle(L,60,540,8,r);
 R.strokeStyle=INK;R.fillStyle=INK;R.lineCap=R.lineJoin="round";
 const txt="Sala Cruz e Sousa";let fs=46;R.font=handFont(fs);while(R.measureText(txt).width>318&&fs>18){fs-=2;R.font=handFont(fs)}
 R.save();R.translate(FXW/2,262);R.rotate(-.05);R.textAlign="center";R.fillText(txt,0,0);R.fillText(txt,.9,.7);R.restore();       // inscrição manuscrita
 const u=[];for(let x=44;x<=332;x+=12)u.push([x,312+Math.sin(x/22)*5-(x-44)*.03]);R.lineWidth=3;ink(R,u,1.5,r);
 ink(R,[[60,334],[160,328],[250,336]],2,r);sparkle(R,322,168,10,r);sparkle(R,58,176,7,r);sparkle(R,190,450,9,r)}
// Página rasgada: sobra só uma tira irregular junto à lombada; o conteúdo da obra não aparece.
function tornStrip(c,side,r){const xe=side=="L"?FXW-50:50,pts=[];for(let y=0;y<=FXH;y+=22)pts.push([xe+(r()-.5)*26,y]);
 c.save();c.shadowColor="rgba(0,0,0,.4)";c.shadowBlur=10;c.shadowOffsetX=side=="L"?-3:3;c.fillStyle=PAPER;c.strokeStyle="rgba(90,70,50,.55)";c.lineWidth=1.5;
 c.beginPath();c.moveTo(side=="L"?FXW:0,0);pts.forEach(([x,y])=>c.lineTo(x,y));c.lineTo(side=="L"?FXW:0,FXH);c.closePath();c.fill();c.stroke();c.restore();
 c.strokeStyle="rgba(74,58,43,.28)";c.lineWidth=2;for(let k=0;k<7;k++){const y=70+k*78+r()*20,x0=side=="L"?FXW-40:6;ink(c,[[x0,y],[x0+26+r()*8,y+(r()-.5)*5]],2,r)}}
function drawTornPages(p){const r=rng(300+p.i*17),L=fxC.L,R=fxC.R;fxClear(L);fxClear(R);
 for(const[c,side]of[[L,"L"],[R,"R"]]){const g=c.createLinearGradient(0,0,0,FXH);g.addColorStop(0,"#d3c5a3");g.addColorStop(1,"#c8b994");c.fillStyle=g;c.fillRect(0,0,FXW,FXH); // "vazio" onde a página estava
  c.strokeStyle="rgba(90,70,50,.10)";c.lineWidth=1;for(let k=0;k<60;k++){const x=r()*FXW,y=r()*FXH;ink(c,[[x,y],[x+(r()-.5)*28,y+(r()-.5)*28]],0,r)}
  c.fillStyle="rgba(0,0,0,.10)";c.fillRect(0,0,FXW,10);c.fillRect(side=="L"?0:FXW-10,0,10,FXH);tornStrip(c,side,r)}
 R.fillStyle="#5d4d39";R.textAlign="center";R.font="italic bold 34px Georgia,serif";R.fillText("Página rasgada",FXW/2+14,250);
 R.font="italic 24px Georgia,serif";R.fillText("("+(p.i+1)+" de "+CS.length+")",FXW/2+14,292);
 R.font="italic 22px Georgia,serif";R.fillStyle="#6f5e48";R.fillText("Procure o papel perdido",FXW/2+14,372);R.fillText("no chão da Sala Cruz e Sousa.",FXW/2+14,402)}
// fita adesiva nas páginas recuperadas (modo normal)
function tape(c){c.save();c.fillStyle="rgba(236,222,160,.8)";c.strokeStyle="rgba(120,100,50,.4)";c.lineWidth=1.5;
 for(const[x,y]of[[34,22],[366,280]]){c.save();c.translate(x,y);c.rotate(-.55);c.fillRect(-36,-11,72,22);c.strokeRect(-36,-11,72,22);c.restore()}c.restore()}

function drawBookArt(){const p=bookPages()[bp],w=p&&pageWork(p);if(!w)return;bx.clearRect(0,0,400,366);renderArt(bx,400,366,w,"correct");if(p.t=="cs"&&!isFree())tape(bx)}
function bookFoot(p){if(p.t=="sec"||p.t=="cs")return"Sala Cruz e Sousa · páginas recuperadas "+(isFree()?CS.length:cpCount())+"/"+CS.length;
 if(isFree())return"Modo livre · Livro completo";const c=counts(convWorks());return(isFree()?"Modo livre · Livro completo · ":S.book2?"Livro da Sala Extra · ":"Livro 1 · ")+Object.keys(CATS).map(k=>CATS[k].label+" "+c[k][0]+"/"+c[k][1]).join(" · ")}
function drawBook(){const P=bookPages();if(bp>=P.length)bp=0;const p=P[bp],w=pageWork(p);
 $("bN").textContent=(bp+1)+" / "+P.length;$("bkL").classList.toggle("fx",!w);$("bkR").classList.toggle("fx",!w);
 if(w){drawBookArt();$("bT").textContent=w.title;$("bA").textContent=metaOf(w).replace(/ \| /g," · ");$("bD").textContent=descOf(w);$("bD").scrollTop=0}
 else if(p.t=="sec")drawSecPages();else drawTornPages(p);
 $("bP").textContent=bookFoot(p)}
// Q: o livro sobe de baixo, abre (gif 2) e mostra foto + história
function openBook(){if(bkState!="closed")return;bookOpen=true;bkState="rise";if(bp>=bookPages().length)bp=0;
 const bk=$("book"),st=$("bkStage");st.classList.remove("show");bk.classList.remove("up","dim","down");bkFit();drawBook();
 bkReady.then(()=>{bkDraw(bkK(0),0);bk.hidden=false;void bk.offsetWidth;bk.classList.add("up","dim");
  bkTimer=setTimeout(()=>{bkState="opening";const seq=[];for(let i=0;i<OPEN_N;i++)seq.push([bkK(i),i,OPEN_MS(i)]);
   bkPlay(seq,()=>{bkState="open";st.classList.add("show")})},580)})}
// fechar: gif 2 de trás pra frente e o livro sai por baixo
function closeBook(){if(bkState!="open")return;bkState="closing";const bk=$("book"),st=$("bkStage");st.classList.remove("show");
 const seq=[];for(let i=OPEN_N-1;i>=0;i--)seq.push([bkK(i),i,OPEN_MS(i)]);
 setTimeout(()=>bkPlay(seq,()=>{som(SFX.capa);bk.classList.add("down");bk.classList.remove("up","dim");
  bkTimer=setTimeout(()=>{bk.hidden=true;bk.classList.remove("down");bkState="closed";bookOpen=false},600)}),120)}
// próxima página: gif 1 (para voltar, o mesmo gif ao contrário)
function flipBook(d){if(bkState!="open")return;const L=bookPages().length;if(L<2)return;bkState="flip";som(SFX.pagina);const st=$("bkStage");st.classList.remove("show");
 const idx=d>0?[...Array(FLIP_N).keys()]:[...Array(FLIP_N).keys()].reverse(),mid=Math.floor(FLIP_N/2);
 const seq=idx.map(i=>["flip",i,i==idx[0]?0:FLIP_MS]);let n=0;
 const np=(bp+d+L)%L;
 clearTimeout(bkTimer);(function go(){const[k,i,ms]=seq[n];bkDraw(k,i);if(n==mid){bp=np;drawBook()}n++;
  bkTimer=setTimeout(n<seq.length?go:()=>{bkDraw("open",OPEN_N-1);bkState="open";st.classList.add("show")},ms)})()}
$("bPrev").onclick=()=>flipBook(-1);$("bNext").onclick=()=>flipBook(1);$("bkX").onclick=closeBook;$("invX").onclick=closeInv;

/* ===== INTERAÇÃO ===== */
const keys={};let playing=false,paused=false;
let storyOpen=false,ending=false;
const STORY=["Olá, visitante! Você juntou os pedaços da minha história. Obrigado. Deixe-me contá-la.", "Nasci em 24 de novembro de 1861, aqui mesmo, em Nossa Senhora do Desterro, a cidade que hoje chamam de Florianópolis. Meus pais, Guilherme e Carolina Eva da Conceição, tinham sido escravizados e foram libertados. O marechal Guilherme Xavier de Sousa e sua esposa, dona Clarinda, me criaram como a um filho, me deram o sobrenome Sousa e fizeram questão de que eu estudasse.", "Fui um menino curioso: devorava livros, aprendia tudo o que podia e tive aulas com o naturalista alemão Fritz Müller, que me ensinou a olhar o mundo com atenção. Ainda jovem, comecei a escrever em jornais e entrei na campanha abolicionista em Santa Catarina. Viajei pelo país com uma companhia de teatro e, em 1885, publiquei meu primeiro livro, Tropos e Fantasias, ao lado do amigo Virgílio Várzea. Fui nomeado promotor público em Laguna, mas não pude assumir o cargo por causa do preconceito de cor.", "Em 1890 mudei para o Rio de Janeiro, então capital do país. Para sustentar a família, aceitei empregos modestos, como o de arquivista numa estrada de ferro, e escrevia nas horas que sobravam. Lá encontrei outros escritores e abracei o Simbolismo, um movimento que valoriza a música das palavras, os símbolos, os sonhos e o mistério. Em 1893 publiquei Missal, poemas em prosa, e Broquéis, meu livro de versos. Esses dois livros marcaram a chegada do Simbolismo ao Brasil.", "Nesse mesmo ano me casei com Gavita Gonçalves. A vida foi dura: a pobreza, o preconceito e a tuberculose, que atingiu a minha família e também a mim.", "Em 1898, procurando um clima melhor, fui para Sítio, em Minas Gerais. Morri lá, em 19 de março, com apenas 36 anos. Meu corpo foi levado ao Rio de Janeiro num vagão usado para transportar animais, e o meu amigo José do Patrocínio pagou o funeral e o enterro, no cemitério São Francisco Xavier.", "Mas as palavras sobreviveram. Depois da minha morte, amigos cuidaram de publicar o que eu havia deixado: Evocações (1898), Faróis (1900) e Últimos Sonetos (1905). Meus versos falam de dor, de liberdade, de espiritualidade e de beleza, e hoje alguns me chamam de “Cisne Negro”.", "Em 2007, mais de cem anos depois, meus restos mortais voltaram para Florianópolis, e hoje descanso neste Palácio que leva o meu nome. Foi você quem me ajudou a recuperar esta história. Continue curioso: a arte e a poesia guardam o que o tempo tentou apagar."];
function openStory(){$("sTxt").innerHTML=STORY.map(p=>"<p>"+p+"</p>").join("");$("story").hidden=false;$("story").scrollTop=0;storyOpen=true}
function closeStory(){$("story").hidden=true;storyOpen=false}
$("sX").onclick=closeStory;
// Final: tudo concluído (até a sala extra) + sair pela porta de saída
const allFinished=()=>!isFree()&&S.stage=="unlocked"&&BRW.every(w=>S.done[w.id]);
function checkEnding(){if(ending||!S||!allFinished())return;
 if(!S.exitHint){S.exitHint=true;toast("Você concluiu tudo! Quando quiser, saia pela porta de saída do museu.",4200);save()}
 if(S.map=="museu"&&!blocking()&&S.px>=1322&&S.py>=19*T&&S.py<=21*T)startEnding()}
function startEnding(){ending=true;S.px=1250;S.py=640;save();$("end").hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>$("end").classList.add("on")))}
$("eBtn").onclick=()=>{ending=false;$("end").classList.remove("on");$("end").hidden=true;toMenu()};
const blocking=()=>storyOpen||ending||dlgOpen||!!auto||cut.length>0||!!inv||bookOpen||!!tutW||paused;
// Todas as obras (inclusive as já concluídas) continuam interativas: concluir a tarefa nunca desativa a visualização.
function targets(){const L=[];for(const w of paintings)L.push({t:"w",w,x:(w.pos[0]+.5)*T,y:(w.pos[1]+.5)*T});
 if(S.map=="museu"){L.push({t:"npc",x:NPC.x,y:NPC.y-30});
  if(!S.s5)L.push({t:"door",x:34.5*T,y:6.5*T});else L.push({t:"txt",x:29.5*T,y:3.5*T});
  if(S.stage=="quest")PIECES.forEach((p,k)=>{if(!S.got[k])L.push({t:"pc",k,x:(p[0]+.5)*T,y:(p[1]+.5)*T})});
  // papéis rasgados da Sala Cruz e Sousa (só no modo normal; cada um só pode ser recolhido uma vez)
  if(S.s5&&!isFree())CPAPERS.forEach((p,i)=>{if(!S.cp[i])L.push({t:"cp",i,x:(p[0]+.5)*T,y:(p[1]+.5)*T})})}
 if(ghost&&ghost.vis&&!cinema&&(ghost.a??1)>.4)L.push({t:"gh",x:ghost.x,y:ghost.y-30});
 return L}
// Prioridade: obras, papéis, placas etc. SEMPRE vencem os "atores" (recepcionista e fantasma), mesmo que o ator esteja mais perto.
const ACTOR={npc:1,gh:1};
function target(){const L=targets();for(const pass of[0,1]){let best=null,bd=60;
 for(const t of L){if(!!ACTOR[t.t]!==!!pass)continue;const d=Math.hypot(t.x-S.px,t.y-S.py);if(d<bd){bd=d;best=t}}if(best)return best}return null}
function collectPaper(i){if(S.cp[i])return;S.cp[i]=true;save();hud();
 toast("📄 Papel recolhido! Página recuperada: "+CS[i].title+" ("+cpCount()+"/"+CS.length+"). Veja no livro [Q].",4200)}
function interact(){const t=target();if(!t)return;
 if(t.t=="w"){const c=cat(t.w);if(c&&!S.seen[c]&&!S.done[t.w.id])showTut(t.w);else openInv(t.w)}
 else if(t.t=="npc")npcTalk();
 else if(t.t=="door")play([{say:["Placa","Local de Cruz e Sousa. (A sala está trancada.)"]}]);
 else if(t.t=="txt"){if(S.inscr||isFree())openStory();else play([{say:["Escritura","Cruz e Sousa (1861 – 1898)"]}])}
 else if(t.t=="gh")ghostTalk();
 else if(t.t=="pc"){S.got[t.k]=true;save();hud();toast("Pedaço de folha rasgada ("+Object.keys(S.got).length+"/5)")}
 else if(t.t=="cp")collectPaper(t.i)}
function openPause(){paused=true;$("pause").hidden=false;$("pResume").focus()}
function closePause(){paused=false;$("pause").hidden=true}
function toMenu(){para(musica);trans=vista=null;stopType();para(SFX.limpar);save();closePause();playing=false;S=null;ghost=null;cut=[];auto=null;dlgOpen=false;cinema=false;inv=null;tutW=null;resetNpc(2);
 for(const id of["inv","tut","dlg","hud","loc","toast","story","end"])$(id).hidden=true;storyOpen=false;ending=false;$("end").classList.remove("on");refreshMenu();show("menu")}
addEventListener("keydown",e=>{if(e.target.tagName=="INPUT"||!playing)return;const k=e.key.toLowerCase();
 if(ending)return;
 if(storyOpen){if(["e","enter"," ","escape"].includes(k)&&!e.repeat)closeStory();return}
 if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k))e.preventDefault();
 if(k=="escape"){if(paused)closePause();else if(tutW){tutW=null;$("tut").hidden=true}else if(inv)closeInv();else if(bookOpen)closeBook();else if(!blocking())openPause();return}
 if(paused)return;
 if(tutW){if(k=="e"||k=="enter"||k==" ")$("tOk").click();return}
 if(k=="h"){hudHidden=!hudHidden;hud();return}
 if(bookOpen){if(k=="q"&&!e.repeat)closeBook();if(k=="arrowleft")flipBook(-1);if(k=="arrowright")flipBook(1);return}
 if(k=="q"&&!blocking()&&S.items){if(!e.repeat)openBook();return}
 if(k=="e"||k=="enter"||k==" "){if(e.repeat)return;if(dlgOpen)advance();else if(!blocking())interact();return}
 keys[k]=true});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
addEventListener("blur",()=>{for(const k in keys)keys[k]=false});
$("dlg").onclick=()=>{if(dlgOpen)advance()};

/* ===== LOOP ===== */
let last=0;
const SC=1.6; // zoom FIXO: o personagem tem sempre o mesmo tamanho na tela
const focus=()=>auto&&auto.g&&auto.g.length&&ghost?ghost:{x:S.px,y:S.py};
function update(dt){if(trans){trans.t+=dt;return}
 const sp=110*dt;wt+=dt;pmove=nmove=gmove=false;
 if(auto){const A=auto;A.t+=dt;
  if(A.n&&A.n.length){const t=A.n[0],dx=t[0]-NPC.x,dy=t[1]-NPC.y,d=Math.hypot(dx,dy);if(d<3)A.n.shift();else{NPC.x+=dx/d*sp;NPC.y+=dy/d*sp;ndir=dirOf(dx,dy);nmove=true}}
  if(A.g&&A.g.length&&ghost){const t=A.g[0],dx=t[0]-ghost.x,dy=t[1]-ghost.y,d=Math.hypot(dx,dy);if(d<3)A.g.shift();else{ghost.x+=dx/d*sp;ghost.y+=dy/d*sp;gdir=dirOf(dx,dy);gmove=true}}
  if(A.d>0)A.d-=dt;else if(A.p.length){const t=A.p[0],dx=t[0]-S.px,dy=t[1]-S.py,d=Math.hypot(dx,dy);if(d<4)A.p.shift();else{pdir=dirOf(dx,dy);pmove=true;step(dx/d*sp,0);step(0,dy/d*sp)}}
  if(A.t>30){const l=A.p[A.p.length-1];if(l){S.px=l[0];S.py=l[1]}A.p=[];A.n=null;A.g=null}
  if(!(A.n&&A.n.length)&&!(A.g&&A.g.length)&&!A.p.length){auto=null;next()}}
 else if(!blocking()){let dx=0,dy=0;if(keys.a||keys.arrowleft)dx--;if(keys.d||keys.arrowright)dx++;if(keys.w||keys.arrowup)dy--;if(keys.s||keys.arrowdown)dy++;
  const run=keys.shift&&(dx||dy)?1.5:1; // Shift = corrida leve (1,5x)
  if(dx||dy){pmove=true;pdir=dirOf(dx,dy);if(run>1)wt+=dt*.5}if(dx&&dy){dx*=.707;dy*=.707}step(dx*sp*run,0);step(0,dy*sp*run);
  if(S.map=="museu"&&S.stage=="unlocked"&&inStairs(S.px,S.py)){loadMap("brasil");S.px=272;S.py=284;save();toast("Sala de Arte Brasileira")}
  else if(S.map=="brasil"&&S.py>10*T+8){loadMap("museu");S.px=640;S.py=440;save()}}
ghostFree(dt);if(!blocking()&&!cinema)npcBrain(dt);
 if(ghost&&!isFree()){const ga=ghost.a??1;if(ghost.fo){ghost.a=Math.max(0,ga-dt*.9);if(ghost.a<=0)ghost=null}else if(ga<1)ghost.a=Math.min(1,ga+dt*.7)} // fade in / fade out do fantasma
 checkEnding();
 // passos: um som a cada vez que o pé toca o chão na animação
 const fr=wfr(pmove);if(pmove&&fr!==lastFr&&fr!==wfr(false))som(STEPS[stepN++%STEPS.length]);lastFr=fr;
 const f=focus();updView(f.x,f.y)}
const LO=t=>t.w&&t.w.shape=="statue"?-34:0;
const PAPER_SHAPE=[[-9,-6],[-3,-8],[2,-6],[8,-8],[10,-1],[7,3],[9,7],[1,6],[-4,8],[-10,5],[-7,0]];
// papel rasgado no chão, com brilho pulsante para ser fácil de identificar
function drawPaper(c,x,y,i){const p=.5+.5*Math.sin(wt*3+i*2);c.save();c.translate(x,y);
 c.fillStyle="rgba(255,244,200,"+(.12+.18*p)+")";c.beginPath();c.arc(0,0,15+3*p,0,7);c.fill();c.rotate(i*.9+.3);
 c.fillStyle="rgba(0,0,0,.25)";c.beginPath();PAPER_SHAPE.forEach(([a,b],k)=>k?c.lineTo(a+1.5,b+2):c.moveTo(a+1.5,b+2));c.fill();
 c.fillStyle="#f4ecd4";c.strokeStyle="#6b5a44";c.lineWidth=1;c.beginPath();PAPER_SHAPE.forEach(([a,b],k)=>k?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fill();c.stroke();
 c.strokeStyle="rgba(107,90,68,.7)";for(let k=0;k<3;k++){c.beginPath();c.moveTo(-5,-3+k*3);c.lineTo(3+(k%2)*3,-3+k*3);c.stroke()}c.restore()}
const promptText=t=>t.t=="w"?(isFree()?"[E] Ver obra":S.done[t.w.id]?"[E] Rever":"[E] Examinar"):t.t=="npc"||t.t=="gh"?"[E] Falar":t.t=="cp"||t.t=="pc"?"[E] Recolher":"[E] Ler";
function drawPrompt(){const t=target();if(!t)return;
 if(t.t=="w"){ctx.strokeStyle="#fff";ctx.lineWidth=3;t.w.shape=="statue"?ctx.strokeRect(t.x-27,t.y-48,54,68):ctx.strokeRect(t.x-24,t.y-19,48,38)}
 else if(t.t=="cp"||t.t=="pc"){ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.arc(t.x,t.y,16,0,7);ctx.stroke()}
 const s=promptText(t);ctx.font="bold 12px sans-serif";ctx.textAlign="center";const wd=Math.ceil(ctx.measureText(s).width)+14,ty=t.y-40+LO(t);
 ctx.fillStyle="#fff";ctx.fillRect(t.x-wd/2,ty,wd,18);ctx.fillStyle="#000";ctx.fillText(s,t.x,ty+13)}
function draw(){const m=MAPS[S.map];ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle="#000";ctx.fillRect(0,0,960,544);
 const [vx,vy,vw,vh]=m.views[Math.max(cv_,0)],W=(vw+2)*T,H=(vh+2)*T,rx=(vx-1)*T,ry=(vy-1)*T,VW=960/SC,VH=544/SC,f=focus(),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),cx=W<=VW?rx+W/2:cl(f.x,rx+VW/2,rx+W-VW/2),cy=H<=VH?ry+H/2:cl(f.y,ry+VH/2,ry+H-VH/2);
 ctx.save();ctx.translate(480,272);ctx.scale(SC,SC);ctx.translate(-cx,-cy);
 ctx.beginPath();ctx.rect((vx-1)*T,(vy-1)*T,W,H);ctx.clip();
 for(let j=vy-1;j<=vy+vh;j++)for(let i=vx-1;i<=vx+vw;i++){if(i<0||j<0||i>=GW||j>=GH)continue;ctx.imageSmoothingEnabled=false;if(grid[j][i]){if(inHall(i,j)&&TEXR.wall){const so=j+1<GH&&!grid[j+1][i];so?ctx.drawImage(TEXR.wall,0,0,32,32,i*T,j*T,T,T):ctx.drawImage(TEXR.wall,0,0,32,22,i*T,j*T,T,T)}else if(inNew(i,j)&&TEXR.wall2){const so=j+1<GH&&!grid[j+1][i],sx=(i%2)*32,vt=(i>0&&!grid[j][i-1])||(i<GW-1&&!grid[j][i+1]);if(vt&&TEXR.wall3)ctx.drawImage(TEXR.wall3,0,(j%2)*16,32,32,i*T,j*T,T,T);else so?ctx.drawImage(TEXR.wall2,sx,0,32,32,i*T,j*T,T,T):ctx.drawImage(TEXR.wall2,sx,0,32,22,i*T,j*T,T,T)}else{ctx.fillStyle="#2b2b2b";ctx.fillRect(i*T,j*T,T,T)}}else if(inNew(i,j)&&TEXR.fp2){ctx.fillStyle=TEXR.fp2;ctx.fillRect(i*T,j*T,T,T)}else if(inHall(i,j)&&TEXR.fp){ctx.fillStyle=TEXR.fp;ctx.fillRect(i*T,j*T,T,T)}else{ctx.fillStyle=(i+j)%2?"#d4d4d4":"#dcdcdc";ctx.fillRect(i*T,j*T,T,T)}}
 ctx.fillStyle="#777";ctx.font="12px sans-serif";ctx.textAlign="center";for(const[l,x,y]of m.labels)ctx.fillText(l,x*T,y*T);
 if(m.stairs){const[a,b,w,h]=m.stairs;for(let k=0;k<h*4;k++){ctx.fillStyle=k%2?"#999":"#555";ctx.fillRect(a*T,b*T+k*8,w*T,8)}
  ctx.fillStyle="#000";ctx.strokeStyle="#000";ctx.lineWidth=3;if(S.stage!="unlocked"){ctx.strokeRect(a*T,b*T,w*T,h*T);ctx.fillText("escadaria (fechada)",(a+w/2)*T,(b+h/2)*T)}else ctx.fillText("↑ sala extra",(a+w/2)*T,(b+h/2)*T)}
 if(S.map=="museu"&&!S.s5){ctx.fillStyle="#444";ctx.fillRect(33*T,6*T,3*T,T);ctx.strokeStyle="#fff";ctx.strokeRect(33*T+4,6*T+4,3*T-8,T-8)}
 if(S.map=="museu"&&S.stage=="quest")PIECES.forEach((p,k)=>{if(!S.got[k]){ctx.fillStyle="#fff";ctx.fillRect((p[0]+.5)*T-7,(p[1]+.5)*T-6,14,12);ctx.strokeStyle="#000";ctx.lineWidth=1;ctx.strokeRect((p[0]+.5)*T-7,(p[1]+.5)*T-6,14,12)}});
 if(S.map=="museu"&&S.s5&&!isFree())CPAPERS.forEach((p,i)=>{if(!S.cp[i])drawPaper(ctx,(p[0]+.5)*T,(p[1]+.5)*T,i)});
 for(const w of paintings){const x=(w.pos[0]+.5)*T,y=(w.pos[1]+.5)*T,co=w.shape=="statue"?-34:0;
  if(w.shape=="urn"){if(URN.complete&&URN.naturalWidth){const dw=42,dh=Math.round(dw*URN.naturalHeight/URN.naturalWidth);ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(x,y+16,dw*.46,5,0,0,7);ctx.fill();ctx.drawImage(URN,x-dw/2,y+17-dh,dw,dh);ctx.restore()}}
  else if(w.shape=="statue")drawStatueWorld(ctx,x,y,w);
  else{ctx.fillStyle="#000";ctx.fillRect(x-21,y-16,42,32);renderArt(pctx,24,18,w,isFree()?"correct":"exposed");ctx.imageSmoothingEnabled=false;ctx.drawImage(px,x-18,y-13,36,26)}
  if(S.done[w.id]){ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(x+16,y-14+co,7,0,7);ctx.fill();ctx.fillStyle="#000";ctx.font="bold 11px sans-serif";ctx.fillText("✔",x+16,y-10+co)}}
 if(S.map=="museu"&&S.s5){ctx.fillStyle=S.inscr?"#fff":"#aaa";ctx.fillRect(29.5*T-4,3.5*T-14,8,28)}
 if(S.map=="museu"){const ns=getSheet("r");if(ns)drawSpr(ctx,ns,nmove?ndir:dirOf(S.px-NPC.x,S.py-NPC.y),wfr(nmove),NPC.x,NPC.y+14,2);if(npcB.m=="chase"){ctx.fillStyle="#d22";ctx.font="bold 20px sans-serif";ctx.textAlign="center";ctx.fillText("!",NPC.x,NPC.y-36)}}
 if(ghost&&ghost.vis){const gs=getSheet("g");if(gs){const fl=7+4*Math.sin(wt*2.2);ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(ghost.x,ghost.y+14,12-fl/2,4,0,0,7);ctx.fill();ctx.save();ctx.globalAlpha=(.82+.12*Math.sin(wt*3))*(ghost.a??1);drawSpr(ctx,gs,gmove?gdir:0,Math.floor(wt*3)%3,ghost.x,ghost.y+14-fl,1.5);ctx.restore()}}
 {const ps=getSheet(S.gender,S.look);if(ps)drawSpr(ctx,ps,pdir,wfr(pmove),S.px,S.py+14,2)}
 if(!blocking())drawPrompt();
 ctx.restore();
 if(cinema){ctx.fillStyle="#000";ctx.fillRect(0,0,960,64);ctx.fillRect(0,480,960,64)}}
function loop(ts){const dt=Math.min(.05,(ts-last)/1000);last=ts;if(playing&&S){liga(musica);update(dt);draw();if(trans)desenhaTrans()}requestAnimationFrame(loop)}

/* ===== MENU / CRIAÇÃO ===== */
let gender="m";const look={skin:0,shirt:0,pants:0};
const prev=[...document.querySelectorAll(".opt")];
function drawPrev(){prev.forEach(b=>{const c=b.querySelector("canvas").getContext("2d");c.clearRect(0,0,100,110);const sh=getSheet(b.dataset.g,look);if(sh)drawSpr(c,sh,0,0,50,108,4)})}
prev.forEach(b=>b.onclick=()=>{gender=b.dataset.g;prev.forEach(o=>o.classList.toggle("sel",o==b));buildLooks();drawPrev()});
function buildLooks(){const L=$("looks");L.innerHTML="";for(const[k,lab,sw]of[["skin","Tom de pele",SWATCH.skin],["shirt","Camisa",gender=="f"?SWATCH.shirtF:SWATCH.shirtM],["pants","Calça",SWATCH.pants]]){const r=document.createElement("div");r.className="skins";r.append(lab+": ");sw.forEach((c,i)=>{const b=document.createElement("button");b.className="sk"+(look[k]==i?" sel":"");b.style.background=c;b.title=lab+" "+(i+1);b.onclick=()=>{look[k]=i;buildLooks();drawPrev()};r.appendChild(b)});L.appendChild(r)}}
buildLooks();
drawPrev();
$("nm").oninput=()=>$("bOk").disabled=!$("nm").value.trim();
let pendingMode="normal";
function openCreate(m){pendingMode=m;$("cMode").textContent=m=="free"?"★ Modo livre — museu todo aberto, sem depender da progressão":"Modo normal";show("create")}
$("bPlay").onclick=()=>openCreate("normal");$("bFree").onclick=()=>openCreate("free");$("bBack").onclick=()=>show("menu");
$("bOk").onclick=()=>{newGame($("nm").value.trim(),gender,{...look},pendingMode);resetNpc(2);bp=0;$("menu").hidden=$("create").hidden=true;playing=true;hud();pendingMode=="free"?startFree():startIntro()};
// modo livre: começa na recepção com tudo liberado; o fantasma aparece em cada sala (ver ghostFree)
function startFree(){S.px=1250;S.py=560;loadMap("museu");NPC={...RECEP};S.npcAt="recep";ghost={x:S.px,y:S.py,vis:true,a:0};save();hud();toast("★ Modo livre: todo o museu está aberto.",3200);
 play([npcS("Mais um visitante... {n}, né? Olha, está tudo aberto. Entra, olha os quadros, faz o que quiser."),npcS("Só não me peça nada. Eu nem devia estar aqui, esse trabalho é um tédio. Me deixa em paz.")])}
function resume(sv){if(!sv)return;S=sv;bp=0;$("menu").hidden=$("create").hidden=true;
 if(S.stage=="ghost1"){S.stage="sacred";S.s5=true}
 if(!S.art){S.art=assignArt();save()}else if(topUpArt())save();applyArt();
 loadMap(S.map);if(S.map=="brasil"&&(!grid[Math.floor(S.py/T)]||grid[Math.floor(S.py/T)][Math.floor(S.px/T)]!==0)){S.px=272;S.py=284} // save feito na sala extra antiga (maior)
 resetNpc(2);NPC=(S.nx!=null&&!isFree())?{x:S.nx,y:S.ny}:S.npcAt=="s4"?{x:1104,y:300}:S.npcAt=="s5"?{x:1104,y:150}:S.npcAt=="hall"?{...HALL}:{...RECEP};
 ghost=isFree()?{x:S.px,y:S.py,vis:true,a:0}:S.stage=="quest"?questGhost():null;
 playing=true;hud();if(S.stage=="intro")startIntro()}
function refreshMenu(){$("bCont").hidden=!loadSave("normal")}
$("bCont").onclick=()=>resume(loadSave("normal"));
$("pResume").onclick=closePause;$("pMenu").onclick=toMenu;

/* ===== TELA CHEIA / ESCALA ===== */
// O jogo tem tamanho lógico fixo (960x544) e é ampliado por inteiro (canvas + textos + painéis + livro) para preencher a janela.
const wrapEl=$("wrap");
function fitWrap(){wrapEl.style.setProperty("--ws",Math.min(innerWidth/960,innerHeight/544))}
addEventListener("resize",fitWrap);fitWrap();
const isFs=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
async function goFs(){const el=document.documentElement,f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f||isFs())return;
 try{await f.call(el);if(navigator.keyboard&&navigator.keyboard.lock)navigator.keyboard.lock(["Escape"]).catch(()=>{})}catch(e){}}
function toggleFs(){if(isFs()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}else goFs()}
document.addEventListener("fullscreenchange",()=>{fitWrap();$("bFs").textContent=isFs()?"⛶ Sair da tela cheia (F)":"⛶ Tela cheia (F)"});
$("bFs").onclick=e=>{toggleFs();e.currentTarget.blur()};
// entra em tela cheia no primeiro clique em qualquer botão do menu (JOGAR, MODO LIVRE, CONTINUAR...)
for(const id of["bPlay","bFree","bCont"])$(id).addEventListener("click",goFs);
addEventListener("keydown",e=>{if(e.target.tagName!="INPUT"&&e.key.toLowerCase()=="f"&&!e.repeat&&!e.ctrlKey&&!e.metaKey){toggleFs()}});
// fundo do menu e da criação de personagem: foto do Palácio Cruz e Sousa
for(const id of["menu","create"])Object.assign($(id).style,{backgroundImage:"linear-gradient(rgba(10,6,4,.58),rgba(10,6,4,.72)),url("+IMG.menuBg+")",backgroundSize:"cover",backgroundPosition:"center"});
refreshMenu();
requestAnimationFrame(loop);
