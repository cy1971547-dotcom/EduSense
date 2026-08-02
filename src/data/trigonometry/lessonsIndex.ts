// ============================================================
// EduSense — Lessons Index
// Maps lesson IDs to their definitions
// ============================================================
import { LESSON_WHAT_IS_TRIG, LESSON_RIGHT_TRIANGLE_ANATOMY } from './lessons'
import type { LessonDef } from './lessons'

// Lesson stubs for remaining lessons (full content added per lesson file)
const LESSON_PYTHAGORAS: LessonDef = {
  id: 'pythagoras-theorem',
  subtopicId: 'intro-right-triangles',
  number: 3,
  title: 'Pythagorean Theorem — Deep Dive',
  subtitle: 'Triples, proofs, and applications',
  estimatedMinutes: 15,
  practiceQuestionIds: ['bc-h-1'],
  sections: [
    { type: 'heading', content: 'Pythagorean Triples' },
    { type: 'text', content: 'A Pythagorean triple is a set of three positive integers (a, b, c) such that a² + b² = c². The most famous is (3, 4, 5). Any multiple of a triple is also a triple: (6, 8, 10), (9, 12, 15), etc.\n\nTo generate all triples: pick m > n > 0, then a = m² − n², b = 2mn, c = m² + n².\nExample: m=2, n=1 → a=3, b=4, c=5. m=3, n=2 → a=5, b=12, c=13.' },
    { type: 'diagram', diagramId: 'pythagorean-triples-visual' },
    { type: 'heading', content: 'The Converse' },
    { type: 'text', content: 'If a² + b² = c², then the triangle IS a right triangle. This lets you CHECK whether three given lengths form a right triangle without drawing it.\n\nExample: Are 11, 60, 61 the sides of a right triangle?\n11² + 60² = 121 + 3600 = 3721 = 61² ✓  Yes!' },
    { type: 'heading', content: 'Distance Formula Connection' },
    { type: 'text', content: 'The distance formula you learned in coordinate geometry is just Pythagoras in disguise:\n\ndistance = √[(x₂−x₁)² + (y₂−y₁)²]\n\nThe horizontal difference (x₂−x₁) is one leg, the vertical difference (y₂−y₁) is the other leg, and the distance is the hypotenuse.' },
    { type: 'formula', formula: 'd = √[(x₂−x₁)² + (y₂−y₁)²]', formulaLabel: 'Distance formula — Pythagoras in coordinate form' },
    { type: 'common-doubts', doubts: [
      { question: 'Is (0, 0, 0) a Pythagorean triple?', answer: 'Technically 0² + 0² = 0², but by convention Pythagorean triples require positive integers, so no.' },
      { question: 'What is the largest known Pythagorean triple?', answer: 'Infinitely many exist. Computers have found triples with numbers in the billions. The formula m² − n², 2mn, m² + n² generates them all when m > n > 0.' }
    ]},
    { type: 'summary', content: 'Key triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25. The converse: if a² + b² = c², the triangle is right-angled. Distance formula is Pythagoras applied to coordinate geometry.' }
  ]
}

const LESSON_ANGLE_TYPES: LessonDef = {
  id: 'angle-types',
  subtopicId: 'intro-right-triangles',
  number: 4,
  title: 'Angles in Trigonometry',
  subtitle: 'Acute, right, measurement, and notation',
  estimatedMinutes: 10,
  practiceQuestionIds: ['bc-m-2'],
  sections: [
    { type: 'heading', content: 'Types of Angles' },
    { type: 'table', tableData: { headers: ['Type', 'Range', 'Example'], rows: [
      ['Acute', '0° < θ < 90°', '30°, 45°, 60°'],
      ['Right', 'θ = 90°', '90°'],
      ['Obtuse', '90° < θ < 180°', '120°, 150°'],
      ['Straight', 'θ = 180°', '180°'],
      ['Reflex', '180° < θ < 360°', '270°'],
    ]}},
    { type: 'text', content: 'In Class 10 trigonometry, we work exclusively with acute angles (0° to 90°). This is because the trig ratios we define are based on right triangles, which only contain acute angles (plus one right angle).' },
    { type: 'diagram', diagramId: 'angle-types-visual' },
    { type: 'heading', content: 'Angle Notation' },
    { type: 'text', content: 'Angles are typically named using:\n• Greek letters: θ (theta), α (alpha), β (beta), φ (phi)\n• Capital letters matching triangle vertices: angle A, angle B, angle C\n• The ∠ symbol: ∠ABC means the angle at vertex B\n\nIn trigonometry, θ is the most common symbol for a general angle.' },
    { type: 'heading', content: 'Complementary and Supplementary' },
    { type: 'formula', formula: 'Complementary: A + B = 90°\nSupplementary: A + B = 180°', formulaLabel: 'Two key angle relationships' },
    { type: 'text', content: 'Complementary angles are especially important in trigonometry. In a right triangle, the two acute angles are always complementary. This is why sin(90° − θ) = cos θ and cos(90° − θ) = sin θ — a fact we will use extensively.' },
    { type: 'summary', content: 'In Class 10, focus on acute angles (0°–90°). Greek letters θ, α, β name angles. Two acute angles in a right triangle are always complementary (sum to 90°).' }
  ]
}

export const ALL_LESSONS: Record<string, LessonDef> = {
  'what-is-trig': LESSON_WHAT_IS_TRIG,
  'right-triangle-anatomy': LESSON_RIGHT_TRIANGLE_ANATOMY,
  'pythagoras-theorem': LESSON_PYTHAGORAS,
  'angle-types': LESSON_ANGLE_TYPES,
}

export function getLesson(id: string): LessonDef | undefined {
  return ALL_LESSONS[id]
}

export type { LessonDef, LessonSection, SectionType } from './lessons'
