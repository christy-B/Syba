export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  intro: string;
  description: string;
  approach: string[];
};

export const services: Service[] = [
  {
    slug: "identite-visuelle",
    title: "Identité visuelle",
    shortTitle: "Identité",
    intro: "Un joli logo, c’est bien. Une identité visuelle stratégique qui marque les esprits, inspire confiance au premier regard et justifie la valeur de vos tarifs, c’est indispensable.",
    description: "Vos clients et partenaires vous jugent sur votre apparence en moins de trois secondes : votre univers graphique doit être à la hauteur de votre réelle expertise. Nous ne dessinons pas simplement de jolies formes géométriques ; nous façonnons l’ADN visuel unique de votre marque pour en faire un puissant levier de crédibilité. Nous créons des chartes graphiques sur-mesure qui allient finesse esthétique et positionnement business pour vous rendre immédiatement mémorable.",
    approach: [
      "Recherche créative & Moodboard : Nous plongeons dans l’histoire de votre entreprise pour définir l’orientation artistique qui saura parler au cœur (et à la tête) de votre client idéal.",
      "Création de Logo (Logotype) : Conception d’un logo moderne, épuré, intemporel et entièrement déclinable. Nous créons également ses variantes pour qu’il s’adapte parfaitement à tous les supports (formats carrés pour les réseaux sociaux, horizontaux pour votre site web, etc.).",
      "Palette de couleurs stratégique : Choix d’un univers colorimétrique fort. Chaque couleur est sélectionnée pour sa signification psychologique et sa capacité à vous différencier de vos concurrents.",
      "Sélection typographique : Définition de polices de caractères de caractère pour vos titres et vos textes, afin d’assurer une lisibilité parfaite et d’apporter une vraie personnalité à vos écrits.",
      "La Charte Graphique (Votre bible visuelle) : Nous vous livrons un guide complet d’utilisation de votre marque. Vous y trouverez les règles d’utilisation de vos logos, de vos polices et de vos couleurs pour que votre communication reste harmonieuse et cohérente, que vous travailliez seul ou avec des collaborateurs.",
    ],
  },
  {
    slug: "site-internet",
    title: "Site internet",
    shortTitle: "Web",
    intro: "Avoir une plateforme qui captive vos visiteurs, crédibilise votre expertise et les transforme en clients, c’est tout un art.",
    description: "Votre site web ne doit pas simplement être une jolie carte de visite numérique qui prend la poussière sur Google. Il doit être le cœur battant de votre stratégie d’acquisition, un outil esthétique et performant qui travaille pour vous, 24h/24. Nous concevons des sites sur-mesure qui allient une direction artistique soignée à une structure technique redoutable, pensée pour le business.",
    approach: [
      "Design stratégique & sur-mesure : Pas de modèles préconçus et sans âme. Nous créons une interface unique qui reflète l’essence de votre marque et offre une expérience utilisateur fluide et mémorable.",
      "Optimisation mobile (Responsive) : Plus de la moitié de vos clients vous chercheront depuis leur téléphone. Votre site sera aussi rapide, ergonomique et séduisant sur smartphone que sur grand écran.",
      "Conçu pour la conversion (Copywriting) : Nous structurons vos pages et rédigeons vos textes avec un objectif clair : guider naturellement le visiteur vers l’action (demande de devis, prise de contact, achat).",
      "Autonomie totale : Une fois le site livré, vous reprenez les clés. Nous vous livrons une interface d’administration simple (WordPress ou Webflow) et une formation pour que vous puissiez modifier vos textes et photos en un clin d’œil, sans dépendre de personne.",
    ],
  },
  {
    slug: "referencement-naturel",
    title: "Référencement naturel",
    shortTitle: "SEO",
    intro: "Le référencement naturel (SEO), c’est l’art de positionner votre entreprise sous les yeux de vos futurs clients au moment exact où ils cherchent activement vos services sur Google.",
    description: "Pas de formules magiques ni de promesses en l’air, juste une stratégie d’une précision chirurgicale pour dompter les algorithmes, dépasser vos concurrents et capter un trafic qualifié de manière durable. Nous transformons votre site en un aimant à prospects grâce à une approche structurée, intelligente et transparente.",
    approach: [
      "Audit & Recherche de mots-clés : Nous analysons le comportement de votre cible pour identifier les expressions et les questions exactes qu’elle tape sur Google. Nous ciblons les requêtes les plus rentables pour votre activité.",
      "Optimisation technique « On-Page » : Google aime la clarté et la rapidité. Nous optimisons la structure de votre site, la vitesse de chargement, les balises de titre et l’ergonomie pour que les moteurs de recherche le parcourent et l’indexent sans effort.",
      "Stratégie de contenu & Rédaction SEO : Nous rédigeons des articles et des pages de services qui plaisent autant à Google qu’à vos visiteurs. Un contenu riche, captivant et optimisé qui prouve votre expertise et installe la confiance.",
      "Autorité & Popularité (Netlinking) : Pour que Google vous considère comme une référence dans votre domaine, nous travaillons sur la popularité de votre site en obtenant des liens de qualité (backlinks) provenant de sites partenaires sérieux.",
    ],
  },
  {
    slug: "reseaux-sociaux",
    title: "Gestion des réseaux sociaux",
    shortTitle: "Social",
    intro: "Pour exister aujourd’hui sur Instagram, LinkedIn ou TikTok, votre marque doit raconter une histoire, captiver l’attention en une fraction de seconde et apporter une valeur indiscutable.",
    description: "Vos réseaux sociaux sont la vitrine vivante de votre entreprise : ils doivent refléter votre professionnalisme tout en créant un lien de proximité unique avec votre audience. Nous prenons les rênes de vos plateformes pour transformer votre présence en ligne en un véritable outil d’influence, d’engagement et d’acquisition de clients.",
    approach: [
      "Stratégie & Ligne Éditoriale : Pas d’improvisation. Nous définissons vos piliers de contenu, votre ton et votre identité graphique sur-mesure pour que votre marque soit immédiatement reconnaissable au milieu du flux d’actualités.",
      "Direction Artistique & Création de Contenu : Nous concevons des visuels haut de gamme, des carrousels stratégiques et des formats vidéo courts (Réels, TikTok, Shorts) qui allient esthétisme soigné et codes des algorithmes.",
      "Copywriting (L’art des mots) : Nous rédigeons des légendes percutantes qui captent l’attention, racontent vos coulisses, valorisent votre expertise et incitent votre audience à interagir avec vous.",
      "Planification & Community Management : Nous gérons la programmation de vos posts aux heures d’audience optimales et prenons soin de votre communauté en répondant aux commentaires et aux messages privés pour humaniser votre relation client.",
    ],
  },
  {
    slug: "supports-communication",
    title: "Supports de communication",
    shortTitle: "Édition",
    intro: "Le digital est partout, mais l’impact d’un bel objet physique ou d’un document parfaitement mis en page reste irremplaçable.",
    description: "Qu’il s’agisse d’une plaquette commerciale laissée après un rendez-vous, d’une carte de visite qui s’échange ou d’un catalogue produit, vos supports de communication sont le prolongement direct de votre professionnalisme. Ils doivent rassurer vos clients et donner à votre entreprise la solidité visuelle qu’elle mérite. Nous concevons des supports de vente, papiers et numériques, haut de gamme qui sortent du lot, marquent les mémoires et facilitent la prise de décision de vos prospects.",
    approach: [
      "Design éditorial & Graphisme soigné : Nous concevons vos plaquettes commerciales, brochures d’entreprise, dépliants ou rapports d’activité avec une mise en page aérée, des typographies fortes et un sens aigu du détail esthétique.",
      "Papeterie & Identité d’affaires : Création de cartes de visite mémorables (choix des textures, vernis, gaufrage), têtes de lettre, enveloppes et signatures d’e-mails pour harmoniser tous vos échanges du quotidien.",
      "Présentations & Pitch decks interactifs : Conception de présentations professionnelles (PowerPoint, Keynote) pour vos rendez-vous stratégiques ou vos soutenances de projets, ainsi que des plaquettes digitales en PDF interactif prêtes à être envoyées par e-mail.",
      "Signalétique & Événementiel : Création visuelle de kakemonos, roll-ups, stands d’exposition ou affiches pour vous rendre incontournable lors de vos salons professionnels ou événements locaux.",
      "Suivi de production & Conseil papier : Nous vous accompagnons jusqu’à la livraison finale. Nous préparons les fichiers techniques pour l’imprimeur (profils de couleur CMJN, fonds perdus) et vous conseillons sur le choix des papiers (papiers texturés, mats, recyclés) pour donner une dimension sensorielle à vos projets.",
    ],
  },
  {
    slug: "strategie-digitale",
    title: "Stratégie digitale",
    shortTitle: "Stratégie",
    intro: "Se lancer sur le web sans plan d’action, c’est comme piloter un navire sans boussole : vous risquez d’épuiser votre énergie et votre budget sur les mauvais canaux. La stratégie digitale est l’étape zéro de votre réussite.",
    description: "Nous n’appliquons pas de recettes toutes faites. Nous analysons votre marché, décryptons vos cibles et définissons un itinéraire précis pour que chaque action numérique serve directement vos objectifs de croissance. Nous posons des fondations stratégiques solides et élégantes pour donner une direction claire et rentable à votre communication.",
    approach: [
      "Analyse de l’existant & Benchmark : Nous passons au crible votre écosystème actuel et étudions vos concurrents directs pour identifier les opportunités manquées et les leviers de différenciation.",
      "Définition des Personas (Vos clients idéaux) : Nous dressons le portrait-robot de vos clients cibles (leurs habitudes, leurs besoins, leurs canaux de prédilection) pour leur adresser le bon message, au bon endroit.",
      "Sélection des canaux stratégiques (Le Mix Média) : Site internet, réseaux sociaux, newsletter, référencement… Nous déterminons précisément où vous devez investir votre temps et votre budget pour obtenir le meilleur retour sur investissement.",
      "Ligne éditoriale & Plan d’action : Nous concevons votre charte éditoriale (ton, messages clés, thématiques fortes) et planifions un calendrier éditorial réaliste et pragmatique, adapté aux ressources de votre entreprise.",
      "Définition et suivi des KPIs (Indicateurs de performance) : Nous mettons en place des outils de mesure clairs pour suivre l’évolution de vos résultats (trafic, taux de conversion, engagement) et ajuster les voiles en continu.",
    ],
  },
  {
    slug: "diagnostic-360",
    title: "Diagnostic 360°",
    shortTitle: "Diagnostic",
    intro: "Vous communiquez, vous publiez, vous investissez… mais avez-vous l’impression de parler dans le vide ? Parfois, il suffit d’un message mal ajusté pour rater sa cible ou d’un détail technique pour freiner vos ventes.",
    description: "Le Diagnostic 360° n’est pas un contrôle technique austère destiné à distribuer de bons ou de mauvais points. C’est une immersion complète dans votre écosystème de marque pour analyser l’existant, identifier les points de friction et révéler votre véritable potentiel. Nous passons au crible l’intégralité de vos supports afin de transformer votre communication en un moteur de croissance fluide et cohérent.",
    approach: [
      "Audit de l’image & Cohérence visuelle : Nous analysons votre identité graphique (logo, couleurs, typographies) sur l’ensemble de vos supports pour vérifier qu’elle véhicule la bonne image et inspire instantanément confiance.",
      "Analyse de l’impact du message (Copywriting) : Nous passons vos textes et vos slogans au détecteur d’attention. Vos mots captent-ils votre client idéal en moins de 3 secondes ? Votre proposition de valeur est-elle limpide ?",
      "Évaluation de l’expérience utilisateur (UX) & Technique : Nous testons votre site internet sous toutes les coutures (rapidité, navigation sur mobile, clarté des boutons d’action) pour nous assurer qu’il ne laisse échapper aucun prospect.",
      "Performance des réseaux sociaux : Nous étudions votre présence sur vos plateformes actives. Vos contenus créent-ils de l’engagement ? Votre rythme de publication sert-il vos objectifs ou vous épuise-t-il pour rien ?",
    ],
  },
];

