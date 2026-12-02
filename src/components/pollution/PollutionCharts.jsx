import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { CATEGORY, PLATE, SURFACE, ACCENT, PRIORITY_RAMP, INK as INK_TOKENS } from '../../theme/palette';
import { SANS } from '../../theme/fonts';
import { bodData, prsData, stpData } from '../../data/pollution_stats';

const INK       = PLATE.ink;
const INK_MUTED = INK_TOKENS.muted;
const RULE      = SURFACE.rule;
const TEAL      = ACCENT.water;
const SAND      = CATEGORY.Orange;

// Priority I is the most severe stretch class, so the ramp runs hot to cool.
// Defined once in the palette and shared with pollution_stats.pieColors.

function SheetTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-lg border border-sheet-rule bg-sheet-rise px-3 py-2 shadow-lift">
            <p className="mb-1 text-tick text-ink-muted font-medium">
                {label || payload[0].name}
            </p>
            {payload.map((entry, i) => (
                <p key={i} className="num font-mono text-dense" style={{ color: entry.color || entry.fill }}>
                    {entry.name}: <span className="font-medium">{entry.value}</span>
                </p>
            ))}
        </div>
    );
}

const AXIS = { fill: INK_MUTED, fontSize: 12, fontFamily: SANS };

function Panel({ title, source, children }) {
    return (
        <figure className="neatline m-0 flex h-[380px] flex-col p-5">
            <figcaption className="mb-4">
                <h4 className="font-display text-body font-semibold text-ink">{title}</h4>
                <p className="mt-0.5 text-tick text-ink-muted font-medium">{source}</p>
            </figcaption>
            <div className="h-[270px] w-full">{children}</div>
        </figure>
    );
}

export default function PollutionCharts() {
    return (
        <section className="flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-3 border-t border-sheet-rule pt-6">
                <h3 className="font-display text-lead font-semibold tracking-[-0.012em] text-ink">Statistical indices</h3>
                <span className="text-tick text-ink-muted">CPCB 2022 · MPCB</span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <Panel title="BOD at monitoring stations" source="CPCB 2022 · mg/L">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={bodData} margin={{ top: 6, right: 8, left: -18, bottom: 44 }}>
                            <CartesianGrid stroke={RULE} vertical={false} />
                            <XAxis dataKey="name" tick={AXIS} angle={-40} textAnchor="end" interval={0}
                                   stroke={RULE} tickLine={false} />
                            <YAxis tick={AXIS} stroke={RULE} tickLine={false} />
                            <Tooltip content={<SheetTooltip />} cursor={{ fill: 'rgba(255,255,255,.045)' }} />
                            <Bar dataKey="value" name="BOD" fill={TEAL} maxBarSize={38} />
                        </BarChart>
                    </ResponsiveContainer>
                </Panel>

                <Panel title="Polluted river stretches" source="Priority classification">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={prsData}
                                cx="50%" cy="46%"
                                innerRadius={58} outerRadius={88}
                                paddingAngle={2}
                                dataKey="value"
                                stroke={SURFACE.rise}
                                strokeWidth={1.5}
                                label={({ value }) => value}
                                labelLine={false}
                                style={{ fontSize: 12, fill: INK, fontFamily: SANS }}
                            >
                                {prsData.map((entry, i) => (
                                    <Cell key={entry.name} fill={PRIORITY_RAMP[i % PRIORITY_RAMP.length]} />
                                ))}
                            </Pie>
                            <Legend
                                verticalAlign="bottom"
                                iconType="square"
                                iconSize={9}
                                formatter={v => (
                                    <span style={{ color: INK_MUTED, fontSize: 12, fontFamily: SANS }}>
                                        {v}
                                    </span>
                                )}
                            />
                            <Tooltip content={<SheetTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </Panel>

                <Panel title="Municipal STP capacity" source="Maharashtra · MLD">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stpData} margin={{ top: 6, right: 8, left: -18, bottom: 24 }}>
                            <CartesianGrid stroke={RULE} vertical={false} />
                            <XAxis dataKey="name" tick={AXIS} stroke={RULE} tickLine={false} />
                            <YAxis tick={AXIS} stroke={RULE} tickLine={false} />
                            <Tooltip content={<SheetTooltip />} cursor={{ fill: 'rgba(255,255,255,.045)' }} />
                            <Legend
                                iconType="square"
                                iconSize={9}
                                formatter={v => (
                                    <span style={{ color: INK_MUTED, fontSize: 12, fontFamily: SANS }}>
                                        {v}
                                    </span>
                                )}
                            />
                            <Bar dataKey="required"  name="Required"  fill={SAND} maxBarSize={26} />
                            <Bar dataKey="installed" name="Installed" fill={TEAL} maxBarSize={26} />
                        </BarChart>
                    </ResponsiveContainer>
                </Panel>
            </div>
        </section>
    );
}
