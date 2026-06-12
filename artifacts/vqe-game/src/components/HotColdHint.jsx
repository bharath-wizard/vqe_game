
import { getHotColdStatus, getDirectionHint } from '../utils/h2Energy.js';

export default function HotColdHint({ energy, prevEnergy }) {
  const status    = getHotColdStatus(energy);
  const direction = prevEnergy !== null ? getDirectionHint(prevEnergy, energy) : null;

  const tierBg = {
    burning: 'bg-red-50 border-red-300',
    hot:     'bg-orange-50 border-orange-300',
    warm:    'bg-yellow-50 border-yellow-300',
    cool:    'bg-blue-50 border-blue-300',
    cold:    'bg-cyan-50 border-cyan-300',
  };

  return (
    <div className={`rounded-xl border px-3 py-2 text-sm transition-all ${tierBg[status.tier]}`}>
      <div className="font-semibold" style={{ color: status.color }}>
        {status.label}
      </div>
      {direction && (
        <div className={`text-xs mt-0.5 font-medium ${direction.positive ? 'text-green-700' : 'text-red-600'}`}>
          {direction.label}
        </div>
      )}
    </div>
  );
}
