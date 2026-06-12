
import { useMemo } from 'react';
import { computeEnergy, EXACT_GROUND_ENERGY, TREASURE_THRESHOLD } from '../utils/h2Energy.js';

const W = 380;
const H = 240;

// Map theta space to canvas coords
// theta1 in [-π, π] → x in [20, W-20]
// theta2 in [-π, π] → y in [20, H-30]
function thetaToXY(t1, t2) {
  const x = 20 + ((t1 + Math.PI) / (2 * Math.PI)) * (W - 40);
  const y = 20 + ((t2 + Math.PI) / (2 * Math.PI)) * (H - 50);
  return [x, y];
}

// Build energy-to-height mapping for terrain rendering
// Energy range approx [-1.857, -0.8]
function energyToHeight(e) {
  const minE = EXACT_GROUND_ENERGY;
  const maxE = -0.8;
  const t = Math.max(0, Math.min(1, (e - minE) / (maxE - minE)));
  // 0 = valley (bottom), 1 = peak (top) → terrain height from bottom
  return t;
}

// Generate terrain path (energy contour lines) for SVG
function buildTerrainPaths() {
  const nx = 18;
  const ny = 14;
  const paths = [];

  // Color bands based on energy
  const levels = [
    { e: -1.80, color: '#4ade80', opacity: 0.7 },
    { e: -1.65, color: '#86efac', opacity: 0.6 },
    { e: -1.45, color: '#a3e635', opacity: 0.5 },
    { e: -1.25, color: '#bef264', opacity: 0.45 },
    { e: -1.05, color: '#d4f787', opacity: 0.4 },
    { e: -0.90, color: '#e9d5ff', opacity: 0.35 },
    { e: -0.82, color: '#f0abfc', opacity: 0.3 },
  ];

  levels.forEach(({ e: threshold, color, opacity }) => {
    let d = '';
    // March grid and collect points where energy < threshold
    for (let ix = 0; ix < nx; ix++) {
      for (let iy = 0; iy < ny; iy++) {
        const t1 = -Math.PI + (ix / nx) * 2 * Math.PI;
        const t2 = -Math.PI + (iy / ny) * 2 * Math.PI;
        const e = computeEnergy(t1, t2).energy;
        if (e < threshold) {
          const [px, py] = thetaToXY(t1, t2);
          const cw = (W - 40) / nx;
          const ch = (H - 50) / ny;
          d += `M${px - 1},${py - 1} h${cw + 2} v${ch + 2} h${-(cw + 2)} z `;
        }
      }
    }
    if (d) paths.push({ d, color, opacity });
  });

  return paths;
}

// Build footprint trail points
function getFootprintPositions(trail) {
  return trail.map(pt => ({
    ...pt,
    xy: thetaToXY(pt.t1, pt.t2),
  }));
}

// Optimal theta values (ground state)
const OPTIMAL_T1 =  3.14159; // π
const OPTIMAL_T2 =  0.0;
const [TREASURE_X, TREASURE_Y] = thetaToXY(OPTIMAL_T1, OPTIMAL_T2);

