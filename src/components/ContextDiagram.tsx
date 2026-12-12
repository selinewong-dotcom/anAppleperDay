import { useState } from 'react';

const residues = [
  { code: 'Asp', name: 'Aspartate', pKa: 3.9 },
  { code: 'His', name: 'Histidine', pKa: 6.0 },
  { code: 'Lys', name: 'Lysine', pKa: 10.5 },
];

function PeptideDiagram() {
  const [active, setActive] = useState(0);
  const residue = residues[active];
  return <figure className="context-figure">
    <figcaption>Capped peptide <small>Side-chain pKa</small></figcaption>
    <div className="peptide-chain" role="group" aria-label="Select a residue to locate its pKa">
      <span>Ac</span>
      {residues.map((r, i) => <button type="button" key={r.code} aria-pressed={active === i}
        aria-label={r.name + ', pKa ' + r.pKa.toFixed(1)} onClick={() => setActive(i)}>
        <b>{r.code}</b><small>{r.pKa.toFixed(1)}</small>
      </button>)}
      <span>NH₂</span>
    </div>
    <div className="ph-scale" role="img" aria-label={residue.name + ' pKa ' + residue.pKa.toFixed(1) + ' compared with solution pH 5.5 on a scale of 0 to 14'}>
      <div className="ph-track" />
      <div className="ph-marker solution" style={{left: (5.5 / 14 * 100) + '%'}}><span>pH 5.5</span></div>
      <div className="ph-marker residue" style={{left: (residue.pKa / 14 * 100) + '%'}}><span>{residue.code} {residue.pKa.toFixed(1)}</span></div>
      <div className="ph-ticks"><span>0</span><span>7</span><span>14</span></div>
    </div>
  </figure>;
}

function RampDiagram() {
  return <figure className="context-figure"><figcaption>Cart on an incline</figcaption>
    <svg viewBox="0 0 420 135" className="ramp-plot" role="img" aria-label="A 4 kg cart travels 3 metres up a 30 degree incline. Friction of 5 newtons points down the ramp.">
      <path d="M40 114 L202 20 L202 114 Z" fill="#182e42" stroke="#79a0ad" strokeWidth="2"/>
      <path d="M69 114 A29 29 0 0 0 65 100" fill="none" stroke="#d9ba80"/><text x="77" y="109">30°</text>
      <g transform="translate(106 69) rotate(-30)">
        <rect x="-18" y="-21" width="38" height="18" rx="3" fill="#acd4d7"/>
        <circle cx="-10" cy="-1" r="4" fill="#6d8799"/><circle cx="12" cy="-1" r="4" fill="#6d8799"/>
        <path d="M24 -12 h44 m-7 -5 7 5 -7 5" fill="none" stroke="#bef264" strokeWidth="2"/>
        <path d="M-22 -12 h-30 m6 -5 -6 5 6 5" fill="none" stroke="#e6b582" strokeWidth="2"/>
      </g>
      <text x="228" y="43">Mass · 4.0 kg</text><text x="228" y="67" fill="#bef264">Uphill · 3.0 m</text>
      <text x="228" y="91" fill="#e6b582">Friction · 5.0 N</text>
    </svg></figure>;
}

function DetectionDiagram() {
  return <figure className="context-figure">
    <figcaption>Response to the dim light</figcaption>
    <div className="detection-readout"><div className="trial-dots" aria-hidden="true">
      {Array.from({length: 20}, (_, i) => <i key={i} className={i % 2 ? '' : 'lit'} />)}
    </div><div><b>50%</b><small>of trials detected</small></div></div>
  </figure>;
}

// Each diagram describes the setup in the pinned bank item, before any answer is selected.
const setups: Record<string, [string, string[]]> = {
  'bb/q2': ['Dialysis experiment', ['Purified enzyme', '8 M urea · activity falls', 'Buffer · activity returns']],
  'bb/q5': ['Coupled reactions', ['Biosynthesis · +12.4 kJ/mol', 'ATP hydrolysis · −30.5 kJ/mol', 'Coupled ΔG?']],
  'bb/q11': ['mRNA · read 5′ to 3′', ['AUG', 'GAA', 'UGC', 'UAA']],
  'bb/q15': ['Pre-mRNA structure', ['Coding sequence intact', 'Altered AAUAAA signal', '3′ end']],
  'bb/q32': ['Tripeptide · pH 7.0', ['Free N-terminus', 'Lys', 'Asp', 'Glu', 'Free C-terminus']],
  'bb/q53': ['DNA template · read 3′ to 5′', ['TAC', 'GGA', 'CTT', 'ACT']],
  'bb/q71': ['Coupled redox changes', ['Lactate → pyruvate', 'NAD⁺ → NADH']],
  'cp/q2': ['Gas mixing at fixed temperature', ['He · 2 L at 2 atm', 'O₂ · 1 L at 1 atm', 'Mixture · 3 L']],
  'cp/q3': ['Charge positions · equal spacing', ['+q', 'Midpoint', '−q']],
  'cp/q13': ['Hydrate mass during heating', ['Hydrate · 1.00 g', 'Heat removes water', 'Dry salt · 0.640 g']],
  'cp/q32': ['Capacitor modifications', ['Area ×2', 'Spacing ×½', 'Dielectric κ = 2']],
  'cp/q51': ['Carriage · horizontal track', ['Starts at rest', 'Pull 0.80 N →', '← Friction 0.20 N', 'Travel 0.25 m']],
  'cp/q83': ['Wire dimensions', ['Same material', 'Length ×2', 'Radius ×½']],
  'ps/q2': ['Study and recall settings', ['Study · quiet library', 'Recall · library or cafeteria']],
  'ps/q5': ['Homework reward sequence', ['Finish homework', 'Receive a sticker', 'Trade ten for playtime']],
  'ps/q24': ['Response timeline', ['Loud crash', 'Heart rate rises', 'Identify fallen tray', 'Calm returns']],
  'ps/q31': ['Cued trial', ['Warning light', '500 ms interval', 'Target appears', 'Participant responds']],
  'ps/q33': ['Memory experiment', ['Learn first word list', 'Learn similar list', 'Recall first list']],
  'ps/q52': ['Encoding and recall', ['Familiar route', 'Place a gland at each stop', 'Retrace route at exam']],
  'ps/q72': ['Two learning phases', ['Unavoidable stressor', 'Escape becomes possible', 'Many make no attempt']],
};

export function ContextDiagram({ section, id }: { section: string; id: string }) {
  const key = section + '/' + id;
  if (key === 'bb/q1') return <PeptideDiagram />;
  if (key === 'cp/q1') return <RampDiagram />;
  if (key === 'ps/q1') return <DetectionDiagram />;
  const setup = setups[key];
  if (!setup) return null;
  return <figure className="context-figure"><figcaption>{setup[0]}</figcaption>
    <ol className="setup-strip">{setup[1].map(step => <li key={step}>{step}</li>)}</ol>
  </figure>;
}
