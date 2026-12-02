"use client"

//Importation
import React from "react"
import { motion } from "framer-motion"

import { Separateur } from "../custom/separateur"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent } from "../ui/card"
import { Section } from "../custom/section"
import Image from "next/image"

//Données
const familleSaveurAromate = [
    {
        nom: "Famille Herbacée",
        note: "Fraîche et Végétale",
        description: "Persil, cerfeuil, ciboulette, basilic, menthe, thym : des notes vertes et délicates qui apportent de la fraîcheur à nos entrées et jus.",
        image: "/images/vrac/herbaceesVrac.jpg",
        alt: "Assortiment d'herbes aromatiques fraîches en vrac : basilic, menthe, persil, ciboulette et thym."
    },
    {
        nom: "Famille Florale",
        note: "Délicate et Aromatique",
        description: "Lavande, sureau, capucine, bourrache, violette : des parfums subtils qui signent nos créations sucrées et infusions.",
        image: "/images/vrac/floralesVrac.jpg",
        alt: "Fleurs comestibles et aromatiques séchées ou fraîches comme la lavande, la capucine et la violette."
    },
    {
        nom: "Famille Agrumes",
        note: "Vive et Acidulée",
        description: "Citron jaune/vert, bergamote, orange, pamplemousse : des zestes et jus frais qui réveillent nos entrées marines et nos desserts.",
        image: "/images/vrac/agrumesVrac.jpg",
        alt: "Sélection d'agrumes frais coupés et zestés : citron jaune, citron vert, orange et bergamote."
    },
    {
        nom: "Famille Boisée",
        note: "Chaude et Rustique",
        description: "Cannelle, sarriette, genièvre, marjolaine, romarin, laurier : des arômes profonds de garrigue et de sous-bois parfaits pour nos viandes rôties et sauces mijotées.",
        image: "/images/vrac/boiseesVrac.jpg",
        alt: "Plantes et aromates boisés de garrigue en vrac : branches de romarin, feuilles de laurier, bâtons de cannelle et baies de genièvre."
    },
    {
        nom: "Famille Épicée",
        note: "Intense et Relevée",
        description: "Piment de Cayenne, sarriette, baie de Timur, piment d'Espelette : une chaleur maîtrisée et parfumée qui donne du caractère à nos plats signatures.",
        image: "/images/vrac/epiceesVrac.jpg",
        alt: "Mélange d'épices et piments en vrac : piment d'Espelette, piment de Cayenne et baies de Timur."
    },
];

//Composant
export function CarrouselAromate() {

    return(
        <Section sectionClassName="bg-muted/50 border-t border-border" containerClassName="space-y-6 md:space-y-8">
                {/* Titre */}
                <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="space-y-2 flex flex-col items-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
                        Notre sélection
                    </h2>
                    <Separateur className="bg-primary w-4/10 md:w-2/14"/>
                </motion.div>

                {/* Carrousel */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" }}>
                    <Carousel opts={{ align: "start", loop: true }} className="w-full">
                        <CarouselContent className="-ml-4">
                            {familleSaveurAromate.map((uneFamilleSaveurAromate, index) => (
                                <CarouselItem key={index} className="pl-4 basis-[100%] sm:basis-1/2 lg:basis-1/3">
                                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="h-full p-1">
                                        <Card className="h-full rounded-3xl border bg-background shadow-sm hover:border-primary/50 transition-colors overflow/hidden p-0 flex flex-col select-none group">
                                            <motion.div whileTap={{ scale: 1.05 }} className="relative w-full h-48 overflow-hidden bg-muted">
                                                <Image src={uneFamilleSaveurAromate.image} alt={uneFamilleSaveurAromate.alt} fill className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"/>
                                            </motion.div>

                                            <CardContent className="p-6 space-y-3 flex-1">
                                                <div className="space-y-1">
                                                    <span className="text-xs font-bold text-primary uppercase tracking-wider">
                                                        {uneFamilleSaveurAromate.note}
                                                    </span>
                                                    <h2 className="text-xl font-bold text-foreground"> 
                                                        {uneFamilleSaveurAromate.nom}
                                                    </h2>
                                                </div>
                                                
                                                <Separateur className="w-18 h-0.5 mx-0"/>
                                                
                                                <p className="text-sm text-muted-foreground leading-relaxed">
                                                    {uneFamilleSaveurAromate.description}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        
                        {/* Bouton carrousel */}
                        <div className="hidden md:flex items-center justify-between gap-6 pt-4 mx-4">
                            <CarouselPrevious className="static translate-y-0 active:scale-95" aria-label="Flèche gauche du carrousel"/>
                            <Separateur className="w-full h-0.5 border-dashed bg-muted"/>
                            <CarouselNext className="static translate-y-0 active:scale-95" aria-label="Flèche droite du carrousel"/>
                        </div>
                    </Carousel>
                </motion.div>

                {/* Description */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="space-y-2 md:text-left">
                    <p className="text-center text-base sm:text-lg text-foreground/60 leading-relaxed md:px-12">
                        Une exploration des aromates essentiels de la cuisine, ou chaque herbe dévoile ses arôme uniques pour enrichir et sublimer l’expérience culinaire.
                    </p>
                </motion.div>    
        </Section>
    )
}