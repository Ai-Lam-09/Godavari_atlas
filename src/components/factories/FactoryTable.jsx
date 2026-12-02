import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { STATE_CODE } from '../../data/datasetStats';
import CategoryChip from '../shared/CategoryChip';

const COLUMNS = [
    { key: 'index',         label: 'No.',           sortable: false, width: '62px' },
    { key: 'name',          label: 'Facility',      sortable: true,  width: 'auto' },
    { key: 'district',      label: 'Location',      sortable: true,  width: '180px' },
    { key: 'industry_type', label: 'Industry type', sortable: true,  width: '250px' },
    { key: 'coords',        label: 'Lat / Lon',     sortable: false, width: '150px' },
    { key: 'category',      label: 'Register',      sortable: true,  width: '128px' },
];

// Category sorts by severity, which is what an inspector wants from it.
const CAT_RANK = { Red: 0, Orange: 1, Blue: 2, Green: 3, White: 4 };

export default function FactoryTable({ factories, dense = false }) {
    const navigate = useNavigate();
    const [pageSize, setPageSize] = useState(100);
    const [sort, setSort] = useState({ key: null, dir: 'asc' });

    const sorted = useMemo(() => {
        if (!sort.key) return factories;
        const dir = sort.dir === 'asc' ? 1 : -1;
        return [...factories].sort((a, b) => {
            if (sort.key === 'category') {
                return ((CAT_RANK[a.category] ?? 9) - (CAT_RANK[b.category] ?? 9)) * dir;
            }
            const av = (a[sort.key] ?? '').toString().toLowerCase();
            const bv = (b[sort.key] ?? '').toString().toLowerCase();
            return av < bv ? -dir : av > bv ? dir : 0;
        });
    }, [factories, sort]);

    if (factories.length === 0) {
        return (
            <div className="flex flex-col items-center gap-2 px-6 py-20 text-center">
                <p className="text-body text-ink">No facilities match these filters.</p>
                <p className="text-dense text-ink-muted">Clear a register class or widen the state selection.</p>
            </div>
        );
    }

    const rows = sorted.slice(0, pageSize);
    const hasMore = pageSize < sorted.length;
    const pad = dense ? { paddingTop: 5, paddingBottom: 5 } : undefined;

    const toggleSort = key => setSort(prev =>
        prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' });

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="ledger min-w-[940px]">
                    <thead>
                        <tr>
                            {COLUMNS.map(col => (
                                <th key={col.key} style={{ width: col.width }}>
                                    {col.sortable ? (
                                        <button
                                            type="button"
                                            onClick={() => toggleSort(col.key)}
                                            className="flex items-center gap-1.5 transition-colors hover:text-ink"
                                        >
                                            {col.label}
                                            {sort.key === col.key && (
                                                sort.dir === 'asc' ? <ArrowUp size={11} className="text-accent" />
                                                    : <ArrowDown size={11} className="text-accent" />
                                            )}
                                        </button>
                                    ) : col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {rows.map((f, i) => (
                            <tr
                                key={f.id}
                                tabIndex={0}
                                onClick={() => navigate(`/factory/${f.id}`, { state: { factory: f } })}
                                onKeyDown={e => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        navigate(`/factory/${f.id}`, { state: { factory: f } });
                                    }
                                }}
                                className="cursor-pointer"
                            >
                                <td style={pad} className="num font-mono text-tick text-ink-muted">
                                    {String(i + 1).padStart(4, '0')}
                                </td>
                                <td style={pad} className="text-body font-medium text-ink">
                                    {f.name}
                                </td>
                                <td style={pad} className="text-dense text-ink-body">
                                    {f.district && f.district !== 'Unknown' ? f.district : '—'}
                                    <span className="ml-1.5 text-tick text-ink-muted">
                                        {STATE_CODE[f.state] || f.state}
                                    </span>
                                </td>
                                <td style={pad} className="text-dense text-ink-muted">
                                    <span className="line-clamp-2">{f.industry_type || '—'}</span>
                                </td>
                                <td style={pad} className="num font-mono text-tick text-ink-muted">
                                    {(f.lat ?? 0).toFixed(4)}, {(f.lon ?? f.lng ?? 0).toFixed(4)}
                                </td>
                                <td style={pad}>
                                    <CategoryChip category={f.category || 'White'} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sheet-rule2 bg-sheet-sunk px-4 py-3">
                <p className="num text-tick text-ink-muted">
                    Rows 1–{rows.length.toLocaleString('en-IN')} of {sorted.length.toLocaleString('en-IN')}
                </p>
                {hasMore && (
                    <button
                        onClick={() => setPageSize(p => p + 250)}
                        className="rounded-lg border border-accent px-4 py-1.5 text-tick text-accent transition-colors hover:bg-accent hover:text-white font-medium"
                    >
                        Continue register
                    </button>
                )}
            </div>
        </div>
    );
}
