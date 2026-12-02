# Tokens e estilos do Hélio OS

## Onde alterar cada decisão

| Responsabilidade                               | Local                                       |
| ---------------------------------------------- | ------------------------------------------- |
| Seleção de paleta                              | `theme.config.json`                         |
| Cores semânticas de cada perfil                | `theme/palettes/green.json` e `purple.json` |
| Escalas básicas, raios e camadas               | `theme/tokens/primitives.mjs`               |
| Layout, dimensões, posições e breakpoints      | `theme/tokens/layout.mjs`                   |
| Medidas usadas por CSS e geometria das janelas | `theme/tokens/windowMetrics.mjs`            |
| Fontes, tamanhos, entrelinhas e tracking       | `theme/tokens/typography.mjs`               |
| Animações e transições                         | `theme/tokens/motion.mjs`                   |
| Papéis de raios, sombras, gradientes e blur    | `theme/tokens/surfaces.mjs`                 |
| Composição final do tema                       | `theme/index.mjs`                           |
| Utilitários adicionais do Tailwind             | `theme/utilities.mjs`                       |
| Composições de classes por responsabilidade    | `src/portfolio/styles/`                     |

`tailwind.config.js` é o adaptador do Tailwind: seleciona o tema, declara os arquivos de conteúdo e registra os utilitários. As decisões visuais ficam nos módulos acima. Manter arquivos `.mjs` na configuração permite reutilização pelo Tailwind e scripts Node sem dependência nova.

## Primitivos, papéis e componentes

- **Primitivo:** valor físico da escala, como 8 px ou um raio de 6 px. `Spacing` preserva a escala atual; `RadiusScale` fornece valores para papéis diferentes.
- **Papel semântico:** decisão visual reutilizável, como superfície, controle, foco ou elevação. `surface` e `control` descrevem o uso, sem citar uma página que não é dona de todos os consumidores.
- **Decisão do componente:** dimensão ou composição que pertence a uma responsabilidade específica, como `terminal`, `dock` ou `snake-board`. Esse escopo explícito é útil; não generalizar por obrigação.

Antes de criar um token, procurar um papel ou passo existente. Se duas ocorrências representam a mesma decisão e devem evoluir juntas, compartilhar o token ou composição. Valores iguais com responsabilidades diferentes podem continuar separados e apontar para o mesmo primitivo. Não criar um token para cada classe utilitária; `gap-2`, `p-4` e outros passos Tailwind continuam sendo a primeira opção.

## Nomes e migração

| Nome anterior                       | Nome atual                                       | Valor preservado |
| ----------------------------------- | ------------------------------------------------ | ---------------- |
| `rounded-project-card`              | `rounded-surface`                                | 9 px             |
| `rounded-app-window`                | `rounded-window`                                 | 13 px            |
| `rounded-hero-action`               | `rounded-action`                                 | 8 px             |
| `rounded-tag-list`                  | `rounded-pill`                                   | 20 px            |
| `rounded-about-heading`             | `rounded-avatar`                                 | 26 px            |
| `rounded-tooltip` em botões/keycaps | `rounded-control`                                | 6 px             |
| `shadow-elevation-app-window`       | `shadow-elevation-window`                        | sombra original  |
| `shadow-elevation-desktop-icons`    | `shadow-elevation-tooltip`                       | sombra original  |
| `z-1`, `z-10`, `z-100`, `z-101`     | `z-content`, `z-raised`, `z-chrome`, `z-overlay` | 1, 10, 100, 101  |

O raio `tooltip` continua próprio dos tooltips. Compartilhar o primitivo de 6 px com controles não obriga os dois papéis a mudar juntos. `rounded-t-surface` mantém o indicador de foco da busca alinhado à borda do painel.

## Cores e perfis

Os perfis têm o mesmo conjunto de chaves semânticas. Componentes usam classes como `bg-window`, `text-body-muted` e `border-terminal-border`; não contêm cores literais. Gradientes e sombras são derivados das cores do perfil por `createSurfaceTokens`.

Para trocar a interface, logo e favicon em conjunto:

- `npm run theme:green`
- `npm run theme:purple`

Atualizar assets em `theme/assets/<perfil>` antes de executar o comando. A seleção é do projeto em tempo de build, sem preferência de tema por visitante. Ver `PURPLE_THEME.md`.

