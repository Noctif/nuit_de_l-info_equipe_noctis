const CARTES_MUSEE = [
    {
        id: 1,
        annee: "2006",
        titre: "La Nintendo Wii fait sortir les joueurs de leur canapé",
        icone: "🎮",
        description: "En remplaçant la manette classique par une télécommande détectant les mouvements, Nintendo transforme le jeu vidéo en activité physique familiale. Une prouesse ergonomique saluée dans le monde entier, ainsi que par les fabricants d'écrans plats qui ont vu leurs ventes exploser après chaque partie de bowling un peu trop enthousiaste.",
        fun_fact: "Face à l'épidémie de téléviseurs brisés, Nintendo a dû fabriquer et expédier gratuitement des millions de dragonnes renforcées — un rappel que l'être humain n'est pas prêt pour le sport en intérieur."
    },
    {
        id: 2,
        annee: "2006",
        titre: "Lancement de Twitter (futur X)",
        icone: "🐦",
        description: "L'idée de départ est simple : résumer sa pensée en 140 caractères maximum, soit la longueur d'un SMS. Vingt ans plus tard, les historiens s'accordent à dire que cette limite a merveilleusement condensé l'information mondiale, tout en réduisant le débat philosophique moyen à deux insultes et un mème de chat.",
        fun_fact: "Le tout premier tweet de l'histoire, publié par le cofondateur Jack Dorsey, disait sobrement « just setting up twttr » — il s'est vendu aux enchères sous forme de NFT pour 2,9 millions de dollars en 2021, avant de perdre 99 % de sa valeur."
    },
    {
        id: 3,
        annee: "2007",
        titre: "L'arrivée du premier iPhone",
        icone: "📱",
        description: "En fusionnant un téléphone, un lecteur de musique et un accès Internet dans une simple dalle de verre tactile, Steve Jobs fait basculer l'humanité dans l'ère du tout-connecté. Si cette révolution a mis tout le savoir du monde dans la poche de milliards d'individus, 19 ans plus tard, Apple innove de nouveau en proposant le premier téléphone pliant… se cassant après 10 pliures.",
        fun_fact: "Lors de la présentation officielle en janvier 2007, le prototype était si instable que les ingénieurs avaient dû programmer une séquence secrète d'applications pour éviter qu'il ne plante en direct sur scène."
    },
    {
        id: 4,
        annee: "2008",
        titre: "Lancement de Spotify et la fin du piratage MP3",
        icone: "🎧",
        description: "Après une décennie passée à télécharger des virus déguisés en chansons sur LimeWire et eMule, l'humanité découvre l'accès légal et instantané à des millions de titres en streaming. Une révolution culturelle majeure qui permet aujourd'hui d'écouter n'importe quel morceau en trois secondes, tout en rémunérant l'artiste à hauteur d'environ un tiers de grain de riz par écoute.",
        fun_fact: "Pour que la musique démarre instantanément sans temps de chargement, Spotify précharge dès l'ouverture de l'application les premières secondes des morceaux qu'il devine que vous allez cliquer."
    },
    {
        id: 5,
        annee: "2009",
        titre: "Création du Bitcoin et de la Blockchain",
        icone: "🪙",
        description: "Sous le pseudonyme mystérieux de Satoshi Nakamoto, un protocole décentralisé voit le jour pour permettre d'échanger de la valeur sans banque ni intermédiaire. Si la blockchain a ouvert la voie à des systèmes de certification inviolables et à la finance décentralisée, elle a surtout offert à Enzo l'occasion d'expliquer à toute sa famille pendant trois heures au repas de Noël « pourquoi il fallait absolument investir dans le Web3 ».",
        fun_fact: "En mai 2010, un programmeur a acheté deux pizzas pour 10 000 bitcoins — faisant officiellement de ces deux quatre-fromages le repas le plus coûteux de l'histoire de l'Humanité."
    },
    {
        id: 6,
        annee: "2013",
        titre: "Premier burger cultivé en laboratoire",
        icone: "🍔",
        description: "À Londres, des chercheurs présentent et dégustent devant les caméras le tout premier steak haché fabriqué à partir de cellules souches bovines, sans qu'aucune vache n'ait été abattue. Coût de ce sandwich historique : 250 000 euros — soit à peu près le prix d'un menu maxi best-of dans une gare parisienne en 2026.",
        fun_fact: "Les deux goûteurs officiels présents lors de la dégustation en direct ont trouvé la texture « proche de la viande », tout en notant qu'il manquait cruellement de gras et de ketchup."
    },
    {
        id: 7,
        annee: "2019",
        titre: "Première image directe d'un trou noir",
        icone: "🕳️",
        description: "En synchronisant huit radiotélescopes répartis aux quatre coins du globe pour former un œil virtuel de la taille de la Terre, l'humanité photographie enfin l'ombre du trou noir supermassif M87*. Si cet exploit confirme la relativité générale d'Einstein dans les conditions les plus extrêmes de l'Univers, il ressemble surtout, vu de loin, à un donut cosmique légèrement flou.",
        fun_fact: "Les données récoltées pesaient tellement lourd (environ 5 pétaoctets) qu'il était plus rapide de transporter les disques durs par avion jusqu'au centre de calcul que de les envoyer par Internet."
    },
    {
        id: 8,
        annee: "2022",
        titre: "Lancement de ChatGPT par OpenAI",
        icone: "🤖",
        description: "Ce tournant majeur démocratise l'intelligence artificielle générative auprès du grand public en quelques jours à peine. Si cette technologie a accéléré la recherche médicale, assisté la démonstration de théorèmes complexes et révolutionné la programmation, elle a surtout donné naissance à une nouvelle compétence académique mondiale : l'art subtil de reformuler un paragraphe copié-collé pour faire croire à son prof qu'on a « réfléchi par soi-même ».",
        fun_fact: "À peine cinq jours après sa mise en ligne, ChatGPT franchissait déjà le cap du million d'utilisateurs — établissant un record historique d'adoption avant même que les serveurs d'OpenAI ne soient pris d'assaut chaque dimanche soir vers 22h30."
    },
    {
        id: 9,
        annee: "2027",
        titre: "L'oreillette qui traduit toutes les langues en direct",
        icone: "🗣️",
        description: "Fini les galères à mimer une baguette de pain à l'étranger : une simple oreillette traduit instantanément n'importe quelle langue avec la vraie voix de ton interlocuteur. Une révolution pour voyager partout dans le monde, qui a malheureusement supprimé l'excuse légendaire du « Désolé, j'avais pas compris la question en anglais ».",
        fun_fact: "Lors du tout premier test officiel à l'ONU, un bug de traduction a transformé un compliment sur le buffet en déclaration de guerre à cause d'une histoire de fromage."
    },
    {
        id: 10,
        annee: "2029",
        titre: "Les batteries de téléphone qui tiennent un mois",
        icone: "🔋",
        description: "Après des décennies à vivre collé à une prise murale avec un câble de 50 cm, l'humanité invente enfin la batterie ultra-endurante. Résultat : on ne tombe plus jamais en panne à 1 % dans le train, sauf ceux qui oublient carrément où ils ont rangé leur chargeur depuis le mois dernier.",
        fun_fact: "Les batteries externes de secours ont officiellement été classées comme « objets archéologiques » aux côtés des disquettes et des cabines téléphoniques."
    },
    {
        id: 11,
        annee: "2030",
        titre: "Les robots aspirateurs deviennent enfin intelligents",
        icone: "🧹",
        description: "Pendant vingt ans, ces petits disques roulants ont surtout servi à avaler des câbles de chargeur, étaler les croquettes du chat et rester coincés trois heures sous un tabouret en appelant à l'aide. En 2030, grâce à une nouvelle génération de capteurs et de bras articulés, ils contournent enfin les obstacles, montent les escaliers et vident eux-mêmes leur bac — rendant officiellement le balai aussi démodé que le minitel.",
        fun_fact: "Les anciens modèles des années 2020 étaient si perdus dans les salons qu'une étude avait montré que leurs propriétaires passaient plus de temps à « sauver » leur robot qu'à passer l'aspirateur eux-mêmes."
    },
    {
        id: 12,
        annee: "2034",
        titre: "Ouverture du premier hôtel sur la Lune",
        icone: "🌙",
        description: "La NASA et des entreprises privées installent une vraie base habitable au pôle Sud de la Lune. Les astronautes y vivent en autonomie et profitent d'une vue imprenable sur la Terre, mais doivent composer avec le pire ping de l'histoire du jeu vidéo : 3 secondes de lag à chaque clic.",
        fun_fact: "Comme on saute six fois plus haut sur la Lune, le tournoi annuel de ping-pong de la base a dû être annulé après qu'une balle a mis vingt minutes à redescendre."
    },
    {
        id: 13,
        annee: "2045",
        titre: "Une loi mondiale interdit la pub dans nos rêves",
        icone: "💤",
        description: "Alors que les casques connectés permettent d'envoyer des messages par la pensée, certaines marques tentent de glisser des jingles publicitaires pendant le sommeil des utilisateurs. Les gouvernements votent en urgence le « Droit de rêver tranquille » pour protéger notre cerveau la nuit.",
        fun_fact: "La loi a été déclenchée après un bug nocturne qui a fait chanter la pub d'une marque de lessive à 400 000 personnes en même temps à 3h du matin."
    }
];

