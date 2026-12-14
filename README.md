# NR1 Pronta

**Riscos psicossociais no PGR sem expor ninguém** — diagnóstico anônimo por setor com **k ≥ 5** (LGPD), inventário de riscos no formato do PGR e plano de ação com responsável, prazo, status e evidência. Gratuito, em pt-BR, demo SaaS multi-empresa **100% local**: nada sai do aparelho e nenhuma resposta identifica quem respondeu.

> ⚠️ **Não substitui o profissional de SST** nem é parecer jurídico. É a organização do processo e da evidência para a PME começar — a avaliação e o PGR exigem profissional habilitado.

**Demo:** https://manoelvictord.github.io/nr1-pronta/

## A dor

Desde **26/05/2026** a NR-1 (Portaria MTE nº 1.419/2024) obriga identificar, avaliar e controlar **fatores de risco psicossociais** relacionados ao trabalho no Programa de Gerenciamento de Riscos (PGR). O STF (ADPF 1316) suspendeu só as **sanções** de cinco itens — 90 dias em 25/06/2026, prorrogados por mais 90 em 24/09/2026 — e esse prazo vence **por volta de 23/12/2026**. A obrigação nunca foi suspensa: a fiscalização pode verificar o PGR e as ações trabalhistas seguem. A PME sem SESMT próprio não sabe por onde começar, e o que existe é software pago por crédito/mensalidade. O NR1 Pronta é o começo gratuito, aberto e anônimo por desenho.

## Como usar

1. Escolha (ou crie) uma **empresa demo**.
2. Cada trabalhador responde ao **questionário anônimo**: só o setor e a frequência (1 = nunca … 5 = sempre) em 20 afirmações de 10 fatores (carga, jornada, autonomia, papel, relações/liderança, assédio/violência, reconhecimento, mudanças/insegurança, ambiente, equilíbrio trabalho–vida). Sem nome, sem e-mail, sem texto livre.
3. Veja o **resultado por setor** — só aparece com **5 ou mais respostas** no grupo (k ≥ 5). Grupo menor fica suprimido inteiro, e a média geral também é suprimida enquanto houver setor pequeno (senão daria para deduzir o grupo).
4. Abra o **inventário de riscos**: fatores moderados ou acima, nível = probabilidade (da média de exposição) × gravidade, medida de controle sugerida.
5. Gere o **plano de ação**: responsável, prazo (sugerido por classe: crítico 15 dias, alto 30, moderado 60), status e evidência.
6. **Exporte** o relatório para o PGR (Markdown), o inventário (CSV) ou o agregado (JSON) — o arquivo leva só médias de grupos k ≥ 5 e o plano, nunca resposta individual.

Tudo roda no navegador (PWA offline). Os dados demo ficam no `localStorage` do aparelho.

## Anonimato provado, não prometido

- Resposta guarda **só setor + notas**; campo identificador que chegue junto é descartado na entrada.
- Grupo com **menos de 5** respostas: suprimido sem média, sem contagem, sem distribuição.
- **Anti-diferenciação:** média geral suprimida com qualquer setor pequeno.
- Exportação **só agregada**; importação **revalida o k** (agregado forjado com n < 5 é recusado).
- Tudo isso é **teste automatizado + fuzz de 2000 iterações** no CI, não texto de marketing.

## Fontes (com data)

- Portaria MTE nº 1.419/2024 — capítulo 1.5 da NR-1, riscos psicossociais no PGR, vigência desde 26/05/2026.
- STF, ADPF 1316 — suspensão das sanções: 90 dias em 25/06/2026 + 90 em 24/09/2026, vencendo por volta de 23/12/2026.
- LGPD (Lei nº 13.709/2018) — base do desenho anônimo k ≥ 5.
- **A verificar:** guia oficial do MTE sobre riscos psicossociais e o texto vigente da NR-1 antes de fechar o PGR — este app não reproduz a norma inteira.

## Limites honestos

- Questionário de **triagem organizacional**: não é instrumento clínico nem diagnóstico de pessoa.
- Médias e matriz são **heurística de priorização**, não laudo.
- Multi-empresa é **demo local** (sem servidor, sem login real, sem sincronização).
- Não substitui o profissional de SST nem a avaliação no local de trabalho.

## Desenvolvimento

```bash
npm ci
npm test        # 40+ testes (anonimato k≥5, matriz, inventário, plano, import/export)
npm run fuzz    # 2000 iterações hostis provando o k ≥ 5
npm run build   # Vite → dist/
```

Segurança: ver [SECURITY.md](SECURITY.md) e [THREAT-MODEL.md](THREAT-MODEL.md). Licença MIT.

- **Canary token (A49):** geração tentada em 14/12/2026 (canarytokens.com, 3 tentativas) — a rota externa travou sem retornar token; ressalva registrada no THREAT-MODEL.md para plantar na próxima passada.


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).


Canário de detecção (baseline A49): https://canarytokens.com/images/static/xnw1orquhv6dz8uadujjmglv9/submit.aspx — URL única deste repositório; se acessada, dispara alerta ao mantenedor. Nunca acessar para testar.
