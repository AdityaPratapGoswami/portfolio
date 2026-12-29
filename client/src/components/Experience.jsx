import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, spring } from 'animejs';
import { glowLeave, glowMove, prefersReducedMotion } from '../hooks/motion';
import RiseHeading from './RiseHeading';

// Roles, newest first. Each card stacks on the one before it as you scroll.
// hue: the next colour in the palette (variables.css).
// value: the last number runs when it scrolls into view; from is where it starts (0 if absent).
// bar: [before, after] as a share of the track; relative lifts start at 1 / (1 + lift) and end full.
const ROLES = [
    {
        date: "Jan '26 – Jul '26 · Latest",
        company: 'Cityflo',
        role: 'Product Management Intern',
        hue: 'var(--hue-1)',
        hero: { value: '30% → 52%', from: 30, label: 'Bridge Pack: trial to full ride-pack conversion', note: '+15.6% RPU, ₹13.4L/mo', bar: [0.3, 0.52] },
        blurb: 'Turned first-time riders into regulars through pricing, packs and win-back campaigns.',
        stats: [
            { label: 'Freecash', value: '+3.5%', bar: [0.966, 1], text: 'New-user RPU, promo repackaged as wallet credit. ₹8.5L/mo.' },
            { label: 'Win-back', value: '+10%', bar: [0.909, 1], text: 'Reactivation from targeted lapsed-user campaigns.' },
            { label: 'Ride 2', value: '+18%', bar: [0.847, 1], text: 'Conversion on price-sensitive routes after fixing Ride 2 drop-off.' },
        ],
    },
    {
        date: "Jun '24 – Sep '24",
        company: 'Eshway',
        role: 'Product Management Intern',
        hue: 'var(--hue-2)',
        hero: { value: '40h → 1h', from: 40, label: 'Project setup time', bar: [1, 0.025] },
        details: [
            'Developed proprietary “Roots” methodology integrating Balanced Scorecard & OKRs.',
            'Compiled investor deck securing $1M funding.',
        ],
    },
    {
        date: "Jul '23 – Sep '23",
        company: 'Paathshala',
        role: 'Full Stack Web Developer Intern',
        hue: 'var(--hue-3)',
        hero: { value: '25% faster', label: 'Page loads (MERN stack)', bar: [1, 0.75] },
        details: [
            'Reduced API response times by 20%.',
            'Strengthened app security with JWT & OAuth.',
        ],
    },
    {
        date: "Jun '23 – Jul '23",
        company: 'NoQs Digital',
        role: 'Data Analyst Intern',
        hue: 'var(--hue-4)',
        hero: { value: '+30%', label: 'Operational efficiency', bar: [0.769, 1] },
        details: [
            'Honored with “Best Intern Award” by the CEO.',
            'Analyzed 100+ investment records with Excel & Power BI.',
        ],
    },
];

const pad = (n) => String(n).padStart(2, '0');

// A tick marks where the number started; the fill slides to where it ended up
const Bar = ({ from, to }) => (
    <div className="xp-bar" aria-hidden="true" style={{ '--from': from, '--to': to }}>
        <span />
    </div>
);

// Screen readers always get the final value; only the visible copy runs
const Num = ({ value, from = 0, className = '' }) => (
    <strong className={`xp-num ${className}`}>
        <span className="xp-sr">{value}</span>
        <span aria-hidden="true" data-run data-value={value} data-from={from}>{value}</span>
    </strong>
);

// Splits "30% → 52%" into the text around its last number, and that number
const lastNumber = (value) => {
    const [, before, number, after] = value.match(/^(.*?)(\d+(?:\.\d+)?)(\D*)$/);
    return { before, to: parseFloat(number), after, decimals: (number.split('.')[1] || '').length };
};

// Where cards pin, read from the CSS so the two never disagree
const pinLine = (el) => parseFloat(getComputedStyle(el).getPropertyValue('--xs-top')) || 0;

