
import { useState } from 'react';

const ANSATZE = [
  {
    id: 'simple',
    icon: '🌿',
    title: 'Simple Molecular Ansatz',
    badge: 'Recommended for beginners',
    badgeColor: 'bg-green-100 text-green-700',
    description: 'Clear beginner ansatz using Ry rotations and a CNOT entanglement gate.',
    steps: ['Ry(θ₁) on qubit 0', 'Ry(θ₂) on qubit 1', 'CNOT(0→1)'],
    circuit: 'q0: ─[Ry(θ₁)]──●──\nq1: ─[Ry(θ₂)]──⊕──',
    good: 'First-time learners, intuitive controls',
    note: null,
  },
  {
    id: 'uccsd',
    icon: '⚗️',
    title: 'UCCSD-Inspired Path',
    badge: 'Chemistry pathway',
    badgeColor: 'bg-purple-100 text-purple-700',
    description: 'Chemistry-inspired learning path that mimics the structure of the UCCSD ansatz.',
    steps: ['Ry(θ₁) on qubit 0', 'Ry(θ₂) on qubit 1', 'CNOT(0→1)'],
    circuit: 'q0: ─[Ry(θ₁)]──●──\nq1: ─[Ry(θ₂)]──⊕──',
    good: 'Chemistry enthusiasts, advanced learners',
    note: 'Educational simplified model — not full UCCSD. Uses the same H₂ circuit for a chemistry-framed experience.',
  },
];

export default function AnsatzSelect({ onSelect }) {
  const [selected, setSelected] = useState('simple');

  return (
    <div className="w-full h-full flex flex-col mountain-sky overflow-auto">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-2xl font-extrabold text-green-900">
              Choose Your Quantum Path
            </div>
            <p className="text-sm text-green-700 mt-1">
              Select an ansatz — the quantum circuit that generates trial states
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANSATZE.map(a => (
              <button
                key={a.id}
                onClick={() => setSelected(a.id)}
                className={`text-left rounded-2xl border-2 p-5 transition-all card-hover ${
                  selected === a.id
                    ? 'border-green-500 bg-white shadow-xl ring-2 ring-green-300'
                    : 'border-gray-200 bg-white/80 shadow-md hover:border-green-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="text-3xl">{a.icon}</div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${a.badgeColor}`}>
                    {a.badge}
                  </span>
                </div>

                <div className="font-bold text-gray-900 text-base mb-1">{a.title}</div>
                <p className="text-sm text-gray-600 mb-3">{a.description}</p>

                {/* Circuit display */}
                <pre className="bg-gray-900 text-green-400 text-xs rounded-lg p-2.5 font-mono leading-relaxed mb-3">
                  {a.circuit}
                </pre>

                {/* Steps */}
                <div className="flex flex-col gap-1 mb-2">
                  {a.steps.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 font-bold flex items-center justify-center flex-shrink-0">
                        {i + 1}
                      </span>
                      {s}
                    </div>
                  ))}
                </div>

                <div className="text-xs text-gray-500 mt-1">
                  <span className="font-semibold">Best for:</span> {a.good}
                </div>

                {a.note && (
                  <div className="mt-2 text-xs text-amber-700 bg-amber-50 rounded-lg p-2 border border-amber-200">
                    ⚠️ {a.note}
                  </div>
                )}

                {selected === a.id && (
                  <div className="mt-3 text-center text-sm font-bold text-green-600">
                    ✓ Selected
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Continue */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => onSelect(selected)}
              className="px-12 py-3 bg-green-600 hover:bg-green-500 text-white font-bold text-base rounded-full shadow-lg transition-all active:scale-95"
            >
              Continue Journey →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
