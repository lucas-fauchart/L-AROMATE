"use client"

//Importation
import { motion } from "framer-motion"
import React, { useState, SyntheticEvent, useEffect } from "react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, CheckCircle, CalendarDays } from "lucide-react"
import { Separateur } from "../custom/separateur"
import { Section } from "../custom/section"

//Données
const typesReservation = [
    { label: "individuel" },
    { label: "romantique" },
    { label: "familial" },
    { label: "amical" },
    { label: "professionnel" },
    { label: "anniversaire" },
]

const horairesSemaine = {
    midi : ["11:30", "11h45", "12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30", "13:45", "14:00", "14:15", "14:30", "14:45", "15h00"],
    soir: ["18:00", "18:15", "18:30", "18:45", "19:00", "19:15", "19:30", "19:45", "20:00", "20:15", "20:30", "20:45", "21:00", "21:15", "21:30", "21:45", "22:00", "22:15", "22:30", "22:45", "23:00"]
}

const horairesFinSemaine = {
    midi : ["11:30", "11h45", "12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30", "13:45", "14:00", "14:15", "14:30", "14:45", "15h00", "15:15", "15:30"],
    soir: ["18:00", "18:15", "18:30", "18:45", "19:00", "19:15", "19:30", "19:45", "20:00", "20:15", "20:30", "20:45", "21:00", "21:15", "21:30", "21:45", "22:00", "22:15", "22:30", "22:45", "23:00", "23:15", "23:30", "23:45", "00:00", "00:15", "00:30", "00:45", "01:00"]
}

//Props
interface CreneauxOccupe {
    dateReservation: string,
    creneau: string
}

//Grille des horaire
function getGrilleHoraires(dateReservation: Date){
    const jour = dateReservation ? dateReservation.getDay() : null
    const estFinSemaine = jour === 5 || jour === 6
    return estFinSemaine ? horairesFinSemaine : horairesSemaine
}

