import { FATORES, PERGUNTAS, ESCALA, K_MIN, EMPRESAS_DEMO, SANCOES_SUSPENSAS_ATE,
  resultadoEmpresa, gerarInventario, gerarPlano, resumoPlano, inventarioCSV, relatorioMarkdown,
  exportarAgregado, validarImportacao, validarEstado, exportarEstado, normalizarResposta,
  normalizarAcao, textoSeguro, diasEntre, STATUS_ACAO } from './lib/nr1.js';
import { cifrarTexto, decifrarTexto, ehCifrado } from './lib/cofre.js';
const CHAVE = 'nr1-pronta-v1';
let empresas = carregar(); let atualId = empresas[0]?.id;
function carregar() {
  try { const b = localStorage.getItem(CHAVE); if (b) { const v = validarEstado(JSON.parse(b)); if (v.ok && v.empresas.length) return v.empresas; } } catch { /* volta ao demo */ }
  return structuredClone(EMPRESAS_DEMO);
}
function salvar() {
  void cifrarTexto(exportarEstado(empresas), 'cofre-nr1-pronta').then((cifrado) => {
    try { localStorage.setItem(CHAVE, cifrado); } catch { /* segue em memória */ }
  });
}
function atual() { return empresas.find((e) => e.id === atualId) ?? empresas[0]; }
const app = document.getElementById('app');
function el(tag, classe, texto) { const n = document.createElement(tag); if (classe) n.className = classe; if (texto !== undefined) n.textContent = texto; return n; }
function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('visivel'); setTimeout(() => t.classList.remove('visivel'), 2800); }
function baixar(nome, conteudo, tipo) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([conteudo], { type: tipo })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
const hoje = () => new Date().toISOString().slice(0, 10);
const fmt = (iso) => (iso ? iso.split('-').reverse().join('/') : 'a definir');
const num = (x) => String(x).replace('.', ',');

