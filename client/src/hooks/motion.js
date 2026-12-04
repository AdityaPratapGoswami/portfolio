import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True while a media query matches; updates on change. */
export const useMediaQuery = (query) => {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
    useEffect(() => {
        const mql = window.matchMedia(query);
        const onChange = () => setMatches(mql.matches);
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
    }, [query]);
    return matches;
};

/**
 * Weighted smooth scrolling. Skipped for reduced motion.
 * Same-page #anchor links glide to their target. Lenis honours each target's CSS scroll-margin-top,
 * which is what keeps headings clear of the fixed navbar; anchorOffset adds to it.
 */
export const useSmoothScroll = (anchorOffset = 0) => {
    useEffect(() => {
        if (prefersReducedMotion()) return;
        const lenis = new Lenis({ lerp: 0.1 });
        window.__lenis = lenis;
        let id = requestAnimationFrame(function loop(t) {
            lenis.raf(t);
            id = requestAnimationFrame(loop);
        });

        const onClick = (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;
            const target = document.getElementById(link.getAttribute('href').slice(1));
            if (!target) return;
            e.preventDefault();
            lenis.scrollTo(target, { offset: anchorOffset });
        };
        document.addEventListener('click', onClick);

        return () => {
            document.removeEventListener('click', onClick);
            cancelAnimationFrame(id);
            lenis.destroy();
            delete window.__lenis;
        };
    }, [anchorOffset]);
};

/** Scroll to a y position, through Lenis when it is running. */
export const scrollToY = (y) => {
    if (window.__lenis) window.__lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
};

/**
 * Calls onProgress(p, rect) with 0..1 as the element moves through the viewport.
 * mode 'pin':    0 when the top reaches the viewport top, 1 when the bottom reaches the viewport bottom
 * mode 'leave':  0 at rest, 1 once the element has scrolled fully off the top
 * mode 'reveal': 0 when the top hits 85% of the viewport, 1 when the bottom passes the middle
 */
export const useScrollProgress = (ref, onProgress, mode = 'reveal') => {
    const cb = useRef(onProgress);
    useEffect(() => {
        cb.current = onProgress;
    }, [onProgress]);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let raf = 0;
        const update = () => {
            raf = 0;
            const r = el.getBoundingClientRect();
            const vh = window.innerHeight;
            let p;
            if (mode === 'pin') p = -r.top / Math.max(1, r.height - vh);
            else if (mode === 'leave') p = -r.top / Math.max(1, r.height);
            else p = (vh * 0.85 - r.top) / Math.max(1, vh * 0.35 + r.height);
            cb.current(Math.min(1, Math.max(0, p)), r);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            cancelAnimationFrame(raf);
        };
    }, [ref, mode]);
};

/** Pointer handlers for cards that tilt toward the cursor and carry a moving sheen. */
export const glowMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--tilt-x', `${(0.5 - y) * 6.18}deg`);
    el.style.setProperty('--tilt-y', `${(x - 0.5) * 6.18}deg`);
};

export const glowLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
};
