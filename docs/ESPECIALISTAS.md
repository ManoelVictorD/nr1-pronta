# Especialistas por disciplina — nr1-pronta (A110/F93)

Vereditos ESP-01 a ESP-21 amarrados ao HEAD base `d1fd1e82995b820594b3970328b42ecabf503f5a` e ao commit de fechamento de 2026-12-17 (onda 2) que introduz este registro; o CI do novo HEAD e a reauditoria mecânica são a evidência bruta. Especialista é profissional completo da disciplina: cada veredito cita repertório, método nomeado e critério verificável executado. Veredito sem repertório/método/critério seria reprovação do próprio especialista; divergência resolve-se por evidência, nunca por média.

Domínio: riscos psicossociais NR-1 no PGR com anonimato k≥5 (PWA local multi-empresa, LGPD).

Cadeia referência → decisão → evidência desta passada: referência (arsenal de 2026-12-17, 29 referências novas 345→374, + baseline A92/A100/A101/A105/A107–A110) → decisão (vereditos por superfície abaixo, N/A só por superfície inexistente, correção na causa onde havia falha) → evidência (suíte do repo, CI do HEAD de fechamento e reauditoria `--only` zerada neste repo).

| Especialista | Veredito | Repertório → método → critério | Evidência neste repo |
|---|---|---|---|
| ESP-01 Produto/requisitos | PASSA | dor real, critérios de aceite e escopo fechado (repertório: arsenal de referências + baseline A1–A110); critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-02 Arquitetura de software | PASSA | fronteiras, contratos internos e ADR em docs/architecture.md (repertório: arsenal + baseline); critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-03 UX/UI/design system | PASSA | tokens próprios, hierarquia, personalidade do domínio, estados carregando/vazio/erro (A92/A95/A100; repertório design do arsenal 17/12); critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-04 Front-end | PASSA | console zero, estados reais e regressão visual 1440/768/390 (A39/A95); critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-05 Back-end/API | N/A — superfície inexistente: sem back-end/API (demo 100% local) | método da disciplina registrado; sem superfície, nenhum veredito inventado | — |
| ESP-06 Dados/BI | PASSA | modelagem, frescor, proveniência e qualidade do dado exibido (A86/A104); critério: gate/ferramenta real executada, reprova se falhar | inventário PGR + plano com responsável/prazo/evidência em src/lib/nr1.js |
| ESP-07 Mobile | PASSA | touch, layout 390 sem overflow e PWA quando instalável; critério: gate/ferramenta real executada, reprova se falhar | PWA instalável (manifest.webmanifest + sw.js) |
| ESP-08 Desktop | N/A — superfície inexistente: sem app desktop | método da disciplina registrado; sem superfície, nenhum veredito inventado | — |
| ESP-09 IoT/embarcado | N/A — superfície inexistente: sem hardware/firmware | método da disciplina registrado; sem superfície, nenhum veredito inventado | — |
| ESP-10 Cloud/DevOps/SRE | PASSA | CI/CD pinado por SHA, custo zero, timeout em todo job, SLO do pipeline; critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-11 Segurança ofensiva | PASSA | abuse cases e teste adversário da superfície real (docs/TESTE-ADVERSARIO.md); critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-12 Segurança defensiva/AppSec | PASSA | SAST/DAST/SCA, CodeQL, secret scan, hardening e canário A49; critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-13 Privacidade/LGPD/governança IA Aplicada | PASSA | minimização, base legal e governança quando há dado pessoal ou IA Aplicada; critério: gate/ferramenta real executada, reprova se falhar | k≥5: setor pequeno nunca expõe respondente; minimização |
| ESP-14 QA/testes todas camadas | PASSA | PASSA | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo). resolução ESP-14 2026-12-21: 5 linhas GAP da MATRIZ-TESTES fechadas (4 teste novo no CI, 1 evidência existente citada, 0 N/A por superfície); matriz sem GAP. |
| ESP-15 Performance | PASSA | budget medido que reprova no CI (A86), nunca estimativa; critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-16 Acessibilidade | PASSA | WCAG 2.1 AA, axe critical/serious = 0, teclado e label-in-name; critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-17 Código limpo/higiene | PASSA | lint + type reais que reprovam no CI, sem monolito >800 linhas, TODO com dono/prazo (A107); critério: gate/ferramenta real executada, reprova se falhar | tsc checkJs (typescript 5.9.3) no CI a partir desta passada + lint node --check |
| ESP-18 Documentação/DX | PASSA | README executável, exemplos e onboarding sem passo escondido; critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-19 Release/supply chain | PASSA | pinning com hash/SHA, SBOM, proveniência e rollback; critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-20 Observabilidade/incidente | PASSA | runbook, INCIDENT-RESPONSE e sinal observável de falha; critério: gate/ferramenta real executada, reprova se falhar | docs/AUDITORIA-ESPECIALIZADA.md + docs/MATRIZ-TESTES.md + CI do HEAD (workflows pinados, suíte e gates do repo) |
| ESP-21 Dados/ML/IA Aplicada | N/A — superfície inexistente: sem ML/IA Aplicada — regras determinísticas NR-1/PGR | método da disciplina registrado; sem superfície, nenhum veredito inventado | — |

