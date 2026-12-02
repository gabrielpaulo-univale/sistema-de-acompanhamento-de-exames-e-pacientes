# API de Exames e Pacientes

API REST em Node.js e Express com MySQL. Execute a instalação e configure o `.env` conforme o [README principal](../README.md#backend). O banco `exames_pacientes` usa o esquema da migração 005 e a carga fictícia opcional da 006. [Guia do banco](../database/README.md)

Em produção, o Express serve `frontend/dist` no mesmo domínio da API. A imagem do Railway compila o frontend com `VITE_API_URL=/api` e inicia o servidor na porta `PORT`. [Guia de publicação no Railway](../docs/railway.md)

## Estrutura

```text
src/
  app.js                Express, middlewares, rotas e tratamento de erros
  server.js             Verifica a conexão e inicia o servidor
  config/               Variáveis de ambiente e pool MySQL
  shared/               Autenticação, validação, respostas e erros
  modules/auth/         Login, renovação, logout e troca de senha
  modules/cadastros-exames/  Pacientes e tipos de exames
  modules/exames/       Gerenciamento e consulta individual
  modules/anexos/       Envio, listagem, download e exclusão de PDF
```

## Rotas

| Caminho | Acesso e finalidade |
|---|---|
| `GET /api/health` | Verificação pública de disponibilidade |
| `/api/auth` | Login, sessão, logout, consulta do perfil e troca de senha |
| `/api/admin` | Administração de pacientes, tipos de exames, exames e anexos |
| `/api/meus-exames` | Consulta de exames e anexos do paciente autenticado |
| `GET /api/anexos/:uuid/download` | Download autenticado para administrador ou titular do exame |

Respostas JSON de sucesso usam `{ data, message? }`, e falhas usam `{ error: { message, code?, details? } }`. O envio de PDF usa um corpo binário de até 5 MB, e o download devolve o arquivo binário. Consulte os contratos nos guias de [acesso](../docs/modulos/acesso-exames.md) e [exames](../docs/modulos/exames-e-pacientes.md).
