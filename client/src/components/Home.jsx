import { useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Statement from './Statement';
import About from './About';
import FlightPath from './FlightPath';
import Experience from './Experience';
import Proof from './Proof';
import Projects from './Projects';
import Blogs from './Blogs';
import Closing from './Closing';
import Footer from './Footer';
import BackgroundCanvas from './BackgroundCanvas';
import ScrollToTop from './ScrollToTop';
import { LoadingProvider, useLoading } from '../context/LoadingContext';
import { useSmoothScroll } from '../hooks/motion';
import '../styles/cinematic.css';

const HomeContent = () => {
    const { isLoading, setLoadingComplete } = useLoading();
    useSmoothScroll();

    useEffect(() => {
        document.title = "Aditya";
    }, []);

    return (
        <>
            <ScrollToTop />
            <BackgroundCanvas onLoaded={setLoadingComplete} className={isLoading ? 'canvas-loader' : ''} />
            <a href="#main-content" className="skip-link">Skip to main content</a>

            <Navbar />

            <div className={`content-wrapper ${isLoading ? 'loading-blur' : ''}`}>
                <main id="main-content">
                    <Hero />
                    <Statement />
                    <About />
                    <FlightPath />
                    <Experience />
                    <Proof />
                    <Projects />
                    <Blogs />
                    <Closing />
                    <Footer />
                </main>
            </div>
        </>
    );
};

const Home = () => {
    return (
        <LoadingProvider>
            <HomeContent />
        </LoadingProvider>
    );
};

export default Home;
