
import { cobylaStep, spsaStep, slsqpStep } from '../utils/optimizers.js';

const ANGELS = [
  {
    id: 'cobyla',
    name: 'COBYLA',
    role: 'Safe Mountain Guide',
    emoji: '🛡️',
    desc: 'Good for unknown terrain. Explores nearby points safely.',
    color: 'bg-green-50 border-green-300 hover:bg-green-100',
    btnColor: 'bg-green-600 hover:bg-green-500',
    trailLabel: 'Zig-zag trail',
  },
  {
    id: 'spsa',
    name: 'SPSA',
    role: 'Storm Guide',
    emoji: '🌩️',
    desc: 'Works even in noisy terrain. Random but robust.',
    color: 'bg-purple-50 border-purple-300 hover:bg-purple-100',
    btnColor: 'bg-purple-600 hover:bg-purple-500',
    trailLabel: 'Shaky trail',
  },
  {
    id: 'slsqp',
    name: 'SLSQP',
    role: 'Precision Guide',
    emoji: '🎯',
    desc: 'Fast in clean simulations. Calculates exact slope.',
    color: 'bg-sky-50 border-sky-300 hover:bg-sky-100',
    btnColor: 'bg-sky-600 hover:bg-sky-500',
    trailLabel: 'Smooth trail',
  },
];

export default function AngelHelpers({ theta1, theta2, iteration, onStep, lastMessage }) {
  function handleAngel(id) {
    let result;
    if (id === 'cobyla') result = cobylaStep(theta1, theta2);
    else if (id === 'spsa') result = spsaStep(theta1, theta2, iteration);
    else result = slsqpStep(theta1, theta2);
    onStep(result, id);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs font-bold text-gray-600 uppercase tracking-wide">
        Optimizer Angels
      </div>

      <div className="grid grid-cols-3 gap-2">
        {ANGELS.map(a => (
          <div key={a.id} className={`rounded-xl border p-2.5 transition-colors ${a.color}`}>
            <div className="text-center">
              <div className="text-2xl">{a.emoji}</div>
              <div className="font-bold text-xs mt-0.5">{a.name}</div>
              <div className="text-gray-500 text-xs">{a.role}</div>
              <div className="text-gray-400 text-xs mt-0.5 hidden md:block">{a.desc}</div>
              <div className="text-xs text-gray-400 mt-1 italic">{a.trailLabel}</div>
            </div>
            <button
              onClick={() => handleAngel(a.id)}
              className={`mt-2 w-full py-1.5 ${a.btnColor} text-white text-xs font-bold rounded-lg transition-all active:scale-95`}
            >
              Ask {a.name}
            </button>
          </div>
        ))}
      </div>

      {lastMessage && (
        <div className="bg-white border border-gray-200 rounded-xl p-2.5 text-xs text-gray-600 italic shadow-sm">
          💬 "{lastMessage}"
        </div>
      )}
    </div>
  );
}
