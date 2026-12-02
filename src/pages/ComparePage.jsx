import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import GlassCard from '../components/shared/GlassCard';
import ScrollReveal from '../components/shared/ScrollReveal';
import { generateFactoryPDF } from '../utils/pdfReport';
import { useCompare } from '../context/CompareContext';
import { CATEGORY_UNKNOWN } from '../theme/palette';
import { asset } from '../utils/assetUrl';

const CAT_COLOR  = {
    Red: 'var(--cat-red)', Orange: 'var(--cat-orange)', Green: 'var(--cat-green)',
    White: 'var(--cat-white)', Blue: 'var(--cat-blue)',
};
const CAT_BADGE  = {
    Red:    'bg-sheet-sunk text-cat-red border-cat-red',
    Orange: 'bg-sheet-sunk text-cat-orange border-cat-orange',
    Green:  'bg-sheet-sunk text-cat-green border-cat-green',
    White:  'bg-sheet-sunk text-ink-body border-sheet-rule2',
    Blue:   'bg-sheet-sunk text-cat-blue border-cat-blue',
};

const ROWS = [
    { label: 'Category',        key: 'category',                fmt: v => v || '—' },
    { label: 'State',           key: 'state',                   fmt: v => v || '—' },
    { label: 'District',        key: 'district',                fmt: v => v || '—' },
    { label: 'Industry Type',   key: 'industry_type',           fmt: v => v || '—' },
    { label: 'Waste Type',      key: 'waste_type',              fmt: v => v || '—' },
    { label: 'Dist. to River',  key: 'distance_to_godavari_km', fmt: v => v ? `${v} km` : '—' },
    { label: 'Coordinates',     key: null, fmt: (_, f) => f.lat && f.lon ? `${parseFloat(f.lat).toFixed(4)}, ${parseFloat(f.lon).toFixed(4)}` : '—' },
    { label: 'Address',         key: 'address',                 fmt: v => v || '—' },
];

function RiskBar({ category }) {
    const scores = { Red: 88, Orange: 62, Green: 22, White: 10, Blue: 30 };
    const pct = scores[category] ?? 5;
    const color = CAT_COLOR[category] || CATEGORY_UNKNOWN;
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-sheet-sunk rounded-full overflow-hidden" role="img" aria-label={`Category proxy ${pct} out of 100`}>
                <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
            </div>
            <span className="text-tick text-ink-muted w-7 text-right">{pct}</span>
        </div>
    );
}

