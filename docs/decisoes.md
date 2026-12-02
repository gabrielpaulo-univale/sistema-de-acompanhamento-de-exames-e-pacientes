# Decisões registradas

> Decisões de produto, arquitetura e regra de negócio, em ordem cronológica. Nova decisão = nova linha (não reescrever as antigas; se uma decisão substituir outra, dizer qual).
> Índice geral: [SPEC.md](SPEC.md). Histórico: [relatorios/](relatorios/README.md).

| Data | Decisão | Ref. |
|---|---|---|
| 2026-12-01 | A avaliação usa o banco MySQL separado `exames_pacientes`. O perfil define o papel da conta e cada usuário comum tem um vínculo exclusivo com um paciente. A carga fictícia é opcional e local. | R-014 |
| 2026-12-01 | Os anexos PDF ficam em `anexos_exames`, com limite de 5 MiB por arquivo. O download deverá passar pela autorização do exame na API. | R-014 |
| 2026-12-01 | A revisão adota os campos do professor. O papel fica em `perfis` e o vínculo com o paciente fica em `pacientes.user_id`. A `url` do PDF é o caminho relativo de download autorizado na API. | R-015 |
| 2026-12-01 | A API de exames consulta a conta, o perfil e a sessão ativa em cada requisição protegida. A renovação substitui o hash na mesma sessão, permitindo invalidar seus JWTs ao sair. | R-016 |
| 2026-12-01 | Pacientes e tipos de exames são desativados e reativados pelo campo `ativo`; o cadastro preserva vínculos de exames e de contas. | R-017 |
| 2026-12-01 | A API de Meus Exames obtém o paciente da sessão e aplica esse vínculo à lista e ao detalhe. Uma consulta individual a um exame alheio recebe 404. | R-018 |
| 2026-12-01 | O PDF é enviado em corpo binário, gravado no MySQL e baixado como anexo pela rota autenticada gravada em `url`. Só o administrador escreve. A lista e o download verificam o titular para usuários comuns. | R-019 |
| 2026-12-01 | O desenvolvimento funcional do trabalho está concluído para uso local. O autor fará o versionamento e o envio ao GitHub. A hospedagem foi adiada. O backend fixa a versão corrigida do parser JSON e aceita corpos JSON sem compressão. | R-022 |
| 2026-12-01 | O repositório da avaliação mantém os módulos ativos, as migrações 005 e 006 e o crédito ao projeto de referência. | R-023 |
| 2026-12-02 | A identidade visual usa verde-azulado nos temas claro e escuro, com as cores semânticas mantidas nas mensagens e nos status de exames. | R-024 |
| 2026-12-02 | A hospedagem passa a ser preparada para o Railway gratuito. O Express serve React e API na mesma origem HTTPS. O segundo serviço é um MySQL privado com volume persistente. A carga pública 006 permanece exclusiva do desenvolvimento local. | R-025 |
