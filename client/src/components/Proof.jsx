import { useScrollTrigger } from '../hooks/useScrollTrigger';
import { highlights } from '../data/resume';
import CountUp from './CountUp';

const Proof = () => {
    const { containerRef, isVisible } = useScrollTrigger({ threshold: 0.382 });

    return (
        <section className="proof-section" aria-label="Results in numbers">
            <div className="container">
                <p className="statement-overline">In numbers</p>
                <dl className="proof-grid" ref={containerRef}>
                    {highlights.map(({ value, label, source }) => (
                        <div className="proof-item" key={label}>
                            <dt><CountUp value={value} run={isVisible} /></dt>
                            <dd>{label}<span>{source}</span></dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default Proof;
