"use client"

//Importation
import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Flame } from "lucide-react"
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge"
import { Separateur } from "../custom/separateur"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/custom/section"
import Image from "next/image"

//Composant
export function PlatDuJour() {
    
    //Variable
    const router = useRouter()
    const [estPc, setEstPC] = useState(false)

    //Lancement au chargement du composant
    useEffect(() => {
        const verificationEcran = () => setEstPC(window.innerWidth >= 768)
        verificationEcran()
        window.addEventListener("resize", verificationEcran)
        return () => window.removeEventListener("resize", verificationEcran)
    })

    //Handle de redirection 
    const handleRedirectionLaCarte = () => {
        router.push("/la-carte")
    }

    return(
        <Section sectionClassName="bg-muted/50 border-t">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 lg:gap-16 items-center">
                    <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once:true }} transition={{ duration: 0.5 }} className="order-1 md:order-2">
                        <motion.div whileTap={{ scale: 1.05 }} className="relative aspect-[4/3] rounded-4xl w-full overflow-hidden shadow-2xl"> 
                            <Image src={"/images/platDuJour/pouletPimentCayenne.png"} fill alt="Poulet au piment de cayenne avec riz, poivre noir et ciboulette." className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"/>
                            
                            <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm border border-border flex items-center gap-1.5 pointer-events-none">
                                <Flame className="w-3.5 h-3.5 text-primary" aria-hidden="true"/>
                                <span>Epicé & Savoureux</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div key={estPc ? "img-pc" : "img-mobile"} initial={ estPc ? { opacity: 0, x: -20} : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="flex flex-col text-center order-2 md:order-1 space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
                                Le Plat du Jour
                            </h2>
                            <Separateur className="bg-primary w-38"/>
                        </div>

                        <div className="space-y-2">
                            <p className="text-lg md:text-lg font-medium text-foreground">
                                Poulet au piment de cayenne
                            </p>
                            <p className="text-sm md:text-base text-foreground/60 leading-relaxed">
                                Poulet relevé au piment de Cayenne, servi avec un riz blanc délicat, rehaussé de ciboulette fraîche et d’une touche de poivre pour un équilibre simple et intense.
                            </p>
                        </div>
                        <Separateur className="bg-primary w-full h-0.5"/>

                        <div className="flex items-center justify-between ">
                            <div>
                                <span className="text-xs text-foreground/60 block">Prix du plat</span>
                                <span className="text-2xl font-entrabold text-foreground">28,00 €</span>
                            </div>
                            <Badge className="rounded-xl px-3 py-2.5 text-xs bg-transparent text-foreground border border-border">
                                Quantité limitée
                            </Badge>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 px-8 md:px-0">
                            <Button size="lg" onClick={handleRedirectionLaCarte} aria-label="Bouton pour voir notre carte" className="gap-2 h-12 px-24 text-base bg-primary text-background group/btn relative overflow-hidden transition-all duration-300 horver:shadow-[0_0_20px_rgba(var(--primary), 0.30)] active:scale-95">
                                Voir la carte
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-1"/>
                            </Button>
                        </div>
                    </motion.div>
                </div>
        </Section>
    )
}