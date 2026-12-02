const FACTS = [
    {
        title: 'Primary sources',
        items: [
            { label: 'Untreated sewage', desc: 'Domestic wastewater forms a large share of the load. Urban centres discharge to the Godavari without adequate treatment.' },
            { label: 'Industrial effluent', desc: 'Chemical manufacturing, pharmaceuticals and power generation contribute toxic chemicals and heavy metals to specific stretches.' },
        ],
    },
    {
        title: 'Quality indicators',
        items: [
            { label: 'BOD and DO', desc: 'Several stretches show biochemical oxygen demand above 30 mg/L and dissolved oxygen below 2 mg/L, compromising aquatic life.' },
            { label: 'Heavy metals', desc: 'Pb, Cd, Hg and Cr(VI) detected downstream of industrial zones and urban areas (CSIR-NEERI, 2023).' },
        ],
    },
];

const REFS = [
    'CPCB — Godavari stretches classified Priority I on BOD parameters.',
    'NGT — directives against unchecked industrial and municipal discharge in MH and TG stretches.',
    'CSIR-NEERI & IIT Hyderabad — heavy metal concentrations and physico-chemical degradation studies.',
];

export default function PollutionFacts() {
    return (
        <section className="neatline p-5 sm:p-7">
            <div className="mb-6 flex items-baseline justify-between gap-3">
                <h2 className="tick" style={{ color: 'var(--cat-red)' }}>Critical metrics</h2>
                <span className="text-tick text-ink-muted">Notes &amp; references</span>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
                {FACTS.map(section => (
                    <div key={section.title} className="flex flex-col gap-4">
                        <p className="figure-label">{section.title}</p>
                        {section.items.map(item => (
                            <div key={item.label} className="border-l-2 border-sheet-rule2 pl-4">
                                <p className="mb-1 font-display text-body font-semibold text-ink">{item.label}</p>
                                <p className="max-w-[52ch] text-dense leading-relaxed text-ink-muted">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="well mt-8 p-5">
                <p className="figure-label mb-3">References</p>
                <ol className="flex flex-col gap-2">
                    {REFS.map((r, i) => (
                        <li key={r} className="flex gap-3 text-dense leading-relaxed text-ink-muted">
                            <span className="num text-ink-muted">{String(i + 1).padStart(2, '0')}</span>
                            {r}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
