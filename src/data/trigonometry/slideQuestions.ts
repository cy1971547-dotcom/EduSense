// ============================================================
// Per-slide preset questions for each lesson section
// Key: `${lessonId}__${sectionIndex}`
// ============================================================

export const SLIDE_PRESET_QUESTIONS: Record<string, string[]> = {
  // what-is-trig
  'what-is-trig__0': [
    'Who invented trigonometry?',
    'What does the word trigonometry mean?',
    'Which Indian mathematician contributed to trigonometry?',
  ],
  'what-is-trig__1': [
    'What is the core idea of trigonometry in simple words?',
    'Why does the angle determine the ratio?',
    'What is a similar triangle?',
  ],
  'what-is-trig__2': [
    'What is the difference between each sub-topic?',
    'Which sub-topic is hardest in Class 10?',
    'How many chapters are in Class 10 trig?',
  ],
  'what-is-trig__3': [
    'What is a degree?',
    'How do I measure an angle?',
    'What is the difference between acute and obtuse angle?',
  ],
  'what-is-trig__4': [
    'What should I know before learning trig?',
    'Is Pythagoras theorem needed for trig?',
    'What is fraction arithmetic?',
  ],
  'what-is-trig__5': [
    'What are the common doubts students have?',
    'Do I need to memorize everything?',
  ],
  'what-is-trig__6': [
    'Summarize this lesson for me.',
    'What is the most important thing to remember from this lesson?',
  ],

  // right-triangle-anatomy
  'right-triangle-anatomy__0': [
    'What is the right angle symbol in diagrams?',
    'Can a triangle have two right angles?',
    'What makes the hypotenuse special?',
  ],
  'right-triangle-anatomy__1': [
    'How do I identify the opposite side?',
    'What happens to opposite and adjacent if I change the angle?',
    'Can the adjacent side and hypotenuse be the same?',
  ],
  'right-triangle-anatomy__2': [
    'How do I use the Pythagorean theorem?',
    'What are Pythagorean triples?',
    'How many proofs of Pythagoras exist?',
  ],
  'right-triangle-anatomy__3': [
    'What is a 3-4-5 triangle?',
    'How do I find the missing side?',
    'What is an isosceles right triangle?',
  ],
  'right-triangle-anatomy__4': [
    'What is the distance formula connection to Pythagoras?',
    'What is a 45-45-90 triangle?',
    'What does "converse of Pythagoras" mean?',
  ],
  'right-triangle-anatomy__5': [
    'Can I use Pythagoras in 3D problems?',
    'What is the difference between legs and hypotenuse?',
  ],
  'right-triangle-anatomy__6': [
    'Summarize what I learned about right triangles.',
    'What should I memorize from this lesson?',
  ],

  // pythagoras-theorem
  'pythagoras-theorem__0': [
    'What is a Pythagorean triple?',
    'How do I generate Pythagorean triples?',
    'What are all common Pythagorean triples?',
  ],
  'pythagoras-theorem__1': [
    'What is the converse of Pythagoras theorem?',
    'How do I check if a triangle is right-angled?',
    'What if a² + b² ≠ c²?',
  ],
  'pythagoras-theorem__2': [
    'How is distance formula related to Pythagoras?',
    'Give me an example using the distance formula.',
    'What is the distance between (0,0) and (3,4)?',
  ],
  'pythagoras-theorem__3': [
    'Any common doubts about Pythagoras?',
    'Is (0,0,0) a Pythagorean triple?',
  ],
  'pythagoras-theorem__4': [
    'Summarize the Pythagoras theorem lesson.',
    'What are the key formulas to remember?',
  ],

  // angle-types
  'angle-types__0': [
    'What is an acute angle?',
    'What is the difference between acute and right angle?',
    'Can a triangle have an obtuse angle and still be used in trig?',
  ],
  'angle-types__1': [
    'What is theta (θ)?',
    'What does ∠ABC mean?',
    'What other Greek letters are used for angles?',
  ],
  'angle-types__2': [
    'What is a complementary angle?',
    'What is the difference between complementary and supplementary?',
    'Give me an example of complementary angles.',
  ],
  'angle-types__3': [
    'Summarize what I learned about angles.',
    'Why do complementary angles matter in trig?',
  ],
}

// Fallback preset questions for any slide not explicitly mapped
export function getSlideQuestions(lessonId: string, sectionIndex: number): string[] {
  const key = `${lessonId}__${sectionIndex}`
  return SLIDE_PRESET_QUESTIONS[key] ?? [
    'Explain this concept more simply.',
    'Give me a real-life example of this.',
    'What is the most important thing on this slide?',
  ]
}
