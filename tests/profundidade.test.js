// Elevação 16/12/2026 — profundidade: propriedades (seed fixo), bordas,
// integração ponta a ponta, adversarial de exportação, axe, snapshot e
// orçamento de performance. Complementa tests/nr1.test.js sem removê-lo.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import axe from 'axe-core';
import {
  EMPRESAS_DEMO, FATORES, K_MIN, PERGUNTAS, agregarSetor, classificarMedia,
  dataValidaISO, diasEntre, escaparMarkdown, exportarAgregado, exportarEstado,
  gerarInventario, gerarPlano, inventarioCSV, nivelRisco, normalizarResposta,
  probabilidadeDaMedia, relatorioMarkdown, resultadoEmpresa, resumoPlano,
  somarDias, textoSeguro, validarEstado, validarImportacao,
} from '../src/lib/nr1.js';

// PRNG determinístico (mulberry32) — propriedade reproduzível, sem flake.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const resposta = (setor, nota) => ({
  setor, notas: Object.fromEntries(PERGUNTAS.map((p) => [p.id, nota])),
});

describe('propriedades — anonimato k≥5 sob qualquer entrada (seed fixo)', () => {
  it('grupo <5 nunca expõe média/n/distribuição; ≥5 sempre expõe consistente', () => {
    const rand = rng(20261216);
    for (let rodada = 0; rodada < 300; rodada++) {
      const n = Math.floor(rand() * 12);
      const grupo = Array.from({ length: n }, () => ({
        setor: 'Setor X',
        notas: Object.fromEntries(PERGUNTAS.map((p) => [p.id, 1 + Math.floor(rand() * 5)])),
        nome: 'Identificador que deve sumir',
      }));
      const r = agregarSetor('Setor X', grupo);
      if (n < K_MIN) {
        expect(r.suprimido).toBe(true);
        expect(r.n).toBeNull(); expect(r.fatores).toBeNull(); expect(r.mediaGeral).toBeNull();
      } else {
        expect(r.suprimido).toBe(false); expect(r.n).toBe(n);
        for (const f of r.fatores) {
          expect(f.distribuicao.reduce((a, b) => a + b, 0)).toBe(2 * n);
          expect(f.media).toBeGreaterThanOrEqual(1); expect(f.media).toBeLessThanOrEqual(5);
        }
      }
      expect(JSON.stringify(r)).not.toContain('Identificador');
    }
  });

  it('monotonicidade: subir todas as notas nunca derruba média nem classe', () => {
    const ordem = { baixo: 0, moderado: 1, alto: 2, critico: 3 };
    let anterior = -1;
    for (let nota = 1; nota <= 5; nota++) {
      const r = agregarSetor('S', Array.from({ length: 5 }, () => resposta('S', nota)));
      expect(r.mediaGeral).toBe(nota);
      expect(ordem[r.classeGeral]).toBeGreaterThanOrEqual(anterior);
      anterior = ordem[r.classeGeral];
    }
  });

  it('exportação nunca contém resposta individual nem setor suprimido (propriedade)', () => {
    const rand = rng(42);
    for (let rodada = 0; rodada < 100; rodada++) {
      const respostas = [
        ...Array.from({ length: Math.floor(rand() * 4) }, () => resposta('Pequeno', 5)),
        ...Array.from({ length: 5 + Math.floor(rand() * 5) }, () => resposta('Grande', 3)),
      ];
      const json = exportarAgregado('Empresa', respostas, []);
      expect(json).not.toContain('Pequeno');
      expect(json).not.toContain('"notas"');
      expect(validarImportacao(JSON.parse(json)).ok).toBe(true);
    }
  });
});

describe('bordas — classificação, probabilidade, matriz P×G completa', () => {
  it('fora de 1–5 / NaN / infinito = null (nunca classe inventada)', () => {
    for (const v of [0, 0.99, 5.01, 99, NaN, Infinity, -Infinity, '3', null]) {
      expect(classificarMedia(v)).toBeNull();
      expect(probabilidadeDaMedia(v)).toBeNull();
    }
    expect(classificarMedia(1).id).toBe('baixo');
    expect(classificarMedia(5).id).toBe('critico');
  });
  it('matriz 4×4 inteira com classes nas fronteiras 4/8/12', () => {
    const esperado = {
      '1,1': 'baixo', '1,3': 'baixo', '1,4': 'moderado', '2,2': 'moderado',
      '2,3': 'moderado', '2,4': 'alto', '3,3': 'alto', '3,4': 'critico', '4,4': 'critico',
    };
    for (let p = 1; p <= 4; p++) for (let g = 1; g <= 4; g++) {
      const n = nivelRisco(p, g);
      expect(n.valor).toBe(p * g);
      if (esperado[`${p},${g}`]) expect(n.classe).toBe(esperado[`${p},${g}`]);
    }
    expect(nivelRisco(99, -5)).toMatchObject({ probabilidade: 4, gravidade: 1 });
    expect(nivelRisco(NaN, undefined)).toMatchObject({ probabilidade: 1, gravidade: 1 });
  });
});

describe('datas — calendário real, sem rollover silencioso', () => {
  it('2026-02-30 e 2026-13-01 são inválidas em toda a superfície', () => {
    expect(dataValidaISO('2026-02-30')).toBe(false);
    expect(dataValidaISO('2026-13-01')).toBe(false);
    expect(dataValidaISO('2024-02-29')).toBe(true); // bissexto
    expect(dataValidaISO('2026-02-29')).toBe(false);
    expect(somarDias('2026-02-30', 1)).toBeNull();
    expect(diasEntre('2026-02-30', '2026-03-01')).toBeNull();
    expect(somarDias('2026-12-16', 15)).toBe('2026-12-31');
    expect(somarDias('2026-12-16', 1.5)).toBeNull();
    expect(diasEntre('2026-12-16', '2026-12-16')).toBe(0);
    expect(diasEntre('2026-12-17', '2026-12-16')).toBe(-1);
  });
});