export default function EnergyLandscape({ theta1, theta2, energy, trail }) {
  const terrainPaths = useMemo(() => buildTerrainPaths(), []);
  const footprints   = useMemo(() => getFootprintPositions(trail), [trail]);
  const [explorerX, explorerY] = thetaToXY(theta1, theta2);
  const isUnlocked = energy <= TREASURE_THRESHOLD;

  return (
    <div className="relative rounded-2xl overflow-hidden border border-green-200 shadow-lg bg-green-50">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ display: 'block', maxHeight: '240px' }}
        className="bg-gradient-to-b from-sky-200 via-green-200 to-green-400"
      >
        <defs>
          <radialGradient id="valleyGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#86efac" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#86efac" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="treasureAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Base terrain color */}
        <rect width={W} height={H} fill="#6ab04c" opacity="0.4" />

        {/* Energy terrain heatmap */}
        {terrainPaths.map((p, i) => (
          <path key={i} d={p.d} fill={p.color} opacity={p.opacity} />
        ))}

        {/* Valley glow at optimum */}
        <ellipse cx={TREASURE_X} cy={TREASURE_Y} rx="35" ry="25" fill="url(#valleyGlow)" />

        {/* Grid labels - theta axes */}
        <text x={W / 2} y={H - 4} textAnchor="middle" fontSize="8" fill="#374151" opacity="0.7">θ₁</text>
        <text x="8" y={H / 2} textAnchor="middle" fontSize="8" fill="#374151" opacity="0.7" transform={`rotate(-90, 8, ${H / 2})`}>θ₂</text>

        {/* Axis markers */}
        {[-Math.PI, 0, Math.PI].map(v => {
          const [x] = thetaToXY(v, 0);
          const label = v === 0 ? '0' : v > 0 ? 'π' : '-π';
          return (
            <text key={v} x={x} y={H - 4} textAnchor="middle" fontSize="7" fill="#374151" opacity="0.6">{label}</text>
          );
        })}

        {/* Footprint trail */}
        {footprints.map((fp, i) => {
          const color = fp.trailType === 'smooth' ? '#3b82f6'
                      : fp.trailType === 'shaky'  ? '#8b5cf6'
                      : '#f97316';
          return (
            <circle
              key={i}
              cx={fp.xy[0]}
              cy={fp.xy[1]}
              r={i === footprints.length - 1 ? 4 : 3}
              fill={color}
              opacity={0.3 + (i / footprints.length) * 0.5}
              className="footprint"
            />
          );
        })}

        {/* Trail lines */}
        {footprints.length > 1 && (
          <polyline
            points={footprints.map(fp => `${fp.xy[0]},${fp.xy[1]}`).join(' ')}
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.5"
            strokeDasharray="3,2"
          />
        )}

        {/* Treasure chest */}
        <g transform={`translate(${TREASURE_X}, ${TREASURE_Y})`}>
          <circle cx="0" cy="0" r="18" fill="url(#treasureAura)" />
          <rect x="-9" y="-7" width="18" height="13" rx="2" fill={isUnlocked ? '#D4AF37' : '#8B4513'} />
          <rect x="-9" y="-7" width="18" height="6" rx="2" fill={isUnlocked ? '#F0C040' : '#A0522D'} />
          <rect x="-3" y="-3" width="6" height="6" rx="1" fill={isUnlocked ? '#FFD700' : '#D4AF37'} />
          {isUnlocked && (
            <text x="0" y="-12" textAnchor="middle" fontSize="10">✨</text>
          )}
        </g>

        {/* Energy label near treasure */}
        <text x={TREASURE_X + 14} y={TREASURE_Y - 8} fontSize="7" fill="#374151" opacity="0.8" fontWeight="bold">
          {EXACT_GROUND_ENERGY.toFixed(3)}
        </text>

        {/* Explorer marker */}
        <g transform={`translate(${explorerX}, ${explorerY})`} className="explorer-marker" filter="url(#glow)">
          <circle cx="0" cy="0" r="10" fill="rgba(255,255,255,0.4)" />
          <circle cx="0" cy="0" r="7"  fill="#1d4ed8" />
          <text x="0" y="4" textAnchor="middle" fontSize="9">🧑</text>
        </g>

        {/* Energy readout near explorer */}
        <rect x={explorerX + 12} y={explorerY - 14} width="58" height="13" rx="3" fill="rgba(0,0,0,0.6)" />
        <text x={explorerX + 41} y={explorerY - 5} textAnchor="middle" fontSize="8" fill="#4ade80" fontFamily="monospace">
          E={energy.toFixed(4)}
        </text>

        {/* Corner legend */}
        <rect x="4" y="4" width="72" height="26" rx="3" fill="rgba(255,255,255,0.75)" />
        <text x="8" y="13" fontSize="7" fill="#374151" fontWeight="bold">Energy Map</text>
        <circle cx="10" cy="22" r="4" fill="#4ade80" opacity="0.8" />
        <text x="17" y="25" fontSize="6" fill="#374151">Low (valley)</text>
        <circle cx="50" cy="22" r="4" fill="#f0abfc" opacity="0.8" />
        <text x="57" y="25" fontSize="6" fill="#374151">High</text>
      </svg>

      {/* Caption */}
      <div className="px-3 py-1.5 bg-white/70 text-xs text-gray-600 text-center border-t border-green-100">
        θ-space energy landscape · 🧑 Explorer · 🎁 Ground state
      </div>
    </div>
  );
}
