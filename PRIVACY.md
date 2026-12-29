# Privacidade — NR1 Pronta

- **Telemetria de terceiros: nenhuma.** Sem analytics, pixel ou fonte
  externa rastreável na demonstração.
- **Dado local fica local.** O que a interface guarda no navegador
  (localStorage/IndexedDB, quando usa) serve só ao funcionamento no
  próprio dispositivo, com expiração e caminho de apagar/exportar na
  própria interface quando há dado do usuário.
- **Minimização:** só o campo necessário à tarefa; nada de CPF, senha
  ou dado sensível em log, URL ou armazenamento em claro.
- **Base legal e finalidade:** execução da tarefa pedida pelo usuário;
  nenhum compartilhamento com terceiros além do serviço que o próprio
  usuário configurar explicitamente.
- **Direitos:** apagar os dados locais do navegador encerra o
  tratamento local; dúvidas pelo canal do SECURITY.md.

## Resposta anônima, prazo e impacto (29/12/2026)

O questionário guarda só setor e frequência nas afirmações, sem nome,
sem e-mail e sem texto livre, e o resultado por setor só aparece com 5
ou mais respostas no grupo. Prazo por finalidade: os dados demo e os
lançados ficam no aparelho enquanto a empresa mantiver o diagnóstico
para montar inventário e plano de ação; encerrar o ciclo e apagar os
dados do site elimina o registro local, e as exportações em Markdown,
CSV e JSON levam só médias de grupos com k maior ou igual a 5, cabendo
a quem exportou guardar ou apagar o arquivo e as cópias nos backups
dele. Nenhuma hipótese do artigo 16 é invocada para conservar resposta
individual, que nem é coletada de forma identificável. Impacto,
artigos 5, XVII, e 38: risco psicossocial é tema sensível do trabalho
e o risco alto seria reidentificar quem respondeu em setor pequeno; as
mitigações são anonimato por desenho, supressão de grupo menor que 5,
supressão da média geral quando há setor pequeno e exportação só de
agregado. Com isso, não há operação de alto risco a relatar; coletar
nome, texto livre ou resultado por pessoa exigiria relatório de
impacto e mudaria o produto.
