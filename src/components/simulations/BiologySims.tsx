import { useEffect, useRef, useState } from 'react';
import { Droplets, Play, RotateCcw, Sun, Wind, Zap } from 'lucide-react';
import type { SimulationId } from '../../types/lab';

export interface SimProps {
  simId: SimulationId;
  onLogObservation: (text: string) => void;
}

export function BiologySimulation({ simId, onLogObservation }: SimProps) {
  switch (simId) {
    case 'stomata-photosynthesis':
      return <StomataPhotosynthesisSim onLogObservation={onLogObservation} />;
    case 'reflex-arc':
      return <ReflexArcSim onLogObservation={onLogObservation} />;
    case 'flower-reproduction':
      return <FlowerReproductionSim onLogObservation={onLogObservation} />;
    case 'mendel-punnett':
      return <MendelPunnettSim onLogObservation={onLogObservation} />;
    case 'energy-pyramid':
      return <EnergyPyramidSim onLogObservation={onLogObservation} />;
    default:
      return null;
  }
}

/* 1. Life Processes — Stomata & Photosynthesis */
function StomataPhotosynthesisSim({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [light, setLight] = useState(70);
  const [co2, setCo2] = useState(65);
  const [water, setWater] = useState(80);
  const [iodineTested, setIodineTested] = useState(false);

  const stomatalOpening = Math.round(Math.min(100, Math.max(0, water * 0.65 + light * 0.35)));
  const photoRate = Math.round((Math.min(light, co2, water) * 0.65 + ((light + co2 + water) / 3) * 0.35));
  const hasStarch = photoRate >= 35;

  const poreWidth = 2 + (stomatalOpening / 100) * 26;
  const bubbleCount = Math.max(0, Math.round((photoRate / 100) * 8));

  const handleIodineTest = () => {
    setIodineTested(true);
    onLogObservation(
      hasStarch
        ? `Iodine test at ${photoRate}% photosynthesis rate: Leaf turned blue-black (starch present).`
        : `Iodine test at ${photoRate}% photosynthesis rate: Leaf stayed brownish-yellow (little/no starch).`
    );
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Interactive Stage */}
      <div className="relative overflow-hidden rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
        <div className="flex items-center justify-between text-xs font-medium text-[#4B627F]">
          <span>Stomatal Pore & Leaf Cross-Section</span>
          <span className="font-mono text-[#0073E6] tabular-nums">
            Pore {stomatalOpening > 28 ? 'Open' : 'Nearly Closed'} ({stomatalOpening}%)
          </span>
        </div>

        <svg viewBox="0 0 420 250" className="mt-3 h-auto w-full" role="img" aria-label="Animated stomata guard cells and oxygen bubbles">
          {/* Soft sunlight rays */}
          <g opacity={0.1 + (light / 100) * 0.45}>
            <polygon points="30,0 130,0 185,250 15,250" fill="#FDE047" />
            <polygon points="240,0 320,0 365,250 190,250" fill="#FDE047" />
          </g>

          {/* Guard Cell background leaf tissue */}
          <rect x="20" y="34" width="380" height="190" rx="28" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" opacity="0.65" />

          {/* Epidermal cells pattern */}
          <g stroke="#86EFAC" strokeWidth="1.2" fill="none" opacity="0.6">
            <path d="M24,95 Q85,80 120,105 T150,150" />
            <path d="M396,95 Q335,80 300,105 T270,150" />
            <path d="M60,185 Q120,165 155,195" />
            <path d="M360,185 Q300,165 265,195" />
          </g>

          {/* Stomatal pore opening (dark interior or starch test stain) */}
          <ellipse
            cx="210"
            cy="128"
            rx={poreWidth}
            ry="44"
            fill={iodineTested && hasStarch ? '#1E3A8A' : '#065F46'}
            className="transition-all duration-300"
          />

          {/* Left Guard Cell */}
          <path
            d={`M ${210 - poreWidth} 80 C ${152 - poreWidth * 0.45} 80, ${138 - poreWidth * 0.45} 176, ${210 - poreWidth} 176 C ${210 - poreWidth - 18} 162, ${210 - poreWidth - 18} 94, ${210 - poreWidth} 80 Z`}
            fill={iodineTested && hasStarch ? '#3B82F6' : water < 30 ? '#A3E635' : '#4ADE80'}
            stroke={iodineTested && hasStarch ? '#1E3A8A' : '#15803D'}
            strokeWidth="3"
            className="transition-all duration-300"
          />
          {/* Right Guard Cell */}
          <path
            d={`M ${210 + poreWidth} 80 C ${268 + poreWidth * 0.45} 80, ${282 + poreWidth * 0.45} 176, ${210 + poreWidth} 176 C ${210 + poreWidth + 18} 162, ${210 + poreWidth + 18} 94, ${210 + poreWidth} 80 Z`}
            fill={iodineTested && hasStarch ? '#3B82F6' : water < 30 ? '#A3E635' : '#4ADE80'}
            stroke={iodineTested && hasStarch ? '#1E3A8A' : '#15803D'}
            strokeWidth="3"
            className="transition-all duration-300"
          />

          {/* Chloroplasts inside guard cells */}
          <g fill={iodineTested && hasStarch ? '#172554' : '#166534'} opacity="0.82">
            <circle cx={182 - poreWidth * 0.7} cy="108" r="4" />
            <circle cx={176 - poreWidth * 0.7} cy="132" r="4.5" />
            <circle cx={184 - poreWidth * 0.7} cy="154" r="3.5" />
            <circle cx={238 + poreWidth * 0.7} cy="108" r="4" />
            <circle cx={244 + poreWidth * 0.7} cy="132" r="4.5" />
            <circle cx={236 + poreWidth * 0.7} cy="154" r="3.5" />
          </g>

          {/* O₂ bubbles escaping from stomatal pore */}
          {Array.from({ length: bubbleCount }).map((_, i) => (
            <circle
              key={i}
              cx={196 + (i % 4) * 9}
              cy={118 + (i % 2) * 14}
              r={3 + (i % 2) * 1.5}
              fill="#0094FF"
              opacity="0.72"
              className="animate-sv-bubble"
              style={{ animationDelay: `${i * 0.28}s` }}
            />
          ))}

          {/* Labels */}
          <text x="116" y="132" textAnchor="end" className="fill-[#0F1E33] text-[11px] font-semibold">
            Guard Cell
          </text>
          <text x="210" y="64" textAnchor="middle" className="fill-[#0073E6] text-[11px] font-semibold">
            O₂ Out ↑ · CO₂ In ↓
          </text>
          <text x="304" y="132" textAnchor="start" className="fill-[#0F1E33] text-[11px] font-semibold">
            Chloroplasts
          </text>
          <text x="210" y="206" textAnchor="middle" className="fill-[#166534] text-[11px] font-medium">
            {iodineTested
              ? hasStarch
                ? 'Iodine Result: Blue-Black (Starch Confirmed)'
                : 'Iodine Result: Amber-Brown (Insufficient Starch)'
              : water < 30
                ? 'Low water: Guard cells become flaccid and close'
                : 'Adequate water: Guard cells swell (turgid) and open'}
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-white/85 px-3 py-2.5">
            <p className="text-[11px] text-[#4B627F]">Photosynthesis Rate</p>
            <p className="font-mono text-lg font-bold text-[#0066E6] tabular-nums">{photoRate}%</p>
          </div>
          <div className="rounded-2xl bg-white/85 px-3 py-2.5">
            <p className="text-[11px] text-[#4B627F]">O₂ Bubbles / min</p>
            <p className="font-mono text-lg font-bold text-[#0F1E33] tabular-nums">{bubbleCount * 5}</p>
          </div>
          <div className="rounded-2xl bg-white/85 px-3 py-2.5">
            <p className="text-[11px] text-[#4B627F]">Starch Status</p>
            <p className="text-sm font-bold text-[#0F1E33]">{hasStarch ? 'Accumulating' : 'Low'}</p>
          </div>
        </div>
      </div>

      {/* Controls Deck */}
      <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
        <div className="space-y-5">
          <h4 className="font-display text-base font-bold text-[#0F1E33]">Control Environment</h4>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="bio-light" className="inline-flex items-center gap-1.5 font-medium text-[#0F1E33]">
                <Sun className="h-4 w-4 text-amber-500" />
                Light Intensity
              </label>
              <span className="font-mono font-semibold text-[#0073E6] tabular-nums">{light}%</span>
            </div>
            <input
              id="bio-light"
              type="range"
              min={0}
              max={100}
              value={light}
              onChange={(e) => {
                setLight(Number(e.target.value));
                setIodineTested(false);
              }}
              className="sv-slider w-full"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="bio-co2" className="inline-flex items-center gap-1.5 font-medium text-[#0F1E33]">
                <Wind className="h-4 w-4 text-[#0094FF]" />
                CO₂ Concentration
              </label>
              <span className="font-mono font-semibold text-[#0073E6] tabular-nums">{co2}%</span>
            </div>
            <input
              id="bio-co2"
              type="range"
              min={0}
              max={100}
              value={co2}
              onChange={(e) => {
                setCo2(Number(e.target.value));
                setIodineTested(false);
              }}
              className="sv-slider w-full"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="bio-water" className="inline-flex items-center gap-1.5 font-medium text-[#0F1E33]">
                <Droplets className="h-4 w-4 text-sky-500" />
                Water Supply
              </label>
              <span className="font-mono font-semibold text-[#0073E6] tabular-nums">{water}%</span>
            </div>
            <input
              id="bio-water"
              type="range"
              min={0}
              max={100}
              value={water}
              onChange={(e) => {
                setWater(Number(e.target.value));
                setIodineTested(false);
              }}
              className="sv-slider w-full"
            />
          </div>
        </div>

        <div className="space-y-2.5 border-t border-[#0084FF]/10 pt-4">
          <button
            type="button"
            onClick={handleIodineTest}
            className="sv-neon-btn w-full cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold"
          >
            Run Iodine Starch Test
          </button>
          <button
            type="button"
            onClick={() => {
              setLight(70);
              setCo2(65);
              setWater(80);
              setIodineTested(false);
            }}
            className="sv-outline-glow-btn flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
        </div>
      </div>
    </div>
  );
}

