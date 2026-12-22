import { useState } from 'react';
import { Flame, RotateCcw, Thermometer } from 'lucide-react';
import type { SimulationId } from '../../types/lab';

interface SimProps {
  simId: SimulationId;
  onLogObservation: (text: string) => void;
}

export function ChemistrySimulation({ simId, onLogObservation }: SimProps) {
  switch (simId) {
    case 'chemical-reactions':
      return <ChemicalReactionsBench onLogObservation={onLogObservation} />;
    case 'acids-bases-ph':
      return <AcidsBasesLab onLogObservation={onLogObservation} />;
    case 'metals-reactivity':
      return <MetalsReactivityLab onLogObservation={onLogObservation} />;
    case 'carbon-compounds':
      return <CarbonCompoundsLab onLogObservation={onLogObservation} />;
    default:
      return null;
  }
}

/* 1. Chemical Reactions & Equations — Scientifically Accurate Drag/Click Mixing Bench */
interface Reagent {
  id: string;
  formula: string;
  name: string;
  color: string;
  state: 'solid' | 'aq';
}

const REAGENTS: Reagent[] = [
  { id: 'Fe', formula: 'Fe', name: 'Iron filings', color: '#64748B', state: 'solid' },
  { id: 'CuSO4', formula: 'CuSO₄', name: 'Copper sulphate', color: '#0284C7', state: 'aq' },
  { id: 'BaCl2', formula: 'BaCl₂', name: 'Barium chloride', color: '#E0F2FE', state: 'aq' },
  { id: 'Na2SO4', formula: 'Na₂SO₄', name: 'Sodium sulphate', color: '#F1F5F9', state: 'aq' },
  { id: 'Zn', formula: 'Zn', name: 'Zinc granules', color: '#94A3B8', state: 'solid' },
  { id: 'HCl', formula: 'HCl', name: 'Dil. Hydrochloric acid', color: '#DBEAFE', state: 'aq' },
  { id: 'Cu', formula: 'Cu', name: 'Copper turnings', color: '#B45309', state: 'solid' },
  { id: 'CaCO3', formula: 'CaCO₃', name: 'Calcium carbonate', color: '#F8FAFC', state: 'solid' },
  { id: 'AgNO3', formula: 'AgNO₃', name: 'Silver nitrate', color: '#ECFEFF', state: 'aq' },
  { id: 'NaOH', formula: 'NaOH', name: 'Sodium hydroxide', color: '#E0E7FF', state: 'aq' },
];

interface ReactionOutcome {
  equation: string;
  type: string;
  liquidColor: string;
  precipitateColor?: string;
  precipitateLabel?: string;
  gasBubbles?: boolean;
  gasName?: string;
  tempDelta: number;
  observation: string;
  reason: string;
  noReaction?: boolean;
}

