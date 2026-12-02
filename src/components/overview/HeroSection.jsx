import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import {
    TOTAL_STATES, TOTAL_DISTRICTS, BASIN_AREA_KM2, RIVER_LENGTH_KM,
    CATEGORY_BREAKDOWN, DATA_VINTAGE,
} from '../../data/datasetStats';

const RED = CATEGORY_BREAKDOWN.find(category => category.key === 'Red');
const TOTAL = CATEGORY_BREAKDOWN.reduce((sum, category) => sum + category.count, 0);
const RED_IN_100 = Math.round((RED.count / TOTAL) * 100);

/**
 * The page header.
 *
 * This was a marketing hero: a pill badge, a 3.7rem headline, two call-to-action
 * buttons and a glowing accent blob. None of that belongs on an instrument the
 * NRCD opens to look something up — nobody here needs converting, they need
 * orienting. It is now a header: what this is, how big, how current, and where
 * the two entry points are.
 */
function Dimension({ label, value, unit }) {
    return (
        <div className="flex flex-col gap-1.5">
            <span className="text-tick font-medium text-ink-muted">{label}</span>
            <span className="num text-lead font-semibold leading-none text-ink">
                {value}
                {unit && <span className="ml-1 text-tick font-normal text-ink-faint">{unit}</span>}
            </span>
        </div>
    );
}

export default function HeroSection() {
    const { t } = useLang();
    const h = t.hero;

    return (
        <header className="flex flex-col gap-7 border-b border-sheet-rule pb-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <div className="flex max-w-[58ch] flex-col gap-3">
                    <p className="text-tick font-medium text-ink-muted">{h.badge}</p>
                    <h1 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-ink">
                        {h.title.join(' ')}
                    </h1>
                    <p className="text-body leading-relaxed text-ink-body">
                        <span className="font-semibold text-ink">{RED.count.toLocaleString('en-IN')}</span> of{' '}
                        <span className="num">{TOTAL.toLocaleString('en-IN')}</span> recorded point sources are
                        classified Red — {RED_IN_100} in every 100. Mapped across {TOTAL_STATES} states and{' '}
                        {TOTAL_DISTRICTS} districts of the Godavari catchment.
                    </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <Link
                        to="/map"
                        className="inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-dense font-semibold text-white transition-colors hover:bg-accent-hover"
                    >
                        {h.cta1}
                    </Link>
                    <Link
                        to="/factories"
                        className="inline-flex min-h-10 items-center rounded-lg border border-sheet-rule2 px-4 text-dense font-medium text-ink-body transition-colors hover:border-ink-faint hover:text-ink"
                    >
                        {h.cta2}
                    </Link>
                </div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                <div className="flex flex-wrap gap-x-10 gap-y-5">
                    <Dimension label="Catchment" value={BASIN_AREA_KM2.toLocaleString('en-IN')} unit="km²" />
                    <Dimension label="Main stem" value={RIVER_LENGTH_KM.toLocaleString('en-IN')} unit="km" />
                    <Dimension label="Districts" value={TOTAL_DISTRICTS} />
                </div>

                <p className="text-tick leading-relaxed text-ink-faint">
                    {DATA_VINTAGE.primary}
                    <br />
                    Data period {DATA_VINTAGE.window}, compiled {DATA_VINTAGE.compiled}
                </p>
            </div>
        </header>
    );
}
