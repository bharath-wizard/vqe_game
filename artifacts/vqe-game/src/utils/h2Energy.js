
// VQE H2 Ground State - Real H2 Hamiltonian Implementation
// H = c0*I + c1*Z0 + c2*Z1 + c3*Z0Z1 + c4*X0X1
//
// Using the simplified molecular Hamiltonian for H2
// This is an educational model teaching the intuition of VQE

export const HAMILTONIAN = {
  c0: -1.052373245772859,
  c1:  0.39793742484318045,
  c2: -0.39793742484318045,
  c3: -0.01128010425623538,
  c4:  0.18093119978423156,
};

export const EXACT_GROUND_ENERGY = -1.857275;
export const TREASURE_THRESHOLD  = -1.84;

// ── Statevector simulation ─────────────────────────────────────────────────
// Basis order: |00⟩=0, |01⟩=1, |10⟩=2, |11⟩=3
// Qubit convention: index 0 = left qubit, index 1 = right qubit
// Initial state: |01⟩

// Complex number helpers (state is always real in this ansatz, so we use [re, im])
function cx(re, im = 0) { return [re, im]; }
function cxAdd([ar, ai], [br, bi]) { return [ar + br, ai + bi]; }
function cxMul([ar, ai], [br, bi]) { return [ar*br - ai*bi, ar*bi + ai*br]; }

function applyRy(theta, state, qubit) {
  const c = Math.cos(theta / 2);
  const s = Math.sin(theta / 2);
  const newState = state.map(v => cx(v[0], v[1]));
  // For each basis state, act Ry on the specified qubit
  for (let i = 0; i < 4; i++) {
    const bit = (i >> (1 - qubit)) & 1; // bit of qubit in basis index
    if (bit === 1) continue;            // process only |0> half to avoid double counting
    const partner = i | (1 << (1 - qubit)); // flip qubit
    const orig0  = state[i];
    const orig1  = state[partner];
    newState[i]       = cxAdd(cxMul(cx(c), orig0), cxMul(cx(-s), orig1));
    newState[partner] = cxAdd(cxMul(cx(s), orig0), cxMul(cx(c),  orig1));
  }
  return newState;
}

function applyCNOT(state) {
  // CNOT: control=qubit0, target=qubit1
  // Flips qubit1 when qubit0=1, i.e. swaps indices 2 and 3
  const ns = [...state];
  ns[2] = state[3];
  ns[3] = state[2];
  return ns;
}

// Build the ansatz state for given theta1, theta2
function buildState(theta1, theta2) {
  let state = [cx(0), cx(1), cx(0), cx(0)]; // |01⟩
  state = applyRy(theta1, state, 0);
  state = applyRy(theta2, state, 1);
  state = applyCNOT(state);
  return state;
}

// Expectation values for Pauli operators
function expectZ0(state) {
  // Z0 = Z⊗I: eigenvalue +1 for qubit0=0, -1 for qubit0=1
  let val = 0;
  for (let i = 0; i < 4; i++) {
    const sign = ((i >> 1) & 1) === 0 ? 1 : -1;
    val += sign * (state[i][0] ** 2 + state[i][1] ** 2);
  }
  return val;
}

function expectZ1(state) {
  // Z1 = I⊗Z: eigenvalue +1 for qubit1=0, -1 for qubit1=1
  let val = 0;
  for (let i = 0; i < 4; i++) {
    const sign = (i & 1) === 0 ? 1 : -1;
    val += sign * (state[i][0] ** 2 + state[i][1] ** 2);
  }
  return val;
}

function expectZ0Z1(state) {
  // Z0Z1 = Z⊗Z: eigenvalue +1 when parity even, -1 when odd
  let val = 0;
  for (let i = 0; i < 4; i++) {
    const parity = ((i >> 1) & 1) ^ (i & 1);
    const sign = parity === 0 ? 1 : -1;
    val += sign * (state[i][0] ** 2 + state[i][1] ** 2);
  }
  return val;
}

function expectX0X1(state) {
  // X0X1 = X⊗X: |00⟩↔|11⟩, |01⟩↔|10⟩
  // <X0X1> = 2*Re(c00*conj(c11) + c01*conj(c10))
  const c00 = state[0], c01 = state[1], c10 = state[2], c11 = state[3];
  const t1 = cxMul(c00, [c11[0], -c11[1]]);
  const t2 = cxMul(c01, [c10[0], -c10[1]]);
  return 2 * (t1[0] + t2[0]);
}

// ── Main energy function ──────────────────────────────────────────────────
export function computeEnergy(theta1, theta2) {
  const state = buildState(theta1, theta2);
  const { c0, c1, c2, c3, c4 } = HAMILTONIAN;
  const eI    = 1;
  const eZ0   = expectZ0(state);
  const eZ1   = expectZ1(state);
  const eZ0Z1 = expectZ0Z1(state);
  const eX0X1 = expectX0X1(state);

  const energy = c0 * eI + c1 * eZ0 + c2 * eZ1 + c3 * eZ0Z1 + c4 * eX0X1;

  return {
    energy,
    terms: {
      I:    { coeff: c0, expect: eI,    contribution: c0 * eI    },
      Z0:   { coeff: c1, expect: eZ0,   contribution: c1 * eZ0   },
      Z1:   { coeff: c2, expect: eZ1,   contribution: c2 * eZ1   },
      Z0Z1: { coeff: c3, expect: eZ0Z1, contribution: c3 * eZ0Z1 },
      X0X1: { coeff: c4, expect: eX0X1, contribution: c4 * eX0X1 },
    },
  };
}

// ── Progress utility ──────────────────────────────────────────────────────
export function getProgress(energy) {
  // Map energy from ~-1.0 (start) to -1.857 (goal) as 0..100%
  const worst = -1.0;
  const best  = EXACT_GROUND_ENERGY;
  return Math.max(0, Math.min(100, ((energy - worst) / (best - worst)) * 100));
}

export function getHotColdStatus(energy) {
  const delta = energy - EXACT_GROUND_ENERGY;
  if (delta <= 0.02) return { label: '🔥 Burning hot — ground state near!', color: '#ef4444', tier: 'burning' };
  if (delta <= 0.05) return { label: '🔥 Very hot! Almost there!',           color: '#f97316', tier: 'hot' };
  if (delta <= 0.15) return { label: '🌤️ Warm — heading the right way',       color: '#eab308', tier: 'warm' };
  if (delta <= 0.35) return { label: '🌊 Cool — keep exploring',              color: '#3b82f6', tier: 'cool' };
  return { label: '❄️ Cold — very far from the valley',                       color: '#06b6d4', tier: 'cold' };
}

export function getDirectionHint(prevEnergy, currentEnergy) {
  const diff = currentEnergy - prevEnergy;
  if (Math.abs(diff) < 1e-6) return null;
  if (diff < 0) return { label: '⬇️ Energy decreasing — going downhill!', positive: true  };
  return           { label: '⬆️ Energy increasing — wrong direction',      positive: false };
}
