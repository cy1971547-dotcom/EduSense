// ============================================================
// EduSense — Curriculum Structure
// Classes → Subjects → Chapters
// Only Class 10 → Maths → Trigonometry is fully implemented
// ============================================================

export interface Chapter {
  id: string
  title: string
  description: string
  available: boolean
}

export interface Subject {
  id: string
  title: string
  icon: string
  chapters: Chapter[]
}

export interface ClassLevel {
  id: string
  title: string
  subtitle: string
  subjects: Subject[]
}

export const CURRICULUM: ClassLevel[] = [
  {
    id: 'class-10',
    title: 'Class 10',
    subtitle: 'Secondary School',
    subjects: [
      {
        id: 'maths',
        title: 'Mathematics',
        icon: '📐',
        chapters: [
          { id: 'real-numbers', title: 'Real Numbers', description: 'Euclid\'s lemma, HCF, LCM, irrational numbers', available: false },
          { id: 'polynomials', title: 'Polynomials', description: 'Zeroes, division algorithm, relationship between zeroes and coefficients', available: false },
          { id: 'linear-equations', title: 'Pair of Linear Equations', description: 'Graphical & algebraic methods, consistency', available: false },
          { id: 'quadratic-equations', title: 'Quadratic Equations', description: 'Roots, discriminant, methods of solving', available: false },
          { id: 'arithmetic-progressions', title: 'Arithmetic Progressions', description: 'nth term, sum of n terms', available: false },
          { id: 'triangles', title: 'Triangles', description: 'Similarity, Pythagoras theorem, area', available: false },
          { id: 'coordinate-geometry', title: 'Coordinate Geometry', description: 'Distance formula, section formula, area of triangle', available: false },
          { id: 'trigonometry', title: 'Introduction to Trigonometry', description: 'Ratios, identities, standard values, applications', available: true },
          { id: 'circles', title: 'Circles', description: 'Tangents, number of tangents from a point', available: false },
          { id: 'areas-related-circles', title: 'Areas Related to Circles', description: 'Perimeter and area of sectors, segments', available: false },
          { id: 'surface-areas-volumes', title: 'Surface Areas and Volumes', description: 'Combinations of solids, frustum of a cone', available: false },
          { id: 'statistics', title: 'Statistics', description: 'Mean, median, mode, cumulative frequency', available: false },
          { id: 'probability', title: 'Probability', description: 'Classical approach, simple problems', available: false },
        ],
      },
      {
        id: 'science',
        title: 'Science',
        icon: '🔬',
        chapters: [
          { id: 'chemical-reactions', title: 'Chemical Reactions & Equations', description: 'Types of reactions, balancing equations', available: false },
          { id: 'acids-bases', title: 'Acids, Bases & Salts', description: 'Properties, pH scale, indicators', available: false },
          { id: 'metals-nonmetals', title: 'Metals and Non-metals', description: 'Physical & chemical properties, reactivity series', available: false },
          { id: 'carbon-compounds', title: 'Carbon and its Compounds', description: 'Covalent bonding, functional groups, nomenclature', available: false },
          { id: 'life-processes', title: 'Life Processes', description: 'Nutrition, respiration, transport, excretion', available: false },
          { id: 'control-coordination', title: 'Control and Coordination', description: 'Nervous system, hormones, reflex actions', available: false },
          { id: 'electricity', title: 'Electricity', description: 'Ohm\'s law, resistance, circuits, power', available: false },
          { id: 'magnetic-effects', title: 'Magnetic Effects of Current', description: 'Electromagnets, motors, generators', available: false },
          { id: 'light', title: 'Light – Reflection & Refraction', description: 'Mirrors, lenses, laws of reflection', available: false },
        ],
      },
      {
        id: 'english',
        title: 'English',
        icon: '📖',
        chapters: [
          { id: 'first-flight', title: 'First Flight', description: 'Prose and poetry from the NCERT reader', available: false },
          { id: 'footprints', title: 'Footprints without Feet', description: 'Supplementary reader stories', available: false },
          { id: 'writing-skills', title: 'Writing Skills', description: 'Letters, essays, article writing', available: false },
          { id: 'grammar', title: 'Grammar', description: 'Tenses, active/passive voice, reported speech', available: false },
        ],
      },
      {
        id: 'social-science',
        title: 'Social Science',
        icon: '🌍',
        chapters: [
          { id: 'india-contemporary', title: 'India and the Contemporary World', description: 'Nationalism, industrial revolution, trade', available: false },
          { id: 'contemporary-india', title: 'Contemporary India', description: 'Resources, agriculture, water, minerals', available: false },
          { id: 'democratic-politics', title: 'Democratic Politics', description: 'Power sharing, federalism, democracy', available: false },
          { id: 'economics', title: 'Economics', description: 'Development, sectors of economy, money', available: false },
        ],
      },
    ],
  },
  {
    id: 'class-11',
    title: 'Class 11',
    subtitle: 'Higher Secondary — Year 1',
    subjects: [
      {
        id: 'maths',
        title: 'Mathematics',
        icon: '📐',
        chapters: [
          { id: 'sets', title: 'Sets', description: 'Set theory, Venn diagrams, operations', available: false },
          { id: 'relations-functions', title: 'Relations and Functions', description: 'Domain, range, types of functions', available: false },
          { id: 'trigonometric-functions', title: 'Trigonometric Functions', description: 'Radian measure, graphs, identities', available: false },
          { id: 'complex-numbers', title: 'Complex Numbers', description: 'Argand plane, modulus, argument', available: false },
          { id: 'permutations-combinations', title: 'Permutations & Combinations', description: 'Fundamental principle, nPr, nCr', available: false },
          { id: 'binomial-theorem', title: 'Binomial Theorem', description: 'Expansion, general term, middle term', available: false },
          { id: 'sequences-series', title: 'Sequences and Series', description: 'AP, GP, AM, GM, sum of special series', available: false },
          { id: 'straight-lines', title: 'Straight Lines', description: 'Slope, forms of equations, distance', available: false },
          { id: 'limits-derivatives', title: 'Limits and Derivatives', description: 'Intuitive approach, algebra of limits', available: false },
          { id: 'statistics-11', title: 'Statistics', description: 'Measures of dispersion, variance, SD', available: false },
          { id: 'probability-11', title: 'Probability', description: 'Events, axiomatic approach', available: false },
        ],
      },
      {
        id: 'physics',
        title: 'Physics',
        icon: '⚡',
        chapters: [
          { id: 'physical-world', title: 'Physical World', description: 'Nature of physics, fundamental forces', available: false },
          { id: 'units-measurements', title: 'Units and Measurements', description: 'SI units, significant figures, errors', available: false },
          { id: 'motion-straight-line', title: 'Motion in a Straight Line', description: 'Kinematics, velocity, acceleration', available: false },
          { id: 'laws-of-motion', title: 'Laws of Motion', description: 'Newton\'s laws, friction, circular motion', available: false },
          { id: 'work-energy', title: 'Work, Energy and Power', description: 'Work-energy theorem, conservation', available: false },
          { id: 'gravitation', title: 'Gravitation', description: 'Universal law, escape velocity, satellites', available: false },
          { id: 'thermodynamics', title: 'Thermodynamics', description: 'Laws, heat engines, entropy', available: false },
          { id: 'waves', title: 'Waves', description: 'Transverse & longitudinal, speed, Doppler effect', available: false },
        ],
      },
      {
        id: 'chemistry',
        title: 'Chemistry',
        icon: '⚗️',
        chapters: [
          { id: 'some-basic-concepts', title: 'Some Basic Concepts', description: 'Atomic mass, mole concept, stoichiometry', available: false },
          { id: 'structure-atom', title: 'Structure of Atom', description: 'Bohr model, quantum numbers, orbitals', available: false },
          { id: 'periodic-table', title: 'Classification of Elements', description: 'Modern periodic law, periodicity', available: false },
          { id: 'chemical-bonding', title: 'Chemical Bonding', description: 'Ionic, covalent, VSEPR, hybridisation', available: false },
          { id: 'equilibrium', title: 'Equilibrium', description: 'Le Chatelier\'s principle, pH, buffer', available: false },
          { id: 'organic-chemistry', title: 'Organic Chemistry Basics', description: 'IUPAC nomenclature, isomerism', available: false },
        ],
      },
    ],
  },
  {
    id: 'class-12',
    title: 'Class 12',
    subtitle: 'Higher Secondary — Year 2',
    subjects: [
      {
        id: 'maths',
        title: 'Mathematics',
        icon: '📐',
        chapters: [
          { id: 'relations-functions-12', title: 'Relations and Functions', description: 'Types, composition, inverse functions', available: false },
          { id: 'inverse-trig', title: 'Inverse Trigonometric Functions', description: 'Domain, range, principal values', available: false },
          { id: 'matrices', title: 'Matrices', description: 'Operations, determinants, adjoint, inverse', available: false },
          { id: 'determinants', title: 'Determinants', description: 'Properties, cofactors, Cramer\'s rule', available: false },
          { id: 'continuity-differentiability', title: 'Continuity and Differentiability', description: 'Chain rule, implicit, logarithmic differentiation', available: false },
          { id: 'applications-derivatives', title: 'Applications of Derivatives', description: 'Maxima, minima, tangents, normals', available: false },
          { id: 'integrals', title: 'Integrals', description: 'Integration techniques, definite integrals', available: false },
          { id: 'differential-equations', title: 'Differential Equations', description: 'Order, degree, variable separable', available: false },
          { id: 'vector-algebra', title: 'Vector Algebra', description: 'Dot product, cross product, projection', available: false },
          { id: '3d-geometry', title: '3D Geometry', description: 'Direction cosines, lines, planes', available: false },
          { id: 'linear-programming', title: 'Linear Programming', description: 'Graphical method, feasible region', available: false },
          { id: 'probability-12', title: 'Probability', description: 'Conditional probability, Bayes theorem, distributions', available: false },
        ],
      },
      {
        id: 'physics',
        title: 'Physics',
        icon: '⚡',
        chapters: [
          { id: 'electric-charges', title: 'Electric Charges and Fields', description: 'Coulomb\'s law, Gauss\'s law', available: false },
          { id: 'electrostatic-potential', title: 'Electrostatic Potential', description: 'Potential, capacitance, energy', available: false },
          { id: 'current-electricity', title: 'Current Electricity', description: 'Drift velocity, Kirchhoff\'s laws', available: false },
          { id: 'magnetism', title: 'Moving Charges and Magnetism', description: 'Biot-Savart law, Ampere\'s law', available: false },
          { id: 'electromagnetic-induction', title: 'Electromagnetic Induction', description: 'Faraday\'s laws, Lenz\'s law, AC generator', available: false },
          { id: 'optics', title: 'Ray Optics', description: 'Refraction, lenses, optical instruments', available: false },
          { id: 'dual-nature', title: 'Dual Nature of Radiation', description: 'Photoelectric effect, de Broglie wavelength', available: false },
          { id: 'atoms', title: 'Atoms and Nuclei', description: 'Rutherford model, nuclear reactions', available: false },
          { id: 'semiconductors', title: 'Semiconductor Electronics', description: 'p-n junction, transistor, logic gates', available: false },
        ],
      },
      {
        id: 'chemistry',
        title: 'Chemistry',
        icon: '⚗️',
        chapters: [
          { id: 'solid-state', title: 'Solid State', description: 'Crystal structures, defects, properties', available: false },
          { id: 'solutions', title: 'Solutions', description: 'Colligative properties, osmosis, Raoult\'s law', available: false },
          { id: 'electrochemistry', title: 'Electrochemistry', description: 'Galvanic cells, Nernst equation, batteries', available: false },
          { id: 'chemical-kinetics', title: 'Chemical Kinetics', description: 'Rate laws, activation energy, Arrhenius equation', available: false },
          { id: 'surface-chemistry', title: 'Surface Chemistry', description: 'Adsorption, catalysis, colloids', available: false },
          { id: 'aldehydes-ketones', title: 'Aldehydes and Ketones', description: 'Nucleophilic addition, oxidation, reduction', available: false },
          { id: 'biomolecules', title: 'Biomolecules', description: 'Carbohydrates, proteins, nucleic acids', available: false },
          { id: 'polymers', title: 'Polymers', description: 'Classification, methods of polymerisation', available: false },
        ],
      },
    ],
  },
]