const CATALOGUE_THEMES = [
    { id: "default", nom: "Musée Classique (Parchemin)", couleurs: ["#f5f1e8", "#2c4c1e", "#efbf04"], source: "Débloqué par défaut" },
    { id: "theme-noctis-nuit", nom: "Nuit Noctis (Astronomie)", couleurs: ["#0b101b", "#1e3a8a", "#f59e0b"], source: "Booster Accueil (30% de chance)" },
    { id: "theme-artengo-court", nom: "Court & Piste Artengo", couleurs: ["#075985", "#0284c7", "#ffea28"], source: "Achat Boutique (300 pas)" },
    { id: "theme-quechua-bivouac", nom: "Bivouac Étoilé Quechua", couleurs: ["#042f2e", "#064e3b", "#fde047"], source: "Achat Boutique (600 pas)" },
    { id: "theme-elops-urbain", nom: "Néon Nocturne Oxelo", couleurs: ["#1e1b4b", "#4c1d95", "#fb923c"], source: "Achat Boutique (750 pas)" },
    { id: "theme-van-rysel-gravel", nom: "Expédition Montagne Van Rysel", couleurs: ["#052e16", "#14532d", "#facc15"], source: "Achat Boutique (900 pas)" }
];

const PRODUITS_DECATHLON = {
    chaussettes: {
        id: "chaussettes",
        verrouille_par_defaut: false,
        nature: "chaussettes",
        classe_identite: "identite-produit-chaussettes",
        decor_titre: "🏟️ AMBIANCE COURT & PISTE INDOOR",
        decor_sous_titre: "Lignes blanches haute précision et respirabilité coton renforcée.",
        couleur_principale: "#0369a1",
        marque: "ARTENGO / DECATHLON",
        nom: "Chaussettes de sport hautes lot de 3, RS 100 blanc",
        prix_num: 3.99,
        prix_decathlon: "3,99 €",
        prix_unite: "Soit 1,33 € / paire",
        cout_pas_theme: 300,
        theme_id: "theme-artengo-court",
        theme_nom: "Court & Piste Artengo",
        image: "https://contents.mediadecathlon.com/p3061753/k$337c55202eef5213970d0dc3e895112f/picture.jpg",
        url_decathlon: "https://www.decathlon.fr/p/chaussettes-de-sport-hautes-lot-de-3-rs-100-blanc/300219/c227m8795952",
        description: "Majorité coton (79%) avec renforts bouclette sous le talon et les orteils pour débuter le sport en toute confiance.",
        tailles: ["35/38", "39/42", "43/46"],
        specs: [
            { label: "Conditionnement", valeur: "Lot de 3 paires (1,33€/u)" },
            { label: "Composition", valeur: "79% Coton, 18% Polyester" },
            { label: "Confort", valeur: "Bouclette talon & orteils" },
            { label: "Impact Climat", valeur: "1,45 kg CO₂e (Cycle complet)" }
        ]
    },
    tente: {
        id: "tente",
        verrouille_par_defaut: true,
        nature: "bivouac",
        classe_identite: "identite-produit-tente",
        decor_titre: "⛺ BIVOUAC & CAMPING INSTANTANÉ QUECHUA",
        decor_sous_titre: "Réf. Decathlon 8755225 — Montage 2 Seconds et repliage guidé.",
        couleur_principale: "#047857",
        marque: "QUECHUA",
        nom: "Tente de camping instantanée 2 places, 2 Seconds bleu",
        reference_decathlon: "8755225",
        prix_num: 59.99,
        prix_decathlon: "59,99 €",
        cout_pas_theme: 600,
        theme_id: "theme-quechua-bivouac",
        theme_nom: "Bivouac Étoilé Quechua",
        image: "https://contents.mediadecathlon.com/p2579531/k$026374a43902425023746c761d8e68cc/image_pixl.jpg?format=auto",
        url_decathlon: "https://www.decathlon.fr/p/tente-de-camping-instantanee-2-places-2-seconds-bleu/340082/c98m8755225",
        description: "Tente autoportante 2 personnes bleu canard avec montage instantané 2 Seconds et système de repliage guidé. Résiste aux vents jusqu'à 50 km/h (Force 6).",
        tailles: ["2 Places (Bleu canard)"],
        specs: [
            { label: "Réf. Decathlon", valeur: "ID 8755225" },
            { label: "Habitabilité", valeur: "Chambre 120 × 210 cm (H. 102 cm)" },
            { label: "Transport", valeur: "Housse Ø 65 × 7 cm • Poids 2,9 kg" },
            { label: "Imperméabilité", valeur: "Double-toit > 2000 mm / Sol > 2400 mm" }
        ]
    },
    urbain: {
        id: "urbain",
        verrouille_par_defaut: true,
        nature: "urbain",
        classe_identite: "identite-produit-urbain",
        decor_titre: "🛴 MOBILITÉ ÉLECTRIQUE SEGWAY-NINEBOT",
        decor_sous_titre: "Réf. Decathlon 8940393 — Moteur 500 W, suspension avant et pneus increvables.",
        couleur_principale: "#6d28d9",
        marque: "SEGWAY",
        nom: "Trottinette électrique ninebot jusqu'à 25km, e2+ v2",
        reference_decathlon: "8940393",
        prix_num: 249.99,
        prix_decathlon: "249,99 €",
        ancien_prix: "299,99 €",
        cout_pas_theme: 750,
        theme_id: "theme-elops-urbain",
        theme_nom: "Néon Nocturne Segway",
        image: "https://contents.mediadecathlon.com/p2755015/k$a1e247700050ca810bc37db9ebefa793/image_pixl.jpg?format=auto",
        url_decathlon: "https://www.decathlon.fr/p/trottinette-electrique-ninebot-jusqu-a-25km-e2-v2/364972/m8940393",
        description: "Trottinette électrique E2 Plus E II avec moteur 500 W (pentes jusqu'à 12 %), amortisseur avant à ressorts, pneus alvéolés 8,1 pouces increvables et clignotants intégrés.",
        tailles: ["Taille unique"],
        specs: [
            { label: "Réf. Decathlon", valeur: "ID 8940393" },
            { label: "Autonomie / Vitesse", valeur: "Jusqu'à 25 km (Éco) • Max 25 km/h" },
            { label: "Motorisation", valeur: "500 W • Batterie 220 Wh (Smart BMS)" },
            { label: "Sécurité & Étanchéité", valeur: "Frein élec. + tambour • IPX4 / IPX6" }
        ]
    },
    velo: {
        id: "velo",
        verrouille_par_defaut: true,
        nature: "gravel",
        classe_identite: "identite-produit-velo",
        decor_titre: "🏔️ EXPÉDITION SENTIER MONTAGNE & GRAVEL",
        decor_sous_titre: "Dénivelé positif, pistes forestières caillouteuses et courbes de niveau alpines.",
        couleur_principale: "#15803d",
        marque: "VAN RYSEL",
        nom: "Vélo gravel SRAM Apex 1x12v, GRVL AF Beige",
        prix_num: 1149.99,
        prix_decathlon: "1 149,99 €",
        ancien_prix: "1 349,99 €",
        cout_pas_theme: 900,
        theme_id: "theme-van-rysel-gravel",
        theme_nom: "Expédition Montagne Van Rysel",
        image: "https://contents.mediadecathlon.com/p2833332/k$59cd136a58efffe050be170c2b7f0cf5/picture.jpg",
        url_decathlon: "https://www.decathlon.fr/p/velo-gravel-sram-apex-1x12v-grvl-af-beige/342976/c296m8766974",
        description: "Transmission SRAM Apex mécanique 12 vitesses, pneus Hutchinson Touareg 45mm et freins à disques hydrauliques 160mm.",
        tailles: ["XS (154-165cm)", "S (165-173cm)", "M (173-180cm)", "L (180-188cm)", "XL (188-200cm)"],
        specs: [
            { label: "Poids (Taille M)", valeur: "10,88 kg" },
            { label: "Transmission", valeur: "SRAM Apex 1x12v (40T / 11-44)" },
            { label: "Freinage", valeur: "Disques hydrauliques 160mm" },
            { label: "Garantie", valeur: "Cadre à vie / Fourche 5 ans" }
        ],
        accessoires: [
            "Valves Tubeless (Réf. 8551979)",
            "Liquide préventif (Réf. 8363393)",
            "Stickers protection cadre (Réf. 8486947)"
        ]
    }
};

const DUREE_RECHARGE_BOOSTER_MS = 2 * 60 * 60 * 1000;
const DUREE_BOUTIQUE_QUOTIDIENNE_MS = 24 * 60 * 60 * 1000;

function creer_donnees_joueur_vierge(pseudo, email, est_admin = false) {
    const maintenant = Date.now();
    return {
        pseudo,
        email,
        est_admin,
        boosters_restants: est_admin ? 999 : 1,
        boosters_max: 2,
        prochain_booster_fin: est_admin ? null : maintenant + DUREE_RECHARGE_BOOSTER_MS,
        fin_boutique_quotidienne: maintenant + DUREE_BOUTIQUE_QUOTIDIENNE_MS,
        cartes_inventaire: est_admin ? CARTES_MUSEE.map((c) => c.id) : [],
        pas_joueur: est_admin ? 999999 : 0,
        cles_boutique: est_admin ? 99 : 0,
        pass_vip: est_admin ? 10 : 0,
        produits_debloques: est_admin ? Object.keys(PRODUITS_DECATHLON) : ["chaussettes"],
        themes_debloques: est_admin ? CATALOGUE_THEMES.map((t) => t.id) : ["default"],
        theme_actif: "default",
        caisse_boutique_ouverte_aujourd_hui: false,
        tuto_termine: est_admin ? true : false,
        etape_tuto: est_admin ? 4 : 0,
        defis: [false, false, false],
        historique: [
            {
                date: new Date().toISOString().slice(0, 16).replace("T", " "),
                action: `Compte "${pseudo}" créé (départ à 0 : 0 pas, 0 carte, 0 clé, 1 booster initial)`
            }
        ]
    };
}

let BASE_COMPTES_JSON = { comptes: [] };

