//Importation
import type { Metadata } from "next";

import { NosPlats } from "@/components/section/nosPlats"
import { LaCarteIntroduction } from "@/components/section/laCarteIntroduction";

//Metadata
export const metadata: Metadata = {
  title: "La Carte & Nos Menus",
  description: "Consultez la carte de saison de L'Aromate à Perpignan : entrées, plats signatures aux plantes aromatiques, desserts parfumés et accords mets-vins du Roussillon.",
};

//Composant
export default function LaCartePage() {
    return(
        <div className="w-full min-h-[calc-(100vh-64px)] bg-background">
            {/* Introduction de la carte */}
            <LaCarteIntroduction/>

            {/* Liste des cartes */}
            <NosPlats />
        </div>
    )
}