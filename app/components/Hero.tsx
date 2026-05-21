"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center px-6">

            <div className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">

                {/* Texte */}

                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h1 className="text-6xl font-bold leading-tight">
                        Je suis
                        <span className="gradient-text"> Khadim Kane</span>
                    </h1>

                    <p className="mt-6 text-gray-300 text-lg">
                        Technicien Supérieur en Systèmes, Réseaux et Télécommunications.

                    </p>
                    <p className="mt-6 text-gray-300 text-lg">
                        Developpeur web


                    </p>

                    <div className="mt-8 flex gap-4">

                        <a
                            href="#projects"
                            className="px-8 py-4 rounded-full bg-sky-500"
                        >
                            Mes projets
                        </a>

                        <a
                            href="/cv.pdf"
                            download
                            className="px-8 py-4 rounded-full glass"
                        >
                            Télécharger CV
                        </a>

                    </div>

                </motion.div>

                {/* Image */}

                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center relative"
                >

                    {/* Glow */}

                    <div className="absolute w-[520px] h-[520px] rounded-full bg-sky-500 blur-3xl opacity-20"></div>

                    {/* Container image */}

                    <div className="relative w-[500px] h-[500px] rounded-full border-4 border-sky-500 shadow-2xl overflow-hidden glass flex items-center justify-center">

                        <img
                            src="/profile.jpg"
                            alt="profile"
                            className="w-full h-full object-contain"
                        />

                    </div>

                </motion.div>

            </div>

        </section>
    );
}