//Composant
export function Reservation({ creneauxOccupes = [] } : { creneauxOccupes?: CreneauxOccupe[] }) {

    //Varible
    const [nom, setNom] = useState("")
    const [prenom, setPrenom] = useState("")
    const [telephone, setTelephone] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [estEnvoye, setEstEnvoye] = useState(false)
    const [dateReservation, setDateReservation] = useState<Date | undefined>(undefined)
    const [heureReservationMidi, setHeureReservationMidi] = useState("")
    const [heureReservationSoir, setHeureReservationSoir] = useState("")
    const [typeEvenementSelectionner, setTypeEvenementSelectionner] = useState("")
    const [calendrierOuvert, setCalendrierOuvert] = useState(false)
    const [personnes, setPersonnes] = useState("")
    const [aujourdhui, setAujourdhui] = useState<Date | undefined>(undefined)

    const heureFinale = heureReservationMidi || heureReservationSoir
    const serviceFinal = heureReservationMidi ? "Midi" : "Soir"

    //Lancement au chargement du composant
    useEffect(() => {
        const maintenant = new Date()
        maintenant.setHours(0, 0, 0, 0)
        setAujourdhui(maintenant)
    }, [])


    //Formate une date
    const dateFormatee = dateReservation ? format(dateReservation, "dd/MM/yyyy") : null

    //Récupération des horaires déjà réservé
    const heuresPrisesJour = creneauxOccupes
        .filter((uneRservation) => uneRservation.dateReservation === dateFormatee)
        .map((uneReservation) => uneReservation.creneau)

    //Récupération des horaires disponibles
    const horairesDisponibles = dateReservation ? getGrilleHoraires(dateReservation) : horairesSemaine

    //Handle pour le changement de la date de réservation
    const handleChangeDateReservation = (nouvelleDate: Date | undefined) => {
        setDateReservation(nouvelleDate)
        setHeureReservationMidi("")
        setHeureReservationSoir("")
        setCalendrierOuvert(false)
    }

    //Handle pour le changement du type d'événement
    const handleChangeTypeEvenement = (nouveauType: string) => {
        setTypeEvenementSelectionner(nouveauType)
        
        if (nouveauType.trim().toLowerCase() === "individuel") {
            setPersonnes("1")
        }
        else {
            setPersonnes("")
        }
    }

    //Handle pour l'envoi
    const handleEnvoyer = (evenement: SyntheticEvent<HTMLFormElement>) => {
        evenement.preventDefault()

        //Nom
        if(!nom.trim()){
            toast.error("Nom maquant", {
                description: "Veuillez renseigner votre nom de famille."
            })
            return
        }
        //Prénom
        if(!prenom.trim()){
            toast.error("Prénom maquant", {
                description: "Veuillez renseigner votre prénom."
            })
            return
        }
        //Email
        if(!email.trim() || !email.includes("@")){
            toast.error("Email maquant ou invalide", {
                description: "Veuillez renseigner ou mettre une adresse email valide."
            })
            return
        }
        //Téléphone
        if(!telephone.trim()){
            toast.error("Téléphone maquant", {
                description: "Veuillez renseigner votre numéro de téléphone"
            })
            return
        }
        //Date de réservation
        if(!dateReservation){
            toast.error("Date de réservation maquant", {
                description: "Veuillez sélectionner un jour dans le calendrier."
            })
            return
        }
        //Créneau horaire midi ou soir
        if(!heureFinale.trim()){
            toast.error("Créneau horaire manquant", {
                description: "Veuillez choisir une heure pour le service du midi ou du soir."
            })
            return
        }
        //Type d'événement
        if(!typeEvenementSelectionner.trim()){
            toast.error("Type d'événement maquant", {
                description: "Veuillez sélectionner un type d'événement."
            })
            return
        }
        //Nombre de personne
        if(!personnes.trim()){
            toast.error("Nombre de personne maquant", {
                description: "Veuillez sélectionner un nombre de personne."
            })
            return
        }

        setEstEnvoye(true)
    }

    return(
        <Section sectionClassName="bg-mited/50">
            {/* Titre et description de la section */}
            <motion.div initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{once: true}} transition={{ duration: 0.4 }} className="text-center mx-auto mb-16 space-y-6 md:space-y-8 max-w-md sm:max-w-lg md:max-w-xl lg:max-w-3xl">
                {/* Badge */}
                <div className="inline-flex items-center mx-auto md:mx-0 w-fit gap-2 px-3 py-1 rounded-full border bg-background/50 text-xs font-medium text-muted-foreground shadow-sm">
                    <CalendarDays className="w-3.5 h-3.5 text-primary" aria-hidden="true"/>
                    <span>Votre table</span>
                </div>

                {/* Titre */}
                <div className="space-y-2">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                        Réservation
                    </h1>
                    <Separateur className="bg-primary mx-auto w-3/10 md:w-2/8"/>
                </div>
                    
                {/* Description */}
                <div>
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                        Réservez votre table à L’Aromate et venez savourer une cuisine créative de saison, où chaque herbe fraîche et chaque parfum subliment l’instant.
                    </p>
                </div>
            </motion.div>
            
            {/* Champs du formulaire */}
            <motion.div initial={{ opacity:0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-card w-full border rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden">
                {estEnvoye ? (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center text-center py-12 space-y-4">
                        {/* Message envoyé */}
                        <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <CheckCircle className="w-8 h-8" aria-hidden="true"/>
                        </div>
                        <h3 className="text-xl font-bold tracking-tight">Réservation envoyé !</h3>
                        <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">C’est noté ! Votre table est pré-réservée. Nous vous attendons avec plaisir pour vous faire découvrir notre cuisine parfumée.</p>
                    </motion.div>
                ):(
                    <form noValidate onSubmit={handleEnvoyer} className="space-y-5">
                        {/* Formulaire avec les champs */}
                        {/* Nom et prénom */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="nom" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Nom</label>
                                <Input autoComplete="family-name" id="nom" value={nom} onChange={(e) => setNom(e.target.value)} type="text" placeholder="Dupont" required className="h-10 bg-background text-base md:text-sm"/>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="prenom" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Prénom</label>
                                <Input autoComplete="given-name" id="prenom" value={prenom} onChange={(e) => setPrenom(e.target.value)} type="text" placeholder="Jean" required className="h-10 bg-background text-base md:text-sm"/>
                            </div>        
                        </div>

                        {/* Email et numéro de téléphone */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div className="space-y-2">
                                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</label>
                                <Input autoComplete="email" inputMode="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="jean.dupont@email.com" required className="h-10 bg-background text-base md:text-sm"/>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="telephone" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Numéro de téléphone</label>
                                <Input autoComplete="tel" inputMode="tel" id="telephone" value={telephone} onChange={(e) => setTelephone(e.target.value)} type="text" placeholder="06.00.00.00.00" required className="h-10 bg-background text-base md:text-sm"/>
                            </div>        
                        </div>

                        {/*Date de réservation, heure du service midi et soir*/}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Calendrier */}
                            <div className="space-y-1.5 flex-1 min-w-0">
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Date de réservation</label>
                                <Popover open={calendrierOuvert} onOpenChange={setCalendrierOuvert}>
                                    <PopoverTrigger asChild>
                                        <Button  type="button" variant="outline" className={cn("w-full h-11 justify-start text-left font-normal rounded-full border border-transparent shadow-none !bg-background hover:!bg-background focus:!bg-background focus-visible:!bg-background data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", !dateReservation && "text-muted-foreground hover:text-muted-foreground")}>
                                            {!dateReservation ? (
                                                <span className="text-sm">Sélectionner une date</span>
                                            ) : (
                                                <span className="text-sm capitalize">
                                                    {dateReservation.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric",  month: "short", year: "numeric" })}
                                                </span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>

                                    <PopoverContent className="w-auto p-0 rounded-xl shadow-md bg-background" align="start">
                                        <Calendar className="border border-border rounded-xl" mode="single" selected={dateReservation} onSelect={handleChangeDateReservation} captionLayout="dropdown" startMonth={aujourdhui} endMonth={aujourdhui ? new Date(aujourdhui.getFullYear() + 2, 11) : undefined}   disabled={aujourdhui ? [{ before: aujourdhui }, { dayOfWeek: [0] }] : [{ dayOfWeek: [0] }]} required/>
                                    </PopoverContent>
                                </Popover>
                            </div> 

                            <div className="grid sm:grid-cols-2 md:col-span-2 gap-4">
                                {/* Horaire du midi */}
                                <div className="space-y-1.5 flex-1">
                                    <label htmlFor="horaireMidi" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Heure du service du midi</label>
                                    <Select disabled={!dateReservation} value={heureReservationMidi} onValueChange={(uneValeur) => {setHeureReservationMidi(uneValeur); setHeureReservationSoir("")}} required>
                                        <SelectTrigger id="horaireMidi" className="h-11 w-full py-5 bg-background text-base md:text-sm rounded-full border border-transparent shadow-none hover:bg-background hover:text-foreground focus:bg-background focus-visible:bg-background data-[state=open]:bg-background data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50">
                                            <SelectValue placeholder={"Créneau du midi"}/>
                                        </SelectTrigger>
                                        <SelectContent position="popper" sideOffset={2} className="rounded-xl bg-background p-2">                  
                                            {horairesDisponibles.midi.map((uneHoraire) => {
                                                const estPrise = heuresPrisesJour.includes(uneHoraire)
                                                return(
                                                    <SelectItem key={uneHoraire} value={uneHoraire} disabled={estPrise} className="pointer-cursor disabled:opacity-40 text-base md:text-sm">
                                                        {uneHoraire}
                                                    </SelectItem>
                                                )
                                            })}            
                                        </SelectContent>
                                    </Select>                                  
                                </div>     

                                {/* Horaire du soir */}
                                <div className="space-y-1.5 flex-1">
                                    <label htmlFor="horaireSoir" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Heure du service du soir</label>
                                    <Select disabled={!dateReservation} value={heureReservationSoir} onValueChange={(uneValeur) => {setHeureReservationSoir(uneValeur); setHeureReservationMidi("")}} required>
                                        <SelectTrigger id="horaireSoir" className="h-11 w-full  py-5 bg-background text-base md:text-sm rounded-full border border-transparent shadow-none hover:bg-background hover:text-foreground focus:bg-background focus-visible:bg-background data-[state=open]:bg-background data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50">
                                            <SelectValue placeholder={"Créneau du soir"}/>
                                        </SelectTrigger>
                                        <SelectContent position="popper" sideOffset={2} className="rounded-xl bg-background p-2">   
                                            {horairesDisponibles.soir.map((uneHoraire) => {
                                                const estPrise = heuresPrisesJour.includes(uneHoraire)
                                                return(
                                                    <SelectItem key={uneHoraire} value={uneHoraire} disabled={estPrise} className="pointer-cursor disabled:opacity-40 text-base md:text-sm">
                                                        {uneHoraire}
                                                    </SelectItem>
                                                )
                                            })}            
                                        </SelectContent>
                                    </Select>                                  
                                </div>
                            </div> 

                            <p className="md:col-span-3 text-xs text-muted-foreground -mt-1">
                                Vous pouvez sélectionner un seul créneau horaire (soit le midi, soit le soir).
                            </p>
                        </div>

                        {/* Type d'événement et nombre de personnes */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Type d'événement */}
                        <div className="space-y-1.5 flex-1">
                                <label htmlFor="typeEvenement" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Type d'événement</label>
                                <Select value={typeEvenementSelectionner} onValueChange={handleChangeTypeEvenement} required>
                                    <SelectTrigger id="typeEvenement" className="h-11 w-full py-5 bg-background text-base md:text-sm rounded-full border border-transparent shadow-none hover:bg-background hover:text-foreground focus:bg-background focus-visible:bg-background data-[state=open]:bg-background data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50">
                                        <SelectValue placeholder="Choisir un type d'événement"/>
                                    </SelectTrigger>
                                    <SelectContent position="popper" sideOffset={2} className="rounded-xl bg-background p-2">
                                        {typesReservation.map((unTypeEvenement) => (
                                            <SelectItem key={unTypeEvenement.label} value={unTypeEvenement.label} className="cursor-pointer text-base md:text-sm">
                                                {unTypeEvenement.label.charAt(0).toUpperCase() + unTypeEvenement.label.slice(1)}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                                
                            {/* Nombre de personne */}
                            <div className="space-y-1.5 flex-1">
                                <label htmlFor="nombrePersonne" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Nombre de personne</label>
                                <Select value={personnes} onValueChange={setPersonnes} disabled={typeEvenementSelectionner === "individuel"} required>
                                    <SelectTrigger id="nombrePersonne" className="h-11 w-full py-5 bg-background text-base md:text-sm rounded-full border border-transparent shadow-none hover:bg-background hover:text-foreground focus:bg-background focus-visible:bg-background data-[state=open]:bg-background data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50">
                                        <SelectValue placeholder="Nombre de personnes"/>
                                    </SelectTrigger>
                                    <SelectContent position="popper" sideOffset={2} className="rounded-xl bg-background p-2">
                                        {Array.from({ length: 12 }, (_, i) => i + 1).map((unNombre) => (
                                            <SelectItem key={unNombre} value={String(unNombre)} className="cursor-pointer text-base md:text-sm">
                                                {unNombre} {unNombre > 1 ? "personnes" : "personne"}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="space-y-2">
                            <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Allergies ou demande particulière.</label>
                            <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Allergie aux fruits à coque, chaise haute, table au calme..." required className="min-h-[60px] bg-background resize-none text-base md:text-sm"/>
                        </div>

                        {/* Bouton */}
                        <div className="flex justify-center pt-2">
                            <Button type="submit" aria-label="Bouton pour envoyer votre réservation" className="w-auto px-8 h-11 gap-2 text-base group/btn active:scale-95 transition-all duration-200 shadow-sm cursor-pointer">
                                <span>Envoyer la réservation</span>
                                <Send className="w-4 h-4 transition-transform duration-200 ease-out" /> 
                            </Button>
                        </div>
                    </form>
                )}
            </motion.div>
        </Section>
    )
}