# R-015 — Revisão do esquema conforme a avaliação

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 1 — Revisão do modelo e das migrações |
| Branch / commit | sem git |
| Status | Validada pelo dono em 2026-12-01 |

## Pedido

Ajustar as migrações propostas aos campos exigidos pelo professor e revisar integridade, dados fictícios e arquivos de teste.

## O que foi feito

- Ajuste das tabelas, dos campos e das chaves em `database/migrations/005_banco_exames_pacientes.sql`.
- Atualização dos vínculos, telefones, descrições, resultados fictícios e PDFs de Ana e Bruno em `database/migrations/006_dados_ficticios_exames.sql`.
- Atualização da consulta de conferência em `database/README.md`, do modelo em `docs/modulos/exames-e-pacientes.md` e dos registros em `docs/roadmap.md`, `docs/decisoes.md` e `docs/relatorios/README.md`.

## Decisões tomadas

- O papel da conta fica em `perfis`. O vínculo com o paciente fica em `pacientes.user_id` e é único. A API aplicará as regras de papel ao criar e usar o vínculo.
- `data_agendamento` permite registrar exames futuros. `data_realizacao` registra a realização, e os exames pendentes ficam sem resumo de resultado.
- O campo `url` armazena o caminho relativo para a futura rota autenticada. O conteúdo do PDF fica na mesma linha do anexo.

## Ação necessária do dono

- [x] Aplicar as versões revisadas da 005 e da 006 e conferir os vínculos.
- [x] Informar o resultado e autorizar a Etapa 2 após validar a aplicação.

## Verificação realizada

- Conferência estática dos campos exigidos, das referências da carga, dos dois PDFs e da preservação dos scripts originais.
- Os dois PDFs foram abertos em memória pelo leitor do Windows e cada arquivo tem uma página. Os hashes dos seis scripts SQL do Helpdesk permanecem iguais.
- O dono confirmou a aplicação no Workbench, com sete tabelas e a carga fictícia correta. A entrega pela API integra a Etapa 5.
