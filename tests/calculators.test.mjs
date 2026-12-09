// Checks the calculator math against hand-worked cases.
// Run: node --test tests/
// Expected values below were worked by hand (calculator arithmetic), not by calling the module.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { voltageDrop, wireSize, conduitFill, awgBySize, mm2ToCmil, toFeet } from '../src/lib/electrical/calc.js';

const near = (actual, expected, tol, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg}: got ${actual}, expected ${expected} ± ${tol}`);

const vd = (phase, material, size, lengthFt, amps, volts) =>
  voltageDrop({ phase, material, cmil: awgBySize(size).cmil, lengthFt, amps, volts });

test('voltage drop: hand-worked cases', () => {
  // 1. 12 AWG Cu, 20 A, 120 V, 100 ft one-way: 2 × 12.9 × 20 × 100 / 6530 = 7.902 V, 6.59 %
  let r = vd('single', 'copper', '12', 100, 20, 120);
  near(r.vd, 7.902, 0.005, 'case 1 V');
  near(r.pct, 6.585, 0.01, 'case 1 %');

  // 2. Same circuit at 50 ft one-way: 3.951 V, 3.29 %
  r = vd('single', 'copper', '12', 50, 20, 120);
  near(r.vd, 3.951, 0.005, 'case 2 V');
  near(r.pct, 3.293, 0.01, 'case 2 %');

  // 3. Three-phase 208 V, 6 AWG Cu, 50 A, 150 ft: 1.7321 × 12.9 × 50 × 150 / 26240 = 6.386 V, 3.07 %
  r = vd('three', 'copper', '6', 150, 50, 208);
  near(r.vd, 6.386, 0.005, 'case 3 V');
  near(r.pct, 3.070, 0.01, 'case 3 %');

  // 4. Three-phase 480 V, 1/0 Al, 100 A, 300 ft: 1.7321 × 21.2 × 100 × 300 / 105600 = 10.432 V, 2.17 %
  r = vd('three', 'aluminum', '1/0', 300, 100, 480);
  near(r.vd, 10.432, 0.005, 'case 4 V');
  near(r.pct, 2.173, 0.01, 'case 4 %');

  // 5. Metric: 2.5 mm² Cu (4933.8 cmil), 16 A, 230 V, 30 m (98.425 ft) single phase:
  //    2 × 12.9 × 16 × 98.425 / 4933.8 = 8.235 V, 3.58 %
  r = voltageDrop({ phase: 'single', material: 'copper', cmil: mm2ToCmil(2.5), lengthFt: toFeet(30, 'm'), amps: 16, volts: 230 });
  near(r.vd, 8.235, 0.005, 'case 5 V');
  near(r.pct, 3.580, 0.01, 'case 5 %');
});

test('wire size: hand-worked cases', () => {
  const base = { phase: 'single', material: 'copper', tempIdx: 1, maxPct: 3, continuous: false };

  // 1. 20 A, 120 V, 50 ft Cu: ampacity says 12 AWG (25 A, 240.4(D) 20 A); 12 drops 3.29 % > 3,
  //    10 AWG drops 2 × 12.9 × 20 × 50 / 10380 = 2.486 V = 2.07 % -> 10 AWG, voltage drop governs.
  let r = wireSize({ ...base, amps: 20, volts: 120, lengthFt: 50 });
  assert.equal(r.ampacitySize.size, '12');
  assert.equal(r.result.size, '10');
  assert.equal(r.governedBy, 'voltage-drop');
  near(r.resultDrop.pct, 2.072, 0.01, 'ws1 %');

  // 2. 20 A, 120 V, 25 ft Cu: 12 AWG drops 1.65 % -> 12 AWG, ampacity governs.
  r = wireSize({ ...base, amps: 20, volts: 120, lengthFt: 25 });
  assert.equal(r.result.size, '12');
  assert.equal(r.governedBy, 'ampacity');

  // 3. 40 A continuous, 240 V, 100 ft Cu: design 50 A -> 8 AWG (50 A at 75 °C).
  //    Drop at 40 A: 2 × 12.9 × 40 × 100 / 16510 = 6.251 V = 2.60 % -> 8 AWG.
  r = wireSize({ ...base, amps: 40, volts: 240, lengthFt: 100, continuous: true });
  assert.equal(r.designAmps, 50);
  assert.equal(r.result.size, '8');
  near(r.resultDrop.pct, 2.605, 0.01, 'ws3 %');

  // 4. Three-phase 480 V, 100 A, 500 ft aluminum: ampacity 1 AWG (100 A at 75 °C);
  //    1 AWG 4.57 %, 1/0 3.62 %, 2/0 2.87 % -> 2/0 Al, voltage drop governs.
  r = wireSize({ ...base, phase: 'three', material: 'aluminum', amps: 100, volts: 480, lengthFt: 500 });
  assert.equal(r.ampacitySize.size, '1');
  assert.equal(r.result.size, '2/0');
  near(r.resultDrop.pct, 2.874, 0.01, 'ws4 %');

  // 5. 55 A, 240 V, 20 ft Cu, 60 °C column: 6 AWG (55 A); 8 AWG is only 40 A at 60 °C.
  r = wireSize({ ...base, tempIdx: 0, amps: 55, volts: 240, lengthFt: 20 });
  assert.equal(r.result.size, '6');
  assert.equal(r.governedBy, 'ampacity');

  // 6. 240.4(D) cap: 25 A on copper at 75 °C. 12 AWG table value is 25 A but OCP is limited
  //    to 20 A, so the answer is 10 AWG.
  r = wireSize({ ...base, amps: 25, volts: 240, lengthFt: 10 });
  assert.equal(r.ampacitySize.size, '10');
});

test('conduit fill: hand-worked cases', () => {
  // 1. 3 × 12 THHN in 1/2 EMT: 0.0399 / 0.304 = 13.13 %, limit 40 % -> pass, smallest 1/2
  let r = conduitFill({ type: 'emt', tradeSize: '1/2', conductors: [{ size: '12', count: 3 }] });
  near(r.fillPct, 13.125, 0.01, 'cf1');
  assert.equal(r.limitPct, 40);
  assert.equal(r.pass, true);
  assert.equal(r.smallest.size, '1/2');

  // 2. 9 × 10 THHN in 1/2 EMT: 0.1899 / 0.304 = 62.47 % -> fail; 3/4 EMT 35.63 % -> smallest 3/4
  r = conduitFill({ type: 'emt', tradeSize: '1/2', conductors: [{ size: '10', count: 9 }] });
  near(r.fillPct, 62.467, 0.01, 'cf2');
  assert.equal(r.pass, false);
  assert.equal(r.smallest.size, '3/4');

  // 3. 1 × 4/0 THHN, PVC 40: limit 53 %; 3/4 = 63.7 % fail, 1 in = 38.9 % pass
  r = conduitFill({ type: 'pvc40', tradeSize: '3/4', conductors: [{ size: '4/0', count: 1 }] });
  assert.equal(r.limitPct, 53);
  near(r.fillPct, 63.72, 0.01, 'cf3');
  assert.equal(r.pass, false);
  assert.equal(r.smallest.size, '1');

  // 4. 2 × 6 THHN: limit 31 %; 1/2 EMT 0.1014 / 0.304 = 33.36 % fail -> 3/4 EMT (19.02 %)
  r = conduitFill({ type: 'emt', tradeSize: '1/2', conductors: [{ size: '6', count: 2 }] });
  assert.equal(r.limitPct, 31);
  near(r.fillPct, 33.355, 0.01, 'cf4');
  assert.equal(r.smallest.size, '3/4');

  // 5. 4 × 3/0 + 1 × 4 THHN in PVC 40: 1.0716 + 0.0824 = 1.154 in²;
  //    1-1/2 = 58.11 % fail, 2 in = 35.07 % pass
  r = conduitFill({ type: 'pvc40', tradeSize: '2', conductors: [{ size: '3/0', count: 4 }, { size: '4', count: 1 }] });
  near(r.area, 1.154, 0.0001, 'cf5 area');
  near(r.fillPct, 35.065, 0.01, 'cf5');
  assert.equal(r.pass, true);
  assert.equal(r.smallest.size, '2');
});
