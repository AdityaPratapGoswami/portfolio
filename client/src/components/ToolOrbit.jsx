import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/motion';

// Logos on a 24 x 24 grid, drawn in one colour. SQL has no logo of its own, so it gets a database.
const TOOLS = [
    {
        name: 'Figma',
        brand: '#A259FF',
        logo: (
            <>
                <path d="M12 2H8.5a3.33 3.33 0 0 0 0 6.67H12z" />
                <path d="M12 2h3.5a3.33 3.33 0 0 1 0 6.67H12z" opacity="0.618" />
                <path d="M12 8.67H8.5a3.33 3.33 0 0 0 0 6.67H12z" opacity="0.618" />
                <circle cx="15.4" cy="12" r="3.33" />
                <path d="M12 15.33H8.5A3.33 3.33 0 1 0 12 18.67z" />
            </>
        ),
    },
    {
        name: 'SQL',
        brand: '#4C9BE8',
        logo: (
            <g fill="none" stroke="currentColor" strokeWidth="2">
                <ellipse cx="12" cy="5.5" rx="8" ry="3" />
                <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
            </g>
        ),
    },
    {
        name: 'Python',
        brand: '#4B8BBE',
        logo: (
            <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" />
        ),
    },
    {
        name: 'Power BI',
        brand: '#F2C811',
        logo: (
            <>
                <rect x="14" y="2" width="6" height="20" rx="1.2" opacity="0.382" />
                <rect x="9" y="7" width="6" height="15" rx="1.2" opacity="0.618" />
                <rect x="4" y="12" width="6" height="10" rx="1.2" />
            </>
        ),
    },
    {
        name: 'Tableau',
        brand: '#E97627',
        logo: (
            <g fill="none" stroke="currentColor">
                <path d="M12 8v8M8 12h8" strokeWidth="1.8" />
                <path d="M6 4v6M3 7h6M18 4v6M15 7h6M6 14v6M3 17h6M18 14v6M15 17h6" strokeWidth="1.4" />
                <path d="M12 1v4M10 3h4M12 19v4M10 21h4M2 10v4M0 12h4M22 10v4M20 12h4" strokeWidth="1" />
            </g>
        ),
    },
    {
        name: 'Jira',
        brand: '#2684FF',
        logo: (
            <path d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z" />
        ),
    },
];

const LAP = 38200;              // ms for one full orbit
const TILT = -0.146;            // radians the orbit leans, right side up
const FLATNESS = 0.326;         // orbit height over width
const MIN_RY = 136;             // px: narrow screens get a rounder ring, so neighbours never overlap
const MAX_RX = 486;             // px

// The tools circle the APG mark on a tilted ring: nearer ones larger, further ones dimmer.
// Pointing at one eases the whole orbit to a stop.
const ToolOrbit = () => {
    const rootRef = useRef(null);
    const ringRef = useRef(null);
    const heldRef = useRef(false);

    useEffect(() => {
        const root = rootRef.current;
        const items = [...root.querySelectorAll('.orbit-tool')];
        let angle = Math.PI / 6;
        let speed = 1;
        let rx = 0;
        let ry = 0;
        let raf = 0;
        let last = 0;

        const place = () => {
            items.forEach((el, i) => {
                const a = angle + (i / items.length) * Math.PI * 2;
                const x = Math.cos(a) * rx;
                const y = Math.sin(a) * ry;
                const near = (Math.sin(a) + 1) / 2; // 0 at the back, 1 at the front
                const tx = x * Math.cos(TILT) - y * Math.sin(TILT);
                const ty = x * Math.sin(TILT) + y * Math.cos(TILT);
                el.style.transform = `translate(-50%, -50%) translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${(0.764 + near * 0.236).toFixed(4)})`;
                el.style.setProperty('--near', near.toFixed(3));
                el.style.zIndex = Math.round(near * 10);
            });
        };

        const measure = () => {
            const { clientWidth: w, clientHeight: h } = root;
            rx = Math.min(w / 2 - 46, MAX_RX);
            ry = Math.min(Math.max(rx * FLATNESS, MIN_RY), h / 2 - 62);
            ringRef.current.style.width = `${rx * 2}px`;
            ringRef.current.style.height = `${ry * 2}px`;
            ringRef.current.style.transform = `translate(-50%, -50%) rotate(${TILT}rad)`;
            place();
        };

        const tick = (now) => {
            const dt = Math.min(now - last, 50); // no jump after a paused tab
            last = now;
            speed += ((heldRef.current ? 0 : 1) - speed) * Math.min(1, dt / 236);
            angle = (angle + (dt / LAP) * Math.PI * 2 * speed) % (Math.PI * 2);
            place();
            raf = requestAnimationFrame(tick);
        };

        const resize = new ResizeObserver(measure);
        resize.observe(root);

        // Only runs while it is on screen; reduced motion keeps it still
        const seen = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(raf);
            if (!entry.isIntersecting || prefersReducedMotion()) return;
            last = performance.now();
            raf = requestAnimationFrame(tick);
        });
        seen.observe(root);

        return () => {
            cancelAnimationFrame(raf);
            resize.disconnect();
            seen.disconnect();
        };
    }, []);

    return (
        <div className="orbit" ref={rootRef}>
            <div className="orbit-ring" ref={ringRef} aria-hidden="true" />
            <span className="orbit-core" aria-hidden="true">APG.</span>
            <ul>
                {TOOLS.map(({ name, brand, logo }) => (
                    <li
                        className="orbit-tool"
                        style={{ '--brand': brand }}
                        onPointerEnter={() => { heldRef.current = true; }}
                        onPointerLeave={() => { heldRef.current = false; }}
                        key={name}
                    >
                        <span className="orbit-logo">
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{logo}</svg>
                        </span>
                        <span className="orbit-name">{name}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ToolOrbit;
