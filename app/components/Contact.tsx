"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif tracking-wide text-white">
                        Travaillons ensemble
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Disponible pour des opportunités de collaboration ou des projets freelance. Envoyez-moi un message et discutons de votre projet.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    
                    {/* Left Column - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <div className="space-y-8">
                            {/* Email */}
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">Email</p>
                                    <p className="text-white font-medium">keitamamadoulahi@gmail.com</p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">Téléphone</p>
                                    <p className="text-white font-medium">+221 78 367 21 62</p>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">Localisation</p>
                                    <p className="text-white font-medium">Dakar, Asecna Gadaye</p>
                                </div>
                            </div>
                        </div>

                        <hr className="border-white/[0.08]" />

                        <div>
                            <p className="text-sm text-gray-400 mb-4">Retrouvez-moi sur</p>
                            <div className="flex gap-4">
                                <a href="#" className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                </a>
                                <a href="#" className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 lg:p-10 shadow-2xl"
                    >
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-white mb-2 ml-1">Nom complet</label>
                                    <input
                                        type="text"
                                        placeholder="Votre nom"
                                        className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-white mb-2 ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="votre@email.com"
                                        className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-white mb-2 ml-1">Sujet</label>
                                <input
                                    type="text"
                                    placeholder="Objet de votre message"
                                    className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white mb-2 ml-1">Message</label>
                                <textarea
                                    placeholder="Décrivez votre projet ou posez vos questions..."
                                    rows={5}
                                    className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors resize-none"
                                />
                            </div>

                            <button type="button" className="w-full py-4 rounded-xl bg-[#a3797c] hover:bg-[#8e696b] text-white font-medium flex items-center justify-center gap-2 transition-colors">
                                Envoyer le message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}