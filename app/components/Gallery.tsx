"use client";

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Gallery() {
    const { t, language } = useLanguage();
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [showAll, setShowAll] = useState(false);

    // Images de la galerie
    const photos = [
        "/WhatsApp Image 2026-05-21 at 15.10.26.jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (1).jpeg",
        "/1.jpeg",
        "/WhatsApp Image 2024-07-25 at 16.43.27.jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.24 (1).jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.26.jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.27.jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.29.jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.31.jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.34.jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.35.jpeg",
        "/WhatsApp Image 2024-07-26 at 01.27.36.jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (10).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (2).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (3).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (4).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (5).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (6).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (7).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (8).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28 (9).jpeg",
        "/WhatsApp Image 2026-05-21 at 15.10.28.jpeg",
        "/profile.jpg"
    ];

    return (
        <section id="gallery" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="section-title gradient-text mb-4">
                        {t.gallery?.title || "Galerie"}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        {t.gallery?.subtitle || "Une collection de mes photos et moments visuels."}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(showAll ? photos : photos.slice(0, 6)).map((src, index) => (
                        <div
                            key={index}
                            className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[4/3] bg-gray-200 dark:bg-white/5 cursor-pointer"
                            onClick={() => setSelectedImage(src)}
                        >
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white backdrop-blur-sm bg-black/30 px-4 py-2 rounded-lg font-medium border border-white/20">
                                    Voir
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Show More / Show Less Button */}
                {photos.length > 6 && (
                    <div className="mt-12 text-center">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="px-8 py-3 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-medium transition-all shadow-lg hover:shadow-sky-500/25 inline-flex items-center gap-2"
                        >
                            {showAll
                                ? (language === "fr" ? "Voir moins" : "Show less")
                                : (language === "fr" ? "Voir plus d'images" : "View more images")}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18" height="18"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
                            >
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            {/* Modal Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10 backdrop-blur-sm"
                    onClick={() => setSelectedImage(null)}
                >
                    {/* Bouton Fermer */}
                    <button
                        className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-gray-300 bg-white/10 hover:bg-white/30 rounded-full p-2 transition-all shadow-lg border border-white/10"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Fermer"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>

                    {/* Image Affichée */}
                    <img
                        src={selectedImage}
                        alt="Image agrandie"
                        className="max-w-full max-h-full object-contain rounded-md shadow-2xl scale-100 transition-transform duration-300"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </section>
    );
}
