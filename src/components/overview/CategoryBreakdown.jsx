import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_BREAKDOWN, TOTAL_FACILITIES } from '../../data/datasetStats';

export default function CategoryBreakdown() {
    return (
        <section className="neatline flex flex-col p-5 sm:p-6" aria-labelledby="category-breakdown-title">
            <div className="panel-heading">
                <div>
                    <h3 id="category-breakdown-title" className="mt-1 font-display text-lead font-semibold text-ink">CPCB category mix</h3>
                </div>
                <span className="text-tick text-ink-muted">{TOTAL_FACILITIES.toLocaleString('en-IN')} total</span>
            </div>

            <div className="mb-5 flex h-2.5 overflow-hidden rounded-full bg-sheet-sunk" role="img" aria-label="Proportional distribution of facilities by CPCB category">
                {CATEGORY_BREAKDOWN.map(category => (
                    <span
                        key={category.key}
                        title={`${category.key}: ${category.count.toLocaleString('en-IN')}`}
                        style={{ width: `${(category.count / TOTAL_FACILITIES) * 100}%`, backgroundColor: category.color }}
                    />
                ))}
            </div>

            <div className="flex flex-col gap-4">
                {CATEGORY_BREAKDOWN.map(category => {
                    const percentage = (category.count / TOTAL_FACILITIES) * 100;
                    return (
                        <div key={category.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: category.color }} />
                                <span className="text-dense font-medium text-ink">{category.key}</span>
                                <span className="hidden truncate text-tick text-ink-muted sm:inline">{category.note}</span>
                            </div>
                            <span className="num text-right text-tick text-ink-body">
                                {category.count.toLocaleString('en-IN')} <span className="text-ink-muted">· {percentage.toFixed(1)}%</span>
                            </span>
                            <div className="col-span-2 h-1 overflow-hidden rounded-full bg-sheet-sunk">
                                <div className="h-full rounded-full" style={{ width: `${percentage}%`, minWidth: category.count ? '3px' : 0, backgroundColor: category.color }} />
                            </div>
                        </div>
                    );
                })}
            </div>

            <Link to="/factories" className="quiet-button mt-auto flex items-center justify-between rounded-lg px-3.5 py-3 text-dense">
                Explore the facility register <ArrowUpRight size={15} />
            </Link>
        </section>
    );
}
