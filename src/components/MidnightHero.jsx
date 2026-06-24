import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Star = ({ delay, size, top, left, duration }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{
            duration: duration,
            delay: delay,
            repeat: Infinity,
            ease: "easeInOut"
        }}
        className="star"
        style={{
            width: size,
            height: size,
            top,
            left,
        }}
    />
);

const MidnightHero = () => {
    const [stars, setStars] = useState([]);

    useEffect(() => {
        const newStars = Array.from({ length: 150 }).map((_, i) => ({
            id: i,
            size: Math.random() * 2 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            delay: Math.random() * 5,
            duration: Math.random() * 3 + 2,
        }));
        setStars(newStars);
    }, []);

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050510]">
            {/* Stars Background */}
            <div className="absolute inset-0 pointer-events-none">
                {stars.map((star) => (
                    <Star key={star.id} {...star} />
                ))}
            </div>

            {/* Crescent Moon */}
            <motion.div
                initial={{ opacity: 0, x: 100, y: -100 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute top-10 right-10 md:top-20 md:right-20 pointer-events-none"
            >
                <div className="relative w-24 h-24 md:w-40 md:h-40 rounded-full bg-transparent border-r-[12px] md:border-r-[20px] border-white/20 moon-glow shadow-[-10px_0_30px_rgba(255,255,255,0.05)]" />
            </motion.div>

            {/* Stardust/Light Streaks */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ x: -100, y: '100%', opacity: 0 }}
                        animate={{ x: '100vw', y: '-20%', opacity: [0, 1, 0] }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            delay: Math.random() * 10,
                            ease: "linear"
                        }}
                        className="absolute w-1 h-[200px] bg-gradient-to-t from-transparent via-purple-400/30 to-transparent rotate-45"
                    />
                ))}
            </div>

            {/* Hero Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative z-10 text-center px-4 max-w-2xl"
            >
                <motion.h1
                    className="text-5xl md:text-8xl font-playfair font-black text-white mb-6 neon-glow-purple tracking-tighter"
                >
                    Happy <br />
                    <span className="text-purple-400">Birthday</span> <br />
                    Kisaa
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-xl md:text-2xl font-dancing text-purple-200/60 leading-relaxed"
                >
                    Under the same stars, celebrating the most special soul in my universe.
                </motion.p>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-12 flex flex-col items-center opacity-30"
            >
                <span className="text-xs uppercase tracking-[0.3em] text-white mb-2">Scroll</span>
                <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
            </motion.div>
        </div>
    );
};

export default MidnightHero;
