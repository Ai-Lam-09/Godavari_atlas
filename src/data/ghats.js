export const GHATS = [
    {
        id: 'trimg', type: 'ghat', state: 'ghat', lat: 19.932, lng: 73.530, name: 'Trimbakeshwar – Origin of Godavari', loc: 'Trimbakeshwar, Nashik, Maharashtra', cat: 'Pushkar Ghat · Jyotirlinga · Maharashtra',
        inlet: ['Brahmagiri Hills springs feed Godavari origin at 1,067 m MSL'],
        outlet: ['River starts 1,465 km journey to Bay of Bengal', 'Brahmagiri Kundika bathing (origin pilgrimage)'],
        gov: 'Source of Godavari. Kumbh Mela held here every 12 years. One of 12 Jyotirlinga sites.',
        note: 'Next Godavari Pushkaralu: 26 June – 7 July 2027. Previous: 2015 (Nashik).'
    },
    {
        id: 'ramkg', type: 'ghat', state: 'ghat', lat: 20.011, lng: 73.779, name: 'Ramkund Ghat – Nashik', loc: 'Nashik, Maharashtra', cat: 'Pushkar Ghat · Maharashtra',
        inlet: ['Godavari River post-Gangapur Dam release'],
        outlet: ['Daily pilgrimage bathing; Pinda Pradaanam; Kumbh Mela bathing'],
        pol: 'BOD >8 mg/L. Fecal coliform >24,000 MPN/100mL (standard: 500). DO <4 mg/L. MPCB monitoring station here.',
        gov: 'CPCB: BOD 6–36 mg/L range. NGT case filed. Nashik Maha Pushkaralu 2015 – water quality concern.',
        note: "Lord Rama's bathing ghat during Vanavas. Most sacred ghat in Maharashtra."
    },
    {
        id: 'basag', type: 'ghat', state: 'ghat', lat: 18.661, lng: 77.601, name: 'Basara Ghat – Saraswati Temple', loc: 'Basara, Nirmal District, Telangana', cat: 'Pushkar Ghat · Telangana',
        inlet: ['Godavari River at Basara crossing'],
        outlet: ['Vidyarambham bathing; Aksharabhyasam rituals', 'Pushkar Snanam – 12-day festival'],
        gov: 'Telangana Govt developing for 2027 Pushkaralu. Infrastructure upgrade underway.',
        note: 'Famous Saraswati Devi temple. Vidyarambham ceremony for children.'
    },
    {
        id: 'kalg', type: 'ghat', state: 'ghat', lat: 18.813, lng: 79.908, name: 'Kaleshwaram – Triveni Sangamam', loc: 'Kaleshwaram, Jayashankar Bhupalpally, TG', cat: 'Pushkar Ghat · Telangana – Sacred Confluence',
        inlet: ['Confluence of Godavari + Pranhita rivers (sacred Triveni)'],
        outlet: ['Triveni Snanam – triple river confluence bath', 'Major Pushkar bathing site'],
        gov: 'Kaleshwaram Lift Irrigation Project (world\'s largest multi-stage lift irrigation) nearby. TG Govt infrastructure.',
        note: 'Sacred Pranhita-Godavari confluence. Largest tributary joins here.'
    },
    {
        id: 'bhadg', type: 'ghat', state: 'ghat', lat: 17.669, lng: 80.893, name: 'Bhadrachalam – Sri Sita Rama Temple Ghat', loc: 'Bhadrachalam, Bhadradri Kothagudem, TG', cat: 'Pushkar Ghat · Telangana – Primary Pushkar Hub',
        inlet: ['Godavari River in full flow through Bhadrachalam valley'],
        outlet: ['Major Pushkar Snanam; Ram Navami Theerthavari', 'Vaikunta Ekadashi bathing'],
        pol: 'ITC Paper Mill ~10 km upstream is major Godavari polluter. Water quality concern during mass bathing.',
        gov: 'TG Govt constructing 10-lakh capacity ghats for 2027 Pushkaralu. One of 5 primary hubs.',
        note: 'One of five primary Pushkaralu hubs. Ram temple is most sacred in TG.'
    },
    {
        id: 'rajag', type: 'ghat', state: 'ghat', lat: 17.007, lng: 81.780, name: 'Rajahmundry Ghats – MAIN PUSHKARALU HUB', loc: 'Rajamahendravaram, East Godavari, AP', cat: 'Pushkar Ghat · AP – LARGEST HUB (307 Ghats)',
        inlet: ['Godavari at its broadest crossing (Dowleswaram barrage nearby)'],
        outlet: ['48.1 million pilgrims in 2015 Maha Pushkaralu (12 days)', '307 ghats over 3,625 m river front'],
        pol: 'CRITICAL: DO < 2 mg/L during Pushkaralu (CPCB). High BOD. 29 lives lost in 2015 stampede.',
        gov: 'NGT directed Class B water quality by 2027 for Pushkaralu. AP Govt spending Rs.500 Cr+ for 2027 infrastructure. CPCB NWMP monitoring.',
        note: 'MAIN HUB of Godavari Pushkaralu. Next: 26 June – 7 July 2027.'
    },
    {
        id: 'antag', type: 'ghat', state: 'ghat', lat: 16.585, lng: 82.055, name: 'Antarvedi – River Meets the Sea', loc: 'Antarvedi, Konaseema District, AP', cat: 'Pushkar Ghat · AP – River Mouth',
        inlet: ['Godavari delta branch (Vasishtha Godavari) – final 1,465 km flow'],
        outlet: ['River meets Bay of Bengal', 'Asthi Visarjana (ash immersion at sea)', 'Pinda Pradaanam at river-sea confluence'],
        note: 'Where Godavari completes its journey. Lakshmi Narasimha Swamy temple. Southernmost Pushkar site.'
    }
];

if (typeof window !== 'undefined') {
    window.GHATS = GHATS;
}
