import { useState } from 'react';
import { Power, RefreshCw } from 'lucide-react';
import type { SimulationId } from '../../types/lab';

interface SimProps {
  simId: SimulationId;
  onLogObservation: (text: string) => void;
}

export function PhysicsSimulation({ simId, onLogObservation }: SimProps) {
  switch (simId) {
    case 'optics-rays':
      return <OpticsRayLab onLogObservation={onLogObservation} />;
    case 'human-eye-prism':
      return <HumanEyePrismLab onLogObservation={onLogObservation} />;
    case 'electricity-circuit':
      return <ElectricityCircuitLab onLogObservation={onLogObservation} />;
    case 'magnetic-effects':
      return <MagneticEffectsLab onLogObservation={onLogObservation} />;
    default:
      return null;
  }
}

/* 1. Light: Reflection and Refraction — Lens & Mirror Ray Diagrams */
type OpticMode = 'convex-lens' | 'concave-lens' | 'concave-mirror' | 'convex-mirror';

function OpticsRayLab({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [mode, setMode] = useState<OpticMode>('convex-lens');
  const [uMag, setUMag] = useState(28); // positive distance magnitude in cm
  const [fMag, setFMag] = useState(12); // positive focal length magnitude in cm

  const isLens = mode === 'convex-lens' || mode === 'concave-lens';
  const u = -uMag; // Cartesian convention: object on left
  const f =
    mode === 'convex-lens'
      ? fMag
      : mode === 'concave-lens'
        ? -fMag
        : mode === 'concave-mirror'
          ? -fMag
          : fMag;

  // Lens formula: 1/v = 1/f + 1/u  |  Mirror formula: 1/v = 1/f - 1/u
  const invV = isLens ? 1 / f + 1 / u : 1 / f - 1 / u;
  const isInfinity = Math.abs(invV) < 0.002;
  const v = isInfinity ? 999 : 1 / invV;
  const m = isInfinity ? 0 : isLens ? v / u : -v / u;

  const scale = 4.2;
  const cx = 230;
  const cy = 120;
  const objX = cx + u * scale;
  const objH = 44;
  const imgX = cx + Math.max(-195, Math.min(195, v * scale));
  const imgH = Math.max(-72, Math.min(72, m * objH));
  const isVirtual = isLens ? v < 0 : v > 0;
  const natureText = isInfinity
    ? 'Image forms at infinity (highly enlarged)'
    : `${isVirtual ? 'Virtual & Erect' : 'Real & Inverted'} · ${
        Math.abs(m) > 1.08 ? 'Magnified' : Math.abs(m) < 0.92 ? 'Diminished' : 'Same Size'
      }`;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#4B627F]">
          <span className="capitalize">{mode.replace('-', ' ')} Optical Bench</span>
          <span className="font-mono font-semibold text-[#0066E6]">{natureText}</span>
        </div>

        <svg viewBox="0 0 460 240" className="mt-2 h-auto w-full rounded-2xl bg-white/85" role="img" aria-label="Interactive optics ray diagram">
          {/* Principal Axis */}
          <line x1="16" y1={cy} x2="444" y2={cy} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Focal markers */}
          {[-2 * fMag, -fMag, fMag, 2 * fMag].map((dist) => {
            const x = cx + dist * scale;
            if (x < 20 || x > 440) return null;
            return (
              <g key={dist}>
                <circle cx={x} cy={cy} r="3" fill="#0094FF" />
                <text x={x} y={cy + 16} textAnchor="middle" className="fill-[#4B627F] text-[9.5px] font-semibold">
                  {Math.abs(dist) === fMag ? 'F' : '2F'}
                </text>
              </g>
            );
          })}

          {/* Lens or Mirror graphic */}
          {mode === 'convex-lens' && (
            <path d={`M ${cx} 42 Q ${cx + 18} ${cy} ${cx} 198 Q ${cx - 18} ${cy} ${cx} 42 Z`} fill="#DBEAFE" stroke="#0094FF" strokeWidth="2.5" opacity="0.82" />
          )}
          {mode === 'concave-lens' && (
            <path d={`M ${cx - 12} 42 Q ${cx + 4} ${cy} ${cx - 12} 198 L ${cx + 12} 198 Q ${cx - 4} ${cy} ${cx + 12} 42 Z`} fill="#DBEAFE" stroke="#0094FF" strokeWidth="2.5" opacity="0.82" />
          )}
          {mode === 'concave-mirror' && (
            <path d={`M ${cx - 8} 44 Q ${cx + 16} ${cy} ${cx - 8} 196`} fill="none" stroke="#0066E6" strokeWidth="5" strokeLinecap="round" />
          )}
          {mode === 'convex-mirror' && (
            <path d={`M ${cx + 8} 44 Q ${cx - 16} ${cy} ${cx + 8} 196`} fill="none" stroke="#0066E6" strokeWidth="5" strokeLinecap="round" />
          )}

          {/* Object arrow */}
          <line x1={objX} y1={cy} x2={objX} y2={cy - objH} stroke="#0F1E33" strokeWidth="3.5" />
          <polygon points={`${objX},${cy - objH - 6} ${objX - 5},${cy - objH + 4} ${objX + 5},${cy - objH + 4}`} fill="#0F1E33" />
          <text x={objX} y={cy - objH - 12} textAnchor="middle" className="fill-[#0F1E33] text-[10px] font-bold">Object</text>

          {/* Principal rays */}
          {!isInfinity && (
            <g>
              {/* Ray 1: Parallel to axis to optical plane */}
              <line x1={objX} y1={cy - objH} x2={cx} y2={cy - objH} stroke="#0094FF" strokeWidth="2" />
              {isLens ? (
                <>
                  <line
                    x1={cx}
                    y1={cy - objH}
                    x2={imgX}
                    y2={cy - imgH}
                    stroke={isVirtual ? '#0EA5E9' : '#0094FF'}
                    strokeWidth="2"
                    strokeDasharray={isVirtual ? '5 4' : undefined}
                  />
                  {/* Ray 2: Undeviated through optical center O */}
                  <line
                    x1={objX}
                    y1={cy - objH}
                    x2={imgX}
                    y2={cy - imgH}
                    stroke="#F59E0B"
                    strokeWidth="1.8"
                    strokeDasharray={isVirtual ? '5 4' : undefined}
                  />
                </>
              ) : (
                <>
                  {/* Mirror reflection from surface */}
                  <line
                    x1={cx}
                    y1={cy - objH}
                    x2={imgX}
                    y2={cy - imgH}
                    stroke={isVirtual ? '#0EA5E9' : '#0094FF'}
                    strokeWidth="2"
                    strokeDasharray={isVirtual ? '5 4' : undefined}
                  />
                  {/* Ray 2: Incident to pole, reflected at equal angle */}
                  <line x1={objX} y1={cy - objH} x2={cx} y2={cy} stroke="#F59E0B" strokeWidth="1.8" />
                  <line
                    x1={cx}
                    y1={cy}
                    x2={imgX}
                    y2={cy - imgH}
                    stroke="#F59E0B"
                    strokeWidth="1.8"
                    strokeDasharray={isVirtual ? '5 4' : undefined}
                  />
                </>
              )}
              {/* Image arrow */}
              <line x1={imgX} y1={cy} x2={imgX} y2={cy - imgH} stroke="#059669" strokeWidth="3.5" strokeDasharray={isVirtual ? '4 3' : undefined} />
              <circle cx={imgX} cy={cy - imgH} r="3.5" fill="#059669" />
              <text x={imgX} y={imgH >= 0 ? cy - imgH - 10 : cy - imgH + 14} textAnchor="middle" className="fill-[#059669] text-[10px] font-bold">
                Image
              </text>
            </g>
          )}
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl bg-white/90 px-3 py-2">
            <p className="text-[11px] text-[#4B627F]">Object (u)</p>
            <p className="font-mono text-sm font-bold text-[#0F1E33] tabular-nums">{u} cm</p>
          </div>
          <div className="rounded-2xl bg-white/90 px-3 py-2">
            <p className="text-[11px] text-[#4B627F]">Image (v)</p>
            <p className="font-mono text-sm font-bold text-[#0066E6] tabular-nums">
              {isInfinity ? '∞' : `${v.toFixed(1)} cm`}
            </p>
          </div>
          <div className="rounded-2xl bg-white/90 px-3 py-2">
            <p className="text-[11px] text-[#4B627F]">Magnification (m)</p>
            <p className="font-mono text-sm font-bold text-[#059669] tabular-nums">
              {isInfinity ? '∞' : `${m.toFixed(2)}×`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-4">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'convex-lens', label: 'Convex Lens' },
              { id: 'concave-lens', label: 'Concave Lens' },
              { id: 'concave-mirror', label: 'Concave Mirror' },
              { id: 'convex-mirror', label: 'Convex Mirror' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMode(item.id as OpticMode);
                  onLogObservation(`Switched to ${item.label} (u = ${u} cm, f = ${fMag} cm).`);
                }}
                className={`cursor-pointer rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors ${
                  mode === item.id ? 'bg-[#0094FF] text-white' : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
            <div className="mb-1.5 flex justify-between text-xs font-semibold">
              <label htmlFor="opt-u">Object Distance |u|</label>
              <span className="font-mono text-[#0073E6] tabular-nums">{uMag} cm</span>
            </div>
            <input id="opt-u" type="range" min={6} max={42} value={uMag} onChange={(e) => setUMag(Number(e.target.value))} className="sv-slider w-full" />
          </div>

          <div>
            <div className="mb-1.5 flex justify-between text-xs font-semibold">
              <label htmlFor="opt-f">Focal Length |f|</label>
              <span className="font-mono text-[#0073E6] tabular-nums">{fMag} cm</span>
            </div>
            <input id="opt-f" type="range" min={8} max={20} value={fMag} onChange={(e) => setFMag(Number(e.target.value))} className="sv-slider w-full" />
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onLogObservation(
              `${mode}: u = ${u} cm, f = ${f} cm → v = ${isInfinity ? '∞' : `${v.toFixed(1)} cm`}, m = ${isInfinity ? '∞' : m.toFixed(2)} (${natureText}).`
            )
          }
          className="sv-neon-btn w-full cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
        >
          Log Reading to Observations
        </button>
      </div>
    </div>
  );
}

/* 2. Human Eye & Colourful World — Defect Correction & Prism Dispersion */
function HumanEyePrismLab({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [tab, setTab] = useState<'eye' | 'prism'>('eye');
  const [defect, setDefect] = useState<'normal' | 'myopia' | 'hypermetropia'>('myopia');
  const [power, setPower] = useState(0);
  const [incidence, setIncidence] = useState(42);

  const idealPower = defect === 'myopia' ? -2.0 : defect === 'hypermetropia' ? 2.0 : 0;
  const focusOffset =
    defect === 'normal'
      ? power * 12
      : defect === 'myopia'
        ? -28 + (power / -2.0) * 28
        : 28 + (power / 2.0) * -28;
  const isSharp = Math.abs(focusOffset) <= 4;
  const focalX = Math.min(350, Math.max(200, 315 + focusOffset));

  const prismColors = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#0EA5E9', '#4F46E5', '#8B5CF6'];

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('eye')}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${tab === 'eye' ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33]'}`}
        >
          Human Eye Correction
        </button>
        <button
          type="button"
          onClick={() => setTab('prism')}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${tab === 'prism' ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33]'}`}
        >
          Glass Prism Dispersion
        </button>
      </div>

      {tab === 'eye' ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
            <svg viewBox="0 0 390 210" className="h-auto w-full rounded-2xl bg-white/85">
              {/* Eyeball */}
              <circle cx="245" cy="105" r="70" fill="#F8FAFC" stroke="#0094FF" strokeWidth="3" />
              {/* Retina arc marker */}
              <path d="M 304 65 A 70 70 0 0 1 304 145" fill="none" stroke="#EF4444" strokeWidth="4" />
              <text x="328" y="108" className="fill-[#DC2626] text-[10px] font-bold">Retina</text>

              {/* Eye Crystalline Lens */}
              <ellipse cx="195" cy="105" rx="9" ry="28" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />

              {/* Corrective spectacle lens if power != 0 */}
              {power !== 0 && (
                <rect x="132" y="65" width="8" height="80" rx="4" fill="#0094FF" opacity="0.55" />
              )}

              {/* Light rays converging */}
              <line x1="25" y1="82" x2="195" y2="82" stroke="#F59E0B" strokeWidth="2" />
              <line x1="25" y1="128" x2="195" y2="128" stroke="#F59E0B" strokeWidth="2" />
              <line x1="195" y1="82" x2={focalX} y2="105" stroke={isSharp ? '#059669' : '#F59E0B'} strokeWidth="2.2" />
              <line x1="195" y1="128" x2={focalX} y2="105" stroke={isSharp ? '#059669' : '#F59E0B'} strokeWidth="2.2" />
              <circle cx={focalX} cy="105" r="4.5" fill={isSharp ? '#059669' : '#DC2626'} />
            </svg>
            <p className={`mt-2 text-center text-xs font-semibold ${isSharp ? 'text-[#059669]' : 'text-[#DC2626]'}`}>
              {isSharp
                ? 'Sharp Focus on Retina! Vision corrected.'
                : focusOffset < 0
                  ? 'Rays meet in front of the retina (Myopia blur).'
                  : 'Rays meet behind the retina (Hypermetropia blur).'}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-1.5">
                {(['normal', 'myopia', 'hypermetropia'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDefect(d);
                      setPower(0);
                    }}
                    className={`cursor-pointer rounded-xl py-2 text-[11px] font-semibold capitalize ${
                      defect === d ? 'bg-[#0094FF] text-white' : 'bg-[#F2F8FF] text-[#0F1E33]'
                    }`}
                  >
                    {d === 'hypermetropia' ? 'Hypermet.' : d}
                  </button>
                ))}
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-xs font-semibold">
                  <label htmlFor="eye-power">Corrective Lens Power</label>
                  <span className="font-mono text-[#0073E6] tabular-nums">
                    {power > 0 ? `+${power.toFixed(1)}` : power.toFixed(1)} D
                  </span>
                </div>
                <input
                  id="eye-power"
                  type="range"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={power}
                  onChange={(e) => {
                    const p = Number(e.target.value);
                    setPower(p);
                    if (p === idealPower && defect !== 'normal') {
                      onLogObservation(`Corrected ${defect} using a ${p > 0 ? '+' : ''}${p.toFixed(1)} D ${p < 0 ? 'concave' : 'convex'} lens.`);
                    }
                  }}
                  className="sv-slider w-full"
                />
                <div className="mt-1 flex justify-between text-[10px] text-[#4B627F]">
                  <span>−4D Concave</span>
                  <span>0D</span>
                  <span>+4D Convex</span>
                </div>
              </div>
            </div>
            <p className="rounded-2xl bg-[#F2F8FF] p-3 text-xs text-[#4B627F]">
              Ideal lens for <strong className="capitalize text-[#0F1E33]">{defect}</strong>:{' '}
              <span className="font-mono font-semibold text-[#0066E6]">
                {idealPower === 0 ? '0.0 D (None)' : `${idealPower > 0 ? '+' : ''}${idealPower.toFixed(1)} D`}
              </span>
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
            <svg viewBox="0 0 400 210" className="h-auto w-full rounded-2xl bg-[#0F1E33]/92">
              {/* Incoming white beam */}
              <line x1="25" y1={140 - (incidence - 30) * 0.8} x2="155" y2="108" stroke="#FFFFFF" strokeWidth="4" />
              {/* Triangular glass prism */}
              <polygon points="195,38 118,175 272,175" fill="rgba(186,230,253,0.22)" stroke="#38BDF8" strokeWidth="2.5" />
              {/* Dispersed spectrum */}
              {prismColors.map((color, i) => (
                <g key={color}>
                  <line x1="155" y1="108" x2="235" y2={106 + i * 3.8} stroke={color} strokeWidth="2" opacity="0.88" />
                  <line
                    x1="235"
                    y1={106 + i * 3.8}
                    x2="385"
                    y2={84 + i * 15 + (incidence - 42) * 0.4}
                    stroke={color}
                    strokeWidth="4.5"
                    opacity="0.92"
                  />
                </g>
              ))}
              <text x="355" y="72" className="fill-white text-[10px] font-semibold">Red (least bent)</text>
              <text x="330" y="198" className="fill-violet-300 text-[10px] font-semibold">Violet (most bent)</text>
            </svg>
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-semibold">
                <label htmlFor="prism-angle">Angle of Incidence</label>
                <span className="font-mono text-[#0073E6] tabular-nums">{incidence}°</span>
              </div>
              <input
                id="prism-angle"
                type="range"
                min={28}
                max={60}
                value={incidence}
                onChange={(e) => setIncidence(Number(e.target.value))}
                className="sv-slider w-full"
              />
              <p className="mt-3 text-xs leading-relaxed text-[#4B627F]">
                Glass slows violet light slightly more than red light, separating the white beam into the seven VIBGYOR spectral colours.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onLogObservation(`Dispersed white light through glass prism at ${incidence}° incidence: Violet deviated most, Red least.`)}
              className="sv-neon-btn w-full cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
            >
              Log Dispersion Observation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 3. Electricity — Interactive Circuit Builder & Ohm's Law */
