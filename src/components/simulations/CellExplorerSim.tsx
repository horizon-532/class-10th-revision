import { useState } from 'react';

interface OrganelleInfo {
  id: string;
  name: string;
  foundIn: 'Both' | 'Plant only';
  functionText: string;
  analogy: string;
}

const ORGANELLES: OrganelleInfo[] = [
  {
    id: 'nucleus',
    name: 'Nucleus',
    foundIn: 'Both',
    functionText: 'Stores DNA chromosomes and directs cell growth, metabolism, and reproduction.',
    analogy: 'Control center of the cell',
  },
  {
    id: 'mitochondria',
    name: 'Mitochondria',
    foundIn: 'Both',
    functionText: 'Performs cellular respiration to convert glucose into usable ATP energy.',
    analogy: 'Powerhouse of the cell',
  },
  {
    id: 'cellwall',
    name: 'Cell Wall',
    foundIn: 'Plant only',
    functionText: 'Rigid cellulose outer boundary that gives plants structural strength and prevents bursting.',
    analogy: 'Protective outer armor',
  },
  {
    id: 'chloroplast',
    name: 'Chloroplasts',
    foundIn: 'Plant only',
    functionText: 'Contain green chlorophyll pigment to trap sunlight and synthesize glucose.',
    analogy: 'Solar food factories',
  },
  {
    id: 'vacuole',
    name: 'Central Vacuole',
    foundIn: 'Both',
    functionText: 'Stores water, salts, and nutrients; keeps plant cells turgid and firm.',
    analogy: 'Water storage reservoir',
  },
  {
    id: 'membrane',
    name: 'Plasma Membrane',
    foundIn: 'Both',
    functionText: 'Selectively permeable phospholipid layer regulating what enters and leaves.',
    analogy: 'Smart security gate',
  },
];

interface CellExplorerSimProps {
  onLogObservation: (text: string) => void;
}

