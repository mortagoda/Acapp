import type { Exam } from '../../types';

const exam: Exam = {
  date: '18 May 2026',
  durationMinutes: 90,
  totalMarks: 100,
  hall: 'D-301',
  instructions:
    'Answer all four questions. Free-response answers should be supported with brief textual evidence where appropriate.',
  questions: [
    {
      id: 'q1',
      kind: 'mcq',
      marks: 20,
      prompt: 'Who is the author of Mrs Dalloway (1925)?',
      options: ['James Joyce', 'Virginia Woolf', 'T. S. Eliot', 'D. H. Lawrence'],
      answerIndex: 1,
    },
    {
      id: 'q2',
      kind: 'free',
      marks: 25,
      prompt:
        'Define stream of consciousness as a narrative technique and give one example from a 20th-century novel.',
      modelAnswer:
        'Stream of consciousness presents the unbroken, often associative flow of a character’s thought, sensation and memory, frequently without conventional grammar or punctuation. A canonical example is Molly Bloom’s closing soliloquy in Joyce’s Ulysses (1922).',
    },
    {
      id: 'q3',
      kind: 'mcq',
      marks: 25,
      prompt: 'The literary movement most closely associated with the early 20th century is:',
      options: ['Romanticism', 'Realism', 'Modernism', 'Postmodernism'],
      answerIndex: 2,
    },
    {
      id: 'q4',
      kind: 'free',
      marks: 30,
      prompt:
        'Compare the use of narrative voice in Joyce’s Ulysses and Woolf’s To the Lighthouse.',
      modelAnswer:
        'Both novels use free indirect discourse to dissolve the boundary between narrator and character, but Joyce experiments more radically — shifting register and parodying genres episode by episode — whereas Woolf uses a more lyrical, sustained interiority that moves fluidly between consciousnesses, especially in the “Time Passes” section.',
    },
  ],
};

export default exam;
