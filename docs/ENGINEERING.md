# Engenharia do portfólio

## Stack existente

- Next.js 16 (Active LTS) com Pages Router, React 19 e TypeScript estrito.
- O build e o servidor local usam Webpack: o Turbopack falhou ao iniciar o processo de PostCSS neste ambiente.
- Tailwind como padrão de estilização para páginas e componentes React. Desktop, mesas, janelas e 404 usam os tokens do tema e utilitários Tailwind.
- npm e `package-lock.json`; sem dependência nova para a primeira entrega.
- Conteúdo local, sem API; persistência restrita à preferência de idioma e conquista local.

## Organização

`src/pages/index.tsx` compõe a página e conecta as ações dos aplicativos. Em `src/portfolio/`, `constants.ts` reúne IDs e valores estáveis da interface; `content.ts` guarda os textos e listas apresentados; `terminal.ts` interpreta comandos sem depender de React; `useWindowManager.ts` controla o estado das janelas; e `DesktopWindow.tsx` desenha a moldura e implementa o arrasto. `styles/` reúne as composições Tailwind por responsabilidade; o tema centraliza tokens, e `src/styles/globals.css` contém somente a base compartilhada. O fluxo está explicado em [Janelas e arrasto](WINDOWS.md).

As mesas `HOME` e `PROJECTS` ficam em `src/portfolio/constants.ts`. A página mantém a mesa ativa e desloca o painel horizontal. `useWindowManager` guarda a mesa de cada janela; abrir um aplicativo a atribui à mesa atual, e a página renderiza somente as janelas dessa mesa. A seção de projetos segue no HTML inicial para indexação, mesmo quando a mesa está inativa.

## Idiomas

O roteamento i18n nativo do Pages Router entrega português (`pt-BR`, `/`) e inglês (`en`, `/en`), inclusive HTML estático localizado e 404. `locales.ts` reúne os IDs e a preferência; `messages.ts` contém catálogos com o mesmo conjunto de chaves, verificado pelo TypeScript; `content.en.ts` traduz os textos dos projetos e da experiência. `useLanguage` lê o locale do router, e `LanguageSwitcher` apresenta o menu de idioma na barra do sistema e na 404.

A troca usa navegação cliente com o mesmo componente de página, sem chave por URL e sem reiniciar `useWindowManager`, o projeto selecionado ou o histórico do terminal. Novas respostas do terminal usam o idioma ativo; linhas anteriores preservam seu texto. O idioma explícito na URL prevalece; ao entrar pela raiz, o Next negocia primeiro o cookie `NEXT_LOCALE`, depois o idioma do navegador, com português como padrão. O cookie dura até um ano, é restrito ao mesmo site e não contém dados de janelas. Se o armazenamento for bloqueado, a troca continua disponível. O Next define `lang` no HTML inicial e o atualiza nas transições cliente; não é necessário sincronizá-lo com um efeito em `_app`. Metadados e sitemap acompanham as duas rotas.

## Estilização

Os tokens ficam em `theme/tokens/` e as cores em `theme/palettes/`; `theme/index.mjs` compõe o tema consumido por `tailwind.config.js`. Usar nomes semânticos para cores e layout e a escala compartilhada de espaçamento, evitando valores arbitrários no JSX. As composições de utilitários ficam em `src/portfolio/styles/`, separadas por responsabilidade. Consulte [Tokens visuais](DESIGN_TOKENS.md) para os papéis das cores, exemplos e critérios de revisão.

- Novos componentes, páginas e alterações de estilo devem usar utilitários Tailwind como primeira opção.
- `globals.css` fica reservado à base compartilhada (diretivas do Tailwind, fontes, reset e variáveis) e a exceções com justificativa técnica forte. Não adicionar estilos específicos de página ou componente por conveniência.
- Antes de uma exceção, demonstrar por que utilitários, variantes, valores arbitrários ou configuração do Tailwind não resolvem o caso de forma sustentável. Registrar a razão, o escopo e a alternativa avaliada nesta documentação e na entrega.
- Evitar `!important` no CSS e o modificador `!` do Tailwind. Resolver conflitos com camadas, variantes mutuamente exclusivas e propriedades personalizadas para medidas dinâmicas.
- A regra global de movimento reduzido em `globals.css` mantém a exceção existente. Ela aplica a preferência do usuário também a pseudo-elementos e conteúdo de bibliotecas, onde variantes locais não cobrem todos os elementos. A duração mínima mantém eventos de fim de animação e transição disponíveis.

