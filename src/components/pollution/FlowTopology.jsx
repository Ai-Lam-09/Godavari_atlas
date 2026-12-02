import { SANS, MONO } from '../../theme/fonts';
import { CATEGORY, SURFACE, INK, ACCENT } from '../../theme/palette';

/**
 * Karimnagar → Manair → receiving waters.
 *
 * The source is Red-register, the tributary carries the load in water colour,
 * and the receiving waters are neutral.
 *
 * This diagram used to hardcode a light palette — near-black ink and cream
 * fills — from an earlier light-sheet direction. Once the interface went dark
 * it was never revisited, so it rendered as cream boxes floating on the navy
 * panel. It now reads from the palette like everything else, which is the whole
 * point of having one.
 */
export default function FlowTopology() {
    const FILL = SURFACE.sunk;
    const RULE = SURFACE.rule2;
    const TEXT = INK.DEFAULT;
    const RED = CATEGORY.Red;
    const WATER = ACCENT.water;

    return (
        <svg viewBox="0 0 600 200" className="mt-4 h-auto w-full" role="img"
             aria-label="Effluent pathway from the Karimnagar cluster through the Manair tributary to the Lower Manair Dam and the Godavari main stem">

            {/* Source — Red register */}
            <rect x="20" y="85" width="150" height="32" fill={FILL} stroke={RED} strokeWidth="1.5" />
            <text x="95" y="105" fill={RED} fontSize="13" fontWeight="600" textAnchor="middle"
                  fontFamily={SANS}>Karimnagar cluster</text>

            {/* Carrier */}
            <rect x="255" y="85" width="150" height="32" fill={FILL} stroke={WATER} strokeWidth="1.5" />
            <text x="330" y="105" fill={WATER} fontSize="13" fontWeight="600" textAnchor="middle"
                  fontFamily={SANS}>Manair tributary</text>

            {/* Receiving waters */}
            <rect x="450" y="18" width="140" height="32" fill={FILL} stroke={RULE} strokeWidth="1.5" />
            <text x="520" y="38" fill={TEXT} fontSize="13" fontWeight="600" textAnchor="middle"
                  fontFamily={SANS}>Lower Manair Dam</text>

            <rect x="450" y="152" width="140" height="32" fill={FILL} stroke={RULE} strokeWidth="1.5" />
            <text x="520" y="172" fill={TEXT} fontSize="13" fontWeight="600" textAnchor="middle"
                  fontFamily={SANS}>Godavari main stem</text>

            {/* Pathways */}
            <path d="M 170 101 L 246 101" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="6 4" />
            <polygon points="252,101 242,96 242,106" fill={RED} />

            <path d="M 405 95 Q 428 95 428 52 L 428 40" fill="none" stroke={WATER} strokeWidth="2" strokeDasharray="6 4" />
            <polygon points="428,34 423,44 433,44" fill={WATER} />

            <path d="M 405 107 Q 428 107 428 150 L 428 162" fill="none" stroke={WATER} strokeWidth="2" strokeDasharray="6 4" />
            <polygon points="428,168 423,158 433,158" fill={WATER} />

            {/* Constituent note, the way a chart annotates its own line */}
            <text x="208" y="90" fill={RED} fontSize="12" textAnchor="middle"
                  fontFamily={MONO}>Cr(VI)</text>
        </svg>
    );
}
