// Live scenes for the hero showreel and service pages. Everything is drawn in code:
//   vr        — stereo VR training view with guided steps
//   satellite — procedurally generated satellite tile with a detection pass
//   voice     — voice command orb, live transcript and agent tasks
//   code      — coding agent typing, testing and opening a pull request
// A scene only animates while it is on screen (and, inside the showreel, while its tab is active).

function seeded(seed) {let s = seed; return () => {s = (s * 16807) % 2147483647; return (s - 1) / 2147483646;};}
const isLight = () => document.documentElement.dataset.theme === 'light';

function fit(canvas, win) {
  const r = canvas.getBoundingClientRect(), dpr = Math.min(win.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (canvas.width !== w || canvas.height !== h) {canvas.width = w; canvas.height = h;}
  return {W: r.width, H: r.height, dpr};
}

/* ---------------- VR training ---------------- */
function vrScene(el, win) {
  const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d'), steps = el.querySelector('.ls-vr__steps');
  let step = 0, acc = 0;
  const project = (x, y, z, cam, cx, cy, s) => {
    const cos = Math.cos(cam), sin = Math.sin(cam);
    const X = x * cos - z * sin, Z = x * sin + z * cos + 6, f = s / Z;
    return [cx + X * f, cy - (y - 0.6) * f, Z];
  };
  function eye(ox, cw, H, t, cam, shift) {
    ctx.save();
    const r = Math.min(cw, H) * 0.5 - 6, cx = ox + cw / 2, cy = H / 2;
    ctx.beginPath(); ctx.ellipse(cx, cy, cw / 2 - 6, H / 2 - 8, 0, 0, Math.PI * 2); ctx.clip();
    const bg = ctx.createRadialGradient(cx, cy * 0.8, 10, cx, cy, Math.max(cw, H) * 0.7);
    bg.addColorStop(0, '#13284d'); bg.addColorStop(1, '#03060d'); ctx.fillStyle = bg; ctx.fillRect(ox, 0, cw, H);
    const S = Math.min(cw * 1.5, H) * 1.25, X0 = cx + shift - S * 0.02;
    // Floor grid
    ctx.strokeStyle = 'rgba(120,165,255,.22)'; ctx.lineWidth = 1;
    for (let i = -6; i <= 6; i++) {
      let a = project(i, 0, -4, cam, X0, cy, S), b = project(i, 0, 6, cam, X0, cy, S);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      a = project(-6, 0, i * 0.85 + 1, cam, X0, cy, S); b = project(6, 0, i * 0.85 + 1, cam, X0, cy, S);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    // Equipment: tank (stacked rings), pipe and a valve wheel.
    const ring = (cxw, y, cz, rad, color, n = 28) => {
      ctx.strokeStyle = color; ctx.beginPath();
      for (let k = 0; k <= n; k++) {const a = (k / n) * Math.PI * 2, p = project(cxw + Math.cos(a) * rad, y, cz + Math.sin(a) * rad, cam, X0, cy, S); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);}
      ctx.stroke();
    };
    ctx.lineWidth = 1.2;
    for (let y = 0; y <= 2.2; y += 0.22) ring(-1.2, y, 0, 0.9, `rgba(170,200,255,${0.25 + y * 0.12})`);
    ring(-1.2, 2.4, 0, 0.6, 'rgba(170,200,255,.6)');
    for (let k = 0; k < 4; k++) {const a = k * Math.PI / 2, p1 = project(-1.2 + Math.cos(a) * 0.9, 0, Math.sin(a) * 0.9, cam, X0, cy, S), p2 = project(-1.2 + Math.cos(a) * 0.9, 2.2, Math.sin(a) * 0.9, cam, X0, cy, S); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();}
    const p1 = project(-0.3, 1.2, 0, cam, X0, cy, S), p2 = project(1.4, 1.2, 0, cam, X0, cy, S);
    ctx.strokeStyle = 'rgba(170,200,255,.7)'; ctx.lineWidth = 6 * (S / 900); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
    // Valve wheel (the training target) — rotates during the calibration step.
    const target = step === 2, spin = t * (target ? 2.2 : 0.3);
    const vc = [1.4, 1.2, 0], wr = 0.42;
    ctx.lineWidth = 2;
    ctx.strokeStyle = target ? '#d4df22' : 'rgba(190,215,255,.85)';
    ctx.beginPath();
    for (let k = 0; k <= 32; k++) {const a = (k / 32) * Math.PI * 2, p = project(vc[0], vc[1] + Math.cos(a) * wr, vc[2] + Math.sin(a) * wr, cam, X0, cy, S); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);}
    ctx.stroke();
    for (let k = 0; k < 4; k++) {const a = spin + k * Math.PI / 2, c = project(vc[0], vc[1], vc[2], cam, X0, cy, S), e = project(vc[0], vc[1] + Math.cos(a) * wr, vc[2] + Math.sin(a) * wr, cam, X0, cy, S); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();}
    const c = project(vc[0], vc[1], vc[2], cam, X0, cy, S);
    if (step < 4) {
      const pulse = 14 + Math.sin(t * 5) * 4;
      ctx.strokeStyle = 'rgba(212,223,34,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(c[0], c[1], pulse * (S / 700), 0, Math.PI * 2); ctx.stroke();
      // Controller ray
      ctx.strokeStyle = 'rgba(212,223,34,.55)'; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 30;
      ctx.beginPath(); ctx.moveTo(ox + cw * 0.82, H * 1.02); ctx.lineTo(c[0], c[1]); ctx.stroke(); ctx.setLineDash([]);
    }
    // Lens vignette
    const v = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, Math.max(cw, H) * 0.62);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.75)'); ctx.fillStyle = v; ctx.fillRect(ox, 0, cw, H);
    ctx.restore();
  }
  return {
    frame(t, dt) {
      const {W, H, dpr} = fit(canvas, win); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#02040a'; ctx.fillRect(0, 0, W, H);
      acc += dt; if (acc > 1.9) {acc = 0; step = (step + 1) % 5; steps?.setAttribute('data-step', String(step));}
      const cam = Math.sin(t * 0.25) * 0.35 + 0.15;
      const cw = W / 2;
      eye(0, cw, H, t, cam, 8); eye(cw, cw, H, t, cam, -8);
      ctx.fillStyle = '#02040a'; ctx.fillRect(cw - 3, 0, 6, H);
    },
  };
}

