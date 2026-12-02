const STATEMENTS = [
    ['ITC Bhadrachalam', 'discharges directly into the Godavari main stem'],
    ['Nashik', 'releases 64 MLD of untreated sewage daily into the upper Godavari'],
    ['Rajahmundry', 'dissolved oxygen falls below 2 mg/L during the Pushkar season'],
    ['Basin-wide', '10 stretches classified Priority I by CPCB'],
    ['Lower Manair Dam', 'receives chrome-bearing effluent from the Karimnagar steel cluster'],
    ['Population', '76.8 million people depend on the basin (Census 2011)'],
    ['Nashik', 'BOD reaches 36 mg/L in the thermal and municipal mix'],
    ['Water potential', '110 BCM annually, second only to the Ganga'],
];

/**
 * All notes remain visible together so they can be scanned at a glance.
 */
export default function PulseTicker() {
    return (
        <section className="neatline p-5 sm:p-7">
            <div className="mb-4 flex items-baseline justify-between gap-3">
                <h2 className="font-display text-lead font-semibold tracking-[-0.012em] text-ink">Field notes</h2>
                <span className="text-tick text-ink-muted">{STATEMENTS.length} entries</span>
            </div>

            <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
                {STATEMENTS.map(([place, note]) => (
                    <li
                        key={place + note}
                        className="flex flex-col gap-1 border-b border-sheet-rule py-3 sm:flex-row sm:gap-4"
                    >
                        <span className="text-tick tracking-[0.1em] text-ink-muted sm:w-[150px] sm:flex-none font-medium">
                            {place}
                        </span>
                        <span className="text-body leading-snug text-ink-body">{note}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
