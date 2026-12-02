//Importation
import type { Metadata } from "next";

import { Introduction } from "@/components/section/introduction";
import { PlatDuJour } from "@/components/section/platDuJour";
import { NotrePhilosophie } from "@/components/section/notrePhilosophie";
import { ReservationFinDePage } from "@/components/section/reservationFinDePage";

//Metadata
export const metadata: Metadata = {
  title: "L'Aromate | Restaurant gastronomique aux herbes fraîches à Perpignan",
  description: "Bienvenue à L'Aromate à Perpignan. Savourez une cuisine d'auteur créative et raffinée, sublimée par les herbes fraîches et plantes aromatiques du terroir catalan.",
};

export default function Home() {
  return (
    <>
      <Introduction/>
      <PlatDuJour/>
      <NotrePhilosophie/>
      <ReservationFinDePage/>
    </>
  );
}