### Matriz de cobertura do estudo — arsenal 2026-12-17 (referência → decisão → evidência)

evidence-dev/evidence (relatório como código — decisão: inventário/plano exportáveis nascem do mesmo núcleo testado), style-dictionary/terrazzo e beautiful-web-type (token/tipografia com prova visual). authelia/authelia N/A sem login real.

| Item | Contemplado | Inserido agora | N/A por superfície |
|---|---|---|---|
| Referências pertinentes do arsenal 17/12 | baseline A92/A100/A101/A105 já cobria o critério | repertório e decisão nomeados acima, por tipo de projeto | referência sem superfície neste repo, nomeada acima |
| Especialistas ESP-01 a ESP-21 | auditores AUD-01–09 e auditoria mecânica continuam intactos | esta camada adicional, sem substituir nem diminuir nenhuma auditoria | departamento sem superfície, justificado na tabela |

Evidência: CI verde no HEAD final deste fechamento, suíte local executada antes do push e reauditoria mecânica `--only` deste repo sem falha corrigível (relatório da onda 2 no programa).

## Elevação aplicada em 2026-12-18 (ESP-01–21 + catálogo de boas práticas)

Aplicado e verificado nesta passada (sem parecer aguardando decisão):
CONTRIBUTING, CODE_OF_CONDUCT, SUPPORT, templates de issue/PR, CODEOWNERS,
ADR 0001, docs/PRODUTO, PRIVACY, SLO/ROLLBACK, release fechada por tag
SemVer com SBOM + atestação (actions por SHA), concurrency nos workflows,
ZAP fail_action, npm ci --ignore-scripts, skip link + foco visível +
movimento reduzido + CSP + lang + safe-area, teclado/lint/format
executáveis, lighthouserc CWV, editorconfig/gitattributes, robots/OG
quando há UI, dicionário de dados quando há dados. Via API: vulnerability
alerts, automated security fixes, private vulnerability reporting, secret
scanning + push protection, code scanning, branch protection
anti-force/delete, topics/homepage/descrição coerentes.
Cofre AES-GCM do estado local (ESP-13).
N/A só por superfície inexistente, registrado no relatório do grupo 3.

## Onda G5 — classes novas (2026-12-19)

Correção das classes `wf-codeql-linguagens` e `gh-workflows-ativos` da auditoria intermediária de 2026-12-19: CodeQL em matriz com todas as linguagens presentes (`javascript-typescript`), `queries: security-extended` e `category: "/language:${{ matrix.language }}"` por linguagem, para nenhuma linguagem com código ficar sem SAST e nenhum alerta ficar sem fechamento por falta de análise. Workflow `CI` desativado manualmente reativado via API (`PUT actions/workflows/<id>/enable`, HTTP 204) antes do push; CI reativado roda neste HEAD. Scripts `format-check`/`lint-real` sem TOCTOU onde presentes: travessia por `Dirent`, symlink não seguido e leitura pelo descritor (`openSync` + `readFileSync(fd)`), sem `statSync` antes de ler (CodeQL `js/file-system-race`).

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-06 Back-end/segurança | PASSA | Matriz CodeQL cobre `javascript-typescript` com security-extended e categoria própria; race de sistema de arquivos removida sem supressão |
| AUD-08 Arsenal aplicado | PASSA | Regras incorporadas: toda linguagem presente entra na matriz CodeQL; workflow desativado é falha a corrigir na mesma passada, nunca estado aceito |
| AUD-09 Cético | PASSA | Diff conferido arquivo a arquivo contra o HEAD sincronizado; nenhum gate enfraquecido; CI@HEAD e alertas relidos ao vivo após o push |

AUD PASSA — Onda G5, 2026-12-19.

## Adendo varredura semanal 2026-12-21 — ESP-15/ESP-16 reexercitados

Vereditos ESP-15/ESP-16 acima estavam amarrados a base antiga; foram
reexercitados no HEAD remoto `2f18f44aa52dbd0087a7e7256bbdab8ea4106413`
(relido antes da edição, snapshot sincronizado): axe-core 0 violações
(`tests/profundidade.test.js`), budget medido dist 52.977 bytes
(gzip 25.924) contra teto 53.366 (gzip 27.488) com rc=0, suíte
70/70. ESP-15 PASSA e ESP-16 PASSA neste HEAD; detalhe em
`docs/AUDITORIA-ESPECIALIZADA.md` (seção varredura semanal 2026-12-21).

## ESP-01 Produto: passada de 26/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `8a5876c76c8d11000d018ae4fa62b5ea7095126a` e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 26/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão, pré-mortem com 5 causas com mitigação, sinal ou decisão e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com importância, evidência, teste do quadrante importante sem evidência e decisão registrada, e mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição testável. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto, passada de 29/12/2026

