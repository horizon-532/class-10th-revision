import type { ExperimentData } from '../types/lab';

export const BIOLOGY_EXPERIMENTS: ExperimentData[] = [
  {
    id: 'bio-life-processes',
    subject: 'biology',
    chapterNumber: 1,
    chapterTitle: 'Life Processes',
    title: 'Stomatal Aperture & Photosynthesis Rate',
    shortDescription: 'Control light intensity, CO₂, and water to observe guard cells, oxygen bubbles, and the starch iodine test.',
    simId: 'stomata-photosynthesis',
    estimatedMinutes: 8,
    introduction:
      'Green plants prepare their own food by photosynthesis inside chloroplasts. Tiny pores called stomata on the leaf epidermis regulate gas exchange (CO₂ intake and O₂ release) and transpiration.',
    objective:
      'To demonstrate how light intensity, carbon dioxide, and water availability affect stomatal opening and the rate of photosynthesis, and to confirm starch formation with iodine.',
    apparatus: [
      'Virtual leaf epidermis cross-section viewer',
      'Light source intensity regulator',
      'CO₂ concentration chamber control',
      'Water supply valve',
      'Iodine solution dropper for starch test',
    ],
    theory: {
      summary:
        'During photosynthesis, chlorophyll absorbs light energy to convert carbon dioxide and water into glucose and oxygen. Excess glucose is stored as starch. Guard cells swell with water (becoming turgid) to open the stomatal pore and shrink (becoming flaccid) to close it.',
      keyEquation: '6CO₂ + 12H₂O  →[Light, Chlorophyll]  C₆H₁₂O₆ + 6O₂ + 6H₂O',
      keyPoints: [
        'Turgid guard cells curve outward and open the stomatal pore for gas exchange.',
        'Low water causes guard cells to lose turgor and close to conserve moisture.',
        'Iodine turns blue-black in the presence of stored starch.',
        'Oxygen gas is evolved as a by-product during the light reaction.',
      ],
    },
    procedure: [
      'Set Water Supply to a high level (above 70%) so guard cells become turgid.',
      'Increase Light Intensity and CO₂ levels gradually and observe stomatal pore width.',
      'Count the rising oxygen bubbles and note how the photosynthesis rate responds.',
      'Click "Run Iodine Test" to check for starch accumulation in the leaf.',
      'Lower Water Supply below 25% and observe the guard cells closing.',
    ],
    defaultObservations: [
      'Guard cells swell and bend outward when water is plentiful and light is bright.',
      'Oxygen bubble emission accelerates as light intensity and CO₂ increase.',
      'Iodine solution turns the illuminated leaf blue-black, confirming starch.',
    ],
    result:
      'Photosynthesis rate increases with adequate light, CO₂, and water, opening the stomata and producing starch and oxygen.',
    explanation:
      'Water enters guard cells by osmosis, causing their thinner outer walls to bulge more than their thicker inner walls. This pulls the stomatal pore open so CO₂ enters the leaf for glucose synthesis. If any essential factor (light, CO₂, or water) is severely limited, the rate drops accordingly.',
    quickSummary: [
      'Chloroplasts trap sunlight to synthesize glucose from CO₂ and H₂O.',
      'Stomata open when guard cells are turgid and close when flaccid.',
      'Iodine turning blue-black confirms the presence of starch.',
      'Oxygen bubbles indicate active photosynthesis.',
    ],
    quiz: [
      {
        id: 'bio1-q1',
        question: 'Which cells control the opening and closing of stomatal pores?',
        options: ['Guard cells', 'Xylem vessels', 'Root hair cells', 'Phloem sieve tubes'],
        correctIndex: 0,
        explanation: 'Guard cells swell (become turgid) to open stomata and shrink (become flaccid) to close them.',
      },
      {
        id: 'bio1-q2',
        question: 'What colour does iodine solution turn when starch is present in a leaf?',
        options: ['Brick red', 'Blue-black', 'Bright yellow', 'Colourless'],
        correctIndex: 1,
        explanation: 'Iodine reacts with starch molecules to produce a characteristic blue-black colour.',
      },
      {
        id: 'bio1-q3',
        question: 'Which gas is released as a by-product during photosynthesis?',
        options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Methane'],
        correctIndex: 2,
        explanation: 'During photosynthesis, water molecules split and oxygen gas (O₂) is released.',
      },
    ],
  },
  {
    id: 'bio-control-coordination',
    subject: 'biology',
    chapterNumber: 2,
    chapterTitle: 'Control and Coordination',
    title: 'Reflex Arc & Neural Impulse Pathway',
    shortDescription: 'Trigger a thermal stimulus to trace an electrical impulse from receptor to spinal cord and muscle effector.',
    simId: 'reflex-arc',
    estimatedMinutes: 7,
    introduction:
      'A reflex action is a rapid, automatic response to a sudden stimulus (such as touching a hot plate) that protects the body from injury without waiting for conscious thought from the brain.',
    objective:
      'To trace the complete pathway of a reflex arc and identify the role of receptors, sensory neurons, relay neurons, motor neurons, and effector muscles.',
    apparatus: [
      'Interactive reflex arc cross-section model',
      'Hot object & pin stimulus triggers',
      'Neuron part inspector labels',
      'Impulse speed readout timer',
    ],
    theory: {
      summary:
        'Reflex arcs form in the spinal cord itself so signals travel the shortest possible route. The stimulus triggers an electrical impulse in a sensory neuron, passes across a synapse to a relay neuron in the spinal cord, and travels out via a motor neuron to contract the effector muscle.',
      keyEquation: 'Stimulus → Receptor → Sensory Neuron → Spinal Cord → Motor Neuron → Effector',
      keyPoints: [
        'Receptors in the skin detect heat, pain, or pressure.',
        'Synapses are microscopic gaps where chemical signals cross between neurons.',
        'The brain still receives a copy of the message after the withdrawal reflex occurs.',
        'Reflex actions reduce reaction time to protect vital tissues.',
      ],
    },
    procedure: [
      'Click on any numbered organ or neuron label to inspect its exact function.',
      'Trigger the "Touch Hot Object" stimulus to fire an electrical impulse.',
      'Observe the direction of signal travel from skin receptor to spinal cord.',
      'Watch the motor neuron signal contract the bicep muscle to withdraw the hand.',
      'Compare the fast spinal reflex time against a slower conscious brain path.',
    ],
    defaultObservations: [
      'The electrical impulse travels one-way from dendrite to axon terminal.',
      'Spinal cord relays the signal directly to the motor neuron within milliseconds.',
      'The effector muscle contracts immediately to pull the hand away.',
    ],
    result:
      'The reflex arc completes an involuntary protective withdrawal through the spinal cord significantly faster than a voluntary brain response.',
    explanation:
      'Thinking involves complex neural circuits in the cerebral cortex, which takes extra time. By looping the sensory and motor pathways directly inside the spinal cord grey matter, the body minimizes damage from burns or sharp objects.',
    quickSummary: [
      'Reflex actions are sudden, involuntary, and controlled by the spinal cord.',
      'Order: Receptor → Sensory → Relay → Motor → Effector.',
      'Electrical impulses travel inside neurons; chemical signals cross synapses.',
    ],
    quiz: [
      {
        id: 'bio2-q1',
        question: 'Which central organ coordinates most immediate reflex arcs?',
        options: ['Cerebellum', 'Spinal cord', 'Pituitary gland', 'Heart'],
        correctIndex: 1,
        explanation: 'The spinal cord provides the shortest loop between sensory input and motor output for rapid reflexes.',
      },
      {
        id: 'bio2-q2',
        question: 'What is the tiny functional gap between two adjacent neurons called?',
        options: ['Nephron', 'Alveolus', 'Synapse', 'Stoma'],
        correctIndex: 2,
        explanation: 'At a synapse, an electrical impulse releases neurotransmitters that trigger a new impulse in the next neuron.',
      },
      {
        id: 'bio2-q3',
        question: 'Which neuron carries the command signal from the spinal cord to the arm muscle?',
        options: ['Sensory neuron', 'Motor neuron', 'Receptor cell', 'Relay neuron'],
        correctIndex: 1,
        explanation: 'Motor neurons transmit impulse instructions from the central nervous system to effector muscles or glands.',
      },
    ],
  },
  {
    id: 'bio-reproduction',
    subject: 'biology',
    chapterNumber: 3,
    chapterTitle: 'How Do Organisms Reproduce?',
    title: 'Flower Anatomy & Binary Fission Stages',
    shortDescription: 'Inspect reproductive parts of a bisexual flower and step through asexual binary fission in Amoeba.',
    simId: 'flower-reproduction',
    estimatedMinutes: 7,
    introduction:
      'Organisms reproduce asexually (single parent, exact clones) or sexually (two gametes combining to create genetic variation). Flowering plants carry specialized reproductive organs within their blossoms.',
    objective:
      'To identify the reproductive structures of a bisexual flower and understand the sequential stages of binary fission in unicellular organisms like Amoeba.',
    apparatus: [
      'Interactive longitudinal section of a flower',
      'Clickable part inspector panel',
      'Amoeba binary fission stage stepper',
    ],
    theory: {
      summary:
        'In flowering plants, the stamen (anther and filament) is the male reproductive organ producing pollen grains, while the carpel/pistil (stigma, style, and ovary) is the female organ housing ovules. After fertilization, the ovule forms a seed and the ovary develops into a fruit.',
      keyPoints: [
        'Pollen transfers from anther to stigma during pollination.',
        'Fertilization occurs when male and female germ cells fuse inside the ovule.',
        'In Amoeba, the nucleus divides first (karyokinesis), followed by the cytoplasm (cytokinesis).',
      ],
    },
    procedure: [
      'Select each flower structure (Sepal, Petal, Anther, Filament, Stigma, Style, Ovary, Ovule).',
      'Distinguish male (stamen) and female (carpel) reproductive parts.',
      'Switch to the "Binary Fission" tab and step through Stages 1 to 4.',
      'Observe how nuclear elongation and splitting precede cell division.',
    ],
    defaultObservations: [
      'The ovary lies swollen at the flower base and protects the ovules inside.',
      'Anthers produce powdery pollen grains at the tip of the filaments.',
      'Amoeba forms two genetically identical daughter cells after cytokinesis.',
    ],
    result:
      'Sexual reproduction in flowers involves pollination and fertilization inside the ovary, whereas Amoeba reproduces asexually by splitting into two equal daughter cells.',
    explanation:
      'Protecting ovules inside the ovary ensures safe embryo development after double fertilization. In contrast, simple unicellular organisms like Amoeba rely on fast binary fission to multiply efficiently in favourable environments.',
    quickSummary: [
      'Stamen = Anther + Filament (male part).',
      'Carpel = Stigma + Style + Ovary (female part).',
      'Post-fertilization: Ovule → Seed, Ovary → Fruit.',
      'Binary fission in Amoeba yields two identical daughter cells.',
    ],
    quiz: [
      {
        id: 'bio3-q1',
        question: 'Which part of a flower develops into a fruit after fertilization?',
        options: ['Petal', 'Sepal', 'Ovary', 'Anther'],
        correctIndex: 2,
        explanation: 'The ovary ripens and grows into the fruit while ovules inside develop into seeds.',
      },
      {
        id: 'bio3-q2',
        question: 'Which structure produces pollen grains?',
        options: ['Stigma', 'Anther', 'Ovule', 'Style'],
        correctIndex: 1,
        explanation: 'The anther is the top part of the male stamen that produces pollen grains.',
      },
      {
        id: 'bio3-q3',
        question: 'In Amoeba binary fission, what divides first?',
        options: ['Cell membrane', 'Cytoplasm', 'Nucleus', 'Pseudopodia'],
        correctIndex: 2,
        explanation: 'First the nucleus elongates and divides into two, and then the cytoplasm splits between them.',
      },
    ],
  },
  {
    id: 'bio-heredity',
    subject: 'biology',
    chapterNumber: 4,
    chapterTitle: 'Heredity',
    title: 'Mendel’s Monohybrid Cross (Punnett Square)',
    shortDescription: 'Cross tall and dwarf pea plant genotypes to calculate exact phenotype and genotype ratios.',
    simId: 'mendel-punnett',
    estimatedMinutes: 8,
    introduction:
      'Gregor Mendel discovered the basic laws of inheritance by crossing pure-breeding pea plants (Pisum sativum) with contrasting traits such as tall (T) and dwarf (t) stems.',
    objective:
      'To determine the genotype and phenotype ratios of offspring produced by crossing different combinations of tall (TT, Tt) and dwarf (tt) pea plants using a Punnett square.',
    apparatus: [
      'Interactive Parent 1 and Parent 2 genotype selector',
      'Live 2×2 Punnett square generator',
      'Offspring pea plant height visualizer',
    ],
    theory: {
      summary:
        'Each trait is controlled by a pair of alleles. The dominant allele (T) masks the expression of the recessive allele (t). A dwarf plant only appears when both alleles are recessive (tt).',
      keyEquation: 'Tt × Tt  →  1 TT : 2 Tt : 1 tt  (3 Tall : 1 Dwarf)',
      keyPoints: [
        'Homozygous genotypes contain identical alleles (TT or tt).',
        'Heterozygous genotypes carry one dominant and one recessive allele (Tt).',
        'Phenotype describes the visible trait (Tall or Dwarf); genotype describes the genetic makeup.',
      ],
    },
    procedure: [
      'First cross pure Tall (TT) with pure Dwarf (tt) to examine the F₁ generation.',
      'Observe that 100% of F₁ plants are heterozygous Tall (Tt).',
      'Now set both parents to Tt × Tt to generate the F₂ generation.',
      'Record the genotype ratio (TT : Tt : tt) and phenotype ratio (Tall : Dwarf).',
      'Test a Tt × tt cross to observe the 1:1 test-cross outcome.',
    ],
    defaultObservations: [
      'Crossing TT × tt produces 4/4 (100%) Tt Tall plants.',
      'Crossing Tt × Tt yields 1 TT, 2 Tt, and 1 tt offspring (3:1 tall to dwarf).',
      'Dwarf phenotype appears only for the homozygous recessive genotype (tt).',
    ],
    result:
      'The F₂ monohybrid cross confirms a phenotypic ratio of 3 Tall : 1 Dwarf and a genotypic ratio of 1 TT : 2 Tt : 1 tt.',
    explanation:
      'According to Mendel’s Law of Segregation, the two alleles in a parent separate randomly during gamete formation. Each gamete carries only one allele, and random fertilization produces the predictable Punnett square probabilities.',
    quickSummary: [
      'Dominant trait (T) expresses in both TT and Tt.',
      'Recessive trait (t) expresses only in tt.',
      'F₁ (TT × tt) → All Tt Tall.',
      'F₂ (Tt × Tt) → Phenotype 3:1, Genotype 1:2:1.',
    ],
    quiz: [
      {
        id: 'bio4-q1',
        question: 'In a monohybrid cross between two heterozygous tall pea plants (Tt × Tt), what is the phenotypic ratio?',
        options: ['1:1', '3:1', '1:2:1', '9:3:3:1'],
        correctIndex: 1,
        explanation: 'Three offspring (TT, Tt, Tt) are tall and one (tt) is dwarf, giving a 3:1 phenotypic ratio.',
      },
      {
        id: 'bio4-q2',
        question: 'Which genotype will produce a dwarf pea plant?',
        options: ['TT', 'Tt', 'tt', 'Both Tt and tt'],
        correctIndex: 2,
        explanation: 'Because dwarfness is recessive, two recessive alleles (tt) are needed to express it.',
      },
      {
        id: 'bio4-q3',
        question: 'What percentage of offspring are heterozygous (Tt) when crossing TT × tt?',
        options: ['25%', '50%', '75%', '100%'],
        correctIndex: 3,
        explanation: 'Every gamete from TT carries T and every gamete from tt carries t, so 100% of offspring are Tt.',
      },
    ],
  },
  {
    id: 'bio-environment',
    subject: 'biology',
    chapterNumber: 5,
    chapterTitle: 'Our Environment',
    title: '10% Energy Law & Biological Magnification',
    shortDescription: 'Adjust producer energy to explore trophic level losses and trace pesticide accumulation up a food chain.',
    simId: 'energy-pyramid',
    estimatedMinutes: 6,
    introduction:
      'Every ecosystem moves energy one-way from the sun through producers to consumers. However, only a small fraction of energy passes from one trophic level to the next.',
    objective:
      'To calculate energy transfer across trophic levels using Lindeman’s 10% Law and observe how non-biodegradable chemicals magnify toward apex predators.',
    apparatus: [
      'Interactive trophic pyramid simulator',
      'Producer energy input slider (kJ)',
      'Biological magnification toxin toggle',
    ],
    theory: {
      summary:
        'Green plants capture roughly 1% of incident sunlight. At each subsequent trophic level, about 90% of available energy is lost as heat or used in life processes, leaving only ~10% for the next level. Non-biodegradable pesticides, however, do not break down and concentrate at higher levels.',
      keyEquation: 'Energy(next level) = 0.10 × Energy(previous level)',
      keyPoints: [
        'Energy flow in a food chain is strictly unidirectional.',
        'Most food chains have only 3 to 4 trophic levels due to rapid energy loss.',
        'Biological magnification causes highest toxin levels in top consumers.',
      ],
    },
    procedure: [
      'Set producer energy to 10,000 kJ and read the energy at T2, T3, and T4.',
      'Slide producer energy to 50,000 kJ and verify the 10% reduction rule.',
      'Enable "Pesticide Runoff" to visualize biological magnification.',
      'Notice how toxin concentration increases sharply from plants to eagles/humans.',
    ],
    defaultObservations: [
      'If producers store 10,000 kJ, primary consumers receive 1,000 kJ, secondary 100 kJ, and tertiary 10 kJ.',
      'Unlike energy, non-biodegradable pollutants increase in concentration at higher trophic levels.',
    ],
    result:
      'Only 10% of chemical energy transfers upward per trophic level, while persistent toxins magnify at the top of the food chain.',
    explanation:
      'Respiration, movement, digestion, and heat loss consume nearly 90% of energy at every step. That is why ecosystems support far fewer top predators than green plants. Conversely, fat-soluble pesticides stay stored inside organisms and accumulate with every meal.',
    quickSummary: [
      'Only 10% of energy moves from one trophic level to the next.',
      'Energy flow is unidirectional; it cannot return to lower levels.',
      'Biological magnification concentrates non-biodegradable chemicals in apex consumers.',
    ],
    quiz: [
      {
        id: 'bio5-q1',
        question: 'If producers have 20,000 kJ of energy, how much energy reaches the tertiary consumer (4th trophic level)?',
        options: ['2,000 kJ', '200 kJ', '20 kJ', '2 kJ'],
        correctIndex: 2,
        explanation: 'T1 = 20,000 → T2 = 2,000 → T3 = 200 → T4 = 20 kJ following the 10% rule.',
      },
      {
        id: 'bio5-q2',
        question: 'Which trophic level usually contains the highest concentration of non-biodegradable pesticides?',
        options: ['Producers', 'Primary consumers', 'Secondary consumers', 'Top consumers'],
        correctIndex: 3,
        explanation: 'Through biological magnification, persistent toxins accumulate most in the highest trophic level.',
      },
      {
        id: 'bio5-q3',
        question: 'How does energy move through a food chain?',
        options: ['In a circular loop', 'Unidirectionally upward', 'Both up and down equally', 'Only downward'],
        correctIndex: 1,
        explanation: 'Energy flows in one direction only—from producers to consumers—and cannot be reused by plants.',
      },
    ],
  },
];

