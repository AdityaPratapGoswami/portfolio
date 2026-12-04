import { useCallback, useRef } from 'react';
import { prefersReducedMotion, useScrollProgress } from '../hooks/motion';

// Words light up one by one as the block scrolls past.
const OVERLINE = 'How I work';
const TEXT =
    'I start with the problem, not the solution. I find the one step where people drop off, build the smallest fix myself, and let real numbers decide what ships next. Part product manager, part engineer, accountable for the outcome.';

const WORDS = TEXT.split(' ');
const DIM = 0.146; // phi^-4: unread words stay faint but legible

const Statement = () => {
    const ref = useRef(null);

    const paint = useCallback((p) => {
        const words = ref.current?.querySelectorAll('.lit-word');
        if (!words) return;
        const lit = prefersReducedMotion() ? words.length : p * words.length * 1.15;
        words.forEach((w, i) => {
            const t = Math.min(1, Math.max(0, lit - i));
            w.style.opacity = (DIM + (1 - DIM) * t).toFixed(3);
        });
    }, []);
    useScrollProgress(ref, paint, 'reveal');

    return (
        <section className="statement-section" aria-label={OVERLINE}>
            <div className="container">
                <p className="statement-overline">{OVERLINE}</p>
                <p className="statement-text" ref={ref}>
                    {WORDS.map((w, i) => (
                        <span className="lit-word" key={i}>{w} </span>
                    ))}
                </p>
            </div>
        </section>
    );
};

export default Statement;
