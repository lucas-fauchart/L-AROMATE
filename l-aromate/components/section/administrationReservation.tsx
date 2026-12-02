"use client"

//Importation
import React, { useEffect, useState } from "react"
import { format, parse } from "date-fns"
import { fr } from "date-fns/locale"
import { AnimatePresence, motion } from "framer-motion"
import { Calendar as CalendarIcon, Clock, Users, Phone, Mail, Check, Sparkles, LayoutDashboard, X, ShieldAlert } from "lucide-react"

import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separateur } from "@/components/custom/separateur"
import { Section } from "@/components/custom/section"

//Props
interface Reservation {
    id: string
    nom: string
    prenom: string
    email: string
    telephone: string
    dateReservation: string
    service: string
    creneau: string
    typeEvenement: string
    nombrePersonnes: number
    message: string | null
    statut: string 
}

//Composant
export function AdministrationReservation({ reservations }: { reservations: Reservation[] }) {

    //Variable
    const [alerteOuverte, setAlerteOuverte] = useState(false)
    const [dateSelectionnee, setDateSelectionnee] = useState<Date | undefined>(undefined)
    const [filtreService, setFiltreService] = useState<"Tout" | "Midi" | "Soir">("Tout")
    const [aujourdhui, setAujourdhui] = useState<Date | undefined>(undefined)
    const [reservationLocal, setReservationLocal] = useState<Reservation[]>(reservations)
    const [estPc, setEstPC] = useState(false)

    //Lancement au chargement du composant
    useEffect(() => {
        const minuteur = setTimeout(() => {
            setAlerteOuverte(true)
        }, 1500)
    
        return () => clearTimeout(minuteur)
    }, [])

    useEffect(() => {
        const verificationEcran = () => setEstPC(window.innerWidth >= 1024)
        verificationEcran()
        window.addEventListener("resize", verificationEcran)
        return () => window.removeEventListener("resize", verificationEcran)
    })
    
    useEffect(() => {
        const maintenant = new Date()
        maintenant.setHours(0, 0, 0, 0)
        setAujourdhui(maintenant)
    }, [])

    //Récupère les réservations à venir
    const joursReservationAVenir = aujourdhui ? reservationLocal
        .map((uneReservation) => parse(uneReservation.dateReservation, "dd/MM/yyyy", new Date()))
        .filter((uneDate) => uneDate >= aujourdhui)
    : []

    //Récupère les réservations passées
    const joursReservationPasses = aujourdhui
    ? reservationLocal
          .map((uneReservation) => parse(uneReservation.dateReservation, "dd/MM/yyyy", new Date()))
          .filter((uneDate) => uneDate < aujourdhui)
    : []

    //Modificateur de statut
    const statutReel = (uneReservation: Reservation) => {
        const dateReservation = parse(uneReservation.dateReservation, "dd/MM/yyyy", new Date())
        if( aujourdhui && dateReservation < aujourdhui && uneReservation.statut !== "Annulée") {
            return "Terminée"
        }
        return uneReservation.statut
    } 

    //Formate une date
    const dateFormatee = dateSelectionnee ? format(dateSelectionnee, "dd/MM/yyyy") : null

    //Filtre des réservations
    const reservationFiltrees = dateFormatee ? reservationLocal.filter((uneReservation) => {
        const matchDate = dateFormatee ? uneReservation.dateReservation === dateFormatee : true
        const matchService = filtreService === "Tout" ? true : uneReservation.service === filtreService
        return matchDate && matchService
    }) : []

    //Ne prends pas en compte les réservations annuler
    const reservationsActives = reservationFiltrees.filter(
        (uneReservation) => statutReel(uneReservation) !== "annulee"
    )

    //Total des réservations
    const totalReservations = reservationsActives.length
    //Nombre de personne sur la journée
    const totalNombrePersonne = reservationsActives.reduce((total, uneReservation) => total + uneReservation.nombrePersonnes, 0)
    //Nombre du service du midi
    const nombreServiceMidi = reservationsActives.filter((uneReservation) => uneReservation.service === "Midi").length
    //Nombre du service du soir
    const nombreServiceSoir = reservationsActives.filter((uneReservation) => uneReservation.service === "Soir").length

    //Handle pour confirmer une réservation
    const handleConfirmer = (id: string) => {
        setReservationLocal((prevReservation) => 
            prevReservation.map((unePrevReservation) => 
                unePrevReservation.id === id ? { ...unePrevReservation, statut: "confirmee"}: unePrevReservation
            )
        )
    }

    //Handle pour annuler une réservation
    const handleAnnuler = (id : string) => {
        setReservationLocal((prevReservation) => 
            prevReservation.map((unePrevReservation) => 
                unePrevReservation.id === id ? { ...unePrevReservation, statut: "annulee"}: unePrevReservation
            )
        )
    }

    return(
        <Section>
            {/*Boite de dialog*/}
            <AlertDialog open={alerteOuverte} onOpenChange={setAlerteOuverte}>
                <AnimatePresence>
                    {alerteOuverte && (
                        <AlertDialogContent asChild className="rounded-2xl max-w-md border bg-card p-6 shadow-xl">
                            <motion.div initial={{ opacity: 0, scale: 0.90 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity : 0, scale: 0.90 }} transition={{ duration: 0.2, ease: "easeOut" }}>
                                <AlertDialogHeader className="space-y-3"> 
                                    <AlertDialogTitle className="text-lg font-bold tracking-tight flex items-center gap-2">
                                        <ShieldAlert className="w-5 h-5 text-primary shrink-0"/> Accès à l'Espace Admin
                                    </AlertDialogTitle>
                                    <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
                                        <p>
                                            Puisqu'il s'agit d'un <span className="text-foreground font-semibold">site de démonstration</span>, l'accès au tableau de bord est direct et ne nécessite pas d'identifiants.
                                        </p>
                                        <p>
                                            Pour un <span className="text-foreground font-semibold">vrai client</span>, cette section sera entièrement verrouillée par une <span className="text-foreground font-semibold">interface de connexion sécurisée</span> (avec un nom d'utilisateur et/ou une adresse e-mail et un mot de passe chiffré) afin de protéger ses données.
                                        </p>
                                    </div>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogAction aria-label="Bouton pour continuer sur l'interface admin" className="rounded-xl py-4 px-4 h-9 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer w-full sm:w-auto active:scale-95">
                                        Compris, voir le tableau de bord
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </motion.div>
                        </AlertDialogContent>
                    )}
                </AnimatePresence>
            </AlertDialog>
    
            {/* Titre */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }} className="flex items-center pb-12 md:pb-16">
                <div className="space-y-1">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight flex items-center gap-2">
                        <LayoutDashboard className="hidden md:block w-8 h-8 text-primary" aria-hidden="true"/>
                        Tableau de bord des réservations de L'Aromate
                    </h1>
                    
                    <p className="text-base sm:text-md text-muted-foreground">Gestion des réservations de vos clients.</p>
                </div>
            </motion.div>


            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Calendrier */}
                <motion.div key={estPc ? "calendrier-pc" : "calendrier-mobile"} initial={ estPc ? { opacity: 0, x: -20} : { opacity: 0, y: 20 }} animate={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="lg:col-span-4 bg-card flex flex-col items-center justify-center py-4 sm:py-8 md:py-4 min-[500px]:mx-20 sm:mx-2 md:mx-12 lg:mx-0 rounded-3xl border border-border shadow-sm space-y-4">
                    <div className="flex flex-col items-center justify-center space-y-2 pt-4">
                        <h2 className="font-bold text-lg text-foreground">
                            Calendrier
                        </h2>

                        <p className="text-xs text-center text-muted-foreground">Selectionné une date pour voir les réservations</p>
                    </div>

                    <div className="flex justify-center py-4">
                        <Calendar mode="single" selected={dateSelectionnee} onSelect={setDateSelectionnee} numberOfMonths={2} captionLayout="dropdown" modifiers={{ aVenir: joursReservationAVenir, passe: joursReservationPasses }} startMonth={new Date(2025,0)} endMonth={new Date(2030, 11)} modifiersClassNames={{ aVenir: "text-primary", passe: "text-muted-foreground/60"}} className="w-fit mx-auto p-3 rounded-2xl border border-border bg-background shadow-xs" classNames={{months: "relative  flex flex-row gap-6", month: "space-y-4 [&:nth-of-type(2)]:hidden min-[500px]:[&:nth-of-type(2)]:hidden sm:[&:nth-of-type(2)]:block lg:[&:nth-of-type(2)]:hidden"}}/>
                    </div>

                    <Separateur className="w-7/10 sm:w-6/10 md:w-5/10 lg:w-4/10 h-0.5"/>

                    <div className="flex flex-col items-center justify-center gap-4 text-xs text-muted-foreground py-4 border-border">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-sm bg-primary shrink-0"/>
                            <span>Réservations à venir</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-sm bg-muted/60 shrink-0"/>
                            <span>Réservations passées (historique)</span>
                        </div>
                    </div>
                </motion.div>

                <div className="lg:col-span-8 min-h-0 space-y-6">
                    {/* Filtre */}
                    <motion.div key={estPc ? "filtre-pc" : "filtre-mobile"} initial={ estPc ? { opacity: 0, y: -20} : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-extrabold text-foreground">
                                {dateSelectionnee
                                    ? `Planning du ${format(dateSelectionnee, "dd / MM / yyyy", { locale: fr })}` 
                                    : "Les réservations"}
                            </h2>
                            <p className="text-xs text-muted-foreground">Sélectionnez un statut pour trier le planning</p>
                        </div>

                        <div className="flex items-center gap-2">
                            {(["Tout", "Midi", "Soir"] as const).map((unService) => (
                                <Button key={unService} onClick={() => setFiltreService(unService)} className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors transition-all duration-300 active:scale-95 cursor-pointer ${filtreService === unService ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:border-primary/50"}`}>
                                    {unService}
                                </Button>
                            ))}

                        </div>
                    </motion.div>

                    {/* Liste des carte de reservations clients */}
                    {reservationFiltrees.length === 0 ? (
                        <motion.div key={estPc ? "liste-pc" : "liste-mobile"} initial={ estPc ? { opacity: 0, y: -20} : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="p-12 rounded-3xl bg-card border border-border text-center text-muted-foreground">
                           Aucune réservation ne correspond à vos critères. Sélectionnez une autre date ou modifier les filtres que vous avez selectionné.
                        </motion.div>
                    ) : (
                        <ScrollArea className="[&>[data-radix-scroll-area-viewport]]:max-h-[440px] lg:flex-1 lg:min-h-0  w-full rounded-2xl">
                            <div className="space-y-4">
                                {reservationFiltrees.map((uneReservation, index) => {
                                    const statutAffiche = statutReel(uneReservation)

                                    return(
                                        <motion.div key={uneReservation.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10,}} transition={{ duration: 0.4, delay: index * 0.04, ease: "easeOut" }} className="p-6 rounded-2xl bg-card border border-border shadow-sm flex-col sm:items-center justify-between gap-6 hover:border-primary/40 transition-colors">
                                            <div className="space-y-3">
                                                <div className="flex flex-wrap items-center gap-2.5">
                                                    <h3 className="text-xl font-bold text-foreground">
                                                        {uneReservation.prenom} {uneReservation.nom}
                                                    </h3>

                                                    <Badge
                                                        className={
                                                            statutAffiche === "confirmee"
                                                                ? "bg-emerald-700/60 text-white/60 rounded-full"
                                                                : statutAffiche === "annulee"
                                                                ? "bg-red-700/60 text-white/60 rounded-full"
                                                                : statutAffiche === "Terminée"
                                                                ? "bg-gray-700/60 text-white/60 rounded-full"
                                                                : "bg-amber-700/60 text-white/60 rounded-full"
                                                        }
                                                    >
                                                        {statutAffiche === "confirmee"
                                                            ? "Confirmée"
                                                            : statutAffiche === "annulee"
                                                            ? "Annulée"
                                                            : statutAffiche === "Terminée"
                                                            ? "Terminée"
                                                            : "En attente"}
                                                    </Badge>

                                                    <Badge variant="outline" className="rounded-full gap-1 text-xs">
                                                        <Sparkles className="w-3 h-3 text-primary"/>
                                                        {uneReservation.typeEvenement}
                                                    </Badge>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-foreground">
                                                    <span className="inline-flex items-center gap-1.5 bg-muted px-3 py-1 rounded-lg">
                                                        <CalendarIcon className="w-4 h-4 text-primary" aria-hidden="true"/>
                                                        {uneReservation.dateReservation}
                                                    </span>

                                                    <span className="inline-flex items-center gap-1.5 bg-muted px-3 py-1 rounded-lg">
                                                        <Clock className="w-4 h-4 text-primary" aria-hidden="true"/>
                                                        {uneReservation.service} {uneReservation.creneau}
                                                    </span>

                                                    <span className="inline-flex items-center gap-1.5 bg-muted px-3 py-1 rounded-lg">
                                                        <Users className="w-4 h-4 text-primary" aria-hidden="true"/>
                                                        {uneReservation.nombrePersonnes} {uneReservation.nombrePersonnes > 1 ? "pers." : "per."}
                                                    </span>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                                                    <a href={`tel:${uneReservation.telephone}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                                                        <Phone className="w-3 h-3" aria-hidden="true"/>
                                                        {uneReservation.telephone}
                                                    </a>
                                                    <a href={`mailto:${uneReservation.email}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                                                        <Mail className="w-3 h-3" aria-hidden="true"/>
                                                        {uneReservation.email}
                                                    </a>
                                                </div>

                                                {uneReservation.message && (
                                                    <p className="text-sm italic text-foreground bg-muted/50 p-3 rounded-xl border border-border/60">
                                                        "{uneReservation.message}"
                                                    </p>
                                                )}

                                                {/* Bouton des carte de réservations */}
                                                {statutAffiche === "en_attente" && (
                                                    
                                                    <div className="flex flex-col justify-center items-center md:flex-row md:justify-end justify-end gap-2 pt-3">
                                                         
                                                        <Button type="button" size="sm" onClick={() => handleConfirmer(uneReservation.id)} className="h-10 px-6 text-sm overflow-hidden bg-emerald-800 hover:bg-emerald-900 text-white transition-all duration-300 horver:shadow-[0_0_20px_rgba(var(--primary), 0.30)] active:scale-95 cursor-pointer">
                                                            <Check className="w-3.5 h-3.5" aria-hidden="true"/>
                                                            <span>Confirmer cette réservation</span>
                                                        </Button>

                                                        <Button type="button" variant="outline" size="sm" onClick={() => handleAnnuler(uneReservation.id)} className="h-10 px-6 text-sm overflow-hidden bg-red-800 hover:bg-red-900 text-white transition-all duration-300 horver:shadow-[0_0_20px_rgba(var(--primary), 0.30)] border-0 active:scale-95 cursor-pointer">
                                                            <X className="w-3.5 h-3.5" aria-hidden="true"/>
                                                            <span>Annuler cette réservation</span>
                                                        </Button>       
                                                    </div>
                                                )} 

                                                {statutAffiche === "confirmee" && (
                                                    
                                                    <div className="flex flex-col justify-center items-center md:flex-row md:justify-end justify-end gap-2 pt-3">
                                                        <Button type="button" variant="outline" size="sm" onClick={() => handleAnnuler(uneReservation.id)} className="h-10 px-6 text-sm overflow-hidden bg-red-800 hover:bg-red-900 text-white transition-all duration-300 horver:shadow-[0_0_20px_rgba(var(--primary), 0.30)] border-0 active:scale-95 cursor-pointer">
                                                            <X className="w-3.5 h-3.5" aria-hidden="true"/>
                                                            <span>Annuler cette réservation</span>
                                                        </Button>       
                                                    </div>
                                                )}   

                                                {statutAffiche === "annulee" && (
                                                    
                                                    <div className="flex flex-col justify-center items-center md:flex-row md:justify-end justify-end gap-2 pt-3">
                                                        <Button type="button" size="sm" onClick={() => handleConfirmer(uneReservation.id)} className="h-10 px-6 text-sm overflow-hidden bg-emerald-800 hover:bg-emerald-900 text-white transition-all duration-300 horver:shadow-[0_0_20px_rgba(var(--primary), 0.30)] active:scale-95 cursor-pointer">
                                                            <Check className="w-3.5 h-3.5" aria-hidden="true"/>
                                                            <span>Confirmer cette réservation</span>
                                                        </Button>      
                                                    </div>
                                                )}  
                                            </div>
                                        </motion.div>              
                                    )
                                })}
                            </div>
                        </ScrollArea>
                    )}
                </div>
            </div>

            {/* Cartes */}
            <div className="overflow-x-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-10">
                    <motion.div key={estPc ? "carte1-pc" : "carte1-mobile"} initial={ estPc ? { opacity: 0, y: 20} : { opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="p-5 rounded-2xl bg-card border border-border shadow-sm">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            Table réservées
                        </span>

                        <p className="text-3xl font-extrabold text-foreground mt-1">{totalReservations}</p>
                    </motion.div>

                    <motion.div key={estPc ? "carte2-pc" : "carte2-mobile"} initial={ estPc ? { opacity: 0, y: 20} : { opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="p-5 rounded-2xl bg-card border border-border shadow-sm">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            Nombre de persones prévus
                        </span>
                        <p className="text-3xl font-extrabold text-foreground mt-1">{totalNombrePersonne}</p>
                    </motion.div>

                    <motion.div key={estPc ? "carte3-pc" : "carte3-mobile"} initial={ estPc ? { opacity: 0, y: 20} : { opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="p-5 rounded-2xl bg-card border border-border shadow-sm">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            Service du midi
                        </span>
                        <p className="text-3xl font-extrabold text-foreground mt-1">{nombreServiceMidi}</p>
                    </motion.div>

                    <motion.div key={estPc ? "carte4-pc" : "carte4-mobile"} initial={ estPc ? { opacity: 0, y: 20} : { opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="p-5 rounded-2xl bg-card border border-border shadow-sm">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            Service du soir
                        </span>
                        <p className="text-3xl font-extrabold text-foreground mt-1">{nombreServiceSoir}</p>
                    </motion.div>
                </div>
            </div>
        </Section>   
    )
}