/* 2. Control and Coordination — Reflex Arc */
const REFLEX_PARTS = [
  { id: 'receptor', label: '1. Receptor (Skin)', role: 'Detects sudden heat or sharp pain and converts it into an electrical signal.' },
  { id: 'sensory', label: '2. Sensory Neuron', role: 'Carries the electrical impulse rapidly inward toward the spinal cord.' },
  { id: 'relay', label: '3. Relay Neuron (Spinal Cord)', role: 'Bridges sensory input straight to motor output inside the spinal cord grey matter.' },
  { id: 'motor', label: '4. Motor Neuron', role: 'Transmits the withdrawal command signal outward from the spinal cord to the muscle.' },
  { id: 'effector', label: '5. Effector (Arm Muscle)', role: 'Contracts instantly to pull your hand safely away from danger.' },
];

function ReflexArcSim({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [stage, setStage] = useState(-1);
  const [selectedPart, setSelectedPart] = useState(REFLEX_PARTS[0]);
  const [stimulusName, setStimulusName] = useState<'Hot Flame' | 'Sharp Pin' | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const triggerReflex = (stim: 'Hot Flame' | 'Sharp Pin') => {
    if (isRunning) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setStimulusName(stim);
    setIsRunning(true);
    setStage(0);
    setSelectedPart(REFLEX_PARTS[0]);
    onLogObservation(`Triggered ${stim}: electrical impulse routed via spinal cord in ~42 ms (bypassing conscious brain delay).`);

    REFLEX_PARTS.forEach((part, idx) => {
      const tId = window.setTimeout(() => {
        setStage(idx);
        setSelectedPart(part);
        if (idx === REFLEX_PARTS.length - 1) {
          const doneId = window.setTimeout(() => setIsRunning(false), 750);
          timersRef.current.push(doneId);
        }
      }, idx * 520);
      timersRef.current.push(tId);
    });
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
        <div className="flex items-center justify-between text-xs font-medium text-[#4B627F]">
          <span>Spinal Cord Reflex Arc</span>
          <span className="font-mono text-[#0073E6]">
            {stage >= 0 ? `Signal: ${REFLEX_PARTS[stage].label}` : 'Click a stimulus to trigger'}
          </span>
        </div>

        <svg viewBox="0 0 460 245" className="mt-3 h-auto w-full" role="img" aria-label="Interactive reflex arc diagram">
          {/* Spinal cord cross-section */}
          <ellipse cx="355" cy="122" rx="68" ry="88" fill="#E0F2FE" stroke="#0094FF" strokeWidth="2.5" />
          <path d="M355,66 C332,96 332,148 355,178 C378,148 378,96 355,66 Z" fill="#93C5FD" opacity="0.6" />
          <text x="355" y="226" textAnchor="middle" className="fill-[#0F1E33] text-[11px] font-bold">Spinal Cord</text>

          {/* Sensory Neuron path */}
          <path
            d="M 88 158 C 165 158, 220 78, 336 96"
            fill="none"
            stroke={stage >= 1 ? '#0094FF' : '#94A3B8'}
            strokeWidth={stage === 1 ? 5 : 3.5}
            strokeDasharray={stage === 1 ? '8 6' : undefined}
            className={stage === 1 ? 'animate-sv-dash' : ''}
          />

          {/* Relay Neuron inside spinal cord */}
          <path
            d="M 336 96 Q 375 122 336 150"
            fill="none"
            stroke={stage >= 2 ? '#0EA5E9' : '#94A3B8'}
            strokeWidth={stage === 2 ? 5.5 : 3.5}
          />

          {/* Motor Neuron path */}
          <path
            d="M 336 150 C 245 154, 195 198, 125 198"
            fill="none"
            stroke={stage >= 3 ? '#059669' : '#94A3B8'}
            strokeWidth={stage === 3 ? 5 : 3.5}
            strokeDasharray={stage === 3 ? '8 6' : undefined}
            className={stage === 3 ? 'animate-sv-dash' : ''}
          />

          {/* Receptor node */}
          <circle
            cx="80"
            cy="158"
            r={stage === 0 ? 18 : 13}
            fill={stage === 0 ? '#F97316' : '#FFFFFF'}
            stroke="#EA580C"
            strokeWidth="3"
            className="cursor-pointer transition-all duration-200"
            onClick={() => setSelectedPart(REFLEX_PARTS[0])}
          />
          <text x="80" y="132" textAnchor="middle" className="fill-[#0F1E33] text-[11px] font-semibold">Skin Receptor</text>
          {stimulusName && (
            <text x="42" y="182" textAnchor="middle" className="fill-[#C2410C] text-[10px] font-bold">
              {stimulusName}
            </text>
          )}

          {/* Effector Muscle node */}
          <rect
            x="64"
            y="182"
            width={stage === 4 ? 62 : 76}
            height="32"
            rx="16"
            fill={stage === 4 ? '#10B981' : '#FFFFFF'}
            stroke="#059669"
            strokeWidth="2.5"
            className="cursor-pointer transition-all duration-200"
            onClick={() => setSelectedPart(REFLEX_PARTS[4])}
          />
          <text x="102" y="202" textAnchor="middle" className={`text-[10.5px] font-bold ${stage === 4 ? 'fill-white' : 'fill-[#065F46]'}`}>
            {stage === 4 ? 'Pulled!' : 'Muscle'}
          </text>

          {/* Moving impulse dot */}
          {stage === 0 && <circle cx="80" cy="158" r="6" fill="#FEF08A" />}
          {stage === 1 && <circle cx="220" cy="108" r="6" fill="#00B8FF" />}
          {stage === 2 && <circle cx="355" cy="122" r="7" fill="#0284C7" />}
          {stage === 3 && <circle cx="225" cy="178" r="6" fill="#10B981" />}
          {stage === 4 && <circle cx="102" cy="198" r="7" fill="#FFFFFF" />}

          <text x="206" y="84" textAnchor="middle" className="fill-[#0066E6] text-[11px] font-semibold">Sensory Neuron →</text>
          <text x="242" y="218" textAnchor="middle" className="fill-[#059669] text-[11px] font-semibold">← Motor Neuron</text>
        </svg>

        <div className="mt-3 rounded-2xl bg-white/90 p-3.5 text-sm">
          <p className="font-bold text-[#0F1E33]">{selectedPart.label}</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4B627F]">{selectedPart.role}</p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
        <div className="space-y-3">
          <h4 className="font-display text-base font-bold text-[#0F1E33]">Trigger a Stimulus</h4>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={isRunning}
              onClick={() => triggerReflex('Hot Flame')}
              className="sv-neon-btn flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-semibold disabled:opacity-60"
            >
              <Zap className="h-3.5 w-3.5" />
              Touch Hot Plate
            </button>
            <button
              type="button"
              disabled={isRunning}
              onClick={() => triggerReflex('Sharp Pin')}
              className="sv-outline-glow-btn flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-semibold disabled:opacity-60"
            >
              <Play className="h-3.5 w-3.5" />
              Prick with Pin
            </button>
          </div>

          <h4 className="font-display pt-3 text-sm font-bold text-[#0F1E33]">Inspect Pathway Parts</h4>
          <div className="space-y-1.5">
            {REFLEX_PARTS.map((part, idx) => (
              <button
                key={part.id}
                type="button"
                onClick={() => {
                  setSelectedPart(part);
                  setStage(idx);
                }}
                className={`w-full cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  selectedPart.id === part.id
                    ? 'bg-[#0094FF] text-white'
                    : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#E1F0FF]'
                }`}
              >
                {part.label}
              </button>
            ))}
          </div>
        </div>

        <p className="font-mono text-[11px] text-[#4B627F]">
          Spinal reflex ≈ 42 ms · Conscious brain path ≈ 250 ms
        </p>
      </div>
    </div>
  );
}

