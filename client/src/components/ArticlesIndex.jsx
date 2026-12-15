import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import BackgroundCanvas from './BackgroundCanvas';
import articles from '../articles';
import { glowLeave, glowMove, useSmoothScroll } from '../hooks/motion';
import '../styles/ArticlePage.css';
import '../styles/cinematic.css';

// Palette hues from variables.css: the newest article takes the base hue, the rest cycle
const FEATURED_HUE = 'var(--hue-1)';
const HUES = ['var(--hue-2)', 'var(--hue-3)', 'var(--hue-4)'];

const ArticlesIndex = () => {
    const pageRef = useRef(null);
    useSmoothScroll();

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        document.title = 'Writing | Aditya Pratap Goswami';
    }, []);

    // Each block rises in as it comes into view
    useEffect(() => {
        const items = pageRef.current?.querySelectorAll('.rise');
        if (!items?.length) return;
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('in-view');
                    observer.unobserve(e.target);
                }
            }),
            { threshold: 0.146 },
        );
        items.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const [latest, ...earlier] = articles;

    return (
        <div className="article-page article-page--index" ref={pageRef}>
            <BackgroundCanvas instant />

            <nav className="navbar">
                <div className="container">
                    <Link to="/" className="logo">APG.</Link>
                    <div className="nav-actions">
                        <ThemeToggle />
                    </div>
                </div>
            </nav>

            <main className="xp writing-index">
                <div className="xp-wrap">
                    <header className="xp-head rise" style={{ '--i': 0 }}>
                        <h1 className="xp-title">Writing</h1>
                        <span className="writing-count">
                            {articles.length} {articles.length === 1 ? 'article' : 'articles'}
                        </span>
                    </header>

                    {latest && (
                        <div className="rise" style={{ '--i': 1 }}>
                            <Link
                                to={`/article/${latest.slug}`}
                                className="xp-feature glow-card writing-feature"
                                style={{ '--hue': FEATURED_HUE }}
                                onPointerMove={glowMove}
                                onPointerLeave={glowLeave}
                            >
                                <div className="xp-feature-id">
                                    <span className="xp-feature-date">{latest.date} · Latest · {latest.readTime}</span>
                                    <h2 className="xp-feature-name">{latest.title}</h2>
                                    <p className="writing-excerpt">{latest.excerpt}</p>
                                </div>
                                <span className="writing-cta">Read article <span className="arrow">→</span></span>
                            </Link>
                        </div>
                    )}

                    {earlier.length > 0 && (
                        <div className="xp-ledger">
                            <span className="xp-label rise" style={{ '--i': 2 }}>Earlier</span>
                            {earlier.map(({ slug, title, date, readTime, excerpt }, i) => (
                                <div className="rise" style={{ '--i': 3 + i }} key={slug}>
                                    <Link
                                        to={`/article/${slug}`}
                                        className="xp-row glow-card writing-row"
                                        style={{ '--hue': HUES[i % HUES.length] }}
                                        onPointerMove={glowMove}
                                        onPointerLeave={glowLeave}
                                    >
                                        <span className="xp-row-date">{date}</span>
                                        <h2 className="xp-row-name">
                                            {title}{'\u00a0'}<span className="arrow">→</span>
                                        </h2>
                                        <span className="writing-time">{readTime}</span>
                                        <p className="writing-row-excerpt">{excerpt}</p>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ArticlesIndex;
