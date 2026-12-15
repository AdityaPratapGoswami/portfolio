import { Link } from 'react-router-dom';
import { useScrollTrigger } from '../hooks/useScrollTrigger';
import { glowLeave, glowMove } from '../hooks/motion';

// Latest role, shown as a featured card with a strip of results.
// bar: [before, after] as a share of the track; relative lifts start at 1 / (1 + lift) and end full.
const FEATURED = {
    date: "Jan '26 – Jul '26 · Latest",
    company: 'Cityflo',
    role: 'Product Management Intern',
    hue: 'var(--hue-1)', // each role takes the next hue in the palette (variables.css)
    blurb: 'Turned first-time riders into regulars through pricing, packs and win-back campaigns.',
    stats: [
        { label: 'Bridge Pack', value: '30% → 52%', bar: [0.3, 0.52], text: 'Trial to full ride-pack conversion. +15.6% RPU, ₹13.4L/mo.' },
        { label: 'Freecash', value: '+3.5%', bar: [0.966, 1], text: 'New-user RPU, promo repackaged as wallet credit. +2.1% 10th-ride conversion, ₹8.5L/mo.' },
        { label: 'Win-back', value: '+10%', bar: [0.909, 1], text: 'Reactivation from targeted lapsed-user campaigns. +8% RPU.' },
        { label: 'Ride 2', value: '+18%', bar: [0.847, 1], text: 'Conversion on price-sensitive routes after fixing Ride 2 drop-off. +8.7% RPU.' },
    ],
};

// Earlier roles, shown as a ledger
const EARLIER = [
    {
        date: "Jun '24 – Sep '24",
        company: 'Eshway',
        hue: 'var(--hue-2)',
        role: 'Product Management Intern',
        metric: { value: '40h → 1h', label: 'project setup time', bar: [1, 0.025] },
        details: [
            'Developed proprietary “Roots” methodology integrating Balanced Scorecard & OKRs.',
            'Compiled investor deck securing $1M funding.',
        ],
    },
    {
        date: "Jul '23 – Sep '23",
        company: 'Paathshala',
        hue: 'var(--hue-3)',
        role: 'Full Stack Web Developer Intern',
        metric: { value: '25% faster', label: 'page loads (MERN stack)', bar: [1, 0.75] },
        details: [
            'Reduced API response times by 20%.',
            'Strengthened app security with JWT & OAuth.',
        ],
    },
    {
        date: "Jun '23 – Jul '23",
        company: 'NoQs Digital',
        hue: 'var(--hue-4)',
        role: 'Data Analyst Intern',
        metric: { value: '+30%', label: 'operational efficiency', bar: [0.769, 1] },
        details: [
            'Honored with “Best Intern Award” by the CEO.',
            'Analyzed 100+ investment records with Excel & Power BI.',
        ],
    },
];

// A tick marks where the number started; the fill slides to where it ended up
const Bar = ({ from, to, hue, delay }) => (
    <div className="xp-bar" aria-hidden="true" style={{ '--from': from, '--to': to, '--hue': hue, '--delay': `${delay}ms` }}>
        <span />
    </div>
);

const Experience = () => {
    // Each block's bars run when that block scrolls into view
    const { containerRef: stripRef, isVisible: stripIn } = useScrollTrigger({ threshold: 0.382 });
    const { containerRef: ledgerRef, isVisible: ledgerIn } = useScrollTrigger({ threshold: 0.236 });

    return (
    <section id="experience" className="xp">
        <div className="xp-wrap">
            <div className="xp-head">
                <h2 className="xp-title">Experience</h2>
                <Link className="xp-resume" to="/resume">Full resume →</Link>
            </div>

            <article
                className="xp-feature glow-card"
                style={{ '--hue': FEATURED.hue }}
                onPointerMove={glowMove}
                onPointerLeave={glowLeave}
            >
                <div className="xp-feature-top">
                    <div className="xp-feature-id">
                        <span className="xp-feature-date">{FEATURED.date}</span>
                        <h3 className="xp-feature-name">{FEATURED.company}</h3>
                        <p className="xp-feature-role">{FEATURED.role}</p>
                    </div>
                    <p className="xp-feature-blurb">{FEATURED.blurb}</p>
                </div>

                <div className={`xp-strip${stripIn ? ' in-view' : ''}`} ref={stripRef}>
                    {FEATURED.stats.map(({ label, value, bar, text }, i) => (
                        <div className={`xp-stat${i === 0 ? ' xp-stat--lead' : ''}`} key={label}>
                            <span className="xp-label">{label}</span>
                            <strong className="xp-num">{value}</strong>
                            <Bar from={bar[0]} to={bar[1]} hue={FEATURED.hue} delay={i * 146} />
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </article>

            <div className={`xp-ledger${ledgerIn ? ' in-view' : ''}`} ref={ledgerRef}>
                <span className="xp-label">Earlier</span>
                {EARLIER.map(({ date, company, role, hue, metric, details }, i) => (
                    <article
                        className="xp-row glow-card"
                        key={company}
                        style={{ '--hue': hue }}
                        onPointerMove={glowMove}
                        onPointerLeave={glowLeave}
                    >
                        <span className="xp-row-date">{date}</span>
                        <div className="xp-row-id">
                            <h3 className="xp-row-name">{company}</h3>
                            <p className="xp-row-role">{role}</p>
                        </div>
                        <div className="xp-row-metric">
                            <strong className="xp-num">{metric.value}</strong>
                            <Bar from={metric.bar[0]} to={metric.bar[1]} hue={hue} delay={i * 146} />
                            <span>{metric.label}</span>
                        </div>
                        <ul>
                            {details.map((d) => <li key={d}>{d}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </div>
    </section>
    );
};

export default Experience;
