import { useState } from 'react';
import FactoryCard from './FactoryCard';

export default function FactoryGrid({ factories }) {
    const [pageSize, setPageSize] = useState(100);

    if (factories.length === 0) {
        return (
            <div className="flex flex-col items-center gap-2 px-6 py-20 text-center">
                <p className="text-body text-ink">No facilities match these filters.</p>
                <p className="text-dense text-ink-muted">Clear a register class or widen the state selection.</p>
            </div>
        );
    }

    const rows = factories.slice(0, pageSize);
    const hasMore = pageSize < factories.length;

    return (
        <div className="flex flex-col">
            <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {rows.map(f => <FactoryCard key={f.id} factory={f} />)}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sheet-rule2 bg-sheet-sunk px-4 py-3">
                <p className="num text-tick text-ink-muted">
                    {rows.length.toLocaleString('en-IN')} of {factories.length.toLocaleString('en-IN')}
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
