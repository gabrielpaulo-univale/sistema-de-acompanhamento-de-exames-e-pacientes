# R-019 — Anexos PDF e revisão da interface

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Fase / etapa | Avaliação 5 — Anexos PDF e revisão da interface |
| Branch / commit | sem commit |
| Status | Validada localmente pelo dono em 2026-12-01 |

## Pedido

Permitir ao administrador gerenciar múltiplos PDFs por exame e ao paciente baixar os anexos dos próprios exames. Revisar a interface em desktop e celular e verificar os fluxos sem alterar os registros do ambiente local.

## O que foi feito

- **Backend** — `backend/src/modules/anexos/` contém `anexos.routes.js`, `anexos.controller.js`, `anexos.service.js` e `anexos.repository.js`. `backend/src/app.js` registra as rotas usando os filtros de sessão, senha e perfil existentes. O envio valida extensão, MIME, assinatura e tamanho até 5 MB. A lista e o download de pacientes filtram por exame, titular e vínculo atual.
- **Frontend** — `frontend/src/features/exames/AnexosExame.jsx` exibe lista vazia, carregamento, erros, envio, download e confirmação de exclusão. `ExameModal.jsx` integra a seção ao detalhe. Os hooks em `frontend/src/features/exames/api.js` atualizam a lista após incluir ou excluir. `frontend/src/lib/api.js` transporta PDFs por meio da sessão e continua atendendo as rotas JSON.
- **Interface** — `frontend/src/features/auth/AcessoPage.jsx` oferece um acesso direto aos exames de acordo com o perfil. `frontend/src/layouts/AppLayout.jsx` melhora a navegação em altura reduzida e permite fechar o menu pelo teclado. `frontend/public/icone.svg` passa a usar uma prancheta de saúde. A revisão de código das telas ativas encontrou layouts adaptáveis e textos alinhados ao sistema de exames.
- **Documentação** — `docs/modulos/exames-e-pacientes.md`, `database/README.md`, `docs/decisoes.md`, `docs/roadmap.md`, índice de relatórios e R-018. O relatório anterior registra a validação das etapas de exames no MySQL local informada pelo dono.

## Decisões tomadas

- O upload envia um arquivo por requisição em corpo binário. O banco armazena os bytes originais na tabela da migração 005. Os anexos existentes mantêm seus endereços de download.
- A interface entrega o PDF para download e abertura no leitor do dispositivo. A validação de assinatura verifica o cabeçalho PDF.

## Verificação realizada

- Build do frontend e `node --check` no backend.
- 48 verificações HTTP no Express com adaptador de banco em memória. Cobertura de anexos da carga 006, múltiplos PDFs, download byte a byte, exclusão individual de registros descartáveis, limite exato de 5 MB, tamanho excedido, arquivo vazio, nome, MIME e assinatura inválidos, acesso sem sessão e isolamento entre Ana e Bruno. Rotas de sessão, cadastros e exames também foram exercitadas.
- Teste do cliente HTTP para upload binário, download, renovação da sessão, isolamento de contas e respostas JSON.
- O teste automatizado no Edge passou em larguras de desktop e celular com API simulada. O dono confirmou a validação com MySQL local, incluindo o isolamento dos anexos entre Ana e Bruno. [R-020](R-020_2026-12-01_verificacao-em-navegador.md) · [R-021](R-021_2026-12-01_cursor-e-validacao-dos-anexos.md)

## Ação necessária do dono

- [x] Validar os anexos com o MySQL local e o isolamento entre Ana e Bruno.
- [ ] Autorizar a Etapa 6 após validar a Etapa 5.
