# Relatórios de Desenvolvimento

Um relatório por prompt que altera o projeto. Garante rastreabilidade: o que foi pedido, o que foi feito,
o que ficou pendente e o que precisa de ação do dono.

## Convenção de nome
`R-NNN_AAAA-MM-DD_titulo-curto.md` — numeração sequencial, nunca reutilizada.

## Índice

| ID | Data | Fase | Título | Commit |
|---|---|---|---|---|
| [R-014](R-014_2026-12-01_modelo-e-migracoes-exames.md) | 2026-12-01 | Avaliação 1 | Modelo e migrações de exames e pacientes | — |
| [R-015](R-015_2026-12-01_revisao-modelo-exames.md) | 2026-12-01 | Avaliação 1 | Revisão do esquema conforme a avaliação | — |
| [R-016](R-016_2026-12-01_login-e-permissoes-exames.md) | 2026-12-01 | Avaliação 2 | Login e permissões do sistema de exames | — |
| [R-017](R-017_2026-12-01_pacientes-e-tipos-de-exames.md) | 2026-12-01 | Avaliação 3 | Cadastro de pacientes e tipos de exames | — |
| [R-018](R-018_2026-12-01_exames-e-consulta-individual.md) | 2026-12-01 | Avaliação 4 | Exames e consulta individual | — |
| [R-019](R-019_2026-12-01_anexos-pdf-e-revisao-visual.md) | 2026-12-01 | Avaliação 5 | Anexos PDF e revisão da interface | — |
| [R-020](R-020_2026-12-01_verificacao-em-navegador.md) | 2026-12-01 | Avaliação 5 | Verificação dos anexos no navegador | — |
| [R-021](R-021_2026-12-01_cursor-e-validacao-dos-anexos.md) | 2026-12-01 | Avaliação 5 | Cursor do seletor de PDF e validação local | — |
| [R-022](R-022_2026-12-01_ajustes-finais.md) | 2026-12-01 | Ajustes finais | Segurança, documentação e preparação do código | — |
| [R-023](R-023_2026-12-01_limpeza-final.md) | 2026-12-01 | Ajustes finais | Limpeza do material herdado | — |
| [R-024](R-024_2026-12-02_paleta-verde-azulada.md) | 2026-12-02 | Ajuste visual | Paleta verde-azulada nos temas claro e escuro | — |
| [R-025](R-025_2026-12-02_preparacao-railway.md) | 2026-12-02 | Avaliação 6 | Preparação da publicação no Railway | — |

## Modelo

```markdown
# R-NNN — <Título>

| Campo | Valor |
|---|---|
| Data | AAAA-MM-DD |
| Fase / etapa | <n> — <nome> |
| Branch / commit | sem git (ou <branch> / <hash>) |
| Status | Concluído — aguardando validação |

## Pedido
<resumo do que o dono pediu neste prompt>

## O que foi feito
- <mudança> — `caminho/arquivo`

## Decisões tomadas
- <decisão e motivo> (registrar em docs/decisoes.md se for relevante)

## Ação necessária do dono
- [ ] <ex.: executar a migração NNN / validar a etapa>

## Pendências / próximos passos
- <o que fica para a próxima etapa>

## Verificação realizada
- <checagem mínima feita (build, require) — ou "nenhuma"> e o que não foi testado
```
