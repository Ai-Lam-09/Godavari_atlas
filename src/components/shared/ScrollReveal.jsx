/**
 * Kept as a layout passthrough.
 *
 * The Survey Sheet direction carries no scroll choreography — a survey plate
 * does not animate itself into view, and content must never depend on an
 * observer to become readable. The component stays so call sites are
 * unchanged; it simply renders its children.
 */
export default function ScrollReveal({ children, className = '', as: Tag = 'div' }) {
    return <Tag className={className}>{children}</Tag>;
}
