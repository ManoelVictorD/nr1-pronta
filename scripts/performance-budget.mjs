/**
 * performance-budget.mjs — budget de performance medido (A86).
 * Mede bytes (bruto e gzip) do build em dist/ e reprova (exit 1) acima
 * do teto ratchet em scripts/performance-budget.json. Teto = medido na
 * elevação +15%; só sobe com justificativa registrada na matriz.
 * Uso: npm run build && node scripts/performance-budget.mjs
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(readFileSync(join(raiz, 'scripts', 'performance-budget.json'), 'utf8'));

function arquivos(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    // screenshots/ do manifest (A125) só é buscada pela tela de
    // instalação do PWA, nunca no carregamento: fora do orçamento de
    // runtime, que continua com o mesmo teto medido.
    if (e.isDirectory() && e.name === 'screenshots') return [];
    return e.isDirectory() ? arquivos(p) : [p];
  });
}
let total = 0; let totalGzip = 0;
for (const rel of cfg.paths) {
  for (const f of arquivos(join(raiz, rel))) {
    const buf = readFileSync(f);
    total += buf.length;
    totalGzip += gzipSync(buf).length;
  }
}
console.log(`performance budget: dist=${total} bytes (gzip ${totalGzip}); teto maxBytes=${cfg.maxBytes}, maxGzipBytes=${cfg.maxGzipBytes} (${cfg.nota})`);
if (total > cfg.maxBytes || totalGzip > cfg.maxGzipBytes) {
  console.error('FALHOU: performance budget estourado');
  process.exit(1);
}
console.log('OK: dentro do orçamento de performance.');