Base relida no remoto antes da edição: `ea19a1f7f2ab` (`ea19a1f7f2abbb1bce1594fd520f6cec11593b50`). Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: teste de porta falsa com funcionalidade candidata específica deste produto, ponto de entrada honesto, hipótese e limiar de decisão definidos antes da exposição, registro do resultado declarado como não executado até a janela rodar e retirada da porta ao fim da janela; e sensibilidade de preço de Van Westendorp com conceito precificado e unidade de cobrança declarados antes da coleta, perfil e amostra alvo como estimativa, as quatro perguntas abertas, critério para resposta inválida fora das curvas, curvas acumuladas e faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal, com ponto de indiferença e ponto ótimo somente como referência de percepção e decisão cruzada com custo, margem e teste real de compra. Nenhum número, demanda, amostra ou preço inventado como fato; estimativa declarada como estimativa e coleta não executada registrada como tal. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada ESP-08 a ESP-14 de 29/12/2026, base `a58fbe36dcbc6623cb8be7a390e93660caec2d5b`

Diagnóstico anônimo de riscos psicossociais por setor, com k maior ou
igual a 5, inventário no formato do PGR e plano de ação, tudo local.

| Disciplina | Veredito | Prova |
| --- | --- | --- |
| ESP-08 desktop | N/A | docs/DESKTOP.md é molde, não aplicativo; sem Electron, sem recurso experimental, Blink ou preload. |
| ESP-09 IoT | N/A | Sem firmware e sem dispositivo. |
| ESP-10 cloud e SRE | N/A | Roda no aparelho com 0 processos de servidor; decisão em docs/SLO.md e, sem Kubernetes, sem PodDisruptionBudget. |
| ESP-11 ofensiva | N/A | Sem servidor HTTP, sem parâmetro de consulta, corpo ou cookie e sem limite de uso único disputado em paralelo. |
| ESP-12 defensiva e AppSec | PASSA | Dois escopos provados em tests/esp08-14-2026-12-29.test.js: o agregado da empresa A só contém os setores dela e o da B só os dela, na lista e na exportação. Integridade da versão publicada, SSDF PS.2, pelo SBOM SPDX atestado da release por tag, conferível com `gh attestation verify sbom.spdx.json --repo ManoelVictorD/nr1-pronta`. |
| ESP-13 privacidade e LGPD | PASSA | Prazo do diagnóstico local, eliminação, supressão de grupo pequeno e análise de impacto no PRIVACY.md, artigos 15, 16, 5 XVII e 38. |
| ESP-14 QA | PASSA | Caso de uso do diagnóstico ao plano nos três fluxos e adivinhação de erro na fronteira do k e em nota fora da escala, no arquivo novo. |

## ESP-15 a ESP-21 (2026-12-30)

Diagnostico psicossocial sem imagem de conteudo: img, picture, fundo
raster e new Image buscados, nada na pagina, ESP-15 N/A nomeado.
ESP-16 aplicado nas quatro rotas, Diagnostico anonimo, Inventario de
riscos, Plano de acao e Fontes e limites, titulo por rota sem nome de
empresa nem de quem respondeu. O registro do service worker e o
except do check-links ganharam justificativa escrita, captura vazia
zerada (ESP-17). Criado .env.example com navegador, raiz da QA e
sinal de CI, sem valor real, e o .gitignore ja protegia variantes com
excecao do exemplo (ESP-18). ESP-19 ja estava correto, revisao de
dependencia so em pull_request bloqueando severidade alta, SHA
completo. ESP-20 no SLO trata de grupo pequeno exposto e media que
identifica setor. ESP-21 N/A: media e matriz de priorizacao por
regra, sem treino nem modelo na busca executada.

## ESP-01 Produto, passada de 02/01/2027

Base relida no remoto antes da edição: `f779bfa3bc10` (`f779bfa3bc10ec7202a0ca9c7a33f7ce258738ff`). Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, com as cinco práticas que faltavam para fechar as 14 práticas ESP-01: análise conjunta de escolha com atributos e níveis do produto real, proibição declarada, hipótese registrada antes da coleta e leitura por utilidades parciais só depois dela, sem coleta afirmada; priorização MoSCoW por prazo fixo com data nomeada, repartição de esforço declarada como estimativa e exclusões registradas; pontuação RICE das iniciativas candidatas com alcance declarado como estimativa de planejamento, impacto na escala fixa, confiança por evidência, esforço em pessoas-mês, relatório executivo de uma página com os fatores críticos e as ações vencendo no topo e limiar de corte de 300 pontos; OKR do ciclo primeiro trimestre de 2027 com objetivo de empresa identifica, avalia e controla fatores psicossociais no PGR sem expor quem respondeu, com plano acompanhado até a evidência, três resultados-chave com partida verificável no estado atual, meta e evidência; e mapeamento de histórias do usuário (story mapping, A206) da pessoa que vive o produto, de descobrir que a NR-1 passou a exigir fatores psicossociais no PGR até ter inventário, plano com dono e prazo e evidência para mostrar, sem expor ninguém, com espinha dorsal de passos em verbo, detalhes pendurados por prioridade, cortes de entrega que atravessam a jornada e lacuna nomeada. Nenhum número de cliente, demanda ou uso afirmado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.
