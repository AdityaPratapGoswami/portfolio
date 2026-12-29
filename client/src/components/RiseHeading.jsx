import { useScrollTrigger } from '../hooks/useScrollTrigger';

// A section heading that rises from behind a hidden edge the first time it is seen
const RiseHeading = ({ className = '', children }) => {
    const { containerRef, isVisible } = useScrollTrigger({ threshold: 0.618 });

    return (
        <h2 className={`${className} mask-title${isVisible ? ' is-up' : ''}`.trim()} ref={containerRef}>
            <span className="mask-title-edge">
                <span className="mask-title-line">{children}</span>
            </span>
        </h2>
    );
};

export default RiseHeading;