describe('exportação adversarial — CSV e markdown', () => {
  it('CSV: formula injection neutralizada (=, +, -, @)', () => {
    const linhas = ['=2+5', '+cmd', '-cmd', '@cmd'].map((setor) => ({
      setor, fatorNome: 'F', media: 3, n: 5, probabilidade: 2, gravidade: 2,
      nivel: 4, classe: 'moderado', medidaSugerida: '=HYPERLINK("x")',
    }));
    const csv = inventarioCSV(linhas);
    for (const celula of ['"=2+5"', '"+cmd"', '"-cmd"', '"@cmd"', '"=HYPERLINK']) {
      expect(csv).not.toContain(celula);
    }
    expect(csv).toContain('"\'=2+5"');
  });
  it('markdown: setor/empresa/responsável não injetam link nem título', () => {
    const respostas = Array.from({ length: 5 }, () => resposta('[clique](https://evil.exemplo)', 5));
    const md = relatorioMarkdown('# Título [x](https://evil.exemplo)', respostas,
      [{ fator: 'carga', setor: 'S', classe: 'critico', acao: 'a', responsavel: '[r](https://evil.exemplo)', prazo: '2026-12-31', status: 'pendente', evidencia: '' }],
      '2026-12-16');
    expect(md).not.toContain('[clique](https://evil.exemplo)');
    expect(md).not.toContain('[r](https://evil.exemplo)');
    expect(escaparMarkdown('a|b#c')).toBe('a\\|b\\#c');
  });
  it('textoSeguro remove bidi/zero-width e não parte emoji', () => {
    expect(textoSeguro('a\u202Eevil\u2066b')).toBe('aevilb');
    expect(textoSeguro('😀😀😀', 2)).toBe('😀😀');
  });
});

describe('importação/estado adversarial', () => {
  it('setor duplicado e n absurdo recusados; ids de empresa regenerados', () => {
    const base = { versao: 1, tipo: 'nr1-pronta-agregado', empresa: 'E', plano: [] };
    expect(validarImportacao({ ...base, setores: [{ setor: 'A', n: 5 }, { setor: 'A', n: 6 }] }).ok).toBe(false);
    expect(validarImportacao({ ...base, setores: [{ setor: 'A', n: 10 ** 12 }] }).ok).toBe(false);
    const estado = validarEstado({ versao: 1, empresas: [
      { id: 'x', nome: 'A', respostas: [], plano: [] },
      { id: 'x', nome: 'B', respostas: [], plano: [] },
      { id: 'x-2', nome: 'C', respostas: [], plano: [] },
    ] });
    expect(estado.ok).toBe(true);
    expect(new Set(estado.empresas.map((e) => e.id)).size).toBe(3);
  });
  it('normalizarResposta: proto/constructor não poluem', () => {
    const r = normalizarResposta(JSON.parse(
      `{"setor":"S","notas":${JSON.stringify(Object.fromEntries(PERGUNTAS.map((p) => [p.id, 3])))},"__proto__":{"poluido":1}}`));
    expect(r.setor).toBe('S');
    expect({}.poluido).toBeUndefined();
  });
});

describe('integração — demo até plano/exportação', () => {
  it('fluxo completo da Clínica Demo é consistente', () => {
    const clinica = EMPRESAS_DEMO[0];
    const resultado = resultadoEmpresa(clinica.respostas);
    expect(resultado.suprimidos).toBe(1); // Administrativo (4)
    expect(resultado.mediaGeral).toBeNull(); // anti-diferenciação
    const inventario = gerarInventario(clinica.respostas);
    expect(inventario.length).toBeGreaterThan(0);
    expect(inventario.every((l) => l.setor !== 'Administrativo')).toBe(true);
    const plano = gerarPlano(inventario, '2026-12-16');
    expect(plano).toHaveLength(inventario.length);
    expect(plano.every((a) => dataValidaISO(a.prazo))).toBe(true);
    expect(resumoPlano(plano, '2026-12-16')).toMatchObject({ total: plano.length, concluidas: 0 });
    const estado = JSON.parse(exportarEstado(EMPRESAS_DEMO));
    expect(validarEstado(estado).ok).toBe(true);
    expect(FATORES).toHaveLength(10);
  });
  it('snapshot estrutural do CSV da demo (regressão visual de formato)', () => {
    const csv = inventarioCSV(gerarInventario(EMPRESAS_DEMO[1].respostas));
    expect(csv).toMatchSnapshot();
  });
  it('performance: agregar 5.000 respostas dentro do orçamento', () => {
    const respostas = Array.from({ length: 5000 }, (_, i) => resposta(`Setor ${i % 20}`, 1 + (i % 5)));
    const t0 = performance.now();
    const r = resultadoEmpresa(respostas);
    expect(r.visiveis).toBe(20);
    expect(performance.now() - t0).toBeLessThan(2000);
  });
});

describe('acessibilidade — axe no HTML publicado', () => {
  it('index.html sem violações axe (regras aplicáveis a documento estático)', async () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const dom = new JSDOM(html, { url: 'https://exemplo.local/' });
    const resultado = await axe.run(dom.window.document.documentElement, {
      rules: { 'color-contrast': { enabled: false } }, // jsdom não computa layout/cor
    });
    expect(resultado.violations.map((v) => v.id)).toEqual([]);
    expect(dom.window.document.documentElement.lang).toBe('pt-BR');
  });
});
