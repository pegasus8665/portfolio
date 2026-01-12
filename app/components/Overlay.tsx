'use client';

import { useScroll, useTransform, motion } from 'framer-motion';

export default function Overlay() {
    const { scrollYProgress } = useScroll();

    const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0]);

    const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.4, 0.6], [0, 1, 0]);

    const y3 = useTransform(scrollYProgress, [0.5, 0.8], [100, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.7, 0.9], [0, 1, 0]);

    return (
        <div className="absolute inset-0 z-10 w-full h-full pointer-events-none">
            {/* Section 1 */}
            <motion.div
                style={{ y: y1, opacity: opacity1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-4"
            >
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-6">
                    MAYUKH MITRA
                </h1>
                <p className="text-lg md:text-2xl text-white/60 font-light tracking-widest uppercase">
                    Machine Learning & Software Engineer
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ y: y2, opacity: opacity2 }}
                className="absolute top-1/2 left-[10%] -translate-y-1/2 max-w-2xl px-4"
            >
                <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white leading-[1.1]">
                    Building intelligent <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                        systems.
                    </span>
                </h2>
                <p className="text-xl md:text-2xl text-white/60 mt-6 font-light">
                    At the intersection of Machine Learning, <br /> Backend Engineering, and Web.
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ y: y3, opacity: opacity3 }}
                className="absolute top-1/2 right-[10%] -translate-y-1/2 max-w-xl text-right px-4"
            >
                <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white leading-tight">
                    Engineering <br />
                    <span className="text-white/40">the Future.</span>
                </h2>
                <div className="mt-8 flex flex-col items-end gap-2 pointer-events-auto">
                    <a href="mailto:mayukh.reply@gmail.com" className="text-white/60 hover:text-white transition-colors font-mono text-sm border-b border-white/20 pb-1">
                        mayukh.reply@gmail.com
                    </a>
                    <span className="text-white/40 font-mono text-xs">+91 7595875454</span>
                </div>
            </motion.div>
        </div>
    );
}
