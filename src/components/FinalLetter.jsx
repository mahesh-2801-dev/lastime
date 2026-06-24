import React from 'react';
import { motion } from 'framer-motion';

const FinalLetter = () => {
    const messageLines = [
        "Happy birthday 💖 my Kisaa 💞",
        "Wish you many many more returns of the day my baby 💋👥 you're my hero💞 my handsome 😍 my rowdy 🥰 my cutiee ❤️😘 my king 😅 my world ☺️ my happiness my sweetheart💝 my special one God's gift 🎁❤️ my 🧸.",
        "I so much 💝 love you my hero. I wish to spend more coming birthdays 🎂🥳 with you and be a part of your life 💋💙💘. And thank you for accepting me with all my ups and downs 🥺😊☺️ — we never gave up on each other 🤗👥 and you make me feel happy 😊.",
        "You are the best person in my life 😍🥰. I feel so lucky to have you as my love 💙💞💗💖💝💝. I am sooo happy you came into my life 💋💖. Have a wonderful, beautiful, and amazing day ❤️💞💝. Enjoy this very special day 😅🥳🥳.",
        "Success in every walk of your life 🎉🎊🎊🎊 — you truly deserve it ✨💯🙌. My ❤️ stay always happy 😍😅, stay always with me. You're my happiness 😊, keep smiling 😀😊.",
        "Once again happy birthday 🎂 to you 😘💖 my special girl 🤍💞💋👥. Love you sooo much 🤍💙💛🧡. Here's to achieving big dreams & accomplishing goals together 🌟. You should be happy wherever you are."
    ];

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-transparent to-[#050510] px-6 py-32 overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-purple-900/20 blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-2xl w-full">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.8 } },
                        hidden: {}
                    }}
                    className="text-center space-y-8"
                >
                    {messageLines.map((line, idx) => (
                        <motion.p
                            key={idx}
                            variants={{
                                hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
                                visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
                            }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className={`text-lg md:text-xl leading-relaxed text-purple-100/90 font-medium ${idx === 0 ? 'text-3xl md:text-5xl font-playfair font-black text-white neon-glow-purple mb-12' : ''
                                }`}
                        >
                            {line}
                        </motion.p>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 5, duration: 1 }}
                    className="mt-20 text-center text-4xl md:text-6xl text-purple-400 opacity-60 flex justify-center gap-4"
                >
                    <span>✨</span>
                    <span>🎂</span>
                    <span>💖</span>
                </motion.div>
            </div>
        </div>
    );
};

export default FinalLetter;
