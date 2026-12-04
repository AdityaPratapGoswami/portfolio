import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { RESUME_PDF, profile, highlights, sections } from '../data/resume';
import CountUp from './CountUp';
import { glowLeave, glowMove, useSmoothScroll } from '../hooks/motion';
import '../styles/cinematic.css';
import '../styles/ResumePage.css';

// Turns "**bold** text" into <strong>bold</strong> text
const Rich = ({ text }) =>
    text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
            ? <strong key={i}>{part.slice(2, -2)}</strong>
            : part
    );

const Bullets = ({ items }) => (
    <ul className="resume-bullets">
        {items.map((b) => <li key={b}><Rich text={b} /></li>)}
    </ul>
);

const Entry = ({ org, role, dates, note, award, groups, bullets }) => (
    <article className="resume-entry">
        <div className="resume-entry-meta">
            {dates && <span className="resume-dates">{dates}</span>}
            <h3>{org}</h3>
            {role && <p className="resume-role">{role}</p>}
            {note && <span className="resume-note">{note}</span>}
        </div>
        <div className="resume-entry-body">
            {award && <p className="resume-award"><Rich text={award} /></p>}
            {groups?.map(({ label, bullets: gb }) => (
                <div className="resume-group" key={label}>
                    <span className="resume-group-label">{label}</span>
                    <Bullets items={gb} />
                </div>
            ))}
            {bullets && <Bullets items={bullets} />}
        </div>
    </article>
);

const ResumePage = () => {
    const [active, setActive] = useState(sections[0].id);
    useSmoothScroll(); // index links glide; .resume-section scroll-margin keeps headings below the navbar

    // Each role rises into place once as it enters the viewport
    useEffect(() => {
        const observer = new IntersectionObserver(
            (items) => items.forEach((it) => {
                if (it.isIntersecting) {
                    it.target.classList.add('in-view');
                    observer.unobserve(it.target);
                }
            }),
            { rootMargin: '0px 0px -14.6% 0px' }
        );
        document.querySelectorAll('.resume-entry').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        document.title = 'Resume | Aditya Pratap Goswami';
    }, []);

    // Highlight the section currently in view in the side index
    useEffect(() => {
        const observer = new IntersectionObserver(
            (items) => items.forEach((it) => it.isIntersecting && setActive(it.target.id)),
            { rootMargin: '-38% 0px -62% 0px' } // golden split of the viewport
        );
        sections.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <div className="resume-page">
            <nav className="navbar">
                <div className="container">
                    <Link to="/" className="logo">APG.</Link>
                    <div className="nav-actions">
                        <a href={RESUME_PDF} download className="btn btn-primary resume-nav-download">Download PDF</a>
                        <ThemeToggle />
                    </div>
                </div>
            </nav>

            <header className="resume-header">
                <p className="resume-overline">Resume</p>
                <h1>Aditya <span className="wonk-italic">Pratap</span> Goswami</h1>
                <p className="resume-subtitle">
                    {profile.degree} · {profile.school} · Class of {profile.year}
                </p>
                <div className="resume-actions">
                    <a href={RESUME_PDF} download className="btn btn-primary">Download PDF</a>
                    <a href={`mailto:${profile.email}`} className="btn btn-secondary">Email me</a>
                </div>

                <dl className="resume-highlights">
                    {highlights.map(({ value, label, source }) => (
                        <div key={label} className="glow-card" onPointerMove={glowMove} onPointerLeave={glowLeave}>
                            <dt><CountUp value={value} run /></dt>
                            <dd>{label}<span>{source}</span></dd>
                        </div>
                    ))}
                </dl>
            </header>

            <div className="resume-layout">
                <aside className="resume-index">
                    <ul>
                        {sections.map(({ id, title }, i) => (
                            <li key={id}>
                                <a href={`#${id}`} className={active === id ? 'active' : ''}>
                                    <span>{String(i + 1).padStart(2, '0')}</span>{title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </aside>

                <main className="resume-main">
                    {sections.map(({ id, title, entries }, i) => (
                        <section id={id} key={id} className="resume-section">
                            <h2>
                                <span className="resume-section-num">{String(i + 1).padStart(2, '0')}</span>
                                {title}
                            </h2>
                            {entries.map((e) => <Entry key={e.org + (e.dates || '')} {...e} />)}
                        </section>
                    ))}

                    <footer className="resume-footer">
                        <p>Prefer the one-page version?</p>
                        <a href={RESUME_PDF} download className="btn btn-primary">Download PDF</a>
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default ResumePage;
