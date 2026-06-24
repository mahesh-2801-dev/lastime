import React from 'react';
import { motion } from 'framer-motion';

const MediaItem = ({ type, src, index }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ y: -5, scale: 1.02 }}
        className="relative rounded-xl overflow-hidden glass-card group cursor-pointer mb-6"
    >
        {type === 'video' ? (
            <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500"
            />
        ) : (
            <img
                src={src}
                alt={`Gallery index ${index}`}
                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500"
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
            <p className="text-white font-dancing text-lg">A moment to remember ✨</p>
        </div>
    </motion.div>
);

const MediaGrid = () => {
    // Total images: 41, Total videos: 3
    const images = Array.from({ length: 41 }).map((_, i) => ({
        type: 'image',
        src: `/pics/img${i + 1}.jpg`
    }));

    const videos = Array.from({ length: 3 }).map((_, i) => ({
        type: 'video',
        src: `/video/vid${i + 1}.mp4`
    }));

    // Combine and shuffle slightly or just order them
    const mediaItems = [...videos, ...images];

    return (
        <div className="container mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-4">
                    The <span className="text-purple-400">Media Pour</span>
                </h2>
                <p className="text-xl font-dancing text-purple-200/40">Every video and photo, just for you.</p>
            </motion.div>

            {/* Masonry-like columns */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                {mediaItems.map((item, i) => (
                    <MediaItem key={i} {...item} index={i} />
                ))}
            </div>
        </div>
    );
};

export default MediaGrid;
