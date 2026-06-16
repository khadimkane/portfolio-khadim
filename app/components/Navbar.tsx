"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
    const { t, language, setLanguage } = useLanguage();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-[#0c1015]/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
                {/* Logo & Utils Mobile Group */}
                <div className="flex justify-between items-center w-full md:w-auto">
                    <h1 className="text-2xl font-bold text-white tracking-wide font-serif">
                        Khadim Kane
                    </h1>

                    {/* Hamburger Button (Mobile Only) */}
                    <button
                        className="md:hidden text-white p-2 focus:outline-none"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Navigation Center */}
                <ul className="hidden md:flex gap-6 items-center">
                    <li>
                        <a href="#about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            {t.nav.about}
                        </a>
                    </li>
                    <li>
                        <a href="#formation" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            {t.nav.formation}
                        </a>
                    </li>
                    <li>
                        <a href="#skills" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            {t.nav.skills}
                        </a>
                    </li>
                    <li>
                        <a href="#projects" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            {t.nav.projects}
                        </a>
                    </li>
                    <li>
                        <a href="#gallery" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            {t.gallery?.navTitle || "Gallery"}
                        </a>
                    </li>
                </ul>

                {/* Right Side: Socials, Lang, Theme & CTA */}
                <div className="flex items-center gap-4">
                    {/* Socials */}
                    <div className="hidden lg:flex items-center gap-3 border-r border-white/10 pr-4">
                        <a href="https://www.linkedin.com/in/khadim-kane-a19b80284/" aria-label="LinkedIn" className="text-gray-400 hover:text-sky-400 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        </a>
                        <a href="https://github.com/khadimkane" aria-label="GitHub" className="text-gray-400 hover:text-white transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        </a>
                        <a href="mailto:khadimkane0699@gmail.com" aria-label="Email" className="text-gray-400 hover:text-rose-400 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                        </a>
                    </div>

                    {/* Lang Toggle */}
                    <div className="flex bg-white/5 rounded-lg p-0.5">
                        <button
                            onClick={() => setLanguage("fr")}
                            className={`px-2 py-1 text-xs font-bold rounded-md transition-colors ${language === 'fr' ? 'bg-sky-500 text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            FR
                        </button>
                        <button
                            onClick={() => setLanguage("en")}
                            className={`px-2 py-1 text-xs font-bold rounded-md transition-colors ${language === 'en' ? 'bg-sky-500 text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            EN
                        </button>
                    </div>

                    <ThemeToggle />

                    <a
                        href="#contact"
                        className="hidden md:inline-flex px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-all shadow-lg hover:shadow-sky-500/25"
                    >
                        {t.nav.contactBtn}
                    </a>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-white/10 bg-[#0c1015]/95 backdrop-blur-xl overflow-hidden"
                    >
                        <ul className="flex flex-col px-6 py-6 space-y-4">
                            <li>
                                <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-colors">
                                    {t.nav.about}
                                </a>
                            </li>
                            <li>
                                <a href="#formation" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-colors">
                                    {t.nav.formation}
                                </a>
                            </li>
                            <li>
                                <a href="#skills" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-colors">
                                    {t.nav.skills}
                                </a>
                            </li>
                            <li>
                                <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-colors">
                                    {t.nav.projects}
                                </a>
                            </li>
                            <li>
                                <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-colors">
                                    {t.gallery?.navTitle || "Gallery"}
                                </a>
                            </li>
                            <li className="pt-4 border-t border-white/10 mt-2">
                                <a
                                    href="#contact"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex w-full justify-center px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold transition-all shadow-lg"
                                >
                                    {t.nav.contactBtn}
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}