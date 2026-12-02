export const STPS = [
    { lat: 20.011, lng: 73.779, name: 'Nashik STPs (multiple, 200+ MLD)', cap: '200 MLD installed' },
    { lat: 21.146, lng: 79.088, name: 'Nagpur STPs (multiple, MPCB 2024)', cap: '150 MLD' },
    { lat: 19.138, lng: 77.321, name: 'Nanded STP (MPCB 2024)', cap: '45 MLD' },
    { lat: 18.800, lng: 79.453, name: 'Ramagundam STP (3 STPs, 45 MLD)', cap: '45 MLD – NGT DEP 2019' },
    { lat: 17.001, lng: 81.804, name: 'Rajahmundry STP (AP)', cap: 'Under upgrade for Pushkaralu 2027' },
    { lat: 18.439, lng: 79.129, name: 'Karimnagar STP (TSPCB)', cap: '30 MLD' },
    { lat: 17.669, lng: 80.893, name: 'Bhadrachalam STP (TSPCB)', cap: '10 MLD' }
];

if (typeof window !== 'undefined') {
    window.STPS = STPS;
}
