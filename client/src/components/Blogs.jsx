import { Link } from 'react-router-dom';
import articles from '../articles';
import { glowLeave, glowMove } from '../hooks/motion';
import RiseHeading from './RiseHeading';

// The three newest; the rest live on /article
const Blogs = () => {
    return (
        <section id="blogs" className="blogs-section">
            <div className="container">
                <div className="section-title-row">
                    <RiseHeading className="section-title">Latest Writing</RiseHeading>
                    <Link to="/article" className="section-title-link">Read more articles &rarr;</Link>
                </div>
                <div className="blogs-grid">
                    {articles.slice(0, 3).map(({ slug, title, date, excerpt }) => (
                        <article className="blog-card glow-card" key={slug} onPointerMove={glowMove} onPointerLeave={glowLeave}>
                            <span className="blog-date">{date}</span>
                            <h3>{title}</h3>
                            <p>{excerpt}</p>
                            <Link to={`/article/${slug}`} target="_blank" rel="noopener noreferrer" className="read-more">Read Article <span className="arrow">&rarr;</span></Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blogs;
