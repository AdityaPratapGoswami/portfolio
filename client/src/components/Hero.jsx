import { useCallback, useLayoutEffect, useRef } from 'react';
import { animate, splitText, stagger } from 'animejs';
import { useLoading } from '../context/LoadingContext';
import { prefersReducedMotion, useScrollProgress } from '../hooks/motion';
import Magnetic from './Magnetic';
import RoleScramble from './RoleScramble';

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
    const { isLoading } = useLoading();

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
                    <RoleScramble roles={ROLES} run={!isLoading} />
                    <h1 ref={nameRef}>Aditya <span className="wonk-italic">Pratap</span><br />Goswami</h1>
                    <p className="tagline">I turn vision into execution.</p>
                    <div className="hero-actions">
                        <Magnetic><a href="#contact" className="btn btn-primary">Get in Touch</a></Magnetic>
                        <Magnetic><a href="#experience" className="btn btn-secondary">View Work</a></Magnetic>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
