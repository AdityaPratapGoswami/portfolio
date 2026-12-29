import { useCallback, useEffect, useRef } from 'react';
import { createDrawable, createMotionPath, createTimeline } from 'animejs';
import { prefersReducedMotion, useScrollProgress } from '../hooks/motion';

// Take-off, climb, one loop, cruise. Starts and ends off the edges of the drawing.
const ROUTE =
    'M -20 300 C 160 300 300 292 430 236 C 560 180 640 40 560 34 C 480 28 492 172 640 176 C 820 180 980 60 1220 44';

// A flight path that draws itself with the scroll, with a small aircraft at its tip
const FlightPath = () => {
    const rootRef = useRef(null);
    const routeRef = useRef(null);
    const craftRef = useRef(null);
    const flightRef = useRef(null);
    const progressRef = useRef(0);

    useEffect(() => {
        if (prefersReducedMotion()) return; // CSS shows the finished line instead
        const root = rootRef.current;
        root.dataset.live = '';
        const flight = createTimeline({ autoplay: false, defaults: { ease: 'linear', duration: 1000 } })
            .add(createDrawable(routeRef.current), { draw: ['0 0', '0 1'] }, 0)
            .add(craftRef.current, createMotionPath(routeRef.current), 0);
        flight.seek(progressRef.current * flight.duration);
        flightRef.current = flight;

        return () => {
            flightRef.current = null;
            flight.revert();
            delete root.dataset.live;
        };
    }, []);

    // Seeks to the exact scroll position (Lenis already smooths the scroll itself).
    // Done once the drawing passes mid-screen, so the whole flight is seen.
    const fly = useCallback((p) => {
        progressRef.current = p;
        const flight = flightRef.current;
        flight?.seek(p * flight.duration);
    }, []);
    useScrollProgress(rootRef, fly, 'reveal');

    return (
        <div className="flight" ref={rootRef} aria-hidden="true">
            <svg viewBox="0 0 1200 340">
                <path className="flight-plan" d={ROUTE} />
                <path className="flight-route" d={ROUTE} ref={routeRef} />
                <path className="flight-craft" d="M 15 0 L -10 -9 L -5 0 L -10 9 Z" ref={craftRef} />
            </svg>
        </div>
    );
};

export default FlightPath;
