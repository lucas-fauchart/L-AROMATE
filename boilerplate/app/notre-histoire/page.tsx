"use client"

//Importation
import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { BookOpen } from "lucide-react"
import { Separateur } from "@/components/custom/separateur"
import { Section } from "@/components/custom/section"
import { HistoireAromate } from "@/components/section/histoireAromate"
import { EquipeAromate } from "@/components/section/equipeAromate"

//Composant
export default function NotreHistoirePage() {
    //Variable
    const [estPc, setEstPC] = useState(false)
    
    //Lancement au chargement du composant
    useEffect(() => {
        const verificationEcran = () => setEstPC(window.innerWidth >= 768)
        verificationEcran()
        window.addEventListener("resize", verificationEcran)
        return () => window.removeEventListener("resize", verificationEcran)
    })

    return(
        <div className="w-full min-h-[calc-(100vh-64px)] bg-background">
            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 lg:gap-16 items-center">
                    <motion.div key={estPc ? "img-pc" : "img-mobile"} initial={ estPc ? { opacity: 0, x: -20} : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex flex-col text-center order-1 md:order-1 space-y-6 md:space-y-8 ">

                        {/* Badge */} 
                        <div className="inline-flex items-center mx-auto md:mx-0 w-fit gap-2 px-3 py-1 rounded-full border bg-background/50 text-xs font-medium text-muted-foreground shadow-sm">
                            <BookOpen className="w-3.5 h-3.5 text-primary"/>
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
                        <div className="relative aspect-[15/10] rounded-4xl w-full overflow-hidden shadow-2xl">
                            <motion.img whileTap={{ scale: 1.05 }} src={"/images/notreHistoire/deventure.jpg"} alt="Poulet au piment de cayenne avec riz, poivre noir et ciboulette." className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"/>
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Histoire de L'Aromate */}
            <HistoireAromate/>

            {/* Equipe de L'Aromate */}
            <EquipeAromate/>
        </div>
    )
}