function tabelaRolavel(tab, rotulo, classe) {
  const w = el('div', 'tab-rol' + (classe ? ' ' + classe : ''));
  w.tabIndex = 0; w.role = 'region'; w.ariaLabel = rotulo;
  w.append(tab); return w;
}
function cabecalhoEmpresa() {
  const wrap = el('section', 'ficha-campo');
  wrap.append(el('h2', null, 'Empresa (demo local, multi-empresa)'));
  wrap.append(el('p', null, 'Contas são só demonstração neste aparelho. Respostas anônimas por desenho: só setor + notas, sem nome, resultado só em grupo de 5 ou mais (k ≥ 5, LGPD).'));
  const lab = el('label', null, 'Empresa ativa'); lab.htmlFor = 'empresa'; wrap.append(lab);
  const sel = el('select'); sel.id = 'empresa';
  for (const e of empresas) { const o = el('option', null, e.nome); o.value = e.id; if (e.id === atualId) o.selected = true; sel.append(o); }
  sel.addEventListener('change', () => { atualId = sel.value; render(); });
  wrap.append(sel);
  const lab2 = el('label', null, 'Nova empresa demo (nome fictício)'); lab2.htmlFor = 'nova'; wrap.append(lab2);
  const inp = el('input'); inp.type = 'text'; inp.id = 'nova'; inp.maxLength = 80; inp.placeholder = 'Ex.: Clínica Demo Ltda'; wrap.append(inp);
  const btn = el('button', 'acao-campo', 'Adicionar empresa demo');
  btn.addEventListener('click', () => {
    const nome = textoSeguro(inp.value, 80);
    if (!nome) { toast('Informe um nome fictício.'); return; }
    if (empresas.length >= 20) { toast('Limite de 20 empresas demo.'); return; }
    const id = `emp-${Date.now().toString(36)}`;
    empresas.push({ id, nome, respostas: [], plano: [] }); atualId = id; salvar(); render(); toast('Empresa demo adicionada.');
  });
  const p = el('p'); p.append(btn); wrap.append(p);
  return wrap;
}
function resumo() {
  const r = resultadoEmpresa(atual().respostas);
  const dias = diasEntre(hoje(), SANCOES_SUSPENSAS_ATE);
  const trilho = el('aside', 'trilho-leituras');
  trilho.setAttribute('aria-label', 'Etapas e leituras do PGR');
  const etapas = el('nav', 'etapas-pgr');
  etapas.setAttribute('aria-label', 'Etapas do PGR');
  const lista = el('ol', 'etapas-lista');
  for (const [href, rotulo] of [['#/', 'Diagnóstico anônimo'], ['#/inventario', 'Inventário de riscos'], ['#/plano', 'Plano de ação'], ['#/fontes', 'Fontes e limites']]) {
    const item = el('li', 'etapa-item');
    const link = el('a', 'etapa-link', rotulo); link.href = href;
    item.append(link); lista.append(item);
  }
  etapas.append(el('p', 'trilho-titulo', 'Roteiro do PGR'), lista);
  trilho.append(etapas, el('p', 'trilho-titulo', 'Leituras de campo'));
  const c1 = el('div', 'leitura-trilho');
  c1.append(el('h3', null, 'Média geral de exposição'), el('div', 'leitura-valor', r.mediaGeral !== null ? `${num(r.mediaGeral)}/5` : 'suprimida'),
    el('p', null, r.mediaGeral !== null ? 'Média dos setores visíveis (todos com k ≥ 5).' : 'Suprimida enquanto houver setor com menos de 5 respostas, senão daria para deduzir o grupo pequeno.'));
  const c2 = el('div', 'leitura-trilho');
  c2.append(el('h3', null, 'Setores'), el('div', 'leitura-valor', `${r.visiveis} visíveis`),
    el('p', null, `${r.suprimidos} setor(es) suprimido(s) por grupo pequeno (k < ${K_MIN}). O anonimato vem antes do número.`));
  const c3 = el('div', 'leitura-trilho');
  c3.append(el('h3', null, 'Suspensão das sanções'), el('div', 'leitura-valor', dias !== null && dias >= 0 ? `${dias} dias` : 'vencida'),
    el('p', null, `A obrigação vale desde 26/05/2026 (Portaria MTE nº 1.419/2024). A suspensão das sanções (STF, ADPF 1316) vence por volta de ${fmt(SANCOES_SUSPENSAS_ATE)}.`));
  trilho.append(c1, c2, c3);
  return trilho;
}
function resultadosPorSetor() {
  const r = resultadoEmpresa(atual().respostas);
  const sec = el('section', 'ficha-campo'); sec.append(el('h2', null, 'Resultado por setor (anônimo, k ≥ 5)'));
  if (!r.setores.length) sec.append(el('p', null, 'Nenhuma resposta ainda. Responda ao questionário abaixo.'));
  for (const s of r.setores) {
    const box = el('div', 'setor-campo');
    if (s.suprimido) {
      box.append(el('h3', null, s.setor), el('p', 'sigilo-campo', `Resultado suprimido: grupo com menos de ${K_MIN} respostas. Colete mais respostas para liberar, sem expor ninguém.`));
    } else {
      box.append(el('h3', null, `${s.setor}, ${s.n} respostas · média ${num(s.mediaGeral)}/5 (${s.classeGeral})`));
      const tab = el('table'); const thead = el('tr');
      for (const h of ['Fator de risco psicossocial', 'Média', 'Classe']) thead.append(el('th', null, h));
      tab.append(thead);
      for (const f of s.fatores) {
        const tr = el('tr');
        tr.append(el('td', null, f.nome), el('td', null, num(f.media)), el('td', null, f.classe));
        tab.append(tr);
      }
      box.append(tabelaRolavel(tab, 'Resultado por fator de risco'));
    }
    sec.append(box);
  }
  return sec;
}
function questionario() {
  const e = atual(); const notas = {};
  const sec = el('section', 'ficha-campo'); sec.append(el('h2', null, 'Responder ao diagnóstico (anônimo)'));
  sec.append(el('p', null, 'Sem nome, sem e-mail, sem texto livre: só o setor e a frequência (1 = nunca … 5 = sempre). A resposta só aparece agregada com 5 ou mais respostas no setor.'));
  const lab = el('label', null, 'Seu setor'); lab.htmlFor = 'setor'; sec.append(lab);
  const inp = el('input'); inp.type = 'text'; inp.id = 'setor'; inp.maxLength = 60; inp.placeholder = 'Ex.: Enfermagem'; sec.append(inp);
  for (const f of FATORES) {
    const box = el('fieldset', 'fator-campo'); box.append(el('legend', 'fator-nome', f.nome));
    f.perguntas.forEach((texto, i) => {
      const pid = `${f.id}${i + 1}`;
      box.append(el('p', null, texto));
      const ops = el('div', 'escala-campo');
      for (const esc of ESCALA) {
        const b = el('button', null, `${esc.valor} · ${esc.rotulo}`); b.type = 'button';
        b.dataset.pergunta = pid; b.dataset.valor = String(esc.valor); b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { notas[pid] = esc.valor; for (const o of ops.querySelectorAll('button')) o.setAttribute('aria-pressed', String(o === b)); });
        ops.append(b);
      }
      box.append(ops);
    });
    sec.append(box);
  }
  const btn = el('button', 'acao-campo', 'Enviar resposta anônima');
  btn.addEventListener('click', () => {
    const r = normalizarResposta({ setor: inp.value, notas });
    if (!r) { toast(`Informe o setor e responda às ${PERGUNTAS.length} afirmações.`); return; }
    e.respostas.push(r); salvar(); render(); toast('Resposta registrada anonimamente. Obrigado.');
  });
  const p = el('p'); p.append(btn); sec.append(p);
  return sec;
}
function exportarImportar() {
  const e = atual();
  const sec = el('section', 'ficha-campo'); sec.append(el('h2', null, 'Exportar e importar (só agregado k ≥ 5)'));
  sec.append(el('p', null, 'O arquivo exportado leva só médias de grupos com 5+ respostas e o plano, nunca resposta individual nem setor suprimido.'));
  const botoes = el('div', 'acoes-campo');
  const b1 = el('button', 'acao-campo', 'Relatório para o PGR (Markdown)');
  b1.addEventListener('click', () => baixar('nr1-pronta-relatorio.md', relatorioMarkdown(e.nome, e.respostas, e.plano, hoje()), 'text/markdown'));
  const b2 = el('button', null, 'Inventário (CSV)');
  b2.addEventListener('click', () => baixar('nr1-pronta-inventario.csv', inventarioCSV(gerarInventario(e.respostas)), 'text/csv'));
  const b3 = el('button', null, 'Agregado (JSON)');
  b3.addEventListener('click', () => baixar('nr1-pronta-agregado.json', exportarAgregado(e.nome, e.respostas, e.plano), 'application/json'));
  botoes.append(b1, b2, b3); sec.append(botoes);
  const lab = el('label', null, 'Importar agregado JSON (valida k ≥ 5)'); lab.htmlFor = 'importar'; sec.append(lab);
  const ta = el('textarea'); ta.id = 'importar'; ta.placeholder = 'Cole aqui o JSON agregado exportado…'; sec.append(ta);
  const b4 = el('button', null, 'Validar importação');
  b4.addEventListener('click', () => {
    try { const v = validarImportacao(JSON.parse(ta.value)); toast(v.ok ? `Agregado válido: ${v.setores.length} setor(es) com k ≥ ${K_MIN}, ${v.plano.length} ação(ões).` : v.erro); }
    catch { toast('JSON inválido.'); }
  });
  const p = el('p'); p.append(b4); sec.append(p);
  return sec;
}
function paginaDiagnostico() {
  const hero = el('section', 'cabeca-prancheta');
  hero.append(el('h1', null, 'Risco psicossocial no PGR, sem expor ninguém'));
  hero.append(el('p', null, 'Desde 26/05/2026 a NR-1 (Portaria MTE nº 1.419/2024) obriga identificar, avaliar e controlar fatores de risco psicossociais no Programa de Gerenciamento de Riscos. A suspensão das sanções (STF, ADPF 1316) vence por volta de 23/12/2026, a obrigação nunca foi suspensa. O NR1 Pronta organiza o começo: diagnóstico anônimo por setor (k ≥ 5), inventário de riscos e plano de ação com responsável e prazo. Gratuito, em pt-BR, tudo neste aparelho.'));
  const aviso = el('div', 'alerta-campo', 'Aviso: ferramenta de organização do processo, não substitui o profissional de SST nem é parecer jurídico. Nunca informe nome ou dado pessoal de trabalhador aqui.');
  const prancheta = el('div', 'prancheta-campo');
  prancheta.append(hero, resumo(), aviso, cabecalhoEmpresa(), resultadosPorSetor(), questionario(), exportarImportar());
  app.replaceChildren(prancheta);
}
function paginaInventario() {
  const e = atual(); const inv = gerarInventario(e.respostas);
  const sec = el('section', 'ficha-campo'); sec.append(el('h1', null, 'Inventário de riscos psicossociais (para o PGR)'));
  sec.append(el('p', null, `Empresa: ${e.nome}. Só fatores moderados ou acima, só de setores com k ≥ ${K_MIN}. Nível = probabilidade (da média de exposição) × gravidade.`));
  if (!inv.length) sec.append(el('p', null, 'Nenhum fator moderado ou acima nos setores visíveis, ou ainda faltam respostas para liberar os grupos.'));
  else {
    const tab = el('table'); const thead = el('tr');
    for (const h of ['Setor', 'Fator', 'Média', 'P × G', 'Nível', 'Medida sugerida']) thead.append(el('th', null, h));
    tab.append(thead);
    for (const l of inv) {
      const tr = el('tr');
      tr.append(el('td', null, l.setor), el('td', null, l.fatorNome), el('td', null, num(l.media)),
        el('td', null, `${l.probabilidade} × ${l.gravidade}`), el('td', null, `${l.nivel} (${l.classe})`), el('td', null, l.medidaSugerida));
      tab.append(tr);
    }
    sec.append(tabelaRolavel(tab, 'Inventário de riscos', 'tab-inv'));
  }
  const btn = el('button', 'acao-campo', 'Gerar plano de ação a partir do inventário');
  btn.addEventListener('click', () => { e.plano = gerarPlano(inv, hoje()); salvar(); location.hash = '#/plano'; toast('Plano gerado, defina responsável e prazo de cada ação.'); });
  const p = el('p'); p.append(btn); sec.append(p);
  app.replaceChildren(sec);
}
function paginaPlano() {
  const e = atual(); const r = resumoPlano(e.plano, hoje());
  const sec = el('section', 'ficha-campo'); sec.append(el('h1', null, 'Plano de ação'));
  sec.append(el('p', null, `Empresa: ${e.nome}. ${r.total} ação(ões) · ${r.concluidas} concluída(s) · ${r.vencidas} vencida(s) · ${r.semResponsavel} sem responsável. Prazo sugerido: crítico 15 dias, alto 30, moderado 60.`));
  if (!e.plano.length) sec.append(el('p', null, 'Plano vazio: gere a partir do inventário de riscos.'));
  const nomes = { pendente: 'Pendente', 'em-andamento': 'Em andamento', concluida: 'Concluída' };
  e.plano.forEach((a, idx) => {
    const box = el('div', 'acao-plano');
    box.append(el('h3', null, `${a.setor}, ${a.fatorNome} (${a.classe})`), el('p', null, a.acao));
    const campo = (rotulo, tipo, valor, chave, max) => {
      const lab = el('label', null, rotulo); lab.htmlFor = `${chave}-${idx}`; box.append(lab);
      const inp = el('input'); inp.type = tipo; inp.id = `${chave}-${idx}`; if (max) inp.maxLength = max; inp.value = valor;
      inp.addEventListener('change', () => { e.plano[idx] = normalizarAcao({ ...a, [chave]: inp.value }); salvar(); render(); });
      box.append(inp);
    };
    campo('Responsável', 'text', a.responsavel, 'responsavel', 80);
    campo('Prazo', 'date', a.prazo, 'prazo');
    const labS = el('label', null, 'Status'); labS.htmlFor = `status-${idx}`; box.append(labS);
    const selS = el('select'); selS.id = `status-${idx}`;
    for (const s of STATUS_ACAO) { const o = el('option', null, nomes[s]); o.value = s; if (s === a.status) o.selected = true; selS.append(o); }
    selS.addEventListener('change', () => { e.plano[idx] = normalizarAcao({ ...a, status: selS.value }); salvar(); render(); });
    box.append(selS);
    campo('Evidência (o que comprova)', 'text', a.evidencia, 'evidencia', 200);
    sec.append(box);
  });
  app.replaceChildren(sec);
}
function paginaFontes() {
  const sec = el('section', 'ficha-campo'); sec.append(el('h1', null, 'Fontes e limites honestos'));
  const itens = [
    'Portaria MTE nº 1.419/2024, nova redação do capítulo 1.5 da NR-1: fatores de risco psicossociais relacionados ao trabalho entram no gerenciamento de riscos ocupacionais (PGR), com vigência desde 26/05/2026.',
    'STF, ADPF 1316, suspensão apenas das sanções de cinco itens: 90 dias em 25/06/2026, prorrogados por mais 90 em 24/09/2026; o prazo vence por volta de 23/12/2026. A obrigação nunca foi suspensa; a fiscalização pode verificar o PGR e ações trabalhistas seguem.',
    'LGPD (Lei nº 13.709/2018), desenho anônimo: sem identificador, sem texto livre, resultado só agregado em grupo de 5+ (k ≥ 5), média geral suprimida com setor pequeno, exportação só agregada e importação revalidando o k.',
    'A verificar: guia oficial do MTE sobre riscos psicossociais e o texto vigente da NR-1 antes de fechar o PGR, este app não reproduz a norma inteira nem a substitui.',
    'Limites: questionário de triagem organizacional (não é instrumento clínico nem diagnóstico de pessoa); médias e matriz são heurística de priorização; contas são demo local, sem servidor nem sincronização; não substitui o profissional de SST.',
  ];
  const ul = el('ul'); for (const i of itens) ul.append(el('li', null, i)); sec.append(ul);
  app.replaceChildren(sec);
}
function render() {
  const rota = location.hash || '#/';
  const titulos = { inventario: 'Inventário de riscos', plano: 'Plano de ação', fontes: 'Fontes e limites' };
  document.title = `${titulos[rota.split('/')[1]] ?? 'Diagnóstico anônimo'}: NR1 Pronta, riscos psicossociais no PGR`;
  if (rota === '#app') return; // skip link: so move o foco, nao e rota
  if (rota.startsWith('#/inventario')) paginaInventario();
  else if (rota.startsWith('#/plano')) paginaPlano();
  else if (rota.startsWith('#/fontes')) paginaFontes();
  else paginaDiagnostico();
}
window.addEventListener('hashchange', render);
render();
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('./sw.js').catch(() => { /* sem service worker o diagnostico segue online, sem travar a coleta anonima */ }); }

// Cofre (ESP-13): estado cifrado carrega async; legado migra.
void (async () => {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto && ehCifrado(bruto)) {
      const claro = await decifrarTexto(bruto, 'cofre-nr1-pronta');
      const v = claro ? validarEstado(JSON.parse(claro)) : null;
      if (v?.ok && v.empresas.length) { empresas = v.empresas; atualId = empresas[0]?.id; render(); }
    } else if (bruto) salvar();
  } catch { /* segue com o estado em memória */ }
})();
