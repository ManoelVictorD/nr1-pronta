# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/nr1-pronta/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA, sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio
Regressão: tests/design-personalidade.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `6f27c4c` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 06) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (capacete de segurança) na folha de contato 06; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 116 elementos interativos, foco de teclado em A:Diagnóstico, overflow 0px, erros de console 0; tablet: HTTP 200, 116 elementos interativos, foco de teclado em A:Diagnóstico, overflow 0px, erros de console 0; mobile: HTTP 200, 116 elementos interativos, foco de teclado em A:Diagnóstico, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Onda G5 — classes novas (2026-12-19)

Correção das classes `wf-codeql-linguagens` e `gh-workflows-ativos` da auditoria intermediária de 2026-12-19: CodeQL em matriz com todas as linguagens presentes (`javascript-typescript`), `queries: security-extended` e `category: "/language:${{ matrix.language }}"` por linguagem, para nenhuma linguagem com código ficar sem SAST e nenhum alerta ficar sem fechamento por falta de análise. Workflow `CI` desativado manualmente reativado via API (`PUT actions/workflows/<id>/enable`, HTTP 204) antes do push; CI reativado roda neste HEAD. Scripts `format-check`/`lint-real` sem TOCTOU onde presentes: travessia por `Dirent`, symlink não seguido e leitura pelo descritor (`openSync` + `readFileSync(fd)`), sem `statSync` antes de ler (CodeQL `js/file-system-race`).

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-06 Back-end/segurança | PASSA | Matriz CodeQL cobre `javascript-typescript` com security-extended e categoria própria; race de sistema de arquivos removida sem supressão |
| AUD-08 Arsenal aplicado | PASSA | Regras incorporadas: toda linguagem presente entra na matriz CodeQL; workflow desativado é falha a corrigir na mesma passada, nunca estado aceito |
| AUD-09 Cético | PASSA | Diff conferido arquivo a arquivo contra o HEAD sincronizado; nenhum gate enfraquecido; CI@HEAD e alertas relidos ao vivo após o push |

AUD PASSA — Onda G5, 2026-12-19.

## Auditoria especializada 2026-12-19: AUD-01 design e personalidade

A captura ao vivo das Pages e a assinatura de layout apontaram par
semelhante com `idade-pronta`: semelhança 0,821, acima do limiar de
0,80. Esqueleto repetido com troca de paleta e texto reprova no AUD-01,
então a composição da primeira tela foi diferenciada a partir da
metáfora do domínio: a tela virou uma prancheta de campo do PGR: trilho lateral fixo com o roteiro numerado das etapas e as leituras de campo empilhadas (média, setores e suspensão das sanções saíram da faixa de cartões), e cada fator do questionário virou ficha de inspeção com fieldset e legenda próprios. Conteúdo, funcionalidade e
identidade foram preservados e refinados.

Re-verificação com a mesma extração de assinatura (`geo.assinatura`) e o
mesmo cálculo de semelhança: 0,821 antes e 0,151 depois
contra `idade-pronta`, e semelhança máxima de 0,151 (o próprio par) contra o
conjunto das 119 Pages, sem par novo a partir de 0,80. Evidência:
screenshots de 1440, 768 e 390 olhados com rubrica de composição,
hierarquia, sobreposição, corte e overflow; axe sem violação critical ou serious nos 3 tamanhos (resta 1 heading-order moderate preexistente), console zero e overflow zero em 1440, 768 e 390; suíte vitest completa com 62 testes verdes e regressão visual do repo nos 3 tamanhos com diff zero contra as baselines atualizadas após revisão dos screenshots.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Composição própria do domínio, semelhança com o par de 0,821 para 0,151 e máxima de 0,151 (o próprio par) no conjunto, screenshots olhados nos 3 tamanhos. |

## Onda H2 — fechamento auditoria 2026-12-19

Causa do CI vermelho no HEAD `7eaf3c3`: regressao visual divergiu
24,68%/23,18%/48,68% da baseline com overflow mobile de 6px. Causa
raiz reproduzida localmente com os mesmos numeros: baseline gravada
com a fonte local (Noto Sans) e runner com DejaVu Sans, sem fonte
deterministica no harness; o overflow era real na fonte larga
(coluna `1fr` com minimo de conteudo). Correcao: harness com fonte
deterministica DejaVu Sans (padrao dos repos irmaos), coluna mobile
`minmax(0,1fr)`, baselines regravadas apos revisao visual dos
screenshots e diff 0,00% com overflow 0 nos 3 viewports; limiar de
3% inalterado.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Screenshots desktop/mobile olhados; composicao prancheta preservada |
| AUD-03 UX/responsivo | PASSA | Overflow 0px e diff 0,00% nos 3 viewports apos a correcao |
| AUD-09 Cetico | PASSA | Numeros do CI reproduzidos local antes da correcao; gate nao enfraquecido |

AUD PASSA — Onda H2, 2026-12-19.

