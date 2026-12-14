// "Living AI ecosystem": a 3D point network drawn on a 2D canvas.
// Each page hero uses its own formation (data-ecosystem="sphere|helix|torus|terrain|orbit").
// Nodes rotate with time and cursor, lime signals travel along edges, the nearest node to the
// pointer lights up with its connections, and the whole system expands and fades as the hero scrolls away.

const LABELS = ['AGENTIC AI', 'AI AUTOMATION', 'COMPUTER VISION', 'IMAGE PROCESSING', 'REMOTE SENSING', 'E-LEARNING SIMULATORS', '3D VISUALIZATION', 'DIGITAL PLATFORMS'];

function seeded(seed) {let s = seed; return () => {s = (s * 16807) % 2147483647; return (s - 1) / 2147483646;};}

function formation(mode) {
  const r = seeded(42), pts = [];
  if (mode === 'helix') {
    const N = 64;
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1), a = t * Math.PI * 5;
      for (const k of [0, Math.PI]) pts.push([Math.cos(a + k) * 0.55, (t - 0.5) * 2.3, Math.sin(a + k) * 0.55]);
    }
    for (let i = 0; i < 70; i++) {const a = r() * Math.PI * 2, rad = 0.9 + r() * 0.7; pts.push([Math.cos(a) * rad, (r() - 0.5) * 2.4, Math.sin(a) * rad]);}
  } else if (mode === 'torus') {
    const U = 36, V = 9;
    for (let u = 0; u < U; u++) for (let v = 0; v < V; v++) {
      const a = (u / U) * Math.PI * 2 + (v % 2) * 0.08, b = (v / V) * Math.PI * 2, R = 1, rr = 0.36;
      pts.push([(R + rr * Math.cos(b)) * Math.cos(a), rr * Math.sin(b), (R + rr * Math.cos(b)) * Math.sin(a)]);
    }
  } else if (mode === 'terrain') {
    const X = 30, Z = 16;
    for (let z = 0; z < Z; z++) for (let x = 0; x < X; x++) pts.push([(x / (X - 1) - 0.5) * 3.6, 0, (z / (Z - 1) - 0.5) * 2.2, x, z]);
  } else {
    const N = mode === 'orbit' ? 150 : 230, golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = golden * i, j = 1 + (r() - 0.5) * 0.08;
      pts.push([Math.cos(th) * rad * j, y * j, Math.sin(th) * rad * j]);
    }
    if (mode === 'orbit') for (let k = 0; k < 3; k++) for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2, tilt = k * 1.05, rad = 1.45 + k * 0.12;
      pts.push([Math.cos(a) * rad, Math.sin(a) * Math.sin(tilt) * rad * 0.35, Math.sin(a) * Math.cos(tilt) * rad]);
    }
  }
  return pts.map(p => ({x: p[0], y: p[1], z: p[2], gx: p[3], gz: p[4], sx: 0, sy: 0, sz: 0, f: 1, pulse: r()}));
}

function connect(nodes, mode) {
  const edges = [], seen = new Set();
  const add = (a, b) => {const k = a < b ? a + ':' + b : b + ':' + a; if (!seen.has(k)) {seen.add(k); edges.push([a, b]);}};
  if (mode === 'terrain') {
    nodes.forEach((n, i) => {
      const right = nodes.findIndex(m => m.gx === n.gx + 1 && m.gz === n.gz);
      const down = nodes.findIndex(m => m.gz === n.gz + 1 && m.gx === n.gx);
      if (right >= 0) add(i, right); if (down >= 0 && n.gx % 3 === 0) add(i, down);
    });
    return edges;
  }
  const k = mode === 'torus' ? 2 : 3;
  nodes.forEach((n, i) => {
    const near = nodes.map((m, j) => [j, (m.x - n.x) ** 2 + (m.y - n.y) ** 2 + (m.z - n.z) ** 2]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, k);
    near.forEach(([j, d]) => {if (d < 0.5) add(i, j);});
  });
  return edges;
}

