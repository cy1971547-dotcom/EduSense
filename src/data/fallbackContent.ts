import type { Concept, Difficulty } from '@/types'

// ============================================================
// Fallback content when Gemini is unavailable
// ============================================================

export const FALLBACK_HINTS: Record<Concept, Record<Difficulty, string[]>> = {
  'basic-concepts': {
    easy: [
      'In a right triangle, remember the sides relative to the angle: opposite, adjacent, and hypotenuse.',
      'The Pythagorean theorem states: a² + b² = c², where c is the hypotenuse.',
      'The angle sum property: all angles in a triangle add up to 180°.',
    ],
    medium: [
      'Identify the right angle first, then label the sides relative to your angle of interest.',
      'For Pythagorean problems: square the sides, find the missing one, then take the square root.',
      'In a right triangle, the two acute angles are complementary — they sum to 90°.',
    ],
    hard: [
      'Special right triangles have fixed ratios: 45-45-90 has legs in 1:1:√2 ratio.',
      'For 30-60-90 triangles, the sides are in ratio 1:√3:2.',
      'Look for patterns in the side ratios before solving.',
    ],
  },
  'trig-ratios': {
    easy: [
      'SOH-CAH-TOA: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.',
      'Always identify which angle you\'re working with before labeling opposite and adjacent.',
      'The reciprocal ratios are: cosec = 1/sin, sec = 1/cos, cot = 1/tan.',
    ],
    medium: [
      'If you know one trig ratio, you can find all others using the Pythagorean theorem.',
      'cos θ and sin θ are always between -1 and 1 for real angles.',
      'tan θ = sin θ / cos θ — this relationship is very useful for simplification.',
    ],
    hard: [
      'When evaluating expressions with complementary angles, use sin(90°−θ) = cos θ.',
      'cos(90°−θ) = sin θ is equally useful — look for pairs that sum to 90°.',
      'Try to express everything in terms of sin and cos when simplifying.',
    ],
  },
  'standard-values': {
    easy: [
      'Standard angles: 0°, 30°, 45°, 60°, 90°. For sin: 0, 1/2, 1/√2, √3/2, 1.',
      'For cos, the values of sin in reverse order: 1, √3/2, 1/√2, 1/2, 0.',
      'tan 45° = 1. tan 30° = 1/√3. tan 60° = √3.',
    ],
    medium: [
      'Substitute the standard values first, then simplify the resulting arithmetic.',
      'Remember: tan 90° is undefined (division by zero — cos 90° = 0).',
      'Double angle: 2 sin 45° cos 45° = 2 × (1/√2) × (1/√2) = 1.',
    ],
    hard: [
      'Break complex expressions into parts, substitute, then simplify step by step.',
      'Look for complementary angle pairs that simplify using identities.',
      'Express all values as fractions before combining.',
    ],
  },
  identities: {
    easy: [
      'The Pythagorean identity sin²θ + cos²θ = 1 is the foundation of most simplifications.',
      'Reciprocal identities: cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.',
      'Quotient identities: tan θ = sin θ/cos θ and cot θ = cos θ/sin θ.',
    ],
    medium: [
      'When you see (1 − sin²θ), immediately replace it with cos²θ.',
      'Dividing sin²θ + cos²θ = 1 by cos²θ gives tan²θ + 1 = sec²θ.',
      'Dividing by sin²θ gives 1 + cot²θ = cosec²θ.',
    ],
    hard: [
      'For complex expressions, try expressing everything in terms of sin θ and cos θ.',
      'Factor expressions before applying identities — it usually simplifies the work.',
      'When proving an identity, work on the more complex side first.',
    ],
  },
  applications: {
    easy: [
      'Angle of elevation: look up from horizontal. Angle of depression: look down from horizontal.',
      'Always draw a diagram first — label the known and unknown quantities.',
      'Identify which trig ratio connects your known side to the unknown side.',
    ],
    medium: [
      'In height-and-distance problems, the right angle is usually at the base of the vertical object.',
      'Use tan for problems where you have the base (horizontal) distance and need the height.',
      'The angle of elevation from ground equals the angle of depression from the top.',
    ],
    hard: [
      'When there are two observation points, set up two separate equations and solve simultaneously.',
      'Let the height be h and distances be variables, then form a system of equations.',
      'Check your answer by substituting back into both original equations.',
    ],
  },
}

