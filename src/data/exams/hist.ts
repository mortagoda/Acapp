import type { Exam } from '../../types';

const exam: Exam = {
  date: '19 May 2026',
  durationMinutes: 90,
  totalMarks: 100,
  hall: 'D-205',
  instructions:
    'Answer all four questions. For free-response answers, cite specific events, figures, or dates where relevant.',
  questions: [
    {
      id: 'q1',
      kind: 'mcq',
      marks: 20,
      prompt: 'In which year did the French Revolution begin?',
      options: ['1776', '1789', '1804', '1815'],
      answerIndex: 1,
    },
    {
      id: 'q2',
      kind: 'free',
      marks: 25,
      prompt: 'Identify three principal causes of the First World War.',
      modelAnswer:
        'Common answers include: (1) the system of entangling alliances (Triple Entente vs Triple Alliance); (2) militarism and the arms race, especially Anglo-German naval rivalry; (3) imperial and nationalist tensions in the Balkans, ignited by the assassination of Archduke Franz Ferdinand in June 1914. Economic competition and colonial rivalry are also acceptable.',
    },
    {
      id: 'q3',
      kind: 'mcq',
      marks: 25,
      prompt: 'The Industrial Revolution originated primarily in:',
      options: ['France', 'Germany', 'Britain', 'The United States'],
      answerIndex: 2,
    },
    {
      id: 'q4',
      kind: 'free',
      marks: 30,
      prompt:
        'Discuss two factors that contributed to the end of the Cold War.',
      modelAnswer:
        'Acceptable factors include: Gorbachev’s reforms (glasnost and perestroika) and the Soviet Union’s mounting economic stagnation; the 1989 collapse of communist regimes in Eastern Europe culminating in the fall of the Berlin Wall; sustained Western military and economic pressure under Reagan and Thatcher; and arms-control treaties (INF, START) that reduced the cost of confrontation.',
    },
  ],
};

export default exam;
