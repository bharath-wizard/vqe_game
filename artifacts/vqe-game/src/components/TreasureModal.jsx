
import { EXACT_GROUND_ENERGY } from '../utils/h2Energy.js';

export default function TreasureModal({ bestEnergy, theta1, theta2, steps, angelCounts, onContinue, onReset, onAnsatz }) {
  const mostUsed = Object.entries(angelCounts).sort((a, b) => b[1] - a[1])[0];
  const accuracy = (((bestEnergy - (-1.0)) / (EXACT_GROUND_ENERGY - (-1.0))) * 100).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-amber-400 to-yellow-300 p-6 text-center relative overflow-hidden">
          {/* Sparkles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute text-yellow-100 text-xl animate-bounce"
              style={{
                left:  `${10 + i * 11}%`,
                top:   `${5 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${0.8 + (i % 3) * 0.3}s`,
              }}
            >✦</div>
          ))}
          <div className="text-5xl mb-2 treasure-glow">🏆</div>
          <h2 className="text-2xl font-extrabold text-amber-900">Treasure Unlocked!</h2>
          <p className="text-amber-800 text-sm mt-1 font-medium">
            You found a low-energy quantum ground state using VQE!
          </p>
        </div>

        {/* Stats */}
        <div className="p-5">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-green-50 rounded-xl p-3 border border-green-200 text-center">
              <div className="text-xs text-green-600 font-semibold">Best Energy</div>
              <div className="text-lg font-bold text-green-800 font-mono">{bestEnergy.toFixed(5)}</div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 border border-blue-200 text-center">
              <div className="text-xs text-blue-600 font-semibold">Exact Ground</div>
              <div className="text-lg font-bold text-blue-800 font-mono">{EXACT_GROUND_ENERGY}</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-3 border border-purple-200 text-center">
              <div className="text-xs text-purple-600 font-semibold">θ₁ / θ₂</div>
              <div className="text-sm font-bold text-purple-800 font-mono">
                {theta1.toFixed(3)} / {theta2.toFixed(3)}
              </div>
            </div>
            <div className="bg-amber-50 rounded-xl p-3 border border-amber-200 text-center">
              <div className="text-xs text-amber-600 font-semibold">Accuracy</div>
              <div className="text-lg font-bold text-amber-800">{accuracy}%</div>
            </div>
          </div>

          <div className="flex gap-3 mb-4">
            <div className="flex-1 bg-gray-50 rounded-xl p-3 border border-gray-200 text-center">
              <div className="text-xs text-gray-500 font-semibold">Steps Taken</div>
              <div className="text-xl font-bold text-gray-700">{steps}</div>
            </div>
            {mostUsed && mostUsed[1] > 0 && (
              <div className="flex-1 bg-gray-50 rounded-xl p-3 border border-gray-200 text-center">
                <div className="text-xs text-gray-500 font-semibold">Favorite Angel</div>
                <div className="text-sm font-bold text-gray-700 capitalize">{mostUsed[0]}</div>
              </div>
            )}
          </div>

          {/* Insight */}
          <div className="bg-gradient-to-r from-green-50 to-sky-50 rounded-xl p-3 border border-green-200 mb-4">
            <p className="text-xs text-gray-700 text-center leading-relaxed">
              <strong className="text-green-700">VQE works by:</strong> preparing a quantum state, measuring energy
              with the Hamiltonian, then improving θ values until energy reaches its minimum.
              You just did exactly that! 🎉
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-2">
            <button
              onClick={onContinue}
              className="w-full py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all active:scale-95"
            >
              Continue Exploring
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onReset}
                className="py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all text-sm"
              >
                Reset Quest
              </button>
              <button
                onClick={onAnsatz}
                className="py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold rounded-xl transition-all text-sm"
              >
                Try Ansatz
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
