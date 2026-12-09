# Grimório 2027 (React + TypeScript + Vite + Tailwind)

## Como executar
Requisitos: Node.js 18 ou superior.

    npm install
    npm run dev      # abre em http://localhost:5173
    npm run build    # gera a pasta dist/

## Estrutura
- `src/store.tsx`: estado único com salvamento automático no localStorage e notificações.
- `src/lib/points.ts`: Código da Serpente (pontos e níveis calculados a partir dos dados).
- `src/components/Collection.tsx`: CRUD genérico; cada módulo só declara seus campos.
- `src/pages/`: um arquivo por módulo.
- `src/lib/supabase.ts` e `src/components/Auth.tsx`: nuvem opcional.

## Supabase (opcional: login e sincronização)
1. Crie um projeto em supabase.com e rode `supabase/schema.sql` no SQL Editor.
2. Para a versão paga, rode também `supabase/access_codes.sql` (tabela de códigos de acesso) e insira os códigos gerados.
3. Copie `.env.example` para `.env` e preencha URL e chave anon (Settings > API).
4. Reinicie `npm run dev`. Sem o `.env`, o app funciona só com localStorage.

Regra de sincronização: ao entrar, se já houver dados na nuvem eles substituem os locais; se não houver, os locais sobem. Depois, cada alteração é enviada automaticamente (o último a gravar vence). Exporte um backup antes do primeiro login.

## Versão paga
Quem não tem conta vê a capa do Grimório 2027 com login e a opção de ver uma demonstração (só Painel e Semana e dia). O acesso completo é liberado ao resgatar um código de acesso comprado; os códigos ficam na tabela `access_codes` do Supabase.

## Módulos
Painel, Anual, Mês, Semana e dia, Finanças (Recharts), Estudos, Projetos (Kanban), Grimório pessoal e Hábitos, com busca global e exportação em JSON.

## Publicar no GitHub Pages
1. Crie um repositório **público** no GitHub e envie o projeto (branch `main`).
2. Em Settings > Pages, escolha Source: **GitHub Actions**.
3. (Opcional) Em Settings > Secrets and variables > Actions, crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
4. A cada push o workflow `.github/workflows/deploy.yml` publica o site.
