# R-021 — Cursor do seletor de PDF e validação local

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 5 — Anexos PDF e revisão da interface |
| Branch / commit | sem commit |
| Status | Validação manual da etapa registrada |

## Pedido e alteração

O dono confirmou que os testes manuais da Etapa 5 passaram no MySQL local, incluindo o isolamento dos anexos entre Ana e Bruno. O botão **Escolher arquivo** do seletor de PDF recebeu `cursor: pointer` no pseudo-elemento `::file-selector-button` quando habilitado. A alteração está em `frontend/src/features/exames/AnexosExame.jsx`.

## Documentação

O roadmap e os relatórios R-019 e R-020 registram a validação local. A Etapa 6 aguarda autorização.

## Verificação realizada

O build do frontend passou e o CSS compilado aplica `cursor: pointer` a `:enabled::file-selector-button` no seletor de PDF.
