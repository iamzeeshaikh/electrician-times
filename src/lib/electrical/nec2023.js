// Reference data for the Electrician Times calculators.
// Source: NFPA 70, National Electrical Code, 2023 edition.
//   - Conductor areas in circular mils: Chapter 9, Table 8.
//   - Ampacities: Table 310.16 (not more than three current-carrying
//     conductors, 30 °C / 86 °F ambient).
//   - Small-conductor overcurrent limits: 240.4(D).
//   - Conduit internal areas: Chapter 9, Table 4 (Articles 358 EMT, 352 PVC Sch 40).
//   - Insulated conductor areas (THHN, THWN, THWN-2): Chapter 9, Table 5.
// Plain ESM so the same file is used by the pages, the browser scripts and
// the node test in tests/calculators.test.mjs.

export const NEC_EDITION = '2023';

/** K constants (ohm-cmil per ft) used with the circular-mil voltage-drop formula. */
export const K = { copper: 12.9, aluminum: 21.2 };

/** 1 mm² expressed in circular mils. */
export const CMIL_PER_MM2 = 1973.525;
export const FT_PER_M = 3.28084;

/**
 * AWG / kcmil sizes in ascending order.
 * cmil: Chapter 9 Table 8. amp: Table 310.16 [60 °C, 75 °C, 90 °C], null where the
 * table lists no value (aluminum below 12 AWG).
 */
export const AWG_SIZES = [
  { size: '14', label: '14 AWG', cmil: 4110, cu: [15, 20, 25], al: null },
  { size: '12', label: '12 AWG', cmil: 6530, cu: [20, 25, 30], al: [15, 20, 25] },
  { size: '10', label: '10 AWG', cmil: 10380, cu: [30, 35, 40], al: [25, 30, 35] },
  { size: '8', label: '8 AWG', cmil: 16510, cu: [40, 50, 55], al: [35, 40, 45] },
  { size: '6', label: '6 AWG', cmil: 26240, cu: [55, 65, 75], al: [40, 50, 55] },
  { size: '4', label: '4 AWG', cmil: 41740, cu: [70, 85, 95], al: [55, 65, 75] },
  { size: '3', label: '3 AWG', cmil: 52620, cu: [85, 100, 115], al: [65, 75, 85] },
  { size: '2', label: '2 AWG', cmil: 66360, cu: [95, 115, 130], al: [75, 90, 100] },
  { size: '1', label: '1 AWG', cmil: 83690, cu: [110, 130, 145], al: [85, 100, 115] },
  { size: '1/0', label: '1/0 AWG', cmil: 105600, cu: [125, 150, 170], al: [100, 120, 135] },
  { size: '2/0', label: '2/0 AWG', cmil: 133100, cu: [145, 175, 195], al: [115, 135, 150] },
  { size: '3/0', label: '3/0 AWG', cmil: 167800, cu: [165, 200, 225], al: [130, 155, 175] },
  { size: '4/0', label: '4/0 AWG', cmil: 211600, cu: [195, 230, 260], al: [150, 180, 205] },
  { size: '250', label: '250 kcmil', cmil: 250000, cu: [215, 255, 290], al: [170, 205, 230] },
  { size: '300', label: '300 kcmil', cmil: 300000, cu: [240, 285, 320], al: [195, 230, 260] },
  { size: '350', label: '350 kcmil', cmil: 350000, cu: [260, 310, 350], al: [210, 250, 280] },
  { size: '400', label: '400 kcmil', cmil: 400000, cu: [280, 335, 380], al: [225, 270, 305] },
  { size: '500', label: '500 kcmil', cmil: 500000, cu: [320, 380, 430], al: [260, 310, 350] },
  { size: '600', label: '600 kcmil', cmil: 600000, cu: [350, 420, 475], al: [285, 340, 385] },
  { size: '700', label: '700 kcmil', cmil: 700000, cu: [385, 460, 520], al: [315, 375, 425] },
  { size: '750', label: '750 kcmil', cmil: 750000, cu: [400, 475, 535], al: [320, 385, 435] },
  { size: '800', label: '800 kcmil', cmil: 800000, cu: [410, 490, 555], al: [330, 395, 445] },
  { size: '900', label: '900 kcmil', cmil: 900000, cu: [435, 520, 585], al: [355, 425, 480] },
  { size: '1000', label: '1000 kcmil', cmil: 1000000, cu: [455, 545, 615], al: [375, 445, 500] },
];

