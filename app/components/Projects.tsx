"use client";

import { motion } from "framer-motion";
import { ExternalLink, LayoutGrid, Server, Smartphone, Briefcase, Building } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Projects() {
    const { t } = useLanguage();

    const projectImages = [
        "/projects/iot_medical.png",
        "/projects/alumni_network.png",
        "/projects/university_network.png",
        "/projects/appteere.png.jpeg"
    ];

    return (
        <section id="projects" className="py-32 px-6">
            <div className="max-w-7xl mx-auto space-y-32">
                
                {/* EXPERIENCE SECTION */}
                <div>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-white tracking-wide">
                            {t.experience.title}
                        </h2>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
                        {t.experience.items.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-[#0c1015] text-sky-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    <Briefcase size={16} />
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white/[0.02] border border-white/[0.08] rounded-2xl hover:bg-white/[0.04] transition-colors shadow-lg">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-bold text-white text-xl">{item.role}</h3>
                                        <span className="text-sky-400 text-sm font-medium px-3 py-1 bg-sky-500/10 rounded-full">{item.date}</span>
                                    </div>
                                    <p className="text-gray-400 flex items-center gap-2 mb-4 font-medium">
                                        <Building size={16} /> {item.company}
                                    </p>
                                    <p className="text-gray-300 font-light leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* PROJECTS SECTION */}
                <div>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-white tracking-wide">
                           {t.nav.projects}
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                            {t.projects.subtitle}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {t.projects.items.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white/[0.02] border border-white/[0.08] rounded-3xl p-6 flex flex-col group hover:bg-white/[0.04] transition-colors shadow-lg"
                            >
                                <div className="h-56 rounded-2xl bg-white/[0.03] border border-white/[0.05] mb-8 flex items-center justify-center relative shadow-sm overflow-hidden group-hover:border-white/10 transition-colors p-[2px]">
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-20 bg-sky-500/50 w-48 h-48 rounded-full transition-opacity duration-500 group-hover:opacity-40" />
                                    <div className="w-full h-full rounded-2xl overflow-hidden relative z-10">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1015] via-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-80" />
                                        <img 
                                            src={projectImages[index % projectImages.length]} 
                                            alt={project.title} 
                                            className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                        />
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-white mb-3">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed font-light mb-6">
                                        {project.desc}
                                    </p>
                                </div>

                                <div className="mt-auto">
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1.5 rounded-full bg-white/[0.05] text-gray-300 text-xs font-medium border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <hr className="border-white/[0.05] mb-6" />
                                    <div className="flex justify-between items-center">
                                        <span className="text-white text-sm font-medium hover:text-sky-400 cursor-pointer transition-colors flex items-center gap-2">
                                            {t.projects.viewCase} <ExternalLink size={14} />
                                        </span>
                                        <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}