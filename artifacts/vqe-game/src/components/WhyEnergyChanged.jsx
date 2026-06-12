
import { useState } from 'react';

export default function WhyEnergyChanged({ energy, prevEnergy, terms }) {
  const [open, setOpen] = useState(false);
  const changed = prevEnergy !== null && Math.abs(energy - prevEnergy) > 1e-6;

  return (
    <div className="rounded-xl border border-purple-200 bg-purple-50 overflow-hidden text-sm">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-3 py-2 hover:bg-purple-100 transition-colors"
      >
        <span className="font-semibold text-purple-800">
          {changed ? '🔬 Why did energy change?' : '🔬 Energy Formula'}
        </span>
        <span className="text-purple-500 text-xs">{open ? '▲ hide' : '▼ show'}</span>
      </button>

      {open && (
        <div className="px-3 pb-3">
          {changed && (
            <div className="bg-white rounded-lg p-2.5 mb-2 border border-purple-100 text-xs text-gray-700 leading-relaxed">
              <p className="font-semibold text-purple-700 mb-1">What just happened:</p>
              <p>1. Your θ rotation changed the <strong>quantum state</strong> of the circuit.</p>
              <p>2. The H₂ Hamiltonian measured the <strong>expectation values</strong> for each operator.</p>
              <p>3. Those values combined to give a new <strong>total energy</strong>.</p>
              <p className="mt-1 text-green-700 font-medium">
                Lower energy → closer to the ground state → closer to the treasure!
              </p>
            </div>
          )}

          {terms && (
            <div>
              <div className="text-xs font-semibold text-purple-700 mb-1">H₂ Energy Formula:</div>
              <div className="bg-gray-900 text-green-300 text-xs rounded-lg p-2 font-mono mb-2">
                H = c₀I + c₁Z₀ + c₂Z₁ + c₃Z₀Z₁ + c₄X₀X₁
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-purple-100">
                      <th className="text-left px-2 py-1 font-semibold text-purple-800">Term</th>
                      <th className="text-right px-2 py-1 font-semibold text-purple-800">Coeff</th>
                      <th className="text-right px-2 py-1 font-semibold text-purple-800">⟨·⟩</th>
                      <th className="text-right px-2 py-1 font-semibold text-purple-800">Contribution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(terms).map(([name, { coeff, expect, contribution }]) => (
                      <tr key={name} className="border-t border-purple-100 hover:bg-purple-50">
                        <td className="px-2 py-1 font-mono">{name}</td>
                        <td className="px-2 py-1 text-right font-mono text-blue-700">{coeff.toFixed(4)}</td>
                        <td className="px-2 py-1 text-right font-mono">{expect.toFixed(4)}</td>
                        <td className={`px-2 py-1 text-right font-mono font-semibold ${contribution < 0 ? 'text-green-700' : 'text-red-600'}`}>
                          {contribution.toFixed(4)}
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-purple-300 bg-purple-100">
                      <td colSpan={3} className="px-2 py-1 font-bold text-purple-900">Total Energy</td>
                      <td className="px-2 py-1 text-right font-bold font-mono text-green-800">
                        {energy.toFixed(6)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