const VERIFIED_REACTIONS: Record<string, ReactionOutcome> = {
  'CuSO4+Fe': {
    equation: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
    type: 'Displacement Reaction',
    liquidColor: '#86EFAC',
    precipitateColor: '#B45309',
    precipitateLabel: 'Reddish-brown Cu deposit',
    tempDelta: 4,
    observation: 'Blue CuSO₄ solution turns pale green and reddish-brown copper deposits on iron.',
    reason: 'Iron is more reactive than copper, so it displaces Cu²⁺ ions from solution.',
  },
  'BaCl2+Na2SO4': {
    equation: 'BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ + 2NaCl(aq)',
    type: 'Double Displacement (Precipitation)',
    liquidColor: '#F0F9FF',
    precipitateColor: '#FFFFFF',
    precipitateLabel: 'White BaSO₄ precipitate',
    tempDelta: 1,
    observation: 'Immediate formation of a dense white insoluble precipitate of barium sulphate.',
    reason: 'Ba²⁺ and SO₄²⁻ ions combine to form insoluble BaSO₄ crystals.',
  },
  'HCl+Zn': {
    equation: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑',
    type: 'Single Displacement & Exothermic',
    liquidColor: '#E0F2FE',
    gasBubbles: true,
    gasName: 'H₂ gas bubbles',
    tempDelta: 11,
    observation: 'Brisk effervescence of colourless hydrogen gas and the test tube warms up.',
    reason: 'Zinc lies above hydrogen in the reactivity series and displaces H₂ from dil. HCl.',
  },
  'CaCO3+HCl': {
    equation: 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑',
    type: 'Acid-Carbonate Reaction',
    liquidColor: '#E0F2FE',
    gasBubbles: true,
    gasName: 'CO₂ gas bubbles',
    tempDelta: 3,
    observation: 'Vigorous fizzing releases colourless CO₂ gas that turns lime water milky.',
    reason: 'Acids react with metal carbonates to produce salt, water, and carbon dioxide.',
  },
  'Cu+HCl': {
    equation: 'Cu(s) + HCl(aq) → No Reaction',
    type: 'No Reaction',
    liquidColor: '#DBEAFE',
    tempDelta: 0,
    observation: 'No bubbles, colour change, or temperature shift occur.',
    reason: 'Copper is below hydrogen in the reactivity series and cannot displace H⁺ ions.',
    noReaction: true,
  },
  'HCl+NaOH': {
    equation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)',
    type: 'Neutralization (Exothermic)',
    liquidColor: '#EFF6FF',
    tempDelta: 9,
    observation: 'Clear colourless solution forms with a noticeable rise in temperature.',
    reason: 'H⁺ ions from HCl neutralize OH⁻ ions from NaOH to produce water and NaCl.',
  },
  'AgNO3+Cu': {
    equation: 'Cu(s) + 2AgNO₃(aq) → Cu(NO₃)₂(aq) + 2Ag(s)↓',
    type: 'Displacement Reaction',
    liquidColor: '#38BDF8',
    precipitateColor: '#CBD5E1',
    precipitateLabel: 'Silvery Ag deposit',
    tempDelta: 5,
    observation: 'Solution turns sky-blue as shiny silver metal deposits at the bottom.',
    reason: 'Copper is more reactive than silver and displaces Ag⁺ ions into metallic silver.',
  },
  'CuSO4+NaOH': {
    equation: 'CuSO₄(aq) + 2NaOH(aq) → Cu(OH)₂(s)↓ + Na₂SO₄(aq)',
    type: 'Double Displacement (Precipitation)',
    liquidColor: '#BAE6FD',
    precipitateColor: '#0369A1',
    precipitateLabel: 'Deep blue Cu(OH)₂ precipitate',
    tempDelta: 2,
    observation: 'Pale-blue gelatinous copper(II) hydroxide precipitate settles down.',
    reason: 'Cu²⁺ ions react with OH⁻ ions to form insoluble copper(II) hydroxide.',
  },
  'CuSO4+Zn': {
    equation: 'Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)',
    type: 'Displacement Reaction',
    liquidColor: '#F1F5F9',
    precipitateColor: '#B45309',
    precipitateLabel: 'Brown Cu deposit',
    tempDelta: 6,
    observation: 'Blue solution fades to colourless ZnSO₄ while brown copper settles out.',
    reason: 'Zinc is more reactive than copper and displaces copper completely.',
  },
};

