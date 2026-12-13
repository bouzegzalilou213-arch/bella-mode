// ============================================================
//  RÉGLAGES DE LA BOUTIQUE — Bella Mode (version HTML)
// ------------------------------------------------------------
//  C'EST LE SEUL FICHIER À MODIFIER POUR :
//    • votre numéro WhatsApp
//    • le nom, l'e-mail, Instagram
//    • les frais de livraison
//    • les produits (nom, prix, photo, tailles, couleurs)
//
//  Modifiez seulement ce qui est entre guillemets ou entre
//  crochets. Ne supprimez pas les virgules.
// ============================================================

const SHOP = {
  // Nom affiché partout sur le site
  name: "Bella Mode",

  // Petite phrase sous le nom dans le menu
  tagline: "Mode algérienne",

  // ⚠️ IMPORTANT : votre numéro WhatsApp pour recevoir les commandes.
  // Format international, SANS le signe + et SANS espaces.
  // Exemple : 0555 12 34 56  ->  "213555123456"
  // Votre numéro : 0551 54 03 73  ->  213551540373
  phone: "213551540373",

  // E-mail affiché dans le pied de page
  email: "contact@bellamode.dz",

  // Nom d'utilisateur Instagram, sans le @
  instagram: "bellamode.dz",

  // Devise affichée après les prix
  currency: "DA",

  // Frais de livraison (en DA)
  deliveryFee: 500,

  // Livraison offerte à partir de ce montant (en DA)
  freeDeliveryFrom: 8000,
}

// ------------------------------------------------------------
//  LISTE DES PRODUITS
// ------------------------------------------------------------
//  Pour AJOUTER un produit : copiez un bloc { ... } ENTIER,
//  collez-le juste avant le ] final, puis changez les valeurs.
//
//  • id       : un mot unique, sans espace (ex. "robe-sara")
//  • category : "Femme", "Homme", "Chaussures" ou "Accessoires"
//  • price    : prix en DA, sans espace (ex. 6900)
//  • image    : FACULTATIF. Laissez "" pour l'instant, ou mettez
//               le nom du fichier dans le dossier images/
//               (ex. "images/robe.jpg") quand vous avez la photo.
//  • sizes    : les tailles (ex. ["S","M","L"]) ou ["Unique"]
//  • colors   : les couleurs (facultatif)
//  • badge    : "Nouveau", "Best-seller"... (facultatif)
//
//  Pour changer une PHOTO plus tard : mettez votre image dans le
//  dossier images/ puis écrivez son nom dans "image" (voir README).
// ------------------------------------------------------------