export const portfolioImages = [
  "0f1d2e06-0938-4b0f-a5c0-a9fca0036356.JPG",
  "3058dfb0-0b51-4c45-a30c-8f1154f145e4.JPG",
  "4369bad1-e747-4414-b4e6-1045e8905a2f.JPG",
  "72d03303-6450-48f9-bb3a-97a1a7e0d2cf.JPG",
  "758dca4e-f53c-4c26-8517-7747701866f1.JPG",
  "7ade40fd-c498-4d7f-9e46-b81c8aad609a.JPG",
  "891de8f6-8311-4942-a927-85a2b3e2d42e.JPG",
  "9a5c67a7-c55e-464c-91ac-98f84b0b5dca.JPG",
  "IMG_2748.jpg",
  "IMG_2749.jpg",
  "IMG_2750.jpg",
  "IMG_2751.jpg",
  "IMG_2752.jpg",
  "IMG_2753.jpg",
  "IMG_2754.jpg",
  "IMG_2755.jpg",
  "IMG_2756.jpg",
  "IMG_2757.jpg",
  "IMG_2758.jpg",
];

export const featuredProjects = [
  {
    image: "IMG_2756.jpg",
  },
  {
    image: "3058dfb0-0b51-4c45-a30c-8f1154f145e4.JPG",
  },
  {
    image: "9a5c67a7-c55e-464c-91ac-98f84b0b5dca.JPG",
  },
  {
    image: "IMG_2751.jpg",
  },
  {
    image: "891de8f6-8311-4942-a927-85a2b3e2d42e.JPG",
  },
  {
    image: "4369bad1-e747-4414-b4e6-1045e8905a2f.JPG",
  },
];

export const testimonials = [
  {
    quote:
      "L’équipe de Syba Agency a su comprendre l’essence de notre entreprise dès le premier brief. Le nouveau site web et la stratégie sur les réseaux sociaux ont doublé nos demandes de devis en trois mois.",
    author: "Steeve",
    role: "Directeur de SLAEB",
  },
  {
    quote:
      "Nous avons confié la création de notre site internet à Syba Agency et le résultat dépasse nos attentes. L’équipe est extrêmement réactive, à l’écoute et pédagogue. Notre visibilité locale s’est nettement améliorée et nos clients adorent le design moderne du site !",
    author: "Choukourath",
    role: "Fondatrice de Jolie-soir market",
  },
  {
    quote:
      "Syba Agency a totalement réinventé notre identité de marque. Ils ont su capturer nos valeurs pour créer un univers visuel fort, unique et cohérent sur tous nos supports. Un vrai travail de partenaires, créatifs et passionnés. Nous les recommandons les yeux fermés !",
    author: "Adé Y.",
    role: "Co-fondateur de Owamba Paris",
  },
];
