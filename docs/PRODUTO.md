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

## Escolha, prazo, pontuação, metas e jornada, 02/01/2027

### Análise conjunta de escolha

Decisão que esta análise sustenta: montar o diagnóstico de riscos psicossociais mantido sem adivinhar o que a PME e o profissional de SST valorizam entre anonimato provado, inventário pronto para o PGR e acompanhamento do plano. Em vez de perguntar atributo por atributo, a pessoa escolhe entre perfis completos combinados, e a troca aceita em cada escolha revela o peso de cada atributo.
Quem escolhe: dono de PME sem SESMT próprio e profissional de SST que precisam começar o PGR com fatores psicossociais sem expor nenhum trabalhador. Só entra na amostra quem vive a situação descrita, com triagem registrada junto das respostas.
Atributos e níveis, tirados do produto real e das candidatas registradas neste documento:

- anonimato do diagnóstico: resultado só por setor com k maior ou igual a 5 e média geral suprimida com setor pequeno; ou resultado por setor sem mínimo; ou resposta identificada.
- profundidade do questionário: 20 afirmações em 10 fatores com frequência de 1 a 5; ou questionário curto de triagem; ou formulário livre de texto.
- saída para o PGR: inventário de riscos e plano de ação com responsável, prazo, status e evidência; ou só gráfico de resultado; ou só lista de fatores.
- forma de uso: PWA local sem servidor e sem login, com exportação agregada; ou serviço hospedado com conta; ou planilha manual.
- preço por empresa atendida: menor, intermediário ou maior dentro da faixa que a coleta de sensibilidade de preço indicar, sem valor fechado antes dela.

Proibição declarada antes de montar os perfis: nenhum perfil mostra média de grupo com menos de 5 respostas, guarda nome, e-mail ou texto livre de quem respondeu, ou apresenta a triagem como laudo clínico ou parecer jurídico. Combinação proibida não entra em perfil nenhum, nem para testar limite.
Tarefa de escolha: em cada tarefa, dois ou três perfis completos lado a lado, mais a opção de não escolher nenhum. Estimativa de planejamento: 10 tarefas por pessoa, ordem dos perfis variando entre pessoas e perfil repetido de conferência no meio, sem aviso.
Hipótese declarada antes da coleta: anonimato provado por teste pesa mais que relatório bonito, e plano com responsável e prazo é obrigação para o inventário não virar papel esquecido. Hipótese é aposta registrada, não resultado.
Amostra alvo: estimativa de planejamento de 20 pessoas válidas do perfil acima, antes de ler qualquer utilidade. Não é contagem de gente já ouvida.
Leitura, só depois da coleta: utilidades parciais por nível e importância relativa de cada atributo, com a incerteza declarada ao lado. Simulação de perfil novo só dentro dos níveis testados, nunca extrapolando nível que ninguém escolheu. A decisão final cruza utilidade e importância com o custo de construir e manter cada nível e com teste real de uso ou de compra, porque escolha declarada em tarefa não é compra.
Registro: análise não executada até 02/01/2027, sem coleta, sem respondente e sem utilidade calculada. Nenhum número de demanda, preferência ou preço é afirmado aqui. Quando a coleta rodar, amostra real, tarefas aplicadas, utilidades parciais, importância relativa, simulações dentro dos níveis testados e a decisão tomada entram nesta seção, e a hipótese acima é conferida contra o resultado.

### Priorização MoSCoW por prazo fixo

Prazo fechado nomeado: a versão para a PME começar o PGR fechada em quatro semanas contadas da abertura do ciclo, com a obrigação da NR-1 já vigente desde 26/05/2026. A data não se move quando o trabalho aperta; quem cede é o escopo, rebaixando ou cortando requisito pelas categorias abaixo. Nenhuma data de cliente, demanda, usuário, métrica ou preço é afirmada como fato: o marco é do próprio produto e a classificação vale para esse prazo.
Repartição do esforço do prazo, como estimativa de planejamento: Must Have com 55 por cento, no teto de sessenta por cento ou abaixo dele; Should Have com 25 por cento; Could Have com 20 por cento, em torno de vinte por cento como contingência que absorve atraso sem tocar no núcleo. Must Have só entra quando, sem o item, a entrega perde o sentido ou fica ilegal, insegura ou inviável.

#### Must Have, sem o qual a entrega não sai neste prazo

- questionário anônimo só com setor e frequência nas 20 afirmações dos 10 fatores: campo identificador destruiria a confiança de quem responde sobre assédio e carga.
- resultado por setor só com 5 ou mais respostas, com a média geral suprimida enquanto houver setor pequeno: sem a trava anti-diferenciação, o grupo pequeno é deduzido pela conta inversa.
- inventário de riscos com nível por probabilidade e gravidade e medida de controle sugerida: sem inventário no formato do PGR, o diagnóstico não entra no documento exigido.

