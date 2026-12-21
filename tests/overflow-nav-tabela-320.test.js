// @vitest-environment node
// Regressao AUD-02 21/12/2026: em 320px a nav principal vazava ate 339px
// (flex sem quebra) e a linha da tabela ate 330px (table display:block).
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
describe("overflow horizontal em 320px (nav e tabela)", () => {
  it("nav principal quebra de linha e pode encolher", () => {
    expect(css).toMatch(/\.faixa-campo nav\{[^}]*flex-wrap:wrap/);
    expect(css).toMatch(/\.faixa-campo nav\{[^}]*min-width:0/);
  });
  it("main reserva altura para o rodape nao saltar (CLS AUD-04)", () => {
    expect(css).toMatch(/main\{[^}]*min-height:100svh/);
  });
  it("tabela nao usa display:block e fica em regiao rolavel focavel nomeada", () => {
    expect(css).not.toContain("table{display:block");
    expect(css).toContain(".tabela-rolagem{overflow-x:auto;max-width:100%}");
    expect(js).toContain("wrap.tabIndex = 0");
    expect(js).toContain("setAttribute('role', 'region')");
    expect(js).toContain("tabelaRolavel(tab, 'Resultado por fator");
    expect(js).toContain("tabelaRolavel(tab, 'Inventário de riscos");
  });
});
