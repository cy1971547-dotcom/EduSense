import type { Question } from '@/types'

// ============================================================
// EduSense — Curated Question Bank
// Class 10 Mathematics — Trigonometry
// 30 questions across 5 concepts × 3 difficulty levels
// ============================================================

export const ALL_QUESTIONS: Question[] = [
  // ─────────────────────────────────────────────────────────
  // BASIC CONCEPTS
  // ─────────────────────────────────────────────────────────
  {
    id: 'bc-e-1',
    concept: 'basic-concepts',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'In a right-angled triangle, the side opposite to the right angle is called the:',
    options: ['Adjacent side', 'Opposite side', 'Hypotenuse', 'Base'],
    correctAnswer: 'Hypotenuse',
    hint: 'This is the longest side of a right triangle.',
    explanation: 'The hypotenuse is always the side opposite the 90° angle and is the longest side in any right triangle.',
  },
  {
    id: 'bc-e-2',
    concept: 'basic-concepts',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'The sum of angles in any triangle is:',
    options: ['90°', '180°', '270°', '360°'],
    correctAnswer: '180°',
    hint: 'This is a fundamental property of all triangles in Euclidean geometry.',
    explanation: 'The angle sum property states that the sum of all interior angles of a triangle equals 180°.',
  },
  {
    id: 'bc-m-1',
    concept: 'basic-concepts',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'In right triangle ABC with right angle at C, if AB = 13 and BC = 5, what is AC?',
    options: ['8', '10', '12', '14'],
    correctAnswer: '12',
    hint: 'Use the Pythagorean theorem: a² + b² = c², where c is the hypotenuse.',
    explanation: 'By Pythagoras: AC² + BC² = AB² → AC² = 13² − 5² = 169 − 25 = 144, so AC = 12.',
  },
  {
    id: 'bc-m-2',
    concept: 'basic-concepts',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'If one acute angle of a right triangle is 35°, what is the other acute angle?',
    options: ['45°', '55°', '65°', '75°'],
    correctAnswer: '55°',
    hint: 'The two acute angles in a right triangle must sum to 90°.',
    explanation: 'In a right triangle, the two acute angles add up to 90°. So the other angle = 90° − 35° = 55°.',
  },
  {
    id: 'bc-h-1',
    concept: 'basic-concepts',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'In a right triangle, the hypotenuse is √2 times the length of one leg. What type of right triangle is this?',
    options: ['30-60-90 triangle', '45-45-90 isosceles right triangle', '20-70-90 triangle', 'Scalene right triangle'],
    correctAnswer: '45-45-90 isosceles right triangle',
    hint: 'If the two legs are equal, use Pythagoras to find the ratio of hypotenuse to leg.',
    explanation: 'In a 45-45-90 triangle, both legs are equal (say length a). By Pythagoras, hypotenuse = a√2, which is indeed √2 times the leg.',
  },

  // ─────────────────────────────────────────────────────────
  // TRIGONOMETRIC RATIOS
  // ─────────────────────────────────────────────────────────
  {
    id: 'tr-e-1',
    concept: 'trig-ratios',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'In a right triangle, sin θ is defined as:',
    options: [
      'Adjacent / Hypotenuse',
      'Opposite / Hypotenuse',
      'Opposite / Adjacent',
      'Hypotenuse / Opposite',
    ],
    correctAnswer: 'Opposite / Hypotenuse',
    hint: 'Remember SOH-CAH-TOA: Sine = Opposite over Hypotenuse.',
    explanation: 'By definition, sin θ = (length of side opposite to θ) / (length of hypotenuse).',
  },
  {
    id: 'tr-e-2',
    concept: 'trig-ratios',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'Which of the following correctly defines tan θ?',
    options: ['sin θ / cos θ', 'cos θ / sin θ', '1 / sin θ', '1 / cos θ'],
    correctAnswer: 'sin θ / cos θ',
    hint: 'tan θ can be expressed as a ratio of two other basic trig functions.',
    explanation: 'tan θ = Opposite/Adjacent = (Opposite/Hypotenuse) ÷ (Adjacent/Hypotenuse) = sin θ / cos θ.',
  },
  {
    id: 'tr-m-1',
    concept: 'trig-ratios',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'In right triangle PQR with right angle at R, PQ = 17, QR = 8, PR = 15. What is sin P?',
    options: ['8/17', '15/17', '8/15', '17/15'],
    correctAnswer: '8/17',
    hint: 'sin of an angle = opposite side / hypotenuse. Identify which side is opposite to angle P.',
    explanation: 'Angle P is at vertex P. The side opposite to P is QR = 8. The hypotenuse PQ = 17. Therefore sin P = 8/17.',
  },
  {
    id: 'tr-m-2',
    concept: 'trig-ratios',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'If cos θ = 3/5, what is sin θ? (θ is an acute angle)',
    options: ['4/5', '3/4', '5/3', '5/4'],
    correctAnswer: '4/5',
    hint: 'Use the Pythagorean identity: sin²θ + cos²θ = 1.',
    explanation: 'sin²θ = 1 − cos²θ = 1 − 9/25 = 16/25. Since θ is acute, sin θ = 4/5.',
  },
  {
    id: 'tr-h-1',
    concept: 'trig-ratios',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'If tan θ = 12/5, find the value of (sin θ + cos θ).',
    options: ['13/17', '17/13', '7/13', '17/5'],
    correctAnswer: '17/13',
    hint: 'If tan θ = 12/5, construct a right triangle with opposite = 12, adjacent = 5. Find the hypotenuse first.',
    explanation: 'hypotenuse = √(144+25) = √169 = 13. So sin θ = 12/13, cos θ = 5/13. sin θ + cos θ = 17/13.',
  },
  {
    id: 'tr-h-2',
    concept: 'trig-ratios',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'Evaluate: (sin²63° + sin²27°) / (cos²17° + cos²73°)',
    options: ['0', '1', '2', '1/2'],
    correctAnswer: '1',
    hint: 'Use the complementary angle relationships: sin(90°−θ) = cosθ and cos(90°−θ) = sinθ.',
    explanation: 'sin 63° = cos 27°, sin 27° = cos 63°. Numerator = sin²63° + cos²63° = 1. Similarly, cos 17° = sin 73°, denominator = sin²73° + cos²73° = 1. Result = 1/1 = 1.',
  },

  // ─────────────────────────────────────────────────────────
  // STANDARD VALUES
  // ─────────────────────────────────────────────────────────
  {
    id: 'sv-e-1',
    concept: 'standard-values',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'What is the value of sin 30°?',
    options: ['√3/2', '1/2', '1/√2', '0'],
    correctAnswer: '1/2',
    hint: 'Recall the standard values table for 30°.',
    explanation: 'sin 30° = 1/2. This is one of the most important standard values to memorize.',
  },
  {
    id: 'sv-e-2',
    concept: 'standard-values',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'What is the value of cos 0°?',
    options: ['0', '1/2', '1', '√3/2'],
    correctAnswer: '1',
    hint: 'Think about what the cosine ratio means as the angle approaches 0°.',
    explanation: 'cos 0° = 1. As the angle is 0°, the adjacent side equals the hypotenuse, giving a ratio of 1.',
  },
  {
    id: 'sv-m-1',
    concept: 'standard-values',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'Evaluate: 2 sin 45° × cos 45°',
    options: ['1/2', '1/√2', '1', '√2'],
    correctAnswer: '1',
    hint: 'sin 45° = cos 45° = 1/√2. Substitute and simplify.',
    explanation: '2 × (1/√2) × (1/√2) = 2 × 1/2 = 1. Note this also equals sin 90° = 1 (double angle formula).',
  },
  {
    id: 'sv-m-2',
    concept: 'standard-values',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'Which of the following is NOT correct?',
    options: ['sin 60° = √3/2', 'cos 30° = √3/2', 'tan 45° = 1', 'sin 90° = 0'],
    correctAnswer: 'sin 90° = 0',
    hint: 'Check each option against the standard values table.',
    explanation: 'sin 90° = 1, not 0. sin 0° = 0. All other options are correct standard values.',
  },
  {
    id: 'sv-h-3',
    concept: 'standard-values',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'Simplify: (sin 30° + cos 60°) × tan 45°',
    options: ['1/2', '1', '3/2', '2'],
    correctAnswer: '1',
    hint: 'sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.',
    explanation: '(sin 30° + cos 60°) × tan 45° = (1/2 + 1/2) × 1 = 1 × 1 = 1.',
  },
  {
    id: 'sv-h-2',
    concept: 'standard-values',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'The value of (tan 60° / sin 30°) − cos 0° is:',
    options: ['2√3 − 1', '2√3 + 1', '√3', '√3 − 1'],
    correctAnswer: '2√3 − 1',
    hint: 'tan 60° = √3, sin 30° = 1/2, cos 0° = 1.',
    explanation: 'tan 60° / sin 30° = √3 ÷ (1/2) = 2√3. Then 2√3 − cos 0° = 2√3 − 1.',
  },

  // ─────────────────────────────────────────────────────────
  // IDENTITIES
  // ─────────────────────────────────────────────────────────
  {
    id: 'id-e-1',
    concept: 'identities',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'Which of the following is a Pythagorean identity?',
    options: [
      'sin²θ + cos²θ = 2',
      'sin²θ − cos²θ = 1',
      'sin²θ + cos²θ = 1',
      'sin θ × cos θ = 1',
    ],
    correctAnswer: 'sin²θ + cos²θ = 1',
    hint: 'This identity comes directly from the Pythagorean theorem applied to a unit circle.',
    explanation: 'The fundamental Pythagorean identity is sin²θ + cos²θ = 1. It holds for all angles θ.',
  },
  {
    id: 'id-e-2',
    concept: 'identities',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'What is sec θ equal to?',
    options: ['1/sin θ', '1/cos θ', '1/tan θ', 'sin θ/cos θ'],
    correctAnswer: '1/cos θ',
    hint: 'Reciprocal identities: each trig function has a reciprocal. sec is the reciprocal of one of them.',
    explanation: 'sec θ = 1/cos θ. Similarly, cosec θ = 1/sin θ, and cot θ = 1/tan θ.',
  },
  {
    id: 'id-m-1',
    concept: 'identities',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'Simplify: (1 − sin²θ) / cos²θ',
    options: ['sin²θ', 'cos²θ', '1', 'tan²θ'],
    correctAnswer: '1',
    hint: 'Use sin²θ + cos²θ = 1 to replace (1 − sin²θ).',
    explanation: '1 − sin²θ = cos²θ (from Pythagorean identity). So cos²θ/cos²θ = 1.',
  },
  {
    id: 'id-m-2',
    concept: 'identities',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'Which identity correctly relates tan θ and sec θ?',
    options: [
      '1 + tan²θ = sec²θ',
      'tan²θ − 1 = sec²θ',
      '1 − tan²θ = sec²θ',
      'tan²θ + sec²θ = 1',
    ],
    correctAnswer: '1 + tan²θ = sec²θ',
    hint: 'Divide sin²θ + cos²θ = 1 through by cos²θ.',
    explanation: 'Dividing sin²θ + cos²θ = 1 by cos²θ: tan²θ + 1 = sec²θ.',
  },
  {
    id: 'id-h-1',
    concept: 'identities',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'Prove equivalent: (sin θ + cosec θ)² + (cos θ + sec θ)² equals:',
    options: [
      '7 + tan²θ + cot²θ',
      '5 + tan²θ + cot²θ',
      '7 + sin²θ + cos²θ',
      '5 + sec²θ + cosec²θ',
    ],
    correctAnswer: '7 + tan²θ + cot²θ',
    hint: 'Expand both squares and use the identity sin²θ + cos²θ = 1 and cosec²θ = 1 + cot²θ, sec²θ = 1 + tan²θ.',
    explanation: 'Expanding: sin²θ + 2sin θ·cosec θ + cosec²θ + cos²θ + 2cos θ·sec θ + sec²θ = 1 + 2 + (1+cot²θ) + 2 + (1+tan²θ) = 7 + tan²θ + cot²θ.',
  },
  {
    id: 'id-h-2',
    concept: 'identities',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'Simplify: (1 + cot²θ) / (1 + tan²θ) × sin²θ',
    options: ['cos²θ', 'cot²θ', 'sin²θ', '1'],
    correctAnswer: 'cos²θ',
    hint: '1 + cot²θ = cosec²θ and 1 + tan²θ = sec²θ. Rewrite everything in terms of sin and cos.',
    explanation: 'cosec²θ / sec²θ × sin²θ = (1/sin²θ) / (1/cos²θ) × sin²θ = cos²θ/sin²θ × sin²θ = cos²θ.',
  },

  // ─────────────────────────────────────────────────────────
  // APPLICATIONS
  // ─────────────────────────────────────────────────────────
  {
    id: 'ap-e-1',
    concept: 'applications',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'When you look up at an object above the horizontal level, the angle formed is called:',
    options: [
      'Angle of depression',
      'Angle of elevation',
      'Angle of incidence',
      'Vertical angle',
    ],
    correctAnswer: 'Angle of elevation',
    hint: 'Think about which direction your gaze travels — up or down.',
    explanation: 'The angle of elevation is the angle between the horizontal and the line of sight when you look upward at an object.',
  },
  {
    id: 'ap-e-2',
    concept: 'applications',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'A ladder leans against a wall. The foot of the ladder is 6 m from the wall, and the ladder makes a 60° angle with the ground. What trig ratio gives the height of the wall reached by the ladder?',
    options: ['sin 60°', 'cos 60°', 'tan 60°', 'sec 60°'],
    correctAnswer: 'tan 60°',
    hint: 'Sketch the triangle. Which sides do you know and which do you need to find?',
    explanation: 'The foot is 6 m from the wall (adjacent) and we want the height (opposite). tan 60° = opposite/adjacent = height/6.',
  },
  {
    id: 'ap-m-1',
    concept: 'applications',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'A tower casts a shadow of 20 m when the sun\'s elevation is 45°. What is the height of the tower?',
    options: ['10 m', '20 m', '20√2 m', '40 m'],
    correctAnswer: '20 m',
    hint: 'Draw a right triangle: shadow = adjacent = 20, height = opposite. tan 45° = 1.',
    explanation: 'tan 45° = height / shadow length = 1. So height = shadow = 20 m.',
  },
  {
    id: 'ap-m-2',
    concept: 'applications',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'From the top of a cliff 60 m high, the angle of depression to a boat is 30°. How far is the boat from the base of the cliff?',
    options: ['30√3 m', '60√3 m', '60/√3 m', '30 m'],
    correctAnswer: '60√3 m',
    hint: 'The angle of depression from the top equals the angle of elevation from the boat. tan 30° = height/distance.',
    explanation: 'tan 30° = 60/d → d = 60/tan30° = 60 ÷ (1/√3) = 60√3 m ≈ 103.9 m.',
  },
  {
    id: 'ap-h-1',
    concept: 'applications',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'Two poles are 80 m apart. The angles of elevation of their tops from a point between them are 60° and 30°. If the poles are on the same level, the height of the taller pole is:',
    options: ['20√3 m', '30√3 m', '40√3 m', '60 m'],
    correctAnswer: '30√3 m',
    hint: 'Let the observation point divide 80 m into x and (80−x). Set up two equations using tan 60° and tan 30°.',
    explanation: 'Let shorter pole height = h₁, taller = h₂. h₁/x = tan30° = 1/√3. h₂/(80−x) = tan60° = √3. Also h₁/x = 1/√3 → h₁ = x/√3. And h₂/(80−x) = √3 → h₂ = √3(80−x). Using similar triangles and solving x = 20: h₂ = 60√3/2 = 30√3.',
  },
  {
    id: 'ap-h-2',
    concept: 'applications',
    difficulty: 'hard',
    type: 'multiple-choice',
    question: 'A person observes a tower from a point. The angle of elevation is 30°. After walking 20√3 m toward the tower, the angle of elevation becomes 60°. What is the height of the tower?',
    options: ['10 m', '20 m', '30 m', '10√3 m'],
    correctAnswer: '30 m',
    hint: 'Let the height of the tower be h and initial distance be d. Write two tan equations and solve.',
    explanation: 'tan 30° = h/d → d = h√3. tan 60° = h/(d − 20√3) → d − 20√3 = h/√3. Substituting: h√3 − 20√3 = h/√3 → h(√3 − 1/√3) = 20√3 → h(2/√3) = 20√3 → h = 30 m.',
  },
]

// ─── Diagnostic Question Set (10 curated questions, mixed distribution) ────

export const DIAGNOSTIC_QUESTION_IDS: string[] = [
  'bc-e-1',   // basic-concepts easy
  'bc-m-1',   // basic-concepts medium
  'tr-e-1',   // trig-ratios easy
  'tr-m-1',   // trig-ratios medium
  'sv-e-1',   // standard-values easy
  'sv-m-1',   // standard-values medium
  'id-e-1',   // identities easy
  'id-m-1',   // identities medium
  'ap-e-1',   // applications easy
  'ap-m-1',   // applications medium
]

export const DIAGNOSTIC_QUESTIONS: Question[] = DIAGNOSTIC_QUESTION_IDS
  .map(id => ALL_QUESTIONS.find(q => q.id === id)!)
  .filter(Boolean)

// ─── Helper: get questions for a concept and difficulty ────────────────────

export function getQuestions(
  concept: string,
  difficulty: string,
  exclude: string[] = []
): Question[] {
  return ALL_QUESTIONS.filter(
    q => q.concept === concept &&
      q.difficulty === difficulty &&
      !exclude.includes(q.id)
  )
}

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find(q => q.id === id)
}
