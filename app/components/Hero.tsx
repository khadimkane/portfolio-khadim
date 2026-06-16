"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center px-6">
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
                {/* Texte */}
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white font-serif">
                        {t.hero.iam}
                        <span className="gradient-text tracking-wide block"> {t.hero.name}</span>
                    </h1>

                    <p className="mt-6 text-gray-300 text-lg sm:text-xl font-light">
                        {Object.keys(t.hero)
                            .filter(key => key.startsWith('role'))
                            .sort()
                            .map((key, index) => (
                                <span key={key}>
                                    {index > 0 && <br />}
                                    {t.hero[key as keyof typeof t.hero]}
                                </span>
                            ))}
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <a
                            href="#projects"
                            className="px-8 py-4 rounded-full bg-sky-500 hover:bg-sky-600 transition-colors text-white font-medium shadow-lg hover:shadow-sky-500/25"
                        >
                            {t.hero.projectsBtn}
                        </a>
                        <a
                            href="/cv.pdf"
                            download
                            className="px-8 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-medium transition-all"
                        >
                            {t.hero.cvBtn}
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
                    <div className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[520px] lg:h-[520px] rounded-full bg-sky-500 blur-3xl opacity-20 transition-all duration-300"></div>

                    {/* Container image */}
                    <div className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[500px] lg:h-[500px] rounded-full border-4 border-white/10 shadow-2xl overflow-hidden bg-[#0c1015] flex items-center justify-center transition-all duration-300">
                        <img
                            src="/profile.jpg"
                            alt="profile"
                            className="w-full h-full object-cover object-top"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}