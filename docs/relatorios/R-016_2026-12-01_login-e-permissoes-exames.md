# R-016 — Login e permissões do sistema de exames

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 2 — Login e permissões |
| Branch / commit | sem git |
| Status | Validada localmente pelo dono em 2026-12-01 |

## Pedido

Adaptar login, sessão, logout e permissões ao esquema validado de exames, mantendo o código reutilizável da referência e preparando o teste local das três contas.

## O que foi feito

- **Backend** — `backend/src/modules/auth/{auth.repository,auth.service,auth.controller,auth.routes,sessoes.repository}.js`, `backend/src/shared/auth.js`, `backend/src/app.js`, `backend/src/server.js` e `backend/src/config/env.js`. Autenticação no novo modelo, troca obrigatória da senha temporária, renovação e revogação da sessão e rota administrativa efetivamente protegida. Os módulos do Helpdesk permanecem como referência e suas rotas foram retiradas da API de exames. A inicialização deixou de apagar sessões antigas automaticamente.
- **Frontend** — `frontend/src/routes.jsx`, `frontend/src/layouts/{AppLayout,AuthLayout}.jsx`, `frontend/src/features/auth/{AcessoPage,AuthContext,LoginPage,RotasProtegidas,TrocarSenhaPage}.jsx`, `frontend/src/features/auth/api.js`, `frontend/src/lib/api.js` e `frontend/index.html`. Menu por perfil, rotas protegidas, login, confirmação administrativa via TanStack Query e logout.
- **Banco e configuração** — `backend/.env.example`, `database/README.md` e cabeçalhos das migrações 005 e 006. Registro da validação informada pelo dono e exemplo local sem credenciais.
- **Documentação** — `backend/README.md`, `frontend/README.md`, `docs/modulos/{acesso-exames,exames-e-pacientes}.md`, `docs/roadmap.md`, `docs/decisoes.md` e relatórios R-014, R-015 e índice.

## Decisões tomadas

- O JWT identifica a sessão e a conta. A API consulta os papéis atuais no banco antes de autorizar a requisição.
- A renovação troca o hash na mesma linha de sessão, e o logout revoga a linha antes de limpar o cookie. A alteração da senha revoga as outras sessões da conta na mesma transação.

## Verificação realizada

- Build do frontend com `npm.cmd run build`.
- Sintaxe dos arquivos JavaScript do backend com `node --check`.
- Teste HTTP com Express, bcrypt e JWT reais e adaptador MySQL simulado. Conferidos login das três contas, hash da carga 006, vínculo e bloqueio de conta incompleta, troca de senha, rotação concorrente, respostas administrativas 200, 401 e 403, logout e rejeição de tokens revogados.
- O dono validou localmente login do administrador e da Ana, troca obrigatória de senha, permanência da sessão, logout e redirecionamento em `/admin`. Os testes do agente usaram dados em memória.

## Ação necessária do dono

- [x] Configurar o `backend/.env` e validar o fluxo no navegador com administrador e usuário comum.
- [x] Confirmar a validação e autorizar a Etapa 3.
