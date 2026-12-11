import type {CSSProperties} from 'react';
import {ServiceVisual} from './ServiceVisual';

/* Live, code-rendered scenes (no video files): animated by src/lib/scenes.mjs.
   They illustrate the kind of systems Linchpin builds; they are not client footage. */

const VR_STEPS = ['Inspect equipment', 'Isolate power', 'Calibrate valve', 'Assessment'];
const VOICE = [
  {say: 'Launch the onboarding simulator for the new nursing cohort.', tasks: ['LMS · cohort enrolled', 'Simulator · scenario assigned', 'Team · instructors notified']},
  {say: 'Schedule follow-ups for every lead from today’s webinar.', tasks: ['CRM · leads pulled', 'Calendar · slots proposed', 'Email · drafts ready to send']},
  {say: 'Summarize this week’s support tickets and flag the urgent ones.', tasks: ['Helpdesk · tickets collected', 'Agent · themes summarized', 'Report · urgent items flagged']},
];
const CODE = `# agent task: export satellite detections
def export_detections(tiles):
    results = vision_model.detect(tiles)
    features = to_geojson(results)
    validate(features, schema="survey")
    return publish(features, layer="land-use")`;
const TERMINAL = ['$ agent run "add detection export"', '› planning the change… done', '› writing code… done', '› running tests… ✓ passing', '› opening pull request for review ✓'];

export function LiveScene({kind, className = ''}: {kind: string; className?: string}) {
  if (kind === 'vr') return <div className={`ls ls--vr ${className}`} data-scene="vr" aria-hidden="true">
    <canvas className="ls__canvas"/>
    <div className="ls-vr__hud">
      <span className="ls-tag"><i/>VR · Training module</span>
      <ol className="ls-vr__steps">{VR_STEPS.map((s, i) => <li key={s} style={{'--i': i} as CSSProperties}><b/>{s}</li>)}</ol>
    </div>
    <div className="ls-vr__reticle"/>
  </div>;
  if (kind === 'satellite') return <div className={`ls ls--sat ${className}`} data-scene="satellite" aria-hidden="true">
    <canvas className="ls__canvas"/>
    <div className="ls-sat__hud">
      <span className="ls-tag"><i/>Remote sensing · Detection</span>
      <span className="ls-sat__legend"><em className="l1"/>Structure<em className="l2"/>Vehicle<em className="l3"/>Change</span>
    </div>
    <div className="ls-sat__count"><b data-sat-count="">0</b><span>objects detected this pass</span></div>
  </div>;
  if (kind === 'voice') return <div className={`ls ls--voice ${className}`} data-scene="voice" aria-hidden="true" data-voice={JSON.stringify(VOICE)}>
    <span className="ls-tag"><i/>Voice command center</span>
    <div className="ls-voice__orb"><canvas className="ls__canvas"/></div>
    <p className="ls-voice__say"><span className="ls-voice__mic"/><span data-voice-text=""/><span className="ls-caret"/></p>
    <ul className="ls-voice__tasks" data-voice-tasks="">{[0, 1, 2].map(i => <li key={i}><b/><span/></li>)}</ul>
  </div>;
  if (kind === 'code') return <div className={`ls ls--code ${className}`} data-scene="code" aria-hidden="true" data-code={CODE} data-terminal={JSON.stringify(TERMINAL)}>
    <div className="ls-code__bar"><i/><i/><i/><span>agent / export_detections.py</span></div>
    <pre className="ls-code__editor"><code data-code-out=""/><span className="ls-caret"/></pre>
    <div className="ls-code__term" data-term-out=""/>
  </div>;
  return <div className={`ls ls--visual ${className}`} aria-hidden="true"><ServiceVisual kind={kind === 'city' || kind === 'floorplan' || kind === 'civic' ? kind : 'agents'}/></div>;
}

export type ReelScene = {
  id: string; label: string; href: string;
  video?: string; poster?: string; alt?: string;
};

/* Hero footage stage: the clips cross-fade into one another on a slow Ken Burns push.
   No chrome, no captions — the copy beside it carries the message. */
export function Showreel({scenes}: {scenes: readonly ReelScene[]}) {
  return <div className="lp-reel" data-reel="" data-active="0">
    <div className="lp-reel__screen">
      {scenes.map((s, i) => <div key={s.id} className={`lp-reel__scene${i === 0 ? ' is-active' : ''}`} data-reel-scene={i}>
        <video className="lp-reel__video" data-reel-video="" playsInline muted loop
          preload={i === 0 ? 'auto' : 'none'} poster={s.poster} aria-label={s.alt} tabIndex={-1}
          data-src={s.video} src={i === 0 ? s.video : undefined}/>
      </div>)}
    </div>
  </div>;
}
