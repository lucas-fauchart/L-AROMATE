//Importation
import type { Metadata } from "next";

import { CarrouselAromate } from "@/components/section/carrouselAromate"
import { AromateIntroduction } from "@/components/section/aromateIntroduction"

//Metadata
export const metadata: Metadata = {
  title: "Nos Aromates & Familles de Saveurs",
  description: "Explorez l'univers aromatique de notre cuisine : herbes fraîches, fleurs comestibles, agrumes, plantes boisées de garrigue et épices travaillées au fil des saisons.",
};

//Composant
export default function LesAromatesPage() {
    return(
        <div className="w-full min-h-[calc-(100vh-64px)] bg-background">
            
            {/* Introduction des aromates */}
            <AromateIntroduction/>

            {/* Carrousel */}
            <CarrouselAromate/>
        </div>
    )
}