"use client";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 glass">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}

                <h1 className="text-2xl font-bold gradient-text">
                    Khadim KANE
                </h1>

                {/* Navigation */}

                <ul className="hidden md:flex gap-6 items-center">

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
                            Projets & Expériences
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

                {/* Right Side */}

                <div className="flex items-center gap-4">

                    {/* Theme Toggle */}

                    <ThemeToggle />

                    {/* Contact Button */}

                    <a
                        href="#contact"
                        className="
                            px-6 
                            py-3 
                            rounded-full 
                            bg-sky-500 
                            hover:bg-sky-400 
                            transition-all 
                            duration-300
                            font-semibold
                            shadow-lg
                            hover:scale-105
                        "
                    >
                        Me contacter
                    </a>

                </div>

            </div>

        </nav>
    );
}