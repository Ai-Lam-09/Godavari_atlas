/**
 * A framed block on the sheet — ruled, cornered, never rounded.
 * `accent` marks a block that carries a warning or a finding.
 */
export default function GlassCard({ children, className = '', pulse = false, accent = false }) {
    return (
        <div
            className={`neatline ${pulse ? 'border-l-2 border-l-cat-red' : ''} ${accent ? 'border-l-2 border-l-accent' : ''} ${className}`}
        >
            {children}
        </div>
    );
}
