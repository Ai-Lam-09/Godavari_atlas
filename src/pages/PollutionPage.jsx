import PollutionMap from '../components/pollution/PollutionMap';
import FlowsTable from '../components/pollution/FlowsTable';
import RankingList from '../components/pollution/RankingList';
import PollutionCharts from '../components/pollution/PollutionCharts';
import FlowTopology from '../components/pollution/FlowTopology';
import GlassCard from '../components/shared/GlassCard';
import ScrollReveal from '../components/shared/ScrollReveal';

function SectionHeader({ label, title }) {
    return (
        <div className="panel-heading">
            <div>
                <h2 className="font-display text-lead font-semibold text-ink">{title}</h2>
            </div>
        </div>
    );
}

export default function PollutionPage() {
    return (
        <div className="mx-auto flex max-w-[1400px] flex-col gap-7 px-5 py-8">

            {/* Page header */}
            <ScrollReveal className="page-heading">
                <h1 className="font-display font-semibold text-ink">Basin pollution profile</h1>
                <p className="text-body text-ink-muted">
                    Critical stretches, industrial effluent flows, and STP capacity analysis — CPCB &amp; NGT monitoring data 2022–2023.
                </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,.85fr)]">

                <div className="flex flex-col gap-5">
                    <ScrollReveal delay={0.05}>
                        <GlassCard className="p-5 sm:p-6" hover={false}>
                            <SectionHeader label="SPATIAL NODES" title="Critical regional zones (10 nodes)" />
                            <PollutionMap />
                        </GlassCard>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <GlassCard className="p-5 sm:p-6" hover={false}>
                            <SectionHeader label="FLOW PATHWAYS" title="Identified constituent flows" />
                            <FlowsTable />
                            <div className="mt-8 pt-6 border-t border-sheet-rule2">
                                <SectionHeader label="NETWORK" title="Flow topology" />
                                <FlowTopology />
                            </div>
                        </GlassCard>
                    </ScrollReveal>
                </div>

                <div className="flex flex-col gap-5">
                    <ScrollReveal>
                        <GlassCard className="p-5 sm:p-6 lg:sticky lg:top-20" hover={false}>
                            <SectionHeader label="RANKING" title="Top 5 critical nodes" />
                            <RankingList />
                        </GlassCard>
                    </ScrollReveal>
                </div>
            </div>

            <ScrollReveal>
                <PollutionCharts />
            </ScrollReveal>
        </div>
    );
}
