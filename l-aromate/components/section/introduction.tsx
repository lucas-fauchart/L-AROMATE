"use client"
 
//Importation
import { useRouter } from "next/navigation"
import { Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { ScrollRotation } from "@/components/motion/scrollRotation"
import { Separateur } from "@/components/custom/separateur"
import { Section } from "@/components/custom/section"

//Composant
export function Introduction() {
    
    //Variable
    const router = useRouter()

    //Handle de redirection 
    const handleRedirectionReservation = () => {
        router.push("/reservation")
    }

    const handleRedirectionLaCarte = () => {
        router.push("/la-carte")
    }

    return(
        <Section sectionClassName="min-h-[calc(100vh-64px)] py-16 overflow-hidden bg-background flex items-center" containerClassName="flex flex-col md:flex-row items-center justify-center md:gap-8 lg:gap-16">
           
            {/*Côté gauche*/}
            <div className="flex flex-col space-y-8 text-center md:text-left z-10">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{duration: 0.4, delay: 0.2, ease: "easeOut" }} className="inline-flex items-center mx-auto md:mx-0 w-fit gap-2 px-3 py-1 rounded-full border bg-background/50 text-xs font-medium text-muted-foreground shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-primary" aria-hidden="true"/>
                    <span>Nouveau plat du jour disponible</span>
                </motion.div>

                <div className="space-y-2">
                    <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }} className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
                        L'AROMATE
                    </motion.h1>

                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}>
                        <Separateur className="w-4/10 md:w-6/14 mx-auto md:mx-0"/>
                    </motion.div>
                </div>

                <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }} className="text-base sm:text-lg text-muted-foreground max-w-md leading-relaxed">
                    Une exploration des aromates essentiels de la cuisine, ou chaque herbe dévoile ses arôme uniques pour enrichir et sublimer l’expérience culinaire.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2 px-8 md:px-0">
                    <Button onClick={handleRedirectionReservation} aria-label="Bouton pour réserver une table" size="lg" className="gap-2 h-12 px-6 text-base group/btn relative overflow-hidden transition-all duration-300 horver:shadow-[0_0_20px_rgba(var(--primary), 0.30)] active:scale-95">
                        Réserver une table
                    </Button>
                    <Button onClick={handleRedirectionLaCarte}  size="lg" variant="outline" className="h-12 px-6 text-base active:scale-95" aria-label="Bouton pour voir notre carte">
                        Voir la carte
                    </Button>
                </motion.div>
            </div>

            {/*Côté droite*/} 
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }} className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] flex items-center justify-center mt-16 md:mt-16">
                 <ScrollRotation className="w-60 h-60 sm:w-78 sm:h-78 md:w-90 md:h-90 z-10">
                    <motion.div whileTap={{ scale: 1.05 }} whileHover={{ scale: 1.05 }} className="relative w-full h-full aspect-square">
                        <Image src="/images/assiettes/assiette_sans_fond_saumon_aux_agrumes.png" alt="Pavé de saumon rôti aux herbes fraîches, accompagné de tranches de citron, feuilles de basilic, aneth et condiments d'agrumes sur une assiette en céramique." fill className="object-contain" />
                    </motion.div>
                </ScrollRotation>
            </motion.div>
        </Section>
    )
}