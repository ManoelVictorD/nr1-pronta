# Produto — NR1 Pronta

NR-1 riscos psicossociais no PGR (Portaria MTE 1.419/2024): diagnóstico anônimo por setor com k≥5 (LGPD), inventário de riscos e plano de ação com responsável e prazo — demo local multi-empresa, gratuito pt-BR. Não substitui o profissional de SST.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: práticas vigentes (passada de 26/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros afirmada.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| empresa demo para começar sem dado real | liberação | mantenedor | remover quando o primeiro uso guiado dispensar a demo | demo e empresa criada seguem o mesmo fluxo anônimo |
| exportações Markdown, CSV e JSON do agregado | ops | mantenedor | sem remoção, são a saída para o PGR revisada a cada formato | exportado só com médias de grupos k maior ou igual a 5 |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): diagnósticos de riscos psicossociais por setor concluídos com anonimato k maior ou igual a 5, inventário no formato do PGR e plano de ação com responsável e prazo. Definição registrada sem telemetria coletada hoje; medição local, sem inventar dado.

Oportunidades a partir da dor real:
- PME sem SESMT não sabe por onde começar o PGR psicossocial
- setor pequeno identifica quem respondeu e mata a sinceridade
- média geral permite deduzir o setor suprimido
- diagnóstico sem plano vira papel sem responsável nem prazo

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| questionário anônimo por setor com k maior ou igual a 5 e anti-diferenciação | adotada | anonimato provado por teste, não prometido |
| planilha com nome e resposta individual | descartada | expõe quem respondeu e quebra a LGPD do desenho |
| software pago por crédito como único caminho | descartada | é a barreira que o produto gratuito remove |

Hipótese e teste de suposição com limiar antes de construir: anonimato provado por supressão de grupo pequeno faz a PME começar o diagnóstico sem expor ninguém. Teste: setor com menos de 5 respostas de exemplo; limiar hipotético de nenhuma média, contagem ou distribuição exibida. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética com 2 itens por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| grupo com menos de 5 respostas suprimido inteiro | obrigatória | anonimato é a promessa central |
| sem nome, sem e-mail e sem texto livre no questionário | obrigatória | identificador coletado anula o desenho |
| inventário de riscos no formato do PGR | desempenho | quanto mais perto do PGR, menos retrabalho |
| plano de ação com responsável, prazo, status e evidência | desempenho | diagnóstico sem plano não muda nada |
| média geral suprimida com qualquer setor pequeno | atrativa | fecha a dedução do grupo suprimido |
| importação que revalida o k do agregado | atrativa | agregado forjado com n menor que 5 é recusado |
| tema visual do relatório | indiferente | não decide o PGR; justificativa registrada |
| estatística decorativa por empresa demo | indiferente | ajuda pouco; mantida só com custo baixo |
| ranking de setores com grupo pequeno | reversa | identificaria o grupo suprimido; recusado |
| coleta de resposta identificada para detalhe | reversa | quebra o anonimato; recusada |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa de 1 a 10, sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| guia de leitura do setor suprimido para o gestor | 9 | 1 | 9,00 |
| roteiro de coleta para atingir 5 respostas por setor | 8 | 1 | 8,00 |
| modelo de evidência do plano de ação por classe de risco | 6 | 2 | 3,00 |
| comparação de ciclos só com agregados válidos | 5 | 2 | 2,50 |
| resumo para o profissional de SST revisar | 4 | 2 | 2,00 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono:

- Causa: gestor tenta identificar quem respondeu pelo setor pequeno. Resposta: mitigação: supressão inteira e anti-diferenciação testadas; dono: mantenedor.
- Causa: PME trata a demo como parecer de SST. Resposta: mitigação: aviso explícito de que não substitui o profissional habilitado; dono: mantenedor.
- Causa: prazo de sanção muda e o texto fica velho. Resposta: sinal precoce: fontes com data no README; decisão: atualizar fonte e data na mesma passada; dono: mantenedor.
- Causa: setor nunca atinge 5 respostas e o diagnóstico trava. Resposta: mitigação: roteiro de coleta e leitura do suprimido; dono: mantenedor.
- Causa: exportação carrega resposta individual por engano. Resposta: sinal precoce: teste de exportação só agregada; decisão: corrigir e retestar na mesma passada; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro; opinião sem observação conta como ausência de evidência.

