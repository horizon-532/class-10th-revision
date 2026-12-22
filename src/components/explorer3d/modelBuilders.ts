import * as THREE from 'three';
import type { SubjectId } from '../../types/lab';

export type Model3DId =
  | 'heart'
  | 'brain'
  | 'lungs'
  | 'plant-cell'
  | 'animal-cell'
  | 'carbon-atom'
  | 'water'
  | 'methane'
  | 'ethene'
  | 'convex-lens'
  | 'concave-lens'
  | 'concave-mirror'
  | 'magnet'
  | 'circuit';

export interface PartInfo {
  id: string;
  name: string;
  explanation: string;
}

export interface Model3DCatalogItem {
  id: Model3DId;
  subject: SubjectId;
  name: string;
  subtitle: string;
  parts: PartInfo[];
}

export const MODELS_3D_CATALOG: Model3DCatalogItem[] = [
  // Biology
  {
    id: 'heart',
    subject: 'biology',
    name: 'Human Heart',
    subtitle: 'Four-chambered muscular pump',
    parts: [
      { id: 'left-ventricle', name: 'Left Ventricle', explanation: 'Thickest muscular chamber; pumps oxygenated blood to the entire body via the aorta.' },
      { id: 'right-ventricle', name: 'Right Ventricle', explanation: 'Pumps deoxygenated blood to the lungs through the pulmonary artery.' },
      { id: 'left-atrium', name: 'Left Atrium', explanation: 'Receives oxygen-rich blood returning from the lungs.' },
      { id: 'right-atrium', name: 'Right Atrium', explanation: 'Receives deoxygenated blood from the body via the vena cava.' },
      { id: 'aorta', name: 'Aorta', explanation: 'Largest artery carrying oxygenated blood away from the heart.' },
      { id: 'vena-cava', name: 'Vena Cava', explanation: 'Large vein returning oxygen-poor blood to the right atrium.' },
    ],
  },
  {
    id: 'brain',
    subject: 'biology',
    name: 'Human Brain',
    subtitle: 'Control center of the nervous system',
    parts: [
      { id: 'cerebrum-left', name: 'Cerebrum (Left Hemisphere)', explanation: 'Controls thinking, memory, speech, voluntary actions, and reasoning.' },
      { id: 'cerebrum-right', name: 'Cerebrum (Right Hemisphere)', explanation: 'Processes spatial awareness, creativity, and left-side body movement.' },
      { id: 'cerebellum', name: 'Cerebellum', explanation: 'Maintains posture, balance, and precision of voluntary movements.' },
      { id: 'brainstem', name: 'Brainstem (Medulla)', explanation: 'Controls involuntary actions such as heartbeat, breathing, and blood pressure.' },
    ],
  },
  {
    id: 'lungs',
    subject: 'biology',
    name: 'Respiratory System',
    subtitle: 'Trachea, bronchi, lungs, and diaphragm',
    parts: [
      { id: 'trachea', name: 'Trachea (Windpipe)', explanation: 'Supported by cartilage rings to prevent collapse while channeling air to the bronchi.' },
      { id: 'right-lung', name: 'Right Lung', explanation: 'Contains millions of alveoli where O₂ diffuses into blood and CO₂ diffuses out.' },
      { id: 'left-lung', name: 'Left Lung', explanation: 'Slightly smaller than the right lung to make room for the heart.' },
      { id: 'diaphragm', name: 'Diaphragm', explanation: 'Muscular sheet that flattens when inhaling to pull air into the chest cavity.' },
    ],
  },
  {
    id: 'plant-cell',
    subject: 'biology',
    name: 'Plant Cell',
    subtitle: 'Rigid cell wall, chloroplasts & vacuole',
    parts: [
      { id: 'cell-wall', name: 'Cell Wall', explanation: 'Rigid cellulose outer layer providing structural strength.' },
      { id: 'vacuole', name: 'Central Vacuole', explanation: 'Large fluid-filled sac maintaining turgor pressure and storing nutrients.' },
      { id: 'nucleus', name: 'Nucleus', explanation: 'Contains DNA chromosomes controlling cell activities.' },
      { id: 'chloroplast', name: 'Chloroplasts', explanation: 'Green chlorophyll-rich organelles performing photosynthesis.' },
      { id: 'mitochondria', name: 'Mitochondria', explanation: 'Site of cellular respiration generating ATP energy.' },
    ],
  },
  {
    id: 'animal-cell',
    subject: 'biology',
    name: 'Animal Cell',
    subtitle: 'Flexible plasma membrane & organelles',
    parts: [
      { id: 'membrane', name: 'Plasma Membrane', explanation: 'Selectively permeable membrane enclosing the cytoplasm.' },
      { id: 'nucleus', name: 'Nucleus', explanation: 'Directs growth, metabolism, and cell division.' },
      { id: 'mitochondria', name: 'Mitochondria', explanation: 'Releases energy (ATP) by oxidizing glucose.' },
      { id: 'vacuole', name: 'Vacuoles', explanation: 'Small temporary sacs storing water and cellular wastes.' },
    ],
  },
  // Chemistry
  {
    id: 'carbon-atom',
    subject: 'chemistry',
    name: 'Carbon Atom (Bohr)',
    subtitle: 'Atomic number 6 · Configuration 2, 4',
    parts: [
      { id: 'nucleus', name: 'Nucleus (6p⁺ + 6n⁰)', explanation: 'Dense central core containing 6 positively charged protons and 6 neutral neutrons.' },
      { id: 'k-shell', name: 'K Shell (Inner, 2e⁻)', explanation: 'First energy level holding a maximum of 2 electrons.' },
      { id: 'l-shell', name: 'L Shell (Valence, 4e⁻)', explanation: 'Outer shell with 4 valence electrons enabling covalent bonding and catenation.' },
    ],
  },
  {
    id: 'water',
    subject: 'chemistry',
    name: 'Water (H₂O)',
    subtitle: 'Bent polar covalent molecule (104.5°)',
    parts: [
      { id: 'oxygen', name: 'Oxygen Atom (O)', explanation: 'Shares 2 electron pairs with hydrogen while retaining 2 lone pairs.' },
      { id: 'hydrogen', name: 'Hydrogen Atoms (H)', explanation: 'Each hydrogen shares one electron pair with oxygen via a single covalent bond.' },
      { id: 'bond', name: 'O–H Covalent Bond', explanation: 'Polar single covalent bond angled at roughly 104.5°.' },
    ],
  },
  {
    id: 'methane',
    subject: 'chemistry',
    name: 'Methane (CH₄)',
    subtitle: 'Tetrahedral saturated alkane (109.5°)',
    parts: [
      { id: 'carbon', name: 'Carbon Atom (C)', explanation: 'Forms four identical single covalent bonds (tetravalency).' },
      { id: 'hydrogen', name: 'Hydrogen Atoms (H)', explanation: 'Positioned at the corners of a regular tetrahedron around carbon.' },
      { id: 'bond', name: 'C–H Single Bond', explanation: 'Stable saturated covalent bonds with 109.5° bond angles.' },
    ],
  },
  {
    id: 'ethene',
    subject: 'chemistry',
    name: 'Ethene (C₂H₄)',
    subtitle: 'Planar alkene with C=C double bond',
    parts: [
      { id: 'carbon', name: 'Carbon Atoms (C)', explanation: 'Two carbon atoms sharing two pairs of electrons.' },
      { id: 'double-bond', name: 'C=C Double Bond', explanation: 'Unsaturated double covalent bond making ethene chemically reactive.' },
      { id: 'hydrogen', name: 'Hydrogen Atoms (H)', explanation: 'Four hydrogen atoms lying in the same flat plane.' },
    ],
  },
  // Physics
  {
    id: 'convex-lens',
    subject: 'physics',
    name: 'Convex Lens',
    subtitle: 'Converging biconvex optical lens',
    parts: [
      { id: 'lens-body', name: 'Biconvex Glass Body', explanation: 'Thicker at the center than edges; converges parallel light rays to a real focus.' },
      { id: 'principal-axis', name: 'Principal Axis', explanation: 'Straight line passing through the optical center perpendicular to the lens.' },
      { id: 'focus', name: 'Principal Focus (F)', explanation: 'Point where parallel incoming rays converge after refraction.' },
      { id: 'rays', name: 'Refracted Light Rays', explanation: 'Rays bend toward the normal inside glass and meet at F.' },
    ],
  },
  {
    id: 'concave-lens',
    subject: 'physics',
    name: 'Concave Lens',
    subtitle: 'Diverging biconcave optical lens',
    parts: [
      { id: 'lens-body', name: 'Biconcave Glass Body', explanation: 'Thinner at the center than edges; spreads incoming parallel rays outward.' },
      { id: 'principal-axis', name: 'Principal Axis', explanation: 'Central horizontal reference axis of the lens.' },
      { id: 'rays', name: 'Diverging Light Rays', explanation: 'Outgoing rays diverge and appear to originate from virtual focus F.' },
    ],
  },
  {
    id: 'concave-mirror',
    subject: 'physics',
    name: 'Concave Mirror',
    subtitle: 'Converging curved reflector',
    parts: [
      { id: 'mirror-dish', name: 'Reflective Concave Dish', explanation: 'Reflects parallel light rays inward to converge at the focus.' },
      { id: 'focus', name: 'Focal Point (F)', explanation: 'Point at distance f = R/2 in front of the mirror where parallel rays meet.' },
      { id: 'rays', name: 'Reflected Rays', explanation: 'Bounce symmetrically according to the Law of Reflection (i = r).' },
    ],
  },
  {
    id: 'magnet',
    subject: 'physics',
    name: 'Bar Magnet & Field',
    subtitle: 'Magnetic poles & 3D field loops',
    parts: [
      { id: 'north-pole', name: 'North Pole (N)', explanation: 'Region where magnetic field lines emerge outward.' },
      { id: 'south-pole', name: 'South Pole (S)', explanation: 'Region where external magnetic field lines enter inward.' },
      { id: 'field-lines', name: 'Magnetic Field Loops', explanation: 'Closed continuous curves that never intersect one another.' },
    ],
  },
  {
    id: 'circuit',
    subject: 'physics',
    name: 'DC Circuit Assembly',
    subtitle: 'Battery, copper wires, resistor & bulb',
    parts: [
      { id: 'battery', name: 'DC Battery Cell', explanation: 'Provides potential difference (voltage) to push charge around the circuit.' },
      { id: 'bulb', name: 'Electric Bulb', explanation: 'Converts electrical energy into light and heat via its glowing filament.' },
      { id: 'resistor', name: 'Resistor Coil', explanation: 'Limits current flow according to Ohm’s Law (I = V / R).' },
      { id: 'wire', name: 'Copper Conducting Wire', explanation: 'Low-resistance pathway allowing continuous current loop.' },
    ],
  },
];

