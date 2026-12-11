#!/usr/bin/env node
/* Produces the Blue Mall CCTV-automation portfolio clip from the owner-supplied
 * screencast of the live platform.
 *
 * Source (not committed; kept outside the repo):
 *   ~/Videos/Screencasts/Screencast from 07-12-2026 14:35:02.webm
 *   44.4 s, 1840x964, VP8, no audio. An in-app recording — no browser chrome,
 *   no URL bar and no desktop visible in any frame.
 *
 * The walkthrough covers, in order: the CCTV AI Alert Center (camera wall, live
 * alert cards and the AI assistant), a single-camera review modal, the Executive
 * Dashboard (KPI tiles, live alert feed, daily briefing, floors at a glance) and
 * the Interactive Floor Plan for Level 3 and Level 2.
 *
 * The whole take is kept: it is a product walkthrough, so cutting it would misrepresent
 * what the platform does. Screen content at CRF 26 compresses hard, so the full 44 s
 * still lands well under the other clips on the page.
 *
 * Usage: node scripts/make-bluemall-clip.mjs [sourcePath]
 */
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {homedir} from 'node:os';
import {resolve} from 'node:path';

const src = process.argv[2]
  ?? resolve(homedir(), 'Videos/Screencasts/Screencast from 07-12-2026 14:35:02.webm');
const outDir = resolve('public/media/portfolio');
mkdirSync(outDir, {recursive: true});

const mp4 = resolve(outDir, 'blue-mall-cctv.mp4');
const jpg = resolve(outDir, 'blue-mall-cctv.jpg');
const run = (args) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], {stdio: 'inherit'});

// The screencast is variable-frame-rate (ffprobe reports a nominal 1000/1), so the
// frame rate is pinned on the way out. -2 keeps the height even for yuv420p.
run(['-i', src, '-an', '-r', '30', '-vf', 'scale=1536:-2',
  '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '26',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
// Poster from the alert-centre view the clip opens on, after the UI has settled.
run(['-ss', '2', '-i', mp4, '-frames:v', '1', '-q:v', '3', jpg]);

for (const f of [mp4, jpg]) {
  console.log(`wrote ${f} (${execFileSync('du', ['-h', f]).toString().split('\t')[0].trim()})`);
}
