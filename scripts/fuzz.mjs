// Fuzzing (A46): respostas/importação hostis nunca quebram nem furam o k ≥ 5.
import { PERGUNTAS, normalizarResposta, agregarSetor, resultadoEmpresa, gerarInventario,
  gerarPlano, relatorioMarkdown, exportarAgregado, validarImportacao, validarEstado } from '../src/lib/nr1.js';
let seed = 20261214; const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const ALF = 'abc019 .-/()@<>"\'\u0000áéç'; const lixo = (m = 80) => Array.from({ length: Math.floor(rand() * m) }, () => ALF[Math.floor(rand() * ALF.length)]).join('');
const valor = () => { const r = rand(); return r < .5 ? lixo() : r < .65 ? Math.floor(rand() * 1e9) : r < .75 ? null : r < .85 ? { setor: lixo(8) } : [lixo(8)]; };
let falhas = 0;
for (let i = 0; i < 2000; i++) {
  try {
    const n = Math.floor(rand() * 9); // 0–8 respostas: cruza o limiar k=5
    const respostas = Array.from({ length: n }, () => ({
      setor: rand() < .8 ? 'SetorFuzz' : lixo(10),
      nome: lixo(20), email: lixo(20),
      notas: Object.fromEntries(PERGUNTAS.map((p) => [p.id, 1 + Math.floor(rand() * 7)])),
    }));
    const s = agregarSetor('SetorFuzz', respostas);
    const validas = respostas.map(normalizarResposta).filter((r) => r && r.setor === 'SetorFuzz').length;
    if (validas < 5 && !s.suprimido) throw new Error('k<5 exibido');
    if (s.suprimido && (s.mediaGeral !== null || s.fatores !== null)) throw new Error('suprimido vazou média');
    const r = resultadoEmpresa(respostas);
    if (r.suprimidos > 0 && r.mediaGeral !== null) throw new Error('média geral com setor suprimido');
    const inv = gerarInventario(respostas); gerarPlano(inv, lixo(12));
    relatorioMarkdown(lixo(200), respostas, [], lixo(12));
    const exp = exportarAgregado(lixo(50), respostas, []);
    if (exp.includes('"notas"')) throw new Error('exportou resposta individual');
    validarImportacao(valor()); validarEstado(valor());
  } catch (e) { falhas++; console.error('FUZZ FALHOU:', e.message); }
}
if (falhas) { console.error(`FUZZ: ${falhas} falha(s)`); process.exit(1); }
console.log('FUZZ OK: 2000 iterações sem crash nem furo no anonimato k ≥ 5.');