function ChemicalReactionsBench({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [tube, setTube] = useState<string[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const pairKey = tube.length === 2 ? [...tube].sort().join('+') : '';
  const outcome: ReactionOutcome | null =
    tube.length === 2
      ? VERIFIED_REACTIONS[pairKey] ?? {
          equation: `${tube[0]} + ${tube[1]} → No significant reaction at room temperature`,
          type: 'No Reaction Observed',
          liquidColor: '#E2E8F0',
          tempDelta: 0,
          observation: 'No precipitate, colour shift, or gas evolution observed under standard Class 10 lab conditions.',
          reason: 'These two reagents do not satisfy a displacement, precipitation, or acid-base reaction pathway.',
          noReaction: true,
        }
      : null;

  const addReagent = (id: string) => {
    if (tube.includes(id) || tube.length >= 2) return;
    const next = [...tube, id];
    setTube(next);
    if (next.length === 2) {
      const key = [...next].sort().join('+');
      const found = VERIFIED_REACTIONS[key];
      onLogObservation(
        found
          ? `Mixed ${next[0]} + ${next[1]} → ${found.equation} (${found.type})`
          : `Mixed ${next[0]} + ${next[1]} → No reaction at room temperature.`
      );
    }
  };

  const liquidFill = outcome
    ? outcome.liquidColor
    : tube.length === 1
      ? REAGENTS.find((r) => r.id === tube[0])?.color ?? '#E0F2FE'
      : 'transparent';

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Shelf of chemical bottles */}
      <div className="rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-6">
        <div className="flex items-center justify-between">
          <h4 className="font-display text-base font-bold text-[#0F1E33]">Reagent Shelf</h4>
          <span className="text-xs text-[#4B627F]">Drag or click 2 chemicals</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {REAGENTS.map((r) => {
            const selected = tube.includes(r.id);
            return (
              <button
                key={r.id}
                type="button"
                draggable={!selected && tube.length < 2}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', r.id)}
                onClick={() => addReagent(r.id)}
                disabled={selected || tube.length >= 2}
                className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                  selected
                    ? 'border-[#0094FF] bg-[#EEF6FF] opacity-70'
                    : 'border-[#0084FF]/18 bg-[#F8FBFF] hover:border-[#0094FF] hover:bg-white hover:shadow-[0_0_12px_rgba(0,148,255,0.18)]'
                } disabled:cursor-not-allowed`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#0F1E33]">{r.formula}</span>
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: r.color }}
                  />
                </div>
                <span className="mt-1 text-[11px] leading-tight text-[#4B627F]">{r.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-[11px] font-medium text-[#4B627F]">Quick try:</span>
          {[
            ['Fe', 'CuSO4'],
            ['BaCl2', 'Na2SO4'],
            ['Zn', 'HCl'],
            ['Cu', 'HCl'],
          ].map((pair) => (
            <button
              key={pair.join('-')}
              type="button"
              onClick={() => {
                setTube(pair);
                const key = [...pair].sort().join('+');
                const found = VERIFIED_REACTIONS[key];
                if (found) onLogObservation(`Quick mix ${pair[0]} + ${pair[1]}: ${found.equation}`);
              }}
              className="font-mono cursor-pointer rounded-full bg-[#EEF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#0066E6] hover:bg-[#DCEEFF]"
            >
              {pair[0]} + {pair[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Virtual Test Tube Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          const id = e.dataTransfer.getData('text/plain');
          if (id) addReagent(id);
        }}
        className={`flex flex-col justify-between rounded-3xl border-2 border-dashed p-5 transition-colors lg:col-span-6 ${
          dragActive
            ? 'border-[#0094FF] bg-[#E6F4FF]'
            : 'border-[#0084FF]/28 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#0F1E33]">
            Test Tube: {tube.length === 0 ? 'Empty' : tube.join(' + ')}
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono inline-flex items-center gap-1 text-xs font-semibold text-[#0066E6] tabular-nums">
              <Thermometer className="h-3.5 w-3.5" />
              {25 + (outcome?.tempDelta ?? 0)}°C
            </span>
            <button
              type="button"
              onClick={() => setTube([])}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4B627F] hover:text-[#0F1E33]"
            >
              <RotateCcw className="h-3 w-3" />
              Empty
            </button>
          </div>
        </div>

        {/* Animated borosilicate test tube SVG */}
        <svg viewBox="0 0 260 190" className="mx-auto my-2 h-44 w-full max-w-xs" role="img" aria-label="Animated virtual test tube">
          {/* Test tube rim */}
          <rect x="94" y="18" width="72" height="10" rx="5" fill="#E0F2FE" stroke="#0094FF" strokeWidth="2.5" />
          {/* Liquid fill */}
          {tube.length > 0 && (
            <path
              d="M 102 88 L 158 88 L 158 144 A 28 28 0 0 1 102 144 Z"
              fill={liquidFill}
              className="transition-all duration-500"
            />
          )}
          {/* Precipitate settled layer */}
          {outcome?.precipitateColor && (
            <path
              d="M 103 148 L 157 148 A 27 27 0 0 1 103 148 Z"
              fill={outcome.precipitateColor}
              stroke="#94A3B8"
              strokeWidth="0.8"
            />
          )}
          {/* Gas bubbles */}
          {outcome?.gasBubbles && (
            <g>
              {[114, 126, 138, 148, 122, 134].map((bx, i) => (
                <circle
                  key={i}
                  cx={bx}
                  cy={142}
                  r={3 + (i % 2)}
                  fill="#0094FF"
                  opacity="0.7"
                  className="animate-sv-bubble-fast"
                  style={{ animationDelay: `${i * 0.22}s` }}
                />
              ))}
            </g>
          )}
          {/* Test tube glass outline */}
          <path
            d="M 100 28 L 100 144 A 30 30 0 0 0 160 144 L 160 28"
            fill="none"
            stroke="#0094FF"
            strokeWidth="3"
          />
          {/* Subtle glass highlight */}
          <line x1="110" y1="38" x2="110" y2="140" stroke="#FFFFFF" strokeWidth="3" opacity="0.75" strokeLinecap="round" />

          {outcome?.precipitateLabel && (
            <text x="172" y="156" className="fill-[#0F1E33] text-[10px] font-semibold">
              ← {outcome.precipitateLabel}
            </text>
          )}
          {outcome?.gasName && (
            <text x="172" y="72" className="fill-[#0066E6] text-[10px] font-semibold">
              ↑ {outcome.gasName}
            </text>
          )}
        </svg>

        {outcome ? (
          <div className={`rounded-2xl p-4 ${outcome.noReaction ? 'bg-white' : 'bg-white shadow-sm'}`}>
            <p className="text-[11px] font-semibold text-[#0073E6]">{outcome.type}</p>
            <p className="font-mono mt-1 text-sm font-bold text-[#0F1E33]">{outcome.equation}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B627F]">
              <strong className="text-[#0F1E33]">Observation:</strong> {outcome.observation}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B627F]">
              <strong className="text-[#0F1E33]">Why:</strong> {outcome.reason}
            </p>
          </div>
        ) : (
          <div className="rounded-2xl bg-white/80 p-4 text-center text-xs text-[#4B627F]">
            Drop or click {tube.length === 0 ? 'two reagents' : 'one more reagent'} to observe the verified reaction outcome.
          </div>
        )}
      </div>
    </div>
  );
}

/* 2. Acids, Bases & Salts — pH Indicator & Neutralization */
const PH_SAMPLES = [
  { id: 'hcl', name: 'dil. HCl', ph: 1.0, kind: 'Strong Acid', univ: '#EF4444' },
  { id: 'lemon', name: 'Lemon Juice', ph: 2.4, kind: 'Acidic', univ: '#F97316' },
  { id: 'ethanoic', name: 'Ethanoic Acid', ph: 4.0, kind: 'Weak Acid', univ: '#F59E0B' },
  { id: 'water', name: 'Distilled Water', ph: 7.0, kind: 'Neutral', univ: '#22C55E' },
  { id: 'nahco3', name: 'NaHCO₃ Solution', ph: 8.5, kind: 'Weak Base', univ: '#0EA5E9' },
  { id: 'naoh', name: 'dil. NaOH', ph: 13.0, kind: 'Strong Base', univ: '#7C3AED' },
];

type IndicatorType = 'universal' | 'phenol' | 'methyl' | 'litmus';

function indicatorColor(ph: number, ind: IndicatorType): { color: string; label: string } {
  if (ind === 'phenol') {
    return ph > 8.2 ? { color: '#EC4899', label: 'Pink (Base)' } : { color: '#F1F5F9', label: 'Colourless (Acid/Neutral)' };
  }
  if (ind === 'methyl') {
    if (ph < 3.8) return { color: '#EF4444', label: 'Red (Acid)' };
    if (ph < 5.5) return { color: '#F97316', label: 'Orange' };
    return { color: '#FACC15', label: 'Yellow (Neutral/Base)' };
  }
  if (ind === 'litmus') {
    if (ph < 6.5) return { color: '#DC2626', label: 'Red Litmus (Acidic)' };
    if (ph > 7.5) return { color: '#2563EB', label: 'Blue Litmus (Basic)' };
    return { color: '#A855F7', label: 'Purple (Neutral)' };
  }
  if (ph <= 2) return { color: '#EF4444', label: 'Red (Strongly Acidic)' };
  if (ph <= 4.5) return { color: '#F97316', label: 'Orange (Weakly Acidic)' };
  if (ph < 6.5) return { color: '#EAB308', label: 'Yellow (Acidic)' };
  if (ph <= 7.5) return { color: '#22C55E', label: 'Green (Neutral)' };
  if (ph <= 10) return { color: '#0EA5E9', label: 'Blue (Weakly Basic)' };
  return { color: '#7C3AED', label: 'Violet (Strongly Basic)' };
}

function AcidsBasesLab({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [sampleId, setSampleId] = useState('hcl');
  const [indicator, setIndicator] = useState<IndicatorType>('universal');
  const [dropsNaOH, setDropsNaOH] = useState(0);
  const [mode, setMode] = useState<'indicators' | 'neutralize'>('indicators');

  const sample = PH_SAMPLES.find((s) => s.id === sampleId) ?? PH_SAMPLES[0];
  const neutralPH = Math.min(13, Math.max(1, 1 + dropsNaOH * 0.6));
  const activePH = mode === 'indicators' ? sample.ph : neutralPH;
  const shown = indicatorColor(activePH, indicator);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('indicators')}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
            mode === 'indicators' ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33]'
          }`}
        >
          pH Indicator Tester
        </button>
        <button
          type="button"
          onClick={() => setMode('neutralize')}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
            mode === 'neutralize' ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33]'
          }`}
        >
          HCl + NaOH Neutralization
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-between rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-6">
          <div className="flex w-full items-center justify-between text-xs font-medium text-[#4B627F]">
            <span>{mode === 'indicators' ? sample.name : '20 mL dil. HCl + NaOH drops'}</span>
            <span className="font-mono font-bold text-[#0066E6] tabular-nums">pH {activePH.toFixed(1)}</span>
          </div>

          <svg viewBox="0 0 220 175" className="h-44 w-full max-w-[240px]">
            <path d="M58,42 L162,42 L152,150 Q110,162 68,150 Z" fill="rgba(255,255,255,0.6)" stroke="#0094FF" strokeWidth="2.5" />
            <path d="M62,78 L158,78 L150,148 Q110,158 70,148 Z" fill={shown.color} className="transition-colors duration-300" />
            <line x1="74" y1="84" x2="78" y2="142" stroke="#FFFFFF" strokeWidth="3" opacity="0.55" strokeLinecap="round" />
          </svg>

          <div className="w-full">
            <div className="h-3 w-full rounded-full bg-gradient-to-r from-red-500 via-green-500 to-violet-600 relative">
              <div
                className="absolute -top-1 h-5 w-2 -translate-x-1/2 rounded-full bg-[#0F1E33] ring-2 ring-white transition-all duration-300"
                style={{ left: `${(activePH / 14) * 100}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] font-medium text-[#4B627F]">
              <span>0 Acidic</span>
              <span>7 Neutral</span>
              <span>14 Basic</span>
            </div>
            <p className="mt-2 text-center text-xs font-semibold text-[#0F1E33]">{shown.label}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-6">
          {mode === 'indicators' ? (
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold text-[#4B627F]">Choose Sample Solution</p>
                <div className="grid grid-cols-2 gap-2">
                  {PH_SAMPLES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSampleId(s.id);
                        const c = indicatorColor(s.ph, indicator);
                        onLogObservation(`Tested ${s.name} (pH ${s.ph}) with ${indicator}: ${c.label}.`);
                      }}
                      className={`cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        sampleId === s.id ? 'bg-[#0094FF] text-white' : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold text-[#4B627F]">Select Indicator</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'universal', name: 'Universal Indicator' },
                    { id: 'phenol', name: 'Phenolphthalein' },
                    { id: 'methyl', name: 'Methyl Orange' },
                    { id: 'litmus', name: 'Litmus Test' },
                  ].map((ind) => (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => setIndicator(ind.id as IndicatorType)}
                      className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        indicator === ind.id ? 'bg-[#0F1E33] text-white' : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                      }`}
                    >
                      {ind.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h4 className="font-display text-base font-bold text-[#0F1E33]">Add NaOH Drops to HCl</h4>
              <p className="font-mono text-xs text-[#0073E6]">HCl + NaOH → NaCl + H₂O</p>
              <div>
                <div className="mb-1.5 flex justify-between text-sm">
                  <label htmlFor="naoh-drops" className="font-medium text-[#0F1E33]">NaOH Added</label>
                  <span className="font-mono font-semibold text-[#0073E6] tabular-nums">{dropsNaOH} drops</span>
                </div>
                <input
                  id="naoh-drops"
                  type="range"
                  min={0}
                  max={20}
                  value={dropsNaOH}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setDropsNaOH(v);
                    if (v === 10) {
                      onLogObservation('Neutralization reached at 10 drops NaOH: pH = 7.0 (neutral NaCl + H₂O).');
                    }
                  }}
                  className="sv-slider w-full"
                />
              </div>
              <p className="rounded-2xl bg-[#F2F8FF] p-3 text-xs leading-relaxed text-[#4B627F]">
                {dropsNaOH === 10
                  ? 'Exact equivalence point reached! Solution is neutral (pH 7.0).'
                  : dropsNaOH < 10
                    ? 'Still acidic — add more NaOH drops to reach pH 7.0.'
                    : 'Excess base added — solution is now alkaline (pH > 7.0).'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 3. Metals and Non-metals — Reactivity Series Lab */
const METALS = [
  { id: 'Mg', name: 'Magnesium (Mg)', hclRate: 9, hclTemp: 18, cuso4: 'Rapidly turns colourless; brown Cu deposits.', note: 'Violent vigorous H₂ bubbling!' },
  { id: 'Zn', name: 'Zinc (Zn)', hclRate: 6, hclTemp: 10, cuso4: 'Fades from blue to colourless; brown Cu.', note: 'Brisk steady H₂ bubbling.' },
  { id: 'Fe', name: 'Iron (Fe)', hclRate: 3, hclTemp: 5, cuso4: 'Turns pale green FeSO₄; brown Cu.', note: 'Slow gentle H₂ bubbles.' },
  { id: 'Cu', name: 'Copper (Cu)', hclRate: 0, hclTemp: 0, cuso4: 'No reaction (same metal).', note: 'No bubbles — Cu is below H in reactivity.' },
];

function MetalsReactivityLab({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [metalId, setMetalId] = useState('Zn');
  const [bath, setBath] = useState<'HCl' | 'CuSO4'>('HCl');
  const [popResult, setPopResult] = useState<string | null>(null);

  const metal = METALS.find((m) => m.id === metalId) ?? METALS[0];

  const handlePopTest = () => {
    const hasH2 = bath === 'HCl' && metal.hclRate > 0;
    const msg = hasH2
      ? 'POP! Hydrogen gas (H₂) confirmed with a mini flame burst.'
      : 'No pop sound — no hydrogen gas is being produced.';
    setPopResult(msg);
    onLogObservation(`Splint test for ${metal.id} in ${bath}: ${msg}`);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-6">
        <div className="flex items-center justify-between text-xs font-medium text-[#4B627F]">
          <span>{metal.id} strip in {bath}</span>
          <span className="font-mono font-semibold text-[#0066E6] tabular-nums">
            {25 + (bath === 'HCl' ? metal.hclTemp : metal.id === 'Cu' ? 0 : 4)}°C
          </span>
        </div>

        <svg viewBox="0 0 240 175" className="mx-auto my-2 h-44 w-full max-w-[260px]">
          <path
            d="M84,26 L84,136 A36,36 0 0,0 156,136 L156,26"
            fill={bath === 'CuSO4' ? (metal.id === 'Fe' ? '#86EFAC' : metal.id === 'Cu' ? '#0284C7' : '#BAE6FD') : '#E0F2FE'}
            stroke="#0094FF"
            strokeWidth="3"
          />
          {/* Metal strip */}
          <rect
            x="110"
            y="88"
            width="20"
            height="58"
            rx="4"
            fill={metal.id === 'Cu' ? '#B45309' : metal.id === 'Fe' ? '#475569' : '#94A3B8'}
          />
          {/* Effervescence bubbles */}
          {bath === 'HCl' &&
            Array.from({ length: metal.hclRate }).map((_, i) => (
              <circle
                key={i}
                cx={98 + (i % 5) * 11}
                cy={132}
                r={2.8 + (i % 2)}
                fill="#0094FF"
                className="animate-sv-bubble-fast"
                style={{ animationDelay: `${i * 0.16}s` }}
              />
            ))}
        </svg>

        <p className="text-center text-xs font-semibold text-[#0F1E33]">
          {bath === 'HCl' ? metal.note : metal.cuso4}
        </p>
        {popResult && (
          <p className="mt-2 rounded-xl bg-white px-3 py-2 text-center text-xs font-semibold text-[#0066E6]">
            {popResult}
          </p>
        )}
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-6">
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['HCl', 'CuSO4'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => {
                  setBath(b);
                  setPopResult(null);
                }}
                className={`flex-1 cursor-pointer rounded-full py-2 text-xs font-semibold ${
                  bath === b ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33]'
                }`}
              >
                Solution: {b}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {METALS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMetalId(m.id);
                  setPopResult(null);
                  onLogObservation(`Dropped ${m.name} into ${bath}: ${bath === 'HCl' ? m.note : m.cuso4}`);
                }}
                className={`cursor-pointer rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                  metalId === m.id ? 'bg-[#0F1E33] text-white' : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handlePopTest}
          className="sv-neon-btn flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold"
        >
          <Flame className="h-4 w-4" />
          Test Gas with Burning Splint
        </button>
      </div>
    </div>
  );
}