/* 3. Reproduction — Flower Parts & Amoeba Binary Fission */
const FLOWER_PARTS = [
  { id: 'stigma', name: 'Stigma', group: 'Female (Carpel)', desc: 'Sticky tip that receives pollen grains during pollination.' },
  { id: 'anther', name: 'Anther', group: 'Male (Stamen)', desc: 'Produces powdery yellow pollen grains containing male gametes.' },
  { id: 'style', name: 'Style', group: 'Female (Carpel)', desc: 'Hollow tube through which the pollen tube grows toward the ovary.' },
  { id: 'ovary', name: 'Ovary', group: 'Female (Carpel)', desc: 'Swollen base holding ovules; matures into the fruit after fertilization.' },
  { id: 'ovule', name: 'Ovule', group: 'Female (Carpel)', desc: 'Contains the female egg cell; develops into a seed after fertilization.' },
  { id: 'petal', name: 'Petal', group: 'Accessory', desc: 'Brightly coloured to attract insects and birds for cross-pollination.' },
  { id: 'sepal', name: 'Sepal', group: 'Accessory', desc: 'Green leaf-like structure protecting the unopened flower bud.' },
];

const FISSION_STAGES = [
  { step: 1, title: 'Parent Amoeba', note: 'Single cell grows to full size with one rounded nucleus.' },
  { step: 2, title: 'Nuclear Elongation', note: 'Nucleus stretches and replicates DNA (karyokinesis begins).' },
  { step: 3, title: 'Cytoplasm Constriction', note: 'Two distinct nuclei form while the cell membrane pinches inward.' },
  { step: 4, title: 'Two Daughter Cells', note: 'Cytokinesis finishes, creating two genetically identical Amoebae.' },
];

