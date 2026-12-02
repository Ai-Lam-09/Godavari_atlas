/**
 * CPCB category mark.
 *
 * Encodes category twice — colour AND hatch density — so the register
 * survives the greyscale printer a ministry will actually use, and reads
 * for the red/green colour-blind. Red is the densest hatch; White, the
 * non-polluting class, is deliberately blank.
 */
const REGISTER = {
    Red:    { color: 'var(--cat-red)',    hatch: 'hatch-red' },
    Orange: { color: 'var(--cat-orange)', hatch: 'hatch-orange' },
    Green:  { color: 'var(--cat-green)',  hatch: 'hatch-green' },
    Blue:   { color: 'var(--cat-blue)',   hatch: 'hatch-blue' },
    White:  { color: 'var(--cat-white)',  hatch: 'hatch-white' },
};

const FALLBACK = { color: 'var(--ink-faint)', hatch: 'hatch-white' };

export function categoryColor(cat) {
    return (REGISTER[cat] || FALLBACK).color;
}

export default function CategoryChip({ category, muted = false, onClick, pressed }) {
    const spec = REGISTER[category] || FALLBACK;
    const Tag = onClick ? 'button' : 'span';

    return (
        <Tag
            type={onClick ? 'button' : undefined}
            onClick={onClick}
            aria-pressed={onClick ? pressed : undefined}
            className="chip transition"
            style={{ color: spec.color, opacity: muted ? 0.42 : 1 }}
        >
            <span className={`chip-mark ${spec.hatch}`} />
            {category}
        </Tag>
    );
}
