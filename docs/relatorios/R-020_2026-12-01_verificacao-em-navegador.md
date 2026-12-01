# R-020 — Verificação dos anexos no navegador

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 5 — Anexos PDF e revisão da interface |
| Branch / commit | sem commit |
| Status | Teste concluído e validação com MySQL local confirmada pelo dono em 2026-12-01 |

## Pedido

Reenviar a solicitação de autorização e executar a verificação que estava pendente.

## Resultado

O Edge em modo headless abriu o frontend compilado com API simulada. Os quatro cenários passaram, com administrador e paciente nas larguras solicitadas de 1280 e 440 pixels.

- Administrador percorreu login, início, administração, pacientes, tipos de exames e exames. O teste conferiu envio, rejeição de extensão inválida, download, cancelamento e confirmação de exclusão de um PDF descartável.
- Paciente percorreu login, início e Meus Exames. O teste conferiu a listagem, o download e a ausência dos controles de envio e exclusão.
- O dono confirmou o teste manual com o MySQL local e o isolamento dos anexos entre Ana e Bruno. [R-021](R-021_2026-12-01_cursor-e-validacao-dos-anexos.md)
