import GlassCard from '../shared/GlassCard';
import ScrollReveal from '../shared/ScrollReveal';

export default function RankingList() {
    const ranking = [
        { title: '1. ITC Bhadrachalam', desc: 'Direct Godavari discharge. Single largest point discharger. Excessive BOD (150–300 mg/L) & potential persistent organochlorines.' },
        { title: '2. Karimnagar Steel Cluster', desc: 'Discharging directly toward Manair tributary affecting Lower Manair Dam. Alerts over Chrome/Heavy-Metals (Hexavalent Cr).' },
        { title: '3. Nashik Industrial / Municipal Mix', desc: '64 MLD untreated sewage + thermal/agro discharge causing BOD hits reaching 36mg/L. Affects core origin stretch.' },
        { title: '4. ONGC Rajahmundry Stretch', desc: 'CPCB Priority-I classification resulting in DO drop < 2 mg/L. Vulnerability extremely high during Pushkar bathing events.' },
        { title: '5. Nanded Pharma Complex', desc: 'Detection of complex neurotoxins (Pb, Cd, Hg) in the vicinity of Vishnupuri backwaters.' }
    ];

    return (
        <div className="flex flex-col gap-4">
            {ranking.map((item, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.2}>
                    <GlassCard className="p-4 border-l-4 border-l-cat-red" hover={true}>
                        <h4 className="text-ink font-bold mb-1">{item.title}</h4>
                        <p className="text-body text-ink-body leading-relaxed">{item.desc}</p>
                    </GlassCard>
                </ScrollReveal>
            ))}
        </div>
    );
}