export const CHEMISTRY_EXPERIMENTS: ExperimentData[] = [
  {
    id: 'chem-reactions',
    subject: 'chemistry',
    chapterNumber: 1,
    chapterTitle: 'Chemical Reactions and Equations',
    title: 'Interactive Reagent Mixing & Precipitate Bench',
    shortDescription: 'Drag or select chemicals to mix in a virtual test tube and observe true colour changes, precipitates, gases, and balanced equations.',
    simId: 'chemical-reactions',
    estimatedMinutes: 10,
    introduction:
      'Chemical reactions rearrange atoms to produce new substances with distinct properties. Signs of a reaction include colour change, gas evolution, precipitate formation, or temperature change.',
    objective:
      'To perform displacement, double displacement, and acid-metal/carbonate reactions virtually and verify balanced chemical equations with scientifically accurate outcomes.',
    apparatus: [
      'Borosilicate virtual test tube',
      'Labelled reagent bottles (Fe, Cu, Zn, CuSO₄, BaCl₂, Na₂SO₄, HCl, CaCO₃, NaOH, AgNO₃)',
      'Digital temperature sensor',
      'Balanced equation readout board',
    ],
    theory: {
      summary:
        'A more reactive metal displaces a less reactive metal from its aqueous salt solution. In double displacement reactions, two ionic compounds exchange ions to often form an insoluble solid called a precipitate.',
      keyEquation: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
      keyPoints: [
        'BaCl₂ + Na₂SO₄ produces a white insoluble precipitate of BaSO₄.',
        'Zn + HCl evolves hydrogen gas (H₂) vigorously with heat release.',
        'Cu + HCl shows NO reaction because copper is below hydrogen in the reactivity series.',
        'Balanced equations satisfy the Law of Conservation of Mass.',
      ],
    },
    procedure: [
      'Drag (or click) two substances from the reagent shelf into the virtual test tube.',
      'Observe any colour change, precipitate settling, bubbles, or temperature shift.',
      'Try mixing Fe + CuSO₄ (blue to pale green displacement).',
      'Try mixing BaCl₂ + Na₂SO₄ (white BaSO₄ precipitate).',
      'Test Cu + HCl to confirm that unreactive pairings show no chemical reaction.',
    ],
    defaultObservations: [
      'Blue CuSO₄ solution turns pale green when iron is added; reddish-brown Cu deposits.',
      'Mixing BaCl₂ and Na₂SO₄ immediately forms a dense white precipitate of BaSO₄.',
      'Adding Zn to dil. HCl generates brisk effervescence of colourless H₂ gas.',
    ],
    result:
      'Distinct chemical reactions obey reactivity rules and ion exchange principles, accurately displaying balanced equations and real physical evidence.',
    explanation:
      'Iron is more reactive than copper, so it loses electrons and enters solution as pale green Fe²⁺ ions while Cu²⁺ deposits as brown copper. Similarly, barium and sulphate ions combine into insoluble BaSO₄ crystals that settle at the bottom of the test tube.',
    quickSummary: [
      'Displacement: more reactive element replaces less reactive element.',
      'Precipitation: insoluble solid forms during double displacement.',
      'Every balanced equation has equal atoms on both sides.',
    ],
    quiz: [
      {
        id: 'chem1-q1',
        question: 'What colour does blue copper sulphate solution turn when an iron nail is immersed in it?',
        options: ['Colourless', 'Pale green', 'Dark violet', 'Bright orange'],
        correctIndex: 1,
        explanation: 'Iron displaces copper to form pale green iron(II) sulphate (FeSO₄).',
      },
      {
        id: 'chem1-q2',
        question: 'Which white precipitate forms when BaCl₂ reacts with Na₂SO₄?',
        options: ['NaCl', 'BaSO₄', 'NaOH', 'BaCO₃'],
        correctIndex: 1,
        explanation: 'Barium sulphate (BaSO₄) is insoluble in water and settles as a white precipitate.',
      },
      {
        id: 'chem1-q3',
        question: 'Why does copper NOT react with dilute hydrochloric acid (HCl)?',
        options: [
          'Copper is a non-metal',
          'Copper is less reactive than hydrogen',
          'HCl is a weak base',
          'Copper dissolves instantaneously',
        ],
        correctIndex: 1,
        explanation: 'Copper sits below hydrogen in the reactivity series, so it cannot displace hydrogen from dil. HCl.',
      },
    ],
  },
  {
    id: 'chem-acids-bases',
    subject: 'chemistry',
    chapterNumber: 2,
    chapterTitle: 'Acids, Bases and Salts',
    title: 'pH Scale Indicators & Neutralization Lab',
    shortDescription: 'Test household and lab solutions with Litmus, Phenolphthalein, Methyl Orange, and Universal Indicator, then neutralize HCl with NaOH.',
    simId: 'acids-bases-ph',
    estimatedMinutes: 8,
    introduction:
      'Acids release H⁺(aq) ions and taste sour, while bases release OH⁻(aq) ions and feel soapy. Indicators change colour in acidic or basic media so we can safely determine pH without tasting.',
    objective:
      'To determine the pH and nature (acidic, neutral, or basic) of common solutions using four indicators and perform a neutralization reaction.',
    apparatus: [
      'Sample solution selector (HCl, Lemon Juice, Ethanoic Acid, Water, NaHCO₃, NaOH)',
      'Indicator reagent picker (Litmus, Phenolphthalein, Methyl Orange, Universal)',
      'Virtual NaOH titration dropper for HCl neutralization',
    ],
    theory: {
      summary:
        'The pH scale runs from 0 (strongly acidic) to 14 (strongly basic), with 7.0 representing pure neutral water. Combining an acid and a base produces salt and water in a neutralization reaction.',
      keyEquation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)   (pH → 7.0)',
      keyPoints: [
        'Phenolphthalein is colourless in acids/neutral and pink in bases.',
        'Methyl orange turns red in acids and yellow in bases.',
        'Blue litmus turns red in acids; red litmus turns blue in bases.',
      ],
    },
    procedure: [
      'Select each sample solution and test it with Universal Indicator to read its pH.',
      'Switch to Phenolphthalein and observe the stark pink transition for NaOH.',
      'Test acids and bases using Litmus and Methyl Orange.',
      'Open the "Neutralization" mode and add drops of NaOH to HCl until pH reaches 7.0.',
    ],
    defaultObservations: [
      'dil. HCl (pH 1.0) turns blue litmus red and universal indicator bright red.',
      'dil. NaOH (pH 13.0) turns phenolphthalein magenta-pink and universal indicator deep violet.',
      'At exact neutralization, the solution reaches pH 7.0 (green universal indicator).',
    ],
    result:
      'Different chemical indicators accurately identify acidic, neutral, and basic solutions across the pH scale, and HCl + NaOH neutralize to form NaCl and water.',
    explanation:
      'Indicators are weak organic dyes whose molecular structure changes in the presence of excess H⁺ or OH⁻ ions, altering the wavelengths of light they absorb and reflect.',
    quickSummary: [
      'pH < 7: Acidic · pH = 7: Neutral · pH > 7: Basic.',
      'Phenolphthalein → pink in bases, colourless in acids.',
      'Acid + Base → Salt + Water (Neutralization).',
    ],
    quiz: [
      {
        id: 'chem2-q1',
        question: 'What colour does phenolphthalein turn in a strong base like NaOH?',
        options: ['Bright yellow', 'Pink', 'Red', 'Blue'],
        correctIndex: 1,
        explanation: 'Phenolphthalein remains colourless in acidic/neutral solutions and turns pink in basic solutions.',
      },
      {
        id: 'chem2-q2',
        question: 'A solution has a pH of 1.0. Which statement is true?',
        options: ['It is strongly basic', 'It is neutral', 'It is strongly acidic', 'It contains only water'],
        correctIndex: 2,
        explanation: 'Values closer to 0 indicate a very high concentration of H⁺ ions (strong acid).',
      },
      {
        id: 'chem2-q3',
        question: 'What are the products of the neutralization reaction HCl + NaOH?',
        options: ['NaCl and H₂O', 'NaH and ClO', 'Na₂O and H₂', 'NaOH and Cl₂'],
        correctIndex: 0,
        explanation: 'Acid and base react to yield a salt (sodium chloride) and water.',
      },
    ],
  },
  {
    id: 'chem-metals',
    subject: 'chemistry',
    chapterNumber: 3,
    chapterTitle: 'Metals and Non-metals',
    title: 'Reactivity Series & Metal-Acid Hydrogen Test',
    shortDescription: 'Drop Magnesium, Zinc, Iron, and Copper strips into dil. HCl or CuSO₄ to compare bubble speeds, heat rise, and the H₂ pop test.',
    simId: 'metals-reactivity',
    estimatedMinutes: 8,
    introduction:
      'Metals vary dramatically in chemical reactivity. Comparing their reaction speeds with dilute acid and salt solutions allows us to arrange them in a reactivity series.',
    objective:
      'To arrange Mg, Zn, Fe, and Cu in descending order of reactivity by observing reaction vigour with dilute HCl and CuSO₄ solution.',
    apparatus: [
      'Metal samples: Magnesium (Mg), Zinc (Zn), Iron (Fe), Copper (Cu)',
      'Reaction bath selector: dil. HCl or CuSO₄(aq)',
      'Thermometer & burning splint H₂ pop-test tool',
    ],
    theory: {
      summary:
        'More reactive metals lose valence electrons more readily. When placed in dil. HCl, metals above hydrogen displace H₂ gas rapidly accompanied by heat release (exothermic).',
      keyEquation: 'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)↑',
      keyPoints: [
        'Reactivity order: Mg > Zn > Fe > (H) > Cu.',
        'Hydrogen gas burns with a characteristic "pop" sound near a glowing splint.',
        'Copper does not react with dil. HCl at all.',
      ],
    },
    procedure: [
      'Select dil. HCl as the solution.',
      'Drop Mg, Zn, Fe, and Cu one by one into the test tube.',
      'Compare the hydrogen bubble rate and temperature rise for each metal.',
      'Click "Test Gas with Splint" when bubbles appear to check for hydrogen.',
      'Switch the bath to CuSO₄ and test each metal again.',
    ],
    defaultObservations: [
      'Magnesium reacts violently with vigorous bubbles and the largest temperature rise.',
      'Zinc shows brisk bubbling; Iron shows slow steady bubbles.',
      'Copper produces zero bubbles and no temperature change in dil. HCl.',
    ],
    result:
      'The experimental reactivity series from most to least reactive is confirmed as Mg > Zn > Fe > Cu.',
    explanation:
      'Magnesium easily sheds two outer electrons to form Mg²⁺, releasing significant energy. Copper holds its electrons tightly and lies below hydrogen, preventing acid displacement.',
    quickSummary: [
      'Descending reactivity: Mg > Zn > Fe > Cu.',
      'Metal + dilute acid → Salt + H₂ gas (exothermic).',
      'Hydrogen gas is confirmed by the "pop" sound test.',
    ],
    quiz: [
      {
        id: 'chem3-q1',
        question: 'Which of the following metals reacts most vigorously with dilute HCl?',
        options: ['Copper', 'Iron', 'Zinc', 'Magnesium'],
        correctIndex: 3,
        explanation: 'Magnesium lies highest among these four in the reactivity series.',
      },
      {
        id: 'chem3-q2',
        question: 'Which gas produces a "pop" sound when a burning splint is brought near it?',
        options: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Chlorine'],
        correctIndex: 2,
        explanation: 'Hydrogen gas is flammable and combusts rapidly with air, causing a sharp pop.',
      },
      {
        id: 'chem3-q3',
        question: 'Correct descending order of reactivity is:',
        options: ['Cu > Fe > Zn > Mg', 'Mg > Zn > Fe > Cu', 'Zn > Mg > Cu > Fe', 'Fe > Zn > Mg > Cu'],
        correctIndex: 1,
        explanation: 'Magnesium is most reactive, followed by zinc, iron, and unreactive copper.',
      },
    ],
  },
  {
    id: 'chem-carbon',
    subject: 'chemistry',
    chapterNumber: 4,
    chapterTitle: 'Carbon and Its Compounds',
    title: 'Covalent Molecules & Esterification Lab',
    shortDescription: 'Inspect covalent bonding in hydrocarbons and synthesize sweet-smelling ethyl ethanoate ester from ethanol and ethanoic acid.',
    simId: 'carbon-compounds',
    estimatedMinutes: 8,
    introduction:
      'Carbon forms vast numbers of organic compounds through tetravalency and catenation (forming strong covalent chains and rings with itself and other elements).',
    objective:
      'To distinguish single, double, and triple covalent bonds in common carbon compounds and perform the esterification reaction between ethanol and ethanoic acid.',
    apparatus: [
      'Interactive covalent bond viewer (CH₄, C₂H₆, C₂H₄, C₂H₂, C₂H₅OH, CH₃COOH)',
      'Water bath heater',
      'Ethanol, ethanoic acid, and conc. H₂SO₄ catalyst controls',
    ],
    theory: {
      summary:
        'Saturated hydrocarbons (alkanes) have only single covalent bonds. Unsaturated hydrocarbons (alkenes, alkynes) contain double or triple bonds. Heating ethanol with ethanoic acid in the presence of concentrated H₂SO₄ yields a fragrant ester.',
      keyEquation: 'CH₃COOH + C₂H₅OH  ⇌[Conc. H₂SO₄, Heat]  CH₃COOC₂H₅ + H₂O',
      keyPoints: [
        'Alkanes: CₙH₂ₙ₊₂ · Alkenes: CₙH₂ₙ · Alkynes: CₙH₂ₙ₋₂.',
        'Conc. H₂SO₄ acts as a dehydrating agent and catalyst in esterification.',
        'Esters are widely used in perfumes and food flavourings.',
      ],
    },
    procedure: [
      'Browse the covalent molecule gallery to compare single, double, and triple bonds.',
      'Check the molecular formula and functional group of each carbon compound.',
      'Switch to the Esterification bench, add Ethanol, Ethanoic Acid, and conc. H₂SO₄.',
      'Turn on the Water Bath Heater to form sweet-smelling ethyl ethanoate.',
    ],
    defaultObservations: [
      'Methane shares 4 single C–H covalent bonds; Ethene has a C=C double bond; Ethyne has a C≡C triple bond.',
      'Warming ethanol with ethanoic acid and conc. H₂SO₄ creates a fruity-smelling ester layer.',
    ],
    result:
      'Carbon forms saturated and unsaturated covalent compounds via electron sharing, and carboxylic acids react with alcohols to form fragrant esters.',
    explanation:
      'With 4 valence electrons, carbon neither easily loses nor gains 4 electrons; sharing electrons creates stable covalent bonds. In esterification, H₂SO₄ removes water to drive the equilibrium toward ethyl ethanoate.',
    quickSummary: [
      'Carbon exhibits tetravalency and catenation.',
      'Single bond = alkane, double = alkene, triple = alkyne.',
      'Acid + Alcohol → Ester + Water (requires conc. H₂SO₄ & heat).',
    ],
    quiz: [
      {
        id: 'chem4-q1',
        question: 'Which compound contains a triple covalent bond between carbon atoms?',
        options: ['Ethane (C₂H₆)', 'Ethene (C₂H₄)', 'Ethyne (C₂H₂)', 'Methane (CH₄)'],
        correctIndex: 2,
        explanation: 'Ethyne is an alkyne with a C≡C triple covalent bond.',
      },
      {
        id: 'chem4-q2',
        question: 'What is the role of concentrated H₂SO₄ in esterification?',
        options: ['Oxidizing agent only', 'Dehydrating agent and catalyst', 'Colouring dye', 'Neutralizing base'],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ speeds up the reaction and removes water formed during ester synthesis.',
      },
      {
        id: 'chem4-q3',
        question: 'Which functional group is present in ethanoic acid (CH₃COOH)?',
        options: ['Alcohol (-OH)', 'Aldehyde (-CHO)', 'Carboxylic acid (-COOH)', 'Ketone (>C=O)'],
        correctIndex: 2,
        explanation: 'Ethanoic acid contains the -COOH carboxylic acid functional group.',
      },
    ],
  },
];
