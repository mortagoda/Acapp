import type { Exam } from '../../types';

const exam: Exam = {
  date: '17 May 2026',
  durationMinutes: 120,
  totalMarks: 100,
  hall: 'A-101',
  instructions:
    'Answer all four questions. Take g = 9.8 m/s² unless otherwise stated. Show working and units.',
  questions: [
    {
      id: 'q1',
      kind: 'mcq',
      marks: 20,
      prompt: 'Which expression gives the SI units of force?',
      options: ['kg · m / s', 'kg · m / s²', 'kg / s²', 'N · m'],
      answerIndex: 1,
    },
    {
      id: 'q2',
      kind: 'free',
      marks: 25,
      prompt:
        'An object is dropped from rest from height h. Use conservation of energy to derive its speed on impact with the ground (ignore air resistance).',
      modelAnswer:
        'Initial energy is purely gravitational potential: U = mgh. Final energy is purely kinetic: K = ½mv². By conservation, mgh = ½mv², so v = √(2gh).',
    },
    {
      id: 'q3',
      kind: 'mcq',
      marks: 25,
      prompt: 'A 2 kg object accelerates at 3 m/s². The net force on it is:',
      options: ['1.5 N', '5 N', '6 N', '9.8 N'],
      answerIndex: 2,
    },
    {
      id: 'q4',
      kind: 'free',
      marks: 30,
      prompt:
        'Derive the period of a simple pendulum for small oscillations.',
      modelAnswer:
        'For a mass m on a string of length L displaced by angle θ, the restoring torque is τ = −mgL sin(θ). For small θ, sin(θ) ≈ θ, giving τ ≈ −mgLθ. With moment of inertia I = mL², Newton’s second law for rotation gives θ̈ = −(g/L)θ — simple harmonic motion with ω = √(g/L). Hence the period is T = 2π/ω = 2π√(L/g).',
    },
  ],
};

export default exam;
