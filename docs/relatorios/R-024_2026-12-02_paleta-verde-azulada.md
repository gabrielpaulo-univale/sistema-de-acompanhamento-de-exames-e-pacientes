# R-024 — Paleta verde-azulada nos temas claro e escuro

| Campo | Valor |
|---|---|
| Data | 2026-12-02 |
| Etapa | Ajuste visual pós-entrega |
| Branch / commit | main / sem commit |
| Status | Concluída |

## Pedido

Substituir a identidade índigo por verde-azulado, harmonizar o ícone e manter os status e a estrutura das telas.

## Arquivos modificados

- `frontend/src/index.css` centraliza a paleta das duas variantes, os estados de hover, a seleção de texto e o foco.
- `frontend/src/components/ui/Field.jsx` aplica os tokens de borda e foco aos campos. `frontend/src/components/ui/Button.jsx` aplica o contraste adequado ao texto das ações destrutivas sobre o vermelho existente.
- `frontend/public/icone.svg` mantém a prancheta e recebe o verde-azulado principal.
- `docs/decisoes.md` e `docs/relatorios/README.md` registram o ajuste.

## Verificação realizada

- O build do frontend passou.
- O Edge confirmou as cores aplicadas, o foco, o status de exame e a troca de tema a partir das duas variantes, com API simulada. A preferência continuou registrada no navegador.
- A busca por cores índigo no código do frontend e no ícone retornou zero ocorrências.
- Verificação de 26 pares de cores. O botão primário atingiu 5,47:1 no claro e 9,51:1 no escuro. Os pares de foco e borda dos campos passaram do mínimo de 3:1. Os pares de texto verificados atingiram pelo menos 4,5:1. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste de componentes](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
