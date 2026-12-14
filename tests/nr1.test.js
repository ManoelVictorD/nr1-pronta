import { describe, it, expect } from 'vitest';
import { K_MIN, FATORES, PERGUNTAS, EMPRESAS_DEMO, normalizarResposta, agregarSetor, resultadoEmpresa,
  gerarInventario, gerarPlano, normalizarAcao, resumoPlano, classificarMedia, probabilidadeDaMedia,
  nivelRisco, prazoSugeridoDias, somarDias, diasEntre, inventarioCSV, relatorioMarkdown,
  exportarAgregado, validarImportacao, validarEstado, exportarEstado, textoSeguro, setoresDe } from '../src/lib/nr1.js';
const resp = (setor, nota, extra = {}) => ({ setor, notas: Object.fromEntries(PERGUNTAS.map((p) => [p.id, nota])), ...extra });
const grupo = (setor, n, nota) => Array.from({ length: n }, () => resp(setor, nota));

describe('anonimato k ≥ 5 (prova central)', () => {
  it('grupo de 4 é suprimido sem média nem n', () => {
    const s = agregarSetor('Pequeno', grupo('Pequeno', 4, 5));
    expect(s.suprimido).toBe(true); expect(s.mediaGeral).toBeNull(); expect(s.n).toBeNull(); expect(s.fatores).toBeNull();
  });
  it('grupo de exatamente 5 é exibido', () => {
    const s = agregarSetor('Cinco', grupo('Cinco', 5, 4));
    expect(s.suprimido).toBe(false); expect(s.n).toBe(5); expect(s.mediaGeral).toBe(4);
  });
  it('grupo de 0/1 suprimido', () => { expect(agregarSetor('X', []).suprimido).toBe(true); expect(agregarSetor('X', grupo('X', 1, 1)).suprimido).toBe(true); });
  it('média geral suprimida quando há setor pequeno (anti-diferenciação)', () => {
    const r = resultadoEmpresa([...grupo('Grande', 10, 2), ...grupo('Pequeno', 3, 5)]);
    expect(r.mediaGeral).toBeNull(); expect(r.suprimidos).toBe(1); expect(r.visiveis).toBe(1);
  });
  it('média geral sai quando todos os setores têm k ≥ 5', () => {
    const r = resultadoEmpresa([...grupo('A', 5, 2), ...grupo('B', 5, 4)]);
    expect(r.mediaGeral).toBe(3);
  });
  it('exportação não contém setor suprimido nem resposta individual', () => {
    const j = exportarAgregado('Demo', [...grupo('Grande', 6, 3), ...grupo('Segredo', 2, 5)], []);
    expect(j).not.toContain('Segredo'); expect(j).not.toContain('notas'); expect(JSON.parse(j).setoresSuprimidos).toBe(1);
  });
  it('importação recusa agregado forjado com n < 5', () => {
    const v = validarImportacao({ versao: 1, tipo: 'nr1-pronta-agregado', setores: [{ setor: 'X', n: 3 }] });
    expect(v.ok).toBe(false); expect(v.erro).toContain('5');
  });
  it('campos identificadores são descartados na entrada', () => {
    const r = normalizarResposta(resp('Setor', 3, { nome: 'Maria', email: 'm@x.com', cpf: '123', comentario: 'texto livre' }));
    expect(Object.keys(r).sort()).toEqual(['notas', 'setor']);
    expect(JSON.stringify(r)).not.toContain('Maria');
  });
  it('relatório não expõe média do setor suprimido', () => {
    const md = relatorioMarkdown('Demo', [...grupo('Grande', 6, 2), ...grupo('Pequeno', 4, 5)], [], '2026-12-14');
    expect(md).toContain('suprimido'); expect(md).not.toContain('Pequeno** (4');
  });
  it('K_MIN é 5', () => expect(K_MIN).toBe(5));
});
describe('resposta e agregação', () => {
  it('20 perguntas em 10 fatores', () => { expect(FATORES).toHaveLength(10); expect(PERGUNTAS).toHaveLength(20); });
  it('questionário incompleto é recusado', () => {
    const r = resp('S', 3); delete r.notas.carga1; expect(normalizarResposta(r)).toBeNull();
  });
  it('nota fora de 1–5 ou não inteira recusa', () => {
    expect(normalizarResposta(resp('S', 0))).toBeNull();
    expect(normalizarResposta(resp('S', 6))).toBeNull();
    const r = resp('S', 3); r.notas.carga1 = 2.5; expect(normalizarResposta(r)).toBeNull();
  });
  it('lixo não quebra', () => { expect(normalizarResposta(null)).toBeNull(); expect(normalizarResposta([])).toBeNull(); expect(normalizarResposta('x')).toBeNull(); });
  it('média por fator e distribuição', () => {
    const rs = [...grupo('S', 3, 5), ...grupo('S', 2, 1)];
    const s = agregarSetor('S', rs);
    expect(s.fatores[0].media).toBe(3.4); expect(s.fatores[0].distribuicao).toEqual([4, 0, 0, 0, 6]);
  });
  it('setoresDe ordena e ignora inválidas', () => {
    expect(setoresDe([resp('B', 3), resp('A', 3), null, { setor: 'C' }])).toEqual(['A', 'B']);
  });
  it('classificação de média nas bordas', () => {
    expect(classificarMedia(4.2).id).toBe('critico'); expect(classificarMedia(3.4).id).toBe('alto');
    expect(classificarMedia(2.6).id).toBe('moderado'); expect(classificarMedia(2.59).id).toBe('baixo');
    expect(classificarMedia(NaN)).toBeNull();
  });
});
describe('matriz, inventário e plano', () => {
  it('probabilidade por média', () => {
    expect(probabilidadeDaMedia(5)).toBe(4); expect(probabilidadeDaMedia(3.4)).toBe(3);
    expect(probabilidadeDaMedia(2.6)).toBe(2); expect(probabilidadeDaMedia(1)).toBe(1);
  });
  it('nível P×G e classes', () => {
    expect(nivelRisco(4, 4)).toMatchObject({ valor: 16, classe: 'critico' });
    expect(nivelRisco(3, 3)).toMatchObject({ valor: 9, classe: 'alto' });
    expect(nivelRisco(2, 2)).toMatchObject({ valor: 4, classe: 'moderado' });
    expect(nivelRisco(1, 1)).toMatchObject({ valor: 1, classe: 'baixo' });
    expect(nivelRisco(99, -5).valor).toBe(4); // clampa
  });
  it('inventário só moderado+ e só setor visível', () => {
    const inv = gerarInventario([...grupo('Alto', 6, 4), ...grupo('Baixo', 6, 1), ...grupo('Oculto', 2, 5)]);
    expect(inv.every((l) => l.setor === 'Alto')).toBe(true); expect(inv).toHaveLength(10);
  });
  it('inventário ordenado por nível desc', () => {
    const inv = gerarInventario(grupo('S', 6, 5));
    expect(inv[0].fator).toBe('violencia'); // gravidade 4 × probabilidade 4 = 16
    for (let i = 1; i < inv.length; i++) expect(inv[i - 1].nivel).toBeGreaterThanOrEqual(inv[i].nivel);
  });
  it('gravidade editável muda o nível', () => {
    const inv = gerarInventario(grupo('S', 6, 4), { carga: 1 });
    expect(inv.find((l) => l.fator === 'carga').nivel).toBe(3);
  });
  it('plano com prazo por classe e responsável vazio', () => {
    const plano = gerarPlano(gerarInventario(grupo('S', 6, 5)), '2026-12-14');
    expect(plano[0].prazo).toBe('2026-12-29'); // crítico: +15 dias
    expect(plano[0].responsavel).toBe(''); expect(plano[0].status).toBe('pendente');
  });
  it('prazos sugeridos', () => {
    expect(prazoSugeridoDias('critico')).toBe(15); expect(prazoSugeridoDias('alto')).toBe(30);
    expect(prazoSugeridoDias('moderado')).toBe(60); expect(prazoSugeridoDias('???')).toBe(60);
  });
  it('resumo do plano: vencidas e sem responsável', () => {
    const plano = [
      { id: 'a', setor: 'S', fator: 'carga', classe: 'alto', acao: 'x', responsavel: 'Ana', prazo: '2026-12-01', status: 'pendente' },
      { id: 'b', setor: 'S', fator: 'carga', classe: 'alto', acao: 'y', responsavel: '', prazo: '2027-01-01', status: 'concluida' },
    ];
    expect(resumoPlano(plano, '2026-12-14')).toEqual({ total: 2, concluidas: 1, vencidas: 1, semResponsavel: 1 });
  });
  it('ação inválida é descartada; status inválido vira pendente', () => {
    expect(normalizarAcao({ fator: 'inexistente' })).toBeNull();
    expect(normalizarAcao({ fator: 'carga', status: 'voando' }).status).toBe('pendente');
  });
  it('datas: somarDias e diasEntre', () => {
    expect(somarDias('2026-12-23', 10)).toBe('2027-01-02');
    expect(diasEntre('2026-12-14', '2026-12-23')).toBe(9);
    expect(diasEntre('x', '2026-12-23')).toBeNull(); expect(somarDias('x', 1)).toBeNull();
  });
});
describe('exportação, importação e estado', () => {
  it('CSV do inventário com cabeçalho', () => {
    const csv = inventarioCSV(gerarInventario(grupo('S', 6, 4)));
    expect(csv.split('\n').filter(Boolean)).toHaveLength(11); expect(csv).toContain('probabilidade,gravidade');
  });
  it('relatório traz norma, aviso SST e plano', () => {
    const md = relatorioMarkdown('Clínica Demo', grupo('S', 6, 4),
      gerarPlano(gerarInventario(grupo('S', 6, 4)), '2026-12-14'), '2026-12-14');
    expect(md).toContain('1.419/2024'); expect(md).toContain('não substitui o profissional de SST');
    expect(md).toContain('ADPF 1316'); expect(md).toContain('Plano de ação');
  });
  it('importação válida de agregado', () => {
    const j = JSON.parse(exportarAgregado('Demo', grupo('S', 6, 3), []));
    const v = validarImportacao(j); expect(v.ok).toBe(true); expect(v.setores[0].n).toBe(6);
  });
  it('importação rejeita formato errado', () => {
    expect(validarImportacao(null).ok).toBe(false);
    expect(validarImportacao({ versao: 2, tipo: 'nr1-pronta-agregado', setores: [] }).ok).toBe(false);
    expect(validarImportacao({ versao: 1, tipo: 'outro', setores: [] }).ok).toBe(false);
  });
  it('estado local roundtrip sem identificador', () => {
    const estado = JSON.parse(exportarEstado(EMPRESAS_DEMO));
    const v = validarEstado(estado); expect(v.ok).toBe(true); expect(v.empresas).toHaveLength(3);
  });
  it('estado inválido rejeitado', () => {
    expect(validarEstado({ versao: 9, empresas: [] }).ok).toBe(false);
    expect(validarEstado({ versao: 1, empresas: Array(21).fill({ nome: 'X' }) }).ok).toBe(false);
  });
  it('demo: Administrativo (4) suprimido, Enfermagem visível', () => {
    const r = resultadoEmpresa(EMPRESAS_DEMO[0].respostas);
    expect(r.suprimidos).toBe(1); expect(r.visiveis).toBe(2); expect(r.mediaGeral).toBeNull();
  });
  it('textoSeguro limpa HTML e corta', () => {
    expect(textoSeguro('<b>Setor</b>', 20)).toBe('bSetor/b'); expect(textoSeguro(42)).toBe('');
    expect(textoSeguro('a'.repeat(100), 10)).toHaveLength(10);
  });
  it('empresa com HTML no relatório é sanitizada', () => {
    expect(relatorioMarkdown('<script>x</script>', [], [], '2026-12-14')).not.toContain('<script>');
  });
});
describe('cobertura adicional', () => {
  it('distribuição soma 2×n notas por fator', () => {
    const s = agregarSetor('S', grupo('S', 7, 3));
    for (const f of s.fatores) expect(f.distribuicao.reduce((a, b) => a + b, 0)).toBe(14);
  });
  it('média ponderada da empresa respeita tamanhos dos grupos', () => {
    const r = resultadoEmpresa([...grupo('A', 15, 5), ...grupo('B', 5, 1)]);
    expect(r.mediaGeral).toBe(4);
  });
  it('inventário vazio sem respostas', () => expect(gerarInventario([])).toEqual([]));
  it('plano vazio a partir de inventário vazio', () => expect(gerarPlano([], '2026-12-14')).toEqual([]));
  it('resumo de plano vazio', () => expect(resumoPlano([], '2026-12-14')).toEqual({ total: 0, concluidas: 0, vencidas: 0, semResponsavel: 0 }));
  it('exportação com plano preserva responsável e prazo', () => {
    const plano = [{ id: 'a1', setor: 'S', fator: 'carga', classe: 'alto', acao: 'x', responsavel: 'RH', prazo: '2027-01-15', status: 'em-andamento', evidencia: 'ata' }];
    const j = JSON.parse(exportarAgregado('Demo', grupo('S', 6, 3), plano));
    expect(j.plano[0]).toMatchObject({ responsavel: 'RH', prazo: '2027-01-15', status: 'em-andamento' });
  });
  it('setor com espaços é aparado e agrupa junto', () => {
    const rs = [...grupo(' Enfermagem ', 3, 3), ...grupo('Enfermagem', 2, 3)];
    expect(agregarSetor('Enfermagem', rs).suprimido).toBe(false);
  });
});
