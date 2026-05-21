"use client";

import {
    //GithubIcon,
    //LinkedinIcon,
    Mail,
    Phone,
    MapPin,
    ArrowUp
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-16 px-6 border-t border-white/10">

            <div className="max-w-7xl mx-auto">

                <div className="grid md:grid-cols-3 gap-12">

                    {/* Logo + Description */}

                    <div>
                        <h2 className="text-3xl font-bold gradient-text">
                            Khadim Kane
                        </h2>

                        <p className="mt-4 text-gray-400 leading-8">
                            Développeur Frontend passionné par
                            la création d’interfaces modernes,
                            élégantes et performantes.
                        </p>
                    </div>

                    {/* Navigation */}

                    <div>
                        <h3 className="text-2xl font-semibold mb-6">
                            Navigation
                        </h3>

                        <ul className="space-y-4 text-gray-400">

                            <li>
                                <a
                                    href="#about"
                                    className="hover:text-sky-400 transition"
                                >
                                    À propos
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#formation"
                                    className="hover:text-sky-400 transition"
                                >
                                    Formation
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#skills"
                                    className="hover:text-sky-400 transition"
                                >
                                    Compétences
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#projects"
                                    className="hover:text-sky-400 transition"
                                >
                                    Projets
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#contact"
                                    className="hover:text-sky-400 transition"
                                >
                                    Contact
                                </a>
                            </li>

                        </ul>
                    </div>

                    {/* Contact */}

                    <div>
                        <h3 className="text-2xl font-semibold mb-6">
                            Contact
                        </h3>

                        <div className="space-y-5 text-gray-400">

                            <div className="flex items-center gap-3">
                                <Mail size={20} />
                                <span>email@gmail.com</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone size={20} />
                                <span>+221 77 000 00 00</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <MapPin size={20} />
                                <span>Dakar, Sénégal</span>
                            </div>

                        </div>

                        {/* Réseaux sociaux */}

                        <div className="flex gap-4 mt-8">





                        </div>

                    </div>

                </div>

                {/* Bottom Footer */}

                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">

                    <p className="text-gray-500 text-center">
                        © 2026 Khadim Kane. Tous droits réservés.
                    </p>

                    {/* Bouton retour en haut */}

                    <a
                        href="#"
                        className="w-12 h-12 rounded-full bg-sky-500 flex items-center justify-center hover:scale-110 transition"
                    >
                        <ArrowUp />
                    </a>

                </div>

            </div>

        </footer>
    );
}