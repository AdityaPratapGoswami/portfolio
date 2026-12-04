import { useScrollTrigger } from '../hooks/useScrollTrigger';

const LINES = [
    { text: 'Ideas are cheap,' },
    { text: 'execution compounds.', accent: true },
];

const Closing = () => {
    const { containerRef, isVisible } = useScrollTrigger({ threshold: 0.382 });

    return (
        <section className={`closing-section ${isVisible ? 'in-view' : ''}`} ref={containerRef}>
            <div className="container">
                <h2 className="closing-text">
                    {LINES.map(({ text, accent }, i) => (
                        <span className="closing-line" key={text} style={{ '--i': i }}>
                            <span className={accent ? 'wonk-italic' : undefined}>{text}</span>
                        </span>
                    ))}
                </h2>
            </div>
        </section>
    );
};

export default Closing;