function ElectricityCircuitLab({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [voltage, setVoltage] = useState(12);
  const [r1, setR1] = useState(10);
  const [r2, setR2] = useState(10);
  const [mode, setMode] = useState<'series' | 'parallel'>('series');
  const [switchClosed, setSwitchClosed] = useState(true);

  const req = mode === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const current = switchClosed ? voltage / req : 0;
  const power = switchClosed ? voltage * current : 0;
  const bulbGlow = Math.min(1, power / 25);

  const toggleSwitch = () => {
    const next = !switchClosed;
    setSwitchClosed(next);
    onLogObservation(
      next
        ? `Closed ${mode} circuit (${voltage} V, R_eq = ${req.toFixed(1)} Ω): I = ${(voltage / req).toFixed(2)} A.`
        : 'Opened circuit switch: current dropped to 0.00 A.'
    );
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
        <div className="flex items-center justify-between text-xs font-medium text-[#4B627F]">
          <span>{mode === 'series' ? 'Series Circuit' : 'Parallel Circuit'}</span>
          <span className="font-mono font-semibold text-[#0066E6] tabular-nums">
            {switchClosed ? `Current Flowing (${current.toFixed(2)} A)` : 'Switch Open (0.00 A)'}
          </span>
        </div>

        <svg viewBox="0 0 420 215" className="mt-2 h-auto w-full rounded-2xl bg-white/85" role="img" aria-label="Interactive electrical circuit">
          {/* Circuit wire loop */}
          <rect
            x="55"
            y="42"
            width="310"
            height="132"
            rx="16"
            fill="none"
            stroke={switchClosed ? '#0094FF' : '#94A3B8'}
            strokeWidth="3.5"
            strokeDasharray={switchClosed ? '8 8' : undefined}
            className={switchClosed ? 'animate-sv-dash' : ''}
          />

          {/* Battery */}
          <g transform="translate(55, 108)">
            <rect x="-18" y="-22" width="36" height="44" rx="8" fill="#FFFFFF" stroke="#0066E6" strokeWidth="2" />
            <line x1="-10" y1="-6" x2="10" y2="-6" stroke="#0F1E33" strokeWidth="3.5" />
            <line x1="-5" y1="6" x2="5" y2="6" stroke="#0F1E33" strokeWidth="2.5" />
            <text x="0" y="36" textAnchor="middle" className="fill-[#0066E6] text-[10px] font-bold">{voltage} V</text>
          </g>

          {/* Bulb */}
          <g transform="translate(210, 42)">
            <circle cx="0" cy="0" r={18 + bulbGlow * 14} fill="#FDE047" opacity={bulbGlow * 0.45} className="transition-all duration-300" />
            <circle cx="0" cy="0" r="16" fill={bulbGlow > 0.05 ? '#FEF08A' : '#FFFFFF'} stroke="#0F1E33" strokeWidth="2" />
            <path d="M -6 3 Q 0 -8 6 3" fill="none" stroke={bulbGlow > 0.05 ? '#D97706' : '#94A3B8'} strokeWidth="2" />
          </g>

          {/* Resistors */}
          {mode === 'series' ? (
            <g>
              <rect x="130" y="162" width="66" height="24" rx="6" fill="#E0F2FE" stroke="#0094FF" strokeWidth="2" />
              <text x="163" y="178" textAnchor="middle" className="fill-[#0F1E33] text-[10px] font-bold">R₁ {r1}Ω</text>
              <rect x="224" y="162" width="66" height="24" rx="6" fill="#E0F2FE" stroke="#0094FF" strokeWidth="2" />
              <text x="257" y="178" textAnchor="middle" className="fill-[#0F1E33] text-[10px] font-bold">R₂ {r2}Ω</text>
            </g>
          ) : (
            <g>
              <path d="M 140 174 L 140 142 L 280 142 L 280 174" fill="none" stroke={switchClosed ? '#0094FF' : '#94A3B8'} strokeWidth="2.5" />
              <rect x="177" y="130" width="66" height="22" rx="6" fill="#E0F2FE" stroke="#0094FF" strokeWidth="2" />
              <text x="210" y="145" textAnchor="middle" className="fill-[#0F1E33] text-[10px] font-bold">R₁ {r1}Ω</text>
              <rect x="177" y="163" width="66" height="22" rx="6" fill="#E0F2FE" stroke="#0094FF" strokeWidth="2" />
              <text x="210" y="178" textAnchor="middle" className="fill-[#0F1E33] text-[10px] font-bold">R₂ {r2}Ω</text>
            </g>
          )}

          {/* Switch badge */}
          <g transform="translate(365, 108)" className="cursor-pointer" onClick={toggleSwitch}>
            <circle cx="0" cy="0" r="18" fill={switchClosed ? '#10B981' : '#F43F5E'} />
            <text x="0" y="4" textAnchor="middle" className="fill-white text-[9.5px] font-bold">
              {switchClosed ? 'ON' : 'OFF'}
            </text>
          </g>
        </svg>

        {/* Live Meters */}
        <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl bg-white/90 px-3 py-2">
            <p className="text-[11px] text-[#4B627F]">Ammeter (I)</p>
            <p className="font-mono text-base font-bold text-[#0066E6] tabular-nums">{current.toFixed(2)} A</p>
          </div>
          <div className="rounded-2xl bg-white/90 px-3 py-2">
            <p className="text-[11px] text-[#4B627F]">Total R (R_eq)</p>
            <p className="font-mono text-base font-bold text-[#0F1E33] tabular-nums">{req.toFixed(1)} Ω</p>
          </div>
          <div className="rounded-2xl bg-white/90 px-3 py-2">
            <p className="text-[11px] text-[#4B627F]">Power (P)</p>
            <p className="font-mono text-base font-bold text-amber-600 tabular-nums">{power.toFixed(1)} W</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['series', 'parallel'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  const nextReq = m === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
                  onLogObservation(`Switched circuit to ${m}: R_eq = ${nextReq.toFixed(1)} Ω.`);
                }}
                className={`flex-1 cursor-pointer rounded-full py-2 text-xs font-semibold capitalize ${
                  mode === m ? 'bg-[#0094FF] text-white' : 'bg-[#EEF6FF] text-[#0F1E33]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <label htmlFor="phy-v">Battery Voltage (V)</label>
              <span className="font-mono text-[#0073E6] tabular-nums">{voltage} V</span>
            </div>
            <input id="phy-v" type="range" min={1.5} max={24} step={0.5} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="sv-slider w-full" />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <label htmlFor="phy-r1">Resistor R₁</label>
              <span className="font-mono text-[#0073E6] tabular-nums">{r1} Ω</span>
            </div>
            <input id="phy-r1" type="range" min={2} max={30} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="sv-slider w-full" />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <label htmlFor="phy-r2">Resistor R₂</label>
              <span className="font-mono text-[#0073E6] tabular-nums">{r2} Ω</span>
            </div>
            <input id="phy-r2" type="range" min={2} max={30} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="sv-slider w-full" />
          </div>
        </div>

        <button
          type="button"
          onClick={toggleSwitch}
          className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white transition-all ${
            switchClosed ? 'bg-rose-600 hover:bg-rose-700' : 'sv-neon-btn'
          }`}
        >
          <Power className="h-4 w-4" />
          {switchClosed ? 'Open Switch' : 'Close Switch'}
        </button>
      </div>
    </div>
  );
}