## Auditoria especializada 2026-12-21 05:30 -03 — Frente C (AUD-02 layout visual / A149)

Erro medido ao vivo nas Pages em 320px: overflow horizontal de 19px; nav principal até 339px (flex sem quebra) e linha da tabela até 330px (table com display:block vazando o conteúdo mínimo das colunas).
Correção de raiz na mesma passada: nav com flex-wrap e min-width:0; tabelas de resultado e inventário dentro de região rolável focável e nomeada (tabindex=0, role=region, aria-label), removido o display:block da tabela, células com overflow-wrap:anywhere e padding reduzido até 480px, inventário com largura mínima dentro da região.
Regressão nomeada pelo erro: `tests/overflow-nav-tabela-320.test.js`.
Verificação renderizada local pós-correção (build local, larguras
320/390/768/1024/1440): overflow horizontal 0px nas cinco larguras,
console sem erro novo, captura de 320px olhada como espectador.
Suíte local: vitest 69/69 testes verdes.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA (mantido) | Sem mudança de identidade nesta correção; veredito mantido da última ocorrência registrada e da base de 2026-12-21 04:40, sem reauditoria nesta frente. |
| AUD-02 Layout visual | PASSA (pós-correção) | Overflow em 320px zerado na verificação renderizada local nas cinco larguras, captura de 320px olhada; correção de raiz descrita acima, sem corte de conteúdo. |
| AUD-03 UX/navegação/responsivo | PASSA (mantido) | Responsividade em 320px restabelecida pela correção; demais itens mantidos da última ocorrência/base 04:40. |
| AUD-04 Acessibilidade/performance visual | PASSA (mantido) | Região rolável focável e nomeada quando aplicável; demais itens mantidos da última ocorrência/base 04:40. |
| AUD-05 Front-end/console | PASSA (mantido) | Console sem erro novo nas cinco larguras; suíte local verde. |
| AUD-06 Back-end/API/dados/segurança | PASSA (mantido) | Sem mudança de contrato, dado ou superfície de segurança; veredito mantido da última ocorrência/base 04:40. |
| AUD-07 Full-stack/integração | PASSA (mantido) | Fluxo principal renderizado nas cinco larguras; suíte local verde. |
| AUD-08 Arsenal/referências aplicadas | PASSA (mantido) | Cadeia referência→decisão→evidência já registrada neste documento e em `docs/DESIGN.md`; sem alteração nesta frente. |
| AUD-09 Cético independente | PASSA (mantido) | Segunda verificação: medição renderizada pós-correção confere o erro nomeado zerado; nenhum PASSA novo sem evidência nesta seção. |

### Adendo AUD-04 CLS (2026-12-21, mesma passada)

CLS interceptado desktop 0,118. Medido local servindo a interface
antes da correção: desktop 0,118, tablet 0,127, mobile 0,243 (rodapé
saltando quando o app monta após o estado carregando). Correção:
`main` com `min-height:100svh` reservando altura. CLS local
pós-correção registrado no relatório da frente; regressão em
`tests/overflow-nav-tabela-320.test.js`. AUD-04 PASSA pós-correção
neste item; demais vereditos mantidos.

## Varredura semanal 2026-12-21 — auditor a11y/performance reexercitado no HEAD

Motivo: veredito AUD-04/ESP-15/ESP-16 estava defasado (base antiga e
"mantido" na frente C, que corrigiu overflow 320px e CLS sem
reexercitar axe/budget). HEAD remoto relido antes da edição:
`2f18f44aa52dbd0087a7e7256bbdab8ea4106413`, snapshot sincronizado
(local = remoto, árvore limpa). Exercício real executado neste HEAD,
não menção:

- axe-core real (jsdom, `tests/profundidade.test.js`, regra
  color-contrast desligada porque jsdom não computa layout/cor):
  0 violações, `lang=pt-BR` conferido. Contraste/layout seguem
  cobertos pela verificação renderizada da frente C (320–1440px,
  overflow 0, CLS pós-correção registrado no adendo acima).
- Budget de performance medido (`npm run build` +
  `node scripts/performance-budget.mjs`, reprova acima do teto):
  dist 52.977 bytes (gzip 25.924) contra teto 53.366 (gzip 27.488),
  rc=0. Margem estreita (99,3% do teto bruto): ratchet não afrouxado;
  crescimento novo exige redução compensatória, nunca teto maior.
- Suíte completa vitest: 70/70 testes verdes (6 arquivos).

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-04 Acessibilidade/performance | PASSA (reexercitado 2026-12-21) | axe 0 violações + budget medido dentro do teto + CLS da frente C, tudo no HEAD `2f18f44` |
| ESP-15 Performance | PASSA | budget executável que reprova, números acima |
| ESP-16 Acessibilidade | PASSA | axe executável 0 violações no HEAD; teclado/foco da frente C mantidos |
| AUD-09 Cético | PASSA | Números reproduzidos localmente neste HEAD; nenhum gate enfraquecido, teto inalterado |
