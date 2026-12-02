import { Link } from 'react-router-dom';
import { TOTAL_FACILITIES, TOTAL_STATES, TOTAL_DISTRICTS, DATA_VINTAGE } from '../../data/datasetStats';

const NAV = [
    { to: '/',          label: 'Overview' },
    { to: '/map',       label: 'Map explorer' },
    { to: '/factories', label: 'Industrial register' },
    { to: '/pollution', label: 'Water quality' },
    { to: '/report',    label: 'Issue report' },
    { to: '/about',     label: 'Methodology & sources' },
];

const SOURCES = [
    'National River Conservation Directorate (NRCD)',
    'CSIR-NEERI & IIT Hyderabad',
    'Central Pollution Control Board (CPCB)',
    'India-WRIS / CWC / ISRO',
];

export default function Footer() {
    return (
        <footer className="mt-auto w-full border-t border-sheet-rule bg-sheet-sunk">
            <div className="mx-auto max-w-[1400px] px-5 py-12">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">

                    <div className="md:col-span-5">
                        <p className="font-display text-body font-semibold tracking-tight text-ink">
                            Godavari Basin Atlas
                        </p>
                        <p className="mt-3 max-w-sm text-dense leading-relaxed text-ink-muted">
                            Environmental register for the Godavari River Basin —{' '}
                            <span className="num text-ink-body">{TOTAL_FACILITIES.toLocaleString('en-IN')}</span>{' '}
                            industrial point sources across {TOTAL_STATES} states and {TOTAL_DISTRICTS} districts,
                            compiled for river rejuvenation policy.
                        </p>
                        <p className="mt-5 text-tick text-ink-muted">
                            {DATA_VINTAGE.primary} · {DATA_VINTAGE.window}
                        </p>
                    </div>

                    <nav className="md:col-span-3" aria-label="Footer">
                        <p className="tick mb-4">Explore</p>
                        <ul className="flex flex-col gap-2.5">
                            {NAV.map(l => (
                                <li key={l.to}>
                                    <Link to={l.to} className="text-dense text-ink-muted transition-colors hover:text-accent">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="md:col-span-4">
                        <p className="tick mb-4">Sources</p>
                        <ul className="flex flex-col gap-2.5">
                            {SOURCES.map(s => (
                                <li key={s} className="text-dense leading-snug text-ink-muted">{s}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-sheet-rule2 pt-6 sm:flex-row">
                    <p className="text-tick text-ink-muted">
                        © {new Date().getFullYear()} Godavari Basin Environmental Registry · research &amp; policy use
                    </p>
                    <div className="flex gap-5">
                        {['Privacy policy', 'Terms of use', 'Accessibility'].map(label => (
                            <Link key={label} to="#" className="text-tick text-ink-muted transition-colors hover:text-ink-muted">
                            {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
