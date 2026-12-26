/* Tekenmotor: tekent potloodstreken in de tijd. Blad = 1000 x 750 eenheden.
   Een les bestaat uit stappen, een stap uit delen {zeg, doe:[opdrachten]}. Zie LEESMIJ.md. */
(function () {
  const W = 1000, H = 750;
  const POTLOOD = '#2e2e2e', KOOL = '#1a1918', HULP = '#4f86b8', NADRUK = '#c2255c';

  function toeval(z) { return () => { z |= 0; z = z + 0x6D2B79F5 | 0; let t = Math.imul(z ^ z >>> 15, 1 | z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const klem = (v, a, b) => Math.max(a, Math.min(b, v));

  /* vloeiende kromme door punten (centripetale Catmull-Rom) */
  function glad(p, dicht) {
    if (p.length < 3 && !dicht) return recht(p);
    const n = p.length, uit = [], P = i => dicht ? p[(i + n) % n] : p[klem(i, 0, n - 1)];
    const m = dicht ? n : n - 1;
    for (let i = 0; i < m; i++) {
      let p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      if (p0 === p1) p0 = [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
      if (p3 === p2) p3 = [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
      const d = (a, b) => Math.max(1e-3, Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1])));
      const t0 = 0, t1 = d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
      const st = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 4));
      const L = (a, b, ta, tb, t) => [(a[0] * (tb - t) + b[0] * (t - ta)) / (tb - ta), (a[1] * (tb - t) + b[1] * (t - ta)) / (tb - ta)];
      for (let k = 0; k < st; k++) {
        const t = t1 + (t2 - t1) * k / st;
        const a1 = L(p0, p1, t0, t1, t), a2 = L(p1, p2, t1, t2, t), a3 = L(p2, p3, t2, t3, t);
        uit.push(L(L(a1, a2, t0, t2, t), L(a2, a3, t1, t3, t), t1, t2, t));
      }
    }
    uit.push(dicht ? uit[0].slice() : p[n - 1].slice());
    return uit;
  }
  function recht(p) {
    const uit = [];
    for (let i = 0; i < p.length - 1; i++) {
      const s = Math.max(1, Math.ceil(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) / 4));
      for (let k = 0; k < s; k++) uit.push([p[i][0] + (p[i + 1][0] - p[i][0]) * k / s, p[i][1] + (p[i + 1][1] - p[i][1]) * k / s]);
    }
    uit.push(p[p.length - 1]); return uit;
  }
  function ovaal(x, y, rx, ry, hoek, van, tot) {
    const uit = [], h = (hoek || 0) * Math.PI / 180, a = van === undefined ? -100 : van, b = tot === undefined ? 268 : tot;
    const n = Math.max(12, Math.ceil(Math.abs(b - a) / 360 * (rx + ry) * Math.PI / 4));
    for (let i = 0; i <= n; i++) {
      const t = (a + (b - a) * i / n) * Math.PI / 180, u = rx * Math.cos(t), v = ry * Math.sin(t);
      uit.push([x + u * Math.cos(h) - v * Math.sin(h), y + u * Math.sin(h) + v * Math.cos(h)]);
    }
    return uit;
  }
  /* vorm: {p:[..],dicht} | {ovaal:[x,y,rx,ry,hoek,van,tot]} | {recht:[..]} | [vorm, vorm...] (aan elkaar) */
  function punten(v) {
    if (Array.isArray(v) && typeof v[0][0] === 'number') return glad(v);
    if (Array.isArray(v)) return [].concat(...v.map(punten));
    if (v.ovaal) return ovaal(...v.ovaal);
    if (v.recht) return recht(v.recht);
    return glad(v.p, v.dicht);
  }
  function binnen(q, x, y) {
    let r = false;
    for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
      const a = q[i], b = q[j];
      if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) r = !r;
    }
    return r;
  }
  /* vormen verplaatsen: zet(vorm, x, y, hoek, schaalX, schaalY) en spiegel(vorm, as) */
  function elk(v, f) {
    if (Array.isArray(v)) return typeof v[0] === 'number' ? f(v) : v.map(d => elk(d, f));
    if (v.ovaal) return { recht: ovaal(...v.ovaal).map(f) };
    return v.recht ? { recht: v.recht.map(f) } : { p: v.p.map(f), dicht: v.dicht };
  }
  function zet(v, x, y, hoek, sx, sy) {
    const h = (hoek || 0) * Math.PI / 180, c = Math.cos(h), s = Math.sin(h), a = sx === undefined ? 1 : sx, b = sy === undefined ? a : sy;
    return elk(v, p => [x + p[0] * a * c - p[1] * b * s, y + p[0] * a * s + p[1] * b * c]);
  }
  const spiegel = (v, as) => elk(v, p => [2 * (as === undefined ? 500 : as) - p[0], p[1]]);
  const pad = q => { const p = new Path2D(); q.forEach((a, i) => i ? p.lineTo(a[0], a[1]) : p.moveTo(a[0], a[1])); p.closePath(); return p; };

  /* papierkorrel: de streek raakt enkel de toppen van het papier */
  const korrels = {};
  function korrel(kleur, sterk, grof) {
    const s = kleur + sterk + (grof || ''); if (korrels[s]) return korrels[s];
    const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
    const x = c.getContext('2d'), d = x.createImageData(n, n), r = toeval(7);
    const a = new Float32Array(n * n).map(() => r()), b = new Float32Array(n * n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      let t = 0; for (const [u, v, w] of [[0, 0, .4], [1, 0, .15], [0, 1, .15], [n - 1, 0, .15], [0, n - 1, .15]]) t += a[((i + u) % n) * n + (j + v) % n] * w;
      b[i * n + j] = t;
    }
    if (grof) { // houtskool: grovere, rondere korrel
      const m = new Float32Array(n * n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { let t = 0; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) t += b[((i + u + n) % n) * n + (j + v + n) % n] * (2 - Math.abs(u)) * (2 - Math.abs(v)) / 16; m[i * n + j] = .5 + (t - .5) * 2; }
      b.set(m);
    }
    const k = [1, 3, 5].map(i => parseInt(kleur.slice(i, i + 2), 16));
    for (let i = 0; i < n * n; i++) { d.data.set(k, i * 4); d.data[i * 4 + 3] = 255 * klem((b[i] - .5) * 3.2 + sterk, .04, 1); }
    x.putImageData(d, 0, 0);
    const p = x.createPattern(c, 'repeat'); if (grof) p.setTransform(new DOMMatrix().scale(grof));
    return korrels[s] = p;
  }

  /* ---------- opdrachten omzetten naar streken ---------- */
  let zaad = 1;
  function toonFunctie(o) {
    const vl = (o.vlekken || []).map(v => { const h = -(v[4] || 0) * Math.PI / 180; return [v[0], v[1], v[2], v[3], Math.cos(h), Math.sin(h), v[5]]; });
    return (x, y) => {
      let t = o.basis || 0;
      for (const v of vl) {
        const dx = x - v[0], dy = y - v[1], a = (dx * v[4] - dy * v[5]) / v[2], b = (dx * v[5] + dy * v[4]) / v[3], d = a * a + b * b;
        if (d < 1) t += v[6] * (1 - d) * (1 - d);
      }
      return klem(t, 0, 1);
    };
  }
  function richting(o) {
    const veld = o.veld;
    if (!veld) { const h = (o.hoek === undefined ? -45 : o.hoek) * Math.PI / 180; return () => h; }
    const v = veld.map(([x, y, h]) => [x, y, Math.cos(h * Math.PI / 180), Math.sin(h * Math.PI / 180)]);
    return (x, y) => {
      let c = 0, s = 0;
      for (const q of v) { const g = 1 / (((x - q[0]) ** 2 + (y - q[1]) ** 2) ** 1.5 + 50); c += g * q[2]; s += g * q[3]; }
      return Math.atan2(s, c);
    };
  }
  function streken(o) {
    if (o._s) return o._s;
    const r = toeval(o.zaad || (o._z = o._z || ++zaad * 97)), uit = [];
    if (o.op === 'lijn' || o.op === 'hulp') {
      const q = punten(o.v), hulp = o.op === 'hulp';
      let len = 0; for (let i = 1; i < q.length; i++) len += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]);
      uit.push({ soort: 'lijn', q, w: o.dik || (hulp ? 3 : o.kool ? 5 : 3.4), laag: hulp ? 'hulp' : 'lijn', kool: o.kool, kleur: o.kleur || (hulp ? HULP : o.kool ? KOOL : POTLOOD), a: o.a || (hulp ? .75 : .95), len, f: r() * 9, spits: o.spits !== false && !hulp, dun: o.dun, weg: o.buiten && (n => q.map(a => n.some(b => binnen(b, a[0], a[1]))))(o.buiten.map(punten)) });
      uit.gewicht = len + (o.kort ? 12 : 60);
    } else if (o.op === 'toon' || o.op === 'vacht' || o.op === 'gom') {
      const q = punten(o.v), nee = (o.buiten || []).map(punten), t = toonFunctie(o), ri = richting(o), vacht = o.op === 'vacht', gom = o.op === 'gom';
      const x0 = Math.min(...q.map(a => a[0])), x1 = Math.max(...q.map(a => a[0])), y0 = Math.min(...q.map(a => a[1])), y1 = Math.max(...q.map(a => a[1]));
      nee.forEach(n => { n._b = [Infinity, -Infinity, Infinity, -Infinity]; for (const a of n) { n._b[0] = Math.min(n._b[0], a[0]); n._b[1] = Math.max(n._b[1], a[0]); n._b[2] = Math.min(n._b[2], a[1]); n._b[3] = Math.max(n._b[3], a[1]); } });
      const kool = o.kool && !vacht, st = o.stap || (kool ? 11 : vacht ? 8 : 7), len = o.len || (kool ? 60 : vacht ? 24 : 26), w = o.dik || (kool ? 13 : vacht ? 1.7 : 2.3);
      const passes = vacht ? [[0, 0], [.32, .12], [.55, -.12]] : o.fijn ? [[0, 0], [.2, .5], [.4, -.4], [.6, 1]] : [[0, 0], [.3, .35], [.55, -.35]];
      passes.forEach(([min, dh], pi) => {
        const deel = [];
        for (let y = y0 - st; y < y1 + st; y += st) for (let x = x0 - st; x < x1 + st; x += st) {
          const px = x + (r() - .5) * st * 1.6, py = y + (r() - .5) * st * 1.6;
          const k1 = r(), k2 = r(), k3 = r();
          const tt = t(px, py); if (tt <= min + .025) continue;   // goedkoopste test eerst
          if (!binnen(q, px, py) || nee.some(n => n._b ? px > n._b[0] && px < n._b[1] && py > n._b[2] && py < n._b[3] && binnen(n, px, py) : binnen(n, px, py))) continue;
          const h = o.wild ? k1 * 6.283 : ri(px, py) + dh + (k1 - .5) * (vacht ? .45 : .14), l = len * (.65 + .7 * k2);
          const dx = Math.cos(h) * l, dy = Math.sin(h) * l, bo = o.wild ? (k3 > .5 ? .55 : -.55) : (k3 - .5) * (vacht ? .5 : .1);
          const s = vacht ? 0 : -.5;
          deel.push({ soort: 'streek', x: px + dx * s, y: py + dy * s, dx, dy, bo, w: w * (.75 + .5 * k3), a: klem((vacht ? .14 + tt * .8 : .02 + tt * .66) * (gom ? 1.5 : 1), 0, 1), o: Math.round((px * .8 + py) / 60) * 1000 + (px - py) });
        }
        deel.sort((a, b) => a.o - b.o);
        deel.forEach(s => { s.laag = o.laag || 'toon'; s.kleur = o.kleur || (o.kool ? KOOL : POTLOOD); s.kool = kool; s.gom = gom; s.vacht = vacht; s.clip = (vacht && !o.knip) || o.vrij ? null : (o._p = o._p || pad(q)); s.niet = s.clip && nee.length ? (o._n = o._n || nee.map(n => { const p = pad(n); p.rect(-50, -50, W + 100, H + 100); return p; })) : null; });
        uit.push(...deel);
        if (!vacht && !gom && pi === 0 && !o.ruw && !kool) { // zacht uitgewreven ondergrond
          const zacht = deel.filter((s, i) => i % 3 === 0).map(s => ({ ...s, w: 17, a: s.a * .2, zacht: true }));
          for (let i = zacht.length - 1; i >= 0; i--) uit.splice(Math.min(uit.length, i * 4), 0, zacht[i]);
        }
      });
      uit.gewicht = Math.min(2600, uit.length * 1.1 + 150);
    } else if (o.op === 'veeg') { // met de vinger uitvegen
      const q = punten(o.v), nee = (o.buiten || []).map(punten), ri = richting(o), st = o.stap || 17, len = o.len || 64, p = pad(q);
      const niet = nee.length ? nee.map(n => { const k = pad(n); k.rect(-50, -50, W + 100, H + 100); return k; }) : null;
      const xs = q.map(a => a[0]), ys = q.map(a => a[1]);
      for (let y = Math.min(...ys); y < Math.max(...ys) + st; y += st) for (let x = Math.min(...xs); x < Math.max(...xs) + st; x += st) {
        const px = x + (r() - .5) * st, py = y + (r() - .5) * st; if (!binnen(q, px, py) || nee.some(n => binnen(n, px, py))) continue;
        const h = ri(px, py) + (r() - .5) * .3, dx = Math.cos(h) * len, dy = Math.sin(h) * len;
        uit.push({ soort: 'streek', veeg: true, x: px - dx / 2, y: py - dy / 2, dx, dy, bo: (r() - .5) * .2, w: o.dik || 34, a: o.a || .38, laag: 'toon', clip: p, niet, o: Math.round((px * .8 + py) / 90) * 1000 + (px - py) });
      }
      uit.sort((a, b) => o.om ? b.o - a.o : a.o - b.o); uit.gewicht = Math.min(1500, uit.length * 2 + 200);
    } else if (o.op === 'haren') { // haartjes langs een lijn
      const q = punten(o.v), st = o.stap || 7, len = o.len || 18, nee = (o.buiten || []).map(punten);
      let rest = 0;
      for (let i = 1; i < q.length; i++) {
        const dx = q[i][0] - q[i - 1][0], dy = q[i][1] - q[i - 1][1], d = Math.hypot(dx, dy); rest += d;
        if (rest < st) continue; rest = 0; if (nee.some(n => binnen(n, q[i][0], q[i][1]))) continue;
        const h = Math.atan2(dy, dx) + (o.hoek || 25) * Math.PI / 180 + (r() - .5) * .5, l = len * (.6 + .8 * r());
        uit.push({ soort: 'streek', vacht: true, x: q[i][0] + (r() - .5) * 4, y: q[i][1] + (r() - .5) * 4, dx: Math.cos(h) * l, dy: Math.sin(h) * l, bo: (o.bocht || -.2) + (r() - .5) * .3, w: (o.dik || 2.2) * (.7 + .6 * r()), a: o.a || .85, laag: 'lijn', kleur: o.kleur || (o.kool ? KOOL : POTLOOD) });
      }
      uit.gewicht = uit.length * 9 + 60;
    } else uit.gewicht = o.op === 'gomhulp' ? 260 : 120;
    return o._s = uit;
  }

  const AANT = new Set(['pijl', 'label', 'licht', 'ring']);

  class Tekenaar {
    constructor(canvas, les, schaal) {
      this.c = canvas; this.les = les; this.s = schaal || 1.6;
      canvas.width = W * this.s; canvas.height = H * this.s;
      this.x = canvas.getContext('2d');
      this.lagen = {};
      for (const n of ['hulp', 'toon', 'lijn']) { const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height; const x = c.getContext('2d'); x.setTransform(this.s, 0, 0, this.s, 0, 0); this.lagen[n] = { c, x }; }
      this.wis();
    }
    // geheugen van de tekenvellen meteen vrijgeven als het scherm sluit
    weg() { for (const c of [this.c, ...Object.values(this.lagen).map(l => l.c)]) c.width = c.height = 0; }
    wis() {
      for (const n in this.lagen) this.lagen[n].x.clearRect(0, 0, W, H);
      this.hulpA = 1; this.stap = 0; this.deel = 0; this.gedaan = 0; this.punt = null; this.aant = []; this.gomt = false; this.veegt = false;
    }
    /* één deel plannen: alle streken met begin en einde tussen 0 en 1 */
    plan(si, di) {
      const d = this.les.stappen[si].delen[di];
      if (d._plan) return d._plan;
      const ops = d.doe || [], tel = ops.filter(o => !o.samen);
      let tot = 0; tel.forEach(o => tot += streken(o).gewicht); let t = 0, vorig = [0, 1]; const uit = [];
      ops.forEach(o => {
        const s = streken(o); let a, b;
        if (o.samen) [a, b] = vorig; else { a = t; b = t + s.gewicht / (tot || 1); t = b; vorig = [a, b]; }
        if (o.van !== undefined) { a = o.van; b = o.tot === undefined ? 1 : o.tot; }
        uit.push({ o, s, a, b, i: 0 });
      });
      d._gewicht = tot;
      return d._plan = uit;
    }
    /* minimale tekentijd van een deel in seconden */
    duur(si, di) { this.plan(si, di); const d = this.les.stappen[si].delen[di]; return d.duur || Math.min(11, d._gewicht / 330); }

    begin(si, di) { if (di === 0 && this.les.stappen[si].schoon) { for (const n in this.lagen) this.lagen[n].x.clearRect(0, 0, W, H); this.hulpA = 1; } this.stap = si; this.deel = di; this.plan(si, di).forEach(p => { p.i = 0; p.k = 0; p.wazig = null; }); if (di === 0) this.aant = []; }
    /* verder tekenen tot breuk f van het huidige deel */
    tot(f) {
      for (const p of this.plan(this.stap, this.deel)) {
        const g = klem((f - p.a) / Math.max(1e-6, p.b - p.a), 0, 1);
        if (f < p.a && f < 1) continue;
        if (AANT.has(p.o.op)) { if (!this.aant.includes(p.o)) this.aant.push(p.o); continue; }
        if (p.o.op === 'gomhulp') { this.hulpA = Math.min(this.hulpA, 1 - g); this.gomt = g > 0 && g < 1; if (this.gomt) this.punt = [500 + 330 * Math.sin(g * 14), 180 + 420 * g]; continue; }
        if (!p.s.length) continue;
        if (p.s[0].soort === 'lijn') this.lijn(p, g);
        else {
          const n = Math.round(g * p.s.length);
          if (n && p.s[0].veeg && !p.wazig) p.wazig = this.wazig();
          this.tint = p.s[0].kleur;
          for (; p.i < n; p.i++) p.wazig ? this.veeg(p.s[p.i], p.wazig) : this.streek(p.s[p.i]);
          if (g > 0 && g < 1) { const s = p.s[Math.min(p.i, p.s.length - 1)]; const q = [s.x + s.dx, s.y + s.dy]; this.punt = this.punt ? [this.punt[0] * .8 + q[0] * .2, this.punt[1] * .8 + q[1] * .2] : q; this.gomt = !!s.gom; this.veegt = !!s.veeg; }
        }
      }
      if (f >= 1) { this.punt = null; this.gomt = this.veegt = false; }
    }
    lijn(p, g) {
      const s = p.s[0]; this.tint = s.laag === 'hulp' ? null : s.kleur; const x = this.lagen[s.laag].x, n = Math.round(g * (s.q.length - 1));
      x.lineCap = 'round'; x.strokeStyle = s.kool ? korrel(s.kleur, .78, .9) : korrel(s.kleur, s.laag === 'hulp' ? .7 : 1);
      for (p.k = p.k || 0; p.k < n; p.k++) {
        const a = s.q[p.k], b = s.q[p.k + 1], u = p.k / (s.q.length - 1);
        const rust = Math.min(1, 7 / s.w), druk = 1 + rust * (-.2 + .3 * Math.sin(u * 7 + s.f) + .12 * Math.sin(u * 31 + s.f)), sp = s.spits ? Math.min(1, .35 + Math.min(u, 1 - u) * s.len / 28) : 1;
        if (s.weg && (s.weg[p.k] || s.weg[p.k + 1])) continue;
        x.globalAlpha = s.a; x.lineWidth = s.w * druk * sp * (s.dun === undefined ? 1 : 1 + (s.dun - 1) * u);
        x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
      }
      if (g > 0 && g < 1) { this.punt = s.q[n]; this.gomt = this.veegt = false; }
    }
    streek(s) {
      const x = this.lagen[s.laag].x;
      if (s.clip) { x.save(); x.clip(s.clip); if (s.niet) s.niet.forEach(n => x.clip(n, 'evenodd')); }
      x.globalCompositeOperation = s.gom ? 'destination-out' : 'source-over';
      x.globalAlpha = s.a; x.lineCap = 'round';
      const mx = s.x + s.dx / 2 - s.dy * s.bo, my = s.y + s.dy / 2 + s.dx * s.bo;
      if (s.vacht) { // spits toelopend haartje
        const l = Math.hypot(s.dx, s.dy) || 1, nx = -s.dy / l * s.w / 2, ny = s.dx / l * s.w / 2;
        x.fillStyle = korrel(s.kleur, .8); x.beginPath(); x.moveTo(s.x + nx, s.y + ny);
        x.quadraticCurveTo(mx + nx, my + ny, s.x + s.dx, s.y + s.dy); x.quadraticCurveTo(mx - nx, my - ny, s.x - nx, s.y - ny); x.fill();
      } else {
        x.strokeStyle = s.zacht ? s.kleur : s.kool ? korrel(s.kleur, .46, 1.15) : korrel(s.kleur, .62); x.lineWidth = s.w;
        x.beginPath(); x.moveTo(s.x, s.y); x.quadraticCurveTo(mx, my, s.x + s.dx, s.y + s.dy); x.stroke();
      }
      x.globalCompositeOperation = 'source-over';
      if (s.clip) x.restore();
    }
    /* wazige kopie van de tekening: door te verkleinen en weer te vergroten (werkt op elke tablet) */
    wazig() {
      const maak = (b, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, w, h); return c; };
      let c = this.lagen.toon.c; for (const w of [800, 400, 200, 100, 50, 100, 200, 400]) c = maak(c, w, w * .75);
      const p = this.x.createPattern(c, 'no-repeat'); p.setTransform(new DOMMatrix().scale(W / 400)); return p;
    }
    veeg(s, wazig) {
      const x = this.lagen.toon.x, mx = s.x + s.dx / 2 - s.dy * s.bo, my = s.y + s.dy / 2 + s.dx * s.bo;
      x.save(); x.clip(s.clip); if (s.niet) s.niet.forEach(n => x.clip(n, 'evenodd'));
      x.lineCap = 'round'; x.lineWidth = s.w; x.globalAlpha = s.a; x.beginPath(); x.moveTo(s.x, s.y); x.quadraticCurveTo(mx, my, s.x + s.dx, s.y + s.dy);
      x.globalCompositeOperation = 'destination-out'; x.strokeStyle = '#000'; x.stroke();
      x.globalCompositeOperation = 'lighter'; x.strokeStyle = wazig; x.stroke(); x.restore();
    }
    /* meteen naar het begin van een deel (alles ervoor staat er al) */
    naar(si, di) {
      this.wis();
      for (let a = 0; a <= si; a++) for (let b = 0; b < this.les.stappen[a].delen.length; b++) {
        if (a === si && b >= di) break;
        this.begin(a, b); this.tot(1);
      }
      if (di === 0) this.aant = [];
      this.begin(si, di);
    }
    alles() { const l = (this.les.beeld || this.les.stappen.length) - 1; this.naar(l, this.les.stappen[l].delen.length - 1); this.tot(1); this.aant = []; this.toon(); }
    toon() {
      const x = this.x, c = this.c;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = this.les.papier || '#fdfdfb'; x.fillRect(0, 0, c.width, c.height);
      x.globalAlpha = this.hulpA; x.drawImage(this.lagen.hulp.c, 0, 0); x.globalAlpha = 1;
      x.drawImage(this.lagen.toon.c, 0, 0); x.drawImage(this.lagen.lijn.c, 0, 0);
      x.setTransform(this.s, 0, 0, this.s, 0, 0);
      this.aant.forEach(o => this.aantekening(o));
      if (this.punt) this.potlood(this.punt[0], this.punt[1]);
    }
    aantekening(o) {
      const x = this.x; x.save(); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = NADRUK; x.lineWidth = 4;
      if (o.op === 'licht') {
        x.strokeStyle = x.fillStyle = '#f2a900'; x.beginPath(); x.arc(o.x, o.y, 26, 0, 7); x.fill();
        for (let i = 0; i < 10; i++) { const h = i * Math.PI / 5; x.beginPath(); x.moveTo(o.x + 36 * Math.cos(h), o.y + 36 * Math.sin(h)); x.lineTo(o.x + 50 * Math.cos(h), o.y + 50 * Math.sin(h)); x.stroke(); }
      } else if (o.op === 'ring') { x.beginPath(); x.ellipse(o.x, o.y, o.rx, o.ry || o.rx, (o.hoek || 0) * Math.PI / 180, 0, 7); x.stroke(); }
      else {
        if (o.naar) {
          const [ax, ay] = o.van_ || [o.x, o.y], [bx, by] = o.naar, h = Math.atan2(by - ay, bx - ax);
          x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.moveTo(bx - 16 * Math.cos(h - .5), by - 16 * Math.sin(h - .5)); x.lineTo(bx, by); x.lineTo(bx - 16 * Math.cos(h + .5), by - 16 * Math.sin(h + .5)); x.stroke();
        }
        if (o.tekst) {
          x.font = '600 27px Grandstander, sans-serif'; x.textAlign = o.lijn || 'center'; x.textBaseline = 'middle';
          const ty = o.naar ? o.y + (o.naar[1] < o.y ? 20 : -20) : o.y;
          x.lineWidth = 7; x.strokeStyle = '#fdfdfb'; x.strokeText(o.tekst, o.x, ty); x.fillText(o.tekst, o.x, ty);
        }
      }
      x.restore();
    }
    potlood(px, py) {
      const x = this.x; x.save(); x.translate(px, py); x.rotate(.62); x.lineJoin = 'round';
      const kool = this.les.materiaal === 'houtskool';
      if (this.veegt) { // vingertop
        x.fillStyle = '#e9b795'; x.strokeStyle = '#b9805d'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-23, -150); x.lineTo(-23, -8); x.quadraticCurveTo(-22, 18, 0, 18); x.quadraticCurveTo(22, 18, 23, -8); x.lineTo(23, -150); x.fill(); x.stroke();
        x.fillStyle = '#f6d6c2'; x.beginPath(); x.roundRect(-14, -34, 28, 38, [9, 9, 13, 13]); x.fill(); x.restore(); return;
      }
      if (this.gomt && kool) { // kneedgom
        x.fillStyle = '#9aa3ab'; x.beginPath(); x.moveTo(0, 4); x.bezierCurveTo(-14, -14, -40, -26, -32, -52); x.bezierCurveTo(-24, -76, 22, -80, 34, -54); x.bezierCurveTo(42, -30, 14, -16, 0, 4); x.fill(); x.fillStyle = '#b7bfc6'; x.beginPath(); x.ellipse(-6, -54, 14, 8, -.3, 0, 7); x.fill(); x.restore(); return;
      }
      if (this.gomt) { x.fillStyle = '#e88aa0'; x.beginPath(); x.roundRect(-20, -62, 40, 66, 9); x.fill(); x.fillStyle = '#3c6fb5'; x.fillRect(-21, -62, 42, 30); x.restore(); return; }
      const t = this.tint, k = t && [1, 3, 5].map(i => parseInt(t.slice(i, i + 2), 16)), kleur = k && Math.max(...k) - Math.min(...k) > 45 ? t : null;
      x.fillStyle = kool ? t || KOOL : kleur || POTLOOD; x.beginPath(); if (kool) { x.moveTo(-3, 0); x.lineTo(-8, -26); x.lineTo(8, -26); x.lineTo(3, 0); } else { x.moveTo(0, 0); x.lineTo(-4, -13); x.lineTo(4, -13); } x.fill();
      x.fillStyle = '#ecc99b'; x.beginPath(); if (kool) { x.moveTo(-8, -26); x.lineTo(-13, -46); x.lineTo(13, -46); x.lineTo(8, -26); } else { x.moveTo(-4, -13); x.lineTo(-12, -40); x.lineTo(12, -40); x.lineTo(4, -13); } x.fill();
      if (kool) { x.fillStyle = '#33302e'; x.fillRect(-13, -196, 26, 150); x.fillStyle = '#191716'; x.fillRect(5, -196, 8, 150); x.fillStyle = '#c9ccca'; x.fillRect(-13, -170, 26, 7); x.restore(); return; }
      x.fillStyle = kleur || '#f2b61b'; x.fillRect(-12, -170, 24, 130); x.fillStyle = kleur ? 'rgba(0,0,0,.22)' : '#d99a06'; x.fillRect(4, -170, 8, 130);
      if (kleur) { x.fillStyle = kleur; x.fillRect(-12, -178, 24, 8); x.restore(); return; }
      x.fillStyle = '#b9bfc6'; x.fillRect(-12, -184, 24, 14); x.fillStyle = '#e88aa0'; x.beginPath(); x.roundRect(-12, -206, 24, 22, [8, 8, 0, 0]); x.fill();
      x.restore();
    }
  }
  window.Tekenaar = Tekenaar;
  window.VORM = { zet, spiegel, punten, toeval, omk: p => p.slice().reverse() };
  window.LESSEN = [];
  window.LES = l => window.LESSEN.push(l);
})();