function FlowerReproductionSim({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [mode, setMode] = useState<'flower' | 'fission'>('flower');
  const [selected, setSelected] = useState(FLOWER_PARTS[0]);
  const [fissionIdx, setFissionIdx] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('flower')}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            mode === 'flower' ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
          }`}
        >
          Bisexual Flower Anatomy
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('fission');
            onLogObservation('Viewed Amoeba binary fission stages: nuclear division precedes cytoplasmic split.');
          }}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            mode === 'fission' ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
          }`}
        >
          Amoeba Binary Fission
        </button>
      </div>

      {mode === 'flower' ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
            <svg viewBox="0 0 380 250" className="h-auto w-full" role="img" aria-label="Interactive flower cross-section diagram">
              {/* Stem */}
              <rect x="184" y="185" width="12" height="58" rx="6" fill="#22C55E" />
              {/* Sepals */}
              <path d="M188,192 Q130,196 112,170 Q150,168 188,180 Z" fill="#16A34A" className="cursor-pointer" opacity={selected.id === 'sepal' ? 1 : 0.78} onClick={() => setSelected(FLOWER_PARTS[6])} />
              <path d="M192,192 Q250,196 268,170 Q230,168 192,180 Z" fill="#16A34A" className="cursor-pointer" opacity={selected.id === 'sepal' ? 1 : 0.78} onClick={() => setSelected(FLOWER_PARTS[6])} />
              {/* Petals */}
              <path d="M190,175 Q96,130 98,55 Q150,62 184,132 Z" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.5" className="cursor-pointer" opacity={selected.id === 'petal' ? 1 : 0.7} onClick={() => setSelected(FLOWER_PARTS[5])} />
              <path d="M190,175 Q284,130 282,55 Q230,62 196,132 Z" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.5" className="cursor-pointer" opacity={selected.id === 'petal' ? 1 : 0.7} onClick={() => setSelected(FLOWER_PARTS[5])} />
              {/* Stamens (Anther + Filament) */}
              <path d="M174,158 Q144,116 138,76" fill="none" stroke="#CA8A04" strokeWidth="3.5" />
              <ellipse cx="136" cy="70" rx="13" ry="8" fill="#FACC15" stroke="#A16207" strokeWidth="2" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[1])} />
              <path d="M206,158 Q236,116 242,76" fill="none" stroke="#CA8A04" strokeWidth="3.5" />
              <ellipse cx="244" cy="70" rx="13" ry="8" fill="#FACC15" stroke="#A16207" strokeWidth="2" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[1])} />
              {/* Carpel (Ovary, Style, Stigma) */}
              <ellipse cx="190" cy="154" rx="26" ry="30" fill="#86EFAC" stroke="#15803D" strokeWidth="2.5" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[3])} />
              <rect x="182" y="72" width="16" height="62" rx="6" fill="#4ADE80" stroke="#15803D" strokeWidth="2" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[2])} />
              <ellipse cx="190" cy="66" rx="19" ry="9" fill="#0094FF" stroke="#005ECB" strokeWidth="2" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[0])} />
              {/* Ovules */}
              <circle cx="183" cy="150" r="6" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.5" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[4])} />
              <circle cx="197" cy="150" r="6" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.5" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[4])} />
              <circle cx="190" cy="164" r="6" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.5" className="cursor-pointer" onClick={() => setSelected(FLOWER_PARTS[4])} />
              <text x="190" y="42" textAnchor="middle" className="fill-[#0066E6] text-[11px] font-bold">Stigma</text>
              <text x="98" y="68" textAnchor="end" className="fill-[#A16207] text-[11px] font-bold">Anther</text>
              <text x="275" y="158" textAnchor="start" className="fill-[#15803D] text-[11px] font-bold">Ovary & Ovules</text>
            </svg>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#0073E6]">{selected.group}</p>
              <h4 className="font-display text-xl font-bold text-[#0F1E33]">{selected.name}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B627F]">{selected.desc}</p>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-2">
              {FLOWER_PARTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelected(p);
                    onLogObservation(`Inspected flower part ${p.name} (${p.group}): ${p.desc}`);
                  }}
                  className={`cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    selected.id === p.id ? 'bg-[#0094FF] text-white' : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#E1F0FF]'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-6 lg:col-span-7">
            <svg viewBox="0 0 360 190" className="h-auto w-full max-w-md">
              {fissionIdx === 0 && (
                <g>
                  <path d="M120,95 C120,45 240,45 240,95 C240,145 120,145 120,95 Z" fill="#BFDBFE" stroke="#0094FF" strokeWidth="3" />
                  <circle cx="180" cy="95" r="20" fill="#0066E6" />
                </g>
              )}
              {fissionIdx === 1 && (
                <g>
                  <path d="M95,95 C95,48 265,48 265,95 C265,142 95,142 95,95 Z" fill="#BFDBFE" stroke="#0094FF" strokeWidth="3" />
                  <ellipse cx="180" cy="95" rx="46" ry="18" fill="#0066E6" />
                </g>
              )}
              {fissionIdx === 2 && (
                <g>
                  <path d="M75,95 C75,45 160,45 180,84 C200,45 285,45 285,95 C285,145 200,145 180,106 C160,145 75,145 75,95 Z" fill="#BFDBFE" stroke="#0094FF" strokeWidth="3" />
                  <circle cx="128" cy="95" r="18" fill="#0066E6" />
                  <circle cx="232" cy="95" r="18" fill="#0066E6" />
                </g>
              )}
              {fissionIdx === 3 && (
                <g>
                  <circle cx="116" cy="95" r="46" fill="#BFDBFE" stroke="#0094FF" strokeWidth="3" />
                  <circle cx="116" cy="95" r="16" fill="#0066E6" />
                  <circle cx="244" cy="95" r="46" fill="#BFDBFE" stroke="#0094FF" strokeWidth="3" />
                  <circle cx="244" cy="95" r="16" fill="#0066E6" />
                </g>
              )}
            </svg>
            <p className="mt-2 font-display text-base font-bold text-[#0F1E33]">
              Stage {FISSION_STAGES[fissionIdx].step}: {FISSION_STAGES[fissionIdx].title}
            </p>
            <p className="mt-1 text-center text-sm text-[#4B627F]">{FISSION_STAGES[fissionIdx].note}</p>
          </div>
          <div className="flex flex-col justify-between gap-3 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
            <div className="space-y-2">
              {FISSION_STAGES.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setFissionIdx(idx)}
                  className={`w-full cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                    fissionIdx === idx ? 'bg-[#0094FF] text-white' : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#E1F0FF]'
                  }`}
                >
                  {st.step}. {st.title}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setFissionIdx((prev) => (prev + 1) % FISSION_STAGES.length)}
              className="sv-neon-btn w-full cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold"
            >
              Next Stage
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 4. Heredity — Mendel's Monohybrid Cross Punnett Square */
type Genotype = 'TT' | 'Tt' | 'tt';

function MendelPunnettSim({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [p1, setP1] = useState<Genotype>('Tt');
  const [p2, setP2] = useState<Genotype>('Tt');

  const alleles1 = p1.split('');
  const alleles2 = p2.split('');

  const normalize = (a: string, b: string): Genotype =>
    a === 'T' || b === 'T' ? (a === b ? 'TT' : 'Tt') : 'tt';

  const grid = alleles1.map((a) => alleles2.map((b) => normalize(a, b)));
  const flat = grid.flat();
  const counts = {
    TT: flat.filter((g) => g === 'TT').length,
    Tt: flat.filter((g) => g === 'Tt').length,
    tt: flat.filter((g) => g === 'tt').length,
  };
  const tallCount = counts.TT + counts.Tt;
  const dwarfCount = counts.tt;

  const updateParent = (which: 1 | 2, val: Genotype) => {
    const next1 = which === 1 ? val : p1;
    const next2 = which === 2 ? val : p2;
    if (which === 1) setP1(val);
    else setP2(val);
    const offspring = next1.split('').flatMap((a) => next2.split('').map((b) => normalize(a, b)));
    const tall = offspring.filter((g) => g !== 'tt').length;
    onLogObservation(`Crossed ${next1} × ${next2}: ${tall} Tall : ${4 - tall} Dwarf offspring.`);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
        <div className="mb-4 flex items-center justify-between text-xs font-medium text-[#4B627F]">
          <span>Punnett Square ({p1} × {p2})</span>
          <span className="font-mono font-semibold text-[#0073E6] tabular-nums">
            Phenotype {tallCount} Tall : {dwarfCount} Dwarf
          </span>
        </div>

        <div className="mx-auto grid max-w-sm grid-cols-3 gap-2.5 text-center">
          <div className="flex items-center justify-center text-xs font-semibold text-[#4B627F]">
            Gametes
          </div>
          {alleles2.map((a, i) => (
            <div key={i} className="font-mono rounded-2xl bg-[#DCEEFF] py-2.5 text-lg font-bold text-[#005ECB]">
              {a}
            </div>
          ))}
          {alleles1.map((a1, r) => (
            <div key={`row-${r}`} className="contents">
              <div className="font-mono flex items-center justify-center rounded-2xl bg-[#DCEEFF] py-2.5 text-lg font-bold text-[#005ECB]">
                {a1}
              </div>
              {grid[r].map((geno, c) => {
                const isTall = geno !== 'tt';
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`flex flex-col items-center justify-center rounded-2xl border p-3 transition-all ${
                      isTall
                        ? 'border-[#0094FF]/40 bg-white'
                        : 'border-amber-300 bg-amber-50'
                    }`}
                  >
                    {/* Simple pea plant visual height bar */}
                    <div
                      className={`mb-1.5 w-3 rounded-t-full transition-all duration-300 ${
                        isTall ? 'h-10 bg-emerald-500' : 'h-4 bg-amber-500'
                      }`}
                    />
                    <span className="font-mono text-base font-bold text-[#0F1E33]">{geno}</span>
                    <span className="text-[11px] font-medium text-[#4B627F]">
                      {isTall ? 'Tall' : 'Dwarf'}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
        <div className="space-y-4">
          <h4 className="font-display text-base font-bold text-[#0F1E33]">Choose Parent Genotypes</h4>

          {([1, 2] as const).map((num) => {
            const current = num === 1 ? p1 : p2;
            return (
              <div key={num}>
                <p className="mb-2 text-xs font-semibold text-[#4B627F]">Parent {num}</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['TT', 'Tt', 'tt'] as Genotype[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => updateParent(num, g)}
                      className={`font-mono cursor-pointer rounded-full py-2 text-sm font-bold transition-colors ${
                        current === g
                          ? 'bg-[#0094FF] text-white shadow-[0_0_12px_rgba(0,148,255,0.35)]'
                          : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-2 border-t border-[#0084FF]/10 pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-[#4B627F]">Genotype Ratio (TT : Tt : tt)</span>
            <span className="font-mono font-bold text-[#0F1E33] tabular-nums">
              {counts.TT} : {counts.Tt} : {counts.tt}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#4B627F]">Tall Plants</span>
            <span className="font-mono font-bold text-emerald-700 tabular-nums">{tallCount * 25}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#4B627F]">Dwarf Plants</span>
            <span className="font-mono font-bold text-amber-700 tabular-nums">{dwarfCount * 25}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. Our Environment — 10% Energy Law Pyramid */
function EnergyPyramidSim({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [producerEnergy, setProducerEnergy] = useState(10000);
  const [pesticideOn, setPesticideOn] = useState(false);

  const levels = [
    { tier: 'T4', name: 'Tertiary Consumer (Eagle)', energy: producerEnergy * 0.001, width: '38%', ppm: '25.0 ppm', color: 'bg-[#005ECB] text-white' },
    { tier: 'T3', name: 'Secondary Consumer (Frog)', energy: producerEnergy * 0.01, width: '56%', ppm: '2.4 ppm', color: 'bg-[#007DE6] text-white' },
    { tier: 'T2', name: 'Primary Consumer (Grasshopper)', energy: producerEnergy * 0.1, width: '76%', ppm: '0.4 ppm', color: 'bg-[#38A7FF] text-white' },
    { tier: 'T1', name: 'Producers (Green Plants)', energy: producerEnergy, width: '96%', ppm: '0.02 ppm', color: 'bg-[#0EA5E9] text-white' },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-6 lg:col-span-7">
        {levels.map((lv) => (
          <div
            key={lv.tier}
            style={{ width: lv.width }}
            className={`flex items-center justify-between rounded-2xl px-4 py-3 shadow-sm transition-all duration-300 ${
              pesticideOn && lv.tier === 'T4' ? 'bg-rose-600 text-white' : lv.color
            }`}
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-bold sm:text-sm">
                {lv.tier} · {lv.name}
              </p>
              {pesticideOn && (
                <p className="font-mono text-[11px] opacity-90">Toxin: {lv.ppm}</p>
              )}
            </div>
            <span className="font-mono ml-2 shrink-0 text-sm font-bold tabular-nums">
              {lv.energy >= 100 ? lv.energy.toLocaleString() : lv.energy.toFixed(1)} kJ
            </span>
          </div>
        ))}
        <p className="mt-1 text-center text-xs text-[#4B627F]">
          Only 10% of energy moves upward · 90% is lost as heat and metabolism at each step.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
        <div className="space-y-4">
          <h4 className="font-display text-base font-bold text-[#0F1E33]">Adjust Ecosystem</h4>
          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="eco-energy" className="font-medium text-[#0F1E33]">Producer Energy (T1)</label>
              <span className="font-mono font-semibold text-[#0073E6] tabular-nums">
                {producerEnergy.toLocaleString()} kJ
              </span>
            </div>
            <input
              id="eco-energy"
              type="range"
              min={1000}
              max={100000}
              step={1000}
              value={producerEnergy}
              onChange={(e) => setProducerEnergy(Number(e.target.value))}
              className="sv-slider w-full"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              const next = !pesticideOn;
              setPesticideOn(next);
              if (next) {
                onLogObservation('Enabled non-biodegradable pesticide runoff: concentration magnified from 0.02 ppm (plants) to 25.0 ppm (eagle).');
              }
            }}
            className={`w-full cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
              pesticideOn
                ? 'bg-rose-600 text-white shadow-md'
                : 'sv-outline-glow-btn'
            }`}
          >
            {pesticideOn ? 'Hide Pesticide Magnification' : 'Simulate Pesticide Magnification'}
          </button>
        </div>

        <div className="rounded-2xl bg-[#F2F8FF] p-3.5 text-xs leading-relaxed text-[#4B627F]">
          <strong className="text-[#0F1E33]">Note:</strong> Top consumers receive only{' '}
          <span className="font-mono font-semibold text-[#0073E6] tabular-nums">
            {(producerEnergy * 0.001).toFixed(1)} kJ
          </span>{' '}
          but accumulate the highest concentration of persistent chemicals.
        </div>
      </div>
    </div>
  );
}
