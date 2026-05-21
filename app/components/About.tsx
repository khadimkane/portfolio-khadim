"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-32 px-6 relative">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                
                {/* Left Side - Visual/Stats Placeholder */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="aspect-square rounded-3xl overflow-hidden bg-white/[0.02] border border-white/[0.05] p-8 flex flex-col justify-center relative shadow-2xl">
                        {/* Decorative background glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-sky-500/20 to-purple-600/20 rounded-full blur-3xl" />
                        
                        <div className="relative z-10 space-y-8">
                            <div className="bg-white/[0.03] border border-white/[0.08] p-6 rounded-2xl backdrop-blur-sm">
                                <h4 className="text-4xl font-bold font-serif text-white mb-2">10+</h4>
                                <p className="text-gray-400">Années d'expérience cumulées</p>
                            </div>
                            <div className="bg-white/[0.03] border border-white/[0.08] p-6 rounded-2xl backdrop-blur-sm ml-8">
                                <h4 className="text-4xl font-bold font-serif text-white mb-2">50+</h4>
                                <p className="text-gray-400">Projets web et design déployés</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side - Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 font-serif tracking-wide text-white">
                        À propos de moi
                    </h2>

                    <div className="space-y-6 text-lg text-gray-300 leading-relaxed font-light">
                        <p>
                            Expert reconnu en <strong className="text-white font-medium">Développement Web</strong> et en <strong className="text-white font-medium">Design Graphique</strong>, je combine créativité visuelle et ingénierie logicielle pour concevoir des expériences digitales d'exception.
                        </p>
                        <p>
                            Avec mon profil de créatif et développeur senior, j'apporte une vision globale sur chaque projet. Je maîtrise parfaitement les fondations technologiques modernes (React, Node.js, etc.) tout en appliquant les principes de design UX/UI les plus exigeants de l'industrie.
                        </p>
                        <p>
                            Mon approche se distingue par l'excellence architecturale et la perfection du détail visuel. Chaque ligne de code et chaque pixel servent une expérience utilisateur optimale, conçue pour transformer l'interaction en émotion et marquer les esprits.
                        </p>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}