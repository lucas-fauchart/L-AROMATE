"use client";

//Importation
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

import { Section } from "@/components/custom/section";
import { Separateur } from "../custom/separateur";

//Composant
export function HistoireIntroduction() {

    //Variable
    const [estPc, setEstPC] = useState(false)
    
    //Lancement au chargement du composant
    useEffect(() => {
        const verificationEcran = () => setEstPC(window.innerWidth >= 768)
        verificationEcran()
        window.addEventListener("resize", verificationEcran)
        return () => window.removeEventListener("resize", verificationEcran)
    })

    return (
        <Section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 lg:gap-16 items-center">
                <motion.div key={estPc ? "img-pc" : "img-mobile"} initial={ estPc ? { opacity: 0, x: -20} : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex flex-col text-center order-1 md:order-1 space-y-6 md:space-y-8 ">

                    {/* Badge */} 
                    <div className="inline-flex items-center mx-auto md:mx-0 w-fit gap-2 px-3 py-1 rounded-full border bg-background/50 text-xs font-medium text-muted-foreground shadow-sm">
                        <BookOpen className="w-3.5 h-3.5 text-primary" aria-hidden="true"/>
                        <span>Nos origines</span>
                    </div>

                    {/* Titre */}
                    <div className="w-fit mx-auto md:mx-0 space-y-2">
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                            Notre histoire
                        </h1>
                        <Separateur className="bg-primary md:mx-0 w-5/8 md:w-4/8"/>
                    </div>

                    {/* Description */}
                    <div className="space-y-2 md:text-left">
                        <p className="text-base sm:text-lg text-foreground/60 leading-relaxed">
                            De la passion des jardins botaniques à l'ouverture de L'Aromate, découvrez le parcours de ce restaurant aussi incroyable que déliceux.
                        </p>
                    </div>
                </motion.div>

                {/* Image */}
                <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once:true }} transition={{ duration: 0.5 }} className="order-2 md:order-2">
                    <motion.div whileTap={{ scale: 1.05 }} className="relative aspect-[15/10] rounded-4xl w-full overflow-hidden shadow-2xl">
                        <Image src={"/images/notreHistoire/deventure.jpg"} alt="Façade extérieure du restaurant L'Aromate à Perpignan, ornée de guirlandes lumineuses, de plantes en pot et de grandes baies vitrées donnant sur la salle éclairée." fill className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"/>
                    </motion.div>
                </motion.div>
            </div>
        </Section>
    );
}