/** 240.4(D): maximum overcurrent protection for small conductors (amps). */
export const SMALL_CONDUCTOR_OCP = {
  copper: { '14': 15, '12': 20, '10': 30 },
  aluminum: { '12': 15, '10': 25 },
};

/** IEC 60228 metric sizes offered in the voltage-drop calculator (mm²). */
export const MM2_SIZES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];

/** Chapter 9 Table 4: total internal area (in²) by trade size. */
export const CONDUIT = {
  emt: {
    name: 'EMT',
    sizes: [
      { size: '1/2', area: 0.304 },
      { size: '3/4', area: 0.533 },
      { size: '1', area: 0.864 },
      { size: '1-1/4', area: 1.496 },
      { size: '1-1/2', area: 2.036 },
      { size: '2', area: 3.356 },
      { size: '2-1/2', area: 5.858 },
      { size: '3', area: 8.846 },
      { size: '3-1/2', area: 11.545 },
      { size: '4', area: 14.753 },
    ],
  },
  pvc40: {
    name: 'PVC Schedule 40',
    sizes: [
      { size: '1/2', area: 0.285 },
      { size: '3/4', area: 0.508 },
      { size: '1', area: 0.832 },
      { size: '1-1/4', area: 1.453 },
      { size: '1-1/2', area: 1.986 },
      { size: '2', area: 3.291 },
      { size: '2-1/2', area: 4.695 },
      { size: '3', area: 7.268 },
      { size: '3-1/2', area: 9.737 },
      { size: '4', area: 12.554 },
      { size: '5', area: 19.761 },
      { size: '6', area: 28.567 },
    ],
  },
};

/** Chapter 9 Table 5: approximate area (in²) of THHN / THWN / THWN-2 conductors. */
export const THHN_AREA = [
  { size: '14', label: '14 AWG', area: 0.0097 },
  { size: '12', label: '12 AWG', area: 0.0133 },
  { size: '10', label: '10 AWG', area: 0.0211 },
  { size: '8', label: '8 AWG', area: 0.0366 },
  { size: '6', label: '6 AWG', area: 0.0507 },
  { size: '4', label: '4 AWG', area: 0.0824 },
  { size: '3', label: '3 AWG', area: 0.0973 },
  { size: '2', label: '2 AWG', area: 0.1158 },
  { size: '1', label: '1 AWG', area: 0.1562 },
  { size: '1/0', label: '1/0 AWG', area: 0.1855 },
  { size: '2/0', label: '2/0 AWG', area: 0.2223 },
  { size: '3/0', label: '3/0 AWG', area: 0.2679 },
  { size: '4/0', label: '4/0 AWG', area: 0.3237 },
  { size: '250', label: '250 kcmil', area: 0.397 },
  { size: '300', label: '300 kcmil', area: 0.4608 },
  { size: '350', label: '350 kcmil', area: 0.5242 },
  { size: '400', label: '400 kcmil', area: 0.5863 },
  { size: '500', label: '500 kcmil', area: 0.7073 },
  { size: '600', label: '600 kcmil', area: 0.8676 },
  { size: '700', label: '700 kcmil', area: 0.9887 },
  { size: '750', label: '750 kcmil', area: 1.0496 },
  { size: '800', label: '800 kcmil', area: 1.1085 },
  { size: '900', label: '900 kcmil', area: 1.2311 },
  { size: '1000', label: '1000 kcmil', area: 1.3478 },
];

/** Chapter 9 Table 1: maximum fill by number of conductors. */
export function fillLimit(count) {
  if (count <= 0) return 0;
  if (count === 1) return 0.53;
  if (count === 2) return 0.31;
  return 0.4;
}