/* 4. Carbon and Its Compounds — Covalent Structures & Esterification */
const MOLECULES = [
  { id: 'methane', name: 'Methane', formula: 'CH₄', bond: 'Single C–H bonds (Alkane)', struct: 'H – C(H₂) – H' },
  { id: 'ethane', name: 'Ethane', formula: 'C₂H₆', bond: 'Single C–C bond (Saturated)', struct: 'CH₃ – CH₃' },
  { id: 'ethene', name: 'Ethene', formula: 'C₂H₄', bond: 'Double C=C bond (Unsaturated)', struct: 'CH₂ = CH₂' },
  { id: 'ethyne', name: 'Ethyne', formula: 'C₂H₂', bond: 'Triple C≡C bond (Unsaturated)', struct: 'CH ≡ CH' },
  { id: 'ethanol', name: 'Ethanol', formula: 'C₂H₅OH', bond: 'Alcohol group (−OH)', struct: 'CH₃ – CH₂ – OH' },
  { id: 'ethanoic', name: 'Ethanoic Acid', formula: 'CH₃COOH', bond: 'Carboxylic acid (−COOH)', struct: 'CH₃ – COOH' },
];

function CarbonCompoundsLab({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [molId, setMolId] = useState('ethene');
  const [heated, setHeated] = useState(false);

  const mol = MOLECULES.find((m) => m.id === molId) ?? MOLECULES[0];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-6">
        <div className="flex items-center justify-between text-xs font-medium text-[#4B627F]">
          <span>Covalent Bond Explorer</span>
          <span className="font-mono font-bold text-[#0073E6]">{mol.formula}</span>
        </div>

        <div className="mt-4 flex h-36 flex-col items-center justify-center rounded-2xl bg-white p-4 text-center shadow-sm">
          <p className="font-mono text-2xl font-bold tracking-wider text-[#0F1E33]">{mol.struct}</p>
          <p className="mt-2 text-xs font-semibold text-[#0073E6]">{mol.bond}</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {MOLECULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMolId(m.id)}
              className={`cursor-pointer rounded-xl px-2.5 py-2 text-center text-xs font-semibold transition-colors ${
                molId === m.id ? 'bg-[#0094FF] text-white' : 'bg-white text-[#0F1E33] hover:bg-[#DCEEFF]'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-6">
        <div>
          <h4 className="font-display text-base font-bold text-[#0F1E33]">Esterification Reaction</h4>
          <p className="mt-1 text-xs text-[#4B627F]">
            Mix Ethanol + Ethanoic Acid with conc. H₂SO₄ catalyst and warm in a water bath.
          </p>
          <p className="font-mono mt-3 rounded-xl bg-[#F2F8FF] p-3 text-xs font-semibold text-[#005ECB]">
            CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O
          </p>
        </div>

        <div className={`rounded-2xl p-4 text-xs leading-relaxed transition-colors ${heated ? 'bg-emerald-50 text-emerald-900' : 'bg-[#F8FBFF] text-[#4B627F]'}`}>
          {heated
            ? 'Sweet, fruity ester (ethyl ethanoate) formed as a distinct oily layer above the water bath.'
            : 'Mixture is currently at room temperature. Apply gentle heat to drive ester formation.'}
        </div>

        <button
          type="button"
          onClick={() => {
            setHeated((prev) => !prev);
            if (!heated) {
              onLogObservation('Heated Ethanol + Ethanoic Acid with conc. H₂SO₄: formed fruity-smelling ethyl ethanoate ester.');
            }
          }}
          className="sv-neon-btn w-full cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold"
        >
          {heated ? 'Cool Water Bath' : 'Heat Water Bath (Esterify)'}
        </button>
      </div>
    </div>
  );
}
