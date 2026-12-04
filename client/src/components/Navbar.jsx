import { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { scrollToY } from '../hooks/motion';

const MENU = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Blogs', href: '#blogs' },
    { label: 'Contact', href: '#contact' },
    { label: 'Resume', route: '/resume' },
];

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Scroll to the top without leaving a #hash in the address bar
    const goHome = (e) => {
        e.preventDefault();
        closeMenu();
        window.history.replaceState(null, '', window.location.pathname);
        scrollToY(0);
    };

    return (
        <nav className="navbar">
            <div className="container">
                <a href="/" className="logo" onClick={goHome}>APG.</a>

                {/* Desktop Nav */}
                <ul className="nav-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#experience">Experience</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#blogs">Blogs</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><Link to="/resume">Resume</Link></li>
                </ul>

                <div className="nav-actions">
                    <ThemeToggle />

                    {/* Mobile Menu Button */}
                    <button className="mobile-menu-btn" aria-label="Toggle Menu" onClick={toggleMenu}>
                        <div className={`hamburger-icon ${isMenuOpen ? 'open' : ''}`}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`} aria-hidden={!isMenuOpen}>
                    <ol className="mobile-nav-links">
                        {MENU.map(({ label, href, route }, i) => (
                            <li key={label} style={{ '--i': i }}>
                                {route
                                    ? <Link to={route} onClick={closeMenu}><span>{String(i + 1).padStart(2, '0')}</span>{label}</Link>
                                    : <a href={href} onClick={closeMenu}><span>{String(i + 1).padStart(2, '0')}</span>{label}</a>}
                            </li>
                        ))}
                    </ol>
                    <div className="mobile-menu-footer" style={{ '--i': MENU.length }}>
                        <a href="mailto:adityapratapgoswami07@gmail.com">adityapratapgoswami07@gmail.com</a>
                        <div className="mobile-menu-socials">
                            <a href="https://www.linkedin.com/in/aditya-pratap-goswami/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            <a href="https://github.com/AdityaPratapGoswami" target="_blank" rel="noopener noreferrer">GitHub</a>
                            <a href="https://x.com/AdityaPgoswami" target="_blank" rel="noopener noreferrer">X</a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
