"use client"

//Importation
import { Introduction } from "@/components/section/introduction";
import { PlatDuJour } from "@/components/section/platDuJour";
import { NotrePhilosophie } from "@/components/section/notrePhilosophie";
import { ReservationFinDePage } from "@/components/section/reservationFinDePage";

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
