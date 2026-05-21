"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "E-commerce",
        desc: "Boutique moderne avec paiement"
    },
    {
        title: "Dashboard",
        desc: "Interface analytique"
    },
    {
        title: "Portfolio",
        desc: "Portfolio premium animé"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-32 px-6">

            <h2 className="section-title text-center mb-20">
                Projets & Expériences
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

                {projects.map((project, index) => (

                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                        className="glass p-8 rounded-3xl"
                    >
                        <h3 className="text-2xl font-bold mb-4">
                            {project.title}
                        </h3>

                        <p className="text-gray-300">
                            {project.desc}
                        </p>

                    </motion.div>

                ))}

            </div>
        </section>
    );
}