#### Should Have, importante e cortável se o prazo apertar

- plano de ação com responsável, prazo por classe de risco, status e evidência: risco nomeado sem dono e sem data não sai do papel na fiscalização.
- exportação do relatório para o PGR, do inventário em CSV e do agregado em JSON, só com grupos k maior ou igual a 5: o arquivo que sai precisa carregar a mesma proteção da tela.

#### Could Have, contingência em torno de vinte por cento do esforço

- comparação entre setores grandes e evolução entre coletas: mostra onde a intervenção funcionou, depois do primeiro ciclo fechado.
- lembrete de plano vencendo com a evidência pedida: ajuda a não deixar ação crítica passar dos 15 dias, com folga no prazo.

#### Won't Have this time, exclusão registrada para este prazo

- diagnóstico clínico, triagem de pessoa ou recomendação de tratamento: o instrumento é organizacional; saúde de pessoa é com profissional habilitado.
- identificação de quem respondeu para cobrança ou retaliação: expor respondente é o oposto do desenho e inviabiliza qualquer coleta honesta.

Item novo que aparecer no meio do prazo entra na fila e não empurra a data: quem cede é o escopo, nunca o prazo nomeado acima. Mudança de categoria só com registro datado nesta seção e motivo escrito, para a exclusão registrada não voltar por conversa informal.

### Pontuação RICE das iniciativas candidatas

A obrigação está vigente e a PME não sabe por onde começar, com medo de expor a própria equipe. As candidatas foram ordenadas por começar certo, sem quebrar o anonimato no caminho.

Período nomeado: primeiro trimestre de 2027. Alcance em empresas começando o diagnóstico estimadas no cenário de planejamento: número declarado como estimativa de planejamento para comparar candidatas, nunca métrica de usuário, demanda ou receita afirmada como fato, porque não há medição de uso registrada neste documento. Impacto por pessoa na escala fixa de 3 maciço, 2 alto, 1 médio, 0,5 baixo e 0,25 mínimo. Confiança em 100, 80 ou 50 por cento conforme a evidência da estimativa. Esforço total de produto, design e engenharia em pessoas-mês, com mínimo de meio mês. Fórmula refeita em cada linha: pontuação igual a alcance vezes impacto vezes confiança, dividido pelo esforço.

| Iniciativa candidata | Alcance estimado | Impacto | Confiança | Esforço em pessoas-mês | Pontuação RICE |
|---|---|---|---|---|---|
| relatório executivo de uma página com os fatores críticos e as ações vencendo | 650 | 1 | 80 por cento | 0,5 | 1040 |
| acompanhamento do plano de ação com vencimento, evidência e histórico por ação | 700 | 2 | 80 por cento | 1,5 | 746,7 |
| importação da estrutura de setores por CSV com conferência do tamanho de cada grupo | 600 | 1 | 80 por cento | 1 | 480 |
| questionário acessível com áudio e fonte grande para baixa escolaridade | 550 | 2 | 50 por cento | 1,5 | 366,7 |
| segunda coleta comparável com o mesmo desenho anônimo e evolução por fator | 500 | 2 | 50 por cento | 1,5 | 333,3 |

Motivo de cada estimativa, na mesma ordem da tabela:

- relatório executivo de uma página com os fatores críticos e as ações vencendo: dono de PME decide em uma página, não em quarenta de anexo.
- acompanhamento do plano de ação com vencimento, evidência e histórico por ação: plano sem acompanhamento morre depois da primeira exportação para o PGR.
- importação da estrutura de setores por CSV com conferência do tamanho de cada grupo: setor cadastrado errado quebra o k antes da primeira resposta.
- questionário acessível com áudio e fonte grande para baixa escolaridade: quem mais sofre o risco psicossocial é quem menos lê formulário longo.
- segunda coleta comparável com o mesmo desenho anônimo e evolução por fator: sem repetir a medida, ninguém prova que a intervenção funcionou.

Ordenação resultante: 1º relatório executivo de uma página com os fatores críticos e as ações vencendo (1040); 2º acompanhamento do plano de ação com vencimento, evidência e histórico por ação (746,7); 3º importação da estrutura de setores por CSV com conferência do tamanho de cada grupo (480); 4º questionário acessível com áudio e fonte grande para baixa escolaridade (366,7); 5º segunda coleta comparável com o mesmo desenho anônimo e evolução por fator (333,3). Limiar de corte deste ciclo: pontuação de 300 ou mais entra no próximo ciclo, o que seleciona 5 de 5 candidatas; abaixo do limiar, a iniciativa fica na fila e só sobe com estimativa nova registrada. A ordem não é regra rígida diante de dependência obrigatória ou item indispensável: item fora da ordem exige motivo escrito e datado nesta seção, e a tabela é reavaliada quando qualquer estimativa mudar.

