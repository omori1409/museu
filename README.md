# Palácio Cruz e Sousa — Investigação

Jogo em HTML/CSS/JavaScript puro (sem dependências, sem servidor). **Abra o `index.html` no navegador.**

## Estrutura
```
index.html        estrutura e elementos da interface (menus, painéis, livro, pausa)
style.css         estilos, layout, animações e responsividade
script.js         lógica: mapas, progressão, fantasma, obras, livro, controles, salvamento
assets/art.js     imagens das obras reais (original + versão adulterada) como data URIs
assets/imgs.js    urna (sprite + foto) e fundo do menu
assets/assets.js  recursos embutidos (sprites, texturas, frames do livro, imagens do busto) como data URIs
```
Os recursos ficam em `assets/assets.js` (e não em PNG/GIF soltos) de propósito: o jogo recolore os personagens lendo pixels do canvas, e o navegador bloqueia isso com imagens `file://`. Assim o jogo roda com duplo clique.

## Modos de jogo
- **JOGAR (modo normal):** progressão original (obras → fantasma → Sala Cruz e Sousa → peças → sala extra).
- **★ MODO LIVRE:** só exploração. Todas as salas liberadas, livro completo, **obras em posições fixas** (iguais para todo jogador — ver `FREE_ART` no `script.js`) e **nenhuma obra tem tarefa** (sem limpeza, erros ou perguntas; a história aparece direto). O recepcionista é grosseiro e bocejante. O fantasma continua aparecendo.
- Cada modo tem **save próprio** (`museu_cruz_sousa_v4` e `museu_cruz_sousa_livre_v1`): um nunca altera o outro. Saves antigos continuam válidos.

## Controles
WASD/setas mover · **Shift** correr (1,5x) · **E** interagir · **Q** livro · ←/→ virar página · **H** ocultar HUD · **Esc** fechar painel / pausa (voltar ao menu).

## Principais mudanças
- Código separado em HTML, CSS e JS; remoção de código morto.
- **Rever obras:** obras concluídas continuam interativas (`[E] Rever`). O painel mostra o selo "Tarefa pendente" ou "Visualização · tarefa concluída ✔"; nas obras de "erros" há botão para comparar com a versão original.
- **Fantasma:** posições calculadas para ficarem longe de obras, portas, escadaria, papéis e recepcionista; obras/papéis têm prioridade sobre ele no [E]; no modo livre ele aparece em cada sala e passeia só por pontos seguros.
- **Sala Cruz e Sousa (modo normal):** 3 papéis rasgados no chão (um por obra da sala). O livro já tem, depois da última página convencional, a página manuscrita "Sala Cruz e Sousa" + 3 páginas rasgadas; cada papel recolhido (uma vez só, salvo no progresso) restaura a página da obra correspondente.
- **Sala Extra (Sala de Arte Brasileira):** reduzida de 22×12 para 12×8 tiles (7 obras distribuídas pelas paredes, porta na parede sul) e com o mesmo piso/paredes das Salas 1, 2, 4 e Cruz e Sousa. Saves feitos dentro da sala antiga são reposicionados na entrada.
- Polimento: botão Voltar na criação de personagem, pausa com retorno ao menu, tutorial confirmável com E/Esc, prompts contextuais, animações dos painéis, janela que respeita altura e largura.

## Obras reais
- **Duelo Cósmico** (Meyer Filho, 1973), **Garibaldi e Anita** (Dakir Parreiras, 1921), **Gaúcho** (Martinho de Haro, 1936) e **Extermínio da Família de Dias Velho** (Dakir Parreiras, 1927).
- A cada **jogo novo** elas são sorteadas em 4 das 9 obras do acervo principal (Salas 1, 2 e 4), em posições aleatórias. A Sala Extra e a Sala Cruz e Sousa não entram no sorteio. As outras 5 continuam provisórias.
- A obra assume a tarefa da vaga sorteada: **limpeza** (sujeira sobre a imagem), **erros** (a versão da parede tem uma região com cor alterada; o livro mostra a original) ou **pergunta** (pergunta sobre o texto da obra).
- Todas aparecem no livro com foto, artista, ano, técnica, dimensões e história. As imagens mantêm a proporção original.
- Saves antigos ganham o sorteio na primeira vez que são continuados.

## v5 — novidades
- **Tela cheia:** o jogo (canvas, textos, painéis e livro) é ampliado para preencher a janela; entra em tela cheia ao clicar em JOGAR / MODO LIVRE / CONTINUAR. Tecla **F** ou botão no canto inferior direito alternam. (Em navegadores Chromium, segurar Esc sai da tela cheia; um toque em Esc continua sendo pausa/fechar.)
- **Livro:** a imagem da obra agora ocupa metade da altura da página.
- **Novas obras do museu (sorteadas junto com as 4 anteriores, agora 7 em 9 vagas):** Meditação de São Jerônimo (Sebastião Vieira Fernandes), Igreja do Ribeirão da Ilha (Semy Braga) e Vera Sabino. Cada uma tem versão adulterada, pergunta e texto. Saves antigos recebem as novas obras nas vagas ainda provisórias.
- **Sala Cruz e Sousa:** o retrato agora é "João da Cruz e Sousa" (Tibielli, 1990), fixo (não sorteado), com tarefa de erros (cravata alterada).

