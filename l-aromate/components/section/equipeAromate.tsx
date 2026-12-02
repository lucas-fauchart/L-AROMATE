"use client";

//Importation
import { motion } from "framer-motion";
import { ChefHat, ConciergeBell, Wine } from "lucide-react";
import Image from "next/image";

import { Section } from "@/components/custom/section";
import { Card, CardContent } from "@/components/ui/card";
import { Separateur } from "@/components/custom/separateur";

//Données
const equipiersAromate = [
    {
        titre: "En cuisine",
        description:
        "Nos cuisiniers imaginent et préparent des plats précis et créatifs, où les aromates sont au cœur de chaque association de saveurs. Chaque herbe fraîche, infusion et épice est travaillée avec soin pour sublimer les produits de saison.",
        image: "/images/notreHistoire/cuisinier.jpg",
        alt: "Notre brigade en cuisine préparant les plats avec des aromates frais.",
        icon: ChefHat,
    },
    {
        titre: "En salle",
        description:
        "Nos serveurs assurent un accueil attentif et discret, accompagnent les clients tout au long du repas et veillent à une expérience agréable et fluide. Toujours à l’écoute, l’équipe prend plaisir à présenter la carte dans un cadre chaleureux.",
        image: "/images/notreHistoire/serveur.jpg",
        alt: "Le service en salle attentif et chaleureux à L'Aromate.",
        icon: ConciergeBell,
    },
    {
        titre: "La sommellerie",
        description:
        "Notre sommelier complète cette harmonie en sélectionnant des vins qui s’accordent parfaitement aux plats, afin de sublimer les arômes. Puisant notamment dans les vignobles du Roussillon, il propose des accords équilibrés et sur mesure.",
        image: "/images/notreHistoire/sommelier.jpg",
        alt: "Notre sommelier sélectionnant une bouteille pour un accord mets-vins.",
        icon: Wine,
    },
];

//Composant
export function EquipeAromate() {
    return (
        <Section sectionClassName="border-t bg-muted/50">
            <motion.div initial={ { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="flex flex-col justify-centertext-center space-y-6 md:space-y-8">         
                {/* Titre */}
                <div className="w-fit mx-auto  space-y-2">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
                        L'équipe de L'Aromate
                    </h2>
                    <Separateur className="bg-primary mx-auto w-5/8 md:w-4/8"/>
                </div>

                {/* Description */}
                <div className="space-y-2 md:text-left">
                    <p className="text-base text-center sm:text-lg text-foreground/60 leading-relaxed">
                        Portée par l’énergie et la complicité de ses membres en cuisine et en salle, notre équipe veille chaque jour à transformer chaque visite en une parenthèse gourmande et chaleureuse.
                    </p>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 pt-12 md:pt-20 gap-6">
                {equipiersAromate.map((unEquipierAromate, index) => {
                    const Icone = unEquipierAromate.icon;

                    return (
                        <motion.article key={unEquipierAromate.titre} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.4, delay: index * 0.15, ease: "easeOut" }} className="flex group cursor-pointer">
                            {/* Carte */}
                            <Card className="py-0 mb-0 h-full rounded-3xl border bg-background shadow-sm hover:border-primary/50 transition-colors overflow-hidden flex flex-col select-none">
                                {/* Image */}
                                <motion.div whileTap={{ scale: 1.05 }} className="relative w-full aspect-[4/3] overflow-hidden bg-muted">
                                    <Image src={unEquipierAromate.image} alt={unEquipierAromate.alt} fill className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"/>
                                </motion.div>

                                <CardContent className="p-6 space-y-3 flex-1">
                                    {/* Titre */}
                                    <div className="flex gap-2 items-center">
                                        <span className="text-primary">
                                            <Icone className="w-5 h-5" aria-hidden="true"/>
                                        </span>
                                        <h2 className="text-xl font-bold text-foreground">
                                            {unEquipierAromate.titre}
                                        </h2>
                                    </div>

                                    <Separateur className="w-18 h-0.5 mx-0" />
                                    
                                    {/* Description */}
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {unEquipierAromate.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.article>
                    );
                })}
            </div>
        </Section>
    );
}