async function charger_comptes_json_depuis_serveur() {
    try {
        const res = await fetch("/api/comptes");
        if (res.ok) {
            BASE_COMPTES_JSON = await res.json();
            localStorage.setItem("musee_2046_comptes_json_v5", JSON.stringify(BASE_COMPTES_JSON));
            return;
        }
    } catch (e) {}

    const cache = localStorage.getItem("musee_2046_comptes_json_v5");
    if (cache) {
        BASE_COMPTES_JSON = JSON.parse(cache);
    } else {
        try {
            const fileRes = await fetch("data/comptes.json");
            if (fileRes.ok) {
                BASE_COMPTES_JSON = await fileRes.json();
            }
        } catch (e) {}
    }

    if (!BASE_COMPTES_JSON.comptes || BASE_COMPTES_JSON.comptes.length === 0) {
        BASE_COMPTES_JSON = {
            comptes: [
                {
                    cle: "admin",
                    identifiant: "admin",
                    email: "admin@musee.fr",
                    mdp: "admin",
                    est_admin: true,
                    date_creation: "2026-12-04 02:45",
                    donnees: creer_donnees_joueur_vierge("Admin", "admin@musee.fr", true)
                }
            ]
        };
    }
    localStorage.setItem("musee_2046_comptes_json_v5", JSON.stringify(BASE_COMPTES_JSON));
}

async function persister_comptes_json(logAction) {
    if (logAction && session && session.etat) {
        if (!session.etat.historique) session.etat.historique = [];
        session.etat.historique.unshift({
            date: new Date().toISOString().slice(0, 16).replace("T", " "),
            action: logAction
        });
    }

    if (session && session.cle) {
        const idx = BASE_COMPTES_JSON.comptes.findIndex((c) => c.cle === session.cle);
        if (idx !== -1) {
            BASE_COMPTES_JSON.comptes[idx].donnees = session.etat;
            BASE_COMPTES_JSON.comptes[idx].identifiant = session.etat.pseudo;
            BASE_COMPTES_JSON.comptes[idx].email = session.etat.email;
        }
        localStorage.setItem("musee_2046_comptes_json_v5", JSON.stringify(BASE_COMPTES_JSON));
        try {
            await fetch("/api/comptes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(BASE_COMPTES_JSON)
            });
        } catch (e) {}
    } else if (session) {
        localStorage.setItem("musee_2046_invite_v5", JSON.stringify(session.etat));
    }
    appliquer_theme_et_hud();
}

