import { Link } from 'react-router-dom';
import articles from '../articles';

const Blogs = () => {
    return (
        <section id="blogs" className="blogs-section">
            <div className="container">
                <h2 className="section-title">Latest Writing</h2>
                <div className="blogs-grid">
                    {articles.map(({ slug, title, date, excerpt }) => (
                        <article className="blog-card" key={slug}>
                            <span className="blog-date">{date}</span>
                            <h3>{title}</h3>
                            <p>{excerpt}</p>
                            <Link to={`/article/${slug}`} target="_blank" rel="noopener noreferrer" className="read-more">Read Article &rarr;</Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blogs;
