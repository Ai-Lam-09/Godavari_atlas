import { useEffect, useState, useRef } from 'react';

/**
 * A concise dashboard metric with a consistent tabular figure treatment.
 */
export default function StatCard({ value, label, color, badge }) {
    const [display, setDisplay] = useState(typeof value === 'number' ? '0' : value);
    const ref = useRef(null);

    useEffect(() => {
        const target = typeof value === 'string' ? parseFloat(value.replace(/,/g, '')) : value;
        if (isNaN(target)) { setDisplay(value); return; }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDisplay(target.toLocaleString('en-IN'));
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            let start;
            const step = ts => {
                if (!start) start = ts;
                const p = Math.min((ts - start) / 700, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                setDisplay(Math.floor(eased * target).toLocaleString('en-IN'));
                if (p < 1) requestAnimationFrame(step);
                else setDisplay(target.toLocaleString('en-IN'));
            };
            requestAnimationFrame(step);
            observer.disconnect();
        });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value]);

    return (
        <div ref={ref} className="neatline flex h-full flex-col gap-2 p-4 transition-colors hover:border-accent/50">
            <span
                className="figure-value"
                style={color === 'red' ? { color: 'var(--cat-red)' } : undefined}
            >
                {display}
            </span>
            <span className="figure-label leading-tight">{label}</span>
            {badge && (
                <span
                    className="mt-auto w-fit border px-1.5 py-0.5 text-tick"
                    style={{ color: 'var(--cat-red)', borderColor: 'var(--cat-red)' }}
                >
                    {badge}
                </span>
            )}
        </div>
    );
}
