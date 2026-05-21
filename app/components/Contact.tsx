"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-32 px-6">

            <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto glass p-10 rounded-3xl"
            >
                <h2 className="section-title mb-10 text-center">
                    Contact
                </h2>

                <form className="space-y-6">

                    <input
                        type="text"
                        placeholder="Votre nom"
                        className="w-full p-4 rounded-xl bg-transparent border border-white/20"
                    />

                    <input
                        type="email"
                        placeholder="Votre email"
                        className="w-full p-4 rounded-xl bg-transparent border border-white/20"
                    />

                    <textarea
                        placeholder="Votre message"
                        rows={5}
                        className="w-full p-4 rounded-xl bg-transparent border border-white/20"
                    />

                    <button className="px-8 py-4 rounded-full bg-sky-500">
                        Envoyer
                    </button>

                </form>
            </motion.div>
        </section>
    );
}