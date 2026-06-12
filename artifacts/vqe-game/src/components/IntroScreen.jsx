
const STEPS = [
  {
    icon: '⚡',
    title: 'What is VQE?',
    text: 'VQE (Variational Quantum Eigensolver) is an algorithm that finds the lowest energy state of a molecule — the most stable arrangement of its electrons.',
    color: 'bg-sky-50 border-sky-200',
    accent: 'text-sky-600',
  },
  {
    icon: '⛰️',
    title: 'The Mountain Metaphor',
    text: 'Imagine the energy landscape as a mountain range. High peaks = high energy. Deep valleys = low energy. Your goal: find the deepest valley — the ground state.',
    color: 'bg-green-50 border-green-200',
    accent: 'text-green-600',
  },
  {
    icon: '🔄',
    title: 'Theta Values Steer You',
    text: 'A quantum circuit tries different states by rotating qubits with angles θ₁ and θ₂. Changing theta is like steering your explorer across the energy landscape.',
    color: 'bg-amber-50 border-amber-200',
    accent: 'text-amber-600',
  },
  {
    icon: '📉',
    title: 'Lower Energy = Better State',
    text: 'Every time you adjust theta, the circuit measures energy using the H₂ Hamiltonian formula. Lower energy means a more stable quantum state — closer to the real ground state.',
    color: 'bg-purple-50 border-purple-200',
    accent: 'text-purple-600',
  },
  {
    icon: '🧭',
    title: 'Optimizers Help You Navigate',
    text: 'Lost on the mountain? Call an Optimizer Angel! COBYLA, SPSA, and SLSQP each have different strategies for finding downhill paths — just like real VQE algorithms.',
    color: 'bg-rose-50 border-rose-200',
    accent: 'text-rose-600',
  },
];

export default function IntroScreen({ onContinue }) {
  return (
    <div className="w-full h-full flex flex-col overflow-auto mountain-sky">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-3xl font-extrabold text-green-900 mb-1">
              Before You Climb...
            </div>
            <p className="text-green-700 text-sm">A quick 30-second introduction</p>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-3">
            {STEPS.map((step, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3.5 rounded-xl border ${step.color} transition-all`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="text-2xl mt-0.5 flex-shrink-0">{step.icon}</div>
                <div>
                  <div className={`font-bold text-sm ${step.accent}`}>{step.title}</div>
                  <div className="text-sm text-gray-700 mt-0.5 leading-snug">{step.text}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Key insight callout */}
          <div className="mt-4 bg-white/80 backdrop-blur rounded-xl border border-amber-300 p-4 text-center shadow-sm">
            <span className="text-amber-600 font-bold text-base">
              "VQE is just searching for the lowest energy valley."
            </span>
            <p className="text-sm text-gray-600 mt-1">
              By the end of this quest, you'll feel exactly how it works.
            </p>
          </div>

          {/* CTA */}
          <div className="flex justify-center mt-5">
            <button
              onClick={onContinue}
              className="px-10 py-3 bg-green-600 hover:bg-green-500 text-white font-bold text-base rounded-full shadow-lg transition-all active:scale-95"
            >
              Enter Mountain →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
