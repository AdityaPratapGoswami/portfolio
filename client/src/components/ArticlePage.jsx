import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import articles from '../articles';
import '../styles/ArticlePage.css';

const AuthorWidget = ({ className }) => (
    <div className={`author-widget ${className}`}>
        <h3>About the Author</h3>
        <p>Aditya Pratap Goswami</p>
        <p className="author-role"><a href="mailto:adityapratapgoswami07@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>adityapratapgoswami07@gmail.com</a></p>
    </div>
);

const ArticlePage = () => {
    const { slug } = useParams();
    const article = articles.find((a) => a.slug === slug);

    useEffect(() => {
        // Initialize theme from localStorage
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (article) document.title = article.title;
    }, [article]);

    if (!article) return <Navigate to="/" replace />;

    const { title, subtitle, date, readTime, toc, Body } = article;

    return (
        <div className="article-page">
            <nav className="navbar">
                <div className="container">
                    <Link to="/" className="logo">APG.</Link>
                    <div className="nav-actions">
                        <ThemeToggle />
                    </div>
                </div>
            </nav>

            <div className="article-layout">
                <aside className="article-sidebar">
                    <div className="sidebar-content">
                        <div className="toc-widget desktop-only">
                            <h3>Table of Contents</h3>
                            <ul>
                                {toc.map(({ id, label }) => (
                                    <li key={id}><a href={`#${id}`}>{label}</a></li>
                                ))}
                            </ul>
                        </div>
                        <AuthorWidget className="desktop-only" />
                    </div>
                </aside>

                <main className="article-main">
                    <header className="article-header">
                        <h1>{title}</h1>
                        {subtitle && <p className="article-subtitle">{subtitle}</p>}
                        <div className="article-meta">
                            <span>{date}</span> • <span>{readTime}</span>
                        </div>
                    </header>

                    <div className="article-content">
                        <Body />
                        <AuthorWidget className="mobile-only" />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ArticlePage;
