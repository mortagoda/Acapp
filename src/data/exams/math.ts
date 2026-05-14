import type { Exam } from '../../types';

const exam: Exam = {
  date: '15 May 2026',
  durationMinutes: 120,
  totalMarks: 100,
  hall: 'B-204',
  instructions:
    'Answer all four questions. Show your working clearly. Calculators are permitted but not required.',
  questions: [
    {
      id: 'q1',
      kind: 'mcq',
      marks: 20,
      prompt:
        'Evaluate the indefinite integral ∫ x · cos(x) dx using integration by parts. Which of the following is correct?',
      options: [
        'x · sin(x) − cos(x) + C',
        'x · sin(x) + cos(x) + C',
        'x² · sin(x) / 2 + C',
        '−x · sin(x) + cos(x) + C',
      ],
      answerIndex: 1,
    },
    {
      id: 'q2',
      kind: 'free',
      marks: 25,
      prompt:
        'Determine whether the series Σ (n = 1 → ∞) 1/n² converges or diverges. Justify your answer.',
      modelAnswer:
        'Converges. By the p-series test with p = 2 > 1, the series Σ 1/n^p converges. (Its exact value is π²/6, the Basel problem result.)',
    },
    {
      id: 'q3',
      kind: 'mcq',
      marks: 25,
      prompt:
        'A region is bounded by y = x² and y = 2x. Which expression gives its area?',
      options: [
        '∫₀² (2x − x²) dx',
        '∫₀² (x² − 2x) dx',
        '∫₀¹ (2x − x²) dx',
        '∫₋₂² (x² + 2x) dx',
      ],
      answerIndex: 0,
    },
    {
      id: 'q4',
      kind: 'free',
      marks: 30,
      prompt:
        'State the Fundamental Theorem of Calculus and outline a proof. Illustrate with one worked example.',
      modelAnswer:
        'If f is continuous on [a, b] and F(x) = ∫ₐˣ f(t) dt, then F is differentiable and F′(x) = f(x); also ∫ₐᵇ f = F(b) − F(a) for any antiderivative F. Proof sketch: use the definition of derivative on F(x), apply the Mean Value Theorem for integrals on [x, x+h], then take h → 0. Example: ∫₀¹ x² dx = [x³/3]₀¹ = 1/3.',
    },
  ],
};

export default exam;
