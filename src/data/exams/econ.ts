import type { Exam } from '../../types';

const exam: Exam = {
  date: '20 May 2026',
  durationMinutes: 90,
  totalMarks: 100,
  hall: 'B-118',
  instructions:
    'Answer all four questions. Diagrams are encouraged where appropriate but not required for full marks.',
  questions: [
    {
      id: 'q1',
      kind: 'mcq',
      marks: 20,
      prompt: 'Price elasticity of demand measures:',
      options: [
        'The change in total revenue from a price increase',
        'The responsiveness of quantity demanded to a change in price',
        'A firm’s profit margin at the prevailing price',
        'The size of consumer surplus at equilibrium',
      ],
      answerIndex: 1,
    },
    {
      id: 'q2',
      kind: 'free',
      marks: 25,
      prompt: 'Define a Nash equilibrium and provide one example.',
      modelAnswer:
        'A Nash equilibrium is a strategy profile in a game where no player can strictly improve their payoff by unilaterally deviating, given the strategies of the others. Classic example: in the prisoner’s dilemma, both players defecting is a Nash equilibrium — neither can do better by switching to cooperate while the other defects.',
    },
    {
      id: 'q3',
      kind: 'mcq',
      marks: 25,
      prompt: 'A defining characteristic of perfect competition is:',
      options: [
        'Significant product differentiation',
        'Many price-taking firms with homogeneous goods',
        'High barriers to entry',
        'A single firm setting prices',
      ],
      answerIndex: 1,
    },
    {
      id: 'q4',
      kind: 'free',
      marks: 30,
      prompt:
        'Explain a negative externality and propose how a Pigouvian tax addresses it.',
      modelAnswer:
        'A negative externality is a cost imposed on third parties not reflected in the market price — e.g., pollution from a factory. The private equilibrium overproduces relative to the social optimum because producers ignore external costs. A Pigouvian tax set equal to the marginal external cost shifts the supply curve up, internalising the externality and aligning private and social marginal costs at the socially optimal quantity.',
    },
  ],
};

export default exam;
