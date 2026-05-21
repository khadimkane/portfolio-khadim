"use client";

import { motion } from "framer-motion";
import { Code, Server, Palette, Users } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Skills() {
    const { t } = useLanguage();

    const skillCategories = [
        {
            title: t.skills.frontend,
            icon: <Code className="text-white" size={24} />,
            iconBg: "bg-sky-500",
            skills: [
                "Angular",
                "React",
                "Flutter",
                "HTML/CSS",
                "TailwindCSS",
                "JavaScript/TypeScript"
            ]
        },
        {
            title: t.skills.backend,
            icon: <Server className="text-white" size={24} />,
            iconBg: "bg-emerald-500",
            skills: [
                "Node.js",
                "NestJS",
                "Spring Boot",
                "Python",
                "Big Data",
                "Deep Learning"
            ]
        },
        {
            title: t.skills.design,
            icon: <Palette className="text-white" size={24} />,
            iconBg: "bg-rose-500",
            skills: [
                "Figma",
                "Prototypage",
                "Wireframing",
                "Design System"
            ]
        },
        {
            title: t.skills.soft,
            icon: <Users className="text-white" size={24} />,
            iconBg: "bg-purple-500",
            skills: [
                t.skills.items.soft1,
                t.skills.items.soft2,
                t.skills.items.soft3,
                t.skills.items.soft4
            ]
        }
    ];

    return (
        <section id="skills" className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-white tracking-wide">
                        {t.skills.title}
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        {t.skills.subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 hover:bg-white/[0.05] transition-colors"
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg ${category.iconBg}`}>
                                {category.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-6">
                                {category.title}
                            </h3>

                            <ul className="space-y-4">
                                {category.skills.map((skill, skillIndex) => (
                                    <li key={skillIndex} className="flex items-center text-gray-400 hover:text-gray-200 transition-colors">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-500/70 mr-3"></span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}