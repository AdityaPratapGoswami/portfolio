import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, splitText, stagger } from 'animejs';
import { useLoading } from '../context/LoadingContext';
import { prefersReducedMotion, useScrollProgress } from '../hooks/motion';

// Slab widths and heights step down by the golden ratio from the centre outwards
const SLABS = [0, 1, 2, 3, 4];

const ROLES = ["Product Manager", "Full Stack Developer", "Data Analyst"];

// Left edge of every visible letter inside el, in reading order
const letterLefts = (el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const lefts = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        for (let i = 0; i < node.length; i++) {
            if (!node.data[i].trim()) continue;
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            lefts.push(range.getBoundingClientRect().left);
        }
    }
    return lefts;
};

const Hero = () => {
    const [text, setText] = useState('');
    const [roleIndex, setRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [charIndex, setCharIndex] = useState(0);
    const [animationsComplete, setAnimationsComplete] = useState(false);

    const { isLoading } = useLoading();

    const typeSpeedRef = useRef(100);
    const heroRef = useRef(null);
    const nameRef = useRef(null);

    // Slabs part as the hero scrolls away (--hp: 0 at rest, 1 when gone)
    const setHeroProgress = useCallback((p) => {
        heroRef.current?.style.setProperty('--hp', p.toFixed(4));
    }, []);
    useScrollProgress(heroRef, setHeroProgress, 'leave');

    // Once the loader clears, the letters of the name rise into place. The split is undone
    // at the end, so the heading goes back to plain text with its normal kerning.
    useLayoutEffect(() => {
        if (isLoading || prefersReducedMotion()) return;
        const kerned = letterLefts(nameRef.current);
        const split = splitText(nameRef.current, { chars: true });
        // Split letters lose their kerning; hold each one where the real heading has it,
        // so nothing shifts when the split is undone. Read every position before moving any.
        const loose = split.chars.map((c) => letterLefts(c)[0]);
        split.chars.forEach((c, i) => {
            c.style.position = 'relative';
            c.style.left = `${kerned[i] - loose[i]}px`;
        });
        const rise = animate(split.chars, {
            y: ['0.618em', '0em'],
            opacity: [0, 1],
            duration: 900,
            delay: stagger(38, { start: 146 }),
            ease: 'outExpo',
            onComplete: () => split.revert(),
        });
        return () => {
            rise.cancel();
            split.revert();
        };
    }, [isLoading]);

    // Start typewriter once loading is done
    useEffect(() => {
        if (!isLoading) {
            setAnimationsComplete(true);
        }
    }, [isLoading]);

    // Typewriter effect
    useEffect(() => {
        if (!animationsComplete) return;

        const handleType = () => {
            const currentRole = ROLES[roleIndex];

            if (isDeleting) {
                setText(currentRole.substring(0, charIndex - 1));
                setCharIndex(prev => prev - 1);
                typeSpeedRef.current = 50;
            } else {
                setText(currentRole.substring(0, charIndex + 1));
                setCharIndex(prev => prev + 1);
                typeSpeedRef.current = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                setIsDeleting(true);
                typeSpeedRef.current = 2000;
            } else if (isDeleting && charIndex === 0) {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % ROLES.length);
                typeSpeedRef.current = 500;
            }
        };

        const timer = setTimeout(handleType, typeSpeedRef.current);
        return () => clearTimeout(timer);
    }, [charIndex, isDeleting, roleIndex, animationsComplete]);

    return (
        <section id="hero" className={`hero-section ${isLoading ? '' : 'hero-ready'}`} ref={heroRef}>
            <div className="hero-stage" aria-hidden="true">
                {['left', 'right'].map((side) => (
                    <div className={`hero-slabs hero-slabs--${side}`} key={side}>
                        {SLABS.map((i) => <span className="hero-slab" style={{ '--i': i }} key={i} />)}
                    </div>
                ))}
                <div className="hero-floor" />
            </div>
            <div className="container">
                <div className="hero-text hero-centered">
                    <p className="overline cycling-typewriter">{text}<span className="cursor">|</span></p>
                    <h1 ref={nameRef}>Aditya <span className="wonk-italic">Pratap</span><br />Goswami</h1>
                    <p className="tagline">I turn vision into execution.</p>
                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">Get in Touch</a>
                        <a href="#experience" className="btn btn-secondary">View Work</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
