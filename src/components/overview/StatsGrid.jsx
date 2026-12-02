import { OVERVIEW_CONFIG } from '../../data/overview';
import StatCard from '../shared/StatCard';

export default function StatsGrid() {
    const { stats } = OVERVIEW_CONFIG;
    return (
        <section aria-labelledby="basin-indicators-title">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-sheet-rule pb-3">
                <div>
                    <h2 id="basin-indicators-title" className="mt-1 font-display text-sub font-semibold text-ink">Basin indicators</h2>
                </div>
                <span className="text-tick text-ink-muted">Survey of India · CWC</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {stats.map((stat, i) => <StatCard key={i} {...stat} />)}
            </div>
        </section>
    );
}
