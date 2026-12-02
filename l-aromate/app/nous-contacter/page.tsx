//Importation
import type { Metadata } from "next";

import { Contact } from "@/components/section/contact"

//Metadata
export const metadata: Metadata = {
  title: "Contact, Horaires & Accès",
  description: "Contactez le restaurant L'Aromate à Perpignan. Retrouvez notre adresse, nos horaires d'ouverture, notre numéro de téléphone et notre formulaire de contact.",
};

//Composant
export default function NousContacterPage() {
    return(
        <div className="w-full min-h-[calc-(100vh-64px)] bg-background">      
            <Contact/>
        </div>
    )
}