import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/motion';

const DURATION = 1618; // ms

// Counts every number inside a string up from zero, e.g. "30% → 52%" or "₹13.4L"
const CountUp = ({ value, run }) => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || !run) return;
        if (prefersReducedMotion()) {
            el.textContent = value;
            return;
        }
        const parts = value.split(/(\d+(?:\.\d+)?)/);
        let raf;
        const start = performance.now();
        const tick = (now) => {
            const t = Math.min(1, (now - start) / DURATION);
            const eased = 1 - Math.pow(2, -10 * t); // ease-out expo
            el.textContent = parts
                .map((part, i) => {
                    if (i % 2 === 0) return part;
                    const decimals = (part.split('.')[1] || '').length;
                    return (parseFloat(part) * eased).toFixed(decimals);
                })
                .join('');
            if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [run, value]);

    return <span ref={ref}>{value}</span>;
};

export default CountUp;
