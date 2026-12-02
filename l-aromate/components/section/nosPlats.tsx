"use client";

//Importation
import { AnimatePresence, motion } from "framer-motion";

import { Section } from "@/components/custom/section";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react";
import Image from "next/image";

//Props
interface Plat {
    id: number
    titre: string
    aromate: string
    description: string
    prix: string
    alt: string
    image?: string
}

type Categories = "entrees" | "plats" | "desserts"

//Données
const menuData: Record<Categories, Plat[]> = {
    entrees: [
        {
            id: 1,
            titre: "Carpaccio de Saint-Jacques",
            aromate: "Citron caviar et Aneth",
            description: "Noix de Saint-Jacques fraîches tranchées finement, huile d'olive vierge et perles d'agrumes.",
            prix: "16,00 €",
            image: "/images/laCarte/entrees/carpaccioSaintJacques.jpg",
            alt: "Assiette de carpaccio de noix de Saint-Jacques fraîches garnie de perles de citron caviar, d'aneth frais et d'un filet d'huile d'olive."
        },
        {
            id: 2,
            titre: "Velouté de Panais Rôti",
            aromate: "Sauge officinale",
            description: "Crème onctueuse de légumes anciens infusée aux feuilles de sauge fraîche et éclats de noisettes.",
            prix: "13,00 €",
            image: "/images/laCarte/entrees/veloutePanaisRoti.jpg",
            alt: "Bol de velouté onctueux de panais rôti décoré de feuilles de sauge fraîche et d'éclats de noisettes torréfiées."
        },
        {
            id: 3,
            titre: "Œuf Parfait & Crémeux de Champignons",
            aromate: "Ail des ours",
            description: "Œuf cuit à basse température, émulsion légère à l'ail des ours et croûtons dorés au beurre noisette.",
            prix: "14,00 €",
            image: "/images/laCarte/entrees/oeufParfaitCremeuxChampignons.jpg",
            alt: "Œuf parfait servi sur un crémeux de champignons avec une émulsion verte à l'ail des ours et des croûtons dorés."
        },
        {
            id: 4,
            titre: "Tartare de Daurade Royale",
            aromate: "Verveine citronnelle",
            description: "Dés de daurade coupés au couteau, vinaigrette infusée à la verveine fraîche et jeunes pousses.",
            prix: "15,50 €",
            image: "/images/laCarte/entrees/tartareDauradeRoyale.jpg",
            alt: "Tartare de daurade royale dressé avec des jeunes pousses et parfumé à la verveine citronnelle fraîche."
        },
        {
            id: 5,
            titre: "Burrata Crémeuse & Tomates Anciennes",
            aromate: "Basilic pourpre et Origan sauvage",
            description: "Burrata artisanale des Pouilles, déclinaison de tomates de saison, huile verte d'herbes fraîches et fleur de sel.",
            prix: "14,50 €",
            image: "/images/laCarte/entrees/burrataCremeuseTomatesAnciennes.jpg",
            alt: "Burrata crémeuse accompagnée de tomates anciennes multicolores, de feuilles de basilic pourpre, d'origan sauvage et d'huile d'herbes."
        },
        {
            id: 6,
            titre: "Gravlax de Saumon Maison",
            aromate: "Fenouil sauvage et Baies roses",
            description: "Saumon mariné 48 heures aux herbes de garrigue, crème acidulée au citron et blinis tièdes.",
            prix: "16,50 €",
            image: "/images/laCarte/entrees/gravlaxSaumonMaison.jpg",
            alt: "Tranches de gravlax de saumon maison parsemées de fenouil sauvage et de baies roses, servies avec crème citronnée et blinis."
        },
        {
            id: 7,
            titre: "Pressé de Foie Gras de Canard",
            aromate: "Thym citron",
            description: "Foie gras mi-cuit parfumé au thym citron, chutney de figues fraîches et brioche toastée.",
            prix: "18,00 €",
            image: "/images/laCarte/entrees/presseFoieGrasCanard.jpg",
            alt: "Tranche de pressé de foie gras de canard au thym citron accompagnée de chutney de figues et de brioche dorée."
        },
        {
            id: 8,
            titre: "Carpaccio de Betteraves Rôties",
            aromate: "Menthe poivrée et Chèvre frais",
            description: "Fines tranches de betteraves multicolores, mousse légère de chèvre frais, feuilles de menthe et noix torréfiées.",
            prix: "12,50 €",
            image: "/images/laCarte/entrees/carpaccioBetteravesRoties.jpg",
            alt: "Carpaccio de betteraves multicolores garni de mousse de chèvre frais, de feuilles de menthe poivrée et d'éclats de noix."
        },
    ],
    plats: [
        {
            id: 1,
            titre: "Suprême de Poulet Rôti",
            aromate: "Piment de Cayenne",
            description: "Volaille fermière dorée au four, jus corsé légèrement relevé et mousseline de pommes de terre.",
            prix: "24,00 €",
            image: "/images/laCarte/plats/supremePouletRoti.jpg",
            alt: "Suprême de poulet fermier rôti doré au four, accompagné d'une mousseline de pommes de terre et d'un jus corsé relevé au piment de Cayenne."
        },
        {
            id: 2,
            titre: "Filet de Bar Sauvage",
            aromate: "Estragon du Mexique",
            description: "Cuisson nacrée à la plancha, émulsion légère à l'estragon et légumes croquants de saison.",
            prix: "27,00 €",
            image: "/images/laCarte/plats/filetBarSauvage.jpg",
            alt: "Filet de bar sauvage cuit à la plancha nappé d'une émulsion légère à l'estragon du Mexique avec légumes croquants de saison."
        },
        {
            id: 3,
            titre: "Risotto Crémeux aux Champignons",
            aromate: "Thym serpolet et Romarin",
            description: "Riz Carnaroli cuit lentement au bouillon boisé, champignons des bois poêlés et copeaux de parmesan.",
            prix: "22,00 €",
            image: "/images/laCarte/plats/risottoCremeuxChampignons.jpg",
            alt: "Assiette de risotto crémeux aux champignons des bois poêlés, garnie de copeaux de parmesan et de brins de thym serpolet et romarin."
        },
        {
            id: 4,
            titre: "Magret de Canard Rôti",
            aromate: "Sauge officinale",
            description: "Magret rosé à la peau croustillante, jus réduit infusé à la sauge et déclinaison de carottes anciennes glacées.",
            prix: "26,00 €",
            image: "/images/laCarte/plats/magretCanardRoti.jpg",
            alt: "Tranches de magret de canard rosé à la peau croustillante, accompagnées de carottes anciennes glacées et d'un jus infusé à la sauge."
        },
        {
            id: 5,
            titre: "Pavé de Cabillaud Nacré",
            aromate: "Verveine citronnelle",
            description: "Dos de cabillaud cuit à basse température, beurre blanc monté à la verveine et fenouil braisé.",
            prix: "25,00 €",
            image: "/images/laCarte/plats/paveCabillaudNacre.jpg",
            alt: "Pavé de cabillaud nacré accompagné de fenouil braisé et d'une sauce beurre blanc parfumée à la verveine citronnelle."
        },
        {
            id: 6,
            titre: "Carré d'Agneau en Croûte d'Herbes",
            aromate: "Sarriette des montagnes",
            description: "Agneau tendre en croûte verte parfumée, jus d'ail doux et tian de légumes méditerranéens.",
            prix: "29,00 €",
            image: "/images/laCarte/plats/carreAgneauCrouteHerbes.jpg",
            alt: "Carré d'agneau rosé en croûte verte d'herbes aromatiques et sarriette des montagnes, servi avec un tian de légumes méditerranéens."
        },
        {
            id: 7,
            titre: "Noix de Saint-Jacques Snackées",
            aromate: "Cerfeuil et Ciboulette",
            description: "Saint-Jacques juste saisies, velouté léger de topinambours et huile verte d'herbes fraîches.",
            prix: "28,00 €",
            image: "/images/laCarte/plats/noixSaintJacquesSnackees.jpg",
            alt: "Noix de Saint-Jacques dorées servies sur un velouté de topinambours avec un filet d'huile verte au cerfeuil et à la ciboulette."
        },
        {
            id: 8,
            titre: "Quasi de Veau Fondant",
            aromate: "Origan sauvage",
            description: "Pièce de veau rôtie au beurre noisette, jus parfumé à l'origan et écrasé de pommes de terre à l'huile d'olive.",
            prix: "27,50 €",
            image: "/images/laCarte/plats/quasiVeauFondant.jpg",
            alt: "Quasi de veau rôti au beurre noisette accompagné d'un écrasé de pommes de terre à l'huile d'olive et d'un jus à l'origan sauvage."
        },
        {
            id: 9,
            titre: "Gnocchis Maison Poêlés",
            aromate: "Basilic pourpre",
            description: "Gnocchis de pommes de terre dorés, crème légère de parmesan affiné, tomates confites et feuilles de basilic pourpre.",
            prix: "21,00 €",
            image: "/images/laCarte/plats/gnocchisMaisonPoeles.jpg",
            alt: "Assiette de gnocchis maison poêlés dorés avec crème de parmesan, tomates confites et feuilles fraîches de basilic pourpre."
        },
        {
            id: 10,
            titre: "Filet de Daurade Royale",
            aromate: "Fenouil sauvage",
            description: "Daurade grillée côté peau, vierge d'agrumes au fenouil sauvage et jeunes pousses d'épinards.",
            prix: "25,50 €",
            image: "/images/laCarte/plats/filetDauradeRoyale.jpg",
            alt: "Filet de daurade royale grillé côté peau, garni d'une sauce vierge aux agrumes, de fenouil sauvage et de jeunes pousses d'épinards."
        },
    ],
    desserts: [
        {
            id: 1,
            titre: "Poire Pochée aux Épices Douces",
            aromate: "Badiane et Basilic pourpre",
            description: "Poire fondante infusée à l'anis étoilé, sirop léger et feuilles de basilic pourpre ciselées.",
            prix: "11,00 €",
            image: "/images/laCarte/desserts/poirePocheeEpicesDouce.jpg",
            alt: "Poire pochée entière nappée d'un sirop aux épices douces avec une étoile de badiane et des feuilles de basilic pourpre ciselées."
        },
        {
            id: 2,
            titre: "Crémeux Chocolat Noir 70%",
            aromate: "Poivre de Timut",
            description: "Ganache intense relevée d'une pointe d'agrumes poivrés et biscuit sablé maison.",
            prix: "12,00 €",
            image: "/images/laCarte/desserts/cremeuxChocolatNoir.jpg",
            alt: "Assiette de crémeux au chocolat noir 70% relevé au poivre de Timut, accompagné d'un biscuit sablé doré maison."
        },
        {
            id: 3,
            titre: "Panna Cotta Vanille & Fruits Rouges",
            aromate: "Verveine citronnelle",
            description: "Crème onctueuse infusée aux feuilles de verveine fraîche, coulis acidulé de framboises et éclats de pistache.",
            prix: "10,50 €",
            image: "/images/laCarte/desserts/pannaCottaVanilleFruitsRouges.jpg",
            alt: "Panna cotta vanille infusée à la verveine citronnelle, nappée de coulis de framboises fraîches et parsemée d'éclats de pistache."
        },
        {
            id: 4,
            titre: "Tartelette Fine aux Pommes Caramélisées",
            aromate: "Romarin sauvage",
            description: "Pâte feuilletée croustillante, pommes fondantes rôties au beurre infusé au romarin et glace vanille.",
            prix: "11,50 €",
            image: "/images/laCarte/desserts/tarteletteFinePommesCaramelisees.jpg",
            alt: "Tartelette fine feuilletée garnie de fines tranches de pommes caramélisées au romarin sauvage et accompagnée d'une boule de glace vanille."
        },
        {
            id: 5,
            titre: "Pavlova Légère aux Agrumes",
            aromate: "Basilic citron",
            description: "Meringue craquante, chantilly mascarpone aérienne, suprêmes d'orange et feuilles de basilic citron.",
            prix: "12,00 €",
            image: "/images/laCarte/desserts/pavlovaLegereAgrumes.jpg",
            alt: "Pavlova craquante garnie de chantilly mascarpone, de suprêmes d'orange frais et de feuilles de basilic citron."
        },
        {
            id: 6,
            titre: "Abricots Rôtis au Miel de Garrigue",
            aromate: "Lavande maritime et Thym citron",
            description: "Demi-abricots caramélisés au four, sirop délicat aux fleurs de lavande et amandes effilées grillées.",
            prix: "11,00 €",
            image: "/images/laCarte/desserts/abricotsRotisMielGarrigue.jpg",
            alt: "Demi-abricots rôtis caramélisés au miel de garrigue, parsemés d'amandes effilées grillées, de fleurs de lavande et de thym citron."
        },
        {
            id: 7,
            titre: "Soufflé Glacé au Citron Jaune",
            aromate: "Mélisse officinale",
            description: "Mousse glacée vive et rafraîchissante, infusion de mélisse fraîche et tuile dentelle croustillante.",
            prix: "11,50 €",
            image: "/images/laCarte/desserts/souffleGlaceCitronJaune.jpg",
            alt: "Soufflé glacé au citron jaune décoré de feuilles de mélisse fraîche et accompagné d'une tuile dentelle croustillante."
        },
        {
            id: 8,
            titre: "Fraises Gariguettes & Sablé Breton",
            aromate: "Menthe fraîche et Agastache",
            description: "Fraises de saison marinées aux feuilles d'agastache anisée, crème légère à la vanille et sablé pur beurre.",
            prix: "12,50 €",
            image: "/images/laCarte/desserts/fraisesGariguettesSableBreton.jpg",
            alt: "Sablé breton doré garni de crème légère à la vanille, de fraises gariguettes fraîches et de feuilles de menthe et d'agastache."
        },
    ],
}


