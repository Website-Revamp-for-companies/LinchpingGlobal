import type {CSSProperties} from 'react';

/* Animated, self-contained scenes — one distinct visual language per capability.
   Pure SVG/CSS (no runtime JS); motion is defined in linchpin-native.css under `.sv`. */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
// Deterministic pseudo-random so server and client markup match.
function rand(seed: number) {let s = seed; return () => {s = (s * 16807) % 2147483647; return (s - 1) / 2147483646;};}

function Agents() {
  const inner = [0, 60, 120, 180, 240, 300];
  const outer = [30, 150, 270];
  return <svg viewBox="0 0 400 400">
    <circle className="sv-ring" cx="200" cy="200" r="112"/>
    <circle className="sv-ring sv-ring--faint" cx="200" cy="200" r="168"/>
    <g className="sv-spin">
      {inner.map((a, i) => <g key={a} transform={`rotate(${a} 200 200)`}>
        <line className="sv-link" x1="226" y1="200" x2="312" y2="200"/>
        <circle className="sv-pulse" cx="226" cy="200" r="3" style={v({'--d': `${i * 0.35}s`})}/>
        <circle className="sv-node" cx="312" cy="200" r="9"/>
        <circle className="sv-node-core" cx="312" cy="200" r="3"/>
      </g>)}
    </g>
    <g className="sv-spin sv-spin--rev">
      {outer.map(a => <g key={a} transform={`rotate(${a} 200 200)`}><circle className="sv-node sv-node--alt" cx="368" cy="200" r="6"/></g>)}
    </g>
    <circle className="sv-hub-glow" cx="200" cy="200" r="46"/>
    <circle className="sv-hub" cx="200" cy="200" r="24"/>
    <text className="sv-label" x="200" y="204" textAnchor="middle">ORCHESTRATOR</text>
    {[['SALES', 40, 52], ['OPERATIONS', 360, 52], ['FINANCE', 40, 360], ['SUPPORT', 360, 360]].map(([t, x, y]) => <text key={t as string} className="sv-tag" x={x} y={y} textAnchor={(x as number) < 200 ? 'start' : 'end'}>{t}</text>)}
  </svg>;
}

function Automation() {
  const bars = Array.from({length: 38}, (_, i) => i);
  const r = rand(7);
  return <svg viewBox="0 0 400 400">
    <text className="sv-tag" x="34" y="70">VOICE AGENT · LIVE</text>
    <circle className="sv-rec" cx="352" cy="66" r="5"/>
    <g transform="translate(34 92)">
      {bars.map(i => <rect key={i} className="sv-bar" x={i * 8.9} y="0" width="4.5" height="96" rx="2.25" style={v({'--d': `${(r() * 1.2).toFixed(2)}s`, '--s': (0.25 + r() * 0.75).toFixed(2)})}/>)}
    </g>
    <line className="sv-track" x1="34" y1="262" x2="366" y2="262"/>
    {['CALL', 'DOCUMENT', 'CAMPAIGN', 'CHAT'].map((t, i) => <g key={t} className="sv-chip" style={v({'--d': `${i * -1.5}s`})}>
      <rect x="-46" y="-17" width="92" height="34" rx="17"/><text x="0" y="4" textAnchor="middle">{t}</text>
    </g>)}
    <g className="sv-steps">
      {['EXTRACT', 'CLASSIFY', 'ROUTE', 'APPROVE'].map((t, i) => <g key={t} transform={`translate(${34 + i * 86} 316)`}>
        <rect className="sv-step" width="76" height="44" rx="8" style={v({'--d': `${i * 0.6}s`})}/>
        <text className="sv-tag" x="38" y="27" textAnchor="middle">{t}</text>
      </g>)}
    </g>
  </svg>;
}