function exporter_fichier_comptes_json() {
    const blob = new Blob([JSON.stringify(BASE_COMPTES_JSON, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "comptes.json";
    a.click();
    URL.revokeObjectURL(url);
}

function obtenir_utilisateur_actif() {
    const cle_active = localStorage.getItem("musee_2046_utilisateur_actif_v5");
    if (cle_active) {
        const compteTrouve = BASE_COMPTES_JSON.comptes.find((c) => c.cle === cle_active);
        if (compteTrouve) {
            return { cle: cle_active, compte: compteTrouve, etat: compteTrouve.donnees };
        }
    }
    let invite = JSON.parse(localStorage.getItem("musee_2046_invite_v5") || "null");
    if (!invite) {
        invite = creer_donnees_joueur_vierge("Invité", "invite@musee.fr", false);
        localStorage.setItem("musee_2046_invite_v5", JSON.stringify(invite));
    }
    return { cle: null, compte: null, etat: invite };
}

let session = null;
let etat = null;

function appliquer_theme_et_hud() {
    if (!etat) return;
    CATALOGUE_THEMES.forEach((t) => {
        if (t.id !== "default") document.body.classList.remove(t.id);
    });
    if (etat.theme_actif && etat.theme_actif !== "default") {
        document.body.classList.add(etat.theme_actif);
    }
    const hudPas = document.getElementById("hud_pas_global");
    if (hudPas) {
        hudPas.textContent = `${etat.pas_joueur.toLocaleString("fr-FR")} pas`;
    }
}

function synchroniser_timers_persistants() {
    const maintenant = Date.now();
    if (!etat.fin_boutique_quotidienne || maintenant >= etat.fin_boutique_quotidienne) {
        etat.fin_boutique_quotidienne = maintenant + DUREE_BOUTIQUE_QUOTIDIENNE_MS;
        etat.caisse_boutique_ouverte_aujourd_hui = false;
        persister_comptes_json();
    }
    if (!etat.est_admin && etat.boosters_restants < etat.boosters_max && etat.prochain_booster_fin) {
        if (maintenant >= etat.prochain_booster_fin) {
            etat.boosters_restants = Math.min(etat.boosters_max, etat.boosters_restants + 1);
            etat.prochain_booster_fin = etat.boosters_restants < etat.boosters_max
                ? maintenant + DUREE_RECHARGE_BOOSTER_MS
                : null;
            persister_comptes_json();
        }
    }
}

function formater_duree(ms) {
    const total_sec = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(total_sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((total_sec % 3600) / 60)).padStart(2, "0");
    const s = String(total_sec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
}

document.addEventListener("DOMContentLoaded", async () => {
    await charger_comptes_json_depuis_serveur();
    session = obtenir_utilisateur_actif();
    etat = session.etat;

    synchroniser_timers_persistants();
    appliquer_theme_et_hud();

    const pseudo_header = document.getElementById("pseudo_header");
    if (pseudo_header) {
        pseudo_header.innerHTML = etat.est_admin
            ? `${etat.pseudo}<span class="badge_admin">ADMIN</span>`
            : etat.pseudo;
    }

    appliquer_verrouillage_navigation_tuto();
    initialiser_mascotte_noctis();
    initialiser_popup_visite();
    initialiser_selecteur_themes();
    initialiser_page_accueil();
    initialiser_page_boutique();
    initialiser_page_carte();
    initialiser_page_produit();
    initialiser_page_compte();
});

function appliquer_verrouillage_navigation_tuto() {
    if (!etat) return;
    const pageActuelle = window.location.pathname.split("/").pop() || "accueil.html";
    const verrouActif = !etat.est_admin && !etat.tuto_termine;

    if (verrouActif && pageActuelle !== "accueil.html") {
        window.location.replace("accueil.html");
        return;
    }

    const navEl = document.getElementById("nav_principale");
    const headerDroiteEl = document.getElementById("header_droite_actions");
    const lienCollectionEl = document.getElementById("lien_collection_accueil");
    const logoZoneEl = document.querySelector(".logo_zone");

    if (navEl) navEl.classList.toggle("element_verrouille_tuto", verrouActif);
    if (headerDroiteEl) headerDroiteEl.classList.toggle("element_verrouille_tuto", verrouActif);
    if (lienCollectionEl) lienCollectionEl.classList.toggle("element_verrouille_tuto", verrouActif);
    if (logoZoneEl) logoZoneEl.classList.toggle("element_verrouille_tuto", verrouActif);
}

function initialiser_mascotte_noctis() {
    const btnMascotte = document.getElementById("noctis_bouton_mascotte");
    const bulle = document.getElementById("noctis_bulle_conseil");
    const texteBulle = document.getElementById("noctis_texte_bulle");
    if (!btnMascotte || !bulle || !texteBulle) return;

    const conseilsParPage = {
        "accueil.html": "Ouvre tes boosters TCG pour gagner des pas, des cartes d'archives ou des Clés Boutique !",
        "boutique.html": "Utilise tes Clés pour débloquer les produits verrouillés, et dépense tes pas pour acheter leurs thèmes exclusifs !",
        "carte.html": "Lis chaque carte jusqu'à la fin du chrono pour gagner +150 pas, ou lance ma visite guidée pour voir mes fun facts !",
        "produit.html": "Chaque équipement Decathlon possède son propre décor immersif et son thème achetable avec tes pas.",
        "compte.html": "Tous les comptes créés ici sont sauvegardés dans data/comptes.json avec leur historique complet !"
    };

    const pageActuelle = window.location.pathname.split("/").pop() || "accueil.html";
    texteBulle.textContent = conseilsParPage[pageActuelle] || conseilsParPage["accueil.html"];

    btnMascotte.addEventListener("click", () => {
        bulle.classList.toggle("bulle_ouverte");
    });
}

function initialiser_selecteur_themes() {
    const btnOuvrir = document.getElementById("ouvrir_popup_themes");
    const btnFermer = document.getElementById("fermer_popup_themes");
    const popup = document.getElementById("popup_themes");
    const grille = document.getElementById("grille_themes_popup");
    if (!btnOuvrir || !popup || !grille) return;

    function afficher_grille_themes() {
        grille.innerHTML = "";
        CATALOGUE_THEMES.forEach((theme) => {
            const debloque = etat.est_admin || etat.themes_debloques.includes(theme.id);
            const estActif = etat.theme_actif === theme.id;

            const div = document.createElement("div");
            div.className = `carte_choix_theme ${estActif ? "theme_selectionne" : ""}`;
            div.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong>${theme.nom}</strong>
                    <div class="pastilles_theme">
                        ${theme.couleurs.map((c) => `<span class="pastille_couleur" style="background:${c};"></span>`).join("")}
                    </div>
                </div>
                <small>${debloque ? "✅ Débloqué" : `🔒 ${theme.source}`}</small>
                <button type="button" class="bouton_appliquer_theme" ${debloque ? "" : "disabled"}>
                    ${estActif ? "Thème actuellement actif" : debloque ? "Appliquer ce thème" : "Verrouillé"}
                </button>
            `;

            if (debloque) {
                div.querySelector("button").addEventListener("click", async () => {
                    etat.theme_actif = theme.id;
                    await persister_comptes_json(`Changement de thème : ${theme.nom}`);
                    afficher_grille_themes();
                });
            }
            grille.appendChild(div);
        });
    }

    btnOuvrir.addEventListener("click", () => {
        afficher_grille_themes();
        popup.classList.add("popup_active");
    });
    btnFermer.addEventListener("click", () => popup.classList.remove("popup_active"));
    popup.addEventListener("click", (e) => {
        if (e.target === popup) popup.classList.remove("popup_active");
    });
}

function initialiser_popup_visite() {
    const bouton_ouvrir = document.getElementById("ouvrir_popup_visite");
    const bouton_fermer = document.getElementById("fermer_popup_visite");
    const popup = document.getElementById("popup_visite");
    if (!bouton_ouvrir || !popup) return;

    bouton_ouvrir.addEventListener("click", (e) => {
        e.preventDefault();
        popup.classList.add("popup_active");
    });
    bouton_fermer.addEventListener("click", () => popup.classList.remove("popup_active"));
    popup.addEventListener("click", (e) => {
        if (e.target === popup) popup.classList.remove("popup_active");
    });
}

function initialiser_page_accueil() {
    const bouton_booster = document.getElementById("bouton_ouvrir_booster");
    if (!bouton_booster) return;

    const encart_tuto = document.getElementById("tuto_noctis_encart");
    const texte_tuto = document.getElementById("tuto_noctis_texte");
    const bouton_passer = document.getElementById("bouton_passer_tuto");
    const timer_el = document.getElementById("timer_booster_temps");

    const zones_tuto = [
        document.getElementById("zone_tuto_banniere"),
        document.getElementById("zone_tuto_defis"),
        document.getElementById("zone_tuto_visite"),
        document.getElementById("zone_tuto_boutique")
    ];

    function appliquer_affichage_tuto() {
        appliquer_verrouillage_navigation_tuto();
        if (!etat.tuto_termine) {
            encart_tuto.classList.add("tuto_visible");
            zones_tuto.forEach((zone) => {
                if (zone) zone.classList.add("element_verrouille_tuto");
            });
        } else {
            encart_tuto.classList.remove("tuto_visible");
            zones_tuto.forEach((zone) => zone && zone.classList.remove("element_verrouille_tuto"));
        }
    }

    function rafraichir_accueil() {
        const cartesUniques = new Set(etat.cartes_inventaire).size;
        document.getElementById("compteur_booster_restant").textContent = etat.est_admin
            ? "∞ (Admin)"
            : `${etat.boosters_restants}/${etat.boosters_max}`;
        document.getElementById("competeur_cartes_debloque").textContent = `${cartesUniques}/${CARTES_MUSEE.length}`;
        bouton_booster.disabled = !etat.est_admin && etat.boosters_restants <= 0;

        const nb_defis_valides = etat.defis.filter(Boolean).length;
        document.getElementById("progression_des_defis_booster").textContent = `${nb_defis_valides} / 3 défis terminés`;
        etat.defis.forEach((valide, i) => {
            const li = document.getElementById(`booster_defi_${i + 1}`);
            if (li && valide) li.classList.add("defi_valide");
        });
    }

    function mettre_a_jour_timer_booster() {
        synchroniser_timers_persistants();
        if (etat.est_admin) {
            timer_el.textContent = "ILLIMITÉ";
        } else if (etat.boosters_restants >= etat.boosters_max || !etat.prochain_booster_fin) {
            timer_el.textContent = "00:00:00 (Prêt)";
        } else {
            timer_el.textContent = formater_duree(etat.prochain_booster_fin - Date.now());
        }
        rafraichir_accueil();
    }

    bouton_passer.addEventListener("click", async () => {
        etat.tuto_termine = true;
        await persister_comptes_json("Tutoriel Noctis passé");
        appliquer_affichage_tuto();
    });

    function tirer_lot_booster() {
        const r = Math.random() * 100;
        if (r < 60) {
            const carte = CARTES_MUSEE[Math.floor(Math.random() * CARTES_MUSEE.length)];
            return { type: "CARTE", carte };
        } else if (r < 90) {
            return { type: "THEME", themeId: "theme-noctis-nuit" };
        } else {
            return { type: "CLE" };
        }
    }

    const popupBooster = document.getElementById("popup_ouverture_booster");
    const paquetAnime = document.getElementById("paquet_booster_anime");
    const carteTirage = document.getElementById("carte_tcg_tirage");
    const consigneDechirure = document.getElementById("consigne_dechirure_booster");
    let paquetDejaDechire = false;

    document.getElementById("fermer_popup_booster").addEventListener("click", () => {
        popupBooster.classList.remove("popup_active");
    });

    bouton_booster.addEventListener("click", () => {
        if (!etat.est_admin && etat.boosters_restants <= 0) return;
        paquetDejaDechire = false;
        paquetAnime.style.display = "block";
        paquetAnime.classList.remove("paquet_dechire");
        carteTirage.classList.remove("carte_visible");
        consigneDechirure.textContent = "Clique sur le paquet pour le déchirer et révéler ta récompense !";
        popupBooster.classList.add("popup_active");
    });

    paquetAnime.addEventListener("click", () => {
        if (paquetDejaDechire) return;
        paquetDejaDechire = true;
        paquetAnime.classList.add("paquet_dechire");

        if (!etat.tuto_termine) {
            etat.etape_tuto = 4;
            etat.tuto_termine = true;
        }

        if (!etat.est_admin) {
            etat.boosters_restants -= 1;
            if (!etat.prochain_booster_fin) {
                etat.prochain_booster_fin = Date.now() + DUREE_RECHARGE_BOOSTER_MS;
            }
        }

        etat.defis[0] = true;
        const pasBonus = Math.floor(Math.random() * 101) + 100;
        etat.pas_joueur += pasBonus;

        const lot = tirer_lot_booster();

        setTimeout(async () => {
            paquetAnime.style.display = "none";
            carteTirage.classList.add("carte_visible");
            consigneDechirure.textContent = `🎉 +${pasBonus} pas gagnés avec ce booster !`;

            let logMsg = `Booster ouvert (+${pasBonus} pas) : `;
            if (lot.type === "CARTE") {
                const doublon = etat.cartes_inventaire.includes(lot.carte.id);
                etat.cartes_inventaire.push(lot.carte.id);
                document.getElementById("tirage_badge_type").textContent = `CARTE ARCHIVE ${lot.carte.annee}`;
                document.getElementById("tirage_icone").textContent = lot.carte.icone;
                document.getElementById("tirage_titre").textContent = lot.carte.titre;
                document.getElementById("tirage_sous_titre").textContent = doublon
                    ? "Doublon ajouté à ta collection TCG !"
                    : "Nouvelle carte débloquée dans le musée !";
                logMsg += `Carte "${lot.carte.titre}"`;
            } else if (lot.type === "THEME") {
                if (!etat.themes_debloques.includes(lot.themeId)) {
                    etat.themes_debloques.push(lot.themeId);
                }
                document.getElementById("tirage_badge_type").textContent = "THÈME RARE DÉBLOQUÉ";
                document.getElementById("tirage_icone").textContent = "🎨";
                document.getElementById("tirage_titre").textContent = "Nuit Noctis (Astronomie)";
                document.getElementById("tirage_sous_titre").textContent = "Disponible dans le bouton « 🎨 Thèmes » en haut du site !";
                logMsg += "Thème Nuit Noctis";
            } else {
                etat.cles_boutique = (etat.cles_boutique || 0) + 1;
                document.getElementById("tirage_badge_type").textContent = "CLÉ BOUTIQUE (10%)";
                document.getElementById("tirage_icone").textContent = "🔑";
                document.getElementById("tirage_titre").textContent = "+1 Clé Boutique obtenue !";
                document.getElementById("tirage_sous_titre").textContent = "Utilise-la dans la Boutique pour débloquer un produit verrouillé !";
                logMsg += "+1 Clé Boutique";
            }

            await persister_comptes_json(logMsg);
            appliquer_affichage_tuto();
            mettre_a_jour_timer_booster();
        }, 550);
    });

    appliquer_affichage_tuto();
    mettre_a_jour_timer_booster();
    setInterval(mettre_a_jour_timer_booster, 1000);
}

function initialiser_page_boutique() {
    const grille = document.getElementById("grille_articles_boutique");
    if (!grille) return;

    function calculer_prix_theme_avec_reduction(coutBase) {
        const aReduction = (etat.pass_vip || 0) > 0;
        const coutFinal = aReduction ? Math.round(coutBase * 0.9) : coutBase;
        return { aReduction, coutFinal };
    }

    function afficher_articles() {
        document.getElementById("affichage_pas_actuels").textContent = etat.pas_joueur.toLocaleString("fr-FR");
        document.getElementById("affichage_cles_stock").textContent = etat.est_admin ? "∞" : (etat.cles_boutique || 0);
        document.getElementById("affichage_pass_stock").textContent = etat.est_admin ? "∞" : (etat.pass_vip || 0);
        grille.innerHTML = "";

        if (!etat.produits_debloques) etat.produits_debloques = ["chaussettes"];

        const produitsTries = Object.values(PRODUITS_DECATHLON).sort((a, b) => a.prix_num - b.prix_num);
        const prochainProduitVerrouille = produitsTries.find(
            (item) => !etat.est_admin && item.verrouille_par_defaut && !etat.produits_debloques.includes(item.id)
        );

        produitsTries.forEach((prod) => {
            const debloque = etat.est_admin || !prod.verrouille_par_defaut || etat.produits_debloques.includes(prod.id);
            const estProchainDebloquable = prochainProduitVerrouille && prochainProduitVerrouille.id === prod.id;
            const themeAcquis = etat.themes_debloques.includes(prod.theme_id);
            const { aReduction, coutFinal } = calculer_prix_theme_avec_reduction(prod.cout_pas_theme);

            const section = document.createElement("section");
            section.className = `article_carte ${debloque ? "" : "article_verrouille"}`;

            const libelleBoutonTheme = themeAcquis
                ? "✅ Thème acquis (Appliquer)"
                : aReduction
                    ? `🎟️ Acheter le thème : ${coutFinal} pas (-10% au lieu de ${prod.cout_pas_theme})`
                    : `🎨 Acheter le thème (${prod.cout_pas_theme} pas)`;

            section.innerHTML = `
                <section class="article_visuel"><img src="${prod.image}" alt="${prod.nom}"></section>
                <p class="article_nom">${prod.nom}</p>
                <p class="article_palier">Thème exclusif : <strong>${prod.theme_nom}</strong></p>
                <p class="article_prix">Prix Decathlon : ${prod.prix_decathlon}</p>
                <div class="actions_carte_boutique">
                    <a href="produit.html?id=${prod.id}" class="bouton_voir_fiche">📄 Ouvrir la page immersive</a>
                    <button type="button" class="bouton_acheter_theme_direct" ${!debloque ? "disabled" : ""}>
                        ${libelleBoutonTheme}
                    </button>
                </div>
                ${!debloque ? `
                    <section class="article_verrou_overlay">
                        <span class="cadenas_icone">${estProchainDebloquable ? "🔑" : "🔒"}</span>
                        <span>${estProchainDebloquable ? "PROCHAIN ARTICLE À DÉBLOQUER" : "VERROUILLÉ (DÉBLOQUE L'ARTICLE PRÉCÉDENT)"}</span>
                        ${estProchainDebloquable
                            ? `<button type="button" class="btn_debloquer_avec_cle">Débloquer (Coût : 1 Clé)</button>`
                            : `<small style="opacity:0.85;">Débloque d'abord : ${prochainProduitVerrouille.nom}</small>`}
                    </section>
                ` : ""}
            `;

            if (!debloque && estProchainDebloquable) {
                section.querySelector(".btn_debloquer_avec_cle").addEventListener("click", async () => {
                    if ((etat.cles_boutique || 0) < 1) {
                        alert("Tu n'as pas de Clé ! Ouvre la caisse quotidienne ou un booster pour obtenir une Clé.");
                        return;
                    }
                    etat.cles_boutique -= 1;
                    etat.produits_debloques.push(prod.id);
                    await persister_comptes_json(`Produit débloqué avec 1 Clé : ${prod.nom}`);
                    afficher_articles();
                });
            } else {
                section.querySelector(".bouton_acheter_theme_direct").addEventListener("click", async () => {
                    if (!etat.themes_debloques.includes(prod.theme_id)) {
                        const infoPrix = calculer_prix_theme_avec_reduction(prod.cout_pas_theme);
                        if (!etat.est_admin && etat.pas_joueur < infoPrix.coutFinal) {
                            alert(`Il te manque ${infoPrix.coutFinal - etat.pas_joueur} pas pour acheter ce thème !`);
                            return;
                        }
                        if (!etat.est_admin) {
                            etat.pas_joueur -= infoPrix.coutFinal;
                            if (infoPrix.aReduction) {
                                etat.pass_vip = Math.max(0, (etat.pass_vip || 0) - 1);
                            }
                        }
                        etat.themes_debloques.push(prod.theme_id);
                        const detailReduc = infoPrix.aReduction ? " (avec Coupon -10%)" : "";
                        await persister_comptes_json(`Achat du thème "${prod.theme_nom}" (-${infoPrix.coutFinal} pas${detailReduc})`);
                    } else {
                        await persister_comptes_json(`Application du thème "${prod.theme_nom}"`);
                    }
                    etat.theme_actif = prod.theme_id;
                    await persister_comptes_json();
                    afficher_articles();
                });
            }

            grille.appendChild(section);
        });
    }

    const popupCaisse = document.getElementById("popup_caisse_boutique");
    const btnOuvrirCaisse = document.getElementById("ouvrir_popup_caisse_boutique");
    const btnFermerCaisse = document.getElementById("fermer_popup_caisse_boutique");
    const btnLancerCaisse = document.getElementById("bouton_lancer_caisse_boutique");
    const rubanCaisse = document.getElementById("ruban_caisse_boutique");
    const resultatCaisse = document.getElementById("resultat_caisse_boutique");

    if (!etat.est_admin && etat.caisse_boutique_ouverte_aujourd_hui) {
        btnLancerCaisse.disabled = true;
        resultatCaisse.textContent = "Tu as déjà ouvert la caisse quotidienne aujourd'hui !";
    }

    btnOuvrirCaisse.addEventListener("click", () => popupCaisse.classList.add("popup_active"));
    btnFermerCaisse.addEventListener("click", () => popupCaisse.classList.remove("popup_active"));

    // 60% Coupon/Pass (-10% achat thème), 30% Pas (+300 pas), 10% Clé
    function tirer_lot_caisse_boutique() {
        const r = Math.random() * 100;
        if (r < 60) {
            return { type: "PASS", label: "🎟️ Pass -10% Achat Thème (60%)" };
        } else if (r < 90) {
            return { type: "PAS", label: "👟 +300 Pas Fidélité (30%)", pas: 300 };
        } else {
            return { type: "CLE", label: "🔑 +1 Clé Déblocage (10%)" };
        }
    }

    btnLancerCaisse.addEventListener("click", () => {
        if (!etat.est_admin && etat.caisse_boutique_ouverte_aujourd_hui) return;
        if (!etat.est_admin) btnLancerCaisse.disabled = true;

        const gagnant = tirer_lot_caisse_boutique();
        const indexGagnant = 32;
        const slots = [];
        for (let i = 0; i < 40; i++) {
            const it = i === indexGagnant ? gagnant : tirer_lot_caisse_boutique();
            slots.push(`<div class="caisse_item lot_${it.type}">${it.label}</div>`);
        }

        rubanCaisse.style.transition = "none";
        rubanCaisse.style.transform = "translateX(0px)";
        rubanCaisse.innerHTML = slots.join("");
        resultatCaisse.textContent = "Ouverture de la caisse en cours...";

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const largeurSlot = 172;
                const centre = rubanCaisse.parentElement.offsetWidth / 2 - largeurSlot / 2;
                const decalage = -(indexGagnant * largeurSlot - centre);
                rubanCaisse.style.transition = "transform 3.6s cubic-bezier(0.1, 0.85, 0.2, 1)";
                rubanCaisse.style.transform = `translateX(${decalage}px)`;
            });
        });

        setTimeout(async () => {
            etat.caisse_boutique_ouverte_aujourd_hui = true;
            etat.defis[2] = true;

            let logDrop = "";
            if (gagnant.type === "PASS") {
                etat.pass_vip = (etat.pass_vip || 0) + 1;
                resultatCaisse.textContent = "🎟️ Bravo ! Tu as gagné +1 Pass (-10% de réduction sur ton prochain achat de thème) !";
                logDrop = "Caisse Boutique : +1 Pass -10% Thème";
            } else if (gagnant.type === "PAS") {
                etat.pas_joueur += gagnant.pas;
                resultatCaisse.textContent = "👟 Super ! +300 pas ajoutés à ton solde !";
                logDrop = "Caisse Boutique : +300 pas";
            } else {
                etat.cles_boutique = (etat.cles_boutique || 0) + 1;
                resultatCaisse.textContent = "🔑 Jackpot (10%) ! Tu as gagné +1 Clé pour débloquer un produit verrouillé !";
                logDrop = "Caisse Boutique : +1 Clé obtenue";
            }

            await persister_comptes_json(logDrop);
            afficher_articles();
        }, 3700);
    });

    function mettre_a_jour_timer_boutique() {
        synchroniser_timers_persistants();
        const txt = formater_duree(etat.fin_boutique_quotidienne - Date.now());
        document.getElementById("timer_roulette_entete").textContent = txt;
        document.getElementById("timer_roulette_popup").textContent = txt;
    }

    afficher_articles();
    mettre_a_jour_timer_boutique();
    setInterval(mettre_a_jour_timer_boutique, 1000);
}

function initialiser_page_carte() {
    const galerie = document.getElementById("galerie_mini_apercu");
    const vue_detail = document.getElementById("vue_detail_carte");
    if (!galerie || !vue_detail) return;

    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode") || "classique";

    const titre_page = document.getElementById("titre_page_visite");
    const badge_mode = document.getElementById("badge_mode_visite");
    const bouton_retour = document.getElementById("bouton_retour_galerie");
    const bloc_noctis = document.getElementById("noctis_guide_carte");
    const btn_valider_pas = document.getElementById("bouton_valider_lecture_pas");

    let parcours_cartes = [];
    let index_actuel = 0;
    let timerLectureInterval = null;

    function demarrer_chrono_lecture(carte) {
        clearInterval(timerLectureInterval);
        let secondesRestantes = Math.max(5, Math.ceil(carte.description.length / 45));
        btn_valider_pas.disabled = true;
        btn_valider_pas.textContent = `Lis encore ${secondesRestantes}s pour valider (+150 pas)`;

        timerLectureInterval = setInterval(() => {
            secondesRestantes--;
            if (secondesRestantes > 0) {
                btn_valider_pas.textContent = `Lis encore ${secondesRestantes}s pour valider (+150 pas)`;
            } else {
                clearInterval(timerLectureInterval);
                btn_valider_pas.disabled = false;
                btn_valider_pas.textContent = "Valider ma lecture (+150 pas)";
            }
        }, 1000);

        btn_valider_pas.onclick = async () => {
            btn_valider_pas.disabled = true;
            etat.pas_joueur += 150;
            await persister_comptes_json(`Lecture validée : "${carte.titre}" (+150 pas)`);
            btn_valider_pas.textContent = "Lecture validée (+150 pas ajoutés !)";
        };
    }

    function afficher_detail_carte(index) {
        const carte = parcours_cartes[index];
        if (!carte) return;

        galerie.classList.remove("galerie_active");
        vue_detail.classList.add("detail_actif");

        document.getElementById("carte_annee").textContent = carte.annee;
        document.getElementById("carte_illustration").textContent = carte.icone;
        document.getElementById("carte_titre").textContent = carte.titre;
        document.getElementById("carte_description").textContent = carte.description;
        document.getElementById("carte_progression_parcours").textContent =
            `Carte ${index + 1} / ${parcours_cartes.length}`;

        demarrer_chrono_lecture(carte);

        if (mode === "guide") {
            bloc_noctis.style.display = "block";
            document.getElementById("etape_noctis_numero").textContent = `${index + 1}/${parcours_cartes.length}`;
            document.getElementById("carte_commentaire_noctis").textContent =
                `Observe cette archive de ${carte.annee} ! C'est une étape clé de notre visite guidée.`;
            document.getElementById("carte_fun_fact").textContent = carte.fun_fact;
        } else {
            bloc_noctis.style.display = "none";
            bouton_retour.classList.add("visible");
        }

        if (carte.id >= 9) {
            etat.defis[1] = true;
            persister_comptes_json();
        }
    }

    if (mode === "guide") {
        titre_page.textContent = "VISITE GUIDÉE PAR NOCTIS";
        badge_mode.textContent = "Mode : Visite guidée (Fun Facts débloqués)";
        const cartes_dispo = CARTES_MUSEE.filter((c) => etat.est_admin || etat.cartes_inventaire.includes(c.id));
        const melangees = [...cartes_dispo].sort(() => Math.random() - 0.5);
        const taille_cible = Math.floor(Math.random() * 3) + 4;
        parcours_cartes = melangees.slice(0, Math.min(taille_cible, melangees.length));
        afficher_detail_carte(0);
    } else {
        titre_page.textContent = "VISITE CLASSIQUE & COLLECTION TCG";
        badge_mode.textContent = "Mode : Visite classique";

        const cartes_debloquees_objets = CARTES_MUSEE.filter((c) => etat.est_admin || etat.cartes_inventaire.includes(c.id));
        document.getElementById("compteur_collection_visite").textContent =
            `${cartes_debloquees_objets.length}/${CARTES_MUSEE.length}`;

        const grille_mini = document.getElementById("grille_mini_cartes");
        grille_mini.innerHTML = "";

        CARTES_MUSEE.forEach((carte) => {
            const nbExemplaires = etat.est_admin ? 1 : etat.cartes_inventaire.filter((id) => id === carte.id).length;
            const debloquee = nbExemplaires > 0;
            const bouton_carte = document.createElement("button");
            bouton_carte.type = "button";
            bouton_carte.className = `mini_carte ${debloquee ? "" : "mini_carte_verrouillee"}`;

            bouton_carte.innerHTML = `
                <span class="mini_annee">${carte.annee} ${debloquee ? `(x${nbExemplaires})` : ""}</span>
                <span class="mini_icone">${debloquee ? carte.icone : "🔒"}</span>
                <p class="mini_titre">${debloquee ? carte.titre : "Carte verrouillée (Ouvre un booster)"}</p>
            `;

            if (debloquee) {
                bouton_carte.addEventListener("click", () => {
                    parcours_cartes = cartes_debloquees_objets;
                    index_actuel = parcours_cartes.findIndex((c) => c.id === carte.id);
                    afficher_detail_carte(index_actuel);
                });
            }
            grille_mini.appendChild(bouton_carte);
        });

        galerie.classList.add("galerie_active");

        bouton_retour.addEventListener("click", () => {
            clearInterval(timerLectureInterval);
            vue_detail.classList.remove("detail_actif");
            galerie.classList.add("galerie_active");
            bouton_retour.classList.remove("visible");
        });
    }

    document.getElementById("bouton_carte_suivante").addEventListener("click", () => {
        if (parcours_cartes.length === 0) return;
        index_actuel = (index_actuel + 1) % parcours_cartes.length;
        afficher_detail_carte(index_actuel);
    });

    document.getElementById("bouton_carte_precedente").addEventListener("click", () => {
        if (parcours_cartes.length === 0) return;
        index_actuel = (index_actuel - 1 + parcours_cartes.length) % parcours_cartes.length;
        afficher_detail_carte(index_actuel);
    });
}

function initialiser_page_produit() {
    const conteneur = document.getElementById("zone_produit_decathlon");
    const banniereDecor = document.getElementById("banniere_decor_produit");
    if (!conteneur) return;

    let produitActuel = null;
    let echelleTexte = 1;

    function obtenir_widget_unique_produit(p) {
        if (p.id === "chaussettes") {
            return `
                <div class="widget_interactif_produit eco_widget">
                    <h3>🧦 Sélecteur de Pack & Simulateur d'Usure Court</h3>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                        <button type="button" class="btn_choix_option_js option_active" data-lots="1">1 Lot (3 paires — 3,99 €)</button>
                        <button type="button" class="btn_choix_option_js" data-lots="2">2 Lots (6 paires — 7,98 €)</button>
                        <button type="button" class="btn_choix_option_js" data-lots="3">3 Lots (9 paires — 11,97 €)</button>
                    </div>
                    <label for="slider_heures_sport" style="font-weight:700; display:block;">
                        Intensité hebdomadaire sur court : <span id="val_heures_sport">4</span> h / semaine
                    </label>
                    <input type="range" id="slider_heures_sport" min="1" max="20" value="4" style="width:100%; margin:0.4rem 0;">
                    <div class="jauge_barre_fond">
                        <div class="jauge_barre_remplissage" id="jauge_durabilite_chaussettes" style="width:85%; background:#0284c7;"></div>
                    </div>
                    <p id="resultat_pack_chaussettes" style="margin:0.4rem 0 0; font-weight:700; color:#0369a1;">
                        Autonomie estimée du stock : ~18 mois de matchs & entraînements (1,33 €/paire).
                    </p>
                </div>
            `;
        }
        if (p.id === "tente") {
            return `
                <div class="widget_interactif_produit eco_widget">
                    <h3>🌌 Simulateur Météo & Obscurité Fresh & Black</h3>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.6rem;">
                        <button type="button" class="btn_choix_option_js option_active" data-meteo="nuit">🌙 Nuit étoilée (8°C)</button>
                        <button type="button" class="btn_choix_option_js" data-meteo="soleil">☀️ Plein soleil 9h (29°C)</button>
                        <button type="button" class="btn_choix_option_js" data-meteo="orage">⛈️ Rafales & Pluie (45 km/h)</button>
                    </div>
                    <div class="boussole_nuit_box" id="ecran_meteo_tente">
                        <strong>Température intérieure estimée : 15°C • Obscurité : 99,4%</strong>
                        <p style="margin:0.35rem 0 0; font-size:0.92rem;">Le double-toit Fresh & Black bloque les rayons UV du lever du soleil : réveil naturel sans effet de serre.</p>
                    </div>
                </div>
            `;
        }
        if (p.id === "urbain") {
            return `
                <div class="widget_interactif_produit eco_widget">
                    <h3>🛴 Calculateur de Trajet Urbain & Économie CO₂</h3>
                    <label for="distance_trajet_urbain" style="font-weight:700; display:block;">
                        Distance quotidienne aller-retour : <span id="val_km_urbain">6</span> km / jour
                    </label>
                    <input type="range" id="distance_trajet_urbain" min="1" max="25" value="6" style="width:100%; margin:0.4rem 0;">
                    <div class="compteur_trajet_box" id="resultat_trajet_urbain">
                        <strong>⏱️ Temps moyen : 21 min • ⚡ Pliage Easyfold : 1s</strong>
                        <p style="margin:0.35rem 0 0; font-size:0.92rem;">Économie annuelle estimée vs voiture : <strong>264 kg de CO₂</strong> et ~190 € de carburant.</p>
                    </div>
                </div>
            `;
        }
        return `
            <div class="widget_interactif_produit expert_only">
                <h3>📐 Calculateur de Cadre & Braquet Gravel</h3>
                <label for="taille_cycliste" style="font-weight:700;">Votre taille (cm) : </label>
                <input type="number" id="taille_cycliste" min="150" max="205" placeholder="Ex: 176" style="padding:0.4rem; width:90px; border-radius:0.4rem; border:1px solid #94a3b8;">
                <p id="resultat_taille_velo" class="texte_gras" style="margin:0.5rem 0 0.8rem; color:#15803d;">Entrez votre taille pour calculer la géométrie idéale.</p>
                <label for="pente_gravel" style="font-weight:700; display:block;">
                    Simulateur pente sentier : <span id="val_pente_gravel">8</span>%
                </label>
                <input type="range" id="pente_gravel" min="0" max="20" value="8" style="width:100%; margin:0.3rem 0;">
                <p id="conseil_braquet_gravel" style="margin:0.3rem 0 0; font-size:0.92rem; color:#0f172a;">
                    Rapport SRAM Apex conseillé : Plateau 40T × Pignon 32T (cadence optimale en montée caillouteuse).
                </p>
            </div>
        `;
    }

    function brancher_interactivite_widget_produit(p) {
        if (p.id === "chaussettes") {
            let nbLots = 1;
            const slider = document.getElementById("slider_heures_sport");
            const valSpan = document.getElementById("val_heures_sport");
            const jauge = document.getElementById("jauge_durabilite_chaussettes");
            const out = document.getElementById("resultat_pack_chaussettes");
            const btns = conteneur.querySelectorAll(".btn_choix_option_js");

            function majChaussettes() {
                const h = parseInt(slider.value, 10);
                valSpan.textContent = h;
                const paires = nbLots * 3;
                const prixTotal = (nbLots * 3.99).toFixed(2).replace(".", ",");
                const mois = Math.max(2, Math.round((paires * 24) / h));
                const pct = Math.min(100, Math.round((mois / 24) * 100));
                jauge.style.width = `${pct}%`;
                out.textContent = `${paires} paires (${prixTotal} €) — Autonomie estimée : ~${mois} mois à ${h}h/semaine.`;
            }

            btns.forEach((b) => {
                b.addEventListener("click", () => {
                    btns.forEach((x) => x.classList.remove("option_active"));
                    b.classList.add("option_active");
                    nbLots = parseInt(b.dataset.lots, 10);
                    majChaussettes();
                });
            });
            slider.addEventListener("input", majChaussettes);
            majChaussettes();
        } else if (p.id === "tente") {
            const ecran = document.getElementById("ecran_meteo_tente");
            const btns = conteneur.querySelectorAll(".btn_choix_option_js");
            const scenarios = {
                nuit: {
                    titre: "Température intérieure estimée : 15°C • Obscurité : 99,4%",
                    desc: "Le double-toit Fresh & Black bloque la lumière lunaire et conserve la chaleur corporelle sans condensation."
                },
                soleil: {
                    titre: "Température intérieure : 21°C (vs 36°C tente classique)",
                    desc: "Grâce aux 4 couches réfléchissantes Fresh & Black, vous gagnez jusqu'à -15°C en plein soleil matinal."
                },
                orage: {
                    titre: "Imperméabilité : 2000 mm Schmerber • Stabilité : 50 km/h",
                    desc: "Arceaux fibre de verre testés en soufflerie sur plateau tournant : aucune infiltration même sous pluie battante."
                }
            };
            btns.forEach((b) => {
                b.addEventListener("click", () => {
                    btns.forEach((x) => x.classList.remove("option_active"));
                    b.classList.add("option_active");
                    const s = scenarios[b.dataset.meteo];
                    ecran.innerHTML = `<strong>${s.titre}</strong><p style="margin:0.35rem 0 0; font-size:0.92rem;">${s.desc}</p>`;
                });
            });
        } else if (p.id === "urbain") {
            const slider = document.getElementById("distance_trajet_urbain");
            const valKm = document.getElementById("val_km_urbain");
            const out = document.getElementById("resultat_trajet_urbain");
            function majUrbain() {
                const km = parseInt(slider.value, 10);
                valKm.textContent = km;
                const minutes = Math.round((km / 17) * 60);
                const co2 = Math.round(km * 220 * 0.2);
                const euros = Math.round(km * 220 * 0.14);
                out.innerHTML = `
                    <strong>⏱️ Temps moyen : ${minutes} min • ⚡ Pliage Easyfold : 1s</strong>
                    <p style="margin:0.35rem 0 0; font-size:0.92rem;">Économie annuelle estimée vs voiture : <strong>${co2} kg de CO₂</strong> et ~${euros} € de carburant.</p>
                `;
            }
            slider.addEventListener("input", majUrbain);
            majUrbain();
        } else if (p.nature === "gravel") {
            const inputTaille = document.getElementById("taille_cycliste");
            const outTaille = document.getElementById("resultat_taille_velo");
            inputTaille.addEventListener("input", () => {
                const h = parseInt(inputTaille.value, 10);
                if (!h) { outTaille.textContent = "Entrez votre taille pour calculer la géométrie idéale."; return; }
                if (h < 165) outTaille.textContent = "✅ Taille conseillée : XS (154 - 165 cm) — Potence 70 mm";
                else if (h < 173) outTaille.textContent = "✅ Taille conseillée : S (165 - 173 cm) — Potence 80 mm";
                else if (h < 180) outTaille.textContent = "✅ Taille conseillée : M (173 - 180 cm) — Potence 90 mm";
                else if (h < 188) outTaille.textContent = "✅ Taille conseillée : L (180 - 188 cm) — Potence 100 mm";
                else outTaille.textContent = "✅ Taille conseillée : XL (188 - 200 cm) — Potence 110 mm";
            });

            const sliderPente = document.getElementById("pente_gravel");
            const valPente = document.getElementById("val_pente_gravel");
            const outBraquet = document.getElementById("conseil_braquet_gravel");
            sliderPente.addEventListener("input", () => {
                const pct = parseInt(sliderPente.value, 10);
                valPente.textContent = pct;
                let pignon = "15T (Plat rapide)";
                if (pct >= 15) pignon = "44T (Grimpette extrême 1:1)";
                else if (pct >= 10) pignon = "38T (Forte pente forestière)";
                else if (pct >= 5) pignon = "28T (Faux-plat montant)";
                outBraquet.textContent = `Rapport SRAM Apex conseillé : Plateau 40T × Pignon ${pignon}.`;
            });
        }
    }

    function afficher_produit(cle) {
        const p = PRODUITS_DECATHLON[cle] || PRODUITS_DECATHLON.chaussettes;
        produitActuel = p;

        Object.values(PRODUITS_DECATHLON).forEach((item) => document.body.classList.remove(item.classe_identite));
        document.body.classList.add(p.classe_identite);

        if (banniereDecor) {
            banniereDecor.innerHTML = `
                <div>
                    <span class="noctis_badge">${p.decor_titre}</span>
                    <h2>${p.nom}</h2>
                    <p style="margin:0.3rem 0 0; opacity:0.95;">${p.decor_sous_titre}</p>
                </div>
                <img src="assets/noctis_avatar.png" alt="Noctis" class="noctis_avatar_rond">
            `;
        }

        const estVelo = p.nature === "gravel";
        if (!etat.produits_debloques) etat.produits_debloques = ["chaussettes"];
        const produitsTries = Object.values(PRODUITS_DECATHLON).sort((a, b) => a.prix_num - b.prix_num);
        const prochainVerrouille = produitsTries.find(
            (item) => !etat.est_admin && item.verrouille_par_defaut && !etat.produits_debloques.includes(item.id)
        );
        const debloque = etat.est_admin || !p.verrouille_par_defaut || etat.produits_debloques.includes(p.id);
        const estProchainDebloquable = prochainVerrouille && prochainVerrouille.id === p.id;
        const themeDejaAcquis = etat.themes_debloques.includes(p.theme_id);
        const aReduction = (etat.pass_vip || 0) > 0;
        const coutFinal = aReduction ? Math.round(p.cout_pas_theme * 0.9) : p.cout_pas_theme;

        const texteBoutonAchat = !debloque
            ? (estProchainDebloquable
                ? `🔑 Débloquer ce produit (Coût : 1 Clé)`
                : `🔒 Débloque d'abord : ${prochainVerrouille.nom}`)
            : themeDejaAcquis
                ? `🎨 Appliquer le thème « ${p.theme_nom} » sur tout le site`
                : aReduction
                    ? `🎟️ Acheter le thème « ${p.theme_nom} » : ${coutFinal} pas (-10% Pass)`
                    : `🎨 Acheter uniquement le thème « ${p.theme_nom} » (${p.cout_pas_theme} pas)`;

        conteneur.innerHTML = `
            <section class="produit_carte_bloc">
                <span class="badge_identite_produit" style="background:${p.couleur_principale};">${p.marque}</span>
                <img src="${p.image}" alt="${p.nom}" class="produit_visuel_img">
                ${obtenir_widget_unique_produit(p)}
            </section>

            <section class="produit_carte_bloc">
                <h1 style="margin-top:0; color:#09090b;">${p.nom}</h1>
                <p style="font-size:1.1rem; line-height:1.6; color:#1f2937;">${p.description}</p>

                <p style="font-size:1.8rem; font-weight:900; margin:0.8rem 0; color:${p.couleur_principale};">
                    ${p.prix_decathlon}
                    ${p.ancien_prix ? `<span style="text-decoration:line-through; opacity:0.65; font-size:1.1rem; margin-left:0.5rem; color:#374151;">${p.ancien_prix}</span>` : ""}
                    ${p.prix_unite ? `<span style="display:block; font-size:0.95rem; font-weight:600; color:#374151;">${p.prix_unite}</span>` : ""}
                </p>

                <div>
                    <strong>${estVelo ? "Tailles de cadre :" : "Tailles disponibles :"}</strong>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:0.5rem;">
                        ${p.tailles.map((t) => `<span style="padding:0.4rem 0.8rem; border:2px solid ${p.couleur_principale}; border-radius:0.4rem; font-weight:700;">${t}</span>`).join("")}
                    </div>
                </div>

                <div class="specs_grille">
                    ${p.specs.map((s) => `
                        <div class="spec_case">
                            <div style="font-size:0.85rem; color:#334155;">${s.label}</div>
                            <strong style="color:#09090b;">${s.valeur}</strong>
                        </div>
                    `).join("")}
                </div>

                ${estVelo && p.accessoires ? `
                    <div class="accessoires_bloc">
                        <h3>🔧 Accessoires compatibles atelier</h3>
                        <ul>${p.accessoires.map((a) => `<li>${a}</li>`).join("")}</ul>
                    </div>
                ` : ""}

                <div class="produit_actions">
                    <a href="${p.url_decathlon}" target="_blank" rel="noopener noreferrer" class="btn_decathlon_externe">
                        🛒 Voir le produit sur Decathlon.fr
                    </a>
                    <button type="button" class="btn_acheter_theme_produit" id="btn_action_theme_produit" style="background:${p.couleur_principale};" ${(!debloque && !estProchainDebloquable) ? "disabled" : ""}>
                        ${texteBoutonAchat}
                    </button>
                </div>
            </section>
        `;

        brancher_interactivite_widget_produit(p);

        document.getElementById("btn_action_theme_produit").addEventListener("click", async () => {
            if (!debloque) {
                if (!estProchainDebloquable) {
                    alert(`Les clés débloquent uniquement le prochain article : ${prochainVerrouille.nom}.`);
                    return;
                }
                if ((etat.cles_boutique || 0) < 1) {
                    alert("Il te faut 1 Clé pour débloquer ce produit ! Ouvre la caisse boutique ou un booster.");
                    return;
                }
                etat.cles_boutique -= 1;
                etat.produits_debloques.push(p.id);
                await persister_comptes_json(`Produit débloqué avec 1 Clé : ${p.nom}`);
                afficher_produit(p.id);
                return;
            }

            if (!etat.themes_debloques.includes(p.theme_id)) {
                const useReduc = (etat.pass_vip || 0) > 0;
                const prixFinal = useReduc ? Math.round(p.cout_pas_theme * 0.9) : p.cout_pas_theme;
                if (!etat.est_admin && etat.pas_joueur < prixFinal) {
                    alert(`Il te manque ${prixFinal - etat.pas_joueur} pas ! Lis des cartes ou ouvre un booster.`);
                    return;
                }
                if (!etat.est_admin) {
                    etat.pas_joueur -= prixFinal;
                    if (useReduc) {
                        etat.pass_vip = Math.max(0, (etat.pass_vip || 0) - 1);
                    }
                }
                etat.themes_debloques.push(p.theme_id);
                const detail = useReduc ? " (avec Coupon -10%)" : "";
                await persister_comptes_json(`Achat du thème "${p.theme_nom}" (-${prixFinal} pas${detail})`);
            }
            etat.theme_actif = p.theme_id;
            await persister_comptes_json();
            alert(`🎉 Thème « ${p.theme_nom} » activé sur tout le site !`);
            afficher_produit(p.id);
        });
    }

    document.getElementById("btn_mode_epure").addEventListener("click", () => document.body.classList.toggle("mode_lecture_epuree"));
    document.getElementById("btn_zoom_plus").addEventListener("click", () => {
        echelleTexte = Math.min(1.35, echelleTexte + 0.1);
        document.documentElement.style.setProperty("--echelle_texte", echelleTexte);
    });
    document.getElementById("btn_zoom_moins").addEventListener("click", () => {
        echelleTexte = Math.max(0.85, echelleTexte - 0.1);
        document.documentElement.style.setProperty("--echelle_texte", echelleTexte);
    });
    document.getElementById("btn_lire_audio").addEventListener("click", () => {
        if (!produitActuel) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(`${produitActuel.nom}. Prix : ${produitActuel.prix_decathlon}. ${produitActuel.description}`);
        u.lang = "fr-FR";
        window.speechSynthesis.speak(u);
    });

    const idUrl = new URLSearchParams(window.location.search).get("id") || "chaussettes";
    afficher_produit(idUrl);
}

function initialiser_page_compte() {
    const zone_auth = document.getElementById("zone_authentification");
    const zone_gestion = document.getElementById("zone_gestion_compte");
    if (!zone_auth || !zone_gestion) return;

    if (!session.cle) {
        zone_auth.classList.add("actif");

        document.getElementById("form_connexion").addEventListener("submit", (e) => {
            e.preventDefault();
            const identifiant = document.getElementById("connexion_identifiant").value.trim().toLowerCase();
            const mdp = document.getElementById("connexion_mdp").value;
            const compteTrouve = BASE_COMPTES_JSON.comptes.find((c) =>
                (c.identifiant.toLowerCase() === identifiant || c.email.toLowerCase() === identifiant) && c.mdp === mdp
            );
            if (!compteTrouve) {
                document.getElementById("msg_erreur_connexion").textContent = "Identifiant ou mot de passe incorrect.";
                return;
            }
            localStorage.setItem("musee_2046_utilisateur_actif_v5", compteTrouve.cle);
            window.location.reload();
        });

        document.getElementById("form_inscription").addEventListener("submit", async (e) => {
            e.preventDefault();
            const pseudo = document.getElementById("inscription_pseudo").value.trim();
            const email = document.getElementById("inscription_email").value.trim().toLowerCase();
            const mdp = document.getElementById("inscription_mdp").value;

            if (BASE_COMPTES_JSON.comptes.some((c) => c.identifiant.toLowerCase() === pseudo.toLowerCase())) {
                document.getElementById("msg_erreur_inscription").textContent = "Ce pseudo existe déjà dans data/comptes.json.";
                return;
            }

            const cle_nouveau = `user_${Date.now()}`;
            const nouveauCompte = {
                cle: cle_nouveau,
                identifiant: pseudo,
                email,
                mdp,
                est_admin: false,
                date_creation: new Date().toISOString().slice(0, 16).replace("T", " "),
                donnees: creer_donnees_joueur_vierge(pseudo, email, false)
            };

            BASE_COMPTES_JSON.comptes.push(nouveauCompte);
            localStorage.setItem("musee_2046_comptes_json_v5", JSON.stringify(BASE_COMPTES_JSON));
            localStorage.setItem("musee_2046_utilisateur_actif_v5", cle_nouveau);
            session = obtenir_utilisateur_actif();
            etat = session.etat;
            await persister_comptes_json(`Inscription du compte "${pseudo}" enregistrée dans data/comptes.json`);
            window.location.reload();
        });
        return;
    }

    zone_gestion.classList.add("actif");

    if (etat.est_admin) {
        document.getElementById("encart_admin_illimite").classList.add("visible");
        document.getElementById("admin_tout_debloquer").addEventListener("click", async () => {
            etat.cartes_inventaire = CARTES_MUSEE.map((c) => c.id);
            etat.pas_joueur = 999999;
            etat.cles_boutique = 99;
            etat.produits_debloques = Object.keys(PRODUITS_DECATHLON);
            etat.boosters_restants = 999;
            etat.themes_debloques = CATALOGUE_THEMES.map((t) => t.id);
            await persister_comptes_json("Admin : tout débloqué");
            window.location.reload();
        });
        document.getElementById("admin_reinitialiser_collection").addEventListener("click", async () => {
            etat.cartes_inventaire = [];
            etat.pas_joueur = 0;
            etat.cles_boutique = 0;
            etat.pass_vip = 0;
            etat.produits_debloques = ["chaussettes"];
            etat.themes_debloques = ["default"];
            etat.theme_actif = "default";
            await persister_comptes_json("Admin : réinitialisation complète à 0");
            window.location.reload();
        });
    }

    document.getElementById("champ_pseudo").value = etat.pseudo;
    document.getElementById("champ_email").value = etat.email;
    document.getElementById("compte_stat_role").textContent = etat.est_admin ? "Administrateur (Illimité)" : "Utilisateur";
    document.getElementById("compte_stat_cartes").textContent = `${new Set(etat.cartes_inventaire).size} / ${CARTES_MUSEE.length}`;
    document.getElementById("compte_stat_pas").textContent = `${etat.pas_joueur.toLocaleString("fr-FR")} pas | ${etat.cles_boutique || 0} Clé(s) | ${etat.pass_vip || 0} Pass VIP`;

    const listeComptesEl = document.getElementById("liste_comptes_json");
    if (listeComptesEl) {
        listeComptesEl.innerHTML = BASE_COMPTES_JSON.comptes.map((c) =>
            `<li><strong>${c.identifiant}</strong> (${c.email}) — Créé le ${c.date_creation || "2026-12-04"} — ${c.donnees.pas_joueur} pas, ${c.donnees.cles_boutique || 0} Clé(s)</li>`
        ).join("");
    }

    const listeHistEl = document.getElementById("liste_historique_compte");
    if (listeHistEl && etat.historique) {
        listeHistEl.innerHTML = etat.historique.slice(0, 15).map((h) =>
            `<li><strong>[${h.date}]</strong> ${h.action}</li>`
        ).join("");
    }

    const btnExport = document.getElementById("bouton_exporter_comptes_json");
    if (btnExport) {
        btnExport.addEventListener("click", exporter_fichier_comptes_json);
    }

    const onglets = document.querySelectorAll(".onglet_compte");
    onglets.forEach((onglet) => {
        onglet.addEventListener("click", () => {
            onglets.forEach((o) => o.classList.remove("onglet_actif"));
            document.querySelectorAll(".formulaire_compte").forEach((p) => p.classList.remove("panneau_actif"));
            onglet.classList.add("onglet_actif");
            document.getElementById(onglet.dataset.cible).classList.add("panneau_actif");
        });
    });

    document.getElementById("section_infos_generales").addEventListener("submit", async (e) => {
        e.preventDefault();
        etat.pseudo = document.getElementById("champ_pseudo").value.trim() || "Pseudo";
        etat.email = document.getElementById("champ_email").value.trim();
        await persister_comptes_json(`Modification profil : ${etat.pseudo}`);
        document.getElementById("msg_infos_ok").textContent = "Informations enregistrées dans data/comptes.json !";
    });

    document.getElementById("section_mot_de_passe").addEventListener("submit", async (e) => {
        e.preventDefault();
        const idx = BASE_COMPTES_JSON.comptes.findIndex((c) => c.cle === session.cle);
        if (idx !== -1) {
            BASE_COMPTES_JSON.comptes[idx].mdp = document.getElementById("mdp_nouveau").value;
            await persister_comptes_json("Mot de passe modifié");
        }
        document.getElementById("msg_mdp_ok").textContent = "Mot de passe mis à jour dans data/comptes.json !";
        e.target.reset();
    });

    document.getElementById("bouton_rejouer_tuto").addEventListener("click", async () => {
        etat.tuto_termine = false;
        etat.etape_tuto = 0;
        await persister_comptes_json("Tutoriel Noctis relancé");
        window.location.href = "accueil.html";
    });

    document.getElementById("bouton_deconnexion").addEventListener("click", () => {
        localStorage.removeItem("musee_2046_utilisateur_actif_v5");
        window.location.reload();
    });

    document.getElementById("bouton_supprimer_compte").addEventListener("click", async () => {
        if (session.cle === "admin") {
            alert("Le compte admin par défaut ne peut pas être supprimé.");
            return;
        }
        BASE_COMPTES_JSON.comptes = BASE_COMPTES_JSON.comptes.filter((c) => c.cle !== session.cle);
        localStorage.setItem("musee_2046_comptes_json_v5", JSON.stringify(BASE_COMPTES_JSON));
        try {
            await fetch("/api/comptes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(BASE_COMPTES_JSON)
            });
        } catch (e) {}
        localStorage.removeItem("musee_2046_utilisateur_actif_v5");
        window.location.reload();
    });
}
