
// VQE Optimizers — Educational implementations of COBYLA, SPSA, SLSQP
// Each optimizer takes one step toward lower energy.
// Trail type is returned to show students different optimizer behaviors.

import { computeEnergy } from './h2Energy.js';

const PI = Math.PI;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// ── COBYLA ─────────────────────────────────────────────────────────────────
// Cobyla samples a simplex of nearby points and moves toward the best.
// Trail shape: zig-zag (explores corners before committing)
export function cobylaStep(theta1, theta2) {
  const step = 0.15;
  const dirs = [
    [ step,  0   ],
    [-step,  0   ],
    [ 0,     step],
    [ 0,    -step],
    [ step,  step * 0.5],
    [-step, -step * 0.5],
  ];
  const currentEnergy = computeEnergy(theta1, theta2).energy;
  let best = { t1: theta1, t2: theta2, e: currentEnergy };

  for (const [dt1, dt2] of dirs) {
    const nt1 = clamp(theta1 + dt1, -PI, PI);
    const nt2 = clamp(theta2 + dt2, -PI, PI);
    const e   = computeEnergy(nt1, nt2).energy;
    if (e < best.e) best = { t1: nt1, t2: nt2, e };
  }

  const moved = best.t1 !== theta1 || best.t2 !== theta2;
  return {
    theta1: best.t1,
    theta2: best.t2,
    energy: best.e,
    trailType: 'zigzag',
    moved,
    message: moved
      ? 'COBYLA found a safer downhill path by exploring nearby terrain.'
      : 'COBYLA checked all nearby paths — already at a local minimum here.',
  };
}

// ── SPSA ──────────────────────────────────────────────────────────────────
// Simultaneous Perturbation Stochastic Approximation.
// Estimates gradient with ±random perturbations — noisy but robust.
// Trail shape: slightly shaky
export function spsaStep(theta1, theta2, iteration = 0) {
  const a  = 0.3;
  const c  = 0.15;
  const ak = a / (1 + iteration) ** 0.602;
  const ck = c / (1 + iteration) ** 0.101;

  // Random ±1 Bernoulli perturbation
  const d1 = Math.random() > 0.5 ?  1 : -1;
  const d2 = Math.random() > 0.5 ?  1 : -1;

  const ep = computeEnergy(theta1 + ck * d1, theta2 + ck * d2).energy;
  const em = computeEnergy(theta1 - ck * d1, theta2 - ck * d2).energy;

  const g1 = (ep - em) / (2 * ck * d1);
  const g2 = (ep - em) / (2 * ck * d2);

  const nt1 = clamp(theta1 - ak * g1, -PI, PI);
  const nt2 = clamp(theta2 - ak * g2, -PI, PI);
  const ne  = computeEnergy(nt1, nt2).energy;

  return {
    theta1: nt1,
    theta2: nt2,
    energy: ne,
    trailType: 'shaky',
    moved: true,
    message: 'SPSA handled uncertainty with a noisy gradient estimate — robust direction found.',
  };
}

// ── SLSQP ─────────────────────────────────────────────────────────────────
// Sequential Least SQuares Programming (gradient descent with finite diff).
// Computes precise numerical gradient and takes a clean downhill step.
// Trail shape: smooth
export function slsqpStep(theta1, theta2) {
  const eps  = 0.01;
  const lr   = 0.4;

  const e0 = computeEnergy(theta1, theta2).energy;
  const ep1 = computeEnergy(theta1 + eps, theta2).energy;
  const ep2 = computeEnergy(theta1, theta2 + eps).energy;

  const g1 = (ep1 - e0) / eps;
  const g2 = (ep2 - e0) / eps;

  const mag = Math.sqrt(g1 ** 2 + g2 ** 2) + 1e-12;
  const step = Math.min(lr, 0.4);

  const nt1 = clamp(theta1 - step * (g1 / mag), -PI, PI);
  const nt2 = clamp(theta2 - step * (g2 / mag), -PI, PI);
  const ne  = computeEnergy(nt1, nt2).energy;

  return {
    theta1: nt1,
    theta2: nt2,
    energy: ne,
    trailType: 'smooth',
    moved: true,
    message: 'SLSQP calculated the slope and suggested a precise downhill move.',
  };
}
