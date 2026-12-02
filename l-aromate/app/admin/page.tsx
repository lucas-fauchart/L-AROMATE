//Importation
import React, { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { CalendarCheck } from "lucide-react"
import type { Metadata } from "next";

import { AdministrationReservation } from "@/components/section/administrationReservation"

//Metadata
export const metadata: Metadata = {
  title: "Administration – Gestion des réservations",
  description: "Espace d'administration privé du restaurant L'Aromate.",
  robots: { index: false, follow: false },
};

//Récupération
async function ContenuReservations() {

    //Récupération des données
    const reservations = await prisma.reservations.findMany({
        orderBy: { creneau: "asc" },
    })

    //Formate les dates de création
    const reservationsFormatees = reservations.map((uneReservation: (typeof reservations)[number]) => ({
        ...uneReservation,
        createdAt: uneReservation.createdAt.toISOString(),
    }))

    return <AdministrationReservation reservations={reservationsFormatees} />
}

//Composant
export default async function AdminPage() {
    return(
        <div className="w-full min-h-[calc-(100vh-64px)] bg-background">
            <Suspense fallback={<ChargementReservation/>}>
                <ContenuReservations />
            </Suspense>
        </div>
    )
}

function ChargementReservation() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4">
        <div className="w-full max-w-md p-8 rounded-2xl border bg-card/60 backdrop-blur-sm shadow-sm text-center space-y-5">
            {/* Icône centrale */}
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary animate-pulse">
                <CalendarCheck className="h-6 w-6" aria-hidden="true"/>
            </div>

            <div className="space-y-1.5">
                <h1 className="font-semibold text-base tracking-tight">
                    Gestion des réservations
                </h1>
                <p className="text-sm text-muted-foreground">
                    Chargement des réservations clients... 
                </p>
            </div>

            {/* Barre de chargement */}
            <div className="w-40 h-1 mx-auto bg-muted rounded-full overflow-hidden">
                <div className="h-full w-1/2 bg-primary rounded-full animate-[pulse_1.2s_ease-in-out_infinite]" />
            </div>
        </div>
    </div>
  );
}