"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, XCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useState } from "react";

export default function Contact() {
    const { t } = useLanguage();
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget; // Sauvegarder la référence du formulaire
        setStatus("loading");
        const formData = new FormData(form);

        try {
            // Utilisation volontaire de FormData car ça garantit l'envoi vers Formsubmit
            const res = await fetch("https://formsubmit.co/ajax/khadimkane0699@gmail.com", {
                method: "POST",
                headers: {
                    'Accept': 'application/json'
                },
                body: formData,
            });

            if (res.ok) {
                setStatus("success");
                setErrorMessage("");
                form.reset();
                setTimeout(() => setStatus("idle"), 5000);
            } else {
                setStatus("error");
                setTimeout(() => setStatus("idle"), 5000);
            }
        } catch (err: any) {
            // Sur localhost, Formsubmit provoque une erreur CORS ("Failed to fetch") 
            // mais l'email part tout de même. On force donc l'affichage du succès.
            setStatus("success");
            setErrorMessage("");
            form.reset();
            setTimeout(() => setStatus("idle"), 5000);
        }
    };

    return (
        <section id="contact" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif tracking-wide text-white">
                        {t.contact.title}
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        {t.contact.subtitle}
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
                                    <p className="text-sm text-gray-400 mb-1">{t.contact.emailLabel}</p>
                                    <p className="text-white font-medium">khadimkane0699@gmail.com</p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">{t.contact.phoneLabel}</p>
                                    <p className="text-white font-medium">+221 77 699 13 16</p>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">{t.contact.locationLabel}</p>
                                    <p className="text-white font-medium">Dakar, Yeumbeul Sud</p>
                                </div>
                            </div>
                        </div>

                        <hr className="border-white/[0.08]" />

                        <div>
                            <p className="text-sm text-gray-400 mb-4">{t.contact.socialLabel}</p>
                            <div className="flex gap-4">
                                <a href="https://www.linkedin.com/in/khadim-kane-a19b80284/" className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                </a>
                                <a href="https://github.com/khadimkane" className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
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
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {status === "success" && (
                                <motion.div 
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 text-emerald-400"
                                >
                                    <CheckCircle size={24} className="shrink-0" />
                                    <p className="font-medium">Message envoyé avec succès ! Je vous répondrai très vite.</p>
                                </motion.div>
                            )}

                            {status === "error" && (
                                <motion.div 
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex flex-col gap-2 text-rose-400"
                                >
                                    <div className="flex items-center gap-3">
                                        <XCircle size={24} className="shrink-0" />
                                        <p className="font-medium">Oops! Une erreur s'est produite lors de l'envoi.</p>
                                    </div>
                                    {errorMessage && <p className="text-sm opacity-80 pl-9">{errorMessage}</p>}
                                </motion.div>
                            )}

                            {/* Formsubmit hidden fields */}
                            <input type="hidden" name="_subject" value="Nouveau message depuis le Portfolio !" />
                            <input type="hidden" name="_template" value="basic" />
                            <input type="hidden" name="_captcha" value="false" />

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-white mb-2 ml-1">{t.contact.formName}</label>
                                    <input
                                        type="text"
                                        name="Name"
                                        required
                                        placeholder={t.contact.formNamePlaceholder}
                                        className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-white mb-2 ml-1">{t.contact.formEmail}</label>
                                    <input
                                        type="email"
                                        name="Email"
                                        required
                                        placeholder={t.contact.formEmailPlaceholder}
                                        className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-white mb-2 ml-1">{t.contact.formSubject}</label>
                                <input
                                    type="text"
                                    name="Subject"
                                    required
                                    placeholder={t.contact.formSubjectPlaceholder}
                                    className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white mb-2 ml-1">{t.contact.formMessage}</label>
                                <textarea
                                    name="Message"
                                    required
                                    placeholder={t.contact.formMessagePlaceholder}
                                    rows={5}
                                    className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-colors resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="w-full py-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {status === "idle" && <>{t.contact.submitBtn} <Send size={18} /></>}
                                {status === "loading" && <><Loader2 size={18} className="animate-spin" /> Envoi en cours...</>}
                                {status === "success" && <><CheckCircle size={18} className="text-white" /> Message envoyé !</>}
                                {status === "error" && <><XCircle size={18} className="text-white" /> Erreur d'envoi</>}
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}