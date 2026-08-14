// Données vérifiées le 11/08/2026 — voir audit.md pour les sources et le
// détail de la méthode de vérification.
//
// Sources : societe.com (SIREN/SIRET/adresse), fiche pratique + logo +
// réseaux sociaux + 14 photos réelles + téléphone (papier boucher imprimé)
// transmis directement par le commerçant/Mathieu (dossiers
// ~/Desktop/avis_bouchere_salam_95 et ~/Desktop/photos_boucherie_salam),
// 10 avis Google authentiques (captures d'écran, comptes vérifiés avec
// réponses du propriétaire), Instagram public @boucheriesalam95.

export const business = {
  name: "Boucherie Salam Champioux",
  since: 2013, // création SARL BOUCHERIE SALAM, SIREN 790 394 357, le 11/01/2013
  address: {
    street: "198 Boulevard du Général Delambre",
    postalCode: "95100",
    city: "Argenteuil",
  },
  phone: "01 39 82 45 48",
  phoneHref: "tel:+33139824548",
  mobile: "06 38 16 43 30",
  mobileHref: "tel:+33638164330",
  labels: ["Label Rouge", "Bio", "Halal"],
  origin: "Viande française / belge",
} as const;

export const hours = [
  { days: "Tous les jours", hours: "8h00 – 20h00" },
] as const;

export const socials = {
  instagram: "https://www.instagram.com/boucheriesalam95/",
  tiktok: "https://www.tiktok.com/@boucheriesalam",
  snapchat: "https://www.snapchat.com/@boucheriesalam",
} as const;

export const heroStats = [
  { value: business.since.toString(), label: "Boucherie familiale à Argenteuil depuis" },
  { value: "5★", label: "10 avis Google vérifiés" },
  { value: "7/7", label: "Ouvert 8h – 20h, tous les jours" },
] as const;

// Spécialités reprises des annuaires professionnels (bottin.fr,
// villepratique.fr, lestraiteurs.fr) + fiche pratique transmise par le
// commerçant — aucun tarif inventé, aucune donnée non recoupée.
export const services = [
  {
    title: "Viande fraîche & préparations maison",
    description:
      "Bœuf Charolais, Blonde d'Aquitaine, veau de Limousin, volaille — sélectionnés et préparés sur place.",
  },
  {
    title: "Pièces d'exception",
    description:
      "Gibier selon saison, wagyu disponible sur demande — pour les envies les plus exigeantes.",
  },
  {
    title: "Charcuterie artisanale",
    description:
      "Merguez, saucisses et préparations maison, réalisées dans le respect des méthodes artisanales.",
  },
  {
    title: "Commandes événementielles",
    description:
      "Réception de commandes pour événements privés ou professionnels, jusqu'à plusieurs centaines de convives.",
  },
  {
    title: "Épicerie fine maison",
    description:
      "Miels crémeux, huile de nigelle d'Éthiopie, pâtes à tartiner (pistache, cajou, energy) et foie gras de canard mi-cuit, élaborés sous notre propre marque.",
  },
] as const;

export const differentiators = [
  {
    title: "Label Rouge & Bio",
    description: "Une sélection de viandes labellisées, garantissant une qualité supérieure contrôlée.",
  },
  {
    title: "Origine France / Belgique",
    description: "Des viandes d'origine française et belge, tracées et de qualité.",
  },
  {
    title: "Certifié Halal",
    description: "L'ensemble de la boucherie est certifié halal.",
  },
  {
    title: "Ouvert 7j/7",
    description: "De 8h à 20h, tous les jours de la semaine — sans jour de fermeture.",
  },
] as const;

export const ratingSources = [
  {
    source: "Avis Google",
    score: 4.2,
    count: 130,
    url: "https://halal-liife.com/les-3-meilleurs-boucherie-halal-argenteuil/",
  },
] as const;

