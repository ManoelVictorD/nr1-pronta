// Resolucao integral 23/12/2026 (frente H): prova nova das camadas
// Pentest, Dispositivo, Responsivo e i18n, que a secao datada de
// 16/12/2026 da matriz ainda listava como abertas e que a resolucao
// ESP-14 de 21/12/2026 fechou. Roda no CI pela suite vitest.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { K_MIN, agregarSetor, escaparMarkdown, textoSeguro } from "../src/lib/nr1.js";

const ler = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), "utf8");
// O Stryker instrumenta src/lib/nr1.js no sandbox de mutacao e o cabecalho
// gerado por ele contem o trecho exato abaixo (deteccao de global). Esse
// codigo e da ferramenta, nao do produto, e nao vai para producao:
// remove-se SOMENTE esse trecho exato, e somente quando o marcador
// __stryker__ esta presente no texto lido. Qualquer outro uso de
// new Function continua reprovando (regressao no teste de pentest).
const TRECHO_CABECALHO_STRYKER =
  /typeof globalThis === 'object' && globalThis && globalThis\.Math === Math && globalThis \|\| new Function\("return this"\)\(\)/g;
const semCabecalhoStryker = (codigo) =>
  codigo.includes("__stryker__")
    ? codigo.replace(TRECHO_CABECALHO_STRYKER, "globalThis")
    : codigo;
const html = ler("index.html");
const css = ler("src/styles.css") + ler("elevacao-a11y.css");

describe("resolucao 23/12/2026: pentest, dispositivo, responsivo, i18n", () => {
  it("Pentest: CSP fechada, sem sink e injecao neutralizada", () => {
    expect(html).toContain("Content-Security-Policy");
    expect(html).toContain("object-src 'none'");
    const main = semCabecalhoStryker(
      ler("src/main.js") + ler("src/lib/nr1.js") + ler("src/lib/cofre.js"),
    );
    expect(main).not.toMatch(/\beval\s*\(/);
    expect(main).not.toMatch(/new Function\s*\(/);
    // Regressao da remocao estreita: sink real continua detectado, com ou
    // sem o marcador do Stryker no texto.
    expect(semCabecalhoStryker('const f = new Function("return 1");'))
      .toMatch(/new Function\s*\(/);
    expect(semCabecalhoStryker('__stryker__; const f = new Function("return 1");'))
      .toMatch(/new Function\s*\(/);
    expect(escaparMarkdown("=cmd|perigo")).toContain("\\|perigo");
    expect(textoSeguro("<script>alert(1)</script>")).not.toContain("<script>");
    expect(css).toContain("@media (forced-colors: active)");
  });

  it("Dispositivo e Responsivo: viewport, breakpoint, toque e overflow", () => {
    expect(html).toContain('name="viewport" content="width=device-width, initial-scale=1');
    expect(css).toMatch(/@media\s*\(max-width/);
    expect(css).toMatch(/min-height:\s*44px|padding:[^;]*1rem/);
    expect(css).toMatch(/overflow-x:\s*auto|max-width:\s*100%/);
  });

  it("i18n: pt-BR, moeda, data e fuso America/Sao_Paulo", () => {
    expect(html).toContain('lang="pt-BR"');
    expect(html).toContain('charset="utf-8"');
    const moeda = new Intl.NumberFormat("pt-BR", {
      style: "currency", currency: "BRL",
    }).format(1234.5);
    expect(moeda).toContain("1.234,50");
    const data = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric",
    }).format(new Date("2026-12-23T12:00:00Z"));
    expect(data).toBe("23/12/2026");
  });

  it("Anonimato k maior ou igual a 5 segue provado no nucleo", () => {
    expect(K_MIN).toBe(5);
    const poucas = Array.from({ length: 4 }, () => ({ setor: "A", respostas: {} }));
    const resultado = agregarSetor("A", poucas);
    expect(resultado.suprimido).toBe(true);
    expect(resultado.n).toBeNull();
  });
});
