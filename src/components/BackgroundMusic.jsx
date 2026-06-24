import React, { useState, useRef, useEffect } from 'react';
import { Music, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BackgroundMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.log('Audio autoplay blocked', e));
            }
            setIsPlaying(!isPlaying);
        }
    };

    useEffect(() => {
        // Attempt autoplay after first user interaction
        const handleFirstInteraction = () => {
            if (audioRef.current && !isPlaying) {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch(e => console.log('Autoplay failed', e));
            }
            window.removeEventListener('click', handleFirstInteraction);
            window.removeEventListener('scroll', handleFirstInteraction);
            window.removeEventListener('touchstart', handleFirstInteraction);
        };

        window.addEventListener('click', handleFirstInteraction);
        window.addEventListener('scroll', handleFirstInteraction, { once: true });
        window.addEventListener('touchstart', handleFirstInteraction, { once: true });

        return () => {
            window.removeEventListener('click', handleFirstInteraction);
            window.removeEventListener('scroll', handleFirstInteraction);
            window.removeEventListener('touchstart', handleFirstInteraction);
        };
    }, [isPlaying]);

    return (
        <div className="fixed top-6 right-6 z-[100]">
            <audio
                ref={audioRef}
                src="/audio/bg_music.mp3"
                loop
                preload="auto"
            />
            <motion.button
                onClick={togglePlay}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative p-4 flex items-center justify-center glass-card overflow-hidden transition-colors ${isPlaying ? 'border-purple-500/40' : 'border-white/10'
                    }`}
            >
                {/* Animated background glow */}
                <AnimatePresence>
                    {isPlaying && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-purple-500/10 blur-xl group-hover:bg-purple-500/20 transition-all"
                        />
                    )}
                </AnimatePresence>

                <div className={`relative z-10 ${isPlaying ? 'text-purple-300' : 'text-white/60'}`}>
                    {isPlaying ? <Music className="w-6 h-6 animate-pulse" /> : <Music2 className="w-6 h-6" />}
                </div>
            </motion.button>
        </div>
    );
};

export default BackgroundMusic;
