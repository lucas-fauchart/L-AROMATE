//Importation
import { Reservation } from "@/components/section/reservation"
import { motion } from "framer-motion"
import { prisma } from "@/lib/prisma"
import { Suspense } from "react"
import { Utensils } from "lucide-react"

async function ContenuReservations() {

    const reservationsActives = await prisma.Reservations.findMany({
        where: {
            statut: {not: "annulee"}, 
        },
        select: {
            dateReservation: true,
            creneau: true,
        }
    })

    return <Reservation creneauxOccupes={reservationsActives} />
}

//Composant
export default async function ReservationPage() {
    return(
        <Suspense fallback={<ChargementFormulaireReservation />}>
            <ContenuReservations />
        </Suspense>
    )
}

function ChargementFormulaireReservation() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4">
        <div className="w-full max-w-md p-8 rounded-2xl border bg-card/60 backdrop-blur-sm shadow-sm text-center space-y-5">
            {/* Icône centrale avec halo doux */}
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary animate-pulse">
                <Utensils className="h-6 w-6" />
            </div>

            <div className="space-y-1.5">
                <h3 className="font-semibold text-base tracking-tight">
                    Réservez votre table
                </h3>
                <p className="text-sm text-muted-foreground">
                    Chargement de nos disponibilités... 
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