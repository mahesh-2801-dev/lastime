import React from 'react';
import { motion } from 'framer-motion';

const Butterfly = ({ delay, duration, color, top, startX }) => (
    <motion.div
        initial={{ x: startX, y: '100vh', opacity: 0 }}
        animate={{
            x: [startX, startX + 100, startX - 100, startX + 50],
            y: ['110vh', '-10vh'],
            opacity: [0, 1, 1, 0],
        }}
        transition={{
            duration: duration,
            delay: delay,
            repeat: Infinity,
            ease: "easeInOut"
        }}
        className="absolute z-20 pointer-events-none"
        style={{ top }}
    >
        <div className={`relative w-6 h-6 butterfly-glow ${color}`}>
            <div className="absolute left-0 w-3 h-4 bg-current rounded-full butterfly-wing origin-right" />
            <div className="absolute right-0 w-3 h-4 bg-current rounded-full butterfly-wing origin-left" />
        </div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-20 bg-gradient-to-t from-transparent to-current opacity-30" />
    </motion.div>
);

const Bokeh = ({ size, delay, left, duration }) => (
    <motion.div
        initial={{ y: '110vh', opacity: 0 }}
        animate={{
            y: '-10vh',
            opacity: [0, 0.3, 0],
            scale: [1, 1.5, 1],
        }}
        transition={{
            duration: duration,
            delay: delay,
            repeat: Infinity,
            ease: "linear"
        }}
        className="absolute rounded-full bg-yellow-200/20 blur-xl z-0"
        style={{
            width: size,
            height: size,
            left,
        }}
    />
);

const GardenIntro = () => {
    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-green-900 via-green-800 to-green-950">
            {/* Background Illustration Placeholder */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute bottom-0 w-full h-1/3 bg-green-900/50 blur-3xl rounded-t-[100%]" />
            </div>

            {/* Bokeh Effects */}
            {[...Array(15)].map((_, i) => (
                <Bokeh
                    key={i}
                    size={Math.random() * 100 + 50}
                    left={`${Math.random() * 100}%`}
                    delay={Math.random() * 10}
                    duration={Math.random() * 15 + 10}
                />
            ))}

            {/* Butterflies */}
            {[...Array(8)].map((_, i) => (
                <Butterfly
                    key={i}
                    delay={Math.random() * 5}
                    duration={Math.random() * 10 + 10}
                    startX={Math.random() * 100 + '%'}
                    color={['text-blue-400', 'text-pink-400', 'text-yellow-400', 'text-purple-400'][i % 4]}
                />
            ))}

            {/* House & Character (Stylized with CSS/SVGs) */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative z-10 text-center"
            >
                <div className="relative mb-8 flex justify-center">
                    {/* Stylized Minimal House */}
                    <div className="w-48 h-40 bg-orange-100 rounded-lg relative border-b-4 border-orange-200">
                        <div className="absolute -top-16 left-0 right-0 h-16 bg-red-800 rounded-t-full" />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-20 bg-red-900 rounded-t-md" />
                        <div className="absolute top-8 left-4 w-10 h-10 bg-blue-100 rounded border-2 border-orange-200" />
                        <div className="absolute top-8 right-4 w-10 h-10 bg-blue-100 rounded border-2 border-orange-200" />
                    </div>
                    {/* Particle effect around house */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-2 border-dashed border-yellow-400/20 rounded-full scale-150"
                    />
                </div>

                {/* Character Sprite Simulation */}
                <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex flex-col items-center"
                >
                    <div className="w-12 h-12 bg-pink-200 rounded-full mb-1" />
                    <div className="w-16 h-28 bg-blue-400 rounded-t-2xl relative">
                        <div className="absolute top-0 -left-2 w-4 h-4 bg-pink-200 rounded-full" />
                        <div className="absolute top-0 -right-2 w-4 h-4 bg-pink-200 rounded-full" />
                    </div>
                </motion.div>
            </motion.div>

            {/* Hero Text */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="mt-12 text-center z-20 px-4"
            >
                <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-4 neon-glow drop-shadow-2xl">
                    Happy Birthday, <span className="text-green-400">Kisaa</span>
                </h1>
                <p className="text-xl md:text-2xl font-dancing text-green-200 opacity-80">
                    Welcome to your secret lush garden...
                </p>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="mt-12 text-white/50"
                >
                    <p className="text-sm uppercase tracking-widest mb-2">Scroll to explore</p>
                    <div className="w-px h-12 bg-gradient-to-b from-green-400 to-transparent mx-auto" />
                </motion.div>
            </motion.div>
        </div>
    );
};

export default GardenIntro;
