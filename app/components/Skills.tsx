'use client';

import { motion } from 'framer-motion';

const skillCategories = [
    {
        title: "Machine Learning & CV",
        skills: [
            "TensorFlow / Keras",
            "CNNs & Transfer Learning",
            "Computer Vision",
            "Image Processing",
            "Supervised Learning",
            "Feature Engineering",
            "Neural Networks"
        ]
    },
    {
        title: "Languages & Core",
        skills: ["Python", "Java", "C", "Data Structures", "Algorithms"]
    },
    {
        title: "Backend & Web",
        skills: [
            "Flask",
            "RESTful APIs",
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "HTML5/CSS3"
        ]
    },
    {
        title: "Tools & Libraries",
        skills: [
            "Git & GitHub",
            "NumPy & Pandas",
            "Matplotlib & Seaborn",
            "Jupyter Notebook",
            "VS Code"
        ]
    }
];

export default function Skills() {
    return (
        <section className="relative z-20 bg-zinc-950 px-4 py-24 md:px-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-6">Technical Arsenal</h2>
                    <p className="text-white/40 max-w-2xl text-lg">
                        A robust toolkit designed for building end-to-end intelligent systems, from model training to deployment.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
                        >
                            <h3 className="text-xl font-medium text-white mb-6">{category.title}</h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, sIdx) => (
                                    <span key={sIdx} className="text-sm text-white/70 bg-black/20 px-3 py-1.5 rounded-md border border-white/5">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
