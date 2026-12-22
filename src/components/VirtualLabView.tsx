import { useState } from 'react';
import { ArrowLeft, Atom, CheckCircle2, Dna, FlaskConical, RotateCcw } from 'lucide-react';
import type { SubjectId } from '../types/lab';
import { BiologySimulation } from './simulations/BiologySims';
import { CellExplorerSim } from './simulations/CellExplorerSim';
import { ChemistrySimulation } from './simulations/ChemistrySims';
import { PhysicsSimulation } from './simulations/PhysicsSims';

interface SandboxModule {
  id: string;
  label: string;
  steps: string[];
  result: string;
  explanation: string;
}

const LAB_CONFIG: Record<
  SubjectId,
  { title: string; subtitle: string; icon: typeof Dna; modules: SandboxModule[] }
> = {
  biology: {
    title: 'Biology Virtual Lab',
    subtitle: 'Explore plant & animal cells, human reflex pathways, and leaf photosynthesis freely.',
    icon: Dna,
    modules: [
      {
        id: 'cell',
        label: 'Cell Explorer',
        steps: [
          'Toggle between Plant Cell and Animal Cell views.',
          'Click on the nucleus, chloroplasts, mitochondria, or vacuole.',
          'Notice which rigid structures exist exclusively in plants.',
        ],
        result: 'Plant cells contain a rigid cell wall, chloroplasts, and a large central vacuole absent in animal cells.',
        explanation: 'Plant cells need rigid walls for upright support and chloroplasts to synthesize food from sunlight.',
      },
      {
        id: 'stomata',
        label: 'Life Processes (Stomata)',
        steps: [
          'Adjust Light Intensity, CO₂, and Water Supply sliders.',
          'Watch guard cells swell open or shrink closed.',
          'Run the Iodine Test to confirm starch accumulation.',
        ],
        result: 'Adequate water and sunlight open stomata, raising oxygen output and starch formation.',
        explanation: 'Osmosis pulls water into guard cells, curving their elastic outer walls outward.',
      },
      {
        id: 'reflex',
        label: 'Human Reflex Arc',
        steps: [
          'Click "Touch Hot Plate" or "Prick with Pin".',
          'Watch the impulse race through sensory, relay, and motor neurons.',
          'Inspect each numbered component along the spinal cord.',
        ],
        result: 'The reflex loop withdraws the hand within ~42 ms before conscious brain processing finishes.',
        explanation: 'Routing the signal through the spinal cord cuts travel distance and protects tissues from injury.',
      },
    ],
  },
  chemistry: {
    title: 'Chemistry Virtual Lab',
    subtitle: 'Drag and mix verified reagents, test pH indicators, and compare metal reactivity.',
    icon: FlaskConical,
    modules: [
      {
        id: 'mix',
        label: 'Reagent Mixing Bench',
        steps: [
          'Drag or click any two chemical bottles into the test tube.',
          'Watch colour shifts, settling precipitates, or gas effervescence.',
          'Verify the balanced chemical equation and thermometer readout.',
        ],
        result: 'Scientifically valid pairs react predictably while unreactive pairings show no change.',
        explanation: 'Reactions obey conservation of mass, ion exchange insolubility, and the metal reactivity series.',
      },
      {
        id: 'ph',
        label: 'pH & Neutralization',
        steps: [
          'Select household and lab solutions to test with 4 indicators.',
          'Switch to Neutralization mode and add NaOH drops to HCl.',
          'Reach exact pH 7.0 equivalence point.',
        ],
        result: 'Acids turn universal indicator red/orange; bases turn it blue/violet; exact neutralization hits pH 7.0.',
        explanation: 'H⁺ ions from acid neutralize OH⁻ ions from base to form neutral water and salt.',
      },
      {
        id: 'metals',
        label: 'Metal Reactivity Bench',
        steps: [
          'Pick dil. HCl or CuSO₄ solution.',
          'Drop Mg, Zn, Fe, and Cu strips to compare bubble speeds.',
          'Trigger the burning splint test to confirm hydrogen gas.',
        ],
        result: 'Reactivity decreases cleanly as Mg > Zn > Fe > Cu.',
        explanation: 'More reactive metals lose electrons faster to displace hydrogen or less reactive metal ions.',
      },
    ],
  },
  physics: {
    title: 'Physics Virtual Lab',
    subtitle: 'Build Ohm’s Law circuits, trace lens & mirror rays, and manipulate magnetic fields.',
    icon: Atom,
    modules: [
      {
        id: 'circuit',
        label: 'Circuit Builder',
        steps: [
          'Adjust battery voltage and resistor values R₁ and R₂.',
          'Toggle between Series and Parallel wiring.',
          'Open and close the switch while observing current, power, and bulb glow.',
        ],
        result: 'Parallel wiring lowers equivalent resistance, drawing higher total current and brightening the bulb.',
        explanation: 'Current obeys Ohm’s Law (I = V / R_eq), and dissipated power P = V × I controls filament glow.',
      },
      {
        id: 'optics',
        label: 'Mirrors & Lenses',
        steps: [
          'Select Convex Lens, Concave Lens, Concave Mirror, or Convex Mirror.',
          'Drag object distance |u| and focal length |f|.',
          'Check image distance v, magnification m, and real vs. virtual nature.',
        ],
        result: 'Ray geometry matches the exact mirror and lens formulas for every object position.',
        explanation: 'Converging optics form real inverted images outside F and virtual magnified images inside F.',
      },
      {
        id: 'magnetism',
        label: 'Magnetic Fields',
        steps: [
          'Switch between Bar Magnet, Straight Wire, and Solenoid.',
          'Increase current strength to observe denser field rings.',
          'Reverse current direction and watch the compass needle flip.',
        ],
        result: 'Reversing electric current immediately reverses magnetic polarity and compass deflection.',
        explanation: 'Electric currents induce magnetic fields governed by the Right-Hand Thumb Rule.',
      },
    ],
  },
};

