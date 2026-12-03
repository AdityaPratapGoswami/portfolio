import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import articles from '../articles';
import '../styles/ArticlePage.css';

const ArticlesIndex = () => {
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        document.title = 'Writing | Aditya Pratap Goswami';
    }, []);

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

            <main className="articles-index">
                <header className="article-header">
                    <h1>Writing</h1>
                    <div className="article-meta">
                        {articles.length} {articles.length === 1 ? 'article' : 'articles'}
                    </div>
                </header>

                <ul className="articles-list">
                    {articles.map(({ slug, title, date, readTime, excerpt }) => (
                        <li key={slug}>
                            <Link to={`/article/${slug}`} className="articles-list-item">
                                <div className="article-meta">
                                    <span>{date}</span> • <span>{readTime}</span>
                                </div>
                                <h2>{title}</h2>
                                <p>{excerpt}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </main>
        </div>
    );
};

export default ArticlesIndex;
