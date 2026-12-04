import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { prefersReducedMotion, scrollToY, useMediaQuery, useScrollProgress } from '../hooks/motion';

const EXPERIENCES = [
    {
        date: "Jan '26 – Jul '26",
        company: 'Cityflo',
        role: 'Product Management Intern',
        hue: 152,
        // bar: before and after as a share of the track
        metric: { value: '30% → 52%', label: 'trial to ride pack conversion', from: 0.3, to: 0.52 },
        details: [
            'Launched Bridge Pack to bridge trial → full ridepack: 30%→52% conversion, +15.6% RPU (₹13.4L/mo).',
            'Repackaged promo as Freecash wallet credit: +3.5% RPU (new users), +2.1% 10th-ride conversion (₹8.5L/mo).',
            'Won back churned users with targeted lapsed-user campaigns: +10% reactivation, +8% RPU.',
            'Cracked Ride 2 drop-off on price-sensitive routes: +18% conversion, +8.7% RPU.',
        ],
    },
    {
        date: "Jun '24 – Sep '24",
        company: 'Eshway',
        role: 'Product Management Intern',
        hue: 268,
        metric: { value: '40h → 1h', label: 'project setup time', from: 1, to: 0.025 },
        details: [
            'Developed proprietary "Roots" methodology integrating Balanced Scorecard & OKRs.',
            'Reduced project setup time from 40 to 1 hour.',
            'Compiled investor deck securing $1M funding.',
        ],
    },
    {
        date: "Jul '23 – Sep '23",
        company: 'Paathshala',
        role: 'Full Stack Web Developer Intern',
        hue: 200,
        metric: { value: '25%', label: 'faster page loads', from: 1, to: 0.75 },
        details: [
            'Improved page load speed by 25% using MERN Stack.',
            'Reduced API response times by 20%.',
            'Strengthened app security with JWT & OAuth.',
        ],
    },
    {
        date: "Jun '23 – Jul '23",
        company: 'NoQs Digital',
        role: 'Data Analyst Intern',
        hue: 330,
        metric: { value: '30%', label: 'gain in operational efficiency', from: 0.769, to: 1 },
        details: [
            'Honored with "Best Intern Award" by CEO.',
            'Analyzed 100+ investment records with Excel & Power BI.',
            'Increased operational efficiency by 30%.',
        ],
    },
];

const N = EXPERIENCES.length;
const HOLD = 0.618; // share of each step where the card stays still
const GLIDE_MS = 236; // time constant of the glide: settles in about a second
const pad = (n) => String(n).padStart(2, '0');

const Card = ({ exp, index, active }) => (
    <article
        className={`xp-card${active ? ' is-active' : ''}`}
        style={{ '--hue': exp.hue, '--from': exp.metric.from, '--to': exp.metric.to }}
    >
        {/* The headline number leads; the bar moves from before to after when the role comes up */}
        <div className="xp-hero">
            <strong>{exp.metric.value}</strong>
            <div className="xp-bar" aria-hidden="true"><span /></div>
            <span className="xp-hero-label">{exp.metric.label}</span>
        </div>
        <div className="xp-body">
            <div className="xp-card-top">
                <span className="xp-date">{exp.date}</span>
                <span className="xp-count">{pad(index + 1)} / {pad(N)}</span>
            </div>
            <h3>{exp.company}</h3>
            <p className="xp-role">{exp.role}</p>
            <ul className="xp-details">
                {exp.details.map((d) => <li key={d}>{d}</li>)}
            </ul>
        </div>
    </article>
);

