
import { useState } from 'react';

export default function HamiltonianPanel({ terms }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 overflow-hidden text-sm">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-100 transition-colors"
      >
        <span className="font-semibold text-gray-700">🧮 H₂ Energy Formula</span>
        <span className="text-gray-400 text-xs">{open ? '▲ hide' : '▼ show'}</span>
      </button>

      {open && (
        <div className="px-3 pb-3">
          <div className="bg-gray-900 text-green-300 text-xs rounded-lg p-2 font-mono mb-3 leading-relaxed">
            <div>H = c₀I + c₁Z₀ + c₂Z₁ + c₃Z₀Z₁ + c₄X₀X₁</div>
          </div>

          {terms ? (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="text-left px-2 py-1">Term</th>
                    <th className="text-right px-2 py-1">Coefficient</th>
                    <th className="text-right px-2 py-1">⟨Operator⟩</th>
                    <th className="text-right px-2 py-1">Contribution</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(terms).map(([name, { coeff, expect, contribution }]) => (
                    <tr key={name} className="border-t border-gray-200 hover:bg-gray-100">
                      <td className="px-2 py-1.5 font-mono font-bold">{name}</td>
                      <td className="px-2 py-1.5 text-right font-mono text-blue-600">{coeff.toFixed(5)}</td>
                      <td className="px-2 py-1.5 text-right font-mono">{expect.toFixed(5)}</td>
                      <td className={`px-2 py-1.5 text-right font-mono font-semibold ${contribution < 0 ? 'text-green-700' : 'text-red-600'}`}>
                        {contribution.toFixed(5)}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-gray-400 bg-gray-200">
                    <td colSpan={3} className="px-2 py-1.5 font-bold">Total Energy</td>
                    <td className="px-2 py-1.5 text-right font-bold font-mono text-green-800">
                      {Object.values(terms).reduce((s, t) => s + t.contribution, 0).toFixed(6)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-xs text-gray-500">Adjust theta to see live values.</p>
          )}

          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs text-amber-800">
            ℹ️ This simplified H₂ model teaches the intuition of VQE. Real molecular simulations use larger Hamiltonians and more advanced ansatz circuits.
          </div>
        </div>
      )}
    </div>
  );
}
