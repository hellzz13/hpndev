# Instruções para agentes — portfólio

Leia `PROJECT.md`, `docs/ENGINEERING.md` e `docs/BUSINESS_RULES.md` antes de alterar o site. Preserve as decisões e mudanças locais existentes. Não invente capacidades dos projetos apresentados; confira seus repositórios ou peça o conteúdo necessário. Siga as convenções de constantes, condições nomeadas e exports no fim descritas em `docs/ENGINEERING.md`. Antes de concluir, confronte o diff com as regras aplicáveis desses documentos. Use npm e não adicione dependências sem necessidade. Valide lint, tipos e build antes de concluir mudanças de código. Não publique sem autorização específica.

Tokens e composições: antes de criar valores ou abstrações, consulte `docs/DESIGN_TOKENS.md`. Reutilize papéis existentes; compartilhe repetições que representam a mesma decisão e mantenha variantes visuais no menor módulo coerente. Mudanças de organização devem preservar os valores e o visual.

IntelliSense: ao adotar constantes de classes Tailwind, preservar autocomplete e hover nas strings e arrays com `.join(" ")`. Usar os sufixos `Style`, `Styles` ou `Classes` reconhecidos pelo workspace e seguir `docs/DESIGN_TOKENS.md`; verificar a configuração ao criar outra forma de composição.

Estilização: use Tailwind como padrão em páginas e componentes. CSS global específico exige uma exceção técnica forte, documentada conforme `docs/ENGINEERING.md`. Confira essa regra na revisão do diff.

Busca rápida: ao adicionar ou alterar um aplicativo, projeto, mesa, comando ou ação acessível ao visitante, atualizar também o catálogo pesquisável e seus termos PT/EN. Conferir que o resultado executa a mesma ação dos controles existentes. Novos recursos não podem ficar ausentes da busca; registrar uma exceção apenas quando o item não for uma ação ou conteúdo navegável.

Formatação: após cada alteração, execute o equivalente a “Format Document”/format on save do VS Code nos arquivos alterados, antes dos gates e da entrega. Respeite o formatter e suas opções configuradas para a linguagem; TypeScript/TSX usa Prettier e correções do ESLint, conforme `docs/ENGINEERING.md`. Não substitua formatação por uma execução de lint sem correção.

Efeitos e responsabilidades do framework: antes de adicionar ou alterar `useEffect`, identifique o sistema externo sincronizado, avalie renderização derivada e handlers de eventos e confirme na documentação ou implementação da versão instalada se React/Next já cuidam do comportamento. Revise dependências e cleanup. Na entrega, justifique os efeitos introduzidos ou alterados e registre como foram verificados, conforme `docs/ENGINEERING.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
