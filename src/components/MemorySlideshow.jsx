import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PolaroidCard = ({ img, caption, index }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <motion.div
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 5 : -5 }}
            initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -10 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative w-64 h-80 cursor-grab active:cursor-grabbing perspective-1000"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                className="w-full h-full relative preserve-3d"
            >
                {/* Front */}
                <div className="absolute inset-0 w-full h-full bg-white p-4 shadow-xl backface-hidden flex flex-col">
                    <div className="flex-grow bg-gray-200 overflow-hidden relative">
                        <img src={img} alt="Memory" className="w-full h-full object-cover" />
                    </div>
                    <div className="h-16 flex items-center justify-center">
                        <p className="font-dancing text-black text-lg truncate">Click to read ✨</p>
                    </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 w-full h-full bg-orange-50 p-6 shadow-xl backface-hidden rotate-y-180 flex flex-col items-center justify-center text-center border-4 border-white">
                    <p className="font-dancing text-red-800 text-xl leading-relaxed">
                        {caption || "A beautiful memory we shared. Thank you for being in my life! ❤️"}
                    </p>
                    <div className="absolute bottom-4 right-4 text-xs text-red-300">#KisaaSpecial</div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const MemorySlideshow = ({ scrollProgress }) => {
    const [currentBg, setCurrentBg] = useState(0);
    // Using real images from /pics/
    const bgImages = Array.from({ length: 10 }).map((_, i) => `/pics/img${i + 1}.jpg`);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBg(prev => (prev + 1) % bgImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative min-h-[150vh] w-full flex flex-col items-center pt-20">
            {/* Background Slideshow Layer */}
            <div className="sticky top-0 w-full h-screen overflow-hidden z-0">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentBg}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2 }}
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${bgImages[currentBg]})` }}
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60" />
            </div>

            {/* Foreground Interactive Content */}
            <div className="relative z-10 container mx-auto px-4 flex flex-col items-center -mt-[80vh]">
                <motion.h2
                    style={{ opacity: 1 - scrollProgress * 2 }}
                    className="text-4xl md:text-5xl font-playfair font-bold text-center mb-16 neon-glow-purple"
                >
                    Our Favorite <span className="text-purple-400">Chapters</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
                    {[...Array(6)].map((_, i) => (
                        <PolaroidCard
                            key={i}
                            index={i}
                            img={`/pics/img${i + 11}.jpg`}
                            caption={i === 0 ? "You're my everything! 😘" : null}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MemorySlideshow;
