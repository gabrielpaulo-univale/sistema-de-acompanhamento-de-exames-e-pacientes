# Segurança do sistema de exames

## Credenciais e uso local

O desenvolvimento funcional foi concluído para uso local. A hospedagem foi adiada. Antes de compartilhar o código, mantenha `backend/.env` e dados reais fora do repositório. Os arquivos `.env.example` do backend e do frontend são modelos públicos.

Os valores locais de `JWT_SECRET` e `DB_PASSWORD` que apareceram em arquivos publicáveis devem ser substituídos pelo dono. Para o JWT, gere um novo segredo e coloque-o somente em `backend/.env`. Para o MySQL, troque a senha da conta que usava o valor exposto pelo Workbench ou pela administração do servidor e atualize o `.env` local. Prefira uma conta própria da aplicação, com acesso restrito ao banco de exames. Reinicie o backend e entre novamente com as contas de teste. [Configuração local](../README.md#backend) · [Guia do banco](../database/README.md#aplicar-localmente-o-banco-de-exames)

O backend resolveu `body-parser` para 1.20.9 e passou a recusar JSON compactado com HTTP 415. A versão corrige o CVE-2026-111181. [Aviso do mantenedor](https://github.com/expressjs/body-parser/security/advisories/GHSA-27r3-jxmh-p828)

## Proteções da aplicação

- Login com bcrypt e limitação de tentativas. O JWT é associado a uma sessão ativa no banco. O cookie de renovação é `HttpOnly` e o banco guarda apenas o hash do token.
- As rotas administrativas exigem o perfil `admin`. Para usuários comuns, as consultas de exames e anexos verificam o vínculo com o paciente.
- Os PDFs ficam no MySQL. O envio valida tipo, extensão, assinatura e tamanho. O download exige autorização e usa `Cache-Control: private, no-store`.
- A API valida estruturas de dados com Zod, usa consultas parametrizadas e aplica cabeçalhos com Helmet.

[Login e permissões](modulos/acesso-exames.md) · [Anexos PDF](modulos/exames-e-pacientes.md#anexos-pdf)