## Observações
- Textos de obras/diálogos provisórios foram mantidos como estavam.
- A inscrição manuscrita usa fontes cursivas do sistema (aparência varia entre Windows/macOS/Linux).

## Sons
Ficam em `assets/sounds.js`. Para mudar o volume, edite `VOL` no `script.js` (0 a 1).

## v9 — novidades
- **Correr:** segure **Shift** (1,5x a velocidade normal, com animação de passos mais rápida).
- **Recepcionista não teleporta mais:** todo deslocamento dele é uma caminhada pelas portas (`pathTo`/`CH` no `script.js`). Ele fica na Sala 4 enquanto as 2 obras dela não terminam e, depois, volta andando à recepção. Quando todas as obras acabam, ele anda até o hall para o agradecimento.
- **Sala 4 trancada:** se o jogador tentar sair antes de resolver as 2 obras, o recepcionista grita ("Volte aqui, tu não completou seu trabalho!") e a saída fica bloqueada.
- **Perseguição:** depois que ele manda o jogador embora, toda vez que o vê de novo ele o acusa ("Você ainda tá aqui? Isso é invasão de propriedade!") e corre atrás (velocidade 132: andando ele alcança, correndo com Shift o jogador escapa). Se o jogador some da vista por ~6 s ou se afasta muito, ele desiste e volta ao posto. Se ele pega o jogador, o coloca para fora (entrada do museu). Ajustes: `CHASE_SP`, `CHASE_ST`, `expel()`.
- **Modo livre:** obras fixas, sem desafios, recepcionista rabugento (`FREE_L`). Saves antigos do modo livre são convertidos automaticamente.

## v10
- **Urna de Cruz e Sousa:** sprite em pixel art no mundo; ao interagir, o painel (e a página do livro) mostra a foto real da urna.
- **Menu:** fundo com a foto do Palácio Cruz e Sousa (também na criação de personagem).
- Removido o botão "Continuar modo livre" (o modo livre sempre começa do zero).

## v11
- **Acervo principal:** nova obra real **Vista de Desterro** (Joseph Brüggemann, 1866) — entra no sorteio junto com as outras 7 (agora as 9 vagas têm obra real) e na vaga `w6` do modo livre. Segunda versão de **Garibaldi e Anita** (`garibaldi2`, imagem a cavalo) na vaga `w7` do modo livre.
- **Sala Extra (Sala de Arte Brasileira):** as 7 obras reais, em posições fixas (ordem em `BR_ORDER`, dados em `BRART` no `script.js`): Abaporu e Operários (Tarsila do Amaral), O Lavrador de Café, Retirantes e Mestiço (Portinari), Batalha do Avaí (Pedro Américo) e Primeira Missa no Brasil (cópia de Sebastião Vieira Fernandes). Cada uma tem texto, pergunta e versão adulterada, e entra na distribuição de tarefas (limpeza / erros / pergunta).
- **Sala Cruz e Sousa:** a história agora é dividida por obra: o **retrato** conta a vida e a obra do poeta, o **busto** descreve a aparência e a **urna** conta a morte e o traslado dos restos mortais para Florianópolis (2007).
- **Respostas das perguntas em ordem aleatória** a cada vez que o painel abre.
- **Fantasma** (amigável, culto e curioso): aparece em fade in e some em fade out quando o recepcionista chega.
- **Sala Cruz e Sousa:** retrato, busto e urna só têm identificação ("Figura de…", "Busto de…", "Urna de… — restos mortais"). A escritura na parede mostra só "Cruz e Sousa 1861 – 1898" até os 5 pedaços serem entregues; depois abre em tela cheia com a história completa (`STORY` no `script.js`).
- **Final:** concluindo tudo (inclusive a sala extra) e saindo pela porta de saída, a tela escurece (fade out) e aparece "Obrigado por jogar!" com uma mensagem sobre arte.
- **Limpeza** mais rápida (`FORCA` 3,5 → 2,2). **Pergunta errada** bloqueia aquela pergunta por 1 minuto (`LOCK_MS`, salvo no progresso; explicado no tutorial).
- **Livro novo (Obras nacionais):** ao receber o livro da sala extra, a capa passa a ser amarela com título preto "OBRAS NACIONAIS" (`assets/book2.js`, frames 0–6 da abertura). No modo livre o livro mantém a capa original.