function sprite(color, size) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, color); gr.addColorStop(0.25, color.replace(/[\d.]+\)$/, '0.55)')); gr.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
  g.fillStyle = gr; g.fillRect(0, 0, size, size); return c;
}

export function mountEcosystem(canvas, win = window) {
  const mode = canvas.dataset.ecosystem || 'sphere';
  const ctx = canvas.getContext('2d'); if (!ctx) return () => {};
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes = formation(mode), edges = connect(nodes, mode);
  const adj = nodes.map(() => []); edges.forEach(([a, b], i) => {adj[a].push(i); adj[b].push(i);});
  const labelled = canvas.dataset.labels !== undefined ? LABELS.map((text, i) => ({text, node: Math.floor((i + 0.5) * nodes.length / LABELS.length)})) : [];
  const lime = sprite('rgba(212,223,34,1)', 64), blue = sprite('rgba(120,170,255,1)', 64);
  const pulses = [];
  const EDGE_BUCKETS = 49, buckets = Array.from({length: EDGE_BUCKETS}, () => []);
  let W = 0, H = 0, dpr = 1, raf = 0, visible = true, t0 = 0, last = 0;
  let rotY = 0, rotX = mode === 'terrain' ? 0.95 : 0.25, tx = 0, ty = 0, mx = -9999, my = -9999, scrollP = 0;
  const hero = canvas.closest('[data-scrub="hero"]');

  const resize = () => {
    const rect = canvas.getBoundingClientRect(); dpr = Math.min(win.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (reduced) draw(0);
  };
  const onMove = e => {
    const rect = canvas.getBoundingClientRect();
    mx = e.clientX - rect.left; my = e.clientY - rect.top;
    tx = (e.clientX / win.innerWidth - 0.5); ty = (e.clientY / win.innerHeight - 0.5);
  };
  const onLeave = () => {mx = my = -9999;};
  const onScroll = () => {if (hero) {const r = hero.getBoundingClientRect(); scrollP = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));}};

  function draw(time) {
    const t = time / 1000;
    const dt = Math.min(0.05, (time - last) / 1000 || 0.016); last = time;
    if (!reduced) {rotY += dt * (mode === 'terrain' ? 0.03 : 0.09) + tx * dt * 0.6;}
    const tiltTarget = (mode === 'terrain' ? 0.95 : 0.25) + ty * 0.35;
    rotX += (tiltTarget - rotX) * 0.04;
    const mobile = W < 720;
    const baseScale = Math.min(W, H) * (mode === 'terrain' ? 0.36 : mode === 'helix' ? 0.3 : 0.34) * (mobile ? 0.82 : 1);
    const cx = W * (mobile ? 0.62 : mode === 'terrain' ? 0.5 : 0.66), cy = H * (mobile ? 0.25 : mode === 'terrain' ? 0.58 : 0.5);
    const scale = baseScale * (1 + scrollP * 0.9);
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY), cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    ctx.clearRect(0, 0, W, H);
    const light = document.documentElement.dataset.theme === 'light';
    const EDGE = light ? '40,80,170' : '130,170,240', NODE = light ? '#1d2d52' : '#E8EEFF', LIME = light ? '#8a9600' : '#D4DF22';
    ctx.globalAlpha = 1 - scrollP * 0.85;

    // Core glow.
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.4);
    glow.addColorStop(0, 'rgba(46,110,220,0.22)'); glow.addColorStop(0.5, 'rgba(30,70,160,0.07)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    let hover = -1, best = 1600;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      let y = n.y;
      if (mode === 'terrain') y = Math.sin(n.x * 2.2 + t * 0.8) * 0.13 + Math.cos(n.z * 3.1 + t * 0.6) * 0.1 + Math.sin((n.x + n.z) * 4 + t) * 0.03;
      const x1 = n.x * cosY - n.z * sinY, z1 = n.x * sinY + n.z * cosY;
      const y2 = y * cosX - z1 * sinX, z2 = y * sinX + z1 * cosX;
      const f = 2.8 / (2.8 + z2);
      n.sx = cx + x1 * scale * f; n.sy = cy + y2 * scale * f; n.sz = z2; n.f = f;
      const d = (n.sx - mx) ** 2 + (n.sy - my) ** 2;
      if (d < best) {best = d; hover = i;}
    }

    // Edges are batched into a few alpha buckets: one path and one stroke per bucket instead
    // of one per edge (~600 a frame on the sphere). Buckets are 1/48 apart, below what the
    // eye can separate on a 1px hairline; edges lit by the pointer are drawn on their own.
    ctx.lineWidth = 1;
    for (let k = 0; k < EDGE_BUCKETS; k++) buckets[k].length = 0;
    const litEdges = [];
    for (let e = 0; e < edges.length; e++) {
      const [a, b] = edges[e], A = nodes[a], B = nodes[b];
      if (a === hover || b === hover) {litEdges.push(e); continue;}
      const depth = (A.f + B.f) / 2, alpha = Math.max(0.03, (depth - 0.62) * 0.55);
      buckets[Math.min(EDGE_BUCKETS - 1, Math.round((light ? Math.min(1, alpha * 1.4) : alpha) * (EDGE_BUCKETS - 1)))].push(e);
    }
    for (let k = 1; k < EDGE_BUCKETS; k++) {
      const list = buckets[k]; if (!list.length) continue;
      ctx.strokeStyle = `rgba(${EDGE},${(k / (EDGE_BUCKETS - 1)).toFixed(3)})`;
      ctx.beginPath();
      for (const e of list) {const A = nodes[edges[e][0]], B = nodes[edges[e][1]]; ctx.moveTo(A.sx, A.sy); ctx.lineTo(B.sx, B.sy);}
      ctx.stroke();
    }
    if (litEdges.length) {
      ctx.strokeStyle = 'rgba(212,223,34,0.85)';
      ctx.beginPath();
      for (const e of litEdges) {const A = nodes[edges[e][0]], B = nodes[edges[e][1]]; ctx.moveTo(A.sx, A.sy); ctx.lineTo(B.sx, B.sy);}
      ctx.stroke();
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i], lit = i === hover;
      const s = (lit ? 3.6 : 1.1 + (n.f - 0.7) * 2.6), a = Math.max(0.12, Math.min(1, (n.f - 0.6) * 1.5));
      const tw = 0.6 + 0.4 * Math.sin(t * 2 + n.pulse * 20);
      ctx.globalAlpha = (1 - scrollP * 0.85) * a * (lit ? 1 : tw);
      ctx.fillStyle = lit ? LIME : NODE;
      ctx.beginPath(); ctx.arc(n.sx, n.sy, Math.max(0.6, s), 0, Math.PI * 2); ctx.fill();
      if (n.f > 1.05 && n.pulse > 0.82) {const g = 26 * n.f; ctx.globalAlpha *= 0.35; ctx.drawImage(blue, n.sx - g / 2, n.sy - g / 2, g, g);}
    }
    ctx.globalAlpha = 1 - scrollP * 0.85;

    // Travelling signals.
    if (!reduced && edges.length && pulses.length < (mobile ? 14 : 28) && Math.random() < 0.35) {
      const e = hover >= 0 && adj[hover].length && Math.random() < 0.5 ? adj[hover][Math.floor(Math.random() * adj[hover].length)] : Math.floor(Math.random() * edges.length);
      pulses.push({e, p: 0, v: 0.6 + Math.random() * 0.9, dir: Math.random() < 0.5});
    }
    for (let i = pulses.length - 1; i >= 0; i--) {
      const P = pulses[i]; P.p += dt * P.v;
      if (P.p >= 1) {
        // Hand the signal on to a connected edge so it flows through the network.
        const [a, b] = edges[P.e], end = P.dir ? a : b, next = adj[end].filter(x => x !== P.e);
        if (next.length && Math.random() < 0.7) {const ne = next[Math.floor(Math.random() * next.length)]; P.e = ne; P.p = 0; P.dir = edges[ne][1] === end;} else {pulses.splice(i, 1); continue;}
      }
      const [a, b] = edges[P.e], A = nodes[P.dir ? b : a], B = nodes[P.dir ? a : b];
      const x = A.sx + (B.sx - A.sx) * P.p, y = A.sy + (B.sy - A.sy) * P.p, f = (A.f + B.f) / 2, g = 18 * f;
      ctx.globalAlpha = (1 - scrollP * 0.85) * Math.max(0.2, Math.min(1, (f - 0.65) * 2));
      ctx.drawImage(lime, x - g / 2, y - g / 2, g, g);
    }
    ctx.globalAlpha = 1 - scrollP * 0.85;

    // Capability labels attached to the network.
    if (labelled.length && !mobile) {
      ctx.font = '500 10.5px "JetBrains Mono Variable", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      for (const L of labelled) {
        const n = nodes[L.node], front = Math.max(0, Math.min(1, (n.f - 0.92) * 5));
        if (front <= 0.02) continue;
        const right = n.sx >= cx, lx = n.sx + (right ? 34 : -34), ly = n.sy - 16;
        ctx.globalAlpha = (1 - scrollP) * front;
        ctx.strokeStyle = 'rgba(212,223,34,0.7)'; ctx.beginPath(); ctx.moveTo(n.sx, n.sy); ctx.lineTo(lx, ly); ctx.lineTo(lx + (right ? 8 : -8), ly); ctx.stroke();
        ctx.fillStyle = LIME; ctx.beginPath(); ctx.arc(n.sx, n.sy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = light ? '#1d2433' : 'rgba(238,241,246,0.92)'; ctx.textAlign = right ? 'left' : 'right';
        ctx.fillText(L.text, lx + (right ? 12 : -12), ly);
      }
    }
    // Hover readout.
    if (hover >= 0 && best < 1600) {
      const n = nodes[hover];
      ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(212,223,34,0.9)';
      ctx.beginPath(); ctx.arc(n.sx, n.sy, 10 + Math.sin(t * 6) * 1.5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // The loop only runs while the hero is on screen, the tab is visible and the full-screen
  // mobile menu is not covering it; otherwise no frames are requested at all.
  const root = document.documentElement;
  const active = () => visible && !document.hidden && !root.classList.contains('menu-open');
  const loop = time => {raf = 0; if (!active()) return; if (!t0) t0 = time; draw(time); raf = win.requestAnimationFrame(loop);};
  const wake = () => {if (!reduced && !raf && active()) {last = 0; raf = win.requestAnimationFrame(loop);}};
  const menuWatch = new win.MutationObserver(wake); menuWatch.observe(root, {attributes: true, attributeFilter: ['class']});
  document.addEventListener('visibilitychange', wake);
  const ro = new win.ResizeObserver(resize); ro.observe(canvas); resize();
  const io = new win.IntersectionObserver(([e]) => {visible = e.isIntersecting; wake();}, {threshold: 0}); io.observe(canvas);
  win.addEventListener('pointermove', onMove, {passive: true});
  document.documentElement.addEventListener('pointerleave', onLeave);
  win.addEventListener('scroll', onScroll, {passive: true}); onScroll();
  if (reduced) {draw(0);} else wake();
  canvas.classList.add('is-live');
  return () => {
    win.cancelAnimationFrame(raf); raf = -1; ro.disconnect(); io.disconnect(); menuWatch.disconnect(); document.removeEventListener('visibilitychange', wake);
    win.removeEventListener('pointermove', onMove); document.documentElement.removeEventListener('pointerleave', onLeave); win.removeEventListener('scroll', onScroll);
  };
}