const PRODUCTS = [
  {
    id: "robe-amira",
    name: "Robe Amira",
    category: "Femme",
    price: 6900,
    oldPrice: 8900,
    image: "", // votre photo : images/robe.jpg
    badge: "Best-seller",
    description:
      "Une robe fluide à la coupe ajustée, pensée pour les grandes occasions comme pour les jours où l'on veut se sentir élégante. Tissu léger, doublure douce, finitions soignées.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Noir", "Bordeaux"],
  },
  {
    id: "abaya-nour",
    name: "Abaya Nour",
    category: "Femme",
    price: 8500,
    image: "", // votre photo : images/abaya.jpg
    badge: "Nouveau",
    description:
      "Une abaya moderne et ample, au tombé impeccable. Coupe confortable qui accompagne chaque mouvement, idéale pour le quotidien comme pour les cérémonies.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Noir", "Beige"],
  },
  {
    id: "foulard-lina",
    name: "Foulard Lina",
    category: "Accessoires",
    price: 2900,
    image: "", // votre photo : images/hijab.jpg
    description:
      "Un foulard en tissu premium, doux sur la peau et facile à nouer. Les bords sont finement cousus pour un rendu net et durable.",
    sizes: ["Unique"],
    colors: ["Sable", "Noir", "Bordeaux"],
  },
  {
    id: "jupe-sofia",
    name: "Jupe Sofia",
    category: "Femme",
    price: 4200,
    image: "", // votre photo : images/jupe.jpg
    description:
      "Une jupe midi à la ligne épurée qui se porte avec tout. Taille élastiquée discrète, tombé souple et confortable toute la journée.",
    sizes: ["S", "M", "L"],
    colors: ["Beige", "Noir"],
  },
  {
    id: "veste-nova",
    name: "Veste Nova",
    category: "Femme",
    price: 6800,
    image: "", // votre photo : images/veste2.jpg
    badge: "Nouveau",
    description:
      "Une veste en jean oversize au style affirmé. Parfaite mi-saison, elle s'associe aussi bien à une robe qu'à un pantalon large.",
    sizes: ["S", "M", "L"],
    colors: ["Bleu", "Noir"],
  },
  {
    id: "chemise-karim",
    name: "Chemise Karim",
    category: "Homme",
    price: 4500,
    image: "", // votre photo : images/chemise.jpg
    description:
      "Une chemise en coton à la coupe droite et nette. Col structuré, boutons sobres : une pièce polyvalente du bureau au week-end.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Blanc", "Bleu ciel"],
  },
  {
    id: "veste-yanis",
    name: "Veste en jean Yanis",
    category: "Homme",
    price: 7200,
    image: "", // votre photo : images/veste.jpg
    badge: "Best-seller",
    description:
      "La veste en jean intemporelle, en denim épais et résistant. Coupe confortable, poches pratiques, elle se patine joliment avec le temps.",
    sizes: ["M", "L", "XL"],
    colors: ["Bleu"],
  },
  {
    id: "jean-rayan",
    name: "Jean slim Rayan",
    category: "Homme",
    price: 5200,
    image: "", // votre photo : images/jean.jpg
    description:
      "Un jean slim au denim stretch qui suit la silhouette sans serrer. Coupe moderne, ceinture confortable, couleur profonde et durable.",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Bleu foncé"],
  },
  {
    id: "sac-yasmine",
    name: "Sac Yasmine",
    category: "Accessoires",
    price: 4800,
    image: "", // votre photo : images/sac.jpg
    badge: "Best-seller",
    description:
      "Un sac à main structuré au format juste. Anse solide, intérieur spacieux et fermeture sûre : le compagnon élégant du quotidien.",
    sizes: ["Unique"],
    colors: ["Camel", "Noir"],
  },
  {
    id: "pochette-nour",
    name: "Pochette Nour",
    category: "Accessoires",
    price: 2400,
    image: "", // votre photo : images/sac2.jpg
    description:
      "Une pochette compacte et raffinée pour les essentiels. Bandoulière amovible, elle se porte à l'épaule ou à la main.",
    sizes: ["Unique"],
    colors: ["Noir"],
  },
  {
    id: "baskets-urban",
    name: "Baskets Urban",
    category: "Chaussures",
    price: 6500,
    image: "", // votre photo : images/baskets.jpg
    description:
      "Des baskets blanches au design minimaliste, faciles à porter avec tout. Semelle confortable pour marcher toute la journée.",
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: ["Blanc"],
  },
]

// Catégories utilisées par les filtres du site.
const CATEGORIES = ["Tout", "Femme", "Homme", "Chaussures", "Accessoires"]

// ------------------------------------------------------------
//  LES 58 WILAYAS (formulaire de commande)
// ------------------------------------------------------------
const WILAYAS = [
  "01 - Adrar",
  "02 - Chlef",
  "03 - Laghouat",
  "04 - Oum El Bouaghi",
  "05 - Batna",
  "06 - Béjaïa",
  "07 - Biskra",
  "08 - Béchar",
  "09 - Blida",
  "10 - Bouira",
  "11 - Tamanrasset",
  "12 - Tébessa",
  "13 - Tlemcen",
  "14 - Tiaret",
  "15 - Tizi Ouzou",
  "16 - Alger",
  "17 - Djelfa",
  "18 - Jijel",
  "19 - Sétif",
  "20 - Saïda",
  "21 - Skikda",
  "22 - Sidi Bel Abbès",
  "23 - Annaba",
  "24 - Guelma",
  "25 - Constantine",
  "26 - Médéa",
  "27 - Mostaganem",
  "28 - M'Sila",
  "29 - Mascara",
  "30 - Ouargla",
  "31 - Oran",
  "32 - El Bayadh",
  "33 - Illizi",
  "34 - Bordj Bou Arreridj",
  "35 - Boumerdès",
  "36 - El Tarf",
  "37 - Tindouf",
  "38 - Tissemsilt",
  "39 - El Oued",
  "40 - Khenchela",
  "41 - Souk Ahras",
  "42 - Tipaza",
  "43 - Mila",
  "44 - Aïn Defla",
  "45 - Naâma",
  "46 - Aïn Témouchent",
  "47 - Ghardaïa",
  "48 - Relizane",
  "49 - Timimoun",
  "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal",
  "52 - Béni Abbès",
  "53 - In Salah",
  "54 - In Guezzam",
  "55 - Touggourt",
  "56 - Djanet",
  "57 - El M'Ghair",
  "58 - El Meniaa",
]

// Formate un prix : 6900 -> "6 900 DA"
function formatPrice(value) {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value) + " " + SHOP.currency
}
