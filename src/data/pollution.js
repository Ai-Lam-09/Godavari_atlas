import { FLOW_RAMP, SEVERITY } from '../theme/palette';

// `col` on each record is a palette reference, not an arbitrary hex: flows use
// the categorical FLOW_RAMP (which constituent), zones use SEVERITY (how bad).
export const POL_FLOWS = [
    { name: 'Cr(VI) – Karimnagar → Manair → Godavari', pts: [[18.439, 79.129], [18.5, 79.2], [18.65, 79.35], [18.75, 79.45]], col: FLOW_RAMP[0], dash: '8 4', year: 2020 },
    { name: 'BOD – Nashik sewage → Godavari', pts: [[20.011, 73.779], [20.0, 73.85], [19.98, 74.0], [19.95, 74.2]], col: FLOW_RAMP[1], dash: '6 3', year: 2021 },
    { name: 'Pb/Hg/Cd – Nanded Pharma → Godavari', pts: [[19.138, 77.321], [19.1, 77.5], [19.08, 77.8], [19.05, 78.0]], col: FLOW_RAMP[2], dash: '6 3', year: 2022 },
    { name: 'Fly Ash – NTPC → Godavari basin', pts: [[18.800, 79.453], [18.78, 79.6], [18.75, 79.75]], col: FLOW_RAMP[3], dash: '5 4', year: 2019 },
    { name: 'Black Liquor – ITC Bhadrachalam → Godavari', pts: [[17.669, 80.585], [17.67, 80.7], [17.669, 80.893]], col: FLOW_RAMP[6], dash: '5 3', year: 2023 },
    { name: 'PAH/BTEX – ONGC → Rajahmundry stretch', pts: [[17.001, 81.804], [16.96, 81.76], [16.9366, 81.7516]], col: FLOW_RAMP[5], dash: '5 3', year: 2018 },
    { name: 'Fluoride – Kakinada → Bay of Bengal', pts: [[16.989, 82.248], [16.8, 82.1], [16.585, 82.055]], col: FLOW_RAMP[4], dash: '6 3', year: 2024 },
    { name: 'Antibiotics – Bhimavaram → delta', pts: [[16.545, 81.521], [16.6, 81.7], [16.585, 82.055]], col: FLOW_RAMP[7], dash: '6 4', year: 2024 }
];

export const POLS = [
    { lat: 20.011, lng: 73.779, r: 9000, label: 'Nashik – HIGH POLLUTION', col: SEVERITY.high, year: 2021 },
    { lat: 19.138, lng: 77.321, r: 8000, label: 'Nanded – HIGH (Pb, Cd, Hg)', col: SEVERITY.high, year: 2022 },
    { lat: 18.800, lng: 79.453, r: 11000, label: 'Ramagundam – MEDIUM (Fly Ash)', col: SEVERITY.medium, year: 2019 },
    { lat: 18.439, lng: 79.129, r: 8000, label: 'Karimnagar – HIGH: Cr(VI)', col: SEVERITY.high, year: 2020 },
    { lat: 17.669, lng: 80.585, r: 9000, label: 'Bhadrachalam – MEDIUM (Paper Mill)', col: SEVERITY.medium, year: 2023 },
    { lat: 17.001, lng: 81.804, r: 14000, label: 'Rajahmundry – CRITICAL (DO <2 mg/L)', col: SEVERITY.critical, year: 2018 },
    { lat: 16.989, lng: 82.248, r: 9000, label: 'Kakinada – MEDIUM (Petroleum)', col: SEVERITY.medium, year: 2024 },
    { lat: 16.545, lng: 81.521, r: 10000, label: 'Delta Aquaculture – MEDIUM', col: SEVERITY.medium, year: 2024 },
    { lat: 20.500, lng: 79.200, r: 20000, label: 'Wainganga – CRITICALLY POLLUTED', col: SEVERITY.critical, year: 2023 },
    { lat: 19.600, lng: 77.800, r: 18000, label: 'Penganga – CRITICALLY POLLUTED', col: SEVERITY.critical, year: 2022 }
];

if (typeof window !== 'undefined') {
    window.POL_FLOWS = POL_FLOWS;
    window.POLS = POLS;
}