export default function ComparePage() {
    const [searchParams] = useSearchParams();
    const idsParam = searchParams.get('ids') || '';
    const ids = idsParam.split(',').filter(Boolean);
    const { compareList } = useCompare();
    const [factories, setFactories] = useState([]);
    const [loading, setLoading]     = useState(true);

    useEffect(() => {
        if (!ids.length) { setFactories([]); setLoading(false); return; }

        // Resolve each id against already-in-memory sources first (no I/O), and
        // only fall back to a network fetch for ids that remain unresolved.
        const resolved = new Map();
        const globalData = typeof window !== 'undefined' ? window.__GODAVARI_ATLAS_DATA__ : null;

        ids.forEach(id => {
            const fromContext = compareList.find(f => String(f.id) === String(id));
            if (fromContext) { resolved.set(id, fromContext); return; }
            if (Array.isArray(globalData)) {
                const fromGlobal = globalData.find(f => String(f.id) === String(id));
                if (fromGlobal) resolved.set(id, fromGlobal);
            }
        });

        const remaining = ids.filter(id => !resolved.has(id));

        if (!remaining.length) {
            setFactories(ids.map(id => resolved.get(id)).filter(Boolean));
            setLoading(false);
            return;
        }

        let cancelled = false;
        fetch(asset('data/all_industries_master.json'))
            .then(r => r.json())
            .then(data => {
                if (cancelled) return;
                remaining.forEach(id => {
                    const found = data.find(f => String(f.id) === String(id));
                    if (found) resolved.set(id, found);
                });
                setFactories(ids.map(id => resolved.get(id)).filter(Boolean));
            })
            .catch(console.error)
            .finally(() => { if (!cancelled) setLoading(false); });

        return () => { cancelled = true; };
    }, [idsParam, compareList]);

    if (loading) return (
        <div className="mx-auto flex min-h-[55vh] max-w-[1400px] items-center justify-center px-4 py-10 sm:px-6">
            <div className="neatline flex w-full max-w-lg items-center gap-4 p-5" aria-live="polite" aria-busy="true">
                <div className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-sheet-rule2 border-t-accent" />
                <div className="flex flex-col gap-1">
                    <span className="font-display text-body font-semibold text-ink">Preparing comparison</span>
                    <span className="text-dense text-ink-muted">Retrieving the selected facility records…</span>
                </div>
            </div>
        </div>
    );

    if (!factories.length) return (
        <div className="mx-auto flex min-h-[55vh] max-w-[1400px] items-center justify-center px-4 py-10 sm:px-6">
            <div className="neatline max-w-lg p-7 text-center sm:p-9">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-tint text-accent"><ArrowLeft size={20} /></div>
                <h1 className="mt-2 font-display text-sub font-semibold text-ink">No facilities selected</h1>
                <p className="mt-2 text-dense text-ink-muted">Choose facilities from the register to review their profiles side by side.</p>
                <Link to="/factories" className="primary-button mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-dense font-semibold text-white">Open facility register <ArrowLeft className="rotate-180" size={14} /></Link>
            </div>
        </div>
    );

    const cols = factories.length;

    return (
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
            {/* Header */}
            <ScrollReveal className="page-heading mb-6">
                <p className="text-tick text-accent">Comparison</p>
                <div className="flex items-center justify-between flex-wrap gap-3">
                    <h1 className="font-display font-semibold text-ink">Facility comparison</h1>
                    <Link to="/factories" className="flex items-center gap-2 text-tick text-ink-muted hover:text-ink border border-sheet-rule2 px-3 py-1.5 rounded transition-colors">
                        <ArrowLeft size={12} /> Back to Directory
                    </Link>
                </div>
                <p className="text-ink-muted text-body">Side-by-side regulatory and environmental profile — {cols} facilities</p>
            </ScrollReveal>

            {/* Factory name headers */}
            <div className="overflow-x-auto pb-2">
            <div className={`grid min-w-[840px] gap-4 mb-4`} style={{ gridTemplateColumns: `200px repeat(${cols}, 1fr)` }}>
                <div />
                {factories.map(f => (
                    <GlassCard key={f.id} className="p-4" hover={false}>
                        <div className="h-1 w-full rounded mb-3" style={{ background: CAT_COLOR[f.category] || CATEGORY_UNKNOWN }} />
                        <span className={`text-tick font-bold px-2 py-0.5 rounded border mb-2 inline-block ${CAT_BADGE[f.category] || 'bg-sheet-sunk text-ink-muted border-sheet-rule'}`}>
                            {f.category || 'N/A'}
                        </span>
                        <h3 className="font-display font-bold text-body text-ink leading-snug mt-1 mb-3">{f.name}</h3>
                        <RiskBar category={f.category} />
                        <p className="text-tick text-ink-muted mt-1 mb-3">Category proxy</p>
                        <div className="flex gap-2">
                            <Link to={`/factory/${f.id}`} className="flex-1 text-center py-1 text-tick border border-sheet-rule2 rounded text-ink-muted hover:text-accent hover:border-accent transition-colors">
                                Detail
                            </Link>
                            <button onClick={() => generateFactoryPDF(f)} className="flex-1 flex items-center justify-center gap-1 py-1 text-tick border border-sheet-rule2 rounded text-ink hover:bg-sheet-sunk transition-colors">
                                <Download size={9} /> PDF
                            </button>
                        </div>
                    </GlassCard>
                ))}
            </div>

            {/* Comparison rows */}
            <GlassCard className="min-w-[840px] overflow-hidden" hover={false}>
                {ROWS.map((row, ri) => (
                    <div key={ri} className={`grid gap-0 border-b border-sheet-rule2 last:border-b-0`} style={{ gridTemplateColumns: `200px repeat(${cols}, 1fr)` }}>
                        <div className="px-4 py-3 bg-sheet-sunk flex items-center">
                            <span className="text-tick text-ink-muted font-medium">{row.label}</span>
                        </div>
                        {factories.map(f => {
                            const val = row.key ? f[row.key] : null;
                            const display = row.fmt(val, f);
                            return (
                                <div key={f.id} className="px-4 py-3 border-l border-sheet-rule2 flex items-center">
                                    <span className={`text-tick ${display === '—' ? 'text-ink-muted' : 'text-ink-body'}`}>
                                        {display}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                ))}
            </GlassCard>
            </div>
        </div>
    );
}
