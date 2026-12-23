const test = require('node:test'), assert = require('node:assert'), M = require('./marquesina.js');
test('conserva tildes, ñ y signos; saca lo que no se puede mostrar', () => {
  assert.equal(M.clean('¡Mañana, Perú! 🎸 ❤️'), '¡MAÑANA, PERÚ! ♥');
});
test('la fila completa muestra el texto entero y sin cortes', () => {
  const c = M.columns('HOLA MUNDO ÑANDÚ'), n = 6, s = n * M.COLS, out = [];
  for (let p = 0; p < n; p++) for (let x = 0; x < M.COLS; x++) out.push(M.lit(c, p, x, s, n));
  assert.deepEqual(out.slice(0, c.length), c);
});
test('lo que sale de un celular entra en el de su izquierda', () => {
  const c = M.columns('HOLA'), n = 3;
  for (let s = 0; s < n * M.COLS + c.length; s++) assert.equal(M.lit(c, 1, 0, s, n), M.lit(c, 0, M.COLS - 1, s + 1, n));
});
test('corrige un reloj adelantado', () => {
  const err = 3400, samples = [];
  for (let i = 0; i < 10; i++) { const real = 1e12 + 137 + i * 290; samples.push({ sent: real + err, recv: real + err + 60, date: Math.floor((real + 30) / 1000) * 1000 }); }
  const r = M.clockOffset(samples);
  assert.ok(Math.abs(r.offset + err) <= r.error && r.error < 200, JSON.stringify(r));
});
test('una hora congelada se descarta', () => {
  assert.equal(M.clockOffset([0, 1500].map(t => ({ sent: t, recv: t + 50, date: 0 }))), null);
});
