export const DAMS = [
    {
        id: 'gangd', type: 'dam', state: 'dam', lat: 20.046, lng: 73.789, name: 'Gangapur Dam', loc: 'Nashik, Maharashtra – River km ~50', cat: 'Dam · Godavari, Maharashtra',
        inlet: ['Godavari River inflow from Brahmagiri Hills catchment'],
        outlet: ['Drinking water for Nashik city', 'Process water for Eklahare TPS', 'Irrigation – Nashik District'],
        gov: 'Gross Storage: 5.81 TMC. Constructed 1969. First major dam on Godavari.',
        note: 'Primary water source for Nashik city (2.4 MCM/day).'
    },
    {
        id: 'jayd', type: 'dam', state: 'dam', lat: 19.493, lng: 75.568, name: "Jayakwadi Dam (Nathsagar) – India's Largest Earthen", loc: 'Paithan, Aurangabad District, MH', cat: 'Dam · Godavari, Maharashtra',
        inlet: ['Godavari + Pravara + Mula combined inflow'],
        outlet: ['Irrigation – 2.5 lakh hectares (Marathwada)', '12 MW hydropower', 'Drinking water – Aurangabad, Jalna, Beed'],
        gov: "India's LARGEST earthen dam. Gross storage ~102 TMC. Built 1965–1976. Key Marathwada drought management.",
        note: 'Also called Nathsagar. Jayakwadi Bird Sanctuary within reservoir.'
    },
    {
        id: 'srird', type: 'dam', state: 'dam', lat: 18.984, lng: 78.404, name: 'Sriram Sagar (Pochampad) Dam', loc: 'Nizamabad-Adilabad border, Telangana', cat: 'Dam · Godavari, Telangana – NTPC Source',
        inlet: ['Godavari River main flow from Maharashtra + upstream (90 TMC gross storage)'],
        outlet: ['Irrigation – 3.54 lakh acres in 4 districts', '9 MW hydropower', 'Dedicated 100 km pipeline to NTPC Ramagundam'],
        gov: 'Gross Storage: 90 TMC. Constructed 1963–1983. PRIMARY water source for NTPC Ramagundam 2,600 MW plant.',
        note: 'Largest dam in Telangana on Godavari main stem.'
    },
    {
        id: 'lmand', type: 'dam', state: 'dam', lat: 18.445, lng: 79.156, name: 'Lower Manair Dam', loc: 'Karimnagar, Telangana (Manair tributary)', cat: 'Dam · Manair tributary, Telangana',
        inlet: ['Manair River inflow from Karimnagar plateau (27.6 TMC)'],
        outlet: ['Drinking water for Karimnagar city (primary source)', 'Irrigation – Karimnagar district'],
        gov: 'Gross Storage: 27.6 TMC. Water quality at risk from Cr(VI) discharge from Karimnagar steel cluster upstream. TSPCB alert.',
        note: 'Lifeline of Karimnagar city. Steel cluster pollution risk upstream.'
    },
    {
        id: 'polavd', type: 'dam', state: 'dam', lat: 17.250, lng: 81.706, name: 'Polavaram Dam – National Project (960 MW)', loc: 'West Godavari District, Andhra Pradesh', cat: 'Dam · Godavari, AP – NATIONAL PROJECT',
        inlet: ['Godavari River main flow: ~2,060 TMC annual (194.6 TMC gross storage)'],
        outlet: ['960 MW hydroelectric power to AP', 'Irrigation 7.2 lakh acres', 'Godavari-Krishna river link (80 TMC/year)'],
        gov: 'NATIONAL PROJECT under construction. Also called Indira Sagar (Polavaram). 100,000+ displaced. Largest ongoing water infrastructure in AP.',
        note: 'Deepest plunge pool 45m below sea level (36 km upstream).'
    },
    {
        id: 'dowlesd', type: 'dam', state: 'dam', lat: 16.937, lng: 81.752, name: 'Dowleswaram Barrage (Sir Arthur Cotton)', loc: 'Rajahmundry, East Godavari District, AP', cat: 'Barrage · Godavari Delta, Andhra Pradesh',
        inlet: ['Full Godavari River flow at delta head'],
        outlet: ['Distributes water into 7-branch delta (Sapta Godavari)', 'Irrigates 10 lakh acres in E & W Godavari'],
        gov: 'Original barrage built 1847 by Sir Arthur Cotton (British engineer). Rebuilt 1970–1982. Heritage monument.',
        note: 'Controls water distribution to Godavari delta. Named after Sir Arthur Cotton.'
    },
    {
        id: 'nizamd', type: 'dam', state: 'dam', lat: 18.188, lng: 77.760, name: 'Nizam Sagar Dam', loc: 'Nizamabad District, TG (on Manjira tributary)', cat: 'Dam · Manjira tributary, Telangana',
        inlet: ['Manjira River inflow from Balaghat plateau (16.4 TMC)'],
        outlet: ['Irrigation – Nizamabad & Medak districts (1.9 lakh acres)'],
        gov: 'Gross Storage: 16.4 TMC. First major dam built in Hyderabad State (1923). On Manjira, longest right-bank tributary.',
        note: 'Earliest major dam in Godavari basin. Hyderabad State era, 1923.'
    },
    {
        id: 'sriyell', type: 'dam', state: 'dam', lat: 18.916, lng: 79.581, name: 'Yellampalli (Sripadha Yellampalli) Project', loc: 'Mancherial, Telangana', cat: 'Dam · Godavari, Telangana',
        inlet: ['Godavari + Kadem River combined inflow'],
        outlet: ['Drinking water to Mancherial, Karimnagar cities', 'Irrigation to Adilabad district'],
        gov: 'Gross Storage: 20.83 TMC. Major drinking water source. Upstream of Ramagundam.',
        note: 'Critical water supply dam for Adilabad and Mancherial districts.'
    }
];

if (typeof window !== 'undefined') {
    window.DAMS = DAMS;
}
