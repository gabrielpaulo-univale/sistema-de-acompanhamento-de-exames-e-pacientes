# R-018 — Exames e consulta individual

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 4 — Exames e consulta individual |
| Branch / commit | sem commit |
| Status | Validada localmente pelo dono em 2026-12-01 |

## Pedido

Completar a Etapa 4 a partir dos arquivos já implementados, com gerenciamento administrativo de exames e consulta individual por paciente.

## O que foi feito

- **Backend** — `backend/src/modules/exames/` com rotas, controlador, serviço e repositório, integrado em `backend/src/app.js`. O administrador cria, lista, consulta, atualiza e exclui. O usuário comum lê somente os exames do paciente da sua sessão. O servidor aplica a restrição na consulta à lista e ao detalhe.
- **Frontend** — `frontend/src/features/exames/` com `ExamesPage.jsx`, `ExameModal.jsx`, `ExameForm.jsx`, `StatusExame.jsx` e `api.js`. A lista usa tabela no desktop e cartões no celular. Os filtros e o detalhe são controlados pela URL. As consultas e mutações usam TanStack Query com carregamento, erro, lista vazia e atualização após salvar ou excluir.
- **Navegação e sessão** — `frontend/src/routes.jsx`, `frontend/src/layouts/AppLayout.jsx` e `frontend/src/features/auth/RotasProtegidas.jsx` ligam as páginas ao menu de cada perfil. `frontend/src/lib/api.js` e `frontend/src/features/auth/AuthContext.jsx` conferem a identidade da conta ao renovar uma sessão.
- **Documentação** — `docs/modulos/exames-e-pacientes.md`, `docs/decisoes.md`, `docs/roadmap.md`, o índice de relatórios e R-017 registram as regras, os passos de teste e a validação da etapa anterior.

## Decisões tomadas

- Novos vínculos exigem paciente e tipo ativos. Um exame existente pode manter um vínculo desativado. A data de realização e o resumo seguem as regras de status da migração 005.
- Um exame de outro paciente recebe o mesmo 404 de um exame inexistente. Se a renovação devolver a identidade de outra conta, o cliente encerra a sessão local e pede novo login.
- A confirmação de exclusão informa o efeito da chave estrangeira sobre os anexos associados ao exame.

## Verificação realizada

- O frontend compilou com `npm.cmd run build`. Os arquivos JavaScript do backend passaram em `node --check`.
- Um teste com 53 requisições ao Express e dados em memória validou CRUD de exame descartável, validações de datas, resultados e vínculos, filtros e respostas 400, 401, 403 e 404. Ana e Bruno receberam exclusivamente seus próprios exames. Os três exames de referência permaneceram intactos no teste.
- No Edge sem janela, com API simulada, foram verificados cadastro, detalhe, edição e exclusão administrativa no desktop. Em largura móvel, o teste confirmou a lista em cartões, o resultado próprio de Bruno, o bloqueio ao abrir um exame de Ana e o estado de lista vazia após filtrar.
- A aplicação usa o esquema da migração 005. Os testes automatizados usaram dados simulados.

## Ação necessária do dono

- [x] Validar a interface com as contas existentes, o CRUD de exames e o bloqueio entre pacientes no MySQL local.
- [x] Autorizar a Etapa 5 após validar a Etapa 4.
