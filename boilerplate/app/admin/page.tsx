import React, { Suspense } from "react"
import { motion } from "framer-motion"
import { prisma } from "@/lib/prisma"
import { CalendarCheck, ConciergeBell, Utensils } from "lucide-react"
import { DashboardAdmin } from "@/components/section/dashboardAdmin"
import { Separateur } from "@/components/custom/separateur"

async function ContenuReservations() {

    const reservations = await prisma.Reservations.findMany({
        orderBy: { creneau: "asc" },
    })

    const reservationsFormatees = reservations.map((r: (typeof reservations)[number]) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
    }))

    return <DashboardAdmin reservations={reservationsFormatees} />
}

export default async function AdminPage() {

    return(
        <div className="w-full min-h-[calc-(100vh-64px)] bg-background py-12 md:py-16">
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
            {/* Icône centrale avec halo doux */}
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary animate-pulse">
                <CalendarCheck className="h-6 w-6" />
            </div>

            <div className="space-y-1.5">
                <h3 className="font-semibold text-base tracking-tight">
                    Gestion des réservations
                </h3>
                <p className="text-sm text-muted-foreground">
                    Chargement des réservations clients... 
                </p>
            </div>

            {/* Fine barre de chargement fluide */}
            <div className="w-40 h-1 mx-auto bg-muted rounded-full overflow-hidden">
                <div className="h-full w-1/2 bg-primary rounded-full animate-[pulse_1.2s_ease-in-out_infinite]" />
            </div>
      </div>
    </div>
  );
}