# R-017 — Cadastro de pacientes e tipos de exames

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 3 — Pacientes e tipos de exames |
| Branch / commit | sem git |
| Status | Validada localmente pelo dono em 2026-12-01 |

## Pedido

Implementar os cadastros administrativos de pacientes e tipos de exames, com permissões na API e no React, preservando as tabelas, os registros e a autenticação já validados.

## O que foi feito

- **Backend** — `backend/src/modules/cadastros-exames/cadastros-exames.routes.js`, `cadastros-exames.controller.js`, `cadastros-exames.service.js` e `cadastros-exames.repository.js` no mesmo módulo. Validam e atendem criação, listagem, consulta e atualização, incluindo desativação e reativação. `backend/src/app.js` conecta o módulo ao router administrativo da Etapa 2.
- **Frontend** — `frontend/src/features/cadastros-exames/` ganhou `CadastrosPage.jsx`, `CadastroForm.jsx`, `api.js` e `config.js`. As telas compartilham componentes, usam TanStack Query, filtros, modais e estado de situação. `frontend/src/routes.jsx`, `frontend/src/layouts/AppLayout.jsx` e `frontend/src/lib/format.js` integram as páginas protegidas e a apresentação de datas.
- **Documentação** — `docs/modulos/{acesso-exames,exames-e-pacientes}.md`, `docs/roadmap.md`, `docs/decisoes.md`, `docs/relatorios/README.md` e R-016. O roadmap e o relatório anterior registram a validação da Etapa 2 informada pelo dono.

## Decisões tomadas

- O CRUD usa desativação para conservar vínculos com exames e contas. O formulário de pacientes edita apenas nome, nascimento e telefone. A conta vinculada perde acesso enquanto o paciente estiver inativo, pela regra existente de autenticação.
- Foram usadas as tabelas existentes, sem nova migração ou configuração de ambiente.

## Verificação realizada

- Build do frontend e `node --check` dos arquivos JavaScript do backend.
- Teste HTTP com MySQL simulado para os dois cadastros, incluindo criação, detalhe, filtros, atualização, desativação, reativação, validação, registro inexistente e nome de tipo duplicado.
- Chamadas diretas de listagem, detalhe, criação e atualização retornaram 403 para Ana e Bruno e 401 sem sessão. O teste também confirmou o bloqueio do administrador com senha temporária.
- Regressão de login, troca de senha, renovação e logout com as três contas simuladas. Os testes usaram dados em memória.

## Ação necessária do dono

- [x] Validar no navegador criação, edição, desativação, reativação e controle de acesso dos dois cadastros.
- [x] Confirmar a validação e autorizar a Etapa 4.
