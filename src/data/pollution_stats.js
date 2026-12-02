import { PRIORITY_RAMP } from '../theme/palette';

export const bodData = [
    { name: 'Nashik', value: 36 },
    { name: 'Nanded', value: 12 },
    { name: 'Ramagundam', value: 8 },
    { name: 'Rajahmundry', value: 24 },
    { name: 'Bhadrachalam', value: 45 }
];

export const prsData = [
    { name: 'Priority I', value: 2 },
    { name: 'Priority II', value: 1 },
    { name: 'Priority III', value: 3 },
    { name: 'Priority IV', value: 5 },
    { name: 'Priority V', value: 4 }
];

/** The priority ramp, shared with PollutionCharts so the two never diverge. */
export const pieColors = PRIORITY_RAMP;

export const stpData = [
    { name: 'Nashik', required: 350, installed: 200 },
    { name: 'Nanded', required: 120, installed: 45 },
    { name: 'Aurangabad', required: 180, installed: 85 }
];
