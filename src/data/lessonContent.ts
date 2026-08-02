import type { Concept } from '@/types'

// ============================================================
// EduSense — Guided Lesson Content
// Full explanation + examples for each trigonometry concept
// ============================================================

export interface LessonSection {
  type: 'heading' | 'text' | 'formula' | 'example' | 'tip' | 'visual-table'
  content: string
  label?: string
  rows?: string[][]
  headers?: string[]
}

export interface LessonContent {
  concept: Concept
  title: string
  subtitle: string
  estimatedMinutes: number
  sections: LessonSection[]
}

export const LESSON_CONTENT: Record<Concept, LessonContent> = {
  'basic-concepts': {
    concept: 'basic-concepts',
    title: 'Basic Concepts of Trigonometry',
    subtitle: 'Right triangles, angles, and the Pythagorean theorem',
    estimatedMinutes: 8,
    sections: [
      {
        type: 'heading',
        content: 'What is Trigonometry?',
      },
      {
        type: 'text',
        content: 'Trigonometry is the study of the relationship between the angles and sides of triangles. The word comes from the Greek words "trigonon" (triangle) and "metron" (measure). It is widely used in architecture, navigation, physics, and engineering.',
      },
      {
        type: 'heading',
        content: 'The Right Triangle',
      },
      {
        type: 'text',
        content: 'A right triangle has one angle equal to exactly 90°. This right angle is usually marked with a small square. The three sides have special names depending on their position relative to an angle:',
      },
      {
        type: 'tip',
        label: 'Remember',
        content: '• Hypotenuse — the longest side, always opposite the 90° angle\n• Opposite side — the side directly across from the angle you are working with\n• Adjacent side — the side next to (touching) the angle you are working with, but not the hypotenuse',
      },
      {
        type: 'heading',
        content: 'The Pythagorean Theorem',
      },
      {
        type: 'text',
        content: 'In any right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides.',
      },
      {
        type: 'formula',
        content: 'a² + b² = c²',
        label: 'where c is the hypotenuse and a, b are the other two sides',
      },
      {
        type: 'example',
        label: 'Example 1',
        content: 'A right triangle has legs of length 3 cm and 4 cm. Find the hypotenuse.\n\nSolution:\nc² = 3² + 4² = 9 + 16 = 25\nc = √25 = 5 cm\n\nThis is the famous 3-4-5 right triangle — the most common example in trigonometry.',
      },
      {
        type: 'example',
        label: 'Example 2',
        content: 'In a right triangle, the hypotenuse is 13 cm and one leg is 5 cm. Find the other leg.\n\nSolution:\n5² + b² = 13²\n25 + b² = 169\nb² = 144\nb = 12 cm',
      },
      {
        type: 'heading',
        content: 'Angle Sum Property',
      },
      {
        type: 'text',
        content: 'The sum of all interior angles of any triangle is always 180°. In a right triangle, since one angle is already 90°, the remaining two angles must add up to 90°. Such angles are called complementary angles.',
      },
      {
        type: 'formula',
        content: 'Angle A + Angle B = 90°',
        label: 'In a right triangle (where C = 90°)',
      },
      {
        type: 'tip',
        label: 'Key Takeaway',
        content: 'Before applying any trigonometric ratio, always:\n1. Identify the right angle\n2. Label the hypotenuse (opposite the right angle)\n3. Identify which angle you are working with\n4. Label opposite and adjacent sides relative to that angle',
      },
    ],
  },

  'trig-ratios': {
    concept: 'trig-ratios',
    title: 'Trigonometric Ratios',
    subtitle: 'sin, cos, tan and their reciprocals',
    estimatedMinutes: 10,
    sections: [
      {
        type: 'heading',
        content: 'Defining the Six Ratios',
      },
      {
        type: 'text',
        content: 'For a given angle θ in a right triangle, the six trigonometric ratios relate the angle to the lengths of two sides. The most important three are sine, cosine, and tangent.',
      },
      {
        type: 'tip',
        label: 'SOH-CAH-TOA',
        content: 'This is the most important memory trick in trigonometry:\n\nSOH → Sin = Opposite / Hypotenuse\nCAH → Cos = Adjacent / Hypotenuse\nTOA → Tan = Opposite / Adjacent',
      },
      {
        type: 'formula',
        content: 'sin θ = Opposite / Hypotenuse',
        label: 'Sine',
      },
      {
        type: 'formula',
        content: 'cos θ = Adjacent / Hypotenuse',
        label: 'Cosine',
      },
      {
        type: 'formula',
        content: 'tan θ = Opposite / Adjacent = sin θ / cos θ',
        label: 'Tangent',
      },
      {
        type: 'heading',
        content: 'The Reciprocal Ratios',
      },
      {
        type: 'formula',
        content: 'cosec θ = 1 / sin θ = Hypotenuse / Opposite',
        label: 'Cosecant',
      },
      {
        type: 'formula',
        content: 'sec θ = 1 / cos θ = Hypotenuse / Adjacent',
        label: 'Secant',
      },
      {
        type: 'formula',
        content: 'cot θ = 1 / tan θ = Adjacent / Opposite',
        label: 'Cotangent',
      },
      {
        type: 'example',
        label: 'Example 1',
        content: 'In a right triangle, Opposite = 4, Adjacent = 3, Hypotenuse = 5. Find all six trig ratios for angle θ.\n\nsin θ = 4/5,  cos θ = 3/5,  tan θ = 4/3\ncosec θ = 5/4,  sec θ = 5/3,  cot θ = 3/4',
      },
      {
        type: 'example',
        label: 'Example 2',
        content: 'If sin θ = 5/13 (θ is acute), find cos θ and tan θ.\n\nUsing Pythagorean theorem: Adjacent² = 13² − 5² = 169 − 25 = 144\nAdjacent = 12\n\ncos θ = 12/13\ntan θ = 5/12',
      },
      {
        type: 'heading',
        content: 'Complementary Angles',
      },
      {
        type: 'text',
        content: 'For complementary angles (A + B = 90°), the trig ratios swap in a useful pattern:',
      },
      {
        type: 'formula',
        content: 'sin(90° − θ) = cos θ\ncos(90° − θ) = sin θ\ntan(90° − θ) = cot θ',
        label: 'Complementary angle identities',
      },
      {
        type: 'tip',
        label: 'Why this matters',
        content: 'sin 63° = cos 27° because 63° + 27° = 90°. This is very useful for simplifying expressions in exams.',
      },
    ],
  },

  'standard-values': {
    concept: 'standard-values',
    title: 'Standard Values',
    subtitle: 'Exact trig values at 0°, 30°, 45°, 60°, and 90°',
    estimatedMinutes: 8,
    sections: [
      {
        type: 'heading',
        content: 'Why Standard Angles?',
      },
      {
        type: 'text',
        content: 'For most angles, trig ratios are irrational numbers that require a calculator. But for five special angles — 0°, 30°, 45°, 60°, and 90° — we can derive exact values. These come up constantly in problems.',
      },
      {
        type: 'visual-table',
        content: 'Standard Values Table',
        headers: ['Angle', 'sin', 'cos', 'tan'],
        rows: [
          ['0°', '0', '1', '0'],
          ['30°', '1/2', '√3/2', '1/√3'],
          ['45°', '1/√2', '1/√2', '1'],
          ['60°', '√3/2', '1/2', '√3'],
          ['90°', '1', '0', 'undefined'],
        ],
      },
      {
        type: 'heading',
        content: 'Memory Trick for sin',
      },
      {
        type: 'tip',
        label: 'The √ Pattern',
        content: 'For sin at 0°, 30°, 45°, 60°, 90°, write:\n√0/2, √1/2, √2/2, √3/2, √4/2\n\nSimplify: 0, 1/2, 1/√2, √3/2, 1\n\nFor cos, read this list in reverse.',
      },
      {
        type: 'example',
        label: 'Example 1',
        content: 'Evaluate: 2 sin 30° + cos 60° − tan 45°\n\nSubstitute values:\n= 2 × (1/2) + (1/2) − 1\n= 1 + 0.5 − 1\n= 0.5 = 1/2',
      },
      {
        type: 'example',
        label: 'Example 2',
        content: 'Find the value of: (sin 30° + tan 45°) / (cos 60° + sec 60°)\n\n= (1/2 + 1) / (1/2 + 2)\n= (3/2) / (5/2)\n= 3/5',
      },
      {
        type: 'heading',
        content: 'Why tan 90° is undefined',
      },
      {
        type: 'text',
        content: 'tan θ = sin θ / cos θ. At 90°, cos 90° = 0, so we would be dividing by zero. Division by zero is undefined in mathematics — this is why tan 90° has no value.',
      },
      {
        type: 'tip',
        label: 'Exam Trap',
        content: 'Never write tan 90° = ∞ in your answer. The correct statement is: tan 90° is undefined (or does not exist).',
      },
    ],
  },

  'identities': {
    concept: 'identities',
    title: 'Trigonometric Identities',
    subtitle: 'Pythagorean, reciprocal, and quotient relationships',
    estimatedMinutes: 12,
    sections: [
      {
        type: 'heading',
        content: 'What is a Trigonometric Identity?',
      },
      {
        type: 'text',
        content: 'A trigonometric identity is an equation that is true for all values of the angle. Unlike equations which you solve for a specific angle, identities hold universally. They are used to simplify complex expressions and prove other results.',
      },
      {
        type: 'heading',
        content: 'The Fundamental Pythagorean Identity',
      },
      {
        type: 'text',
        content: 'This is the most important identity. It comes directly from the Pythagorean theorem applied to a unit circle (a circle with radius 1).',
      },
      {
        type: 'formula',
        content: 'sin²θ + cos²θ = 1',
        label: 'Fundamental Pythagorean Identity',
      },
      {
        type: 'text',
        content: 'From this one identity, we can derive two more by dividing through by cos²θ or sin²θ:',
      },
      {
        type: 'formula',
        content: '1 + tan²θ = sec²θ',
        label: 'Divide sin²θ + cos²θ = 1 by cos²θ',
      },
      {
        type: 'formula',
        content: '1 + cot²θ = cosec²θ',
        label: 'Divide sin²θ + cos²θ = 1 by sin²θ',
      },
      {
        type: 'heading',
        content: 'Reciprocal Identities',
      },
      {
        type: 'formula',
        content: 'sin θ × cosec θ = 1\ncos θ × sec θ = 1\ntan θ × cot θ = 1',
        label: 'Each pair multiplies to 1',
      },
      {
        type: 'heading',
        content: 'Quotient Identities',
      },
      {
        type: 'formula',
        content: 'tan θ = sin θ / cos θ\ncot θ = cos θ / sin θ',
        label: 'Quotient relationships',
      },
      {
        type: 'heading',
        content: 'Using Identities to Simplify',
      },
      {
        type: 'example',
        label: 'Example 1',
        content: 'Simplify: (1 − sin²θ) / cos²θ\n\nStep 1: Replace (1 − sin²θ) using identity: 1 − sin²θ = cos²θ\nStep 2: = cos²θ / cos²θ = 1\n\nAnswer: 1',
      },
      {
        type: 'example',
        label: 'Example 2',
        content: 'Prove: (sin θ + cos θ)² + (sin θ − cos θ)² = 2\n\nExpand left side:\n= sin²θ + 2sinθcosθ + cos²θ + sin²θ − 2sinθcosθ + cos²θ\n= (sin²θ + cos²θ) + (sin²θ + cos²θ)\n= 1 + 1 = 2 ✓',
      },
      {
        type: 'tip',
        label: 'Strategy for Proving Identities',
        content: '1. Work on the more complicated side\n2. Convert everything to sin and cos if stuck\n3. Look for (1 − sin²θ) → replace with cos²θ\n4. Look for (1 + tan²θ) → replace with sec²θ\n5. Never move terms from one side to the other',
      },
    ],
  },

  'applications': {
    concept: 'applications',
    title: 'Applications of Trigonometry',
    subtitle: 'Heights, distances, angles of elevation and depression',
    estimatedMinutes: 10,
    sections: [
      {
        type: 'heading',
        content: 'Real-World Use of Trigonometry',
      },
      {
        type: 'text',
        content: 'Trigonometry is used to find heights of buildings, mountains, and towers without physically measuring them. Surveyors, architects, and navigators use these techniques every day.',
      },
      {
        type: 'heading',
        content: 'Angle of Elevation',
      },
      {
        type: 'text',
        content: 'When you look UP at an object from a horizontal line, the angle between the horizontal and your line of sight is called the angle of elevation.',
      },
      {
        type: 'formula',
        content: 'tan(angle of elevation) = Height / Horizontal Distance',
        label: 'Basic height-distance formula',
      },
      {
        type: 'heading',
        content: 'Angle of Depression',
      },
      {
        type: 'text',
        content: 'When you look DOWN at an object from above the horizontal line, the angle between the horizontal and your line of sight is the angle of depression.',
      },
      {
        type: 'tip',
        label: 'Important Fact',
        content: 'The angle of elevation from point A to point B equals the angle of depression from point B to point A. They are alternate interior angles — both equal!',
      },
      {
        type: 'heading',
        content: 'Step-by-Step Method',
      },
      {
        type: 'tip',
        label: 'Always follow these steps',
        content: '1. Draw a clear diagram — label all known values\n2. Identify the right triangle in the diagram\n3. Label: height = opposite side, distance = adjacent side\n4. Choose the correct trig ratio (usually tan)\n5. Set up the equation and solve\n6. Check your answer makes sense',
      },
      {
        type: 'example',
        label: 'Example 1 — Finding Height',
        content: 'A person standing 30 m from a tower observes the top at an angle of elevation of 60°. Find the height of the tower.\n\nDiagram: Right triangle with base = 30 m, angle = 60°, height = h\n\ntan 60° = h / 30\n√3 = h / 30\nh = 30√3 ≈ 51.96 m',
      },
      {
        type: 'example',
        label: 'Example 2 — Two Positions',
        content: 'From the top of a 60 m cliff, the angle of depression to a boat is 30°. How far is the boat from the base of the cliff?\n\nAngle of depression = 30° = angle of elevation from boat\ntan 30° = 60 / d\n1/√3 = 60 / d\nd = 60√3 ≈ 103.9 m',
      },
      {
        type: 'example',
        label: 'Example 3 — Classic Tower Problem',
        content: 'The angle of elevation of a tower from a point is 30°. After walking 20√3 m toward the tower, the elevation becomes 60°. Find the tower height.\n\nLet height = h, initial distance = d\nFrom 1st position: tan 30° = h/d → d = h√3\nFrom 2nd position: tan 60° = h/(d − 20√3) → d − 20√3 = h/√3\n\nSubstituting: h√3 − 20√3 = h/√3\nh(√3 − 1/√3) = 20√3\nh(2/√3) = 20√3\nh = 30 m',
      },
    ],
  },
}
