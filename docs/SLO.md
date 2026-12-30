# SLO e recuperação — NR1 Pronta

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Capacidade local do diagnóstico (29/12/2026)

Demo multi-empresa que roda no aparelho: 0 processos de servidor, 0
conexões e o estado guardado cifrado no armazenamento local. A demanda
é a de uma PME lançando respostas por setor, sem cálculo por
requisição nem fila; margem de pico, perda de instância e orçamento de
interrupção de pods não têm superfície, porque não há instância nem
Kubernetes. O limite que importa é o anonimato, com grupo mínimo de 5.
Revisar se virar serviço hospedado com conta por empresa.

## Quando chamar uma pessoa (ESP-20, 2026-12-30)

Chame uma pessoa se algum resultado expuser grupo com menos de cinco
respostas, a media permitir deduzir setor pequeno ou o plano sair
sem responsavel em empresa que ja esta usando o diagnostico, com
correcao possivel na hora, como retirar a versao do ar e avisar quem
baixou. Urgencia, acao ao alcance e risco visivel ao anonimato
precisam coexistir. Duvida de interpretacao da norma, sem exposicao,
entra na revisao de fontes, nao em chamado.
