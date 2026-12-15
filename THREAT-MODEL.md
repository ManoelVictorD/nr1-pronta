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

## Cobertura por catálogo (A57–A64) — auditoria quíntupla 14/12/2026

Catálogo canônico de 40 ameaças (`catalogo-ameacas-prevencoes.md`): OWASP
Top10 2025/ASVS 5/API 2023/LLM 2026/Agentic 2026, MITRE ATT&CK/ATLAS, CWE
Top25, SSDF, SLSA, KEV. Cobertura declarada por catálogo e superfície,
nunca absoluta. ASVS por risco (A58); LLM/MCP onde houver IA (A59);
KEV∩inventário diário (A60 — 14/12/2026: KEV 2026.12.11 × alertas = 0);
SLSA sem release binária = N/A registrado (A61); humano com callback em
número conhecido e dupla aprovação, voz/vídeo não autenticam (A63);
resposta exercitada com tabletop registrado (A64, ver INCIDENT-RESPONSE).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 4 | Injection | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 5 | XSS | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 6 | SSRF | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 7 | Auth quebrada/credential stuffing | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 11 | Desserialização/upload/path traversal | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 12 | XXE/zip-slip | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 13 | Rate limit/custo/DoS | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 30 | Webhook replay/pagamento | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 31 | Race/TOCTOU | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 32 | DNS/domain takeover/email spoof | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 34 | Extensão editor/navegador | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 39 | Log forjado/ausente | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |


Canário de detecção (baseline A49): https://canarytokens.com/images/static/xnw1orquhv6dz8uadujjmglv9/submit.aspx — URL única deste repositório; se acessada, dispara alerta ao mantenedor. Nunca acessar para testar.

## GAP A15 — branch protection (15/12/2026)

Auditoria quíntupla 15/12/2026: `required_status_checks.enforcement_level` remoto está `off` com 0 contexts — nenhum check é obrigatório para merge, apesar do CI verde no HEAD. Correção é configuração remota do repositório (ativar required status checks com os contexts dos jobs do CI); até a re-verificação remota, A15 **não** é declarado conforme. Dono: Pôti (configuração) com verificação do coordenador.