- O CSS global existente é legado, não precedente para novas exceções. Migrar em alterações delimitadas, preservando aparência, responsividade, foco e movimento reduzido.
- Na revisão do diff, conferir a estilização explicitamente: classes novas no global precisam de justificativa documentada. Lint, tipos e build não garantem essa regra por si só.

## Convenções para regras e constantes

- Conjuntos fechados, como IDs de aplicativos e comandos, usam objetos `as const`; o tipo correspondente é derivado do objeto.
- Valores estáveis compartilhados ficam no menor `constants.ts` coerente. Textos e listas de apresentação ficam em `content.ts`; regras de fluxo ficam em funções próprias, como `resolveTerminalCommand` em `terminal.ts`.
- Condições que decidem o fluxo recebem nomes que expressam a intenção (`canStartDrag`, `alreadyOpen`, `shouldClear`) antes de serem usadas.
- O módulo declara suas constantes, tipos e funções primeiro e reúne os exports no final. Páginas Next.js mantêm o `export default` no final.
- Não criar arquivos `constants.ts` globais ou separar valores usados uma única vez apenas para cumprir uma forma: a divisão deve ajudar a encontrar a responsabilidade.

## Efeitos e responsabilidades do framework

Antes de adicionar ou alterar um `useEffect`, responder:

1. Qual sistema externo precisa ser sincronizado com React? Identificar concretamente o timer, listener, DOM ou integração envolvida.
2. O resultado pode ser calculado durante o render ou tratado no evento que o causa? Evitar estado espelhado, cadeias de efeitos e efeitos usados somente para transformar dados.
3. A versão instalada do React/Next já realiza essa sincronização? Conferir a documentação local ou a implementação relevante antes de criar uma solução própria. Exemplo deste projeto: o router do Next já atualiza `document.documentElement.lang` ao mudar o locale.
4. As dependências estão completas e há cleanup quando necessário? Verificar criação/remoção de listeners, timers e assinaturas, inclusive a repetição de montagem em Strict Mode.

Na revisão do diff, examinar cada efeito novo ou alterado e relatar na entrega seu propósito e a evidência da necessidade. Caso a solução própria sobreponha um comportamento nativo, removê-la ou documentar a limitação concreta que justifica a exceção. Efeitos legítimos, como o timer do relógio e a sincronização da rolagem do terminal, continuam permitidos.

O ESLint já usa as regras de React Hooks fornecidas pelo Next. Elas ajudam com dependências e padrões incorretos, mas não provam que um efeito é necessário nem detectam toda duplicação de responsabilidade do framework. Essa verificação exige revisão explícita, também lembrada no template de pull request.

## Comportamento e qualidade

`ProjectIdentity.tsx` apresenta nome e logo; `StackTags.tsx` apresenta as tecnologias com ícones decorativos e nomes legíveis. O catálogo tipado `StackIcons` fica em `constants.ts`; logos e stacks são associados aos projetos em `content.ts`. As imagens locais em `public/projects/` vêm de `apps/web/src/assets/brand/disciplinehub-symbol.png` do checkout DisciplineHub e de `website/favicon.svg` do checkout project-spec-starter. O DisciplineHub usa uma versão editada com fundo externo transparente para remover os filetes brancos; o original foi preservado. O segundo usa o símbolo do site como identidade no portfólio. Não substituir por marcas inventadas sem uma decisão de identidade visual.

- Comandos aceitos são uma lista fechada e jamais executam código do usuário.
- Estado das janelas vive na sessão React, sem armazenamento local.
- Controles têm nomes acessíveis, foco visível e suporte a teclado.
- Movimento respeita limites da viewport; em celular, janelas usam layout adaptado sem arrastar.
- Imagens têm texto alternativo e animações respeitam movimento reduzido.

## Gates

### Formatação antes da validação

Após cada alteração, formatar os arquivos alterados com o equivalente ao “Format Document”/format on save do VS Code. Respeitar a configuração do workspace, da linguagem e do formatter, incluindo opções de projeto quando existirem. A configuração atual do editor usa Prettier para TypeScript/TSX e `source.fixAll.eslint` ao salvar: aplicar formatação e correções do ESLint nesses arquivos, revisar o diff e só então executar os gates.