export function CellExplorerSim({ onLogObservation }: CellExplorerSimProps) {
  const [cellType, setCellType] = useState<'plant' | 'animal'>('plant');
  const [selected, setSelected] = useState<OrganelleInfo>(ORGANELLES[0]);

  const handleSelect = (org: OrganelleInfo) => {
    setSelected(org);
    onLogObservation(`Inspected ${org.name} in ${cellType} cell: ${org.functionText}`);
  };

  const visibleOrganelles = ORGANELLES.filter(
    (o) => cellType === 'plant' || o.foundIn === 'Both'
  );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#0084FF]/18 bg-gradient-to-b from-[#F5FAFF] to-[#EBF5FF] p-5 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {(['plant', 'animal'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setCellType(type);
                  if (type === 'animal' && selected.foundIn === 'Plant only') {
                    setSelected(ORGANELLES[0]);
                  }
                  onLogObservation(`Switched Cell Explorer to ${type === 'plant' ? 'Plant' : 'Animal'} cell view.`);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  cellType === type
                    ? 'bg-[#0094FF] text-white'
                    : 'bg-white text-[#4B627F] hover:text-[#0F1E33]'
                }`}
              >
                {type} Cell
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-[#0073E6]">Click any organelle</span>
        </div>

        <svg viewBox="0 0 420 245" className="h-auto w-full rounded-2xl bg-white/85" role="img" aria-label={`Interactive ${cellType} cell structure`}>
          {cellType === 'plant' ? (
            <g>
              {/* Rigid Cell Wall */}
              <rect
                x="44"
                y="24"
                width="332"
                height="196"
                rx="32"
                fill="#DCFCE7"
                stroke="#15803D"
                strokeWidth="7"
                className="cursor-pointer transition-opacity hover:opacity-90"
                onClick={() => handleSelect(ORGANELLES[2])}
              />
              {/* Plasma Membrane */}
              <rect
                x="56"
                y="36"
                width="308"
                height="172"
                rx="24"
                fill="#F0FDF4"
                stroke="#0094FF"
                strokeWidth="2.5"
                className="cursor-pointer"
                onClick={() => handleSelect(ORGANELLES[5])}
              />
              {/* Large Central Vacuole */}
              <rect
                x="146"
                y="62"
                width="148"
                height="108"
                rx="28"
                fill="#BAE6FD"
                stroke="#0284C7"
                strokeWidth="2.5"
                className="cursor-pointer transition-transform hover:scale-[1.01]"
                onClick={() => handleSelect(ORGANELLES[4])}
              />
              <text x="220" y="120" textAnchor="middle" className="pointer-events-none fill-[#0369A1] text-xs font-bold">
                Central Vacuole
              </text>
              {/* Nucleus */}
              <circle
                cx="108"
                cy="98"
                r="28"
                fill="#C4B5FD"
                stroke="#6D28D9"
                strokeWidth="2.5"
                className="cursor-pointer"
                onClick={() => handleSelect(ORGANELLES[0])}
              />
              <circle cx="108" cy="98" r="9" fill="#5B21B6" className="pointer-events-none" />
              {/* Chloroplasts */}
              {[
                [326, 80],
                [324, 152],
                [108, 168],
              ].map(([cx, cy], idx) => (
                <ellipse
                  key={idx}
                  cx={cx}
                  cy={cy}
                  rx="20"
                  ry="11"
                  fill="#22C55E"
                  stroke="#166534"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onClick={() => handleSelect(ORGANELLES[3])}
                />
              ))}
              {/* Mitochondria */}
              <ellipse
                cx="222"
                cy="185"
                rx="24"
                ry="11"
                fill="#FDBA74"
                stroke="#C2410C"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => handleSelect(ORGANELLES[1])}
              />
            </g>
          ) : (
            <g>
              {/* Flexible Plasma Membrane */}
              <ellipse
                cx="210"
                cy="122"
                rx="154"
                ry="94"
                fill="#EEF6FF"
                stroke="#0094FF"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => handleSelect(ORGANELLES[5])}
              />
              {/* Nucleus */}
              <circle
                cx="188"
                cy="116"
                r="38"
                fill="#C4B5FD"
                stroke="#6D28D9"
                strokeWidth="3"
                className="cursor-pointer"
                onClick={() => handleSelect(ORGANELLES[0])}
              />
              <circle cx="188" cy="116" r="12" fill="#5B21B6" className="pointer-events-none" />
              {/* Mitochondria */}
              {[
                [295, 92],
                [112, 156],
              ].map(([cx, cy], idx) => (
                <ellipse
                  key={idx}
                  cx={cx}
                  cy={cy}
                  rx="24"
                  ry="12"
                  fill="#FDBA74"
                  stroke="#C2410C"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onClick={() => handleSelect(ORGANELLES[1])}
                />
              ))}
              {/* Small Vacuoles */}
              <circle
                cx="282"
                cy="152"
                r="17"
                fill="#BAE6FD"
                stroke="#0284C7"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => handleSelect(ORGANELLES[4])}
              />
              <circle
                cx="118"
                cy="86"
                r="12"
                fill="#BAE6FD"
                stroke="#0284C7"
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => handleSelect(ORGANELLES[4])}
              />
            </g>
          )}
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#0084FF]/14 bg-white p-5 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold text-[#0073E6]">
            {selected.foundIn === 'Plant only' ? 'Plant Cells Only' : 'Plant & Animal Cells'}
          </p>
          <h4 className="font-display mt-0.5 text-xl font-bold text-[#0F1E33]">
            {selected.name}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
            {selected.functionText}
          </p>
          <p className="mt-2 rounded-xl bg-[#F2F8FF] px-3 py-2 text-xs font-semibold text-[#005ECB]">
            Easy analogy: {selected.analogy}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {visibleOrganelles.map((org) => (
            <button
              key={org.id}
              type="button"
              onClick={() => handleSelect(org)}
              className={`cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                selected.id === org.id
                  ? 'bg-[#0094FF] text-white'
                  : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
              }`}
            >
              {org.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
