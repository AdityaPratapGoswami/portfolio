import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { prefersReducedMotion } from '../hooks/motion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DECODE = 1000; // ms to resolve one role into the next
const HOLD = 2618; // ms a finished role stays up
const GLYPH_FRAMES = 18; // times the unresolved letters change during one decode

// Cycles through roles; each one decodes out of the last, left to right
const RoleScramble = ({ roles, run }) => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!run) return;
        const calm = prefersReducedMotion();
        let index = 0;
        let previous = '';
        let timer;
        let decode;

        const show = () => {
            const role = roles[index];
            const done = () => {
                el.textContent = role;
                previous = role;
                index = (index + 1) % roles.length;
                timer = setTimeout(show, HOLD);
            };
            if (calm) return done();

            const state = { p: 0 };
            decode = animate(state, {
                p: 1,
                duration: DECODE,
                ease: 'linear',
                onUpdate: () => {
                    const length = Math.round(previous.length + (role.length - previous.length) * state.p);
                    const solved = Math.floor(role.length * state.p);
                    const frame = Math.floor(state.p * GLYPH_FRAMES);
                    let text = role.slice(0, solved);
                    for (let i = solved; i < length; i++) {
                        text += role[i] === ' ' ? ' ' : GLYPHS[(i * 7 + frame * 11) % GLYPHS.length];
                    }
                    el.textContent = text || '\u00a0';
                },
                onComplete: done,
            });
        };
        show();

        return () => {
            clearTimeout(timer);
            decode?.cancel();
        };
    }, [roles, run]);

    return (
        <p className="overline role-scramble">
            <span className="xp-sr">{roles.join(', ')}</span>
            <span aria-hidden="true" ref={ref}>&nbsp;</span>
        </p>
    );
};

export default RoleScramble;