/* ---------------- Satellite detection ---------------- */
function satScene(el, win) {
  const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d'), counter = el.querySelector('[data-sat-count]');
  const TW = 1400, TH = 900, r = seeded(2026);
  const tile = document.createElement('canvas'); tile.width = TW; tile.height = TH;
  const g = tile.getContext('2d');
  g.fillStyle = '#56603a'; g.fillRect(0, 0, TW, TH);
  const pal = ['#5c6b3b', '#77784a', '#8a7c55', '#4d5f35', '#9c8f66', '#6a7c43', '#7f8a52', '#62553c'];
  // Fields: jittered grid of quads
  const N = 9, M = 6, pts = [];
  for (let y = 0; y <= M; y++) {pts.push([]); for (let x = 0; x <= N; x++) pts[y].push([x * TW / N + (x % N ? (r() - 0.5) * 70 : 0), y * TH / M + (y % M ? (r() - 0.5) * 70 : 0)]);}
  for (let y = 0; y < M; y++) for (let x = 0; x < N; x++) {
    const q = [pts[y][x], pts[y][x + 1], pts[y + 1][x + 1], pts[y + 1][x]];
    g.fillStyle = pal[Math.floor(r() * pal.length)]; g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
    // crop rows
    g.save(); g.clip(); g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 2; const a = r() * Math.PI;
    for (let k = -40; k < 40; k++) {g.beginPath(); g.moveTo(q[0][0] + Math.cos(a) * -400 + Math.sin(a) * k * 9, q[0][1] + Math.sin(a) * -400 - Math.cos(a) * k * 9); g.lineTo(q[0][0] + Math.cos(a) * 400 + Math.sin(a) * k * 9, q[0][1] + Math.sin(a) * 400 - Math.cos(a) * k * 9); g.stroke();}
    g.restore();
    g.strokeStyle = 'rgba(40,40,25,.35)'; g.lineWidth = 1.5; g.stroke();
  }
  // Noise
  for (let i = 0; i < 9000; i++) {g.fillStyle = `rgba(${r() > 0.5 ? '0,0,0' : '255,255,230'},${r() * 0.07})`; g.fillRect(r() * TW, r() * TH, 2, 2);}
  // Trees
  for (let i = 0; i < 900; i++) {const x = r() * TW, y = r() * TH, s = 3 + r() * 5; g.fillStyle = `rgba(30,48,22,${0.5 + r() * 0.4})`; g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill();}
  // River
  g.lineCap = 'round';
  const river = [[-50, 220], [300, 300], [520, 180], [820, 360], [1100, 300], [1460, 480]];
  const curve = (w, c) => {g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(river[0][0], river[0][1]); for (let i = 1; i < river.length - 1; i++) {const mx = (river[i][0] + river[i + 1][0]) / 2, my = (river[i][1] + river[i + 1][1]) / 2; g.quadraticCurveTo(river[i][0], river[i][1], mx, my);} g.stroke();};
  curve(46, '#3d4f3a'); curve(34, '#2c4a5c'); curve(14, '#365d72');
  // Roads
  const roads = [[[0, 640], [1400, 560]], [[620, 0], [700, 900]], [[0, 120], [1400, 820]]];
  roads.forEach(([a, b], i) => {g.strokeStyle = '#3a3a34'; g.lineWidth = i === 2 ? 9 : 13; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.strokeStyle = '#c9c3b0'; g.lineWidth = i === 2 ? 5 : 9; g.stroke();});
  // Settlements
  const targets = [];
  const town = (cx, cy, n) => {
    for (let i = 0; i < n; i++) {
      const x = cx + (r() - 0.5) * 220, y = cy + (r() - 0.5) * 150, w = 14 + r() * 26, h = 12 + r() * 20;
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 4, y + 4, w, h);
      g.fillStyle = ['#d9d4c8', '#b9b3a6', '#a7a9ad', '#c98d6a'][Math.floor(r() * 4)]; g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, y, w, 3);
      if (r() > 0.55) targets.push({x, y, w, h, k: 0});
    }
  };
  town(330, 560, 26); town(980, 420, 22); town(760, 760, 14); town(1180, 700, 12);
  // Vehicles on roads
  for (let i = 0; i < 18; i++) {const [a, b] = roads[i % 3], t = r(); const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; g.fillStyle = ['#e8e8e8', '#2b2b2b', '#a83a2a', '#2a4fa8'][i % 4]; g.fillRect(x - 5, y - 3, 10, 6); targets.push({x: x - 8, y: y - 7, w: 16, h: 14, k: 1});}
  // A "change" area: new construction scar
  g.fillStyle = '#b8a88a'; g.beginPath(); g.ellipse(470, 820, 90, 46, 0.3, 0, Math.PI * 2); g.fill();
  targets.push({x: 380, y: 774, w: 180, h: 92, k: 2});
  targets.push({x: 1030, y: 130, w: 150, h: 90, k: 2});
  g.fillStyle = '#a99c80'; g.fillRect(1040, 140, 130, 70);

  const colors = ['#d4df22', '#6fb2ff', '#ff8a5c'], names = ['STRUCTURE', 'VEHICLE', 'CHANGE Δ'];
  let pass = 0, found = new Map(), count = 0;
  return {
    frame(t, dt) {
      const {W, H, dpr} = fit(canvas, win); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.max(W / (TW * 0.62), H / (TH * 0.62));
      const ox = -((Math.sin(t * 0.05) * 0.5 + 0.5) * (TW * scale - W)), oy = -((Math.cos(t * 0.04) * 0.5 + 0.5) * (TH * scale - H));
      ctx.drawImage(tile, ox, oy, TW * scale, TH * scale);
      // scan
      pass += dt / 6; if (pass >= 1) {pass = 0; found = new Map(); count = 0;}
      const sy = pass * H;
      const sg = ctx.createLinearGradient(0, sy - 70, 0, sy); sg.addColorStop(0, 'rgba(212,223,34,0)'); sg.addColorStop(1, 'rgba(212,223,34,.16)');
      ctx.fillStyle = sg; ctx.fillRect(0, sy - 70, W, 70);
      ctx.fillStyle = '#d4df22'; ctx.fillRect(0, sy, W, 1.5);
      ctx.font = '600 9px "JetBrains Mono Variable", monospace'; ctx.textBaseline = 'middle';
      targets.forEach((o, i) => {
        const x = ox + o.x * scale, y = oy + o.y * scale, w = o.w * scale, h = o.h * scale;
        if (x + w < 0 || x > W || y + h < 0 || y > H) return;
        if (!found.has(i) && y + h / 2 < sy) {found.set(i, t); count++;}
        if (!found.has(i)) return;
        const age = Math.min(1, (t - found.get(i)) * 3), c = colors[o.k];
        ctx.globalAlpha = age; ctx.strokeStyle = c; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = c + '22'; ctx.fillRect(x, y, w, h);
        if (o.k !== 1 || w > 18) {const label = names[o.k], lw = ctx.measureText(label).width + 8; ctx.fillStyle = c; ctx.fillRect(x, y - 13, lw, 12); ctx.fillStyle = '#05070c'; ctx.fillText(label, x + 4, y - 7);}
        ctx.globalAlpha = 1;
      });
      if (counter) counter.textContent = String(count);
      // grid overlay
      ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 64) {ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();}
      for (let y = 0; y < H; y += 64) {ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();}
    },
  };
}