function Vision() {
  const r = rand(21);
  const tiles = [];
  for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) tiles.push({x, y, o: 0.04 + r() * 0.22, f: r() > 0.86});
  const boxes = [
    {x: 64, y: 72, w: 108, h: 84, t: 'STRUCTURE 0.97'},
    {x: 226, y: 150, w: 112, h: 72, t: 'VEHICLE 0.94'},
    {x: 96, y: 250, w: 150, h: 92, t: 'CHANGE Δ'},
  ];
  return <svg viewBox="0 0 400 400">
    <defs><clipPath id="sv-vision-clip"><rect x="20" y="20" width="360" height="360" rx="16"/></clipPath></defs>
    <g clipPath="url(#sv-vision-clip)">
      {tiles.map(t => <rect key={`${t.x}-${t.y}`} className={t.f ? 'sv-tile sv-tile--hot' : 'sv-tile'} x={20 + t.x * 36} y={20 + t.y * 36} width="35" height="35" style={v({opacity: t.o.toFixed(2)})}/>)}
      <path className="sv-contour" d="M20 300 C 90 270, 140 330, 210 290 S 330 250, 380 280"/>
      <path className="sv-contour sv-contour--b" d="M20 180 C 80 150, 150 210, 230 170 S 340 120, 380 150"/>
      <rect className="sv-scan" x="20" y="20" width="360" height="56"/>
      <line className="sv-scanline" x1="20" y1="20" x2="380" y2="20"/>
    </g>
    {boxes.map((b, i) => <g key={b.t} className="sv-box" style={v({'--d': `${i * 1.1}s`})}>
      <path d={`M${b.x} ${b.y + 14}V${b.y}h14 M${b.x + b.w - 14} ${b.y}h14v14 M${b.x + b.w} ${b.y + b.h - 14}v14h-14 M${b.x + 14} ${b.y + b.h}h-14v-14`}/>
      <rect className="sv-box__fill" x={b.x} y={b.y} width={b.w} height={b.h}/>
      <rect className="sv-box__tag" x={b.x} y={b.y - 20} width={b.t.length * 7.2 + 14} height="16" rx="3"/>
      <text className="sv-box__text" x={b.x + 7} y={b.y - 8.5}>{b.t}</text>
    </g>)}
    <rect className="sv-frame" x="20" y="20" width="360" height="360" rx="16"/>
  </svg>;
}

function Simulator() {
  return <div className="sv-sim">
    <div className="sv-sim__floor"/>
    <div className="sv-sim__cube">{['f', 'b', 'l', 'r', 't', 'd'].map(f => <i key={f} className={`sv-sim__face sv-sim__face--${f}`}/>)}</div>
    <div className="sv-sim__orbit"/>
    <div className="sv-sim__hud">
      <span>SCENARIO</span><span>ASSESSMENT</span><span>TRACKING</span>
      <b className="sv-sim__meter"><i/></b>
    </div>
  </div>;
}

function City() {
  const r = rand(5);
  const cells = [];
  const W = 26, H = 15; // isometric half-width / half-height
  for (let gy = 0; gy < 6; gy++) for (let gx = 0; gx < 6; gx++) {
    const h = 12 + Math.round(r() * r() * 120);
    const cx = 200 + (gx - gy) * W, cy = 150 + (gx + gy) * H;
    cells.push({gx, gy, h, cx, cy, hot: r() > 0.84});
  }
  cells.sort((a, b) => (a.gx + a.gy) - (b.gx + b.gy));
  const w = W * 0.78, hh = H * 0.78;
  return <svg viewBox="0 0 400 400">
    <path className="sv-ground" d={`M200 ${150 - H} L${200 + 6 * W} ${150 + 5 * H} L200 ${150 + 11 * H} L${200 - 6 * W} ${150 + 5 * H}Z`}/>
    {cells.map((c, i) => <g key={i} className={`sv-bld${c.hot ? ' sv-bld--hot' : ''}`} style={v({'--d': `${(c.gx + c.gy) * 0.12}s`, transformOrigin: `${c.cx}px ${c.cy}px`})}>
      <path className="sv-bld__l" d={`M${c.cx - w} ${c.cy} L${c.cx} ${c.cy + hh} L${c.cx} ${c.cy + hh - c.h} L${c.cx - w} ${c.cy - c.h}Z`}/>
      <path className="sv-bld__r" d={`M${c.cx + w} ${c.cy} L${c.cx} ${c.cy + hh} L${c.cx} ${c.cy + hh - c.h} L${c.cx + w} ${c.cy - c.h}Z`}/>
      <path className="sv-bld__t" d={`M${c.cx} ${c.cy - hh - c.h} L${c.cx + w} ${c.cy - c.h} L${c.cx} ${c.cy + hh - c.h} L${c.cx - w} ${c.cy - c.h}Z`}/>
    </g>)}
    <g className="sv-tour"><circle cx="0" cy="0" r="7"/><circle className="sv-tour__halo" cx="0" cy="0" r="7"/></g>
    <text className="sv-tag" x="30" y="370">360° TOUR · FLYOVER · STREET VIEW</text>
  </svg>;
}

