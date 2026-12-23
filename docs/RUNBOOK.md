# Runbook de operacao: NR1 Pronta

Procedimento derivado do README, dos workflows em `.github/workflows/`
e de `docs/SLO.md` e `docs/ROLLBACK.md` deste repositorio. Nada aqui
foi inventado: sem endpoint, contato ou etapa que o repositorio nao
tenha.

## Escopo

Diagnostico anonimo de riscos psicossociais por setor, com k maior
ou igual a 5, inventario de riscos no formato do PGR e plano de
acao. Demo 100% local publicada no GitHub Pages: nada sai do
aparelho e nenhuma resposta identifica quem respondeu. Nao
substitui o profissional de SST nem e parecer juridico.

## Subida local

Comandos do README, na raiz do repositorio:

```bash
npm ci
npm test
npm run dev
```

`npm test` roda a suite, incluindo o anonimato k maior ou igual a
5, e `npm run fuzz` roda as iteracoes hostis que provam o k. O
`npm run dev` sobe a interface em desenvolvimento e
`npm run preview` serve o build em 127.0.0.1 na porta 4173.

## Publicacao

O workflow `pages.yml` publica a demo no GitHub Pages a partir da
branch principal, com `ci.yml` verde no commit. Nenhuma mudanca
publicada pode enfraquecer o k maior ou igual a 5: grupo menor que
5 fica suprimido inteiro, e a media geral tambem enquanto houver
setor pequeno.

## Saude e verificacao

- Uptime: `uptime.yml`. DAST: `zap.yml`.
- CI de push: `ci.yml`, `secret-scan.yml`, `scorecard.yml` e
  `socket.yml`. Mutacao agendada: `mutation.yml`.
- Orcamento de performance do build: `npm run performance-budget`.
- Objetivo de `docs/SLO.md`: demonstracao ou servico disponivel e
  integro, com orcamento de erro mensal de 1% das verificacoes de
  uptime quando ha uptime. Falha de deteccao so fecha com recuperacao
  verificada, nunca por silencio.
- Nunca acesse a URL do canario A49, em nenhuma hipotese: ela existe
  para detectar acesso indevido, nao para teste.

## Incidente

- Site adulterado ou suspeito: despublicar o GitHub Pages ou
  reverter para o ultimo commit integro antes de investigar, como
  manda `docs/INCIDENT-RESPONSE.md`.
- Risco de identificacao de respondente: pare a publicacao da
  mudanca, prove o k maior ou igual a 5 com a suite e o fuzz e so
  entao republica.
- Reporte de seguranca: reporte privado de `SECURITY.md`, com
  confirmacao em ate 72 horas e correcao critica em ate 7 dias.
- Registre o observado, o commit em producao e o horario antes de
  corrigir. Correcao entra pelo fluxo normal, com CI verde, nunca por
  edicao direta no artefato publicado.
- Vulnerabilidade ou segredo exposto nunca vai para issue publica:
  siga o canal privado de `SECURITY.md`. Duvida de uso e bug sem
  detalhe exploravel seguem os templates citados em `SUPPORT.md`.

## Rollback

1. Identifique a ultima release ou tag boa em GitHub Releases.
2. Restaure o artefato dela sem tocar dado do usuario.
3. Verifique a demonstracao abrindo, o console limpo e a suite verde
   no commit restaurado.
4. Registre causa e correcao no CHANGELOG antes de nova release.
Pages: redeploy do commit da tag boa. Dado demo e respostas
anonimas ficam no aparelho e nao sao tocados.
Drill: exercitar este roteiro a cada release maior, como manda
`docs/ROLLBACK.md`.
