import { Link } from 'react-router-dom';
import { GitCompare } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { STATE_CODE } from '../../data/datasetStats';
import CategoryChip from '../shared/CategoryChip';

export default function FactoryCard({ factory }) {
    const { toggleCompare, isCompared } = useCompare();
    const compared = isCompared(factory.id);

    return (
        <article className="neatline flex h-full flex-col gap-3 p-4">
            <div className="flex items-center justify-between gap-2">
                <CategoryChip category={factory.category || 'White'} />
                <span className="text-tick text-ink-muted font-medium">
                    {STATE_CODE[factory.state] || factory.state}
                </span>
            </div>

            <h3 className="flex-1 font-display text-body font-semibold leading-snug text-ink">
                {factory.name}
            </h3>

            <dl className="flex flex-col gap-1 border-t border-sheet-rule pt-2 text-dense">
                {factory.district && factory.district !== 'Unknown' && (
                    <div>
                        <dt className="sr-only">District</dt>
                        <dd className="text-ink-muted">{factory.district}</dd>
                    </div>
                )}
                {factory.industry_type && (
                    <div>
                        <dt className="sr-only">Industry type</dt>
                        <dd className="line-clamp-2 text-ink-muted">{factory.industry_type}</dd>
                    </div>
                )}
            </dl>

            <div className="mt-auto flex gap-2">
                <Link
                    to={`/factory/${factory.id}`}
                    state={{ factory }}
                    className="flex-1 border border-sheet-rule2 py-1.5 text-center text-tick text-ink-muted transition-colors hover:border-ink hover:text-ink font-medium"
                >
                    Open
                </Link>
                <button
                    onClick={() => toggleCompare(factory)}
                    title={compared ? 'Remove from comparison' : 'Add to comparison'}
                    aria-pressed={compared}
                    className={`border px-2.5 py-1.5 transition-colors ${
                        compared
                            ? 'border-accent bg-accent text-white' : 'border-sheet-rule2 text-ink-muted hover:border-ink hover:text-ink' }`}
                >
                    <GitCompare size={12} />
                </button>
            </div>
        </article>
    );
}