function Floorplan() {
  const units = [[96, 120, 1], [196, 120, 0], [300, 120, 1], [96, 250, 1], [196, 250, 1], [300, 250, 0]];
  return <svg viewBox="0 0 400 400">
    <g className="sv-plan">
      <path d="M40 60H360V340H40Z"/>
      <path d="M40 190H170M230 190H360M150 60V140M150 190V300M250 60V150M250 190V340M40 250H110M290 250H360"/>
      <path className="sv-plan__door" d="M170 190 A 30 30 0 0 1 200 160M110 250 A 26 26 0 0 0 136 276"/>
    </g>
    {units.map(([x, y, free], i) => <g key={i} className={`sv-unit${free ? '' : ' sv-unit--held'}`} style={v({'--d': `${i * 0.45}s`})}>
      <circle className="sv-unit__halo" cx={x} cy={y} r="16"/><circle cx={x} cy={y} r="6"/>
      <text className="sv-tag" x={x} y={(y as number) + 30} textAnchor="middle">{`${'AB'[Math.floor(i / 3)]}${(i % 3) + 1}`}</text>
    </g>)}
    <g className="sv-legend"><circle cx="48" cy="372" r="5"/><text className="sv-tag" x="60" y="376">AVAILABLE</text><circle className="sv-legend__held" cx="160" cy="372" r="5"/><text className="sv-tag" x="172" y="376">RESERVED</text></g>
  </svg>;
}

function Civic() {
  const r = rand(11);
  const dots = [];
  for (let y = 0; y < 14; y++) for (let x = 0; x < 18; x++) {
    const dx = (x - 8.5) / 8.5, dy = (y - 6.5) / 6.5;
    if (dx * dx + dy * dy * 1.3 < 1 && r() > 0.18) dots.push({x: 40 + x * 19, y: 40 + y * 17});
  }
  return <svg viewBox="0 0 400 400">
    {dots.map((d, i) => <circle key={i} className="sv-dot" cx={d.x} cy={d.y} r="2.2"/>)}
    {[[140, 120], [262, 176], [182, 228]].map(([x, y], i) => <g key={i} className="sv-beacon" style={v({'--d': `${i * 0.9}s`})}>
      <circle className="sv-beacon__ring" cx={x} cy={y} r="10"/><circle className="sv-beacon__ring sv-beacon__ring--2" cx={x} cy={y} r="10"/><circle className="sv-beacon__core" cx={x} cy={y} r="5"/>
    </g>)}
    <path className="sv-civic-link" d="M140 120 L262 176 L182 228 Z"/>
    <path className="sv-ecg" d="M24 340 H120 L134 340 L144 312 L156 368 L168 300 L180 352 L190 340 H270 L282 328 L292 340 H376"/>
    <text className="sv-tag" x="24" y="380">CIVIC · HEALTHCARE · PUBLIC EVENTS</text>
  </svg>;
}

const scenes = {agents: Agents, automation: Automation, vision: Vision, simulator: Simulator, city: City, floorplan: Floorplan, civic: Civic} as const;
export type VisualKind = keyof typeof scenes;

export function ServiceVisual({kind, className = ''}: {kind: string; className?: string}) {
  const Scene = scenes[kind as VisualKind] || Agents;
  return <div className={`sv sv--${kind} ${className}`} aria-hidden="true"><Scene/></div>;
}

/** Home "Ideology in Action" stage: one figure per stage, cross-faded by scroll. */
export function IdeologyVisual() {
  const nodes = [[200, 92], [298, 150], [298, 262], [200, 318], [102, 262], [102, 150]];
  const bars = [62, 98, 84, 132, 118, 168, 196];
  return <div className="iv" aria-hidden="true">
    <svg viewBox="0 0 400 400">
      <g className="iv-stage iv-stage--0">
        {[150, 118, 86, 54].map((rr, i) => <circle key={rr} className="iv-lens" cx="200" cy="205" r={rr} style={v({'--d': `${i * 0.12}s`})}/>)}
        <path className="iv-cross" d="M200 30V80M200 330V380M25 205H75M325 205H375"/>
        <circle className="iv-focus" cx="200" cy="205" r="10"/>
      </g>
      <g className="iv-stage iv-stage--1">
        {nodes.map(([x, y], i) => nodes.slice(i + 1).map(([x2, y2], j) => <line key={`${i}-${j}`} className="iv-edge" x1={x} y1={y} x2={x2} y2={y2}/>))}
        <circle className="iv-hub" cx="200" cy="205" r="22"/>
        {nodes.map(([x, y], i) => <g key={i}><line className="iv-spoke" x1="200" y1="205" x2={x} y2={y}/><circle className="iv-node" cx={x} cy={y} r="10" style={v({'--d': `${i * 0.1}s`})}/></g>)}
      </g>
      <g className="iv-stage iv-stage--2">
        <path className="iv-axis" d="M50 340H360M50 340V60"/>
        {bars.map((h, i) => <rect key={i} className="iv-bar" x={72 + i * 40} y={340 - h} width="24" height={h} rx="3" style={v({'--d': `${i * 0.07}s`})}/>)}
        <path className="iv-trend" d="M84 270 L124 236 L164 250 L204 200 L244 214 L284 160 L324 124"/>
      </g>
    </svg>
  </div>;
}
