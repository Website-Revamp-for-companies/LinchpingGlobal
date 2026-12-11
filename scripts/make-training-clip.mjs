#!/usr/bin/env node
/* Builds the "Our Lead Practice" (E-Learning, VR & Simulation Training) section clip
 * from the supplied SIMQO master video.
 *
 * Source: "VR Training for Pharmaceutical Manufacturing | SIMQO 3D Simulation"
 *         (Linchpin Global's own footage, YouTube id oq4yDEmn1TY, 109 s, 1920x1080).
 *
 * Client direction: run almost the whole film, but show no SIMQO branding, and open on
 * the person in the VR headset. Frame-by-frame shot map: migration/VR-CLIP-FRAME-ANALYSIS.md.
 *
 * Kept (in order), with 0.35 s cross-fades between them:
 *   16.20-18.80  the learner in the VR headset, controllers in hand  (opens the clip)
 *   19.30-61.60  in-headset POV: airlock, hand washing, gowning, granulation room,
 *                ending on the "Training complete" panel
 *   88.00-97.60  in-headset POV: GMP panel, IBC load, mixing start
 *   00.20-08.60  the real cleanroom operators the training is modelled on
 * Dropped: 08.80-16.20 (SIMQO wordmark + mascot title card, Linchpin logo card),
 *   18.80-19.30 (checklist wipe), 61.60-88.00 (LMS dashboard and case-study cards with
 *   the SIMQO mascot) and 97.60-109 (SIMQO and Linchpin outro logos).
 * Verified frame by frame: the mascot leaves frame at 87.8 s and the SIMQO wordmark
 * starts to fade in at 98.3 s, so the third window sits inside that gap.
 *
 * The `simqo` watermark sits at y 976-1060 of the 1080-line master on every live frame,
 * so only the top 976 lines are kept: the watermark goes, the captions (which end at
 * y 975) and the Linchpin mark (top-left) stay. Result is 1280x650 (~1.97:1), silent.
 *
 * Usage:  node scripts/make-training-clip.mjs <source.mp4>
 * Writes: public/media/training/vr-headset-session.mp4
 *         public/media/training/vr-headset-session.jpg   (poster)
 */
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';

const src = process.argv[2];
if (!src) {
  console.error('usage: node scripts/make-training-clip.mjs <source.mp4>');
  process.exit(1);
}

const SEGMENTS = [[16.20, 18.80], [19.30, 61.60], [88.00, 97.60], [0.20, 8.60]];
const FADE = 0.35;      // cross-fade between segments, seconds
const KEEP_LINES = 976; // of 1080: drops the SIMQO corner watermark
const WIDTH = 1152;
const FPS = 30;

const outDir = resolve('public/media/training');
mkdirSync(outDir, {recursive: true});
const mp4 = resolve(outDir, 'vr-headset-session.mp4');
const jpg = resolve(outDir, 'vr-headset-session.jpg');

// Crop and scale once, then fan the stream out — one trimmed copy per segment.
// (An input pad may only be consumed once, hence the explicit split.)
const chains = [
  `[0:v]crop=iw:${KEEP_LINES}:0:0,scale=${WIDTH}:-2:flags=lanczos,fps=${FPS},format=yuv420p,` +
  `split=${SEGMENTS.length}${SEGMENTS.map((_, i) => `[c${i}]`).join('')}`,
  ...SEGMENTS.map(([from, to], i) => `[c${i}]trim=start=${from}:end=${to},setpts=PTS-STARTPTS[s${i}]`),
];

// ...cross-faded together in order. Each xfade starts FADE before the running total ends.
let label = 's0', running = SEGMENTS[0][1] - SEGMENTS[0][0];
SEGMENTS.slice(1).forEach(([from, to], i) => {
  const next = `x${i}`, dur = to - from;
  chains.push(`[${label}][s${i + 1}]xfade=transition=fade:duration=${FADE}:offset=${(running - FADE).toFixed(3)}[${next}]`);
  running += dur - FADE;
  label = next;
});

const run = (args) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], {stdio: 'inherit'});

run(['-i', src, '-filter_complex', chains.join(';'), '-map', `[${label}]`, '-an',
  '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '31',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);

// Poster: the learner in the headset, from the opening segment.
run(['-ss', '1.2', '-i', mp4, '-frames:v', '1', '-q:v', '3', jpg]);

const size = execFileSync('du', ['-h', mp4]).toString().split('\t')[0];
console.log(`wrote ${mp4} (${size}, ~${running.toFixed(1)}s) and poster ${jpg}`);