export const FALLBACK_EXPLANATIONS: Record<Concept, string[]> = {
  'basic-concepts': [
    'A right triangle has one 90° angle. The side opposite this right angle is the hypotenuse — always the longest side. The Pythagorean theorem (a² + b² = c²) tells us exactly how the three sides relate.',
    'Angles in a triangle always sum to 180°. In a right triangle, since one angle is 90°, the remaining two angles must sum to 90° — they are called complementary angles.',
  ],
  'trig-ratios': [
    'Trigonometric ratios define the relationship between angles and sides in a right triangle. SOH-CAH-TOA: sin = Opposite/Hypotenuse, cos = Adjacent/Hypotenuse, tan = Opposite/Adjacent.',
    'If you know the value of one trig ratio for an angle, you can determine all other ratios using the Pythagorean identity. The key identity is sin²θ + cos²θ = 1.',
  ],
  'standard-values': [
    'The standard angles are 0°, 30°, 45°, 60°, and 90°. For sin: the values are 0, ½, 1/√2, √3/2, 1. For cos, these values appear in reverse. For tan: 0, 1/√3, 1, √3, undefined.',
    'A helpful trick: for sin of standard angles (0°, 30°, 45°, 60°, 90°), write √0/2, √1/2, √2/2, √3/2, √4/2 — these simplify to 0, ½, 1/√2, √3/2, 1.',
  ],
  identities: [
    'The three Pythagorean identities are: (1) sin²θ + cos²θ = 1, (2) 1 + tan²θ = sec²θ, (3) 1 + cot²θ = cosec²θ. Identities 2 and 3 are derived by dividing identity 1 by cos²θ or sin²θ respectively.',
    'When simplifying trig expressions, a good strategy is to convert everything to sin and cos, apply the fundamental identity sin²θ + cos²θ = 1 where possible, then simplify.',
  ],
  applications: [
    'Height and distance problems use a right triangle model. The "height" is the vertical side (opposite), the "distance" is the horizontal side (adjacent), and the angle of elevation or depression relates them through tan θ = height/distance.',
    'In problems with two positions, draw the full diagram with all distances labeled as variables. Set up one equation per position using the appropriate trig ratio, then solve the system.',
  ],
}

export function getFallbackHint(concept: Concept, difficulty: Difficulty): string {
  const hints = FALLBACK_HINTS[concept][difficulty]
  return hints[Math.floor(Math.random() * hints.length)]
}

export function getFallbackExplanation(concept: Concept): string {
  const explanations = FALLBACK_EXPLANATIONS[concept]
  return explanations[Math.floor(Math.random() * explanations.length)]
}

export function getFallbackExample(concept: Concept): string {
  const examples: Record<Concept, string> = {
    'basic-concepts': 'Example: In a right triangle with legs 3 and 4, the hypotenuse = √(9 + 16) = √25 = 5. This is the classic "3-4-5" right triangle.',
    'trig-ratios': 'Example: In the 3-4-5 triangle, if θ is the angle opposite the side of length 4: sin θ = 4/5, cos θ = 3/5, tan θ = 4/3.',
    'standard-values': 'Example: To find 2sin30° + cos60°: substitute sin30° = ½ and cos60° = ½ → 2(½) + ½ = 1 + ½ = 3/2.',
    'identities': 'Example: Prove sin²θ/(1−cos θ) = 1 + cos θ. Use sin²θ = 1 − cos²θ = (1−cosθ)(1+cosθ). Then (1−cosθ)(1+cosθ)/(1−cosθ) = 1 + cos θ. ✓',
    'applications': 'Example: A 10 m ladder rests against a wall at 60°. Height reached = 10 × sin 60° = 10 × (√3/2) = 5√3 ≈ 8.66 m.',
  }
  return examples[concept]
}
