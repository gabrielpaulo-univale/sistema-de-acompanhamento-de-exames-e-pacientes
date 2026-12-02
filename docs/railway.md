# Publicação no Railway

A publicação usa um projeto, um ambiente e dois serviços. A **Aplicação** serve o React compilado e a API REST sob `/api` no mesmo domínio HTTPS. O **MySQL** guarda os dados e PDFs em um volume persistente e recebe conexões da aplicação pela rede privada.

## 1. Conferir os créditos e criar os serviços

1. Confira **Plans** e **Usage** na sua conta. O Railway informa que o Trial concede US$ 5 uma única vez, por até 30 dias. Ao terminar o prazo ou o crédito, os serviços do Trial param. O plano Free oferece US$ 1 por mês e aceita a topologia de dois serviços, mas o crédito pode acabar antes do fim do mês. A documentação do Trial também informa que volumes podem ser excluídos 30 dias após o fim dos créditos. [Plano Free e Trial](https://docs.railway.com/pricing/free-plan)
2. Crie um projeto no plano gratuito ou no Trial, sem cadastrar cartão ou selecionar Hobby. Se a conexão com o GitHub ou o túnel SSH estiver bloqueado no Trial limitado, confira a verificação gratuita da conta. [Verificação do Trial](https://docs.railway.com/pricing/free-plan#full-vs-limited-trial)
3. No mesmo ambiente, crie o serviço **MySQL** pelo modelo oficial de instância única. Para um volume novo, use a imagem `mysql:8.4`. Confirme que o volume está em `/var/lib/mysql`. Mantenha o MySQL na rede privada. [Modelo MySQL](https://docs.railway.com/databases/mysql) · [Rede privada](https://docs.railway.com/networking/private-networking/how-it-works)
4. Se o comando do modelo reservar 1 GiB para o InnoDB, ajuste-o antes de iniciar o MySQL. Preserve os demais argumentos, troque `--innodb-buffer-pool-size=1G` por `--innodb-buffer-pool-size=128M` e acrescente `--max-connections=25` se ainda não houver um limite equivalente. Confira o uso real de memória após subir. [Modelo oficial do MySQL no Railway](https://github.com/railwayapp-templates/template-marketplace/blob/main/storage/MySQL---mysql.md) · [Memória do InnoDB](https://dev.mysql.com/doc/refman/8.4/en/innodb-init-startup-configuration.html)
5. Conecte o serviço **Aplicação** ao repositório do GitHub e escolha a branch com estes arquivos. Mantenha o diretório raiz `/`, o arquivo de configuração `/railway.json` e uma réplica. Deixe os comandos personalizados de build e início vazios. Se o Railway iniciar o serviço antes de as variáveis e o banco estarem prontos, conclua os passos abaixo e faça um novo deploy. [Configuração de monorepo](https://docs.railway.com/deployments/monorepo) · [Dockerfile no Railway](https://docs.railway.com/builds/dockerfiles)

## 2. Preparar o banco exclusivo da demonstração

1. No computador, use a CLI do Railway para selecionar o projeto e o ambiente publicados. Use `railway connect MySQL --tunnel-only` e mantenha esse terminal aberto. Configure uma conexão separada no Workbench com o host e a porta locais do túnel e o usuário de administração fornecido pelo serviço MySQL. A saída do túnel pode incluir segredos. Mantenha o terminal e a conexão privados. [Túnel SSH do Railway](https://docs.railway.com/cli/connect)
2. Na conexão do Railway, confira o servidor com `SELECT VERSION(), @@max_allowed_packet;`. Use MySQL 8.0.16 ou superior para aplicar os `CHECK`. Mantenha o pacote acima de 5 MiB para acomodar um PDF e a sobrecarga do protocolo. O padrão de 64 MiB do MySQL 8.4 atende. [Restrições CHECK](https://dev.mysql.com/doc/refman/8.0/en/create-table-check-constraints.html) · [max_allowed_packet no MySQL 8.4](https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html#sysvar_max_allowed_packet)
3. Em um banco novo e pela conexão do Railway, aplique a migração **005** uma vez, com parada no primeiro erro. Ela usa nomes totalmente qualificados, cria o esquema `exames_pacientes` ao lado do eventual esquema padrão `railway`, usa InnoDB e `utf8mb4` e cria as sete tabelas. O conteúdo de PDFs usa `MEDIUMBLOB` e tem limite de 5 MiB. Se usar o painel de dados do Railway, ajuste `MYSQLDATABASE` para `exames_pacientes` após criar o esquema. [Migração 005](../database/migrations/005_banco_exames_pacientes.sql)
4. Na mesma conexão de administração, crie a conta da API indicada abaixo. Guarde a senha gerada para a variável `DB_PASSWORD` da Aplicação. O host `%` permite acesso pela rede privada mesmo se o IP do contêiner mudar. Mantenha o MySQL sem proxy TCP público. [Criação de usuários no MySQL 8.4](https://dev.mysql.com/doc/refman/8.4/en/create-user.html)

```sql
CREATE USER 'exames_app'@'%' IDENTIFIED BY RANDOM PASSWORD;
GRANT SELECT, INSERT, UPDATE, DELETE ON exames_pacientes.* TO 'exames_app'@'%';
```

### Contas e dados fictícios

A migração **006** usa transação, `LAST_INSERT_ID()`, `UNHEX()` e datas do MySQL. A estrutura é compatível com o MySQL alvo, mas a carga original atribui uma senha inicial pública a todas as contas. Use-a apenas como referência para uma carga privada de demonstração. [Migração 006](../database/migrations/006_dados_ficticios_exames.sql)

1. Faça uma cópia da 006 fora do repositório. Use dados fictícios e endereços exclusivos, como `admin@demo.exames.test`, `ana@demo.exames.test` e `bruno@demo.exames.test`. Mantenha um administrador sem paciente e dois usuários vinculados a pacientes diferentes. Os PDFs de exemplo podem ser usados porque são fictícios.
2. Gere uma senha temporária diferente para cada conta. O comando abaixo, executado uma vez por conta no diretório `backend` com as dependências locais já instaladas, gera senha e hash bcrypt. Guarde as senhas em local privado.

```powershell
node -e "const senha = require('node:crypto').randomBytes(18).toString('hex') + 'A9'; console.log({ senha, hash: require('bcryptjs').hashSync(senha, 10) });"
```

3. Na cópia privada, substitua `@senha_teste_hash` por três variáveis, como `@hash_admin`, `@hash_ana` e `@hash_bruno`. Defina cada variável com `SET` e seu respectivo hash entre aspas simples. Em cada `INSERT INTO exames_pacientes.usuarios`, use a variável e o e-mail da conta correspondente. Preserve o padrão `trocar_senha=1` do esquema.
4. Aplique a cópia uma única vez, no banco novo do Railway. Confira as contas, os vínculos e as contagens esperadas. A carga de referência cria três usuários, três perfis, dois pacientes, dois tipos, três exames e dois anexos. Em caso de erro, interrompa a execução e faça rollback na mesma conexão antes de tentar novamente. Entregue as credenciais da demonstração por um canal privado. Conclua a troca obrigatória de senha antes de enviar a conta ao avaliador, se a mesma conta for compartilhada.

## 3. Configurar e publicar a aplicação

Em **Aplicação → Variables**, use os valores abaixo, ajustando `MySQL` se o serviço tiver outro nome. Os dois serviços devem estar no mesmo ambiente. [Referências entre variáveis do Railway](https://docs.railway.com/variables/reference)

| Variável | Valor |
|---|---|
| `NODE_ENV` | `production`, já incluído no Dockerfile |
| `TRUST_PROXY` | `1` para o domínio direto do Railway. Use apenas esse proxy na frente da aplicação |
| `DB_HOST` | `${{MySQL.RAILWAY_PRIVATE_DOMAIN}}` |
| `DB_PORT` | `3306`, ou `${{MySQL.MYSQLPORT}}` se essa variável indicar a porta interna |
| `DB_NAME` | `exames_pacientes` |
| `DB_USER` | `exames_app` |
| `DB_PASSWORD` | Senha da nova conta MySQL da API |
| `JWT_SECRET` | Novo segredo exclusivo do ambiente publicado |
| `JWT_EXPIRA_EM` | Opcional, padrão `15m` |
| `SESSAO_DIAS` | Opcional, padrão `7` |

Gere o segredo JWT em um terminal privado com `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`. Guarde `JWT_SECRET` e `DB_PASSWORD` somente no Railway. O Railway injeta `PORT`, e o processo escuta em `0.0.0.0` nessa porta. `FRONTEND_URL` continua sendo uma configuração do desenvolvimento local. O Dockerfile fixa `VITE_API_URL=/api` durante a compilação. [Variáveis seladas](https://docs.railway.com/variables) · [Porta e endereço de escuta](https://docs.railway.com/networking/troubleshooting/application-failed-to-respond)

O Dockerfile instala as dependências do frontend com `npm ci` e compila com `VITE_API_URL=/api npm run build`. A imagem final copia os arquivos compilados, instala as dependências do backend com `npm ci --prefix backend --omit=dev` e executa `node backend/src/server.js` com usuário sem privilégios de root. O Railway verifica `/api/health` depois que o servidor estabelece a conexão inicial com o MySQL. [Healthchecks](https://docs.railway.com/deployments/healthchecks)

No serviço **Aplicação**, abra **Settings → Networking**, gere o domínio `*.up.railway.app` e publique com as variáveis preenchidas. Use a porta `PORT` como destino se o painel pedir uma porta. A borda do Railway termina o HTTPS. A API usa JWT de curta duração, valida as sessões no MySQL e renova por cookie `HttpOnly`, `Secure`, `SameSite=Lax`, restrito a `/api/auth`. O navegador chama `/api` na mesma origem. A regra CORS do Vite fica disponível em desenvolvimento. O limite de tentativas usa o IP reconhecido pelo Express atrás do proxy. [HTTPS no Railway](https://docs.railway.com/networking/public-networking/specs-and-limits) · [Express atrás de proxy](https://expressjs.com/en/guide/behind-proxies/)

## 4. Verificar e acompanhar o consumo

- Abra `https://<dominio>/api/health` e confirme HTTP 200 com JSON. Abra diretamente `/login`, `/admin/exames` e `/meus-exames` e recarregue o navegador. O login, os redirecionamentos e as páginas autorizadas devem funcionar. Uma rota inexistente sob `/api` deve responder com erro JSON.
- Teste as três contas com as credenciais da demonstração. Verifique a troca de senha, a renovação após recarregar, o logout, as operações de administração e os PDFs. Como paciente, confirme a rejeição ao acessar um exame ou PDF de outro paciente e ao usar rotas administrativas. Confira `Secure`, `HttpOnly` e `SameSite=Lax` nas ferramentas de desenvolvimento, mantendo os valores dos cookies privados.
- Acompanhe CPU, memória, armazenamento, tráfego e saldo em **Usage**. Mantenha uma réplica da aplicação e uma instância de MySQL. O backend em produção abre até três conexões e fecha as ociosas. Evite monitores externos com consultas periódicas e use PDFs fictícios pequenos.
- Se disponível na conta, configure um alerta de uso e um limite de consumo abaixo do crédito restante. O limite pode parar os dois serviços. No Free, confira a retomada após suspensão por ociosidade antes da apresentação. No Trial, utilize o saldo perto da data da demonstração, pois a documentação do plano informa que os serviços do Trial não dormem quando ociosos. [Controle de custos](https://docs.railway.com/pricing/cost-control) · [Limites do Free e Trial](https://docs.railway.com/pricing/free-plan)
