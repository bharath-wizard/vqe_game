
import { useState, useCallback, useEffect } from 'react';
import { computeEnergy, getProgress, EXACT_GROUND_ENERGY, TREASURE_THRESHOLD } from '../utils/h2Energy.js';
import EnergyLandscape from './EnergyLandscape.jsx';
import ThetaControls   from './ThetaControls.jsx';
import AngelHelpers    from './AngelHelpers.jsx';
import VQELoopPanel    from './VQELoopPanel.jsx';
import HamiltonianPanel from './HamiltonianPanel.jsx';
import HotColdHint     from './HotColdHint.jsx';
import WhyEnergyChanged from './WhyEnergyChanged.jsx';
import TreasureModal   from './TreasureModal.jsx';

const MAX_TRAIL = 60;

export default function GameScreen({ ansatz, onReset, onAnsatz }) {
  const [theta1, setTheta1] = useState(0.1);
  const [theta2, setTheta2] = useState(0.1);
  const [iteration, setIteration]   = useState(0);
  const [steps, setSteps]           = useState(0);
  const [trail, setTrail]           = useState([{ t1: 0.1, t2: 0.1, trailType: 'start' }]);
  const [prevEnergy, setPrevEnergy] = useState(null);
  const [bestEnergy, setBestEnergy] = useState(null);
  const [lastMessage, setLastMessage] = useState(null);
  const [angelCounts, setAngelCounts] = useState({ cobyla: 0, spsa: 0, slsqp: 0 });
  const [vqeStep, setVqeStep]         = useState('prepare');
  const [showTreasure, setShowTreasure] = useState(false);
  const [treasureShown, setTreasureShown] = useState(false);

  const { energy, terms } = computeEnergy(theta1, theta2);
  const progress = getProgress(energy);

  // Update best energy
  useEffect(() => {
    setBestEnergy(prev => prev === null ? energy : Math.min(prev, energy));
    if (energy <= TREASURE_THRESHOLD && !treasureShown) {
      setTreasureShown(true);
      setTimeout(() => setShowTreasure(true), 300);
    }
  }, [energy]);

  // Animate VQE step highlight
  useEffect(() => {
    const seq = ['prepare', 'measure', 'improve', 'repeat'];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % seq.length;
      setVqeStep(seq[i]);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const applyTheta = useCallback((nt1, nt2, trailType = 'manual') => {
    setPrevEnergy(energy);
    setTheta1(nt1);
    setTheta2(nt2);
    setSteps(s => s + 1);
    setTrail(t => {
      const next = [...t, { t1: nt1, t2: nt2, trailType }];
      return next.length > MAX_TRAIL ? next.slice(next.length - MAX_TRAIL) : next;
    });
  }, [energy]);

  const handleTheta1 = useCallback((v) => applyTheta(v, theta2, 'manual'), [theta2, applyTheta]);
  const handleTheta2 = useCallback((v) => applyTheta(theta1, v, 'manual'), [theta1, applyTheta]);

  const handleAngelStep = useCallback((result, angelId) => {
    applyTheta(result.theta1, result.theta2, result.trailType);
    setLastMessage(result.message);
    setIteration(i => i + 1);
    setAngelCounts(c => ({ ...c, [angelId]: c[angelId] + 1 }));
  }, [applyTheta]);

  const handleReset = () => {
    setTheta1(0.1); setTheta2(0.1);
    setIteration(0); setSteps(0);
    setTrail([{ t1: 0.1, t2: 0.1, trailType: 'start' }]);
    setPrevEnergy(null); setBestEnergy(null);
    setLastMessage(null);
    setAngelCounts({ cobyla: 0, spsa: 0, slsqp: 0 });
    setShowTreasure(false); setTreasureShown(false);
    onReset?.();
  };

  const progressColor = progress < 30 ? '#ef4444' : progress < 60 ? '#f97316' : progress < 80 ? '#eab308' : '#22c55e';

  return (
    <div className="w-full min-h-full mountain-sky">
      {showTreasure && (
        <TreasureModal
          bestEnergy={bestEnergy ?? energy}
          theta1={theta1}
          theta2={theta2}
          steps={steps}
          angelCounts={angelCounts}
          onContinue={() => setShowTreasure(false)}
          onReset={handleReset}
          onAnsatz={onAnsatz}
        />
      )}

      {/* Header */}
      <div className="bg-white/80 backdrop-blur border-b border-green-200 px-4 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-lg font-extrabold text-green-900">VQE Mountain Quest</span>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold capitalize">
            {ansatz === 'uccsd' ? 'UCCSD-Inspired' : 'Simple Ansatz'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-mono">Steps: {steps}</span>
          <button
            onClick={handleReset}
            className="text-xs px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-all"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div className="flex flex-col lg:flex-row gap-3 p-3 max-w-6xl mx-auto">
        {/* LEFT: Landscape + energy stats */}
        <div className="flex-1 flex flex-col gap-3">
          <EnergyLandscape
            theta1={theta1}
            theta2={theta2}
            energy={energy}
            trail={trail}
          />

          {/* Energy readout bar */}
          <div className="bg-white/90 rounded-xl border border-green-200 p-3 shadow-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">Energy Progress</span>
              <span className="text-xs text-gray-500">Target: {EXACT_GROUND_ENERGY.toFixed(4)}</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-1.5">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, background: progressColor }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>High energy</span>
              <span className="font-bold text-green-700">{progress.toFixed(1)}%</span>
              <span>Ground state</span>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-2.5">
              <div className="bg-green-50 rounded-lg p-2 text-center border border-green-100">
                <div className="text-xs text-green-600 font-semibold">Current E</div>
                <div className="font-mono font-bold text-green-800 text-sm">{energy.toFixed(5)}</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
                <div className="text-xs text-blue-600 font-semibold">Best E</div>
                <div className="font-mono font-bold text-blue-800 text-sm">{bestEnergy?.toFixed(5) ?? '—'}</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-2 text-center border border-amber-100">
                <div className="text-xs text-amber-600 font-semibold">θ₁ / θ₂</div>
                <div className="font-mono font-bold text-amber-800 text-xs">{theta1.toFixed(2)} / {theta2.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Hot/Cold hint */}
          <HotColdHint energy={energy} prevEnergy={prevEnergy} />

          {/* Why energy changed */}
          <WhyEnergyChanged energy={energy} prevEnergy={prevEnergy} terms={terms} />
        </div>

        {/* RIGHT: Controls + panels */}
        <div className="w-full lg:w-80 flex flex-col gap-3">
          <ThetaControls
            theta1={theta1}
            theta2={theta2}
            onTheta1Change={handleTheta1}
            onTheta2Change={handleTheta2}
          />

          <AngelHelpers
            theta1={theta1}
            theta2={theta2}
            iteration={iteration}
            onStep={handleAngelStep}
            lastMessage={lastMessage}
          />

          <VQELoopPanel activeStep={vqeStep} />

          <HamiltonianPanel terms={terms} />

          {/* Footnote */}
          <div className="text-xs text-gray-500 bg-white/60 rounded-xl p-2 border border-gray-100 text-center leading-snug">
            This simplified H₂ model teaches the intuition of VQE. Real molecular simulations use larger Hamiltonians and more advanced ansatz circuits.
          </div>
        </div>
      </div>
    </div>
  );
}
