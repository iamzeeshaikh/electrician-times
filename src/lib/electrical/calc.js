// Pure calculation functions shared by the calculator pages and the tests.
import { AWG_SIZES, K, CMIL_PER_MM2, FT_PER_M, SMALL_CONDUCTOR_OCP, CONDUIT, THHN_AREA, fillLimit } from './nec2023.js';

const SQRT3 = Math.sqrt(3);

export function awgBySize(size) {
  return AWG_SIZES.find((s) => s.size === String(size));
}

export function mm2ToCmil(mm2) {
  return mm2 * CMIL_PER_MM2;
}

export function toFeet(length, unit) {
  return unit === 'm' ? length * FT_PER_M : length;
}

/**
 * Voltage drop by the circular-mil (K) method.
 *   single phase: VD = 2 × K × I × L / CM
 *   three phase:  VD = √3 × K × I × L / CM
 * L is the one-way length in feet.
 */
export function voltageDrop({ phase, material, cmil, lengthFt, amps, volts }) {
  const k = K[material];
  const mult = phase === 'three' ? SQRT3 : 2;
  if (!(cmil > 0) || !(lengthFt >= 0) || !(amps >= 0) || !(volts > 0)) return null;
  const vd = (mult * k * amps * lengthFt) / cmil;
  return { vd, pct: (vd / volts) * 100, endVolts: volts - vd, k, mult };
}

/** Allowable amps for a conductor: Table 310.16 column, capped by 240.4(D) where it applies. */
export function allowableAmps(row, material, tempIdx) {
  const col = material === 'aluminum' ? row.al : row.cu;
  if (!col) return null;
  const table = col[tempIdx];
  const ocp = SMALL_CONDUCTOR_OCP[material][row.size];
  return { table, ocp: ocp ?? null, allowed: ocp ? Math.min(table, ocp) : table };
}

/**
 * Size a conductor for ampacity and voltage drop.
 * tempIdx: 0 = 60 °C, 1 = 75 °C, 2 = 90 °C column.
 * continuous: size ampacity at 125 % of the load (210.19(A)(1), 215.2(A)(1)).
 */
export function wireSize({ amps, volts, phase, lengthFt, material, tempIdx, maxPct, continuous }) {
  if (!(amps > 0) || !(volts > 0) || !(lengthFt >= 0) || !(maxPct > 0)) return null;
  const designAmps = continuous ? amps * 1.25 : amps;
  let ampIdx = -1;
  let vdIdx = -1;
  for (let i = 0; i < AWG_SIZES.length; i++) {
    const row = AWG_SIZES[i];
    const a = allowableAmps(row, material, tempIdx);
    if (!a) continue;
    if (ampIdx < 0 && a.allowed >= designAmps) ampIdx = i;
    if (vdIdx < 0) {
      const v = voltageDrop({ phase, material, cmil: row.cmil, lengthFt, amps, volts });
      if (v.pct <= maxPct) vdIdx = i;
    }
  }
  const ampacitySize = ampIdx >= 0 ? AWG_SIZES[ampIdx] : null;
  const vdSize = vdIdx >= 0 ? AWG_SIZES[vdIdx] : null;
  let result = null;
  let governedBy = null;
  if (ampacitySize && vdSize) {
    if (vdIdx > ampIdx) {
      result = vdSize;
      governedBy = 'voltage-drop';
    } else {
      result = ampacitySize;
      governedBy = vdIdx === ampIdx ? 'both' : 'ampacity';
    }
  }
  const resultDrop = result
    ? voltageDrop({ phase, material, cmil: result.cmil, lengthFt, amps, volts })
    : null;
  return { designAmps, ampacitySize, vdSize, result, governedBy, resultDrop };
}

/**
 * Conduit fill. conductors: [{ size, count }] using Table 5 THHN areas.
 * Returns fill for the chosen trade size and the smallest size that passes.
 */
export function conduitFill({ type, tradeSize, conductors }) {
  const conduit = CONDUIT[type];
  if (!conduit) return null;
  let count = 0;
  let area = 0;
  for (const c of conductors) {
    const n = Math.max(0, Math.floor(Number(c.count) || 0));
    const row = THHN_AREA.find((r) => r.size === String(c.size));
    if (!row || !n) continue;
    count += n;
    area += row.area * n;
  }
  const limit = fillLimit(count);
  const chosen = conduit.sizes.find((s) => s.size === String(tradeSize)) || conduit.sizes[0];
  const fillPct = chosen ? (area / chosen.area) * 100 : 0;
  const smallest = count ? conduit.sizes.find((s) => area <= s.area * limit + 1e-9) || null : null;
  return {
    count,
    area,
    limitPct: limit * 100,
    chosen,
    fillPct,
    pass: count > 0 && fillPct <= limit * 100 + 1e-9,
    smallest,
  };
}

const TEMP_LABEL = ['60 °C', '75 °C', '90 °C'];

/** Plain-language reason for the wire-size result (used on the page and in its server render). */
export function explainWireSize(r, { material, tempIdx, maxPct }) {
  if (!r) return 'Enter a load, a voltage, a length and a drop limit above zero.';
  const metal = material === 'aluminum' ? 'aluminum' : 'copper';
  if (!r.ampacitySize) {
    return `No single ${metal} conductor up to 1000 kcmil carries ${fmtA(r.designAmps)} A in the ${TEMP_LABEL[tempIdx]} column. Loads this large are run in parallel sets (NEC 310.10(G)); have an engineer or electrician design it.`;
  }
  if (!r.vdSize) {
    return `Even 1000 kcmil ${metal} drops more than ${maxPct}% over this run. Use parallel conductors, a higher voltage or a shorter route.`;
  }
  const a = allowableAmps(r.ampacitySize, material, tempIdx);
  const capped = a.ocp && a.ocp < a.table ? `, limited to ${a.ocp} A overcurrent protection by 240.4(D)` : '';
  const ampLine = `${r.ampacitySize.label} is the smallest ${metal} size for ${fmtA(r.designAmps)} A: ${a.table} A in the ${TEMP_LABEL[tempIdx]} column${capped}.`;
  if (r.governedBy === 'voltage-drop') {
    return `${ampLine} Over this distance it would drop more than ${maxPct}%, so voltage drop sets the size at ${r.vdSize.label}.`;
  }
  return `${ampLine} Its drop of ${r.resultDrop.pct.toFixed(2)}% is within your ${maxPct}% limit, so ampacity sets the size.`;
}

function fmtA(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
