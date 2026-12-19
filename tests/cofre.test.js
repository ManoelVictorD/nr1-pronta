import { describe, it, expect } from 'vitest';
import { cifrarComChave, decifrarComChave, ehCifrado } from '../src/lib/cofre.js';

describe('cofre local (ESP-13)', () => {
  it('cifra e decifra com AES-GCM; texto claro não vaza no salvo', async () => {
    const chave = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const salvo = await cifrarComChave(chave, '{"nome":"Empresa Secreta"}');
    expect(ehCifrado(salvo)).toBe(true);
    expect(salvo).not.toContain('Empresa Secreta');
    expect(await decifrarComChave(chave, salvo)).toBe('{"nome":"Empresa Secreta"}');
    expect(ehCifrado('{"nome":"x"}')).toBe(false);
  });
});

describe('cofre local: degradacao e IndexedDB (Onda G5)', () => {
  it('sem IndexedDB, cifrarTexto degrada para texto e decifrarTexto devolve null', async () => {
    const { cifrarTexto, decifrarTexto } = await import('../src/lib/cofre.js');
    expect(await cifrarTexto('estado', 'db-teste')).toBe('estado');
    expect(await decifrarTexto('estado', 'db-teste')).toBeNull();
    expect(await decifrarTexto('{"__cofre":1,"iv":"AA==","ct":"AA=="}', 'db-teste')).toBeNull();
    expect(ehCifrado('nao-json')).toBe(false);
    expect(ehCifrado('null')).toBe(false);
  });

  it('com IndexedDB falso, gera chave nao extraivel, guarda e reusa', async () => {
    const { cifrarTexto, decifrarTexto } = await import('../src/lib/cofre.js');
    const guardado = new Map();
    const fakeIndexedDB = {
      open() {
        const req = {};
        queueMicrotask(() => {
          req.result = {
            createObjectStore() {},
            transaction() {
              const tx = {};
              tx.objectStore = () => ({
                get(chave) {
                  const getReq = { result: guardado.get(chave) };
                  queueMicrotask(() => getReq.onsuccess());
                  return getReq;
                },
                put(valor, chave) {
                  guardado.set(chave, valor);
                  queueMicrotask(() => tx.oncomplete && tx.oncomplete());
                },
              });
              return tx;
            },
          };
          if (!guardado.has('__criado')) {
            guardado.set('__criado', true);
            req.onupgradeneeded && req.onupgradeneeded();
          }
          req.onsuccess();
        });
        return req;
      },
    };
    globalThis.indexedDB = fakeIndexedDB;
    try {
      const salvo = await cifrarTexto('{"nome":"Empresa Secreta"}', 'db-falso');
      expect(ehCifrado(salvo)).toBe(true);
      expect(salvo).not.toContain('Empresa Secreta');
      expect(await decifrarTexto(salvo, 'db-falso')).toBe('{"nome":"Empresa Secreta"}');
      const salvo2 = await cifrarTexto('outro', 'db-falso');
      expect(await decifrarTexto(salvo2, 'db-falso')).toBe('outro');
    } finally {
      delete globalThis.indexedDB;
    }
  });
});