/* ---------------- Voice command center ---------------- */
function voiceScene(el, win) {
  const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d');
  const text = el.querySelector('[data-voice-text]'), tasks = [...el.querySelectorAll('[data-voice-tasks] li')];
  let script = []; try {script = JSON.parse(el.dataset.voice || '[]');} catch {/* none */}
  let idx = 0, phase = 'type', clock = 0, chars = 0, done = 0;
  const reset = () => {chars = 0; done = 0; text.textContent = ''; tasks.forEach(li => {li.classList.remove('is-on', 'is-done'); li.querySelector('span').textContent = '';});};
  reset();
  return {
    frame(t, dt) {
      const {W, H, dpr} = fit(canvas, win); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const cur = script[idx]; if (!cur) return;
      clock += dt;
      if (phase === 'type') {
        while (clock > 0.035 && chars < cur.say.length) {clock -= 0.035; chars++; text.textContent = cur.say.slice(0, chars);}
        if (chars >= cur.say.length) {phase = 'tasks'; clock = 0;}
      } else if (phase === 'tasks') {
        if (clock > 0.75) {
          clock = 0;
          if (done < tasks.length) {const li = tasks[done]; li.querySelector('span').textContent = cur.tasks[done]; li.classList.add('is-on'); win.setTimeout(() => li.classList.add('is-done'), 450); done++;}
          else {phase = 'hold';}
        }
      } else if (clock > 2.2) {idx = (idx + 1) % script.length; phase = 'type'; clock = 0; reset();}
      // orb
      const speaking = phase === 'type' ? 1 : 0.25, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.3;
      const light = isLight();
      for (let L = 0; L < 3; L++) {
        ctx.beginPath();
        for (let k = 0; k <= 120; k++) {
          const a = (k / 120) * Math.PI * 2;
          const amp = speaking * (Math.sin(a * (3 + L) + t * (3 + L)) * 0.5 + Math.sin(a * 7 - t * 5) * 0.3) * R * 0.18;
          const rr = R + amp + L * 6;
          const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = L === 0 ? (light ? '#8a9600' : '#d4df22') : light ? `rgba(47,111,224,${0.5 - L * 0.12})` : `rgba(143,179,255,${0.55 - L * 0.14})`;
        ctx.lineWidth = L === 0 ? 2 : 1; ctx.stroke();
      }
      const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      gr.addColorStop(0, light ? 'rgba(47,111,224,.18)' : 'rgba(212,223,34,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    },
  };
}

/* ---------------- Automated coding ---------------- */
function codeScene(el) {
  const out = el.querySelector('[data-code-out]'), term = el.querySelector('[data-term-out]');
  const code = el.dataset.code || ''; let lines = []; try {lines = JSON.parse(el.dataset.terminal || '[]');} catch {/* none */}
  let chars = 0, clock = 0, phase = 'type', tline = 0;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const hl = s => esc(s).replace(/(#[^\n]*)|("[^"\n]*"?)|\b(def|return)\b|\b([a-z_]+)(?=\()/g, (m, c, str, k, f) =>
    c ? `<i class="c">${c}</i>` : str ? `<i class="s">${str}</i>` : k ? `<i class="k">${k}</i>` : `<i class="f">${f}</i>`);
  return {
    frame(t, dt) {
      clock += dt;
      if (phase === 'type') {
        let changed = false;
        while (clock > 0.022 && chars < code.length) {clock -= 0.022; chars++; changed = true;}
        if (changed) out.innerHTML = hl(code.slice(0, chars));
        if (chars >= code.length) {phase = 'term'; clock = 0;}
      } else if (phase === 'term') {
        if (clock > 0.6) {clock = 0; if (tline < lines.length) {const d = document.createElement('div'); d.textContent = lines[tline]; if (/✓/.test(lines[tline])) d.className = 'ok'; term.appendChild(d); tline++;} else phase = 'hold';}
      } else if (clock > 3) {chars = 0; tline = 0; phase = 'type'; clock = 0; out.innerHTML = ''; term.textContent = '';}
    },
  };
}

const factories = {vr: vrScene, satellite: satScene, voice: voiceScene, code: codeScene};

export function mountScenes(doc = document) {
  const win = doc.defaultView, reduced = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = [];
  for (const el of doc.querySelectorAll('[data-scene]')) {
    const make = factories[el.dataset.scene]; if (!make) continue;
    items.push({el, scene: make(el, win), visible: false, t: Math.random() * 10});
  }
  if (!items.length) return () => {};
  const io = new win.IntersectionObserver(entries => entries.forEach(e => {const it = items.find(i => i.el === e.target); if (it) it.visible = e.isIntersecting;}), {threshold: 0.05});
  items.forEach(i => io.observe(i.el));
  let raf = 0, last = 0;
  const loop = time => {
    const dt = Math.min(0.05, (time - last) / 1000 || 0.016); last = time;
    for (const it of items) {
      const reel = it.el.closest('[data-reel-scene]');
      if (!it.visible || (reel && !reel.classList.contains('is-active'))) continue;
      it.t += dt; it.scene.frame(it.t, dt);
    }
    raf = win.requestAnimationFrame(loop);
  };
  if (reduced) items.forEach(it => {for (let k = 0; k < 400; k++) it.scene.frame(k * 0.02 + 1, 0.02);});
  else raf = win.requestAnimationFrame(loop);
  return () => {win.cancelAnimationFrame(raf); io.disconnect();};
}