interface VirtualLabViewProps {
  onBack: () => void;
  onLogSession: (subject: SubjectId, title: string) => void;
}

export function VirtualLabView({ onBack, onLogSession }: VirtualLabViewProps) {
  const [subject, setSubject] = useState<SubjectId>('chemistry');
  const [moduleId, setModuleId] = useState<string>('mix');
  const [resetSeed, setResetSeed] = useState(0);
  const [observations, setObservations] = useState<string[]>([]);

  const activeLab = LAB_CONFIG[subject];
  const activeModule = activeLab.modules.find((m) => m.id === moduleId) ?? activeLab.modules[0];

  const switchLab = (nextSubject: SubjectId) => {
    setSubject(nextSubject);
    const firstMod = LAB_CONFIG[nextSubject].modules[0];
    setModuleId(firstMod.id);
    setObservations([]);
    setResetSeed((s) => s + 1);
    onLogSession(nextSubject, `${LAB_CONFIG[nextSubject].title}: ${firstMod.label}`);
  };

  const logObs = (text: string) => {
    setObservations((prev) => (prev[0] === text ? prev : [text, ...prev].slice(0, 6)));
  };

  const renderCanvas = () => {
    const k = `${subject}-${activeModule.id}-${resetSeed}`;
    if (subject === 'biology') {
      if (activeModule.id === 'cell') return <CellExplorerSim key={k} onLogObservation={logObs} />;
      if (activeModule.id === 'stomata') return <BiologySimulation key={k} simId="stomata-photosynthesis" onLogObservation={logObs} />;
      return <BiologySimulation key={k} simId="reflex-arc" onLogObservation={logObs} />;
    }
    if (subject === 'chemistry') {
      if (activeModule.id === 'mix') return <ChemistrySimulation key={k} simId="chemical-reactions" onLogObservation={logObs} />;
      if (activeModule.id === 'ph') return <ChemistrySimulation key={k} simId="acids-bases-ph" onLogObservation={logObs} />;
      return <ChemistrySimulation key={k} simId="metals-reactivity" onLogObservation={logObs} />;
    }
    if (activeModule.id === 'circuit') return <PhysicsSimulation key={k} simId="electricity-circuit" onLogObservation={logObs} />;
    if (activeModule.id === 'optics') return <PhysicsSimulation key={k} simId="optics-rays" onLogObservation={logObs} />;
    return <PhysicsSimulation key={k} simId="magnetic-effects" onLogObservation={logObs} />;
  };

  return (
    <div className="animate-sv-fade-in mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0073E6] hover:text-[#004A99]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to More
        </button>

        <button
          type="button"
          onClick={() => {
            setResetSeed((s) => s + 1);
            setObservations([]);
          }}
          className="sv-outline-glow-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Experiment
        </button>
      </div>

      <section className="mt-4">
        <p className="text-xs font-semibold text-[#0073E6]">Open Discovery Sandbox</p>
        <h1 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0F1E33]">
          Virtual Lab — Explore Science
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#4B627F]">
          Experiment freely without following chapters. Switch between Biology, Chemistry, and Physics benches below and observe live scientific results.
        </p>

        {/* 3 Lab Environment Tabs */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(['biology', 'chemistry', 'physics'] as SubjectId[]).map((id) => {
            const cfg = LAB_CONFIG[id];
            const Icon = cfg.icon;
            const active = subject === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => switchLab(id)}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#0094FF] bg-[#0094FF] text-white shadow-[0_10px_28px_-8px_rgba(0,148,255,0.45)]'
                    : 'border-[#0084FF]/18 bg-white text-[#0F1E33] hover:border-[#0094FF]/60 hover:bg-[#F5FAFF]'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="font-display text-sm font-bold">{cfg.title}</span>
              </button>
            );
          })}
        </div>

        {/* Module sub-selector */}
        <div className="mt-4 flex flex-wrap gap-2">
          {activeLab.modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                setModuleId(mod.id);
                setObservations([]);
                setResetSeed((s) => s + 1);
                onLogSession(subject, `${activeLab.title}: ${mod.label}`);
              }}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeModule.id === mod.id
                  ? 'bg-[#0F1E33] text-white'
                  : 'bg-[#EEF6FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
              }`}
            >
              {mod.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main interactive stage */}
      <section className="sv-glass-panel mt-5 rounded-[28px] p-5 sm:p-6">
        {renderCanvas()}
      </section>

      {/* Structured guidance panels: Steps, Observation, Result, Explanation */}
      <section className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="sv-glass-panel rounded-[24px] p-5">
          <h2 className="font-display text-base font-bold text-[#0F1E33]">
            Step-by-Step Guide
          </h2>
          <ol className="mt-3 space-y-2 text-sm text-[#4B627F]">
            {activeModule.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="font-mono mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] text-[11px] font-bold text-[#0066E6]">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="sv-glass-panel rounded-[24px] p-5">
          <h2 className="font-display text-base font-bold text-[#0F1E33]">
            Live Observation Panel
          </h2>
          {observations.length === 0 ? (
            <p className="mt-3 rounded-2xl bg-[#F2F8FF] p-4 text-xs leading-relaxed text-[#4B627F]">
              Interact with the virtual apparatus above—every chemical mix, switch toggle, slider shift, or organelle click logs here automatically.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {observations.map((obs, idx) => (
                <li key={`${obs}-${idx}`} className="flex items-start gap-2 rounded-xl bg-[#EEF6FF] px-3.5 py-2 text-xs text-[#0F1E33]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                  <span>{obs}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="sv-glass-panel rounded-[24px] p-5">
          <h2 className="font-display text-base font-bold text-[#0F1E33]">Result</h2>
          <p className="mt-2 rounded-2xl bg-emerald-50/80 p-3.5 text-sm font-medium leading-relaxed text-[#065F46]">
            {activeModule.result}
          </p>
        </div>

        <div className="sv-glass-panel rounded-[24px] p-5">
          <h2 className="font-display text-base font-bold text-[#0F1E33]">Scientific Explanation</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
            {activeModule.explanation}
          </p>
        </div>
      </section>
    </div>
  );
}
