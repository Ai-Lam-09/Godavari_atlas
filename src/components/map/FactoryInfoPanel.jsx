import { Link } from 'react-router-dom';
import { X, ExternalLink, Map as MapIcon, GitCompare, Download } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { CATEGORY, CATEGORY_UNKNOWN } from '../../theme/palette';
import { generateFactoryPDF } from '../../utils/pdfReport';
import { STATE_CODE } from '../../data/datasetStats';

const PLATE_CAT = {
    ...CATEGORY,
};
const RISK = { Red: 88, Orange: 62, Green: 22, White: 10, Blue: 30 };

export default function FactoryInfoPanel({ factory, onClose }) {
    const { toggleCompare, isCompared } = useCompare();
    if (!factory) return null;

    const cat   = factory.category || 'White';
    const color = PLATE_CAT[cat] || CATEGORY_UNKNOWN;
    const risk  = RISK[cat] ?? 5;

    const rows = [
        ['District',    factory.district && factory.district !== 'Unknown' ? `${factory.district}, ${STATE_CODE[factory.state] || factory.state}`
            : factory.state],
        ['Type',        factory.industry_type],
        ['Waste',       factory.waste_type],
        ['To river',    factory.distance_to_godavari_km ? `${factory.distance_to_godavari_km} km` : null],
        ['Position',    factory.lat && factory.lng
            ? `${parseFloat(factory.lat).toFixed(4)}°N ${parseFloat(factory.lng).toFixed(4)}°E`
            : null],
    ].filter(([, v]) => v);

    return (
        <div className="absolute bottom-3 right-3 z-[1000] w-[min(310px,calc(100%-24px))] overflow-hidden rounded-2xl border border-plate-rule bg-plate-raised shadow-plate sm:bottom-5 sm:right-5">
            <div className="h-[3px] w-full" style={{ background: color }} />

            <div className="flex items-start justify-between gap-2 border-b border-plate-rule px-4 pb-3 pt-3.5">
                <div className="min-w-0 flex-1">
                    <span
                        className="mb-2 inline-block border px-1.5 py-0.5 text-tick font-medium"
                        style={{ color, borderColor: color }}
                    >
                        {cat}
                    </span>
                    <h4 className="font-display text-body font-semibold leading-snug text-plate-ink">
                        {factory.name}
                    </h4>
                </div>
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="shrink-0 p-1 text-plate-muted transition-colors hover:text-plate-ink"
                >
                    <X size={13} />
                </button>
            </div>

            <dl className="flex flex-col gap-2 px-4 py-3">
                {rows.map(([label, value]) => (
                    <div key={label} className="flex items-start gap-3">
                        <dt className="w-[70px] flex-none text-tick text-plate-muted font-medium">
                            {label}
                        </dt>
                        <dd className="text-tick leading-snug text-plate-ink">{value}</dd>
                    </div>
                ))}
            </dl>

            <div className="px-4 pb-3">
                <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="text-tick text-plate-muted font-medium">Category proxy</span>
                    <span className="num text-tick" style={{ color }}>{risk}/100</span>
                </div>
                <div className="h-1 w-full bg-plate">
                    <div className="h-full" style={{ width: `${risk}%`, background: color }} />
                </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-plate-rule px-4 py-3">
                <Link
                    to={`/factory/${factory.id}`}
                    state={{ factory }}
                    className="flex items-center gap-1.5 rounded-lg border border-plate-rule px-2.5 py-1 text-tick text-plate-ink transition-colors hover:border-accent font-medium"
                >
                    <ExternalLink size={10} /> Open
                </Link>
                <button
                    onClick={() => toggleCompare(factory)}
                    className={`flex items-center gap-1.5 border px-2.5 py-1 text-tick transition-colors ${ isCompared(factory.id) ? 'border-plate-ink bg-plate-ink text-plate' : 'border-plate-rule text-plate-muted hover:border-plate-ink hover:text-plate-ink' } font-medium`}
                >
                    <GitCompare size={10} /> Compare
                </button>
                <button
                    onClick={() => generateFactoryPDF(factory)}
                    className="flex items-center gap-1.5 border border-plate-rule px-2.5 py-1 text-tick text-plate-muted transition-colors hover:border-plate-ink hover:text-plate-ink font-medium"
                >
                    <Download size={10} /> PDF
                </button>
                <a
                    href={`https://www.google.com/maps?q=${factory.lat},${factory.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 border border-plate-rule px-2.5 py-1 text-tick text-plate-muted transition-colors hover:border-plate-ink hover:text-plate-ink font-medium"
                >
                    <MapIcon size={10} /> Maps
                </a>
            </div>
        </div>
    );
}