const Experience = () => {
    const listRef = useRef(null);
    const [active, setActive] = useState(0);
    const navRef = useRef(null);
    const glideRef = useRef(null);

    useEffect(() => {
        const list = listRef.current;
        if (!list) return;
        const anchors = [...list.querySelectorAll('.xs-anchor')];
        const cards = [...list.querySelectorAll('.xs-card')];

        // Every card takes the height of the tallest, so each one fully covers the last.
        // Cards only pin when they fit below the pin line; a pinned card taller than the
        // screen would hide its own bottom.
        const size = () => {
            list.style.removeProperty('--xs-h');
            const h = Math.max(...cards.map((c) => c.offsetHeight));
            list.style.setProperty('--xs-h', `${h}px`);
            const room = document.documentElement.clientHeight - pinLine(list) - 16;
            list.dataset.stack = h <= room ? 'on' : 'off';
        };
        size();
        // Watch the card contents, not the list: the shared min-height holds the list's
        // size fixed, so it would never report content getting shorter.
        const ro = new ResizeObserver(size);
        list.querySelectorAll('.xs-body > *, .xs-panel > *').forEach((el) => ro.observe(el));
        document.fonts?.ready.then(size);
        window.addEventListener('resize', size);

        // The current role is the last one whose anchor (not sticky) has reached the pin line
        let frame = 0;
        const update = () => {
            frame = 0;
            const pin = pinLine(list);
            let current = 0;
            anchors.forEach((a, i) => {
                if (a.getBoundingClientRect().top <= pin + 1) current = i;
            });
            setActive(current);
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            ro.disconnect();
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            window.removeEventListener('resize', size);
            cancelAnimationFrame(frame);
        };
    }, []);

    // Each number and its bar run together, once, when the number is inside the screen.
    // The margin stays small: a pinned card stops moving, so its lowest number must already count.
    useEffect(() => {
        if (prefersReducedMotion()) return; // numbers are already final; CSS fills the bars
        const metrics = [...listRef.current.querySelectorAll('[data-metric]')].map((el) => {
            const num = el.querySelector('[data-run]');
            const bar = el.querySelector('.xp-bar');
            const from = parseFloat(num.dataset.from);
            const { before, to, after, decimals } = lastNumber(num.dataset.value);
            const barFrom = parseFloat(bar.style.getPropertyValue('--from'));
            const barTo = parseFloat(bar.style.getPropertyValue('--to'));
            const paint = (p) => {
                num.textContent = before + (from + (to - from) * p).toFixed(decimals) + after;
                bar.firstChild.style.width = `${(barFrom + (barTo - barFrom) * p) * 100}%`;
            };
            paint(0);
            return { num, paint };
        });

        const runs = [];
        const io = new IntersectionObserver((entries) => {
            entries.filter((e) => e.isIntersecting).forEach((e, i) => {
                io.unobserve(e.target);
                const { paint } = metrics.find((m) => m.num === e.target);
                const state = { p: 0 };
                runs.push(animate(state, {
                    p: 1,
                    duration: 1618,
                    delay: i * 146,
                    ease: 'inOutQuart',
                    onUpdate: () => paint(state.p),
                    onComplete: () => paint(1),
                }));
            });
        }, { rootMargin: '0px 0px -9% 0px' });
        metrics.forEach(({ num }) => io.observe(num));

        return () => {
            io.disconnect();
            runs.forEach((r) => r.cancel());
            metrics.forEach(({ paint }) => paint(1));
        };
    }, []);

    // One highlight glides between the roles
    useEffect(() => {
        const nav = navRef.current;
        const place = (glide) => {
            const item = nav.querySelectorAll('.xs-nav-item')[active];
            if (!item.offsetHeight) return; // list is hidden on phones
            glideRef.current.style.height = `${item.offsetHeight}px`;
            animate(glideRef.current, {
                y: item.offsetTop,
                ...(glide ? { ease: spring({ bounce: 0.2, duration: 500 }) } : { duration: 0 }),
            });
        };
        place(!prefersReducedMotion());
        let first = true; // an observer reports once straight away; that must not cut the glide short
        const ro = new ResizeObserver(() => {
            if (!first) place(false);
            first = false;
        });
        ro.observe(nav);
        return () => ro.disconnect();
    }, [active]);

    const goTo = (i) => {
        const list = listRef.current;
        const anchor = list?.querySelectorAll('.xs-anchor')[i];
        if (!anchor) return;
        const y = anchor.getBoundingClientRect().top + window.scrollY - pinLine(list);
        if (window.__lenis) window.__lenis.scrollTo(y);
        else window.scrollTo({ top: y, behavior: 'smooth' });
    };

    return (
        <section id="experience" className="xp xs">
            <div className="xp-wrap xs-wrap">
                <aside className="xs-side">
                    <RiseHeading className="xp-title">Experience</RiseHeading>
                    <div className="xs-nav" ref={navRef}>
                        <span className="xs-nav-glide" ref={glideRef} style={{ '--hue': ROLES[active].hue }} aria-hidden="true" />
                        <ol>
                            {ROLES.map(({ company, hue }, i) => (
                                <li key={company}>
                                    <button
                                        type="button"
                                        className={`xs-nav-item${active === i ? ' is-active' : ''}`}
                                        style={{ '--hue': hue }}
                                        aria-current={active === i ? 'step' : undefined}
                                        onClick={() => goTo(i)}
                                    >
                                        <span className="xs-nav-num">{pad(i + 1)}</span>
                                        {company}
                                    </button>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <Link className="xp-resume" to="/resume">Full resume →</Link>
                </aside>

                <div className="xs-list" ref={listRef}>
                    {ROLES.map(({ date, company, role, hue, hero, blurb, stats, details }, i) => (
                        <Fragment key={company}>
                            <div className="xs-anchor" aria-hidden="true" />
                            <article
                                className="xs-card"
                                style={{ '--hue': hue, zIndex: i + 1 }}
                            >
                                <div
                                    className="xs-panel glow-card"
                                    data-metric
                                    // set here too: the shared .glow-card rule would otherwise reset it to the base hue
                                    style={{ '--hue': hue }}
                                    onPointerMove={glowMove}
                                    onPointerLeave={glowLeave}
                                >
                                    <Num className="xs-hero" value={hero.value} from={hero.from} />
                                    <Bar from={hero.bar[0]} to={hero.bar[1]} />
                                    <span className="xs-hero-label">{hero.label}</span>
                                    {hero.note && <span className="xs-hero-note">{hero.note}</span>}
                                </div>

                                <div className="xs-body">
                                    <span className="xs-step">{pad(i + 1)}</span>
                                    <span className="xs-date">{date}</span>
                                    <h3 className="xs-name">{company}</h3>
                                    <p className="xs-role">{role}</p>
                                    {blurb && <p className="xs-blurb">{blurb}</p>}

                                    {stats && (
                                        <div className="xs-stats">
                                            {stats.map((s) => (
                                                <div className="xs-stat" data-metric key={s.label}>
                                                    <div className="xs-stat-head">
                                                        <span className="xp-label">{s.label}</span>
                                                        <Num value={s.value} />
                                                    </div>
                                                    <Bar from={s.bar[0]} to={s.bar[1]} />
                                                    <p>{s.text}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {details && (
                                        <ul className="xs-details">
                                            {details.map((d) => <li key={d}>{d}</li>)}
                                        </ul>
                                    )}

                                    <span className="xs-count" aria-hidden="true">
                                        {pad(i + 1)} / {pad(ROLES.length)}
                                    </span>
                                </div>
                            </article>
                        </Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
