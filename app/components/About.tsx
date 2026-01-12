'use client';

import { motion } from 'framer-motion';

const education = [
    {
        school: "Meghnad Saha Institute of Technology",
        degree: "B.Tech in Computer Science (IoT)",
        year: "2023 - 2027 (Expected)",
        details: "Currently in 3rd Year (6th Semester)"
    }
];

const certifications = [
    "AlgoPrep DSA Prep Cohort 2.0",
    "Introduction to AI (LinkedIn Learning)",
    "NBSP-WEBDEVI-24-250",
    "NBSP-JSI-24-259",
    "Hackathon Participation"
];

export default function About() {
    return (
        <section className="relative z-20 bg-zinc-950 px-4 py-24 md:px-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">

                {/* Left Col: Bio */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-sm font-mono text-white/40 mb-6 uppercase tracking-widest">About Me</h2>
                    <h3 className="text-3xl md:text-4xl text-white font-light leading-relaxed mb-6">
                        I am a <span className="text-white font-medium">Machine Learning & Software Engineer</span> based in West Bengal, India.
                    </h3>
                    <p className="text-white/60 text-lg leading-relaxed mb-8">
                        My passion lies in bridging the gap between <strong className="text-white font-medium">complex ML models</strong> and <strong className="text-white font-medium">scalable backend systems</strong>.
                        I don't just train models; I build the infrastructure that makes them usable in the real world.
                        With a strong foundation in Computer Vision and Full-Stack development, I craft intelligence-driven applications.
                    </p>

                    <div className="flex gap-6">
                        <a href="mailto:mayukh.reply@gmail.com" className="text-sm font-mono text-white border-b border-white/20 hover:border-white transition-colors pb-1">
                            mayukh.reply@gmail.com
                        </a>
                        <a href="https://linkedin.com/in/mayukh-mitra-137a10278" target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-white border-b border-white/20 hover:border-white transition-colors pb-1">
                            LinkedIn Profile
                        </a>
                    </div>
                </motion.div>

                {/* Right Col: Education & Certs */}
                <div className="space-y-12">

                    {/* Education */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-sm font-mono text-white/40 mb-6 uppercase tracking-widest">Education</h4>
                        {education.map((edu, idx) => (
                            <div key={idx} className="border-l border-white/10 pl-6 py-1">
                                <h5 className="text-xl text-white font-medium mb-1">{edu.school}</h5>
                                <p className="text-white/60 mb-2">{edu.degree}</p>
                                <p className="text-white/40 text-sm font-mono">{edu.year}</p>
                                <p className="text-white/40 text-sm mt-2">{edu.details}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* Certifications */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-sm font-mono text-white/40 mb-6 uppercase tracking-widest">Certifications</h4>
                        <div className="flex flex-wrap gap-3">
                            {certifications.map((cert, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                                    {cert}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}
