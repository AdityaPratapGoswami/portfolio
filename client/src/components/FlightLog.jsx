import { useCallback, useEffect, useRef } from 'react';
import { createDrawable, createMotionPath, createTimeline } from 'animejs';
import { prefersReducedMotion, useMediaQuery, useScrollProgress } from '../hooks/motion';

// Oldest first: the aircraft reaches them in this order
const STOPS = [
    { year: '2018', name: 'Mayoor School', detail: 'Class 10th, Sri Ganganagar' },
    { year: '2020', name: 'Lav Kush Modal School', detail: 'Class 12th, Sri Ganganagar' },
    { year: '2027', name: 'IIT Bombay', detail: 'B.Tech, Aerospace Engineering' },
];

// route: flown by the aircraft. onward: the dashed line beyond it, still to be flown.
// at: where each stop sits on the route. Labels hang below and to the right of it.
const WIDE = {
    size: [1000, 380],
    route: 'M 0 276 C 20 276 36 274 60 268 C 170 240 250 214 380 182 C 500 152 618 128 606 62 C 596 12 522 30 540 88 C 560 150 660 112 740 78 C 758 70 772 64 786 59',
    onward: 'M 786 59 C 860 34 930 18 1000 8',
    at: [[60, 268], [380, 182], [740, 78]],
};
const NARROW = {
    size: [320, 470],
    route: 'M 4 440 C 6 410 10 388 16 366 C 26 320 30 270 44 222 C 58 170 72 120 92 74 C 96 64 101 54 106 45',
    onward: 'M 106 45 C 116 28 126 14 138 0',
    at: [[16, 366], [44, 222], [92, 74]],
};

// How far along the path (0..1) it passes closest to a point
const fractionAt = (path, [x, y]) => {
    const total = path.getTotalLength();
    let best = 0;
    let nearest = Infinity;
    for (let i = 0; i <= 200; i++) {
        const p = path.getPointAtLength((i / 200) * total);
        const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < nearest) {
            nearest = d;
            best = i / 200;
        }
    }
    return best;
};

// Education as a climb: the line draws with the scroll and each stop lights up as the aircraft passes
const FlightLog = () => {
    const { size: [w, h], route, onward, at } = useMediaQuery('(max-width: 720px)') ? NARROW : WIDE;

    const rootRef = useRef(null);
    const routeRef = useRef(null);
    const craftRef = useRef(null);
    const flightRef = useRef(null);
    const progressRef = useRef(0);

    const seek = useCallback(() => {
        const { timeline, marks } = flightRef.current ?? {};
        if (!timeline) return;
        const p = progressRef.current;
        timeline.seek(p * timeline.duration);
        rootRef.current.querySelectorAll('.log-stop').forEach((el, i) => {
            el.classList.toggle('is-lit', p >= marks[i]);
        });
    }, []);

    useEffect(() => {
        if (prefersReducedMotion()) return; // CSS shows the finished climb instead
        const root = rootRef.current;
        root.dataset.live = '';
        const timeline = createTimeline({ autoplay: false, defaults: { ease: 'linear', duration: 1000 } })
            .add(createDrawable(routeRef.current), { draw: ['0 0', '0 1'] }, 0)
            .add(craftRef.current, createMotionPath(routeRef.current), 0);
        flightRef.current = { timeline, marks: at.map((point) => fractionAt(routeRef.current, point)) };
        seek();

        return () => {
            flightRef.current = null;
            timeline.revert();
            delete root.dataset.live;
        };
    }, [at, seek]);

    // Takes off once the start of the climb is on screen; lands the last stop while the whole card still is
    const fly = useCallback((_, rect) => {
        const vh = window.innerHeight;
        const from = vh - rect.height * 0.7;
        const to = Math.min(vh * 0.3, from - vh * 0.25);
        progressRef.current = Math.min(1, Math.max(0, (from - rect.top) / (from - to)));
        seek();
    }, [seek]);
    useScrollProgress(rootRef, fly);

    return (
        <div className="log" ref={rootRef} style={{ aspectRatio: `${w} / ${h}` }}>
            <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
                <path className="log-plan" d={route} />
                <path className="log-plan" d={onward} />
                <path className="log-route" d={route} ref={routeRef} key={route} />
                <path className="log-craft" d="M 15 0 L -10 -9 L -5 0 L -10 9 Z" ref={craftRef} />
            </svg>
            <ol>
                {STOPS.map(({ year, name, detail }, i) => (
                    <li
                        className="log-stop"
                        style={{ left: `${(at[i][0] / w) * 100}%`, top: `${(at[i][1] / h) * 100}%` }}
                        key={year}
                    >
                        <span className="log-year">{year}</span>
                        <strong className="log-name">{name}</strong>
                        <span className="log-detail">{detail}</span>
                    </li>
                ))}
            </ol>
        </div>
    );
};

export default FlightLog;
