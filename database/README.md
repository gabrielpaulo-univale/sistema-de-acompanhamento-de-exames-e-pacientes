# Banco de dados — migrações

## Sistema de Acompanhamento de Exames e Pacientes

Em uma instalação nova, use a **005** para criar o banco `exames_pacientes`. A **006** carrega contas, pacientes, exames e PDFs fictícios para testes locais. Se o banco existente já passou por essas migrações, mantenha os registros atuais. [Migração 005](migrations/005_banco_exames_pacientes.sql) · [Migração 006](migrations/006_dados_ficticios_exames.sql)

> O agente de IA **não executa nada no banco** (HARNESS.md, regra 1). Toda mudança de schema ou de dados é proposta como
> **um arquivo de migração** em `migrations/`, revisada e executada **pelo dono**, que registra a execução no cabeçalho do arquivo
> e na tabela abaixo.

## Índice

| Nº | Arquivo | Título | Etapa | Status | Local | Produção |
|---|---|---|---|---|---|---|
| 005 | [005_banco_exames_pacientes.sql](migrations/005_banco_exames_pacientes.sql) | Esquema separado com os campos da avaliação | Avaliação 1 | Executada | Confirmada pelo dono em 2026-12-01 | Pendente |
| 006 | [006_dados_ficticios_exames.sql](migrations/006_dados_ficticios_exames.sql) | Carga fictícia opcional do sistema de exames | Avaliação 1 | Executada | Confirmada pelo dono em 2026-12-01 | Somente local |

## Aplicar localmente o banco de exames

1. Com o servidor **MySQL 8.0.16 ou superior** em execução, abra sua conexão local no MySQL Workbench com uma conta que possa criar o banco e as tabelas. Consulte a [documentação sobre restrições CHECK](https://dev.mysql.com/doc/refman/8.0/en/create-table-check-constraints.html).
2. Abra a migração **005** e execute o arquivo inteiro com a opção de parar no primeiro erro. Ela prepara `exames_pacientes`. Se ocorrer um erro, confira a saída antes de tentar novamente, pois as operações de criação podem ter sido parcialmente aplicadas.
3. Para testar localmente, abra a **006** e execute o arquivo inteiro uma vez, também com parada no primeiro erro. Se houver falha durante a carga, execute `ROLLBACK;` na mesma conexão antes de corrigir o erro. A carga usa contas fictícias com a senha inicial `Trocar@123` e a troca no primeiro acesso habilitada.
4. Atualize a lista de esquemas no Workbench e abra `exames_pacientes`. Confira as sete tabelas e rode a consulta abaixo para validar os vínculos da carga. O administrador deve ter paciente vazio, Ana deve ter 2 exames e 1 anexo, e Bruno deve ter 1 exame e 1 anexo.

~~~sql
SELECT u.email, pf.perfil, p.nome AS paciente, p.telefone,
       COUNT(DISTINCT e.id_exame) AS exames,
       COUNT(a.id_anexo_exame) AS anexos
FROM exames_pacientes.usuarios AS u
JOIN exames_pacientes.perfis AS pf ON pf.user_id = u.id
LEFT JOIN exames_pacientes.pacientes AS p ON p.user_id = pf.user_id
LEFT JOIN exames_pacientes.exames AS e ON e.id_paciente = p.id_paciente
LEFT JOIN exames_pacientes.anexos_exames AS a ON a.id_exame = e.id_exame
WHERE u.email IN ('admin@exames.test', 'ana@exames.test', 'bruno@exames.test')
GROUP BY u.email, pf.perfil, p.nome, p.telefone
ORDER BY u.email;
~~~

O campo `anexos_exames.url` guarda o caminho relativo do download autenticado. Os PDFs estão no campo `conteudo`.
O [roteiro de anexos](../docs/modulos/exames-e-pacientes.md#conferência-local-da-etapa-5) usa os registros de exemplo para conferir a compatibilidade.

O backend usa `DB_NAME=exames_pacientes`. Para o acesso da API,
use uma conta MySQL própria, com permissões apenas nesse banco. Quem administra a instância pode criá-la
no Workbench ou executar os comandos abaixo, substituindo o marcador por uma senha própria.

~~~sql
CREATE USER 'exames_app'@'localhost' IDENTIFIED BY '<senha-local>';
GRANT SELECT, INSERT, UPDATE, DELETE ON exames_pacientes.* TO 'exames_app'@'localhost';
~~~

Guarde os valores de `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` e `DB_NAME` no `backend/.env` local.
O [roteiro de login](../docs/modulos/acesso-exames.md#teste-local) detalha a configuração e os testes das contas fictícias.

## Banco de demonstração no Railway

Aplique a 005 em um MySQL novo no Railway. Para os dados de demonstração, use uma cópia privada da 006 com senhas temporárias exclusivas e vínculos fictícios. O guia detalha a versão do MySQL, o acesso por túnel e a conta com privilégios restritos da API. [Preparação do banco no Railway](../docs/railway.md#2-preparar-o-banco-exclusivo-da-demonstração)