//Composant
export function NosPlats() {

  //Variable
  const [categorieActive, setCategorieActive] = useState<Categories>("plats")
  const platsAffiches = menuData[categorieActive]

  return (
    <Section sectionClassName="pb-16 md:pb-24 pt-0 md:pt-0" containerClassName="flex flex-col items-center">

      {/* Liste déroulante */}
      <motion.div initial={{ opacity: 0, y: -15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }} className="w-full max-w-xs py-12 px-8 md:px-0">
        <Select value={categorieActive} onValueChange={(valeur) => setCategorieActive(valeur as Categories)}>
          <SelectTrigger className="h-11 w-full py-6 px-6 bg-card text-base md:text-sm rounded-full border border-transparent shadow-none + hover:text-foreground data-[state=open]:bg-background data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50">
            <SelectValue placeholder="Choisir une catégories"/>
          </SelectTrigger>
          <SelectContent position="popper" side="bottom" sideOffset={-88} avoidCollisions={false} className="rounded-xl bg-card p-2">
            <SelectItem value="entrees" className="cursor-pointer font-medium text-base md:text-sm">Les Entrées</SelectItem>
            <SelectItem value="plats" className="cursor-pointer font-medium text-base md:text-sm">Les Plats</SelectItem>
            <SelectItem value="desserts" className="cursor-pointer font-medium text-base md:text-sm">Les Desserts</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {/* Carte */}
      <AnimatePresence mode="wait">
        <motion.div key={categorieActive} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.25, ease: "easeInOut" }} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
            {platsAffiches.map((unPlat, index) => (
            <motion.article key={unPlat.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4), ease: "easeOut" }} className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4 hover:border-primary/40 transition-colors">

                {/* Titre */}
                <div className="space-y-1">
                <h2 className="text-xl font-bold text-foreground">
                    {unPlat.titre}
                </h2>
                <span className="inline-block text-xs font-bold text-primary uppercase tracking-wider">
                    {unPlat.aromate}
                </span>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                {unPlat.description}
                </p>

                {/* Prix */}
                <div className="pt-2 border-t border-primary/60">
                <span className="text-lg font-extrabold text-foreground">
                    {unPlat.prix}
                </span>
                </div>

                {/* Image */}
                {unPlat.image && (
                    <div className="pt-2">
                        <motion.div whileTap={{ scale: 1.05 }} className="relative w-full h-70 sm:h-110 rounded-xl overflow-hidden border border-border">
                            <Image src={unPlat.image} alt={unPlat.alt} fill className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
                        </motion.div> 
                    </div> 
                )}
            </motion.article>
            ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
