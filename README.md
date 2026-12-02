# Sistema de Acompanhamento de Exames e Pacientes

Trabalho individual desenvolvido a partir do tema e do esquema de banco atribuídos pelo professor. O sistema permite que a administração registre pacientes e exames e que cada paciente consulte seus próprios resultados e anexos em um ambiente autenticado.

## Funcionalidades

- Login, renovação de sessão, logout e troca obrigatória de senha no primeiro acesso com conta temporária.
- Cadastro, edição, busca, desativação e reativação de pacientes e tipos de exames.
- Gerenciamento de agendamentos, status e resultados. Cadastro, edição e exclusão de exames.
- Envio de múltiplos PDFs por exame, download autenticado e exclusão individual com confirmação. Cada PDF tem limite de 5 MB.
- Página **Meus Exames** e interface adaptada a desktop e celular.

## Tecnologias e arquitetura

| Camada | Tecnologias e responsabilidades |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router e TanStack Query. Renderiza a interface, protege a navegação e consulta a API. |
| Backend | Node.js, Express 4, Zod, JWT e bcrypt. Valida dados, sessão e permissões e aplica as regras de negócio. |
| Banco | MySQL com `mysql2` e consultas parametrizadas. Persiste contas, perfis, sessões, pacientes, tipos, exames e PDFs. |

O frontend consome a API REST sob `/api`. O backend organiza cada módulo em rotas, controlador, serviço e repositório. O token de acesso fica em memória no navegador. A renovação usa um cookie `HttpOnly`, e a API verifica a sessão e as permissões nas rotas protegidas. No Railway, o Express serve o React compilado e a API no mesmo domínio.

## Estrutura

```text
backend/    API REST e regras de negócio
frontend/   Interface React, layouts e componentes reutilizáveis
database/   Migrações, dados fictícios e guia do MySQL
docs/       Especificação, planejamento, guias e relatórios
Dockerfile  Imagem de produção da aplicação
railway.json  Configuração do serviço de aplicação no Railway
```

## Perfis e permissões

| Perfil | Permissões |
|---|---|
| Administrador | Gerenciar pacientes, tipos de exames, exames e PDFs. |
| Usuário comum | Consultar apenas os exames, resultados e PDFs vinculados ao paciente da própria conta. |

## Requisitos locais

- Node.js 24 e npm. Essa é a versão do Node usada nas verificações deste projeto.
- MySQL 8.0.16 ou superior, com o servidor em execução. MySQL Workbench é opcional.
- Portas padrão 3000 para a API e 5173 para o frontend.

## Instalação e configuração

### Banco de dados

Para preparar uma instalação local nova, aplique a **005** para criar o esquema e, se quiser testar com as contas da demonstração, a **006** para carregar os dados fictícios. Se o banco local já estiver configurado, reutilize-o. [Migração 005 — esquema de exames e pacientes](database/migrations/005_banco_exames_pacientes.sql) · [Migração 006 — carga fictícia local](database/migrations/006_dados_ficticios_exames.sql) · [Guia de instalação do banco](database/README.md#aplicar-localmente-o-banco-de-exames)

Use o banco `exames_pacientes` e uma conta MySQL própria, com acesso restrito a ele. [Guia do banco](database/README.md)

### Backend

No PowerShell, abra um terminal na raiz do projeto.

```powershell
cd backend
npm.cmd ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Edite `backend/.env`. Preencha `DB_HOST`, `DB_PORT`, `DB_USER` e `DB_PASSWORD` conforme a instalação local. Mantenha `DB_NAME=exames_pacientes` e copie o valor gerado para `JWT_SECRET`. Com as portas padrão, use `FRONTEND_URL=http://localhost:5173`. Guarde credenciais apenas no `.env` local.

```powershell
npm.cmd run dev
```

### Frontend

Em outro terminal PowerShell, a partir da raiz do projeto, inicie a interface.

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Abra `http://localhost:5173`. A API padrão está em `http://localhost:3000/api`. Se usar outra URL, copie `frontend/.env.example` para `frontend/.env.local` e ajuste apenas `VITE_API_URL`. As credenciais da carga fictícia e os passos de teste estão no [guia de acesso local](docs/modulos/acesso-exames.md#teste-local).

Para conferir a compilação do frontend, execute `npm.cmd run build` no diretório `frontend`.

## Situação do projeto

O desenvolvimento funcional foi concluído, validado no MySQL local e versionado no GitHub pelo autor. O projeto foi preparado para publicação no Railway. A configuração do banco de demonstração, o envio desta preparação ao GitHub e o deploy ficam com o autor. [Guia de publicação no Railway](docs/railway.md)

## Reconhecimento

O projeto foi desenvolvido a partir do **Univale Helpdesk**, material didático fornecido pelo professor. O trabalho individual adapta essa base ao domínio de exames e pacientes e ao esquema de dados atribuído para a avaliação.
