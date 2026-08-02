// ============================================================
// EduSense — Deep Lesson Definitions
// Each lesson has sections, diagrams, doubts, practice
// ============================================================

export type SectionType =
  | 'heading' | 'subheading' | 'text' | 'formula' | 'example'
  | 'tip' | 'warning' | 'table' | 'diagram' | 'interactive'
  | 'common-doubts' | 'summary'

export interface LessonSection {
  type: SectionType
  title?: string
  content?: string
  label?: string
  diagramId?: string   // maps to SVG diagram components
  tableData?: { headers: string[]; rows: string[][] }
  doubts?: { question: string; answer: string }[]
  formula?: string
  formulaLabel?: string
  interactiveId?: string
}

export interface LessonDef {
  id: string
  subtopicId: string
  number: number
  title: string
  subtitle: string
  estimatedMinutes: number
  sections: LessonSection[]
  practiceQuestionIds: string[]
}

// ─────────────────────────────────────────────────────────────
// SUB-TOPIC 1: Introduction to Trigonometry
// ─────────────────────────────────────────────────────────────

export const LESSON_WHAT_IS_TRIG: LessonDef = {
  id: 'what-is-trig',
  subtopicId: 'intro-right-triangles',
  number: 1,
  title: 'What is Trigonometry?',
  subtitle: 'History, meaning, and why it matters',
  estimatedMinutes: 12,
  practiceQuestionIds: ['bc-e-1', 'bc-e-2'],
  sections: [
    { type: 'heading', content: 'The Story of Trigonometry' },
    {
      type: 'text',
      content: `Trigonometry is one of the most ancient branches of mathematics. The word itself comes from two Greek words: "trigonon" meaning triangle, and "metron" meaning measurement. Put together: the measurement of triangles.

The ancient Egyptians used it to build the pyramids. Greek astronomers like Hipparchus used it to measure the distance to the Moon and Sun. Indian mathematician Aryabhata, in 499 AD, was the first to define the sine function as we use it today — long before European mathematicians.

Today, trigonometry is used in architecture, music theory, physics, computer graphics, navigation, medical imaging (MRI uses Fourier transforms built on trig), and everywhere in engineering.`
    },
    { type: 'diagram', diagramId: 'trig-history-timeline' },
    { type: 'heading', content: 'The Core Idea' },
    {
      type: 'text',
      content: `Here is the fundamental insight that makes trigonometry powerful:

In any right triangle, if you know just ONE angle (other than the right angle), the SHAPE of the triangle is completely fixed. The ratios of any two sides are determined by that angle alone — regardless of how big or small the triangle is.

This means: a tiny triangle with a 30° angle and a giant triangle with a 30° angle have IDENTICAL ratios between their corresponding sides. That's why trigonometric ratios are so useful — they connect angles to proportions universally.`
    },
    { type: 'diagram', diagramId: 'similar-triangles-same-angle' },
    { type: 'heading', content: 'What You Will Learn in This Chapter' },
    {
      type: 'text',
      content: `The Class 10 trigonometry chapter covers six interconnected topics. Think of them as building blocks — each one depends on the previous:`
    },
    {
      type: 'table',
      tableData: {
        headers: ['Sub-Topic', 'Core Question', 'Real Use'],
        rows: [
          ['Right Triangles', 'What are the parts of a right triangle?', 'Foundation for everything'],
          ['Trig Ratios', 'How do angles relate to side lengths?', 'Structural engineering'],
          ['Standard Angles', 'What are the exact values at 0°, 30°, 45°, 60°, 90°?', 'Quick calculations'],
          ['Complementary Angles', 'How do ratios of complementary angles relate?', 'Simplifying expressions'],
          ['Identities', 'What equations hold true for all angles?', 'Proving theorems'],
          ['Applications', 'How do we find heights and distances?', 'Surveying, navigation'],
        ]
      }
    },
    { type: 'heading', content: 'Angle Measurement: Degrees' },
    {
      type: 'text',
      content: `In Class 10, all angles are measured in degrees. A full rotation is 360°. A straight line is 180°. A right angle is 90°.

The angles we care about most in basic trigonometry are between 0° and 90° — the range of acute angles found in right triangles. Every angle in this range has a unique set of trigonometric ratios.`
    },
    { type: 'diagram', diagramId: 'angle-protractor' },
    {
      type: 'tip',
      label: 'Before We Go Further',
      content: `Make sure you are completely comfortable with:
• The Pythagorean theorem (a² + b² = c²)
• Identifying acute, right, and obtuse angles
• Basic fraction arithmetic (you'll be simplifying ratios constantly)

If any of these feel shaky, the next lesson covers them in depth.`
    },
    {
      type: 'common-doubts',
      doubts: [
        {
          question: 'Do I need to know calculus for trigonometry?',
          answer: 'Not at all. Class 10 trigonometry is entirely based on ratios and geometry — no calculus required. Calculus comes much later.'
        },
        {
          question: 'Why do we only study right triangles? What about other triangles?',
          answer: 'Right triangles are the foundation because the Pythagorean theorem gives us a precise relationship between sides. Other triangles can always be split into right triangles. In higher classes you\'ll study the sine rule and cosine rule for any triangle.'
        },
        {
          question: 'Is trigonometry useful in real life or just in exams?',
          answer: 'Extremely useful. Architects use it to calculate roof angles and structural loads. Pilots use it for navigation. Your phone\'s GPS uses trigonometry for positioning. Game developers use it to calculate movement directions. It\'s everywhere.'
        },
        {
          question: 'The chapter seems very long. How should I approach it?',
          answer: 'Take it one sub-topic at a time. Don\'t rush. Each lesson here builds on the previous one. Make sure you understand the ratios before moving to identities, and identities before applications. Rushing causes confusion later.'
        }
      ]
    },
    {
      type: 'summary',
      content: `Trigonometry = measurement of triangles. Its power lies in the fact that angle determines ratio — universally and precisely. We\'ll use this to find unknown sides, unknown angles, heights of towers, and distances across rivers.`
    }
  ]
}

