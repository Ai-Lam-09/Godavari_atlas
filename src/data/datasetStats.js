import { CATEGORY } from '../theme/palette';

// Static snapshot of the current dataset totals, for components that must NOT
// trigger a live fetch of the ~33 MB industries dataset (hero, footer,
// executive summary, data-vintage strip).
//
// Components that already load the dataset (registry, map, report builder)
// should use the live `total` from useFactoryFilter instead of this file.
//
// Derivation (computed from the shipped JSON under public/data/industries/*,
// the same sources loaded by src/data/industryStore.js):
//   Raw records loaded: 82,673
//   After dropping category === 'Unclassified' and rows with no valid
//   lat/lng coordinates: 82,407 renderable facilities.
//
// If the underlying JSON files change, recompute these and update this file —
// do not hardcode them elsewhere.

export const TOTAL_FACILITIES = 82407;
export const TOTAL_STATES = 7;
export const TOTAL_DISTRICTS = 53;
export const BASIN_AREA_KM2 = 312812;
export const RIVER_LENGTH_KM = 1465;

/** CPCB register, descending by count. Sums to TOTAL_FACILITIES. */
export const CATEGORY_BREAKDOWN = [
    { key: 'Orange', count: 30077, color: CATEGORY.Orange, note: 'Moderately polluting' },
    { key: 'Green',  count: 24031, color: CATEGORY.Green,  note: 'Low pollution potential' },
    { key: 'Red',    count: 19909, color: CATEGORY.Red,    note: 'Highly polluting' },
    { key: 'Blue',   count: 8103,  color: CATEGORY.Blue,   note: 'Essential services' },
    { key: 'White',  count: 287,   color: CATEGORY.White,  note: 'Non-polluting' },
];

/** State totals, descending. `code` is the canonical short label used in UI. */
export const STATE_BREAKDOWN = [
    { name: 'Telangana',          code: 'TG', count: 45918 },
    { name: 'Maharashtra',        code: 'MH', count: 15141 },
    { name: 'Andhra Pradesh',     code: 'AP', count: 11248 },
    { name: 'Odisha',             code: 'OD', count: 4509 },
    { name: 'Chhattisgarh',       code: 'CG', count: 4032 },
    { name: 'Madhya Pradesh',     code: 'MP', count: 1464 },
    { name: 'Karnataka',          code: 'KA', count: 91 },
    { name: 'Puducherry (Yanam)', code: 'PY', count: 4 },
];

export const STATE_CODE = Object.fromEntries(
    STATE_BREAKDOWN.map(s => [s.name, s.code])
);

/** Provenance shown in place of simulated live telemetry. */
export const DATA_VINTAGE = {
    primary:   'CPCB · State Pollution Control Boards',
    window:    '2022–2023',
    compiled:  'May 2026',
    geometry:  'India-WRIS / CWC, QGIS-processed',
    monitoring:'NWMP — 10 sampling stations',
};
