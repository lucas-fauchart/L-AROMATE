//Importation
import type { Metadata } from "next";

import { HistoireAromate } from "@/components/section/histoireAromate"
import { EquipeAromate } from "@/components/section/equipeAromate"
import { HistoireIntroduction } from "@/components/section/histoireIntroduction";

//Metadata
export const metadata: Metadata = {
  title: "Notre Histoire & La Brigade",
  description: "Fondé en 2004 à Perpignan, L'Aromate place les plantes aromatiques au cœur de sa gastronomie. Découvrez notre philosophie, notre terroir et notre équipe.",
};

//Composant
export default function NotreHistoirePage() {

    return(
        <div className="w-full min-h-[calc-(100vh-64px)] bg-background">

            {/* Introduction de l'histoire */}
            <HistoireIntroduction/>

            {/* Histoire de L'Aromate */}
            <HistoireAromate/>

            {/* Equipe de L'Aromate */}
            <EquipeAromate/>
        </div>
    )
}