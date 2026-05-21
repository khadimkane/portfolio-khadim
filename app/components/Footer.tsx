"use client";

import {
    Mail,
    Phone,
    MapPin,
    ArrowUp
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="relative pt-24 pb-12 px-6 overflow-hidden bg-[#0A0A0B] border-t border-white/[0.05]">
            {/* Ambient Background Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
                    
                    {/* Brand & Bio */}
                    <div className="lg:col-span-5 space-y-8">
                        <h2 className="text-4xl font-serif font-bold text-white tracking-wide">
                            Khadim Kane.
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-md font-light">
                            {t.footer.desc}
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            </a>
                            <a href="#" className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                            </a>
                            <a href="#" className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path></svg>
                            </a>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="lg:col-span-3 lg:col-start-7">
                        <h3 className="text-white font-medium mb-8 uppercase tracking-wider text-sm opacity-60">
                            {t.footer.navTitle}
                        </h3>
                        <ul className="space-y-4">
                            <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">{t.nav.about}</a></li>
                            <li><a href="#formation" className="text-gray-400 hover:text-white transition-colors">{t.nav.formation}</a></li>
                            <li><a href="#skills" className="text-gray-400 hover:text-white transition-colors">{t.nav.skills}</a></li>
                            <li><a href="#projects" className="text-gray-400 hover:text-white transition-colors">{t.nav.projects}</a></li>
                            <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">{t.nav.contact}</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-3">
                        <h3 className="text-white font-medium mb-8 uppercase tracking-wider text-sm opacity-60">
                            {t.footer.contactTitle}
                        </h3>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4 text-gray-400">
                                <MapPin size={22} className="shrink-0 text-white/40" />
                                <span className="leading-tight mt-0.5">{t.contact.locationValue}</span>
                            </li>
                            <li className="flex items-center gap-4 text-gray-400">
                                <Phone size={22} className="text-white/40" />
                                <span>+221 78 367 21 62</span>
                            </li>
                            <li className="flex items-center gap-4 text-gray-400">
                                <Mail size={22} className="text-white/40" />
                                <span>keitamamadoulahi@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/[0.05]">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} {t.footer.copyright}
                    </p>
                    
                    <a
                        href="#"
                        className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:-translate-y-2 transition-all shadow-lg"
                        aria-label="Retour en haut"
                    >
                        <ArrowUp size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
}