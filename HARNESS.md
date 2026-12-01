# HARNESS — como trabalhar neste repositório

Este arquivo reúne as regras de desenvolvimento. A [especificação](docs/SPEC.md) descreve o sistema. O [roadmap](docs/roadmap.md) registra a validação das etapas, e o [índice de relatórios](docs/relatorios/README.md) organiza as mudanças.

## Projeto

Sistema de Acompanhamento de Exames e Pacientes, trabalho individual da Univale. O administrador gerencia pacientes, tipos de exames, exames e anexos. Cada paciente consulta os próprios exames e PDFs.

## Regras de trabalho

1. **Banco sob controle do autor.** O agente não executa SQL, migrações ou scripts de carga e não altera o esquema nem os dados do banco. Quando uma mudança precisar de migração, prepare um arquivo numerado em `database/migrations/` com status Proposta, atualize o índice do banco e aguarde a aplicação pelo autor. Registre a execução após confirmação do autor.
2. **Uma etapa por vez.** Ao concluir uma etapa, aguarde a validação explícita do autor antes de iniciar a seguinte.
3. **Relatório por alteração.** Use o modelo de [relatórios](docs/relatorios/README.md) e atualize o índice. Registre a situação da etapa no [roadmap](docs/roadmap.md), as decisões em [decisões](docs/decisoes.md), as pendências no [backlog](docs/backlog.md) e as regras em [módulos](docs/modulos/). Altere a especificação quando mudarem visão, princípios ou arquitetura.
4. **Verificação proporcional.** Rode o build do frontend, confira a sintaxe do backend com `node --check` e teste o fluxo alterado com dados simulados quando necessário. Use testes automatizados adicionais quando solicitados ou necessários para cobrir uma regressão específica.
5. **Segredos e dados privados.** Preserve os valores locais do autor. Mantenha arquivos de ambiente, chaves, dados reais e cópias do banco fora do Git. Use modelos de configuração sem credenciais reais.
6. **Git e publicação.** O autor controla a inicialização do Git, os commits, o envio ao GitHub e o eventual deploy. Qualquer ação do agente nessa área exige autorização explícita.

## Estrutura

```text
backend/   API Node.js, Express e MySQL
frontend/  React, Vite, Tailwind e TanStack Query
database/  Migração 005 do esquema e migração 006 de dados fictícios locais
docs/      Especificação, regras, planejamento e relatórios
```

A instalação local está no [README principal](README.md).

## Convenções

### Geral

- Use português para termos do domínio e preserve nomes técnicos consagrados, como `routes`, `controller` e `token`.
- Prefira código legível e componentes existentes. Registre dependências novas na especificação quando houver necessidade.

### Backend

- Organize os módulos em `routes`, `controller`, `service` e `repository`. Os módulos ativos são `auth`, `cadastros-exames`, `exames` e `anexos`.
- Defina rotas, permissões e validação Zod na camada de rotas. O controlador responde por HTTP, o serviço aplica regras e o repositório executa consultas parametrizadas.
- Use os helpers de `shared/http.js` e `shared/errors.js`. Trate erros pelo middleware global. Use `withTransaction` quando as operações precisarem ser atômicas.
- Preserve campos omitidos em atualizações parciais. Pacientes e tipos de exames usam desativação. Ao vincular novos registros, use opções ativas.
- Confira a autorização no servidor. O acesso individual usa a conta e o paciente da sessão. [Autenticação e permissões](docs/modulos/acesso-exames.md)

### Frontend

- Use React e Vite com componentes próprios em Tailwind. Use as cores do tema em `src/index.css`, `cn()` para combinar classes e `lucide-react` para ícones.
- Reutilize os componentes em `src/components/ui/` e os layouts em `src/layouts/`.
- Use os hooks do TanStack Query nos arquivos `api.js` de cada funcionalidade e o cliente HTTP compartilhado em `src/lib/api.js`.
- Configure a navegação em `src/routes.jsx` e use as rotas protegidas da autenticação. Formate datas em `src/lib/format.js`.
- Siga o padrão responsivo com cartões no celular e tabela no desktop. Use a URL para filtros e detalhes de exames, como `/meus-exames?status=realizado&exame=17`.
