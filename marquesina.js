// Lógica pura de la marquesina: sin DOM, igual en todos los celulares.
// La fuente es propia (puntos LED) para que el texto mida lo mismo en cada teléfono.
(function (g) {
  const COLS = 28; // columnas de LED que muestra cada celular
  const ROWS = 11; // 2 de tilde, 1 de aire, 7 de letra, 1 debajo
  const ASCII =
    '0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 ' +
    '2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 ' +
    '1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 ' +
    '0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 ' +
    '7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E ' +
    '7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314080814 0304780403 6159494D43';
  const GLYPH = {};
  const parse = h => h.match(/../g).map(x => parseInt(x, 16));
  ASCII.split(' ').forEach((h, i) => { GLYPH[String.fromCharCode(32 + i)] = parse(h); });
  GLYPH.X = parse('6314081463');
  GLYPH['¡'] = [0x7d];
  GLYPH['¿'] = parse('30484D4020');
  GLYPH['♥'] = parse('0E1F3F7E3F1F0E');
  // Marcas: [columna, fila] sobre una letra de 5 columnas
  const MARK = {
    '\u0301': [[3, 0], [2, 1]], '\u0300': [[1, 0], [2, 1]], '\u0302': [[2, 0], [1, 1], [3, 1]],
    '\u0303': [[0, 1], [1, 0], [2, 1], [3, 1], [4, 0]], '\u0308': [[1, 1], [3, 1]], '\u0327': [[2, 10]]
  };
  const HEARTS = /[❤♡💛💚💙💜🧡🖤🤍💖💕]\uFE0F?/gu;

  function clean(text) {
    const src = text.replace(HEARTS, '♥').replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, '-').toUpperCase().normalize('NFD');
    let out = '';
    for (const c of src) if (GLYPH[c] || (MARK[c] && out)) out += c;
    return out.normalize('NFC').replace(/\s+/g, ' ').trim();
  }
  // Texto -> lista de columnas; cada una es una máscara de ROWS bits (bit 0 = fila de arriba)
  function columns(text) {
    const cols = [];
    let start = 0;
    for (const c of clean(text).normalize('NFD')) {
      if (MARK[c]) {
        const w = cols.length - 1 - start, shift = w === 5 ? 0 : Math.round((w - 5) / 2);
        for (const [x, y] of MARK[c]) { const i = start + x + shift; if (i >= start && i < start + w) cols[i] |= 1 << y; }
        continue;
      }
      start = cols.length;
      if (c === ' ') { cols.push(0, 0, 0); continue; }
      let b = GLYPH[c].slice();
      while (b[0] === 0) b.shift();
      while (b[b.length - 1] === 0) b.pop();
      for (const v of b) cols.push(v << 3);
      cols.push(0);
    }
    return cols;
  }
  // Corrimiento global en columnas para una hora dada (ms). Es lo único que hay que sincronizar.
  function step(ms, n, len, speed) {
    const period = n * COLS + len;
    return Math.floor(((ms / 1000) * speed) % period);
  }
  // Máscara de LED encendidos en la columna x del celular `place` (0 = el de más a la izquierda)
  function lit(cols, place, x, s, n) {
    const i = place * COLS + x - n * COLS + s;
    return i >= 0 && i < cols.length ? cols[i] : 0;
  }
  // El encabezado Date tiene precisión de 1 s; cruzando varias muestras se acota mucho mejor.
  // muestras: {sent, recv, date} en ms. Devuelve {offset, error} o null si se contradicen.
  function clockOffset(samples) {
    let lo = -Infinity, hi = Infinity;
    for (const s of samples) { lo = Math.max(lo, s.date - s.recv); hi = Math.min(hi, s.date + 1000 - s.sent); }
    return samples.length && lo <= hi ? { offset: (lo + hi) / 2, error: (hi - lo) / 2 } : null;
  }
  const api = { COLS, ROWS, clean, columns, step, lit, clockOffset };
  if (typeof module !== 'undefined') module.exports = api; else g.Marquesina = api;
})(this);
