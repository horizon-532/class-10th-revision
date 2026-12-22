import type { LabMeta } from '../types/lab';

export const LAB_METADATA: Record<LabMeta['id'], LabMeta> = {
  biology: {
    id: 'biology',
    title: 'Biology Laboratory',
    cardTitle: 'BIOLOGY LAB',
    tagline: 'Living systems, cellular processes, and heredity',
    description:
      'Explore stomata, reflex arcs, flower anatomy, Mendelian crosses, and energy flow across ecosystems with interactive diagrams.',
    imagePath: '/src/assets/images/biology_lab_art_1797941211664.jpg',
    imageAlt: 'Translucent DNA double helix intertwined with a green leaf cross-section showing plant cells',
    accentHex: '#0094FF',
    topics: [
      'Life Processes',
      'Control and Coordination',
      'How Do Organisms Reproduce?',
      'Heredity',
      'Our Environment',
    ],
  },
  chemistry: {
    id: 'chemistry',
    title: 'Chemistry Laboratory',
    cardTitle: 'CHEMISTRY LAB',
    tagline: 'Reactions, indicators, metals, and carbon molecules',
    description:
      'Mix verified reagents in animated test tubes to observe precipitates, colour shifts, gas evolution, and balanced equations.',
    imagePath: '/src/assets/images/chemistry_lab_art_1797941212684.jpg',
    imageAlt: 'Borosilicate laboratory glassware with sky-blue solutions and a floating molecular ring',
    accentHex: '#0094FF',
    topics: [
      'Chemical Reactions and Equations',
      'Acids, Bases and Salts',
      'Metals and Non-metals',
      'Carbon and Its Compounds',
    ],
  },
  physics: {
    id: 'physics',
    title: 'Physics Laboratory',
    cardTitle: 'PHYSICS LAB',
    tagline: 'Optics, human vision, circuits, and magnetism',
    description:
      'Construct working circuits obeying Ohm’s Law, trace live lens and mirror rays, correct eye defects, and visualize magnetic fields.',
    imagePath: '/src/assets/images/physics_lab_art_1797941212571.jpg',
    imageAlt: 'Crystal optical prism splitting white light beside a copper solenoid with glowing magnetic field lines',
    accentHex: '#0094FF',
    topics: [
      'Light: Reflection and Refraction',
      'Human Eye and Colourful World',
      'Electricity',
      'Magnetic Effects of Electric Current',
    ],
  },
};

export const LAB_LIST: LabMeta[] = [
  LAB_METADATA.biology,
  LAB_METADATA.chemistry,
  LAB_METADATA.physics,
];
