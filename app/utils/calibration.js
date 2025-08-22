// Per-domain static calibration with severity-aware offsets.
// A: Domain-specific alpha (slope) for tail compression.
// B: Severity-weighted offsets that fade in away from 50 (no weekly updates).
import mapping from "../mapping_shrink085.json";

function clamp(v, lo=20, hi=80){ return Math.max(lo, Math.min(hi, v)); }

// Weight ramps from 0 at |T-50| <= 2 to 1 by |T-50| >= 10
function weightBySeverity(t){
  const d = Math.abs((t ?? 50) - 50);
  const w = (d - 2) / 8;
  return Math.max(0, Math.min(1, w));
}

export function linkedTFinal({ domain, ourT, seT, site }){
  const dom = mapping?.domains?.[domain] || {};
  const alpha = Number.isFinite(dom.alpha) ? dom.alpha : (mapping?.alpha ?? 0.90);
  const baseOffset = Number.isFinite(dom.offset) ? dom.offset : 0;
  const w = weightBySeverity(ourT);
  const offset = baseOffset * w; // B: fade-in offset by severity
  const y = offset + 50 + alpha * ((ourT ?? 50) - 50);
  return clamp(y);
}
