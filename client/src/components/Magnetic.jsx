import { useEffect, useRef } from 'react';
import { createAnimatable } from 'animejs';
import { prefersReducedMotion } from '../hooks/motion';

// Share of the cursor's distance from the centre that the child follows
const PULL_X = 0.146;
const PULL_Y = 0.236;

// Leans its child slightly towards a mouse cursor. Touch and reduced motion get a plain button.
// It moves a wrapper, so the button keeps its own hover transform.
const Magnetic = ({ children }) => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const lean = createAnimatable(el, { x: 382, y: 382, ease: 'outExpo' });

        const move = (e) => {
            const r = el.getBoundingClientRect();
            // measure from where the button rests, not from where it has leaned to
            lean.x((e.clientX - (r.left + r.width / 2 - lean.x())) * PULL_X);
            lean.y((e.clientY - (r.top + r.height / 2 - lean.y())) * PULL_Y);
        };
        const rest = () => {
            lean.x(0);
            lean.y(0);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', rest);
        return () => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', rest);
            lean.revert();
        };
    }, []);

    return <span className="magnetic" ref={ref}>{children}</span>;
};

export default Magnetic;
