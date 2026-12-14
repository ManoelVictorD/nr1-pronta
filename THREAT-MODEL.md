# Threat model — NR1 Pronta

## O que é
PWA estático (Vite + JS puro) de diagnóstico de riscos psicossociais da NR-1: questionário anônimo por setor, inventário para o PGR e plano de ação. Sem servidor, sem conta real, sem API. Multi-empresa é demo local (`localStorage`).

## Ativos
- Anonimato de quem responde (o ativo central); integridade do inventário/plano; reputação (não passar por substituto do profissional de SST).

## Ameaças e mitigações
- **Reidentificação por grupo pequeno** → resultado só com k ≥ 5 respostas; grupo menor suprimido inteiro (sem média, sem n, sem distribuição).
- **Diferenciação (deduzir o grupo pequeno pela média geral)** → média geral suprimida enquanto qualquer setor estiver suprimido.
- **Vazamento por exportação** → arquivo leva só agregados k ≥ 5 + plano; resposta individual e setor suprimido nunca saem; importação revalida o k (agregado forjado com n < 5 é recusado).
- **Identificador infiltrado** → resposta guarda só setor + notas de perguntas conhecidas; nome/e-mail/texto livre são descartados na entrada.
- **XSS via setor/empresa/importação** → renderização só com `textContent`, `textoSeguro`, CSP `script-src 'self'` sem inline, importação validada por schema.
- **JSON importado hostil** → validação de formato/versão/limites; fuzz de 2000 iterações provando o k ≥ 5 no CI.
- **Clickjacking** → frame-buster JS (Pages não permite header; `frame-ancestors` fora da meta CSP — A39, console silencioso verificado).
- **Supply chain** → actions pinadas por SHA + `actions.lock` (transitivas), Dependabot, gitleaks (A51 `[extend] useDefault=true`), TruffleHog, Semgrep+CodeQL, Trivy, npm audit, Socket Firewall, Scorecard, ZAP semanal, uptime.
- **Conclusão indevida** → aviso "não substitui o profissional de SST" na UI, no README e no relatório exportado; fontes com data e itens "a verificar".

## Baseline
Seções 1 + 3 (site estático/PWA) da baseline; itens de servidor/banco são N/A por não haver servidor — registrado aqui, sem exceção de item aplicável. Console totalmente silencioso (A39) verificado em CI e ao vivo.

- **Canary token (A49):** geração tentada em 14/12/2026 via canarytokens.com (3 tentativas: curl ×2 e Python) — a rota externa travou/encerrou a sessão nas três, sem retornar token. Ressalva registrada; plantar na próxima passada em que a rota responder (URL tipo web, nunca credencial, nunca acessada por nós).