const Experience = () => {
    // Pinned story on wide screens; a plain stacked list on phones or with reduced motion
    const wide = useMediaQuery('(min-width: 900px)');
    const pinned = wide && !prefersReducedMotion();

    const sectionRef = useRef(null);
    const cardsRef = useRef(null);
    const [active, setActive] = useState(0);
    const [swipeIndex, setSwipeIndex] = useState(0);

    // Swipe mode: which card is showing, from the strip's scroll position
    const onSwipe = () => {
        const el = cardsRef.current;
        if (!el?.children.length) return;
        const step = el.children[0].offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
        setSwipeIndex(Math.round(el.scrollLeft / step));
    };
    const swipeTo = (i) => {
        const card = cardsRef.current?.children[i];
        if (card) cardsRef.current.scrollTo({ left: card.offsetLeft - cardsRef.current.offsetLeft, behavior: 'smooth' });
    };

    // Draw the cards at position f (0 = first role, N-1 = last)
    const render = (f) => {
        cardsRef.current?.querySelectorAll('.xp-card').forEach((card, i) => {
            const d = i - f;
            const a = Math.abs(d);
            // A settled card drops its transform so the text renders sharp, not as a bitmap
            card.style.transform = a < 0.001
                ? 'none'
                : `translateY(${d * 38.2}%) rotateX(${-d * 14.6}deg) scale(${1 - Math.min(a, 1) * 0.0618})`;
            card.style.opacity = Math.max(0, 1 - a * 2.618).toFixed(3); // gone by a = 0.382, so two roles never overlap
            card.style.zIndex = String(N - Math.round(a));
            card.style.pointerEvents = a < 0.5 ? 'auto' : 'none';
        });
        setActive(Math.round(f));
    };

    // The cards glide toward where the scroll says they should be, so a fast flick
    // still plays out calmly instead of snapping
    const glide = useRef({ f: 0, target: 0, raf: 0, last: 0, drawn: false });
    const step = (now) => {
        const g = glide.current;
        const dt = Math.min(64, now - (g.last || now));
        g.last = now;
        g.f += (g.target - g.f) * (1 - Math.exp(-dt / GLIDE_MS));
        if (Math.abs(g.target - g.f) < 0.004) { // snap the invisible tail so text turns sharp sooner
            g.f = g.target;
            g.raf = 0;
            g.last = 0;
        } else {
            g.raf = requestAnimationFrame(step);
        }
        render(g.f);
    };
    useEffect(() => () => cancelAnimationFrame(glide.current.raf), []);

    const onProgress = (p) => {
        if (!pinned || !cardsRef.current) return;
        // Half a step of dwell at each end. Within each step the card holds still for
        // 61.8% of the scroll and only moves in the middle 38.2%, eased.
        const raw = Math.min(N - 1, Math.max(0, p * N - 0.5));
        const k = Math.floor(raw);
        const t = Math.min(1, Math.max(0, (raw - k - HOLD / 2) / (1 - HOLD)));
        const g = glide.current;
        g.target = k + t * t * (3 - 2 * t);
        if (!g.drawn) {
            // First call: place the cards at once, no glide from the top
            g.drawn = true;
            g.f = g.target;
            render(g.f);
        } else if (!g.raf) {
            g.raf = requestAnimationFrame(step);
        }
        sectionRef.current?.style.setProperty('--xp-progress', p.toFixed(4));
    };
    useScrollProgress(sectionRef, onProgress, 'pin');

    // Jump to the scroll position where role i sits centred (inverse of the progress maths above)
    const goTo = (i) => {
        const el = sectionRef.current;
        if (!el) return;
        const p = (i + 0.5) / N;
        scrollToY(el.offsetTop + p * (el.offsetHeight - window.innerHeight));
    };

    return (
        <section
            id="experience"
            ref={sectionRef}
            className={`experience-section xp ${pinned ? 'xp--pinned' : 'xp--static'}`}
            style={pinned ? { height: `calc(100vh + ${N} * 100vh)` } : undefined}
        >
            <div className="xp-sticky">
                <div className="container">
                    <div className="section-title-row">
                        <h2 className="section-title">Experience</h2>
                        <Link to="/resume" className="section-title-link">Full resume &rarr;</Link>
                    </div>

                    <div className="xp-stage">
                        {pinned && (
                            <ol className="xp-index">
                                {EXPERIENCES.map((exp, i) => (
                                    <li key={exp.company} className={i === active ? 'active' : ''}>
                                        <button type="button" onClick={() => goTo(i)} aria-current={i === active ? 'step' : undefined}>
                                            <span>{pad(i + 1)}</span>{exp.company}
                                        </button>
                                    </li>
                                ))}
                                <li className="xp-progress" aria-hidden="true"><span /></li>
                            </ol>
                        )}
                        <div className="xp-cards" ref={cardsRef} onScroll={pinned ? undefined : onSwipe}>
                            {EXPERIENCES.map((exp, i) => (
                                <Card exp={exp} index={i} key={exp.company} active={i === (pinned ? active : swipeIndex)} />
                            ))}
                        </div>
                        {!pinned && (
                            <div className="xp-dots" role="tablist" aria-label="Choose a role">
                                {EXPERIENCES.map((exp, i) => (
                                    <button
                                        key={exp.company}
                                        type="button"
                                        role="tab"
                                        aria-selected={i === swipeIndex}
                                        aria-label={exp.company}
                                        className={i === swipeIndex ? 'active' : ''}
                                        onClick={() => swipeTo(i)}
                                    />
                                ))}
                                <span>{pad(swipeIndex + 1)} / {pad(N)}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
