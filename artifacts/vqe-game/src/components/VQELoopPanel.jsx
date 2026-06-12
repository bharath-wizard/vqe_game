
import { useState } from 'react';

const STEPS = [
  { id: 'prepare', icon: '🔧', label: 'Prepare Trial State', desc: 'Apply Ry rotations and CNOT to qubits using current θ values.' },
  { id: 'measure', icon: '📏', label: 'Measure Energy',      desc: 'Compute ⟨H⟩ using Pauli expectation values from the H₂ Hamiltonian.' },
  { id: 'improve', icon: '🎯', label: 'Improve Theta',       desc: 'Adjust θ₁ and θ₂ to reduce energy (manually or via an optimizer).' },
  { id: 'repeat',  icon: '🔁', label: 'Repeat',              desc: 'Keep iterating until energy converges to the ground state.' },
];

export default function VQELoopPanel({ activeStep }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border border-sky-200 bg-sky-50 overflow-hidden text-sm">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-3 py-2 hover:bg-sky-100 transition-colors"
      >
        <span className="font-semibold text-sky-800">⚙️ The VQE Loop</span>
        <span className="text-sky-500 text-xs">{open ? '▲ hide' : '▼ show'}</span>
      </button>

      {open && (
        <div className="px-3 pb-3 flex flex-col gap-1.5">
          {STEPS.map((step, i) => {
            const isActive = step.id === activeStep;
            return (
              <div
                key={step.id}
                className={`flex items-start gap-2.5 p-2 rounded-lg border transition-all ${
                  isActive
                    ? 'border-sky-400 bg-sky-200 step-active font-semibold shadow-sm'
                    : 'border-sky-100 bg-white/60'
                }`}
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold text-xs flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <div>
                  <div className={`text-xs ${isActive ? 'text-sky-900 font-bold' : 'text-sky-700 font-medium'}`}>
                    {step.icon} {step.label}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{step.desc}</div>
                </div>
                {isActive && (
                  <div className="ml-auto text-sky-600 text-xs font-bold">← now</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
