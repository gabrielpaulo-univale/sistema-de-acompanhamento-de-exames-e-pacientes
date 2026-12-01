# R-022 — Ajustes finais e preparação do código

| Campo | Valor |
|---|---|
| Data | 2026-12-01 |
| Etapa | Ajustes finais após a validação local das Etapas 1 a 5 |
| Branch / commit | sem git |
| Status | Desenvolvimento funcional concluído para uso local |

## Pedido

Preparar o projeto individual para o compartilhamento futuro do código. O autor fará o versionamento e o envio ao GitHub. A hospedagem foi adiada.

## O que foi feito

- **Credenciais** — Conferi que `backend/.env.example` já tinha `JWT_SECRET` e `DB_PASSWORD` vazios. Removi referências à senha local de `docs/backlog.md` e dos relatórios R-000, R-002 e R-013. Ampliei o `.gitignore` para arquivos privados, PDFs, cópias do banco, chaves e configurações locais. As únicas exceções para arquivos de ambiente são os dois modelos revisados.
- **API** — Atualizei somente a resolução de `body-parser` no lockfile do backend de 1.20.8 para 1.20.9. O parser JSON recusa corpos compactados com HTTP 415. A alteração está em `backend/src/app.js` e `backend/src/shared/errors.js`. [CVE-2026-111181 e correção oficial](https://github.com/expressjs/body-parser/security/advisories/GHSA-27r3-jxmh-p828)
- **Documentação** — Criei o `README.md` raiz com arquitetura, perfis, execução local e reconhecimento do Univale Helpdesk fornecido pelo professor. Atualizei `database/README.md` para destacar a migração 005 do sistema de exames e a carga fictícia 006. `docs/roadmap.md`, `docs/decisoes.md`, `docs/seguranca.md` e o índice consolidam o encerramento local e o adiamento da hospedagem.

## Outros avisos revisados

| Dependência | Avaliação nesta aplicação |
|---|---|
| `qs` 6.16.0 | O aviso exige a serialização de um objeto em um formato específico, que não aparece no fluxo ativo. Mantida para limitar o ajuste ao parser. [Aviso](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) |
| `zod` 3.23.8 | O aviso envolve validação de coleções grandes. As rotas ativas usam esquemas de objetos com campos escalares e a API limita o tamanho do JSON. Atualização de versão principal fica para revisão própria. [Aviso](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) |
| `minimatch` 10.2.6 | Dependência do ambiente de desenvolvimento. Sua atualização fica para quando as ferramentas de desenvolvimento forem revisadas. [Aviso sobre amplificação](https://github.com/advisories/GHSA-g3hv-75wg-m249) · [Aviso sobre escape](https://github.com/advisories/GHSA-c859-jr93-m5j4) |
| `react-router` 6.30.6 | O projeto usa `BrowserRouter` em modo declarativo. Os avisos de hidratação e redirecionamento em outros modos têm escopo diferente. O outro aviso exige caminhos não confiáveis nas funções de navegação, e os fluxos revisados usam destinos internos. A migração de versão principal fica para revisão própria. [Aviso de navegação](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6) · [Aviso de SSR](https://github.com/advisories/GHSA-337j-9hxr-rhxg) · [Aviso de redirecionamento](https://github.com/advisories/GHSA-7m2v-44vx-v55w) |

## Verificação realizada

- Build do frontend e `node --check` em todo o backend.
- Confirmei que o Express carrega `body-parser` 1.20.9. O teste HTTP verificou JSON comum e inválido, limite de corpo, rejeição de compressão com 415 e resposta 200 do health check.
- Rodei novamente 53 verificações HTTP de exames e permissões e 48 de anexos e rotas existentes com dados em memória.
- A inspeção final dos arquivos publicáveis não encontrou valores locais ou padrões de credenciais reais. A comparação do arquivo local confirma a preservação do `.env` do autor.

## Ação necessária do autor

- [ ] Rotacionar `JWT_SECRET` e a senha de banco anteriormente exposta. Atualizar apenas o `backend/.env` local, reiniciar o backend e entrar novamente.
- [ ] Ao versionar, conferir os arquivos selecionados e então realizar o envio ao GitHub.
