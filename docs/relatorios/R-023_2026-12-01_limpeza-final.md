# R-023 — Limpeza final do material herdado

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Etapa | Ajustes finais após a validação local |
| Branch / commit | sem git |
| Status | Concluída |

## Pedido

Remover arquivos exclusivos do projeto de referência e deixar os guias e metadados alinhados ao sistema de exames.

## Arquivos removidos

- Em `backend/src/modules/` e `frontend/src/features/`, os diretórios `cadastros`, `chamados`, `dashboard` e `usuarios`. A verificação prévia confirmou que os arquivos mantidos não importavam esses módulos.
- `database/schema.sql`, `database/schema_completo.sql` e as migrações 001 a 004.
- `docs/legado/`, os relatórios R-000 a R-013 e os documentos `cadastros.md`, `chamados.md`, `dashboard.md` e `usuarios-e-acesso.md` de `docs/modulos/`.
- Foram removidos 61 arquivos. `.claude/`, `CLAUDE.md` e `RELATORIO_TECNICO_COMPLETO_HELPDESK.md` já estavam ausentes.

## Arquivos modificados

- `AGENTS.md`, `HARNESS.md` e `.gitignore` refletem o fluxo vigente e a proteção da configuração local.
- `README.md`, `backend/README.md`, `frontend/README.md` e `database/README.md` descrevem apenas a instalação e a arquitetura em uso. O reconhecimento ao Univale Helpdesk continua no README principal.
- `docs/SPEC.md`, `docs/roadmap.md`, `docs/decisoes.md`, `docs/backlog.md`, `docs/seguranca.md`, `docs/modulos/_modelo.md` e `docs/relatorios/README.md` apontam para o material vigente.
- Os manifestos e lockfiles das duas aplicações receberam os nomes do sistema de exames. A descrição ficou nos `package.json`. As versões das dependências e a declaração MIT do backend foram preservadas.

## Arquivos preservados

Os módulos ativos, o código da interface, as migrações 005 e 006, a documentação de acesso e exames, os relatórios R-014 a R-022 e a configuração local do autor foram preservados. As referências textuais ao projeto de origem em relatórios das etapas de exames fazem parte do registro histórico.

## Verificação realizada

- Build do frontend e `node --check` de todos os arquivos JavaScript do backend.
- 53 verificações HTTP de exames e permissões e 48 de anexos e rotas existentes. Teste adicional de login, troca de senha, renovação, logout e bloqueio administrativo. Os testes HTTP usaram dados simulados.
- Quatro cenários no Edge com API simulada. Administrador e paciente passaram em larguras de desktop e celular.
- Conferência dos imports antes da exclusão, consistência dos pacotes e seus lockfiles e comparação dos arquivos preservados. A operação ocorreu apenas no workspace e os testes usaram dados em memória.