## Medidas e geometria

A escala numérica permanece em passos de 4 px, com os intermediários existentes preservados para não alterar o visual. Não adicionar medidas arbitrárias nos componentes. Expressões estáticas `calc`, `min` e `clamp` ficam no tema.

`WindowMetrics` fornece margem, altura das barras e reserva do dock usadas tanto no tema quanto em `DesktopWindow`. `Width`/`Height` em `layout.mjs` alimentam também os mínimos quando a decisão é a mesma, evitando fórmulas duplicadas. Valores legados de altura normal, limite e maximização são diferentes por projeto; não arredondá-los durante uma refatoração.

Posição, camada e dimensões de uma janela redimensionada são dados da sessão, mantidos em `style`. Não são novos tokens de design. O código continua medindo a área útil no evento de ponteiro; não usar efeitos para espelhar tamanho da viewport.

## Composições por responsabilidade

- `desktop.ts`, `hero.ts`, `systemBar.ts`: estrutura da mesa, introdução e barra superior.
- `window.ts`: moldura, geometria tipada por aplicativo e controles de janela.
- `terminal.ts`: saída, prompt, versão, formulário e campo de comando.
- `dock.ts` e `launcher.ts`: ícones, estados e layout de navegação.
- `projects.ts` e `content.ts`: apresentação dos projetos e conteúdo das janelas.
- `tooltip.ts`, `controls.ts`, `notifications.ts`: repetições reais compartilhadas entre componentes.

Aplicar a classe ao elemento responsável. `WindowGeometryStyles` e `LauncherIconStyles` usam `Record<AppId, string>` exaustivo; um app novo exige definir sua apresentação. `ProjectSurfaceStyles` usa IDs estáveis dos projetos, sem depender do índice na lista ou do nome traduzido.

Seletores de descendentes ainda podem agrupar a tipografia interna de conteúdo editorial. Não usar esse padrão para selecionar aplicativos por nome de classe ou depender da ordem dos elementos. Relações de hover/foco usam grupos explícitos; estado do dock usa `data-state`. Marcadores como `.app-window`, `.window-bar`, `.menubar` e `.dock` continuam disponíveis para medição/interação e não concentram as variantes visuais.

## Revisão e validação

- Tailwind permanece padrão. O global contém apenas a base; exceções exigem justificativa em `ENGINEERING.md`.
- Preservar seletores, ações, catálogo de busca, nomes acessíveis, foco e movimento reduzido ao reorganizar estilos.
- Aplicar formatter e correções ESLint antes dos gates.
- Executar tipos, lint, testes relevantes e build; comparar desktop/celular, perfis verde/roxo, busca, notificações, overview e janelas.
- Comparar valores resolvidos e estilos computados com a referência anterior. Renomear um token não autoriza alterar seu valor.

## IntelliSense nas composições

Constantes de classes Tailwind usam os sufixos `Style`, `Styles` ou `Classes`. O workspace recomenda Tailwind CSS IntelliSense e habilita sugestões dentro de strings. `tailwindCSS.experimental.classRegex` reconhece strings em constantes, objetos e arrays com `.join(" ")`, inclusive variantes e valores arbitrários; `ContentWindowGeometry` é uma exceção nominal legada já coberta. Preservar as demais configurações do editor ao ajustar esse suporte.

A regra cobre declarações `const` terminadas por ponto e vírgula, com literais de aspas duplas, simples ou crases estáticas. Não construir nomes de classes por interpolação: Tailwind precisa de classes completas. Os objetos de composição devem conter classes, não textos de conteúdo. Formas novas ou estruturas complexas exigem verificar os seletores da extensão, evitando habilitar sugestões para toda string do projeto.

Ao adotar ou alterar a convenção, verificar completions e hover num literal simples e num array, incluindo tokens locais como `bg-tooltip` e `before:bottom-tooltip`. A extensão instalada 0.16.0 declara suporte à opção experimental; extração por regex é verificável automaticamente, mas a experiência visual depende da extensão ativa no VS Code. Se necessário, executar `Developer: Reload Window` e consultar `Tailwind CSS: Show Output`. Sem alteração no CSS gerado ou dependências de runtime.