### OKR do ciclo

O rumo do ciclo é a PME começar o PGR com evidência defensável e nenhum trabalhador exposto. Relatório completo com grupo pequeno dedutível reprova o objetivo inteiro.

Ciclo declarado: primeiro trimestre de 2027. Objetivo qualitativo: empresa identifica, avalia e controla fatores psicossociais no PGR sem expor quem respondeu, com plano acompanhado até a evidência.
Resultados-chave mensuráveis, cada um com valor de partida verificável no estado atual do produto, meta do ciclo e evidência fácil de conferir. Nenhum cliente, demanda ou métrica de uso é inventado como fato: partida é o que o repositório mostra hoje e meta é compromisso de produto, não promessa a terceiro.

- Resultado-chave 1: grupos pequenos suprimidos sem média, sem contagem e sem distribuição. Partida: trava k maior ou igual a 5 com anti-diferenciação e fuzz de 2000 iterações no CI. Meta: 0 vazamentos de grupo pequeno nas 2000 iterações e nos cenários nomeados. Evidência: relatório do fuzz e dos testes de anonimato no CI.
- Resultado-chave 2: fatores com inventário, medida sugerida e plano quando o nível pedir. Partida: 10 fatores e 20 afirmações no questionário atual. Meta: 10 de 10 fatores com o caminho completo provado em cenário. Evidência: cenários versionados do questionário ao plano exportado.
- Resultado-chave 3: exportações só com agregados de grupos grandes e plano, sem resposta individual. Partida: 3 formatos de exportação, relatório Markdown, inventário CSV e agregado JSON. Meta: 3 de 3 formatos conferidos campo a campo contra a regra do k. Evidência: arquivos exportados dos cenários inspecionados em teste.

Conferência ao longo do ciclo registrada e datada nesta seção, sem transformar a lista em lista de tarefas: resultado-chave descreve resultado, não atividade. Ao fim do ciclo, nota de 0 a 1 por resultado a partir da evidência, com média em torno de 0,6 a 0,7 tratada como sinal de ambição saudável e nota cheia repetida tratada como meta pouco ambiciosa para o ciclo seguinte. A nota nunca avalia pessoa.

### Mapeamento de histórias do usuário (story mapping, A206)

Pessoa da história: dona de uma PME de 40 pessoas, sem SESMT, com a fiscalização podendo pedir o PGR. Começo nomeado: descobrir que a NR-1 passou a exigir fatores psicossociais no PGR. Fim nomeado: ter inventário, plano com dono e prazo e evidência para mostrar, sem expor ninguém. A espinha dorsal abaixo conta os passos na ordem em que a pessoa os vive, da esquerda para a direita, cada passo com frase curta de verbo e não nome de funcionalidade. Os detalhes pendurados em cada passo vão de cima para baixo, do indispensável ao refinamento, e os cortes horizontais formam fatias de entrega que atravessam a jornada inteira em vez de entregar uma parte perfeita com o resto faltando.

1. Montar a empresa e os setores:
   - cadastrar setores pensando no tamanho de cada grupo.
   - entender o mínimo de 5 respostas por resultado.
2. Coletar sem identificar:
   - trabalhador responde só setor e frequência.
   - nenhum nome, e-mail ou texto livre entra.
3. Ler o resultado por setor:
   - ver só grupos com 5 ou mais respostas.
   - entender a média geral suprimida com setor pequeno.
4. Transformar em inventário e plano:
   - abrir os fatores moderados ou acima com nível e medida.
   - nomear responsável, prazo e evidência de cada ação.
5. Exportar e acompanhar:
   - levar relatório, inventário e agregado só com grupos grandes.
   - voltar para cobrar ação vencendo e registrar a evidência.

Cortes de entrega, do esqueleto que anda ao refinamento:
- Esqueleto que anda: coletar anônimo, ver o resultado de um setor grande e gerar o inventário.
- Fatia seguinte: plano de ação com responsável e prazo e as três exportações protegidas.
- Fatia posterior: acompanhamento de vencimento, segunda coleta comparável e questionário acessível.

Lacuna nomeada no mapa: o plano ainda não cobra vencimento sozinho; ação crítica de 15 dias pode passar sem ninguém ser avisado. Lacuna escrita é trabalho visível na fila, nunca passo escondido da jornada. Quando um passo mudar de lugar ou uma fatia for cortada, o mapa é atualizado nesta seção com data e motivo, e a fatia entregue continua atravessando a história do começo ao fim.
