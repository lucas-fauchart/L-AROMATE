"use client";

//Importation
import { motion } from "framer-motion";
import { Utensils } from "lucide-react";

import { Section } from "@/components/custom/section";
import { Separateur } from "../custom/separateur";


//Composant
export function LaCarteIntroduction() {

    return (
        <Section sectionClassName="py-0 pt-16 pb-6 md:py-0 md:pt-24 md:pb-6" containerClassName="max-w-md sm:max-w-lg md:max-w-xl lg:max-w-3xl">
            <motion.div initial={{ opacity: 0, y: -15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }} className="flex flex-col items-center text-center mx-auto space-y-6 md:space-y-8">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{duration: 0.4, delay: 0.2, ease: "easeOut" }} className="inline-flex items-center mx-auto md:mx-0 w-fit gap-2 px-3 py-1 rounded-full border bg-background/50 text-xs font-medium text-muted-foreground shadow-sm">
                    <Utensils className="w-3.5 h-3.5 text-primary" aria-hidden="true"/>
                    <span>Nouvelle carte disponible</span>
                </motion.div>

                {/* Titre */}
                <div className="space-y-2">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                        La Carte
                    </h1>
                    <Separateur className="bg-primary w-7/10 md:w-5/8"/>
                </div>

                {/* Description */}
                <div>
                    <p className="text-center text-base sm:text-lg text-muted-foreground leading-relaxed">
                        Une cuisine de saison entièrement faite maison, où chaque entrée, plat et dessert est imaginé pour révéler la fraicheur et le caractère de nos plantes aromatiques.
                    </p>
                </div>
            </motion.div>
        </Section>
    );
}
