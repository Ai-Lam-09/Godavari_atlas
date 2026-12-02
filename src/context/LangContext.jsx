import { createContext, useContext, useState } from 'react';

export const LANGS = {
    en: {
        code: 'en', label: 'EN', full: 'English',
        nav: { overview: 'Overview', map: 'Map', industries: 'Industries', pollution: 'Pollution', methodology: 'Methodology', report: 'Report' },
        hero: {
            badge: 'Godavari river basin · 7 states',
            title: ['Industrial & Environmental', 'GIS Registry'],
            subtitle: 'High-fidelity geospatial inventory of point-source discharges across the Godavari River Catchment — 1,465 km, 7 states, 312,812 km².',
            cta1: 'Explore Map', cta2: 'Factory Registry',
        },
        stats: { facilities: 'Total Facilities', area: 'Basin Area', states: 'States Covered', zones: 'Critical Zones' },
        operational: 'Operational',
    },
    hi: {
        code: 'hi', label: 'हिं', full: 'हिन्दी',
        nav: { overview: 'अवलोकन', map: 'मानचित्र', industries: 'उद्योग', pollution: 'प्रदूषण', methodology: 'पद्धति', report: 'रिपोर्ट' },
        hero: {
            badge: 'गोदावरी नदी घाटी · 7 राज्य',
            title: ['औद्योगिक एवं पर्यावरणीय', 'GIS रजिस्ट्री'],
            subtitle: 'गोदावरी नदी घाटी में बिंदु-स्रोत उत्सर्जन का उच्च-सटीकता भू-स्थानिक भंडार — 1,465 किमी, 7 राज्य, 3,12,812 किमी²।',
            cta1: 'मानचित्र देखें', cta2: 'कारखाना निर्देशिका',
        },
        stats: { facilities: 'कुल इकाइयाँ', area: 'जलग्रहण क्षेत्र', states: 'राज्य', zones: 'संकटग्रस्त क्षेत्र' },
        operational: 'चालू',
    },
    te: {
        code: 'te', label: 'తె', full: 'తెలుగు',
        nav: { overview: 'అవలోకనం', map: 'మ్యాప్', industries: 'పరిశ్రమలు', pollution: 'కాలుష్యం', methodology: 'పద్ధతి', report: 'నివేదిక' },
        hero: {
            badge: 'గోదావరి నదీ పరివాహక ప్రాంతం · 7 రాష్ట్రాలు',
            title: ['పారిశ్రామిక & పర్యావరణ', 'GIS రిజిస్ట్రీ'],
            subtitle: 'గోదావరి నదీ పరివాహక ప్రాంతంలో బిందు-మూల విడుదలల అధిక-నిజాయితీ భౌగోళిక-స్థాన జాబితా — 1,465 కి.మీ, 7 రాష్ట్రాలు, 3,12,812 కి.మీ².',
            cta1: 'మ్యాప్ అన్వేషించు', cta2: 'కర్మాగారాల జాబితా',
        },
        stats: { facilities: 'మొత్తం సంస్థలు', area: 'బేసిన్ విస్తీర్ణం', states: 'రాష్ట్రాలు', zones: 'క్లిష్ట మండలాలు' },
        operational: 'నిర్వహణలో',
    },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
    const [lang, setLang] = useState('en');
    const t = LANGS[lang];
    return (
        <LangContext.Provider value={{ lang, setLang, t, LANGS }}>
            {children}
        </LangContext.Provider>
    );
}

export function useLang() {
    return useContext(LangContext);
}
