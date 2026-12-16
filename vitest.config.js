import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.js'],
    environment: 'node',
    coverage: {
      provider: 'v8',
      // Núcleo puro sob threshold; src/main.js (DOM) é coberto pelo
      // console-check/E2E no CI (A39), não por coverage unitário.
      include: ['src/lib/**/*.js'],
      reporter: ['text', 'json-summary'],
      // Medido 16/12/2026: 97/87/100/100 — régua só sobe.
      thresholds: { statements: 95, branches: 85, functions: 95, lines: 95 },
    },
  },
});
