import { describe, it, expect } from 'vitest';
import {
  PERGUNTAS, agregarSetor, exportarAgregado, gerarInventario, gerarPlano,
  relatorioMarkdown, resultadoEmpresa,
} from '../src/lib/nr1.js';

// ESP-12 e ESP-14 de 29/12/2026. Ator: a PME montando o inventario de
// riscos psicossociais. Objetivo: resultado por setor sem expor quem
// respondeu, e uma empresa nunca enxergando o dado da outra.
const resp = (setor, nota) => ({
  setor,
  notas: Object.fromEntries(PERGUNTAS.map((p) => [p.id, nota])),
});
const grupo = (setor, n, nota) => Array.from({ length: n }, () => resp(setor, nota));

describe('caso de uso: diagnostico anonimo ate o plano de acao', () => {
  it('fluxo principal: setor com k maior ou igual a 5 gera inventario', () => {
    const respostas = grupo('Producao', 6, 5);
    const resultado = resultadoEmpresa(respostas);
    expect(resultado.visiveis).toBe(1);
    const inventario = gerarInventario(respostas);
    expect(inventario.length).toBeGreaterThan(0);
    const plano = gerarPlano(inventario, '2026-12-29');
    expect(plano.length).toBe(inventario.length);
    expect(plano[0].prazo).toBeTruthy();
  });

  it('fluxo alternativo: setor pequeno suprime e nao vaza na exportacao', () => {
    const respostas = [...grupo('Producao', 6, 2), ...grupo('Diretoria', 3, 5)];
    const agregado = exportarAgregado('Empresa A', respostas, []);
    expect(agregado).not.toContain('Diretoria');
    expect(JSON.parse(agregado).setoresSuprimidos).toBe(1);
    const relatorio = relatorioMarkdown('Empresa A', respostas, [], '2026-12-29');
    expect(relatorio).toContain('suprimido');
  });

  it('fluxo de excecao: ninguem respondeu, nada e inventado', () => {
    const resultado = resultadoEmpresa([]);
    expect(resultado.visiveis).toBe(0);
    expect(resultado.mediaGeral).toBeNull();
    expect(gerarInventario([])).toEqual([]);
  });
});

describe('dois escopos: empresa A nao le o resultado da empresa B', () => {
  it('agregado de cada empresa so contem os setores dela', () => {
    const a = exportarAgregado('Empresa A', grupo('SetorA', 6, 4), []);
    const b = exportarAgregado('Empresa B', grupo('SetorB', 6, 4), []);
    expect(a).toContain('SetorA');
    expect(a).not.toContain('SetorB');
    expect(b).toContain('SetorB');
    expect(b).not.toContain('SetorA');
  });
});

describe('adivinhacao de erro: fronteira do k e nota fora da escala', () => {
  it('quatro respostas suprimem, cinco exibem', () => {
    expect(agregarSetor('X', grupo('X', 4, 5)).suprimido).toBe(true);
    expect(agregarSetor('X', grupo('X', 5, 5)).suprimido).toBe(false);
  });

  it('nota absurda nao quebra a media nem expoe o grupo', () => {
    const setor = agregarSetor('X', grupo('X', 5, 99));
    expect(setor.suprimido).toBe(true);
    expect(setor.mediaGeral).toBeNull();
  });
});
