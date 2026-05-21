"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-32 px-6">

            <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-5xl mx-auto glass p-10 rounded-3xl"
            >
                <h2 className="section-title mb-8">
                    À propos
                </h2>

                <p className="text-lg text-gray-300 leading-9">
                    je suis un professionnel engagé avec une expertise en configuration de routeur,
                    installation de matériel et logiciel informatique. Je mets en œuvre mes compétences pour
                    contribuer à la création et à l'optimisation de solutions numériques.
                    En cours d'obtention d'une Licence en Systèmes, Réseaux et Télécommunications à l'Université Alioune Diop de Bambey,
                    je continue de développer mes connaissances techniques.
                    Mes certifications en cybersécurité et développement front-end renforcent ma polyvalence et mon engagement à exceller dans
                    le domaine des TIC.
                </p>

            </motion.div>
        </section>
    );
}