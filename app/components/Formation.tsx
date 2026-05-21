"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BadgeCheck } from "lucide-react";

const educationAndCertifications = [
    {
        title: "Master en Ingénierie Logicielle & Développement Web",
        school: "Institut Supérieur d'Informatique",
        year: "2018 - 2020",
        description: "Spécialisation en architecture logicielle, développement web full-stack, scalabilité et optimisation des performances avancées.",
        icon: <GraduationCap size={24} className="text-sky-400" />
    },
    {
        title: "Diplôme Supérieur en Design Graphique & UX/UI",
        school: "École des Beaux-Arts et du Design",
        year: "2015 - 2018",
        description: "Formation pointue sur la théorie des couleurs, la typographie, l'ergonomie des interfaces et la conception centrée sur l'utilisateur.",
        icon: <Award size={24} className="text-rose-400" />
    },
    {
        title: "Certification Avancée Architectures Web Modernes",
        school: "Professional Certificate",
        year: "2021",
        description: "Maîtrise exhaustive des écosystèmes modernes pour la conception d'applications d'entreprise hautement interactives.",
        icon: <BadgeCheck size={24} className="text-emerald-400" />
    }
];

export default function Formation() {
    return (
        <section id="formation" className="py-32 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-white tracking-wide">
                        Parcours & Certifications
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Un cursus académique et un cheminement rigoureux alliant l'ingénierie technique au raffinement esthétique.
                    </p>
                </div>

                <div className="space-y-8">
                    {educationAndCertifications.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/[0.02] border border-white/[0.08] rounded-3xl p-8 lg:p-10 hover:bg-white/[0.04] transition-colors group shadow-lg"
                        >
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                                <div className="flex items-start gap-6">
                                    <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/[0.05] group-hover:scale-110 group-hover:border-white/20 transition-all">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2">
                                            {item.title}
                                        </h3>
                                        <h4 className="text-gray-400 font-medium text-lg">
                                            {item.school}
                                        </h4>
                                    </div>
                                </div>
                                <div className="md:shrink-0">
                                    <span className="inline-block px-5 py-2 rounded-full bg-white/[0.05] text-gray-300 font-medium border border-white/10">
                                        {item.year}
                                    </span>
                                </div>
                            </div>
                            <p className="text-gray-400 leading-relaxed font-light text-lg">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}