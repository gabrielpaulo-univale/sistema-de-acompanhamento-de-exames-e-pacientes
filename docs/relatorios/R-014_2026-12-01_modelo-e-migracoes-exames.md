# R-014 — Modelo e migrações de exames e pacientes

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 1 — Modelo e migração do banco de dados |
| Branch / commit | sem git |
| Status | Validada pelo dono em 2026-12-01 após a revisão R-015 |

## Pedido

Preparar o banco separado da avaliação com as cinco tabelas do tema, contas, sessões e dados fictícios. A aplicação das migrações fica com o dono.

## O que foi feito

- Proposta do esquema e perfis iniciais em `database/migrations/005_banco_exames_pacientes.sql`.
- Carga de teste com um administrador, dois pacientes com contas distintas, dois tipos, três exames e dois anexos em `database/migrations/006_dados_ficticios_exames.sql`.
- Ordem de aplicação, configuração e consulta de conferência em `database/README.md`.
- Modelo, decisões, etapa e relatório registrados em `docs/modulos/exames-e-pacientes.md`, `docs/decisoes.md`, `docs/roadmap.md`, `docs/SPEC.md` e no índice de relatórios.

## Decisões tomadas

- A migração 005 é a instalação completa do novo esquema. Os scripts de referência do Helpdesk continuam como histórico do projeto original.
- A conta comum precisa de um vínculo único com um paciente. A conta administrativa tem perfil próprio e fica sem vínculo com paciente.
- Os PDFs ficam no MySQL, com limite inicial de 5 MiB. A carga local reaproveita o hash bcrypt da senha temporária fictícia da referência.

## Ação necessária do dono

- [x] Aplicar a 005 e a 006 revisadas.
- [x] Conferir as sete tabelas e a carga fictícia. Informar o resultado da aplicação.
- [x] Validar a etapa e autorizar a Etapa 2.

## Verificação realizada

- Revisão estática do esquema, dos vínculos, dos dados de teste e dos caminhos de documentação.
- A aplicação no MySQL foi confirmada pelo dono após a revisão descrita no [R-015](R-015_2026-12-01_revisao-modelo-exames.md).