export const LESSON_RIGHT_TRIANGLE_ANATOMY: LessonDef = {
  id: 'right-triangle-anatomy',
  subtopicId: 'intro-right-triangles',
  number: 2,
  title: 'Anatomy of a Right Triangle',
  subtitle: 'Hypotenuse, opposite, adjacent — in depth',
  estimatedMinutes: 15,
  practiceQuestionIds: ['bc-m-1', 'bc-m-2'],
  sections: [
    { type: 'heading', content: 'The Right Angle' },
    {
      type: 'text',
      content: `A right triangle has exactly one angle equal to 90°. This right angle is always marked with a small square symbol (□) in diagrams. It is the defining feature of the triangle.

The side opposite the right angle is always the longest side. It has a special name: the hypotenuse (from Greek "hypoteinousa" meaning "stretching under"). The other two sides are called legs.`
    },
    { type: 'diagram', diagramId: 'right-triangle-labeled' },
    { type: 'heading', content: 'Naming the Sides' },
    {
      type: 'text',
      content: `Here is the most important concept in this lesson: the names "opposite" and "adjacent" are NOT fixed properties of the triangle. They depend on which angle you are currently working with.

Look at angle θ (theta) in the diagram. The three sides are named relative to θ:`
    },
    {
      type: 'table',
      tableData: {
        headers: ['Side Name', 'Definition', 'Trick to Remember'],
        rows: [
          ['Hypotenuse', 'Side opposite the 90° angle — always the longest', 'Never changes — always opposite the right angle'],
          ['Opposite', 'Side directly across from angle θ — not touching θ', '"Opposite" = across from θ'],
          ['Adjacent', 'Side next to angle θ — NOT the hypotenuse', '"Adjacent" = next to, touching θ'],
        ]
      }
    },
    {
      type: 'warning',
      label: 'Common Mistake',
      content: `If you change the angle you are working with, the opposite and adjacent sides SWAP. The hypotenuse stays the same, but what was "opposite" becomes "adjacent" and vice versa.

Always label the sides AFTER choosing your reference angle.`
    },
    { type: 'diagram', diagramId: 'opposite-adjacent-swap' },
    { type: 'heading', content: 'The Pythagorean Theorem — A Deep Look' },
    {
      type: 'text',
      content: `You likely know this: a² + b² = c², where c is the hypotenuse. But where does it come from?

The Pythagorean theorem was known to the Babylonians over 3000 years ago and was proved by Euclid in his Elements around 300 BC. There are over 370 known proofs of this theorem today.

The geometric meaning: if you build a square on each side of a right triangle, the area of the square on the hypotenuse equals the sum of the areas of the other two squares.`
    },
    { type: 'diagram', diagramId: 'pythagoras-geometric-proof' },
    {
      type: 'formula',
      formula: 'a² + b² = c²',
      formulaLabel: 'Pythagorean Theorem — where c is always the hypotenuse'
    },
    {
      type: 'example',
      label: 'Example 1 — Find the hypotenuse',
      content: `A right triangle has legs of 5 cm and 12 cm. Find the hypotenuse.

Solution:
c² = a² + b²
c² = 5² + 12²
c² = 25 + 144 = 169
c = √169 = 13 cm

This is the 5-12-13 Pythagorean triple. Memorize these common triples:
• 3-4-5
• 5-12-13  
• 8-15-17
• 7-24-25

If your sides are multiples of these (e.g., 6-8-10 is 2×(3-4-5)), you can spot the answer instantly.`
    },
    {
      type: 'example',
      label: 'Example 2 — Find a leg',
      content: `The hypotenuse of a right triangle is 25 cm and one leg is 7 cm. Find the other leg.

Solution:
a² + b² = c²
7² + b² = 25²
49 + b² = 625
b² = 576
b = 24 cm

Check: 7² + 24² = 49 + 576 = 625 = 25² ✓`
    },
    {
      type: 'example',
      label: 'Example 3 — Isosceles right triangle',
      content: `A right triangle has both legs equal to length a. What is the hypotenuse?

Solution:
c² = a² + a² = 2a²
c = a√2

This is the 45-45-90 triangle. The hypotenuse is always √2 times each leg.`
    },
    { type: 'interactive', interactiveId: 'pythagoras-calculator' },
    {
      type: 'common-doubts',
      doubts: [
        {
          question: 'Can both legs of a right triangle be equal?',
          answer: 'Yes! This is called an isosceles right triangle. Both acute angles are 45°, and the hypotenuse is leg × √2. This is one of the two special right triangles (the other being the 30-60-90 triangle).'
        },
        {
          question: 'Does the Pythagorean theorem work for non-right triangles?',
          answer: 'No — the theorem a² + b² = c² applies ONLY to right triangles. For acute triangles, a² + b² > c². For obtuse triangles, a² + b² < c². This is actually used to test whether a triangle is right, acute, or obtuse.'
        },
        {
          question: 'How do I know which side is "opposite" vs "adjacent"?',
          answer: 'First, mark the angle you\'re working with (call it θ). The opposite side is the one that doesn\'t touch θ at all — it\'s directly across. The adjacent side touches θ but is not the hypotenuse. The hypotenuse is always across from the right angle.'
        }
      ]
    },
    {
      type: 'summary',
      content: `Right triangle anatomy: hypotenuse (opposite 90°, always longest), opposite (across from your angle), adjacent (next to your angle). Pythagorean theorem: a² + b² = c². Memorize the common triples: 3-4-5, 5-12-13.`
    }
  ]
}
