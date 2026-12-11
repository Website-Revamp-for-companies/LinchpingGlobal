#!/usr/bin/env node
/* Cuts the two "Intelligent Automation" bento clips out of the supplied capability
 * footage already in the repo.
 *
 * Source: public/media/hero/agentic-voice-coding.mp4 (10 s, 1280x720) — one continuous
 * take that opens on the AI voice agent and then moves to the coding agent at work.
 * The bento has a cell for each, so the take is split rather than played twice:
 *   0.0-4.0 s  AI Voice Agent window, waveform listening and transcribing  -> voice-command
 *   4.0-10.0 s task received, code written and tested, deployment confirmed -> coding-agents
 *
 * The other three cells play the matching capability clips from public/media/hero
 * directly, so nothing is duplicated on disk for them.
 *
 * Usage: node scripts/make-automation-clips.mjs
 */
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';

const src = resolve('public/media/hero/agentic-voice-coding.mp4');
const outDir = resolve('public/media/automation');
mkdirSync(outDir, {recursive: true});

const CUTS = [
  {name: 'voice-command', from: 0, to: 4},
  {name: 'coding-agents', from: 4, to: 10},
];

const run = (args) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], {stdio: 'inherit'});

for (const {name, from, to} of CUTS) {
  const mp4 = resolve(outDir, `${name}.mp4`);
  const jpg = resolve(outDir, `${name}.jpg`);
  run(['-ss', String(from), '-to', String(to), '-i', src, '-an',
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '26',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
  run(['-ss', '0.4', '-i', mp4, '-frames:v', '1', '-q:v', '3', jpg]);
  console.log(`wrote ${mp4} (${execFileSync('du', ['-h', mp4]).toString().split('\t')[0]})`);
}