/* 4. Magnetic Effects of Electric Current — Field Visualizer */
function MagneticEffectsLab({ onLogObservation }: { onLogObservation: (t: string) => void }) {
  const [source, setSource] = useState<'magnet' | 'wire' | 'solenoid'>('solenoid');
  const [reversed, setReversed] = useState(false);
  const [strength, setStrength] = useState(65);

  const ringCount = Math.max(2, Math.round((strength / 100) * 4));
  const needleAngle = reversed ? 180 : 0;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
        <div className="flex items-center justify-between text-xs font-medium text-[#4B627F]">
          <span className="capitalize">{source === 'wire' ? 'Straight Current Wire' : source} Field</span>
          <span className="font-mono font-semibold text-[#0066E6]">
            Polarity: {reversed ? 'S ← N' : 'N → S'}
          </span>
        </div>

        <svg viewBox="0 0 420 220" className="mt-2 h-auto w-full rounded-2xl bg-white/85" role="img" aria-label="Animated magnetic field lines">
          {source === 'wire' ? (
            <g>
              {Array.from({ length: ringCount }).map((_, i) => (
                <circle
                  key={i}
                  cx="210"
                  cy="110"
                  r={36 + i * 24}
                  fill="none"
                  stroke="#0094FF"
                  strokeWidth="2"
                  strokeDasharray="8 6"
                  className={reversed ? 'animate-sv-dash-rev' : 'animate-sv-dash'}
                />
              ))}
              <circle cx="210" cy="110" r="16" fill="#0F1E33" />
              <text x="210" y="115" textAnchor="middle" className="fill-white text-sm font-bold">
                {reversed ? '×' : '•'}
              </text>
              <text x="210" y="206" textAnchor="middle" className="fill-[#4B627F] text-[10.5px] font-semibold">
                {reversed ? 'Current Into Page (Clockwise Field)' : 'Current Out of Page (Anti-clockwise Field)'}
              </text>
            </g>
          ) : (
            <g>
              {/* External magnetic field loops */}
              {Array.from({ length: ringCount }).map((_, i) => {
                const ry = 36 + i * 20;
                return (
                  <g key={i}>
                    <ellipse
                      cx="210"
                      cy="110"
                      rx={106 + i * 22}
                      ry={ry}
                      fill="none"
                      stroke="#0094FF"
                      strokeWidth="2"
                      strokeDasharray="8 6"
                      opacity="0.82"
                      className={reversed ? 'animate-sv-dash-rev' : 'animate-sv-dash'}
                    />
                  </g>
                );
              })}

              {/* Bar magnet or Solenoid body */}
              {source === 'magnet' ? (
                <g>
                  <rect x="142" y="88" width="68" height="44" rx="8" fill={reversed ? '#2563EB' : '#EF4444'} />
                  <rect x="210" y="88" width="68" height="44" rx="8" fill={reversed ? '#EF4444' : '#2563EB'} />
                  <text x="176" y="115" textAnchor="middle" className="fill-white text-sm font-bold">{reversed ? 'S' : 'N'}</text>
                  <text x="244" y="115" textAnchor="middle" className="fill-white text-sm font-bold">{reversed ? 'N' : 'S'}</text>
                </g>
              ) : (
                <g>
                  <rect x="136" y="88" width="148" height="44" rx="10" fill="#E0F2FE" stroke="#0066E6" strokeWidth="2" />
                  {[152, 174, 196, 218, 240, 262].map((cx) => (
                    <line key={cx} x1={cx} y1="86" x2={cx + 6} y2="134" stroke="#C2410C" strokeWidth="5" strokeLinecap="round" />
                  ))}
                  <text x="122" y="115" textAnchor="end" className="fill-[#0F1E33] text-xs font-bold">{reversed ? 'S' : 'N'}</text>
                  <text x="298" y="115" textAnchor="start" className="fill-[#0F1E33] text-xs font-bold">{reversed ? 'N' : 'S'}</text>
                </g>
              )}

              {/* Compass indicator */}
              <g transform={`translate(210, 32) rotate(${needleAngle})`}>
                <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#0F1E33" strokeWidth="1.5" />
                <polygon points="0,-10 4,0 -4,0" fill="#EF4444" />
                <polygon points="0,10 4,0 -4,0" fill="#2563EB" />
              </g>
            </g>
          )}
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-1.5">
            {([
              { id: 'magnet', label: 'Bar Magnet' },
              { id: 'wire', label: 'Wire' },
              { id: 'solenoid', label: 'Solenoid' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSource(item.id);
                  onLogObservation(`Inspected magnetic field lines around a ${item.label}.`);
                }}
                className={`cursor-pointer rounded-xl py-2 text-xs font-semibold ${
                  source === item.id ? 'bg-[#0094FF] text-white' : 'bg-[#F2F8FF] text-[#0F1E33]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
            <div className="mb-1.5 flex justify-between text-xs font-semibold">
              <label htmlFor="mag-strength">Current / Field Strength</label>
              <span className="font-mono text-[#0073E6] tabular-nums">{strength}%</span>
            </div>
            <input id="mag-strength" type="range" min={25} max={100} value={strength} onChange={(e) => setStrength(Number(e.target.value))} className="sv-slider w-full" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = !reversed;
            setReversed(next);
            onLogObservation(`Reversed ${source} polarity: field direction and compass needle inverted.`);
          }}
          className="sv-neon-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"
        >
          <RefreshCw className="h-4 w-4" />
          Reverse {source === 'magnet' ? 'Magnet Poles' : 'Current Direction'}
        </button>
      </div>
    </div>
  );
}
