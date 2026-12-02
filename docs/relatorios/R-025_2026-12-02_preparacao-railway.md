# R-025 — Preparação da publicação no Railway

| Campo | Valor |
|---|---|
| Data | 2026-12-02 |
| Fase / etapa | Avaliação 6 — Preparação da hospedagem |
| Branch / commit | main / e796446 como base |
| Status | Preparação concluída. Publicação e validação remota pendentes. |

## Pedido

Preparar a hospedagem no Railway com créditos gratuitos, usando Express para servir o React e um segundo serviço para MySQL. Preservar a execução local e orientar a publicação manual com dados fictícios e credenciais próprias.

## O que foi feito

- Imagem em duas etapas, contexto de build restrito e verificação `/api/health` no Railway. [Dockerfile](../../Dockerfile) · [.dockerignore](../../.dockerignore) · [railway.json](../../railway.json)
- O Express serve `frontend/dist` em produção. As URLs das páginas carregam o React Router. A API mantém as respostas JSON e as verificações de sessão, perfil e titularidade. A origem do Vite continua configurável no desenvolvimento. [app.js](../../backend/src/app.js) · [env.js](../../backend/src/config/env.js)
- O servidor usa `PORT` e escuta em `0.0.0.0` em produção. O pool de produção tem até três conexões e libera conexões ociosas. [server.js](../../backend/src/server.js) · [db.js](../../backend/src/config/db.js)
- O carregamento inicial do tema passou para um arquivo estático da mesma origem, compatível com a política de conteúdo do Helmet. [index.html](../../frontend/index.html) · [tema-inicial.js](../../frontend/public/tema-inicial.js)
- O guia documenta a configuração dos serviços, os segredos, o acesso ao MySQL por túnel, a demonstração e os limites dos créditos. [Guia Railway](../railway.md)

## Decisões tomadas

- Um processo Node e uma réplica servem interface e API sob HTTPS. O banco usa rede privada e volume persistente. O ambiente de demonstração usa conta MySQL própria e segredo JWT exclusivo.
- A migração 005 é adequada ao MySQL 8.4 por revisão estática. A 006 é compatível como script MySQL, mas permanece uma carga local com senha inicial pública. O guia usa uma cópia privada com três hashes novos.

## Ação necessária do dono

- [ ] Enviar os arquivos de preparação ao GitHub e configurar os dois serviços no Railway.
- [ ] Aplicar a 005 no MySQL publicado, criar a conta restrita da API e preparar uma carga fictícia com credenciais exclusivas.
- [ ] Publicar e verificar HTTPS, proxy, sessão, permissões, anexos e consumo usando o [guia](../railway.md).

## Pendências / próximos passos

A primeira execução da imagem, a confirmação das versões e configurações do serviço MySQL e a validação do ambiente publicado ficam para a configuração do Railway. A duração dos créditos depende do consumo observado.

## Verificação realizada

- Build do Vite com a URL padrão local e com `VITE_API_URL=/api`. Os dois compilaram, e os bundles usaram as origens esperadas.
- `node --check` em 28 arquivos JavaScript, leitura de `railway.json` e `git diff --check`.
- Testes HTTP em desenvolvimento e produção com repositórios simulados. Conferidos healthcheck, CORS, rotas diretas, arquivos estáticos e tema, 404 JSON da API, login, atributos do cookie, remoção do acesso após logout, rotação, permissões, consulta individual, envio, limite e download de PDF e exclusão.
- A entrada do servidor escutou em `0.0.0.0` na porta fornecida pelo ambiente com a verificação inicial do banco simulada.
- A imagem Docker e os serviços Railway ficaram sem execução. Nenhum SQL foi executado.
