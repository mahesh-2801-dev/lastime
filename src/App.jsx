import React, { useState, useEffect } from 'react';
import BackgroundMusic from './components/BackgroundMusic';
import MidnightHero from './components/MidnightHero';
import MemorySlideshow from './components/MemorySlideshow';
import MediaGrid from './components/MediaGrid';
import FinalLetter from './components/FinalLetter';

function App() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const h = document.documentElement,
                b = document.body,
                st = 'scrollTop',
                sh = 'scrollHeight';
            const progress = (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight);
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <main className="relative min-h-screen selection:bg-purple-500/30 selection:text-white">
            {/* Background music */}
            <BackgroundMusic />

            {/* Hero Section */}
            <MidnightHero />

            {/* Memory Slideshow & Cards */}
            <section className="relative z-10 bg-[#050510]">
                <MemorySlideshow scrollProgress={scrollProgress} />
            </section>

            {/* Media Wall / Waterfall Grid */}
            <section className="relative z-10 bg-gradient-to-b from-[#050510] to-transparent py-20">
                <div className="container mx-auto px-4 mb-20">
                    <h2 className="text-3xl md:text-5xl font-playfair font-bold text-center text-white/80">
                        Our <span className="text-purple-400">Media Wall</span>
                    </h2>
                </div>
                <MediaGrid />
            </section>

            {/* Grand Finale Note */}
            <FinalLetter />

            {/* Footer hint */}
            <div className="pb-10 text-center text-white/10 font-dancing text-sm">
                Happiest Birthday, Kisaa. Forever Yours.
            </div>
        </main>
    );
}

export default App;
