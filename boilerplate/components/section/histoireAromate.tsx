"use client";

//Importation
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import { Section } from "@/components/custom/section";

//Données
const histoireAromate = [
  {
    titre: "L'origine et la vision",
    paragraphe1:
      "Fondé en 2004, L’Aromate est né d’une ambition simple mais exigeante : repenser la gastronomie contemporaine en plaçant les plantes aromatiques au cœur même de la création culinaire. Loin de les cantonner à un simple rôle de décoration ou d’assaisonnement final, la maison a fait le pari audacieux d’en faire le fil conducteur de chaque assiette.",
    paragraphe2:
      "Depuis plus de vingt ans, cette philosophie guide le travail quotidien en cuisine, où chaque feuille fraîche, chaque fleur comestible et chaque plante sauvage est sélectionnée avec soin pour révéler la justesse et la profondeur des produits travaillés.",
    histoirePC: "histoire-p1-pc",
    histoireMobile: "histoire-p1-mobile",
  },
  {
    titre: "La démarche créative et sensorielle",
    paragraphe1:
      "Porté par une passion sincère pour les saveurs naturelles et le respect absolu des saisons, le restaurant développe une cuisine d’auteur résolument créative et sensorielle. Chaque recette est pensée comme une composition parfumée où l’équilibre des goûts, des textures et des arômes prime avant tout.",
    paragraphe2:
      "En mariant des techniques culinaires modernes à la richesse brute du monde végétal — infusions délicates, huiles d’herbes maison, émulsions légères ou cuissons douces — l’équipe cherche à éveiller la curiosité des papilles et à offrir à chaque convive une expérience gustative authentique, surprenante et mémorable.",
    histoirePC: "histoire-p2-pc",
    histoireMobile: "histoire-p2-mobile",
  },
  {
    titre: "L'ancrage local à Perpignan",
    paragraphe1:
      "Implanté à Perpignan, au cœur du département des Pyrénées-Orientales, l’établissement puise directement son inspiration dans la richesse exceptionnelle du terroir catalan, entre mer Méditerranée, plaine fertile et garrigue sauvage. Cette proximité avec les producteurs locaux et les cueilleurs de la région permet de travailler des ingrédients d’une fraîcheur irréprochable tout au long de l’année.",
    paragraphe2:
      "Au fil des années, L’Aromate s’est ainsi imposé comme une adresse singulière et incontournable, reconnue pour son identité culinaire affirmée où les herbes fraîches, les épices subtiles et les arômes naturels signent le caractère unique de chaque plat.",
    histoirePC: "histoire-p3-pc",
    histoireMobile: "histoire-p3-mobile",
  },
];

//Composant
export function HistoireAromate() {
    //Variable
    const [estPc, setEstPC] = useState(false);

    //Lancement au chargement du composant
    useEffect(() => {
        const verificationEcran = () => setEstPC(window.innerWidth >= 768);
        verificationEcran();
        window.addEventListener("resize", verificationEcran);
        return () => window.removeEventListener("resize", verificationEcran);
    }, []); 

    return (
        <Section sectionClassName="pb-16 md:pb-24 pt-0 md:pt-0" containerClassName="space-y-12 md:space-y-16">
                {histoireAromate.map((uneHistoireAromate, index) => (
                    <motion.article key={estPc ? uneHistoireAromate.histoirePC : uneHistoireAromate.histoireMobile} initial={estPc ? { opacity: 0, x: -20 } : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: 0.1 }} className={`space-y-6 leading-relaxed`}>
                        {/* Titre */}
                        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                            {uneHistoireAromate.titre}
                        </h2>
                        {/* Paragraphes */}
                        <p className="text-sm md:text-base text-foreground/60 leading-relaxed">
                            {uneHistoireAromate.paragraphe1}
                        </p>
                        <p className="text-sm md:text-base text-foreground/60 leading-relaxed">
                            {uneHistoireAromate.paragraphe2}
                        </p>
                    </motion.article>
                ))}
        </Section>
    );
}
