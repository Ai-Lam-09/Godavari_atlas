import { POL_FLOWS } from '../../data/pollution';
import ScrollReveal from '../shared/ScrollReveal';

export default function FlowsTable() {
    return (
        <div className="overflow-x-auto mt-4 max-h-[350px] overflow-y-auto">
            <table className="w-full text-left border-collapse text-body">
                <thead className="sticky top-0 bg-sheet backdrop-blur-md">
                    <tr className="border-b border-sheet-rule text-tick font-semibold text-ink-muted">
                        <th className="px-3 py-2">Constituent / Toxicant</th>
                        <th className="px-3 py-2">Flow Route Designation</th>
                        <th className="px-3 py-2 text-right">Reg. Year</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-sheet-rule">
                    {POL_FLOWS.map((flow, i) => {
                        const parts = flow.name.split(' – ');
                        return (
                            <ScrollReveal as="tr" key={i} delay={i * 0.1} className="table-row hover:bg-sheet-sunk transition-colors group">
                                <td className="px-3 py-3 font-semibold text-cat-red">{parts[0]}</td>
                                <td className="px-3 py-3 text-ink-body">{parts[1] || 'Trans-Basin Contamination'}</td>
                                <td className="px-3 py-3 text-right text-tick">{flow.year}</td>
                            </ScrollReveal>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
