// NR1 Pronta — núcleo puro do diagnóstico de riscos psicossociais (NR-1).
// Anonimato por desenho (LGPD): uma resposta guarda SÓ setor + notas de
// frequência (1–5). Nenhum nome, e-mail, matrícula ou texto livre entra —
// campos extras são descartados na entrada. Resultado só é exibido ou
// exportado em grupo com k ≥ 5 respostas; grupo menor é suprimido inteiro
// (sem média, sem contagem exata de notas) e a média geral também é
// suprimida quando algum setor está suprimido (anti-diferenciação).
export const K_MIN = 5;
export const VIGENCIA = '2026-05-26'; // NR-1 psicossocial no PGR (Portaria MTE 1.419/2024)
export const SANCOES_SUSPENSAS_ATE = '2026-12-23'; // ~vence a suspensão (STF, ADPF 1316)
export const ESCALA = [
  { valor: 1, rotulo: 'Nunca' }, { valor: 2, rotulo: 'Raramente' },
  { valor: 3, rotulo: 'Às vezes' }, { valor: 4, rotulo: 'Frequentemente' },
  { valor: 5, rotulo: 'Sempre' },
];
// Fatores de risco psicossocial relacionados ao trabalho (organização do
// trabalho). Cada fator: 2 afirmações de exposição (nota maior = mais
// exposição), gravidade-base sugerida (1–4) e medida de controle inicial.
export const FATORES = [
  { id: 'carga', nome: 'Carga e ritmo de trabalho', gravidade: 3,
    perguntas: ['O volume de trabalho exige correr o tempo todo para dar conta.', 'Faltam pessoas ou recursos para a demanda do setor.'],
    medida: 'Redimensionar demanda/equipe e priorizar entregas; revisar metas incompatíveis com a capacidade real.' },
  { id: 'jornada', nome: 'Jornada, pausas e descanso', gravidade: 3,
    perguntas: ['As pausas durante a jornada são puladas ou interrompidas.', 'Há trabalho fora do horário (mensagens, horas extras frequentes).'],
    medida: 'Garantir pausas e intervalo, limitar horas extras e desconexão fora do expediente.' },
  { id: 'autonomia', nome: 'Autonomia e controle sobre o trabalho', gravidade: 2,
    perguntas: ['Não há margem para decidir como organizar as próprias tarefas.', 'Mudanças na rotina chegam sem aviso nem participação da equipe.'],
    medida: 'Ampliar autonomia na execução e envolver a equipe em mudanças de processo.' },
  { id: 'papel', nome: 'Clareza de papel e expectativas', gravidade: 2,
    perguntas: ['As responsabilidades do cargo são confusas ou contraditórias.', 'Falta retorno sobre o que é esperado e como está o desempenho.'],
    medida: 'Descrever papéis, prioridades e critérios; rotina de feedback entre liderança e equipe.' },
  { id: 'relacoes', nome: 'Relações, liderança e apoio', gravidade: 3,
    perguntas: ['Falta apoio da liderança quando surge um problema no trabalho.', 'Conflitos na equipe ficam sem mediação.'],
    medida: 'Capacitar lideranças em gestão de pessoas e criar canal de mediação de conflitos.' },
  { id: 'violencia', nome: 'Assédio, violência e discriminação', gravidade: 4,
    perguntas: ['Há gritos, humilhações ou ameaças no ambiente de trabalho.', 'Casos de assédio ou discriminação não têm canal seguro de denúncia.'],
    medida: 'Canal de denúncia sigiloso, apuração com prazo, tolerância zero e treinamento de prevenção.' },
  { id: 'reconhecimento', nome: 'Reconhecimento e justiça', gravidade: 2,
    perguntas: ['O bom trabalho passa sem reconhecimento.', 'Decisões sobre escala, folga e promoção parecem injustas.'],
    medida: 'Critérios transparentes de escala/promoção e reconhecimento regular do trabalho.' },
  { id: 'mudanca', nome: 'Mudanças e insegurança no emprego', gravidade: 3,
    perguntas: ['Há medo constante de demissão ou de perder renda.', 'Reestruturações acontecem sem comunicação clara.'],
    medida: 'Comunicar mudanças com antecedência, critérios e canal de dúvidas.' },
  { id: 'ambiente', nome: 'Condições do ambiente de trabalho', gravidade: 2,
    perguntas: ['Ruído, calor, iluminação ou posto de trabalho atrapalham a concentração.', 'Faltam equipamentos ou manutenção para trabalhar com segurança.'],
    medida: 'Corrigir condições físicas (ergonomia, ruído, temperatura) e manutenção preventiva.' },
  { id: 'equilibrio', nome: 'Equilíbrio trabalho–vida pessoal', gravidade: 3,
    perguntas: ['O trabalho invade o tempo de família e descanso.', 'É difícil tirar férias ou folga sem culpa ou acúmulo.'],
    medida: 'Planejar férias/folgas com cobertura e respeitar limites de contato fora do horário.' },
];
export const PERGUNTAS = FATORES.flatMap((f) => f.perguntas.map((texto, i) => ({ id: `${f.id}${i + 1}`, fator: f.id, texto })));

