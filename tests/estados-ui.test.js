// @vitest-environment jsdom
// Estados da UI (A95): carregando (placeholder até o 1º render), vazio
// (nenhuma resposta / plano vazio com próxima ação) e erro (importação
// inválida com toast e recuperação). Executa src/main.js de verdade
// sobre o corpo real do index.html.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { exportarEstado } from '../src/lib/nr1.js';

const html = readFileSync(join(process.cwd(), 'index.html'), 'utf8');

beforeAll(async () => {
  // Sem sanitização por regex (CodeQL js/bad-tag-filter +
  // js/incomplete-multi-character-sanitization, 17/12): o parser
  // do DOM remove os elementos <script> de verdade, em qualquer
  // caixa/forma, antes de montar o corpo real do index.html.
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script').forEach((s) => s.remove());
  document.body.innerHTML = doc.body.innerHTML;
  // empresa sem respostas e sem plano: estados vazios
  localStorage.setItem('nr1-pronta-v1', exportarEstado([
    { id: 'demo-estados', nome: 'Empresa Estados Demo', respostas: [], plano: [] },
  ]));
  await import('../src/main.js');
});

describe('estados da UI — carregando, vazio, erro (A95)', () => {
  it('carregando: placeholder com aria-busy no HTML, substituído no render', () => {
    expect(html).toContain('class="carregando"');
    expect(html).toContain('Carregando o NR1 Pronta');
    expect(html).toContain('aria-busy="true"');
    expect(document.querySelector('.carregando')).toBeNull();
    expect(document.querySelector('h1')).not.toBeNull();
  });

  it('vazio: nenhuma resposta ainda, com próxima ação', () => {
    expect(document.body.textContent).toContain('Nenhuma resposta ainda');
    expect(document.body.textContent).toContain('Responda ao questionário');
  });

  it('erro: importação inválida mostra erro e mantém a tela utilizável', () => {
    const ta = document.getElementById('importar');
    ta.value = '{json quebrado';
    const botao = [...document.querySelectorAll('button')]
      .find((b) => b.textContent === 'Validar importação');
    botao.click();
    expect(document.getElementById('toast').textContent).toContain('JSON inválido');
    expect(document.querySelector('h1')).not.toBeNull();
  });
});
