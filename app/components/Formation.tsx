"use client";

import { motion } from "framer-motion";

const formations = [
    {
        title: "Développement Web",
        school: "Votre école",
        year: "2025"
    },
    {
        title: "Formation React & Next.js",
        school: "Online",
        year: "2026"
    }
];

export default function Formation() {
    return (
        <section id="formation" className="py-32 px-6">

            <h2 className="section-title text-center mb-20">
                Formation
            </h2>

            <div className="max-w-5xl mx-auto space-y-8">

                {formations.map((item, index) => (

                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="glass p-8 rounded-3xl"
                    >
                        <h3 className="text-2xl font-bold">
                            {item.title}
                        </h3>

                        <p className="text-gray-300 mt-2">
                            {item.school} • {item.year}
                        </p>

                    </motion.div>

                ))}

            </div>
        </section>
    );
}