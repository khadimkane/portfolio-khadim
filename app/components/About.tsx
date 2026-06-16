"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-32 px-6 relative overflow-hidden">
            <div className="absolute top-1/2 left-0 w-full max-w-[500px] h-[500px] bg-sky-500/5 blur-[120px] rounded-full -translate-y-1/2 -z-10 pointer-events-none" />
            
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
                                <h4 className="text-3xl sm:text-4xl font-bold font-serif text-white mb-2">{t.about.stats.years}</h4>
                                <p className="text-gray-400 text-sm sm:text-base">{t.about.stats.yearsText}</p>
                            </div>
                            <div className="bg-white/[0.03] border border-white/[0.08] p-6 rounded-2xl backdrop-blur-sm sm:ml-8 mt-4 sm:mt-0">
                                <h4 className="text-3xl sm:text-4xl font-bold font-serif text-white mb-2">{t.about.stats.projects}</h4>
                                <p className="text-gray-400 text-sm sm:text-base">{t.about.stats.projectsText}</p>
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
                        {t.about.title}
                    </h2>

                    <div className="space-y-6 text-lg text-gray-300 leading-relaxed font-light">
                        <p>
                            {t.about.p1_1} 
                            <strong className="text-white font-medium">{t.about.p1_2}</strong>
                            {t.about.p1_3} 
                            <strong className="text-white font-medium">{t.about.p1_4}</strong>
                            {t.about.p1_5}
                        </p>
                        <p>
                            {t.about.p2}
                        </p>
                        <p>
                            {t.about.p3}
                        </p>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}