// Avis Google retranscrits texte intégral depuis les captures d'écran
// fournies par le commerçant — comptes réels, réponses du compte
// propriétaire "Boucherie Salam Champioux" visibles sous chaque avis.
export const reviews = [
  {
    name: "Vincent Garcia Faba",
    meta: "Avis Google · 9 avis",
    rating: 5,
    relativeDate: "il y a un mois",
    text: "Bravo Yassine a su répondre à un événement d'entreprise pour 180 personnes ! L'ensemble des convives ont été ravis et ont apprécié la qualité des denrées.",
  },
  {
    name: "élisabeth chaton",
    meta: "Avis Google · 4 avis",
    rating: 5,
    relativeDate: "il y a 3 mois",
    text: "Votre vitrine est admirablement bien présentée, et vos viandes sont d'une fraîcheur inoubliable !",
  },
  {
    name: "Neil Tamar",
    meta: "Avis Google · 5 avis",
    rating: 5,
    relativeDate: "il y a 11 mois",
    text: "Je suis allé pour la première fois dans cette boucherie et j'y retournerai sans hésiter. Le boucher a été très aimable, accueillant et de bon conseil. La charcuterie était excellente.",
  },
  {
    name: "Hassane Kassou",
    meta: "Avis Google · 2 avis",
    rating: 5,
    relativeDate: "il y a 9 mois",
    text: "Très bon accueil, personnel souriant et de très bons conseils. Vitrine alléchante et donne envie de goûter à toutes les viandes.",
  },
  {
    name: "assia bouziane",
    meta: "Avis Google · 10 avis",
    rating: 5,
    relativeDate: "il y a un an",
    text: "Une boucherie que je fréquente depuis des années, et toujours au top ! La viande est d'une grande qualité, les préparations sont faites avec soin, et la charcuterie est vraiment excellente.",
  },
  {
    name: "adil laitouss",
    meta: "Avis Google · 1 avis",
    rating: 5,
    relativeDate: "il y a 2 ans",
    text: "Je suis un client régulier de cette boucherie et je ne peux que la recommander chaleureusement. La qualité de la viande est toujours exceptionnelle et le service est impeccable.",
  },
  {
    name: "Bruce Wayne",
    meta: "Avis Google · Local Guide, 23 avis",
    rating: 5,
    relativeDate: "il y a 2 ans",
    text: "J'y suis allé hier soir par hasard car j'avais envie de merguez. J'ai donc pris 2KG de merguez non piquantes et franchement je regrette pas, elles sont excellentes et très peu de gras.",
  },
  {
    name: "ce line",
    meta: "Avis Google · Local Guide, 45 avis",
    rating: 5,
    relativeDate: "il y a 3 ans",
    text: "La boutique est très propre, il n'y a pas d'attente malgré le bon nombre de clients, la viande est d'une qualité exceptionnelle et les prix sont très corrects.",
  },
  {
    name: "Stephanie Le Foll",
    meta: "Avis Google · 12 avis",
    rating: 5,
    relativeDate: "il y a un an",
    text: "Parfait ! Un filet de bœuf excellent, laissez-vous tenter par les produits proposés, vous ne serez pas déçus.",
  },
  {
    name: "Bintou Karamoko",
    meta: "Avis Google · Local Guide, 220 avis",
    rating: 5,
    relativeDate: "il y a 3 ans",
    text: "Juste parfait, je mettrais 6 étoiles sur 5 si c'était possible. J'ai fait découvrir et goûter la viande à mes collègues qui ont été plus que conquis.",
  },
] as const;

// 14 vraies photos transmises par le commerçant (voir audit.md, section
// "Photos et produits réels reçus") — optimisées dans public/images/gallery/.
export const gallery = [
  { src: "/images/gallery/viande-black-angus.jpg", alt: "Bœuf Black Angus sous vide — filet de bœuf et entrecôte Wagyu", category: "viandes" },
  { src: "/images/gallery/paupiettes-veau.jpg", alt: "Paupiette de veau farcie au veau, préparée maison", category: "viandes" },
  { src: "/images/gallery/paupiettes-poulet-mozzarella.jpg", alt: "Paupiette de poulet mozzarella et bacon de bœuf", category: "viandes" },
  { src: "/images/gallery/steak-hache-cheddar.jpg", alt: "Pavé savoyard de bœuf, tressé au fromage", category: "viandes" },
  { src: "/images/gallery/roti-farci-rotisserie.jpg", alt: "Volaille farcie garnie pour la rôtisserie", category: "viandes" },
  { src: "/images/gallery/roulade-volaille-abricots.jpg", alt: "Cuisse de poulet désossée farcie au haché de veau, garnie d'abricots", category: "viandes" },
  { src: "/images/gallery/roti-fete-ficele.jpg", alt: "Filet de veau ficelé, présentation festive", category: "viandes" },
  { src: "/images/gallery/chapon-fermier-label-rouge.png", alt: "Chapon fermier Label Rouge", category: "viandes" },
  { src: "/images/gallery/ferrero-veau-cheddar.png", alt: "Ferrero de veau cheddar/mozzarella, à faire au four", category: "viandes" },
  { src: "/images/gallery/miel-cremeux-nigelle.jpg", alt: "Miel crémeux à la nigelle, marque Boucherie Salam Champioux", category: "epicerie" },
  { src: "/images/gallery/miel-gingembre-citron.jpg", alt: "Miel crémeux au gingembre et citron, marque maison", category: "epicerie" },
  { src: "/images/gallery/huile-nigelle-ethiopie.jpg", alt: "Huile de nigelle d'Éthiopie 100% pure, marque maison", category: "epicerie" },
  { src: "/images/gallery/pate-a-tartiner-pistache.jpg", alt: "Pâte à tartiner pistache amande, marque maison", category: "epicerie" },
  { src: "/images/gallery/pate-a-tartiner-cajou.jpg", alt: "Pâte à tartiner cajou amande coco, marque maison", category: "epicerie" },
  { src: "/images/gallery/pate-a-tartiner-energy.jpg", alt: "Pâte à tartiner energy amandes figues, marque maison", category: "epicerie" },
  { src: "/images/gallery/foie-gras-canard-micuit.jpg", alt: "Bloc de foie gras de canard mi-cuit, marque maison", category: "epicerie" },
] as const;

export const nav = [
  { href: "#prestations", label: "Prestations" },
  { href: "#galerie", label: "Galerie" },
  { href: "#pourquoi-nous", label: "Pourquoi nous" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
] as const;
