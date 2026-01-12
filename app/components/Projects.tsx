'use client';

import { motion } from 'framer-motion';

const projects = [
    {
        title: "KrishiDristi",
        subtitle: "Smart Agriculture Analytics Platform",
        description: "A full-stack smart agriculture system combining sensor analytics, computer vision, and backend services. Features a CNN-based crop disease detection system and crop recommendation engine.",
        tech: ["Python", "TensorFlow", "Flask", "React", "MobileNet"],
        image: "/agrisight.jpg", // User provided logo
        link: "#", // Placeholder
        featured: true
    },
    {
        title: "Neural Vision",
        subtitle: "Real-time Object Detection",
        description: "Experimental computer vision interface for real-time object tracking and classification using custom trained models.",
        tech: ["YOLO", "OpenCV", "Python"],
        image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=2666&auto=format&fit=crop",
        link: "#",
        featured: false
    }
];

export default function Projects() {
    return (
        <section className="relative z-20 min-h-screen bg-zinc-950 px-4 py-24 md:px-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-24 flex justify-between items-end border-b border-white/10 pb-8"
                >
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-2">Selected Work</h2>
                        <p className="text-white/40">Engineering intelligence into reality.</p>
                    </div>
                    <span className="text-white/40 font-mono hidden md:block">CASE STUDIES</span>
                </motion.div>

                <div className="flex flex-col gap-24">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true }}
                            className={`group grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center ${index % 2 === 1 ? 'lg:direction-rtl' : ''}`}
                        >
                            {/* Image Area */}
                            <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                                <div className="aspect-video w-full overflow-hidden rounded-xl bg-zinc-900 relative">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                    />
                                </div>
                            </div>

                            {/* Content Area */}
                            <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                                <span className="text-emerald-400 font-mono text-sm tracking-wider uppercase mb-4 block">
                                    {project.featured ? 'Featured Project' : 'Experiment'}
                                </span>
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-xl text-white/60 mb-6">{project.subtitle}</p>

                                <p className="text-white/60 leading-relaxed mb-8">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="text-xs text-white/80 border border-white/10 px-3 py-1 rounded-full bg-white/5">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <button className="text-white border-b border-white hover:border-emerald-400 hover:text-emerald-400 transition-colors pb-1 text-sm font-mono uppercase tracking-widest">
                                    View Case Study
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
