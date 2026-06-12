
import { useCallback, useRef } from 'react';

const PI = Math.PI;

// Compass SVG component for a single theta value
function ThetaCompass({ label, value, onChange, color }) {
  const size    = 90;
  const cx      = size / 2;
  const cy      = size / 2;
  const r       = 38;
  const needleAngle = value; // radians, 0 = right, CCW

  // Convert radians to SVG angle (SVG: 0 = right, CW positive)
  const svgAngle = -needleAngle; // flip for math convention
  const nx = cx + r * 0.8 * Math.cos(svgAngle);
  const ny = cy + r * 0.8 * Math.sin(-svgAngle);
  const tailX = cx + r * 0.3 * Math.cos(svgAngle + Math.PI);
  const tailY = cy + r * 0.3 * Math.sin(-(svgAngle + Math.PI));

  const isDragging = useRef(false);
  const svgRef     = useRef(null);

  const getAngleFromEvent = useCallback((e) => {
    const svg  = svgRef.current;
    if (!svg) return value;
    const rect = svg.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * size - cx;
    const y = ((clientY - rect.top) / rect.height) * size - cy;
    let angle = Math.atan2(-y, x); // flip y for math convention
    return Math.max(-PI, Math.min(PI, angle));
  }, [value]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    isDragging.current = true;
    onChange(getAngleFromEvent(e));
  };
  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    onChange(getAngleFromEvent(e));
  };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleTouchStart = (e) => {
    e.preventDefault();
    isDragging.current = true;
    onChange(getAngleFromEvent(e));
  };
  const handleTouchMove = (e) => {
    e.preventDefault();
    if (!isDragging.current) return;
    onChange(getAngleFromEvent(e));
  };

  // Cardinal marks
  const cardinals = [
    { angle: 0,         label: '→' },
    { angle: Math.PI/2, label: '↑' },
    { angle: Math.PI,   label: '←' },
    { angle:-Math.PI/2, label: '↓' },
  ];

  const degrees = ((value / PI) * 180).toFixed(1);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-xs font-bold text-gray-700">{label}</div>
      <svg
        ref={svgRef}
        width={size} height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="cursor-grab active:cursor-grabbing touch-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        style={{ userSelect: 'none' }}
      >
        {/* Outer ring */}
        <circle cx={cx} cy={cy} r={r + 4} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Degree ticks */}
        {Array.from({ length: 36 }).map((_, i) => {
          const a = (i / 36) * 2 * Math.PI;
          const isMain = i % 9 === 0;
          const r1 = r + (isMain ? 6 : 3);
          const r2 = r + 2;
          return (
            <line
              key={i}
              x1={cx + r1 * Math.cos(a)} y1={cy - r1 * Math.sin(a)}
              x2={cx + r2 * Math.cos(a)} y2={cy - r2 * Math.sin(a)}
              stroke={isMain ? '#94a3b8' : '#e2e8f0'}
              strokeWidth={isMain ? 1.5 : 0.8}
            />
          );
        })}

        {/* Cardinal labels */}
        {cardinals.map(({ angle, label }) => (
          <text
            key={label}
            x={cx + (r - 8) * Math.cos(angle)}
            y={cy - (r - 8) * Math.sin(angle) + 3}
            textAnchor="middle"
            fontSize="8"
            fill="#64748b"
            fontWeight="bold"
          >
            {label}
          </text>
        ))}

        {/* Inner compass circle */}
        <circle cx={cx} cy={cy} r={r - 2} fill="white" opacity="0.85" />

        {/* Compass rose fill arc: show current angle range */}
        <path
          d={[
            `M ${cx} ${cy}`,
            `L ${cx + (r-4) * Math.cos(0)} ${cy - (r-4) * Math.sin(0)}`,
            `A ${r-4} ${r-4} 0 ${Math.abs(value) > Math.PI/2 ? 1 : 0} ${value < 0 ? 1 : 0}`,
            `${cx + (r-4) * Math.cos(-value)} ${cy - (r-4) * Math.sin(value)}`,
            'Z',
          ].join(' ')}
          fill={color}
          opacity="0.15"
        />

        {/* Needle tail */}
        <line x1={cx} y1={cy} x2={tailX} y2={tailY} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        {/* Needle head */}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={color} strokeWidth="3" strokeLinecap="round" />
        {/* Center dot */}
        <circle cx={cx} cy={cy} r="4" fill={color} />
        <circle cx={cx} cy={cy} r="2" fill="white" />
      </svg>

      {/* Value display */}
      <div className="text-center">
        <div className="font-mono text-sm font-bold" style={{ color }}>{degrees}°</div>
        <div className="text-xs text-gray-500 font-mono">{value.toFixed(3)} rad</div>
      </div>

      {/* Slider fallback */}
      <input
        type="range"
        min={-PI}
        max={PI}
        step={0.01}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full"
        style={{ accentColor: color }}
      />
    </div>
  );
}

export default function ThetaControls({ theta1, theta2, onTheta1Change, onTheta2Change }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm">
      <div className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2 text-center">
        🧭 Mountain Compasses — Steer Your Path
      </div>
      <div className="grid grid-cols-2 gap-4">
        <ThetaCompass
          label="θ₁ (Qubit 0)"
          value={theta1}
          onChange={onTheta1Change}
          color="#16a34a"
        />
        <ThetaCompass
          label="θ₂ (Qubit 1)"
          value={theta2}
          onChange={onTheta2Change}
          color="#2563eb"
        />
      </div>
      <div className="mt-2 text-center text-xs text-gray-400">
        Drag compass or use slider · Range: -π to +π
      </div>
    </div>
  );
}