export function textoSeguro(v, max = 200) {
  if (typeof v !== 'string') return '';
  // Controles, bidi/zero-width (disfarce visual) e HTML fora; corte por
  // code point para nunca partir um par substituto (emoji) ao meio.
  const limpo = v.replace(/[\u0000-\u001f\u007f<>\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff"]/g, '').trim();
  return [...limpo].slice(0, max).join('');
}
// Data ISO de calendário real: 2026-02-30 NÃO vira 02/03 em silêncio.
export function dataValidaISO(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const t = Date.parse(`${iso}T00:00:00Z`);
  return !Number.isNaN(t) && new Date(t).toISOString().slice(0, 10) === iso;
}
const hojeValido = (iso) => (dataValidaISO(iso) ? iso : new Date().toISOString().slice(0, 10));
// Escape de markdown para texto do usuário em relatório exportado.
export function escaparMarkdown(v) {
  return String(v ?? '').replace(/([\\`*_\[\]()#+\-|>])/g, '\\$1');
}
// Normaliza uma resposta anônima: só setor + notas válidas das perguntas
// conhecidas. Qualquer outro campo (nome, e-mail, texto livre) é descartado.
export function normalizarResposta(r) {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
  const setor = textoSeguro(r.setor, 60);
  if (!setor || !r.notas || typeof r.notas !== 'object' || Array.isArray(r.notas)) return null;
  const notas = {};
  for (const p of PERGUNTAS) {
    const v = r.notas[p.id];
    if (Number.isInteger(v) && v >= 1 && v <= 5) notas[p.id] = v;
  }
  if (Object.keys(notas).length < PERGUNTAS.length) return null; // questionário completo ou nada
  return { setor, notas };
}
export function classificarMedia(media) {
  if (typeof media !== 'number' || !Number.isFinite(media) || media < 1 || media > 5) return null;
  if (media >= 4.2) return { id: 'critico', rotulo: 'Crítico' };
  if (media >= 3.4) return { id: 'alto', rotulo: 'Alto' };
  if (media >= 2.6) return { id: 'moderado', rotulo: 'Moderado' };
  return { id: 'baixo', rotulo: 'Baixo' };
}
// Probabilidade (1–4) derivada da média de exposição; nível = P × G (1–16).
export function probabilidadeDaMedia(media) {
  if (typeof media !== 'number' || !Number.isFinite(media) || media < 1 || media > 5) return null;
  if (media >= 4.2) return 4;
  if (media >= 3.4) return 3;
  if (media >= 2.6) return 2;
  return 1;
}
export function nivelRisco(probabilidade, gravidade) {
  const p = Math.min(4, Math.max(1, Math.round(probabilidade) || 1));
  const g = Math.min(4, Math.max(1, Math.round(gravidade) || 1));
  const valor = p * g;
  const classe = valor >= 12 ? 'critico' : valor >= 8 ? 'alto' : valor >= 4 ? 'moderado' : 'baixo';
  return { probabilidade: p, gravidade: g, valor, classe, rotulo: { baixo: 'Baixo', moderado: 'Moderado', alto: 'Alto', critico: 'Crítico' }[classe] };
}
const arred = (x) => Math.round(x * 100) / 100;
// Agrega as respostas de UM setor. k < K_MIN → suprimido, sem nenhuma média.
export function agregarSetor(setor, respostas) {
  const validas = (Array.isArray(respostas) ? respostas : []).map(normalizarResposta).filter((r) => r && r.setor === setor);
  if (validas.length < K_MIN) {
    return { setor: textoSeguro(setor, 60), suprimido: true, motivo: `Grupo com menos de ${K_MIN} respostas — resultado suprimido para proteger o anonimato (k ≥ ${K_MIN}).`, n: null, fatores: null, mediaGeral: null };
  }
  const fatores = FATORES.map((f) => {
    const notas = validas.flatMap((r) => f.perguntas.map((_, i) => r.notas[`${f.id}${i + 1}`]));
    const media = arred(notas.reduce((a, b) => a + b, 0) / notas.length);
    const distribuicao = [1, 2, 3, 4, 5].map((v) => notas.filter((n) => n === v).length);
    return { fator: f.id, nome: f.nome, media, classe: classificarMedia(media).id, distribuicao };
  });
  const mediaGeral = arred(fatores.reduce((a, f) => a + f.media, 0) / fatores.length);
  return { setor, suprimido: false, n: validas.length, fatores, mediaGeral, classeGeral: classificarMedia(mediaGeral).id };
}
export function setoresDe(respostas) {
  const s = new Set();
  for (const r of Array.isArray(respostas) ? respostas : []) { const n = normalizarResposta(r); if (n) s.add(n.setor); }
  return [...s].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
// Resultado da empresa: setores visíveis + suprimidos. A média geral só sai
// se NENHUM setor estiver suprimido (senão daria para deduzir o grupo pequeno).
export function resultadoEmpresa(respostas) {
  const setores = setoresDe(respostas).map((s) => agregarSetor(s, respostas));
  const visiveis = setores.filter((s) => !s.suprimido);
  const suprimidos = setores.filter((s) => s.suprimido);
  let mediaGeral = null;
  if (visiveis.length && !suprimidos.length) {
    const total = visiveis.reduce((a, s) => a + s.n, 0);
    mediaGeral = arred(visiveis.reduce((a, s) => a + s.mediaGeral * s.n, 0) / total);
  }
  return { setores, visiveis: visiveis.length, suprimidos: suprimidos.length, mediaGeral, kMin: K_MIN };
}
// Inventário de riscos (formato PGR): uma linha por setor visível × fator
// com média ≥ 2,6 (moderado+), ordenado por nível de risco.
export function gerarInventario(respostas, gravidades = {}) {
  const { setores } = resultadoEmpresa(respostas);
  const linhas = [];
  for (const s of setores) {
    if (s.suprimido) continue;
    for (const f of s.fatores) {
      if (f.media < 2.6) continue;
      const base = FATORES.find((x) => x.id === f.fator);
      const g = Number.isInteger(gravidades[f.fator]) ? gravidades[f.fator] : base.gravidade;
      const nivel = nivelRisco(probabilidadeDaMedia(f.media), g);
      linhas.push({ setor: s.setor, fator: f.fator, fatorNome: f.nome, media: f.media, n: s.n,
        probabilidade: nivel.probabilidade, gravidade: nivel.gravidade, nivel: nivel.valor,
        classe: nivel.classe, medidaSugerida: base.medida });
    }
  }
  return linhas.sort((a, b) => b.nivel - a.nivel || b.media - a.media || a.setor.localeCompare(b.setor, 'pt-BR'));
}
export function prazoSugeridoDias(classe) {
  return { critico: 15, alto: 30, moderado: 60, baixo: 90 }[classe] ?? 60;
}
export function somarDias(iso, dias) {
  if (!dataValidaISO(iso) || !Number.isSafeInteger(dias) || Math.abs(dias) > 36500) return null;
  const t = Date.parse(`${iso}T00:00:00Z`);
  return new Date(t + dias * 86400000).toISOString().slice(0, 10);
}
export function diasEntre(a, b) {
  if (!dataValidaISO(a) || !dataValidaISO(b)) return null;
  const pa = Date.parse(`${a}T00:00:00Z`); const pb = Date.parse(`${b}T00:00:00Z`);
  return Math.round((pb - pa) / 86400000);
}
// Plano de ação a partir do inventário: responsável e prazo editáveis,
// status acompanhável. Nunca inclui dado de respondente.
export function gerarPlano(inventario, hojeISO) {
  const hoje = hojeValido(hojeISO);
  return (Array.isArray(inventario) ? inventario : []).map((l, i) => ({
    id: `acao-${i + 1}`, setor: l.setor, fator: l.fator, fatorNome: l.fatorNome, classe: l.classe,
    acao: l.medidaSugerida, responsavel: '', prazo: somarDias(hoje, prazoSugeridoDias(l.classe)),
    status: 'pendente', evidencia: '',
  }));
}
export const STATUS_ACAO = ['pendente', 'em-andamento', 'concluida'];
export function normalizarAcao(a) {
  if (!a || typeof a !== 'object' || Array.isArray(a)) return null;
  const fator = FATORES.find((f) => f.id === a.fator);
  if (!fator) return null;
  return {
    id: textoSeguro(a.id, 40) || 'acao', setor: textoSeguro(a.setor, 60), fator: fator.id,
    fatorNome: fator.nome, classe: ['baixo', 'moderado', 'alto', 'critico'].includes(a.classe) ? a.classe : 'moderado',
    acao: textoSeguro(a.acao, 400) || fator.medida, responsavel: textoSeguro(a.responsavel, 80),
    prazo: dataValidaISO(a.prazo) ? a.prazo : '',
    status: STATUS_ACAO.includes(a.status) ? a.status : 'pendente', evidencia: textoSeguro(a.evidencia, 200),
  };
}
export function resumoPlano(plano, hojeISO) {
  const hoje = hojeValido(hojeISO);
  const acoes = (Array.isArray(plano) ? plano : []).map(normalizarAcao).filter(Boolean);
  return {
    total: acoes.length,
    concluidas: acoes.filter((a) => a.status === 'concluida').length,
    vencidas: acoes.filter((a) => a.status !== 'concluida' && a.prazo && a.prazo < hoje).length,
    semResponsavel: acoes.filter((a) => !a.responsavel).length,
  };
}
// Aspas + anti formula-injection: célula começando com = + - @ (ou tab/CR)
// ganha apóstrofo — planilha não executa texto de setor/medida como fórmula.
const escCSV = (v) => {
  const texto = String(v ?? '');
  const seguro = /^[=+\-@\t\r]/.test(texto) ? `'${texto}` : texto;
  return `"${seguro.replaceAll('"', '""')}"`;
};
export function inventarioCSV(linhas) {
  const cab = 'setor,fator,media_exposicao,respostas_no_grupo,probabilidade,gravidade,nivel,classe,medida_sugerida';
  return [cab, ...(Array.isArray(linhas) ? linhas : []).map((l) => [escCSV(l.setor), escCSV(l.fatorNome), l.media, l.n, l.probabilidade, l.gravidade, l.nivel, l.classe, escCSV(l.medidaSugerida)].join(','))].join('\n') + '\n';
}
export function relatorioMarkdown(empresa, respostas, plano, hojeISO) {
  const hoje = hojeValido(hojeISO);
  const r = resultadoEmpresa(respostas);
  const inv = gerarInventario(respostas);
  const linhas = [
    `# Riscos psicossociais (NR-1) — ${escaparMarkdown(textoSeguro(empresa, 80) || 'Empresa demo')}`, '',
    `- Gerado em: ${hoje} · Vigência da obrigação no PGR: ${VIGENCIA} (Portaria MTE nº 1.419/2024)`,
    `- Suspensão das sanções (STF, ADPF 1316): vence por volta de ${SANCOES_SUSPENSAS_ATE} — a obrigação nunca foi suspensa.`,
    `- Anonimato: resultados só em grupos com k ≥ ${K_MIN} respostas (LGPD). Setores visíveis: ${r.visiveis}; suprimidos: ${r.suprimidos}.`,
    r.mediaGeral !== null ? `- Média geral de exposição: ${r.mediaGeral}/5` : '- Média geral suprimida (há setor com grupo pequeno — anti-diferenciação).',
    '', '> Ferramenta de organização do processo — **não substitui o profissional de SST** nem é parecer jurídico.', '',
    '## Resultado por setor', '',
  ];
  for (const s of r.setores) {
    if (s.suprimido) { linhas.push(`- **${escaparMarkdown(s.setor)}**: suprimido (grupo < ${K_MIN} respostas).`); continue; }
    linhas.push(`- **${escaparMarkdown(s.setor)}** (${s.n} respostas): média ${s.mediaGeral}/5 (${s.classeGeral})`);
    for (const f of s.fatores) linhas.push(`  - ${f.nome}: ${f.media}/5 (${f.classe})`);
  }
  linhas.push('', '## Inventário de riscos (para o PGR)', '');
  if (!inv.length) linhas.push('Nenhum fator moderado ou acima nos setores visíveis.');
  for (const l of inv) linhas.push(`- [${l.classe}] ${escaparMarkdown(l.setor)} — ${l.fatorNome}: média ${l.media}/5, nível ${l.nivel} (P${l.probabilidade} × G${l.gravidade}). Medida: ${l.medidaSugerida}`);
  linhas.push('', '## Plano de ação', '');
  const acoes = (Array.isArray(plano) ? plano : []).map(normalizarAcao).filter(Boolean);
  if (!acoes.length) linhas.push('Sem ações registradas.');
  for (const a of acoes) linhas.push(`- [${a.status === 'concluida' ? 'x' : ' '}] (${a.classe}) ${escaparMarkdown(a.setor)} — ${a.fatorNome}: ${escaparMarkdown(a.acao)} Responsável: ${escaparMarkdown(a.responsavel || 'a definir')} · Prazo: ${a.prazo || 'a definir'}${a.evidencia ? ` · Evidência: ${escaparMarkdown(a.evidencia)}` : ''}`);
  return linhas.join('\n') + '\n';
}
// Exportação: SÓ agregados de grupos k ≥ 5 + plano. Resposta individual e
// setor suprimido nunca saem no arquivo.
export function exportarAgregado(empresa, respostas, plano) {
  const r = resultadoEmpresa(respostas);
  return JSON.stringify({
    versao: 1, tipo: 'nr1-pronta-agregado', exportadoEm: new Date().toISOString(),
    empresa: textoSeguro(empresa, 80), kMin: K_MIN,
    setores: r.setores.filter((s) => !s.suprimido).map((s) => ({ setor: s.setor, n: s.n, mediaGeral: s.mediaGeral, fatores: s.fatores })),
    setoresSuprimidos: r.suprimidos,
    plano: (Array.isArray(plano) ? plano : []).map(normalizarAcao).filter(Boolean),
  }, null, 2);
}
export function validarImportacao(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { ok: false, erro: 'Arquivo inválido: esperado um objeto JSON.' };
  if (obj.versao !== 1 || obj.tipo !== 'nr1-pronta-agregado') return { ok: false, erro: 'Formato não reconhecido (esperado agregado do NR1 Pronta, versão 1).' };
  if (!Array.isArray(obj.setores) || obj.setores.length > 50) return { ok: false, erro: 'Lista de setores inválida (máx. 50).' };
  const setores = [];
  for (const s of obj.setores) {
    if (!s || typeof s !== 'object') return { ok: false, erro: 'Setor inválido na importação.' };
    // Reaplica o k ≥ 5 na importação: agregado pequeno não entra, mesmo forjado.
    if (!Number.isInteger(s.n) || s.n < K_MIN || s.n > 1_000_000) return { ok: false, erro: `Setor com grupo menor que ${K_MIN} recusado (anonimato k ≥ ${K_MIN}).` };
    const nome = textoSeguro(s.setor, 60); if (!nome) return { ok: false, erro: 'Setor sem nome.' };
    if (setores.some((x) => x.setor === nome)) return { ok: false, erro: 'Setor duplicado na importação.' };
    setores.push({ setor: nome, n: s.n });
  }
  const plano = Array.isArray(obj.plano) ? obj.plano.map(normalizarAcao).filter(Boolean).slice(0, 200) : [];
  return { ok: true, empresa: textoSeguro(obj.empresa, 80), setores, plano };
}
// Estado local (demo multi-empresa): respostas anônimas ficam só no aparelho.
export function validarEstado(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) || obj.versao !== 1) return { ok: false, erro: 'Estado inválido.' };
  if (!Array.isArray(obj.empresas) || obj.empresas.length > 20) return { ok: false, erro: 'Lista de empresas inválida (máx. 20).' };
  const empresas = [];
  for (const e of obj.empresas) {
    if (!e || typeof e !== 'object') return { ok: false, erro: 'Empresa inválida.' };
    const nome = textoSeguro(e.nome, 80); if (!nome) return { ok: false, erro: 'Empresa sem nome.' };
    const respostas = (Array.isArray(e.respostas) ? e.respostas : []).slice(0, 5000).map(normalizarResposta).filter(Boolean);
    const plano = (Array.isArray(e.plano) ? e.plano : []).slice(0, 200).map(normalizarAcao).filter(Boolean);
    let id = textoSeguro(e.id, 40) || `emp-${empresas.length}`;
    const baseId = id; let sufixo = 1;
    while (empresas.some((x) => x.id === id)) id = `${baseId}-${++sufixo}`;
    empresas.push({ id, nome, respostas, plano });
  }
  return { ok: true, empresas };
}
export function exportarEstado(empresas) {
  return JSON.stringify({ versao: 1, empresas: (Array.isArray(empresas) ? empresas : []).slice(0, 20).map((e) => ({
    id: textoSeguro(e.id, 40), nome: textoSeguro(e.nome, 80),
    respostas: (Array.isArray(e.respostas) ? e.respostas : []).slice(0, 5000).map(normalizarResposta).filter(Boolean),
    plano: (e.plano ?? []).map(normalizarAcao).filter(Boolean),
  })) });
}
// Demo determinística: notas geradas por padrão fixo (sem dado real).
function demoRespostas(setor, n, base) {
  return Array.from({ length: n }, (_, i) => ({
    setor,
    notas: Object.fromEntries(PERGUNTAS.map((p, j) => [p.id, Math.min(5, Math.max(1, base + ((i * 7 + j * 3) % 3) - 1))])),
  }));
}
export const EMPRESAS_DEMO = [
  { id: 'demo-clinica', nome: 'Clínica Demo', plano: [], respostas: [
    ...demoRespostas('Enfermagem', 12, 4), ...demoRespostas('Recepção', 8, 3), ...demoRespostas('Administrativo', 4, 2)] },
  { id: 'demo-escola', nome: 'Escola Demo', plano: [], respostas: [
    ...demoRespostas('Docentes', 15, 3), ...demoRespostas('Secretaria', 6, 2)] },
  { id: 'demo-comercio', nome: 'Comércio Demo', plano: [], respostas: [] },
];