O repositório usa Prettier local e `npm run format`, com os defaults do formatter, além de `npm run lint:fix`. A adoção da formatação é incremental: `scripts/format.mjs` seleciona arquivos alterados desde `HEAD` (incluindo staged e arquivos novos) e respeita `.prettierignore`. `FORMAT_BASE` permite comparar com outra referência; o CI usa a base do PR ou o commit anterior do push. Arquivos legados intactos não são reformados em massa. A configuração `.vscode/settings.json` mantém format on save e correções ESLint. Aplicar novamente o formatter após ajustes posteriores.

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`
- Revisão manual do desktop, terminal, projetos e layout móvel quando preview estiver disponível.

## Revisão das regras

O `project-spec-starter` gera documentos iniciais, mas não aplica suas convenções ao código nem cria um gate automático. Antes de concluir uma mudança, conferir o diff contra as regras aplicáveis deste documento e de `BUSINESS_RULES.md`: tipos derivados de conjuntos fechados, condições nomeadas, localização de constantes e conteúdo, exports no fim, acessibilidade e comportamento das janelas. Registrar exceções reais na entrega. Essa revisão faltou na primeira implementação do desktop e motivou a reorganização posterior.

Incluir nessa revisão a necessidade de cada efeito novo/alterado e a eventual duplicação de recursos do framework. A mesma revisão vale para entregas diretas, mesmo quando não houver PR.

## Visão geral das mesas

`WorkspaceOverview.tsx` apresenta mesas e prévias de janelas a partir do estado existente, sem instanciar `DesktopWindow` ou remontar aplicativos. As miniaturas de mesa usam posições relativas limitadas ao seu quadro; as prévias maiores usam grade responsiva sem sobreposição. Conteúdo é resumido a dados da sessão, incluindo o projeto selecionado e as duas últimas respostas do terminal. Abertura/seleção pertencem aos handlers da página; nenhum efeito novo foi necessário.

O `Dialog` do Headless UI, dependência já existente, oferece modal, isolamento do fundo, contenção/restauração de foco e Escape. Não duplicar esses comportamentos com listeners próprios. A transição usa Tailwind e respeita movimento reduzido. Os botões das mesas preservam a troca direta. O botão de grade abre a visão geral apenas por ação explícita; não usar hover para interromper a navegação rápida com um modal.

## Atalhos das mesas

`useWorkspaceShortcuts.ts` registra um listener de `keydown` no documento, com cleanup ao desmontar ou mudar sua ativação. O efeito sincroniza esse listener externo; o Next/React não implementa atalhos específicos do portfólio. A navegação usa atualização funcional da mesa para evitar closures antigas; não interfere no gerenciador de janelas. Chaves e rótulo ficam em `constants.ts`. Eventos de edição, composição, repetição, menus e diálogos são ignorados antes de chamar `preventDefault`. O listener só existe na home e não altera a 404.

A indicação do atalho usa `WorkspaceShortcutHint.tsx`, com elementos semânticos `kbd`, tokens Tailwind e nome acessível completo. A referência visual são os keycaps do shadcn/ui e a notação de teclas do macOS, sem incorporar biblioteca ou detectar a plataforma no render. O `help`/`ajuda` também apresenta a combinação e seu contexto de uso, a partir das mesmas constantes e mensagens PT/EN.

### Miniaturas visuais dos aplicativos

`WindowPreview.tsx` apresenta versões estáticas dos aplicativos com seus estilos compartilhados, avatar, logo e painel do projeto selecionado e últimas linhas/comando do terminal. Um `svg` com `foreignObject` escala uma área de referência por aplicativo, sem medir a viewport durante o render. Essas dimensões ficam no menor escopo do componente. A visão geral recebe uma função de apresentação e reutiliza as miniaturas na faixa de mesas e na grade, sem montar `DesktopWindow` ou outro terminal interativo.

O conteúdo das miniaturas é `inert`, decorativo para leitores de tela e não contém links, campos ou botões próprios; a seleção é um único botão externo com nome acessível. Não há IDs duplicados, novos efeitos ou listeners. As miniaturas não são capturas pixel a pixel do DOM nem reproduzem scroll interno; preservam a aparência principal e os dados atuais. A apresentação visual foi aprovada pelo usuário e deve ser mantida.

## Gestos de rolagem do desktop

`useDesktopGestures.ts` sincroniza um listener externo de `wheel`, com cleanup; React/Next não implementa o gesto específico do portfólio. O listener não passivo permite cancelar apenas a rolagem modificada reconhecida. Eventos não canceláveis são ignorados. As unidades `deltaMode` são normalizadas (pixels, linhas e páginas); amplitude, pausa, direção e cooldown vivem em ref, sem renderizações para cada evento. O efeito depende dos estados da mesa/visão geral e dos setters; a ref preserva o bloqueio de inércia nas transições. Não usar detecção de plataforma no render nem presumir que o navegador informa quantidade de dedos.

A combinação aparece na dica do botão de grade, no `help` e no rodapé da visão geral, em PT/EN. A implementação pode ser verificada com eventos simulados; sensibilidade, rolagem natural e atalhos reservados pelo sistema exigem teste no trackpad e navegador reais do usuário.

## Movimento da visão geral

A entrada e a saída coordenam escala/opacidade do desktop com `DialogBackdrop`, `DialogPanel` e `TransitionChild` do Headless UI já instalado. O desktop recua para 95%; o painel aproxima de 105% para 100%, e as miniaturas entram com deslocamento curto e atraso de 75 ms. A transição principal dura 300 ms, com saída das miniaturas mais rápida. Usar Tailwind e o ciclo nativo de transição do diálogo para preservar montagem, foco e eventos até a saída terminar, sem timers ou efeitos extras. Movimento reduzido desativa transforms e transições.

O gesto continua disparando após o limiar de rolagem; esta etapa suaviza a mudança de modo, sem implementar progresso contínuo vinculado à posição dos dedos. Trocar diretamente de mesa permanece independente dessa animação. O estado de posição das janelas não é alterado pela escala temporária do desktop.

Com `Alt + Shift`, o eixo horizontal troca de mesa (direita: próxima; esquerda: anterior) e o vertical abre/fecha a visão geral. O eixo precisa superar o outro em 25%; diagonais ambíguas não acionam ações. Mudança de eixo reinicia a amplitude acumulada, e o cooldown é compartilhado para impedir duas ações na mesma sequência por inércia. O gesto horizontal fica inativo na visão geral. `workspaceNavigation.ts` centraliza a ordem e os limites das mesas para teclado e rolagem, sem circular nos extremos e sem alterar estado das janelas. A ref conserva limiar e cooldown quando o listener é atualizado após a troca.

## Busca rápida

`search.ts` reúne tipos de ações, catálogo e filtro puro: deriva aplicativos de `AppIds`, projetos de `getContent`, mesas de `Spaces` e comandos de `TerminalCommandIds`. Metadados de aplicativos e mesas usam `Record` exaustivo; nomes PT/EN, aliases e conteúdo são normalizados sem acentos. O filtro exige todos os termos e prioriza nomes exatos, aliases e intenção de mesa. Google é criado pela apresentação somente quando não há resultado local e não existe consulta vazia. Não adicionar dependências nem chamadas de rede para sugestões.

`QuickSearch.tsx` usa os diálogos e transições do Headless UI já instalado para foco, Escape, isolamento do fundo e fechamento. O conteúdo da busca desmonta ao fechar, reiniciando consulta e seleção sem efeito de estado espelhado. O ciclo `afterLeave` aplica a ação local e preserva a restauração do foco; Google é acionado diretamente no evento explícito para manter a ativação de popup do navegador. `useSearchShortcut.ts` sincroniza somente o listener externo de teclado e faz cleanup. React/Next não implementa a combinação específica da paleta; não duplicar a gestão de foco do diálogo.

A página aplica as ações reutilizando `openApp`, `runCommand`, o gerenciador de janelas e o estado de mesa. Preservar `selectedProject`, histórico e posições ao abrir/fechar a busca. O `help` informa o atalho. Toda entrega deve revisar cobertura do catálogo conforme BR-011, incluindo aliases, traduções, nomes alterados e ação executada.

## Perfis de cores e marca

`theme/palettes` mantém os mesmos papéis semânticos nos perfis verde e roxo. `theme.config.json` seleciona o perfil para o Tailwind; os componentes continuam usando utilitários sem cores literais. `scripts/theme.mjs` aceita somente os IDs de `theme/constants.mjs`, copia uma lista explícita de assets e atualiza a seleção. Não depende de pacotes adicionais nem introduz efeitos React. O favicon inclui a seleção em sua versão de cache.

Após alterar um perfil ou os assets de origem, executar o comando correspondente e formatar os arquivos. Validar `npm run test:theme`, tipos, lint e build. Os testes de troca usam cópias temporárias para preservar o tema local. Os comandos e limites estão em `PURPLE_THEME.md`.

A navegação da faixa de mesas usa handlers de teclado e foco, sem efeito ou listener global adicional. `WorkspaceOverviewContent` mantém uma mesa de prévia local; setas reutilizam `moveWorkspace` e movem o foco real entre botões. Enter usa o clique nativo. O Dialog com `unmount` desmonta esse conteúdo após a saída e inicializa uma nova prévia na próxima abertura, preservando a transição e o gerenciamento de foco do Headless UI instalado. Nenhum estado das janelas ou mesa ativa muda antes da confirmação. A ação existente de visão geral continua acessível pela busca.

## Apresentação de inicialização

`Brand.tsx` reutiliza os SVGs do perfil ativo, com assinatura na barra e símbolo no celular. `BootScreen.tsx` usa `next/dynamic` com `ssr: false` (recurso nativo da versão instalada) somente para a apresentação: conteúdo e metadados do desktop continuam renderizados no servidor. O estado da home impede repetição em navegação cliente de idioma. Não há cookie de boot nem persistência de janelas.

A home inclui uma cobertura estática no HTML inicial para evitar que o desktop apareça antes de o diálogo de abertura montar. A cobertura usa a cor existente do desktop e só aparece com JavaScript habilitado, sem preferência por movimento reduzido e enquanto o painel ainda não está no DOM. A troca é feita por CSS, sem novo efeito ou mudança no tempo da animação.

Movimento fica em keyframes e animações nomeadas do Tailwind. O fim da animação externa, clique ou Escape encerra a apresentação. O único efeito novo sincroniza um timeout de segurança de 3,4 s e a preferência externa `matchMedia`: sem movimento, sai imediatamente; mudança para movimento reduzido também encerra. React/Next não executam esses comportamentos da apresentação; o efeito remove listener e timer no cleanup, inclusive ao pular/desmontar. O callback é estável. Headless UI mantém isolamento e foco do diálogo, sem listeners de teclado ou foco duplicados. Verificar abertura, saída automática, opção de pular, teclado, celular e PT/EN. Referência de acabamento: [Impeccable](https://impeccable.style/), sem instalação ou dependências novas.

O boot é uma apresentação automática, sem nova rota ou comando; seu controle de entrada é interno. A busca continua cobrindo todas as ações navegáveis existentes e não precisa de item para fechar a apresentação.

## Jogo Snake

`snake/engine.ts` concentra regras puras e o estado inicial determinístico; sorteio de comida recebe uma amostra fornecida pelo evento de timer, nunca pelo render ou reducer. `SnakeBoard` desenha SVG estático compartilhado entre jogo e miniaturas; `SnakeGame` contém controles de teclado/toque e handlers de foco. Estado em `useSnake` na home sobrevive à desmontagem por minimização/troca de mesa. Fechar reseta a partida por handler. Mesa por teclado/gesto também usa `navigateSpace` para pausar antes de trocar.

Dois efeitos novos em `useSnake` sincronizam sistemas externos: um intervalo de movimento apenas quando a janela está ativa e a partida em execução; outro registra `visibilitychange` e `window.blur` para pausar ao sair da aba/app. Ambos removem seus recursos no cleanup; dependências refletem a ativação e nenhum estado é espelhado por efeito. React/Next não fornecem o loop nem as regras de pausa do jogo. Eventos do tabuleiro, foco e controles tratam as demais transições, sem listener global de teclas do jogo.

`npm run test:snake` usa o runner nativo do Node (Node 24 ou versão com suporte nativo a TypeScript). Cobre reversão, múltiplos comandos no mesmo tick, colisões, cauda que se move, crescimento, comida livre, vitória e reinício. Validar também terminal, busca, minimização, mesas, overview e layout 320 px. Sem novos estilos globais ou dependências.

A descoberta do Snake é intencional: `isSnakeUnlocked` na home libera os ícones de desktop/dock após a primeira abertura, inclusive pela busca. O catálogo da busca e comandos continuam disponíveis desde o início. A flag vive somente na sessão React, sem efeito ou armazenamento; fechar não a remove e recarregar reinicia.

## Maximização de janelas

`useWindowManager` guarda `maximized` e expõe `setMaximized`. A posição normal não é alterada ao maximizar. `DesktopWindow` aplica dimensões/posição por variantes Tailwind no breakpoint desktop; o transform de arrasto só usa coordenadas normais. O botão verde é nativo, com nome PT/EN, estado pressionado e foco; duplo clique ignora controles e celular. Maximizado bloqueia início do arrasto. Não houve efeitos novos ou alterações na sincronização dos existentes; mudanças de viewport são resolvidas pelo CSS. O catálogo da busca contempla as duas ações por aplicativo.

A maximização preserva o conteúdo e estado da sessão; Snake mantém seu tabuleiro quadrado limitado e pausa ao perder foco. Validar restauração da geometria após arrasto, minimização, mesas, idiomas e viewport móvel, incluindo miniaturas da visão geral. O tamanho maximizado deixa margem e espaço para o dock, usando tokens compartilhados e sem CSS global.

## Redimensionamento pelas bordas

`windowResize.ts` concentra a regra pura de geometria, limites, direções e passo de teclado. `DesktopWindow` captura o ponteiro nas oito alças e mede a janela/área útil somente no evento de início; a função calcula dimensões e deslocamento com a borda oposta preservada. `useWindowManager.resize` aplica a geometria normal e ignora janelas maximizadas. `width`/`height` são dados opcionais da sessão, não tokens fixos. Estilos inline representam esses dados de execução, como já ocorre com o arrasto; as alças usam utilitários Tailwind. Não foram adicionados efeitos, observadores de tamanho ou listeners globais. `pointerup`, `pointercancel` e perda da captura limpam a interação.

A alternativa de teclado usa botões nomeados em PT/EN, foco visível e setas. Alças ficam ocultas no celular e ausentes quando maximizado. Redimensionamento é um controle interno da janela; maximizar/restaurar continua no catálogo da busca. Prévias das mesas mantêm escala limitada, independente do tamanho personalizado, sem montar aplicativos. `npm run test:windows` valida âncoras, mínimos, limites nas oito direções e viewport curta; verificar também arrasto real e restauração após maximização.

Snake usa composição flexível: tabuleiro limitado pela área/altura disponível e controles laterais quando couberem; em janelas estreitas, controles abaixo e rolagem preservam o acesso. Tokens do tema centralizam medidas estruturais. Não há efeito para medir/redimensionar o jogo e nenhuma regra de gameplay é alterada.

Na visão geral, a grade limita cada cartão a `max-w-sm` e cada SVG a `max-h-64`/`max-w-full`, preservando a proporção intrínseca do app. A moldura acompanha o SVG, sem quadro adicional ou faixas vazias. Maximização e dimensões personalizadas não mudam a escala das prévias. A seleção preserva a geometria real no desktop. Sem efeitos ou medições novas.

## Gesto lateral da visão geral

`overviewGesture.ts` resolve limiar, direção, unidades e inércia como regra pura. `useOverviewGestures` sincroniza um listener `wheel` não passivo somente no contêiner montado da visão geral; isso permite cancelar a navegação horizontal padrão do navegador quando o gesto é reconhecido, mantendo rolagem vertical e modificadores intactos. React usa listeners de wheel passivos no root e não implementa a navegação de mesas do portfólio; por isso não usamos um handler React que chama preventDefault sem suporte. O efeito remove o listener no cleanup; dependências incluem ref e callback. A ref do acumulador persiste quando o callback muda após a seleção para manter cooldown/inércia. Nenhum efeito espelha estado.

A seleção reutiliza foco dos botões e `moveWorkspace`, sem alterar a mesa real antes de confirmar. Texto PT/EN explica o gesto. O catálogo já oferece a visão geral; este é um controle interno, sem nova ação de busca. `npm run test:overview-gestures` cobre limiar, direção, cooldown, unidades, diagonais e modificadores. A sensação física deve ser conferida no trackpad do usuário.

## Conquistas e notificações

`achievements.ts` é um store externo pequeno com snapshots imutáveis e estáveis, assinado por `useSyncExternalStore` (API presente na versão React instalada). O snapshot do servidor é sempre vazio; React lê o estado local após hidratar sem misturar dados do navegador no HTML inicial. `discoverSnake` é chamado pelo evento de abertura do app, persiste uma conquista única e retorna se deve mostrar o aviso. O store sincroniza a aba atual pelos subscribers e outras abas pelo evento `storage`, removendo o listener quando não há assinantes. Formato inválido é ignorado; falhas de escrita/leitura usam memória da sessão. Não há efeito para copiar `localStorage` para estado React.

`NotificationCenter` usa Dialog/transition do Headless UI para foco, Escape e clique fora; o painel direito usa Tailwind e tokens. `AchievementToast` tem o único efeito novo: um timeout externo para dispensar o aviso, com callback estável e cleanup ao sair. React/Next não fornecem a duração do aviso; anúncios usam `role=status` e a abertura do jogo mantém foco anterior. Movimento reduzido remove animações. A central bloqueia atalhos de outros modais e pausa Snake, mantendo os mesmos padrões da busca/overview. O catálogo inclui a central e aliases PT/EN.

`npm run test:achievements` verifica idempotência, persistência/leitura, snapshot SSR, formato inválido, subscribers/cleanup e fallback para armazenamento bloqueado. Verificar em navegador a conquista, indicação de não lida, recarga, idioma, busca, Escape e viewport de 320 px. Sem dependências novas ou CSS global.

## Refatoração do sistema visual

O tema separa primitivos, papéis semânticos, layout, tipografia, superfícies e movimento. Raios reutilizados fora do contexto original foram renomeados (`surface`, `window`, `control`, `pill`, `avatar`, `action`), sem alterar valores. Camadas têm nomes; `WindowMetrics` é compartilhado por CSS e geometria de ponteiro. A troca de perfis continua sincronizando interface e assets.

`DesktopStyles` foi dividido em módulos específicos. Moldura, título, controles, geometria por app, ícones, dock e terminal recebem classes diretamente, reduzindo dependência de descendentes e classes de marcador. `DockButton` concentra o tratamento de todos os botões do dock e os tooltips compartilham uma composição com o launcher. As variantes de projeto usam IDs estáveis em um mapa exaustivo. Keycaps, foco e superfícies de notificação também têm composições compartilhadas. Layouts únicos continuam em Tailwind no próprio componente.

A referência da refatoração é o commit `3e33b71`. A comparação de valores resolvidos dos perfis roxo/verde preserva os valores originais após as renomeações documentadas. A revisão visual usa medidas e estilos computados antes/depois, além das interações existentes. Não foram introduzidos ou alterados efeitos; os fluxos de listeners, timers, armazenamento e framework permanecem os mesmos. O catálogo da busca não muda porque esta entrega não adiciona ações ao visitante. Convenções e exemplos de manutenção estão em `DESIGN_TOKENS.md`.

Resultado da validação desta refatoração: 27 testes existentes, tipos, lint e build aprovados. Na amostra de referência de home, busca, notificações e viewport de 320 px, retângulos, cores, bordas, raios, espaçamentos, fontes, sombras e transforms computados coincidiram. Perfis verde/roxo foram conferidos também pela troca real de interface, logo e favicon, deixando o roxo ativo. Restauração, maximização, redimensionamento e abas de projetos foram exercitados no navegador. Essa comparação cobre os cenários verificados, não uma captura exata de todos os estados possíveis.

## Gates compartilhados com project-spec-starter

Adotamos o mecanismo do checkout local de `project-spec-starter`: Prettier, `recommendedTypeChecked` do typescript-eslint com `projectService`, scripts explícitos e CI. Mantemos as regras Next/Core Web Vitals/React Hooks, ESLint 9 e os testes existentes do Node; não copiamos Vitest, ESLint 10 nem configurações de publicação de um CLI. `react-hooks/exhaustive-deps` é erro e warnings bloqueiam o lint.

- `npm run format` e `npm run lint:fix`: formatação dos arquivos tocados e correções lint.
- `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`: gates separados; `npm run check` os agrega.
- `.github/workflows/ci.yml`: executa os gates em PRs e pushes para main, com Node 24, npm ci e permissões somente de leitura. Criar o workflow não configura branch protection; o status só aparecerá após publicação. Nenhum deploy é executado por ele.
- Formatação incremental é a adaptação ao legado deste portfólio. Para revisar uma branch já commitada: `FORMAT_BASE=origin/main npm run format:check`.

## Auditoria dos efeitos — 29/11/2026

A revisão cobre os efeitos do código atual, incluindo componentes legados. A refatoração visual anterior não introduziu efeitos. Foram conferidos dependências, setup/cleanup e responsabilidade do framework em React 19.2.4/Next 16.4.6, além da documentação React sobre efeitos e stores externos. O lint verifica regras de Hooks, mas não comprova a necessidade de sincronização nem substitui teste de interação.

| Local                                     | Sistema externo / decisão                                                                                                                                                                        | Cleanup e dependências                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Home: relógio                             | Hora do sistema e intervalo de 60 s; locale formata a leitura. Não é estado derivável apenas de props.                                                                                           | Cancela intervalo; recria ao trocar locale.                                                               |
| Home: terminal                            | Scroll do DOM após novas linhas; o router não gerencia a rolagem interna do terminal.                                                                                                            | Sem assinatura; depende de lines.                                                                         |
| useWindowManager                          | matchMedia e requestAnimationFrame inicial para a política mobile; mantém SSR determinístico e aplica a decisão uma vez, sem acompanhar resize. CSS continua responsável pelo layout responsivo. | Cancela frame na desmontagem; efeito de montagem.                                                         |
| useSearchShortcut / useWorkspaceShortcuts | Listeners document.keydown dos atalhos próprios.                                                                                                                                                 | Remove listeners; estados de bloqueio e callbacks constam nas dependências.                               |
| useDesktopGestures / useOverviewGestures  | Wheel não passivo para cancelar apenas os gestos reconhecidos; React/Next não implementam a navegação de mesas.                                                                                  | Remove listener; ref mantém acumulador entre assinaturas.                                                 |
| LanguageSwitcher                          | Pointerdown externo para fechar details; details não fornece light-dismiss como o Dialog.                                                                                                        | Remove listener; ref lê o elemento atual.                                                                 |
| BootScreen                                | matchMedia de movimento reduzido e timer de fallback; animationend e botão continuam em handlers.                                                                                                | Remove listener e timeout; onComplete estável.                                                            |
| AchievementToast                          | Timer externo de 6,5 s para dispensar aviso.                                                                                                                                                     | Cancela timeout; onDismiss estável.                                                                       |
| useSnake                                  | Intervalo do jogo, visibilitychange e blur da janela. Pausa por ações do app continua em handlers.                                                                                               | Cancela intervalo quando inativo; remove os dois listeners ao desmontar.                                  |
| SwitchThemeToggle (legado)                | Leitura inicial de preferência externa e sincronização da classe dark no DOM.                                                                                                                    | Leitura depende do setter estável; efeito de DOM depende do tema e restaura a classe anterior no cleanup. |

Corrigido no seletor legado: acesso a matchMedia saiu do render; a classe dark passou a ser alterada em efeito, após o commit do React, com restauração no cleanup. Leitura/escrita de localStorage agora toleram armazenamento bloqueado e valores inválidos. A escrita continua no handler do clique. Esse seletor pertence ao Navbar legado, fora das páginas atuais; não interfere na paleta roxa/verde escolhida em build nem adiciona uma ação navegável ao desktop. Nenhum CSS global foi adicionado.

Não duplicamos recursos nativos: Dialog do Headless UI mantém foco/Escape/isolamento, Next atualiza document.documentElement.lang no router instalado e conquistas já usam useSyncExternalStore. Referências: https://react.dev/learn/you-might-not-need-an-effect e https://react.dev/reference/react/useSyncExternalStore. A inicialização responsiva das janelas segue sendo uma política de montagem; mudar isso para assinatura contínua alteraria o comportamento e poderia fechar janelas ao redimensionar.

Limites: auditoria estática e gates automatizados não exercitam todos os ciclos de Strict Mode, foco ou gestos físicos. A revisão visual documentada na refatoração é anterior a esta auditoria; não representa uma nova execução de navegador.
