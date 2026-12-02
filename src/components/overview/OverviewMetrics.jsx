import { Link } from 'react-router-dom';
import { CATEGORY_BREAKDOWN, TOTAL_FACILITIES, TOTAL_STATES } from '../../data/datasetStats';
import { CATEGORY } from '../../theme/palette';
import { OVERVIEW_CONFIG } from '../../data/overview';

const redCount = CATEGORY_BREAKDOWN.find(item => item.key === 'Red')?.count ?? 0;
const criticalZones = OVERVIEW_CONFIG.stats.find(item => item.label === 'Critical Pollution Zones')?.value ?? '—';

/**
 * The four headline figures.
 *
 * These used to carry a tinted rounded icon chip each — a factory glyph beside
 * the facility count, a warning triangle beside the Red count. The icon added
 * nothing the label didn't already say, and four tinted chips in a row is the
 * most recognisable shape in generated dashboards. What differentiates a figure
 * is its *value*, so the share bar does that job instead.
 */
const metrics = [
    {
        label: 'Registered facilities',
        value: TOTAL_FACILITIES,
        detail: 'Point sources in the catchment',
        link: '/factories',
    },
    {
        label: 'Red category',
        value: redCount,
        detail: 'Highly polluting, CPCB classification',
        link: '/factories',
        share: redCount / TOTAL_FACILITIES,
        accent: CATEGORY.Red,
    },
    {
        label: 'States covered',
        value: TOTAL_STATES,
        detail: 'Maharashtra to the Bay of Bengal',
        link: '/factories',
    },
    {
        label: 'Critical zones',
        value: criticalZones,
        detail: 'Priority stretches under monitoring',
        link: '/pollution',
    },
];

export default function OverviewMetrics() {
    return (
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl bg-sheet-rule sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(({ label, value, detail, link, share, accent }) => (
                <Link
                    key={label}
                    to={link}
                    className="group flex flex-col gap-3 bg-sheet-rise p-5 transition-colors hover:bg-sheet-raised/70"
                >
                    <span className="text-tick font-medium text-ink-muted">{label}</span>

                    <span className="flex items-baseline gap-2.5">
                        <span
                            className="num text-[2rem] font-semibold leading-none tracking-[-0.03em] text-ink"
                            style={accent ? { color: accent } : undefined}
                        >
                            {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
                        </span>
                        {share != null && (
                            <span className="num text-dense font-medium text-ink-muted">
                                {Math.round(share * 100)}%
                            </span>
                        )}
                    </span>

                    <span className="text-tick leading-snug text-ink-faint">{detail}</span>
                </Link>
            ))}
        </div>
    );
}