function tagPart(obj: THREE.Object3D, partId: string) {
  obj.userData.partId = partId;
  obj.traverse((child) => {
    child.userData.partId = partId;
  });
}

function makeMat(
  color: number,
  roughness: number,
  metalness = 0.05,
  extra: THREE.MeshStandardMaterialParameters = {}
) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

export interface Built3DModel {
  group: THREE.Group;
  animate?: (elapsed: number) => void;
}

export function buildProcedural3DModel(modelId: Model3DId, isSoftwareGl: boolean): Built3DModel {
  const group = new THREE.Group();

  if (modelId === 'heart') {
    const lv = new THREE.Mesh(new THREE.SphereGeometry(0.95, 28, 24), makeMat(0xc81e3a, 0.42, 0.05));
    lv.scale.set(0.85, 1.25, 0.85);
    lv.position.set(0.32, -0.35, 0);
    tagPart(lv, 'left-ventricle');

    const rv = new THREE.Mesh(new THREE.SphereGeometry(0.82, 28, 24), makeMat(0x2563eb, 0.48, 0.05));
    rv.scale.set(0.85, 1.15, 0.8);
    rv.position.set(-0.38, -0.32, 0.14);
    tagPart(rv, 'right-ventricle');

    const la = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 20), makeMat(0xe11d48, 0.46, 0.05));
    la.position.set(0.52, 0.62, -0.08);
    tagPart(la, 'left-atrium');

    const ra = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 20), makeMat(0x1d4ed8, 0.5, 0.05));
    ra.position.set(-0.56, 0.58, 0.05);
    tagPart(ra, 'right-atrium');

    const aortaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.18, 0.72, 0),
      new THREE.Vector3(0.15, 1.48, 0),
      new THREE.Vector3(0.55, 1.65, -0.1),
      new THREE.Vector3(0.68, 1.05, -0.22),
    ]);
    const aorta = new THREE.Mesh(new THREE.TubeGeometry(aortaCurve, 24, 0.2, 14, false), makeMat(0xb91c1c, 0.38, 0.05));
    tagPart(aorta, 'aorta');

    const vc = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.0, 16), makeMat(0x1e40af, 0.52, 0.05));
    vc.position.set(-0.56, 1.25, 0);
    tagPart(vc, 'vena-cava');

    group.add(lv, rv, la, ra, aorta, vc);
    return {
      group,
      animate: (elapsed) => {
        const beat = 1 + Math.sin(elapsed * 4.5) * 0.032 + Math.sin(elapsed * 9) * 0.012;
        group.scale.setScalar(beat);
      },
    };
  }

  if (modelId === 'brain') {
    const leftHemi = new THREE.Mesh(new THREE.SphereGeometry(0.95, 28, 22), makeMat(0xf4a6b8, 0.65, 0.02));
    leftHemi.scale.set(0.68, 0.92, 1.22);
    leftHemi.position.set(-0.46, 0.32, 0);
    tagPart(leftHemi, 'cerebrum-left');

    const rightHemi = new THREE.Mesh(new THREE.SphereGeometry(0.95, 28, 22), makeMat(0xf9b4c4, 0.62, 0.02));
    rightHemi.scale.set(0.68, 0.92, 1.22);
    rightHemi.position.set(0.46, 0.32, 0);
    tagPart(rightHemi, 'cerebrum-right');

    const cerebellum = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 18), makeMat(0xd9778b, 0.72, 0.02));
    cerebellum.scale.set(1.4, 0.75, 0.85);
    cerebellum.position.set(0, -0.58, -0.55);
    tagPart(cerebellum, 'cerebellum');

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 1.15, 18), makeMat(0xfde2e8, 0.55, 0.02));
    stem.rotation.x = 0.25;
    stem.position.set(0, -0.9, -0.15);
    tagPart(stem, 'brainstem');

    group.add(leftHemi, rightHemi, cerebellum, stem);
    return { group };
  }

  if (modelId === 'lungs') {
    const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.25, 18), makeMat(0x94a3b8, 0.5, 0.1));
    trachea.position.set(0, 1.05, 0);
    tagPart(trachea, 'trachea');

    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 10, 20), makeMat(0xe2e8f0, 0.35, 0.1));
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 0.72 + i * 0.25, 0);
      tagPart(ring, 'trachea');
      group.add(ring);
    }

    const rLung = new THREE.Mesh(new THREE.SphereGeometry(0.75, 26, 22), makeMat(0xf87171, 0.62, 0.02));
    rLung.scale.set(0.86, 1.38, 0.72);
    rLung.position.set(-0.78, -0.12, 0);
    tagPart(rLung, 'right-lung');

    const lLung = new THREE.Mesh(new THREE.SphereGeometry(0.7, 26, 22), makeMat(0xfb7185, 0.62, 0.02));
    lLung.scale.set(0.82, 1.3, 0.7);
    lLung.position.set(0.74, -0.15, 0);
    tagPart(lLung, 'left-lung');

    const diaphragm = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 0.22, 28, 1, false, 0, Math.PI * 2), makeMat(0x0284c7, 0.45, 0.05));
    diaphragm.scale.set(1, 0.6, 0.58);
    diaphragm.position.set(0, -1.25, 0);
    tagPart(diaphragm, 'diaphragm');

    group.add(trachea, rLung, lLung, diaphragm);
    return {
      group,
      animate: (elapsed) => {
        const breath = 1 + Math.sin(elapsed * 2.1) * 0.045;
        rLung.scale.set(0.86 * breath, 1.38, 0.72 * breath);
        lLung.scale.set(0.82 * breath, 1.3, 0.7 * breath);
        diaphragm.position.y = -1.25 - Math.sin(elapsed * 2.1) * 0.08;
      },
    };
  }

  if (modelId === 'plant-cell') {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.85, 1.8),
      makeMat(0x22c55e, 0.55, 0.05, { transparent: true, opacity: 0.34, depthWrite: false })
    );
    tagPart(wall, 'cell-wall');

    const vacuole = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.95, 0.95),
      makeMat(0x38bdf8, 0.2, 0.05, { transparent: true, opacity: 0.75 })
    );
    vacuole.position.set(0.32, 0, 0);
    tagPart(vacuole, 'vacuole');

    const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.4, 24, 20), makeMat(0x7c3aed, 0.35, 0.08));
    nuc.position.set(-0.68, 0.25, 0.15);
    tagPart(nuc, 'nucleus');

    const cpCoords: [number, number, number][] = [
      [-0.72, -0.5, 0.3],
      [0.12, 0.62, -0.35],
      [0.95, -0.45, 0.28],
    ];
    cpCoords.forEach(([x, y, z]) => {
      const cp = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.26, 8, 14), makeMat(0x15803d, 0.4, 0.05));
      cp.rotation.z = Math.PI / 2;
      cp.position.set(x, y, z);
      tagPart(cp, 'chloroplast');
      group.add(cp);
    });

    const mito = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.3, 8, 14), makeMat(0xea580c, 0.38, 0.05));
    mito.position.set(-0.22, -0.52, -0.38);
    mito.rotation.z = 0.8;
    tagPart(mito, 'mitochondria');

    group.add(wall, vacuole, nuc, mito);
    return { group };
  }

  if (modelId === 'animal-cell') {
    const membrane = new THREE.Mesh(
      new THREE.SphereGeometry(1.32, 32, 24),
      makeMat(0x0094ff, 0.28, 0.05, { transparent: true, opacity: 0.28, depthWrite: false })
    );
    tagPart(membrane, 'membrane');

    const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.48, 26, 22), makeMat(0x7c3aed, 0.36, 0.08));
    nuc.position.set(-0.18, 0.1, 0);
    tagPart(nuc, 'nucleus');

    const m1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.32, 8, 14), makeMat(0xf97316, 0.38, 0.05));
    m1.position.set(0.62, 0.36, 0.2);
    m1.rotation.z = 0.7;
    tagPart(m1, 'mitochondria');

    const m2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.28, 8, 14), makeMat(0xf97316, 0.38, 0.05));
    m2.position.set(-0.52, -0.55, 0.35);
    m2.rotation.x = 0.8;
    tagPart(m2, 'mitochondria');

    const vac = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), makeMat(0x38bdf8, 0.22, 0.05));
    vac.position.set(0.55, -0.45, -0.35);
    tagPart(vac, 'vacuole');

    group.add(membrane, nuc, m1, m2, vac);
    return { group };
  }

  if (modelId === 'carbon-atom') {
    const nucleusGroup = new THREE.Group();
    const offsets: [number, number, number, number][] = [
      [0.14, 0.1, 0, 0xef4444],
      [-0.14, -0.1, 0.08, 0xef4444],
      [0.1, -0.14, -0.1, 0x64748b],
      [-0.1, 0.14, -0.08, 0x64748b],
      [0, 0, 0.18, 0xef4444],
      [0, 0, -0.18, 0x64748b],
    ];
    offsets.forEach(([x, y, z, col]) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 16), makeMat(col, 0.32, 0.15));
      p.position.set(x, y, z);
      nucleusGroup.add(p);
    });
    tagPart(nucleusGroup, 'nucleus');

    const kRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.025, 12, 48), makeMat(0x0094ff, 0.25, 0.4));
    kRing.rotation.x = Math.PI / 2.2;
    tagPart(kRing, 'k-shell');

    const lRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.025, 12, 56), makeMat(0x0284c7, 0.25, 0.4));
    lRing.rotation.x = -Math.PI / 3;
    tagPart(lRing, 'l-shell');

    const kElectrons = new THREE.Group();
    kElectrons.rotation.x = Math.PI / 2.2;
    [0, Math.PI].forEach((ang) => {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), makeMat(0x00b8ff, 0.18, 0.6, { emissive: 0x0094ff, emissiveIntensity: 0.4 }));
      e.position.set(Math.cos(ang) * 0.95, Math.sin(ang) * 0.95, 0);
      tagPart(e, 'k-shell');
      kElectrons.add(e);
    });

    const lElectrons = new THREE.Group();
    lElectrons.rotation.x = -Math.PI / 3;
    [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), makeMat(0x0094ff, 0.18, 0.6, { emissive: 0x0094ff, emissiveIntensity: 0.4 }));
      e.position.set(Math.cos(ang) * 1.55, Math.sin(ang) * 1.55, 0);
      tagPart(e, 'l-shell');
      lElectrons.add(e);
    });

    group.add(nucleusGroup, kRing, lRing, kElectrons, lElectrons);
    return {
      group,
      animate: (elapsed) => {
        kElectrons.rotation.z = elapsed * 1.8;
        lElectrons.rotation.z = -elapsed * 1.1;
      },
    };
  }

  if (modelId === 'water') {
    const oxy = new THREE.Mesh(new THREE.SphereGeometry(0.58, 28, 24), makeMat(0xef4444, 0.25, 0.1));
    tagPart(oxy, 'oxygen');

    const h1 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 20), makeMat(0xf8fafc, 0.28, 0.08));
    const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 20), makeMat(0xf8fafc, 0.28, 0.08));
    const halfAngle = THREE.MathUtils.degToRad(52.25);
    const len = 1.25;
    h1.position.set(Math.sin(halfAngle) * len, -Math.cos(halfAngle) * len, 0);
    h2.position.set(-Math.sin(halfAngle) * len, -Math.cos(halfAngle) * len, 0);
    tagPart(h1, 'hydrogen');
    tagPart(h2, 'hydrogen');

    const addBond = (end: THREE.Vector3) => {
      const mid = end.clone().multiplyScalar(0.5);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, end.length(), 14), makeMat(0x94a3b8, 0.35, 0.5));
      cyl.position.copy(mid);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().normalize());
      tagPart(cyl, 'bond');
      group.add(cyl);
    };
    addBond(h1.position);
    addBond(h2.position);

    group.add(oxy, h1, h2);
    return { group };
  }

  if (modelId === 'methane') {
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 24), makeMat(0x1e293b, 0.35, 0.15));
    tagPart(c, 'carbon');
    const corners = [
      new THREE.Vector3(1, 1, 1),
      new THREE.Vector3(-1, -1, 1),
      new THREE.Vector3(-1, 1, -1),
      new THREE.Vector3(1, -1, -1),
    ].map((v) => v.normalize().multiplyScalar(1.38));

    corners.forEach((pos) => {
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 18), makeMat(0xf8fafc, 0.28, 0.08));
      h.position.copy(pos);
      tagPart(h, 'hydrogen');
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, pos.length(), 12), makeMat(0x94a3b8, 0.32, 0.55));
      cyl.position.copy(pos.clone().multiplyScalar(0.5));
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
      tagPart(cyl, 'bond');
      group.add(h, cyl);
    });
    group.add(c);
    return { group };
  }

  if (modelId === 'ethene') {
    const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 26, 22), makeMat(0x1e293b, 0.35, 0.15));
    const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 26, 22), makeMat(0x1e293b, 0.35, 0.15));
    c1.position.set(-0.75, 0, 0);
    c2.position.set(0.75, 0, 0);
    tagPart(c1, 'carbon');
    tagPart(c2, 'carbon');

    [-0.12, 0.12].forEach((yOff) => {
      const db = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.5, 12), makeMat(0x0094ff, 0.25, 0.6));
      db.rotation.z = Math.PI / 2;
      db.position.set(0, yOff, 0);
      tagPart(db, 'double-bond');
      group.add(db);
    });

    const hCoords: [number, number, number][] = [
      [-1.4, 0.82, 0],
      [-1.4, -0.82, 0],
      [1.4, 0.82, 0],
      [1.4, -0.82, 0],
    ];
    hCoords.forEach(([x, y, z], i) => {
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), makeMat(0xf8fafc, 0.28, 0.08));
      h.position.set(x, y, z);
      tagPart(h, 'hydrogen');
      const origin = i < 2 ? c1.position : c2.position;
      const diff = h.position.clone().sub(origin);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, diff.length(), 10), makeMat(0x94a3b8, 0.32, 0.5));
      cyl.position.copy(origin.clone().add(diff.clone().multiplyScalar(0.5)));
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.clone().normalize());
      tagPart(cyl, 'hydrogen');
      group.add(h, cyl);
    });

    group.add(c1, c2);
    return { group };
  }

  if (modelId === 'convex-lens' || modelId === 'concave-lens') {
    const isConvex = modelId === 'convex-lens';
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.08,
      metalness: 0,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.5 : 0.92,
      ior: 1.52,
      thickness: 0.6,
      clearcoat: 1.0,
    });

    const lens = new THREE.Mesh(new THREE.SphereGeometry(1.05, 28, 24), glassMat);
    lens.scale.set(isConvex ? 0.34 : 0.16, 1.35, 1.35);
    tagPart(lens, 'lens-body');

    const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4.4, 8), makeMat(0x64748b, 0.5, 0.2));
    axis.rotation.z = Math.PI / 2;
    tagPart(axis, 'principal-axis');

    const focus = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), makeMat(0xef4444, 0.2, 0.1));
    focus.position.set(1.6, 0, 0);
    tagPart(focus, 'focus');

    [-0.55, 0.55].forEach((y) => {
      const inRay = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 2.0, 8), makeMat(0x0094ff, 0.2, 0.2, { emissive: 0x0094ff, emissiveIntensity: 0.35 }));
      inRay.rotation.z = Math.PI / 2;
      inRay.position.set(-1.0, y, 0);
      tagPart(inRay, 'rays');
      group.add(inRay);

      const outEnd = new THREE.Vector3(1.8, isConvex ? -y * 0.12 : y * 1.45, 0);
      const start = new THREE.Vector3(0, y, 0);
      const diff = outEnd.clone().sub(start);
      const outRay = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, diff.length(), 8), makeMat(0xf59e0b, 0.2, 0.2));
      outRay.position.copy(start.clone().add(diff.clone().multiplyScalar(0.5)));
      outRay.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.clone().normalize());
      tagPart(outRay, 'rays');
      group.add(outRay);
    });

    group.add(lens, axis, focus);
    return { group };
  }

  if (modelId === 'concave-mirror') {
    const mirror = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 32, 24, -Math.PI * 0.28, Math.PI * 0.56, Math.PI * 0.22, Math.PI * 0.56),
      makeMat(0xdbeafe, 0.12, 0.92, { side: THREE.DoubleSide })
    );
    mirror.position.set(-0.4, 0, 0);
    tagPart(mirror, 'mirror-dish');

    const fPt = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), makeMat(0xef4444, 0.2, 0.1));
    fPt.position.set(0.35, 0, 0);
    tagPart(fPt, 'focus');

    [-0.55, 0.55].forEach((y) => {
      const start = new THREE.Vector3(2.0, y, 0);
      const hit = new THREE.Vector3(1.05, y, 0);
      const d1 = hit.clone().sub(start);
      const r1 = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, d1.length(), 8), makeMat(0x0094ff, 0.2, 0.2));
      r1.position.copy(start.clone().add(d1.clone().multiplyScalar(0.5)));
      r1.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d1.clone().normalize());
      tagPart(r1, 'rays');

      const d2 = fPt.position.clone().sub(hit);
      const r2 = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, d2.length(), 8), makeMat(0xf59e0b, 0.2, 0.2));
      r2.position.copy(hit.clone().add(d2.clone().multiplyScalar(0.5)));
      r2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d2.clone().normalize());
      tagPart(r2, 'rays');
      group.add(r1, r2);
    });

    group.add(mirror, fPt);
    return { group };
  }

  if (modelId === 'magnet') {
    const north = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.62, 0.62), makeMat(0xef4444, 0.35, 0.45));
    north.position.set(-0.625, 0, 0);
    tagPart(north, 'north-pole');

    const south = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.62, 0.62), makeMat(0x2563eb, 0.35, 0.45));
    south.position.set(0.625, 0, 0);
    tagPart(south, 'south-pole');

    [0.85, 1.32].forEach((r) => {
      [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((rotX) => {
        const arc = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.024, 8, 42, Math.PI),
          makeMat(0x0094ff, 0.22, 0.2, { emissive: 0x0094ff, emissiveIntensity: 0.25 })
        );
        arc.rotation.x = rotX;
        arc.scale.set(1.45, 0.85, 1);
        tagPart(arc, 'field-lines');
        group.add(arc);
      });
    });

    group.add(north, south);
    return { group };
  }

  // DC Circuit assembly
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 2.0), makeMat(0xe2e8f0, 0.65, 0.05));
  base.position.y = -0.6;
  group.add(base);

  const battery = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.88, 0.56), makeMat(0x0066e6, 0.35, 0.3));
  battery.position.set(-1.05, -0.08, 0);
  tagPart(battery, 'battery');

  const bulbGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 22, 20),
    makeMat(0xfef08a, 0.18, 0.05, { emissive: 0xfacc15, emissiveIntensity: 0.55 })
  );
  bulbGlass.position.set(0.15, 0.05, -0.45);
  tagPart(bulbGlass, 'bulb');

  const bulbBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.26, 16), makeMat(0x94a3b8, 0.22, 0.85));
  bulbBase.position.set(0.15, -0.36, -0.45);
  tagPart(bulbBase, 'bulb');

  const resistor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.72, 16), makeMat(0xd97706, 0.4, 0.35));
  resistor.rotation.z = Math.PI / 2;
  resistor.position.set(0.35, -0.34, 0.52);
  tagPart(resistor, 'resistor');

  const wireLoop = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.05, 0.36, 0),
    new THREE.Vector3(-1.05, 0.36, -0.45),
    new THREE.Vector3(0.15, -0.36, -0.45),
    new THREE.Vector3(1.15, -0.36, -0.45),
    new THREE.Vector3(1.15, -0.34, 0.52),
    new THREE.Vector3(-1.05, -0.34, 0.52),
    new THREE.Vector3(-1.05, -0.34, 0),
  ]);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(wireLoop, 48, 0.045, 10, false), makeMat(0xc2410c, 0.28, 0.82));
  tagPart(wire, 'wire');

  group.add(battery, bulbGlass, bulbBase, resistor, wire);
  return { group };
}
