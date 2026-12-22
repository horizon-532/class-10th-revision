import type { ExperimentData } from '../types/lab';

export const PHYSICS_EXPERIMENTS: ExperimentData[] = [
  {
    id: 'phy-light-optics',
    subject: 'physics',
    chapterNumber: 1,
    chapterTitle: 'Light: Reflection and Refraction',
    title: 'Interactive Mirror & Lens Ray Diagram Lab',
    shortDescription: 'Position objects near convex/concave lenses and mirrors to trace mathematically exact rays, image distance, and magnification.',
    simId: 'optics-rays',
    estimatedMinutes: 10,
    introduction:
      'Curved mirrors reflect light rays while spherical lenses refract them. Changing the object position relative to the focal length alters whether the image is real or virtual, inverted or erect.',
    objective:
      'To verify the lens and mirror formulas by tracing principal light rays for convex lens, concave lens, concave mirror, and convex mirror.',
    apparatus: [
      'Optical element selector (Convex/Concave Lens & Concave/Convex Mirror)',
      'Object distance slider (u)',
      'Focal length slider (f)',
      'Real-time coordinate ray tracing optical bench',
    ],
    theory: {
      summary:
        'Using Cartesian sign conventions, the lens formula relates image distance v, object distance u, and focal length f as 1/f = 1/v − 1/u, while the mirror formula is 1/f = 1/v + 1/u.',
      keyEquation: 'Lens: 1/f = 1/v − 1/u   ·   Mirror: 1/f = 1/v + 1/u   ·   m = hᵢ / hₒ',
      keyPoints: [
        'A ray parallel to the principal axis passes through (or appears to diverge from) focus F.',
        'A ray through the optical centre O of a lens passes undeviated.',
        'Negative magnification indicates an inverted image; positive indicates an erect image.',
      ],
    },
    procedure: [
      'Select "Convex Lens" and set object distance u beyond 2F (e.g., u = −32 cm, f = 10 cm).',
      'Note the real, inverted, diminished image formed between F and 2F.',
      'Move the object to u = −20 cm (2F) and verify |v| = 20 cm with m = −1.',
      'Place the object inside F (|u| < f) to produce a virtual, erect, magnified image.',
      'Switch to Concave Lens and Convex Mirror to confirm they always form virtual, diminished images.',
    ],
    defaultObservations: [
      'For a convex lens at u = 2f, image forms at v = 2f with exact same size (m = −1).',
      'Inside the focal point, a convex lens acts as a magnifying glass (virtual, erect).',
      'A concave lens always produces a virtual, erect, diminished image on the same side.',
    ],
    result:
      'Experimental ray intersections match the lens and mirror equations accurately across all optical configurations.',
    explanation:
      'Rays converge on the opposite side of a convex lens when the object lies outside F, creating a real image you can project onto a screen. Inside F, rays diverge after refraction and appear to meet behind the object, forming a virtual upright image.',
    quickSummary: [
      'Convex lens & concave mirror can form both real and virtual images.',
      'Concave lens & convex mirror always form virtual, erect, diminished images.',
      'Magnification |m| > 1 means magnified; |m| < 1 means diminished.',
    ],
    quiz: [
      {
        id: 'phy1-q1',
        question: 'Where does a convex lens form an image when the object is placed at 2F₁?',
        options: ['At F₂', 'At 2F₂ (same size)', 'At infinity', 'Same side as object'],
        correctIndex: 1,
        explanation: 'At u = −2f, the lens equation gives v = +2f and magnification m = −1 (real, inverted, same size).',
      },
      {
        id: 'phy1-q2',
        question: 'Which optical device always forms a virtual, erect, and diminished image?',
        options: ['Concave mirror', 'Convex lens', 'Concave lens', 'Plane mirror'],
        correctIndex: 2,
        explanation: 'A concave (diverging) lens spreads incoming rays so they always appear to originate from a smaller virtual upright image.',
      },
      {
        id: 'phy1-q3',
        question: 'If magnification m = −2.0, the image is:',
        options: [
          'Virtual, erect, and twice as large',
          'Real, inverted, and twice as large',
          'Real, inverted, and half the size',
          'Virtual, inverted, and same size',
        ],
        correctIndex: 1,
        explanation: 'The minus sign signifies a real inverted image, and |m| = 2 means it is magnified to twice the object height.',
      },
    ],
  },
  {
    id: 'phy-human-eye',
    subject: 'physics',
    chapterNumber: 2,
    chapterTitle: 'Human Eye and Colourful World',
    title: 'Vision Defect Correction & Prism Dispersion',
    shortDescription: 'Diagnose myopia and hypermetropia by focusing rays onto the retina using corrective lenses, and disperse white light through a glass prism.',
    simId: 'human-eye-prism',
    estimatedMinutes: 8,
    introduction:
      'The human eye focuses light onto the retina using a flexible crystalline lens. When the eyeball shape or focal length shifts, vision defects arise—easily corrected with spectacles. Prisms separate white light into its component spectrum.',
    objective:
      'To demonstrate how concave lenses correct myopia, convex lenses correct hypermetropia, and how a glass prism disperses white light into VIBGYOR.',
    apparatus: [
      'Eye defect selector (Normal, Myopia, Hypermetropia)',
      'Corrective lens toggle & power slider (dioptres)',
      'Triangular glass prism dispersion simulator',
    ],
    theory: {
      summary:
        'In myopia (near-sightedness), distant light focuses in front of the retina; a concave lens diverges it back onto the retina. In hypermetropia (far-sightedness), nearby light focuses behind the retina; a convex lens converges it forward. Power of a lens P = 1/f (in metres), measured in dioptres (D).',
      keyEquation: 'P (dioptres) = 1 / f (metres)',
      keyPoints: [
        'Negative power (−D) denotes a concave lens for myopia.',
        'Positive power (+D) denotes a convex lens for hypermetropia.',
        'Violet light bends most inside a prism; red light bends least.',
      ],
    },
    procedure: [
      'Select "Myopia" and observe rays converging in front of the retina.',
      'Toggle on the Corrective Lens and adjust power toward −2.0 D until the focal point lands squarely on the retina.',
      'Switch to "Hypermetropia" and apply a positive (+) convex lens to pull the focal point forward.',
      'Open the "Glass Prism" tab and vary the angle of incidence to observe VIBGYOR dispersion.',
    ],
    defaultObservations: [
      'Without glasses, myopic eyes blur distant objects because rays meet ahead of the retina.',
      'A concave lens diverges entering rays so the eye lens brings them neatly onto the retina.',
      'White light splits into seven visible colours with red on top and violet at the base.',
    ],
    result:
      'Properly powered concave and convex spectacles restore crisp retinal focus, and a prism disperses white light because each wavelength refracts at a different angle.',
    explanation:
      'Glass has a slightly higher refractive index for shorter wavelengths (violet) than for longer wavelengths (red). Thus violet travels slower in glass and bends more strongly away from the original path.',
    quickSummary: [
      'Myopia → focus in front of retina → corrected by concave (−D) lens.',
      'Hypermetropia → focus behind retina → corrected by convex (+D) lens.',
      'Prism dispersion order: Red (least bent) → Violet (most bent).',
    ],
    quiz: [
      {
        id: 'phy2-q1',
        question: 'Which lens corrects myopia (near-sightedness)?',
        options: ['Convex lens', 'Concave lens', 'Bifocal flat glass', 'Opaque screen'],
        correctIndex: 1,
        explanation: 'A concave lens diverges incoming parallel rays so the eye focuses them onto the retina.',
      },
      {
        id: 'phy2-q2',
        question: 'A student’s spectacles have a power of +2.0 D. What is the focal length of the lens?',
        options: ['+0.5 m (+50 cm)', '−0.5 m (−50 cm)', '+2.0 m', '+20 cm'],
        correctIndex: 0,
        explanation: 'f = 1 / P = 1 / 2.0 = +0.5 m (+50 cm), indicating a convex lens.',
      },
      {
        id: 'phy2-q3',
        question: 'Which colour of white light bends the MOST when passing through a glass prism?',
        options: ['Red', 'Yellow', 'Green', 'Violet'],
        correctIndex: 3,
        explanation: 'Violet light has the shortest visible wavelength and bends the most inside the glass prism.',
      },
    ],
  },
  {
    id: 'phy-electricity',
    subject: 'physics',
    chapterNumber: 3,
    chapterTitle: 'Electricity',
    title: 'Interactive Circuit Builder & Ohm’s Law',
    shortDescription: 'Toggle switches, adjust voltage and resistors in series or parallel, and watch bulb glow, current dots, meters, and the V–I graph update live.',
    simId: 'electricity-circuit',
    estimatedMinutes: 10,
    introduction:
      'Electric current flows through a closed conducting loop driven by potential difference (voltage). Ohm’s Law relates voltage, current, and resistance in metallic conductors at constant temperature.',
    objective:
      'To verify Ohm’s Law (V = IR), compare equivalent resistance in series vs. parallel circuits, and observe how electric power controls bulb brightness.',
    apparatus: [
      'Adjustable DC battery (1.5 V – 24 V)',
      'Circuit switch (open/closed)',
      'Two variable resistors R₁ and R₂',
      'Series / Parallel circuit selector',
      'Live Ammeter (A), Voltmeter (V), Bulb & V–I graph',
    ],
    theory: {
      summary:
        'Current I is directly proportional to voltage V across a conductor of resistance R. Connecting resistors in series increases total resistance (R_eq = R₁ + R₂), whereas parallel connections decrease total resistance (1/R_eq = 1/R₁ + 1/R₂).',
      keyEquation: 'V = I × R   ·   P = V × I = V² / R',
      keyPoints: [
        'In series, current is identical through every component.',
        'In parallel, voltage is identical across each branch and total current splits.',
        'Bulb brightness increases with dissipated electrical power P.',
      ],
    },
    procedure: [
      'Close the switch to allow current to flow around the circuit.',
      'Hold resistance constant and raise battery voltage from 3 V to 18 V; observe current I and the V–I graph.',
      'Switch between "Series" and "Parallel" mode with R₁ = 10 Ω and R₂ = 10 Ω.',
      'Compare equivalent resistance: 20 Ω (series) vs. 5 Ω (parallel).',
      'Watch bulb filament brightness respond immediately to power output.',
    ],
    defaultObservations: [
      'When voltage doubles at fixed resistance, current exactly doubles (linear V–I plot).',
      'Parallel circuits draw higher total current and illuminate the bulb brighter than series.',
      'Opening the switch instantly drops current and power to zero.',
    ],
    result:
      'The circuit obeys V = IR linearly, with parallel resistors yielding lower equivalent resistance and higher total current than series resistors.',
    explanation:
      'Parallel paths give charges more routes to travel simultaneously, reducing overall opposition to flow. In contrast, series resistors force every electron through both obstacles one after another.',
    quickSummary: [
      'Ohm’s Law: V = I R.',
      'Series: R_eq = R₁ + R₂ (always larger than either resistor).',
      'Parallel: 1/R_eq = 1/R₁ + 1/R₂ (always smaller than either resistor).',
    ],
    quiz: [
      {
        id: 'phy3-q1',
        question: 'If a 12 V battery drives a 6 Ω resistor, what is the electric current?',
        options: ['0.5 A', '2.0 A', '6.0 A', '72 A'],
        correctIndex: 1,
        explanation: 'By Ohm’s Law, I = V / R = 12 V / 6 Ω = 2.0 A.',
      },
      {
        id: 'phy3-q2',
        question: 'Two 10 Ω resistors are connected in parallel. What is their equivalent resistance?',
        options: ['20 Ω', '10 Ω', '5 Ω', '2 Ω'],
        correctIndex: 2,
        explanation: '1/R_eq = 1/10 + 1/10 = 2/10, so R_eq = 5 Ω.',
      },
      {
        id: 'phy3-q3',
        question: 'What shape is the V–I graph for an ohmic metallic conductor at constant temperature?',
        options: ['Curved parabola', 'Straight line through the origin', 'Horizontal flat line', 'Circular loop'],
        correctIndex: 1,
        explanation: 'Since V is directly proportional to I, the graph is a straight line passing through (0, 0).',
      },
    ],
  },
  {
    id: 'phy-magnetism',
    subject: 'physics',
    chapterNumber: 4,
    chapterTitle: 'Magnetic Effects of Electric Current',
    title: 'Magnetic Field & Solenoid Visualizer',
    shortDescription: 'Explore bar magnet field lines, straight wire circles, and current-carrying solenoids with compass deflection and current reversal.',
    simId: 'magnetic-effects',
    estimatedMinutes: 8,
    introduction:
      'Hans Christian Oersted discovered that every electric current generates a magnetic field around its conductor. Coiling the wire into a solenoid concentrates this field into a uniform bar-magnet pattern.',
    objective:
      'To visualize magnetic field patterns around a bar magnet, straight current-carrying wire, and solenoid, and verify the Right-Hand Thumb Rule.',
    apparatus: [
      'Source mode switch (Bar Magnet, Straight Wire, Solenoid)',
      'Current direction reverser',
      'Current strength slider',
      'Interactive magnetic compass probe',
    ],
    theory: {
      summary:
        'Magnetic field lines always form closed loops—emerging from the North pole and entering the South pole outside a magnet. Reversing the current reverses the magnetic polarity immediately.',
      keyEquation: 'B (solenoid) ∝ n × I',
      keyPoints: [
        'Magnetic field lines NEVER intersect each other.',
        'Crowded field lines indicate a stronger magnetic field.',
        'Inside a solenoid, field lines are parallel, straight, and uniform.',
      ],
    },
    procedure: [
      'Inspect the Bar Magnet mode and note field arrows exiting North and entering South.',
      'Switch to "Straight Wire" and reverse the current direction to verify the Right-Hand Thumb Rule.',
      'Switch to "Solenoid" and increase current strength to observe denser field lines.',
      'Move the compass position selector and watch the needle align tangent to the field.',
    ],
    defaultObservations: [
      'Reversing electric current flips both the compass needle and the solenoid N/S poles.',
      'Higher current creates stronger, more densely packed magnetic field loops.',
      'Field lines inside the solenoid remain parallel and uniform.',
    ],
    result:
      'Magnetic field geometry and polarity respond directly to conductor shape, current magnitude, and current direction.',
    explanation:
      'Moving electric charges create surrounding magnetic fields. In a solenoid, fields from adjacent circular turns add constructively inside the coil, producing a strong, controllable electromagnet.',
    quickSummary: [
      'Outside a magnet: North → South. Inside: South → North.',
      'Field lines never cross each other.',
      'Reversing current immediately reverses magnetic polarity.',
    ],
    quiz: [
      {
        id: 'phy4-q1',
        question: 'Outside a bar magnet, magnetic field lines travel:',
        options: ['From South to North', 'From North to South', 'Straight outward forever', 'In random zigzags'],
        correctIndex: 1,
        explanation: 'By convention, magnetic field lines emerge from the North pole and enter the South pole externally.',
      },
      {
        id: 'phy4-q2',
        question: 'What is the magnetic field like inside a long current-carrying solenoid?',
        options: ['Zero everywhere', 'Circular rings only', 'Uniform and parallel', 'Randomly changing'],
        correctIndex: 2,
        explanation: 'Parallel, equally spaced field lines indicate a uniform magnetic field inside the solenoid.',
      },
      {
        id: 'phy4-q3',
        question: 'Which rule gives the direction of the magnetic field around a straight current-carrying wire?',
        options: ['Ohm’s Law', 'Right-Hand Thumb Rule', 'Snell’s Law', 'Lens Formula'],
        correctIndex: 1,
        explanation: 'Point your right thumb in the current direction; your curled fingers show the magnetic field direction.',
      },
    ],
  },
];
