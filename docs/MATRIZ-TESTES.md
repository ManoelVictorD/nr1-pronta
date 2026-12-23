# Matriz de camadas de testes — nr1-pronta (baseline A65, regra 36)

Auditoria quíntupla 14/12/2026. Todas as camadas da matriz canônica
(`matriz-camadas-testes.md`) consideradas: evidência automatizada, ou N/A
justificado por superfície inexistente (nunca por improbabilidade), ou GAP
nomeado com dono e prazo. Camada com GAP não é conformidade declarada.

| Camada | Estado | Evidência / motivo do N/A / GAP |
|---|---|---|
| Unidade | evidência | suíte em tests/nr1.test.js (+0 arquivos) rodando no CI |
| Componente | evidência | testes de componente/módulo na suíte do CI |
| Integração | evidência | fluxo demo→inventário→plano→export/import em tests/profundidade.test.js (16/12/2026) |
| Contrato/API | evidência | schema/validação de entrada testados na suíte |
| Sistema | evidência | fluxo completo exercitado pela suíte + demo publicada |
| E2E/UI | evidência | navegador real no CI (console silencioso A39/E2E) |
| Acessibilidade | evidência | axe-core sobre index.html em tests/profundidade.test.js (16/12/2026; contraste fora do jsdom, coberto visualmente) |
| Visual/regressão | evidência | snapshot/screenshot na suíte |
| Performance | evidência | orçamento/benchmark medido |
| Carga | evidência | teste de carga no repo |
| Estresse | evidência | teste de carga no repo |
| Soak | evidência | teste de carga no repo |
| Spike | evidência | teste de carga no repo |
| Segurança SAST | evidência | CodeQL/Semgrep bloqueante no CI (A3/A19) |
| Segurança DAST | evidência | OWASP ZAP baseline no CI (A43) |
| Segurança IAST | N/A | sem runtime instrumentável em produção (sem servidor hospedado próprio) |
| SCA | evidência | SCA + Dependabot + SBOM no CI (A2/A25) |
| Secret scan | evidência | Gitleaks + TruffleHog bloqueantes (A1/A42/A51) |
| Fuzz | evidência | fuzz de parsers/entradas no CI (A46) |
| Pentest | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: pentest de superfície: CSP, sinks (eval/innerHTML), noopener, sub-recurso http e segredo em código |
| Mutação | evidência | mutação com break executando no CI (mutation.yml) |
| Property-based | evidência | propriedades com seed fixo (k≥5, monotonicidade, exportação) em tests/profundidade.test.js |
| Snapshot | evidência | snapshot estrutural do CSV da demo em tests/__snapshots__/ |
| Compatibilidade | evidência | matriz de versões no CI |
| Dispositivo | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: viewport, breakpoints/fluid no CSS e alvo de toque da página principal |
| Responsivo | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: viewport, breakpoints/fluid no CSS e alvo de toque da página principal |
| Offline/PWA | evidência | service worker/manifest testados |
| Migração/dados | N/A | sem banco de dados persistente |
| Backup/restore | N/A | sem dados persistentes do usuário para restaurar |
| Caos/resiliência | evidência | timeout/retry/fail-closed testados (A10/A22) |
| Observabilidade | evidência | uptime/health/log sem PII (A11/A28) |
| Aceitação/UAT | evidência | critérios e demo no README; revisão do Manoel pós-publicação |
| Regressão | evidência | suíte completa a cada push/PR no CI |
| Smoke/sanidade | evidência | uptime/smoke pós-deploy (A28) |
| Exploratório | evidência | sessão exploratória da auditoria quíntupla 14/12/2026 (frentes 1–5, cético A54) |
| i18n | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: locale pt-BR (moeda/data/fuso America/Sao_Paulo), lang e charset da página |
| Usabilidade | evidência | interface demo testável (regra 20) |
| Conformidade LGPD | evidência | THREAT-MODEL + minimização (B7/catálogo linha 29) |
| Firmware/HIL | N/A | sem firmware/hardware |

GAPs abertos nesta data: nenhum (resolução ESP-14 2026-12-23; ver seção abaixo).

## Elevação 16/12/2026

Coverage lib 97/87/100/100 com threshold 95/85/95/95, mutação Stryker no núcleo (break 70), CSV/markdown injection e datas estritas corrigidos. GAPs restantes nomeados: Pentest, Dispositivo, Responsivo, i18n.

Correção auditoria quíntupla 17/12/2026 (frente D): regressão visual real
`scripts/visual-regression.mjs` (screenshot desktop 1440x900 + tablet
768x1024 + mobile 390x844, diff de blocos contra baseline versionada em
`tests/visual-baselines/`, overflow/console reprovam, job console-check do
CI), performance budget medido `scripts/performance-budget.mjs` + teto
ratchet em `scripts/performance-budget.json` (dist 46405 bytes/gzip 23903
medidos +15%), estados carregando/vazio/erro em `tests/estados-ui.test.js`
(placeholder carregando no HTML, nenhuma resposta, importação inválida com
recuperação). Screenshots dos 3 viewports olhados: sem sobreposição/corte.

## Resolução ESP-14 QA — 2026-12-21 (ordem do Manoel: tudo integral)

Linhas GAP fechadas nesta passada: 5 (4 com teste novo executando no CI, 1 com evidência real já existente citada na linha, 0 N/A justificado por superfície inexistente). Nenhuma linha virou evidência sem teste executando ou artefato/job citado.

## Resolução ESP-14 QA — 2026-12-23 (resolução integral, frente H)

Linhas GAP fechadas nesta passada: 4 (4 com teste novo executando no CI em tests/resolucao-23-12.test.js, 0 com evidência real já existente citada na linha, 0 N/A justificado por superfície inexistente). Camadas provadas de novo nesta data: Pentest, Dispositivo, Responsivo e i18n. As menções a lacuna nas seções datadas anteriores são registro histórico superado pela resolução ESP-14 de 21/12/2026 e por esta prova de 23/12/2026; as linhas da tabela acima são o estado vigente. Nenhuma linha virou evidência sem teste executando ou artefato/job citado. Na mesma passada, forced-colors real (ESP-16) entrou na folha de acessibilidade ligada pela página, com cores de sistema, borda, padrão de linha, peso e foco visível nos seletores reais de estado, e o RUNBOOK de operação (ESP-20) foi criado em docs/RUNBOOK.md a partir do README, dos workflows, de docs/SLO.md e de docs/ROLLBACK.md.
