
import { useState } from 'react';

export default function StartScreen({ onStart }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden mountain-sky select-none">
      {/* SVG mountain landscape */}
      <svg
        viewBox="0 0 800 400"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* Sky gradient */}
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#87CEEB" />
            <stop offset="100%" stopColor="#d4f0c0" />
          </linearGradient>
          <linearGradient id="snowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e0e8ee" />
          </linearGradient>
          <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#6ab04c" />
            <stop offset="100%" stopColor="#3d7a2f" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffde0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
          <filter id="softBlur">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Background sky */}
        <rect width="800" height="400" fill="url(#sky)" />

        {/* Sun glow */}
        <circle cx="680" cy="60" r="70" fill="url(#sunGlow)" />
        <circle cx="680" cy="60" r="28" fill="#fef3c7" />

        {/* Clouds */}
        {[[100,60,1],[250,40,0.8],[460,75,1.1],[620,48,0.9]].map(([cx, cy, s], i) => (
          <g key={i} transform={`translate(${cx},${cy}) scale(${s})`} opacity="0.85">
            <ellipse cx="0"  cy="0" rx="38" ry="14" fill="white" filter="url(#softBlur)" />
            <ellipse cx="22" cy="-6" rx="24" ry="12" fill="white" filter="url(#softBlur)" />
            <ellipse cx="-18" cy="-4" rx="20" ry="10" fill="white" filter="url(#softBlur)" />
          </g>
        ))}

        {/* Far snow peak left */}
        <polygon points="120,300 220,80 320,300" fill="#d0e8ee" opacity="0.7" />
        <polygon points="120,300 220,80 220,180 170,300" fill="#e8f2f8" opacity="0.5" />
        {/* Far snow peak right */}
        <polygon points="500,300 610,60 720,300" fill="#c8e0e8" opacity="0.6" />
        <polygon points="500,300 610,60 610,170 560,300" fill="#e0eef5" opacity="0.5" />

        {/* Mid mountains (green) */}
        <polygon points="0,350 180,160 360,350" fill="#7abf58" />
        <polygon points="0,350 180,160 90,350" fill="#5a9040" />
        <polygon points="280,360 500,130 720,360" fill="#6ab04c" />
        <polygon points="280,360 500,130 390,360" fill="#4a8030" />
        <polygon points="600,380 760,200 900,380" fill="#7abf58" />

        {/* Valley floor */}
        <ellipse cx="400" cy="390" rx="300" ry="60" fill="#4a8c30" />
        <rect x="0" y="350" width="800" height="60" fill="#3d7a28" />

        {/* Treasure chest in valley (glowing) */}
        <g transform="translate(390,330)" className="treasure-glow">
          <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#8B4513" stroke="#5C2D07" strokeWidth="1.5" />
          <rect x="-14" y="-10" width="28" height="10" rx="3" fill="#A0522D" />
          <rect x="-3" y="-4" width="6" height="8" rx="1" fill="#D4AF37" />
          {/* Gold glow */}
          <circle cx="0" cy="0" r="22" fill="rgba(234,179,8,0.15)" />
          {/* Small sparkles */}
          {[[-20,-15],[18,-20],[22,-5]].map(([sx,sy],k) => (
            <polygon key={k} points={`${sx},${sy} ${sx+3},${sy-6} ${sx+6},${sy} ${sx+3},${sy+6}`}
              fill="#fbbf24" opacity="0.8" />
          ))}
        </g>

        {/* Path dots suggesting trail */}
        {[320,340,360,375,388].map((x, i) => (
          <circle key={i} cx={x} cy={350 - i * 3} r="2" fill="rgba(255,255,255,0.5)" />
        ))}
      </svg>

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
        {/* Title card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl px-8 py-5 shadow-xl border border-white/60">
          <div className="text-xs font-semibold tracking-widest text-green-700 uppercase mb-1">
            Educational Quantum Game
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-900 leading-tight">
            VQE Mountain Quest
          </h1>
          <div className="w-16 h-1 bg-amber-400 mx-auto rounded my-2" />
          <p className="text-base md:text-lg text-green-800 font-medium max-w-sm">
            Find the hidden ground-state treasure of the H<sub>2</sub> molecule.
          </p>
        </div>

        {/* Concept pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-1">
          {['Quantum States', 'Energy Landscape', 'VQE Algorithm', 'H₂ Molecule'].map(tag => (
            <span key={tag} className="bg-white/70 backdrop-blur text-green-800 text-xs font-semibold px-3 py-1 rounded-full border border-green-200">
              {tag}
            </span>
          ))}
        </div>

        {/* CTA button */}
        <button
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={onStart}
          className="mt-3 px-10 py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold text-lg rounded-full shadow-lg transition-all duration-200 active:scale-95 border border-green-700"
          style={{ boxShadow: hovered ? '0 8px 30px rgba(34,197,94,0.5)' : '0 4px 16px rgba(0,0,0,0.2)' }}
        >
          Start Quest ⛰️
        </button>

        <p className="text-xs text-green-900/60 mt-1">
          No quantum physics background needed
        </p>
      </div>
    </div>
  );
}
