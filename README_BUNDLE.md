# Bundle README

## Recalibration (Fixed) — New Offsets Applied
- New per-domain offsets set from your observed mean residuals (ours higher).
- Files updated: app/mapping_shrink085.json, app/mapping_static090.json
- Helper: app/utils/calibration.js (linkedTFinal)

## Update: Domain-Specific α (A) + Severity-Aware Offsets (B)
- **A (domain α):** PF α=0.88, PI α=0.89, SR α=0.88 (ANX/DEP unchanged). Tightens tails while keeping center close.
- **B (severity offset):** Offsets fade in from 0 near T=50 to full by ±10. Prevents over-correction for mid-range patients.
- Runtime helper: `app/utils/calibration.js` → `linkedTFinal({ domain, ourT, seT, site })`.
- Mapping (offsets + α): `app/mapping_shrink085.json` (also mirrored to `mapping_static090.json`).
