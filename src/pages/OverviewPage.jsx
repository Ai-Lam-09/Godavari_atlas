import HeroSection from '../components/overview/HeroSection';
import ThreatTicker from '../components/overview/ThreatTicker';
import StatsGrid from '../components/overview/StatsGrid';
import HighlightCards from '../components/overview/HighlightCards';
import PulseTicker from '../components/overview/PulseTicker';
import ExecutiveSummary from '../components/overview/ExecutiveSummary';
import PollutionFacts from '../components/overview/PollutionFacts';
import OverviewMetrics from '../components/overview/OverviewMetrics';
import BasinMapPreview from '../components/overview/BasinMapPreview';
import CategoryBreakdown from '../components/overview/CategoryBreakdown';

/**
 * A heading and, where it helps, a source note on the right.
 *
 * Every section used to carry a tracked-out uppercase eyebrow above its
 * heading, saying roughly what the heading said. Two labels for one section is
 * one too many.
 */
function SectionHeading({ title, note }) {
    return (
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="font-display text-lead font-semibold tracking-[-0.012em] text-ink">{title}</h2>
            {note && <p className="text-tick text-ink-faint">{note}</p>}
        </div>
    );
}

export default function OverviewPage() {
    return (
        <main className="mx-auto flex max-w-[1500px] flex-col gap-10 px-4 pb-16 pt-7 sm:px-6 lg:px-8">
            <HeroSection />

            <section aria-label="Basin summary">
                <OverviewMetrics />
            </section>

            <section aria-label="Basin spatial and category analysis">
                <SectionHeading title="Sub-basins and river network" note="CWC / India-WRIS geometry" />
                <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(360px,.9fr)]">
                    <BasinMapPreview />
                    <CategoryBreakdown />
                </div>
            </section>

            <HighlightCards />
            <StatsGrid />
            <ThreatTicker />
            <ExecutiveSummary />
            <PulseTicker />
            <PollutionFacts />
        </main>
    );
}