| Suposição | Tipo | Importância | Evidência | Teste do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| PME quer começar grátis antes de contratar software pago | desejabilidade | alta | baixa | tarefa de montar diagnóstico demo até o plano | perseverar se concluir sem ajuda; pivotar o guia se travar |
| trabalhador responde sincero com anonimato provado | desejabilidade | alta | baixa | observar dúvida sobre identificação no questionário de exemplo | perseverar anônimo; reforçar explicação se houver medo |
| k maior ou igual a 5 basta para o setor típico da PME | viabilidade | alta | baixa | setores de exemplo com tamanhos variados | perseverar; orientar agrupamento se travar |
| inventário gerado serve de base para o profissional de SST | viabilidade | média | baixa | revisão do formato contra o capítulo da NR-1 citado | perseverar; ajustar formato com a fonte |
| plano com prazo por classe é seguido sem cobrança externa | desejabilidade | média | baixa | acompanhar status no exemplo ao longo do uso local | perseverar; simplificar status se abandonar |
| manutenção das fontes normativas cabe em passada curta | factibilidade | média | média | atualizar uma fonte com data e medir o esforço | perseverar se o ciclo for curto |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: diagnósticos de riscos psicossociais por setor concluídos com anonimato k maior ou igual a 5, inventário no formato do PGR e plano de ação com responsável e prazo.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| gestor da PME | começa o diagnóstico sem expor quem respondeu | guia do setor suprimido | a supressão é entendida como proteção |
| trabalhador | responde só setor e frequência, sem se identificar | questionário sem identificador | o desenho anônimo gera sinceridade |
| profissional de SST | revisa inventário e plano em vez de partir do zero | resumo para revisão | o formato serve de base |
| mantenedor | atualiza fonte normativa com data a cada mudança | fontes datadas no README | o ciclo de atualização é curto |

## Teste de porta falsa e sensibilidade de preço, 29/12/2026

### Teste de porta falsa

A candidata desta rodada: comparativo entre dois ciclos de diagnóstico anônimo por setor, mostrando a evolução do risco psicossocial sem expor setor pequeno. Ela ainda não existe e não tem demanda provada. Se a janela for aberta, a porta aparece em inventário de riscos no formato do PGR, onde o plano de ação com responsável e prazo fica acompanhado, onde a necessidade se apresenta no uso real, com texto que sugere a possibilidade sem prometer entrega. A hipótese registrada antes da exposição: quem fez o primeiro diagnóstico quer provar, no ciclo seguinte, se o plano de ação mexeu no risco. O limiar também fica fechado antes: construir somente se, numa janela de 21 dias, os pedidos de aviso forem pelo menos 20 e superarem metade dos cliques registrados. Expostos, cliques e pedidos de aviso são contados durante a janela e escritos aqui antes de qualquer decisão de construir. Quem clicar encontra aviso honesto de que a funcionalidade ainda não existe, pode deixar pedido de aviso se quiser, não paga nada por algo inexistente e não entrega dado além desse pedido. Estado em 29/12/2026: teste não executado, sem contagem alguma afirmada. Ao fim da janela, retira-se a porta do ponto de exposição, tenha a funcionalidade sido construída ou não.

### Sensibilidade de preço de Van Westendorp

Antes de coletar qualquer resposta, o conceito precificado fica declarado: versão para PME com vários ciclos de diagnóstico guardados, inventário e plano de ação exportáveis para o profissional de SST revisar. Unidade de cobrança: reais por mês, por empresa com diagnóstico anônimo por setor ativo. Quem responde: gestor de RH, dono de PME e profissional de SST que organizam riscos psicossociais no PGR. Amostra alvo, como estimativa de planejamento e não como fato: estimativa de planejamento: 25 respostas válidas antes de ler qualquer faixa. As quatro perguntas abertas são: a que preço esse conceito seria barato demais, a ponto de duvidar da qualidade; a que preço seria barato; a que preço seria caro; a que preço seria caro demais para considerar. Quem responder fora da ordem crescente entre as quatro tem a resposta contada como inválida, com o motivo registrado, e ela fica fora das curvas por critério declarado antes da coleta. Das respostas válidas saem as curvas acumuladas; a faixa aceitável fica entre o ponto de barateza marginal e o ponto de encarecimento marginal, e o ponto de indiferença e o ponto ótimo servem somente de referência de percepção, sem provar demanda. Preço publicado, se houver, nasce do cruzamento dessa faixa com custo, margem e teste real de compra. Estado em 29/12/2026: coleta não executada, nenhum preço afirmado; inválidas, curvas, pontos e decisão entram aqui quando a coleta acontecer.
