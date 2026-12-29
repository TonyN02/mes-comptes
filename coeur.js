/* =====================================================================
   RÈGLES DE CLASSEMENT — le fichier que tu modifieras le plus souvent.

   Une règle = [ "MOT|AUTRE MOT|…", "Catégorie" ]
     - en MAJUSCULES et sans accents ;
     - « | » veut dire « ou » ;
     - le mot doit commencer un mot du libellé : « LIDL » trouve « CB LIDL 123 » ;
     - « (?! X) » veut dire « sauf si suivi de X » : ORANGE(?! BANK) ;
     - « ( |$) » à la fin veut dire « mot entier » : SPAR( |$) ne trouve pas SPARTOO.
   La première règle qui correspond gagne : place les cas précis avant les cas généraux.
   En cas de doute, n'ajoute rien : l'appli posera la question, ce qui vaut mieux qu'une erreur.
   Après une modification : python assembler.py (et node verifier.js si tu as Node).
   ===================================================================== */
var Regles = (function () {
  "use strict";
  /* ---------- catégories de départ : [nom, groupe, type] ---------- */
  const CATS = [
    ["Salaire", "Revenus", "E"],
    ["Retraite / pension", "Revenus", "E"],
    ["Allocations & indemnités", "Revenus", "E"],
    ["Remboursements & ventes", "Revenus", "E"],
    ["Autres revenus", "Revenus", "E"],
    ["Loyer / crédit immobilier", "Logement", "D"],
    ["Électricité / gaz", "Logement", "D"],
    ["Eau", "Logement", "D"],
    ["Internet / téléphone", "Logement", "D"],
    ["Assurance habitation", "Logement", "D"],
    ["Maison & entretien", "Logement", "D"],
    ["Carburant", "Transport", "D"],
    ["Assurance auto", "Transport", "D"],
    ["Péages, parking, transports", "Transport", "D"],
    ["Entretien du véhicule", "Transport", "D"],
    ["Courses", "Vie courante", "D"],
    ["Restaurants", "Vie courante", "D"],
    ["Retraits d'espèces", "Vie courante", "D"],
    ["Coiffeur & beauté", "Vie courante", "D"],
    ["Vêtements", "Vie courante", "D"],
    ["Animaux", "Vie courante", "D"],
    ["Enfants & famille", "Vie courante", "D"],
    ["Médecin / pharmacie", "Santé", "D"],
    ["Mutuelle / prévoyance", "Santé", "D"],
    ["Sport", "Loisirs & achats", "D"],
    ["Sorties & loisirs", "Loisirs & achats", "D"],
    ["Vacances", "Loisirs & achats", "D"],
    ["Abonnements", "Loisirs & achats", "D"],
    ["Achats en ligne", "Loisirs & achats", "D"],
    ["Shopping & équipement", "Loisirs & achats", "D"],
    ["Cadeaux & dons", "Loisirs & achats", "D"],
    ["Crédits", "Banque & épargne", "D"],
    ["Impôts", "Banque & épargne", "D"],
    ["Frais bancaires", "Banque & épargne", "D"],
    ["Épargne", "Banque & épargne", "D"],
    ["Virement entre mes comptes", "Hors budget", "H"],
    ["Carte à débit différé", "Hors budget", "H"],
    ["À ignorer", "Hors budget", "H"],
  ];
  const CLASSER = "À classer";

  /* ---------- règles générales : [champ, motif, catégorie]. L = libellé ---------- */
  const W = (t) => new RegExp("(^|[^A-Z0-9])(" + t + ")", ""); // début de mot
  const R = [
    // transport / logement : d'abord les libellés précis
    [
      "COMMISSION D.?INTERVENTION|FRAIS IRREG|INTERETS DEBITEURS|AGIOS|COTIS(ATION)?S? (BANCAIRE|CARTE|OFFRE|VISA|MASTERCARD|JAZZ|ESPRIT)|REMISE COTIS|REM / COTIS|FRAIS (TENUE|PAIEMENT|RETRAIT|REJET|VIREMENT)|OFFRE (PREMIUM|GLOBE|CONFORT)|FORFAIT COMPTE",
      "Frais bancaires",
    ],
    ["CAISSE D.?EPARGNE", CLASSER], // le nom de la banque ne dit pas à quoi sert le prélèvement
    [
      "ELECTRICITE DE FRANCE|EDF|ENGIE|TOTAL ?ENERGIES? (ELEC|GAZ)|TOTALENERGIES ELECTRICITE|EKWATEUR|ILEK|VATTENFALL|PRIMEO|MINT ENERGIE|GAZ DE BORDEAUX|ENI GAS|ALPIQ|OHM ENERGIE|OCTOPUS ENERGY",
      "Électricité / gaz",
    ],
    ["EAU DE(?! (PARFUM|TOILETTE|COLOGNE))|EAUX DE|REGIE DES EAUX|VEOLIA|SUEZ EAU|SUEZ|SAUR( |$)|NOREADE|LYONNAISE DES EAUX|SEDIF", "Eau"],
    [
      "FREEBOX|FREE (TELECOM|MOBILE|HAUTDEBIT)|ORANGE(?! (BLEUE|BANK))|SOSH|SFR|RED BY|BOUYGUES TEL|B ?& ?YOU|LA POSTE MOBILE|NRJ MOBILE|PRIXTEL|LEBARA|LYCAMOBILE|SYMA|CORIOLIS|REGLO MOBILE",
      "Internet / téléphone",
    ],
    [
      "LOYER|FONCIA|NEXITY|CITYA|MAISONS? ET CITES|PARTENORD|VILOGIA|SIA HABITAT|HABITAT HAUTS|OPH |HLM|BAILLEUR|ACTION LOGEMENT|ECH(EANCE)? PRET IMMO|PRET IMMO",
      "Loyer / crédit immobilier",
    ],
    [
      "HOMESERVE|LEROY MERLIN|LEROY MERL|ADEO|CASTORAMA|BRICO|BRICOMARCHE|IKEA|CONFORAMA|MAISONS DU MONDE|GIFI|(LA )?FOIR.?FOUILLE|JARDILAND|TRUFFAUT|GAMM VERT|WELDOM|MR ?BRICOLAGE|POINT P|TRYBA",
      "Maison & entretien",
    ],
    ["GMF VIE", "Mutuelle / prévoyance"],
    [
      "(GMF|MAIF|MACIF|MATMUT|AXA|ALLIANZ|GROUPAMA|GENERALI|DIRECT ASSURANCE|OLIVIER|LOVYS|PACIFICA|MAAF|AREAS|ABEILLE|AVIVA).*(HABIT|MRH|LOGEMENT)|LUKO|LEOCARE",
      "Assurance habitation",
    ],
    ["GMF|MAIF|MACIF|MATMUT|MAAF|DIRECT ASSURANCE|EUROFIL|AMV( |$)|L.?OLIVIER ASSUR|ORNIKAR ASSUR", "Assurance auto"],
    [
      "MUTUELLE|HARMONIE MUT|MGEN|MNH|ALAN |APIVIA|MALAKOFF|AG2R|KLESIA|PRO ?BTP|BTP PREVOYANCE|SWISSLIFE|APRIL|MUTUALIA|VIASANTE|AESIO|PREVOYANCE|HUMANIS",
      "Mutuelle / prévoyance",
    ],
    [
      "AUTOROUTE|SANEF|APRR|ESCOTA|ASF |COFIROUTE|ULYS|VINCI (AUTO|PARK)|BIP ?& ?GO|PEAGE|INDIGO|EFFIA|Q-?PARK|PARKING|PARCMETRE|PAYBYPHONE|EASYPARK|FLOWBIRD|HOROD|SNCF|OUIGO|TRAINLINE|KEOLIS|ILEVIA|TRANSDEV|RATP|NAVIGO|TADAO|TISSEO|TCL |BLABLACAR|FLIXBUS|UBER ?(TRIP|\\*TRIP)|BOLT|HEETCH|TAXI|LIME( |\\*|$)|VELIB",
      "Péages, parking, transports",
    ],
    [
      "NORAUTO|FEU VERT|MIDAS|SPEEDY|EUROMASTER|POINT S|OSCARO|MISTER.?AUTO|CONTROLE TECH|AUTOSUR|DEKRA|SECURITEST|CARGLASS|GARAGE|CARROSSERIE|RENAULT|PEUGEOT|CITROEN|TOYOTA|VOLVO|AUTODOC|ELEPHANT BLEU|LAVAGE",
      "Entretien du véhicule",
    ],
    [
      "TOTAL(ENERGIES)? |TOTAL$|TOTALENERGIES$|ESSO|CERTAS|SHELL|BP( |$)|AVIA( |$)|ENI( |$)|STATION.?SERVICE|STATION (U|TOTAL|ESSO|AVIA|INTER|LECLERC|CARREFOUR|AUCHAN)|CARBURANT|DAC |AS 24|.*CARBUR",
      "Carburant",
    ],
    // santé
    ["(CLINIQUE|CABINET|DR|DOCTEUR) VET|VETERIN|VETO", "Animaux"],
    [
      "PHARMACIE|PHIE |PHCIE|DOCTEUR|DR (?!MARTENS)|CABINET MED|CAB MED|LABO(RATOIRE)? |BIOLOGIE|CLINIQUE|HOPITAL|CHU |CHR |CH D|DENTI|DENTAIRE|ORTHO|KINE(S|SI[A-Z]*)?( |$)|OSTEO|RADIOLOGIE|IMAGERIE|OPTIC|OPTIQUE|KRYS|AFFLELOU|GRAND OPTICAL|DOCTOLIB|LIVI( |$)|QARE",
      "Médecin / pharmacie",
    ],
    // vie courante
    [
      "UBER ?\\*? ?EATS|DELIVEROO|JUST ?EAT|MC ?DO|MAC ?DO|MCDONALD|MC DONALD|BURGER|KFC|QUICK(?! ?SILVER)|SUBWAY|DOMINO|PIZZA|KEBAB|TACOS|O.TACOS|SUSHI|RESTO|RESTAURANT|BRASSERIE|BISTRO|CAFE |BUFFALO|HIPPOPOTAMUS|LEON( DE BRUX.*)?$|FLUNCH|PAUL( \\d.*)?$|STARBUCKS|COLUMBUS|CREPERIE|FRITERIE|FRITES|GRILL|TRATTORIA|WOK|POKE|FIVE GUYS|DEL ARTE|COURTEPAILLE|3 BRASSEURS|AU BUREAU",
      "Restaurants",
    ],
    [
      "INTERMARCHE|ITM |NETTO|CARREFOUR|AUCHAN|LECLERC|E ?\\.? ?LECLERC|LIDL|ALDI|SUPER U|HYPER U|U EXPRESS|UEXPRESS|COURSES U|MATCH(?! POINT)|SUPERMARCHE|MONOPRIX|FRANPRIX|CASINO SHOP|CASINO SUP|SPAR( |$)|CORA( |$)|PICARD|THIRIET|BIOCOOP|GRAND FRAIS|NATURALIA|LA VIE CLAIRE|PICNIC|CHRONODRIVE|COLRUYT|DELHAIZE|BOULANGERIE|BOULANG |BOUCHERIE|CHARCUTERIE|PATISSERIE|FROMAGERIE|PRIMEUR|POISSONNERIE|MARIE BLACHERE|ANGE BOUL|EPICERIE|ALIMENTATION|VIVAL|PROXI|TOO GOOD|COSTCO|NICOLAS( \\d.*)?$|LAFAYETTE GOURMET",
      "Courses",
    ],
    [
      "COIFF|BARBER|BARBIER|TCHIP|FRANCK PROVOST|JEAN LOUIS DAVID|SAINT ALGUE|SEPHORA|NOCIBE|MARIONNAUD|YVES ROCHER|INSTITUT(?! (PASTEUR|CURIE|FRANCAIS|IMAGINE))|ESTHETI|ONGLERIE|NAILS?( |$)|BODY ?MINUTE|RITUALS|KIKO|ADOPT",
      "Coiffeur & beauté",
    ],
    [
      "VINTED|ZARA|H ?& ?M|H ET M|KIABI|PRIMARK|JULES( \\d.*)?$|CELIO|PIMKIE|BERSHKA|PULL.?(AND|&).?BEAR|STRADIVARIUS|MANGO|UNIQLO|C ?& ?A |CAMAIEU|PROMOD|JENNYFER|GEMO|LA HALLE|CHAUSSEA|ERAM|BESSON|FOOT ?LOCKER|COURIR|JD SPORTS|SHEIN|ZALANDO|SPARTOO|SARENZA|DR MARTENS|QUICK ?SILVER|ASOS|NIKE|ADIDAS|ETAM|UNDIZ|BONOBO|DEVRED|BLANCHEPORTE|DAMART|LA REDOUTE",
      "Vêtements",
    ],
    ["ANIMALIS|MAXI ?ZOO|ZOOPLUS|VETERIN|VETO|TOM ?(&|AND) ?CO|WANIMO|CROQUETTE|SANTEVET|BULLE BLEUE|POLYTRANS|MEDOR", "Animaux"],
    [
      "CRECHE|CANTINE|PERISCOLAIRE|ASSMAT|PAJEMPLOI|JOUECLUB|KING JOUET|LA GRANDE RECRE|AUBERT|ORCHESTRA|OKAIDI|VERTBAUDET|ECOLE(?! DE CONDUITE)|COLLEGE|LYCEE|UNIVERSITE|CROUS",
      "Enfants & famille",
    ],
    // loisirs
    [
      "BASIC.?FIT|FITNESS|KEEP ?COOL|L.ORANGE BLEUE|ON AIR|NEONESS|MAGIC FORM|DECATHLON|INTERSPORT|GO SPORT|SPORT 2000|PISCINE|SALLE DE SPORT|CROSSFIT",
      "Sport",
    ],
    [
      "NETFLIX|SPOTIFY|DEEZER|DISNEY ?(PLUS|\\+)|CANAL ?(PLUS|\\+)|MOLOTOV|PRIME VIDEO|AMAZON ?PRIME|AMZN PRIME|YOUTUBE|APPLE\\.COM|APPLE COM|ITUNES|ICLOUD|GOOGLE (ONE|PLAY|STORAGE|\\*)|MICROSOFT|ADOBE|CANVA|OPENAI|CHATGPT|CLAUDE\\.?AI|CLAUDE (AI|SUB|PRO)|ANTHROPIC|FINARY|TWITCH|PLAYSTATION|XBOX|NINTENDO|AUDIBLE|KINDLE|LE MONDE|OUEST.?FRANCE|VOIX DU NORD|DROPBOX|NOTION",
      "Abonnements",
    ],
    [
      "CINEMA|CINE |PATHE|GAUMONT|UGC|KINEPOLIS|CGR|MEGARAMA|BOWLING|ESCAPE|LASER ?(GAME|QUEST|MAXX)|THEATRE|CONCERT|TICKETMASTER|FNAC SPECTACLE|FRANCE BILLET|MUSEE|ZOO |PARC (ASTERIX|D.ATTR|ZOO|BAGATELLE|SAINT)|PUY DU FOU|FUTUROSCOPE|DISNEYLAND|ASTERIX|BAGATELLE|STEAM|FDJ|PMU|WINAMAX|BAR |PUB |TABAC",
      "Sorties & loisirs",
    ],
    [
      "BOOKING|AIRBNB|ABRITEL|HOTEL|IBIS|B&B HOTEL|CAMPANILE|CAMPING|PIERRE ?(ET|&) ?VACANCES|CENTER ?PARCS|RYANAIR|EASYJET|AIR FRANCE|TRANSAVIA|VUELING|VOLOTEA|LASTMINUTE|OPODO|EDREAMS|VVF|BELAMBRA",
      "Vacances",
    ],
    [
      "AMAZON|AMZ |AMZN|ALIEXPRESS|ALIPAY|CDISCOUNT|RAKUTEN|PRICEMINISTER|EBAY|TEMU|WISH|PAYPAL|LEBONCOIN|VEEPEE|SHOWROOMPRIVE|ETSY|BACK ?MARKET|KLARNA|ALMA |SCALAPAY|ONEY",
      "Achats en ligne",
    ],
    [
      "FNAC|DARTY|BOULANGER|ELECTRO ?DEPOT|ACTION(?! (SOCIALE|CONTRE|COEUR|ENFANCE|LOGEMENT))|CENTRAKOR|NOZ|STOKOMANI|B ?& ?M |CULTURA|FURET DU NORD|HEMA|NORMAL|FLYING TIGER|LA POSTE|MONDIAL RELAY|CHRONOPOST|UPS |RELAIS COLIS|LDLC|TOP ACHAT|APPLE STORE|MICROMANIA",
      "Shopping & équipement",
    ],
    [
      "INTERFLORA|FLEURISTE|FLEURS|CROIX.?ROUGE|RESTOS DU COEUR|TELETHON|UNICEF|MEDECINS SANS|AIDE ET ACTION|SECOURS (POP|CATH)|GREENPEACE|LA SPA$|SPA DON|SOCIETE PROTECTRICE|WWF|LEETCHI|HELLOASSO|ULULE|DONS? (A|AU|AUX|POUR) ",
      "Cadeaux & dons",
    ],
    // banque
    [
      "COFIDIS|CETELEM|SOFINCO|FRANFINANCE|COFINOGA|FLOA|CARREFOUR BANQUE|YOUNITED|FINANCO|DIAC|ECH(EANCE)? PRET|REMB(OURSEMENT)? PRET|PRET PERSO|CREDIPAR|BPCE FINANCEMENT|CREDIT CONSO",
      "Crédits",
    ],
    [
      "DGFIP|DIRECTION GENERALE DES FINANCES|IMPOT|TRESOR PUBLIC|TAXE (FONCIERE|HABITATION|D)|PRELEVEMENT (SOLIDARITE|SOCIAL)|AMENDE|ANTAI|CONTRIBUTION SOCIALE|CSG|CRDS|(REMBOURSEMENT )?DETTE SOCIALE|SERVANT D.ACOMPTE|NOUVEAU PRELEVEMENT",
      "Impôts",
    ],
    ["BPCE VIE|PREDICA|LIVRET|LDD|PEL |CEL |ASSURANCE VIE|PARTS SOCIALES|DAT |EPARGNE|PLACEMENT|YOMONI|NALO|LINXEA|GOODVEST", "Épargne"],
  ].map(([m, c]) => [W(m), c]);
  const R_PLUS = [
    // sommes reçues
    [
      "ALLOC|CAF |CAF DU|C\\.?A\\.?F|FRANCE TRAVAIL|POLE EMPLOI|CPAM IJ|INDEMNITES? JOURN|MSA |DRFIP|AAH|APL|PRIME D.ACTIVITE",
      "Allocations & indemnités",
    ],
    ["SALAIRE|PAIE |PAYE |REMUNERATION|TRAITEMENT DE|VIR(EMENT)? SAL", "Salaire"],
    ["CARSAT|CNAV|AGIRC|ARRCO|RETRAITE|PENSION|CNRACL|IRCANTEC", "Retraite / pension"],
    [
      "CPAM|AMELI|C\\.?P\\.?A\\.?M|MUTUELLE|BTP PREVOYANCE|HARMONIE|MGEN|REMBOURS|RBT |VINTED|AVOIR|LEBONCOIN|DGFIP|PAYPAL|AMAZON|HOMESERVE",
      "Remboursements & ventes",
    ],
    ["INTERETS? (CREDIT|NET|PAYMENT|BOOK)|DIVIDEND|CASHBACK|SAVEBACK|PARTS SOCIALES|PARRAIN", "Autres revenus"],
    ["REMISE COTIS|REM / COTIS|COTISATION|COMMISSION D.INTERVENTION|FRAIS ", "Frais bancaires"],
    ["DAT |LIVRET|LDD|ASSURANCE VIE", "Épargne"],
  ].map(([m, c]) => [W(m), c]);

  // sous-catégories fournies par certaines banques (Caisse d'Épargne, Banque Populaire, BoursoBank…)
  const SOUS = [
    ["HYPER|SUPERMARCHE|ALIMENTATION|EPICERIE|BOULANGERIE", "Courses"],
    ["RESTAURA|FAST ?FOOD|RESTAURANT", "Restaurants"],
    ["CARBURANT", "Carburant"],
    ["PEAGE|STATIONNEMENT|TRANSPORTS EN COMMUN|TRAINS|TAXI|AVIONS", "Péages, parking, transports"],
    ["ENTRETIEN DE VEHICULE|ENTRETIEN VEHICULE|ENTRETIEN AUTO", "Entretien du véhicule"],
    ["ASSURANCE AUTO|ASSURANCE VEHICULE", "Assurance auto"],
    ["ASSURANCE (HABIT|LOGEMENT)", "Assurance habitation"],
    ["MUTUELLE|COMPLEMENTAIRE", "Mutuelle / prévoyance"],
    ["REMBOURSEMENTS? DE SOINS", "Remboursements & ventes"],
    ["PHARMACIE|MEDICAL|MEDECIN|SANTE|OPTIQUE|DENT", "Médecin / pharmacie"],
    ["INTERNET|TELEPHON", "Internet / téléphone"],
    ["ELECTRICITE|GAZ|ENERGIE", "Électricité / gaz"],
    ["^EAU", "Eau"],
    ["LOYER|TRAITES|CREDIT IMMO", "Loyer / crédit immobilier"],
    ["TRAVAUX|AMEUBLEMENT|BRICOLAGE|JARDIN|MAISON", "Maison & entretien"],
    ["SPORT", "Sport"],
    ["COIFF|SOINS DU CORPS|BEAUTE", "Coiffeur & beauté"],
    ["VETEMENT|CHAUSSURE|HABILLEMENT", "Vêtements"],
    ["ANIMAUX|ANIMAL", "Animaux"],
    ["ENFANT|SCOLAIRE|GARDE|JOUET", "Enfants & famille"],
    ["ABONNEMENT", "Abonnements"],
    ["VOYAGE|HOTEL|HEBERGEMENT|VACANCES$", "Vacances"],
    ["VIDEO|MUSIQUE|JEUX|CINEMA|MUSEE|SORTIE|^BAR|LOISIR|LIVRES|CULTURE", "Sorties & loisirs"],
    ["CADEAU|DONS", "Cadeaux & dons"],
    ["IMPOT|TAXE|AMENDE", "Impôts"],
    ["FRAIS BANC|COTISATION", "Frais bancaires"],
    ["CREDIT CONSO|REMBOURSEMENT D.EMPRUNT", "Crédits"],
    ["EPARGNE|PLACEMENT", "Épargne"],
    ["SALAIRE", "Salaire"],
    ["RETRAITE|PENSION", "Retraite / pension"],
    ["ALLOCATION|AIDES", "Allocations & indemnités"],
    ["RETRAIT", "Retraits d'espèces"],
    ["HIGH.?TECH|ELECTROMENAGER|SHOPPING|POSTE ET COLIS|ACHATS?", "Shopping & équipement"],
  ].map(([m, c]) => [new RegExp(m), c]);
  const MCC = {
    5912: "Médecin / pharmacie",
    8011: "Médecin / pharmacie",
    8021: "Médecin / pharmacie",
    5331: "Courses",
    5411: "Courses",
    5499: "Courses",
    5462: "Courses",
    5451: "Courses",
    5814: "Restaurants",
    5812: "Restaurants",
    5813: "Sorties & loisirs",
    5541: "Carburant",
    5542: "Carburant",
    4784: "Péages, parking, transports",
    4111: "Péages, parking, transports",
    4112: "Péages, parking, transports",
    7523: "Péages, parking, transports",
    5817: "Abonnements",
    5815: "Abonnements",
    4899: "Abonnements",
    5816: "Sorties & loisirs",
    7832: "Sorties & loisirs",
    7230: "Coiffeur & beauté",
    7298: "Coiffeur & beauté",
    7997: "Sport",
    5941: "Sport",
    5651: "Vêtements",
    5691: "Vêtements",
    5661: "Vêtements",
    5995: "Animaux",
    742: "Animaux",
    7011: "Vacances",
    6011: "Retraits d'espèces",
    5200: "Maison & entretien",
    5712: "Maison & entretien",
    7538: "Entretien du véhicule",
    5533: "Entretien du véhicule",
  };
  const TR = {
    BUY: "Épargne",
    SELL: "Épargne",
    PRIVATE_MARKET_BUY: "Épargne",
    PRIVATE_MARKET_SELL: "Épargne",
    INTEREST_PAYMENT: "Autres revenus",
    DIVIDEND: "Autres revenus",
    FINAL_MATURITY: "Épargne",
    BONUS: "Autres revenus",
    BENEFITS_SAVEBACK: "Autres revenus",
    CARD_ORDERING_FEE: "Frais bancaires",
  };

  return { CATS, CLASSER, R, R_PLUS, SOUS, MCC, TR };
})();
if (typeof module !== "undefined") module.exports = Regles;
/* Moteur : lecture des fichiers de banque, doublons, catégories, charges fixes.
   Aucun affichage ici, et aucune donnée personnelle. Les règles de classement sont dans regles.js. */
(function (root) {
  "use strict";
  const { CATS, CLASSER, R, R_PLUS, SOUS, MCC, TR } = root.Regles || require("./regles.js");

  /* ---------- texte ---------- */
  const plat = (s) =>
    String(s == null ? "" : s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’`´]/g, "'")
      .replace(/œ/gi, "oe")
      .toUpperCase()
      .replace(/\s+/g, " ")
      .trim();
  const alnum = (s) => plat(s).replace(/[^A-Z0-9]/g, "");

  /* ---------- nombres, dates ---------- */
  // « -1 234,56 € », « 1,234.56 », « (12,00) » → nombre
  function montant(v) {
    let s = String(v == null ? "" : v)
      .replace(/[\s\u00a0\u202f€$£]|EUR/gi, "")
      .replace(/[−–]/g, "-");
    if (!s) return null;
    let neg = false;
    if (/^\(.*\)$/.test(s)) {
      neg = true;
      s = s.slice(1, -1);
    }
    if (/-$/.test(s)) {
      neg = true;
      s = s.slice(0, -1);
    }
    if (!/^[+-]?[\d.,']+$/.test(s) || !/\d/.test(s)) return null;
    s = s.replace(/'/g, "");
    const v1 = s.lastIndexOf(","),
      p1 = s.lastIndexOf(".");
    if (v1 >= 0 && p1 >= 0) s = v1 > p1 ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
    else if (v1 >= 0) s = s.match(/,/g).length > 1 ? s.replace(/,/g, "") : s.replace(",", ".");
    else if (p1 >= 0 && s.match(/\./g).length > 1) s = s.replace(/\./g, "");
    const n = parseFloat(s);
    return isFinite(n) ? (neg ? -n : n) : null;
  }
  // toutes les écritures courantes d'une date → AAAA-MM-JJ
  function date(v) {
    const s = String(v == null ? "" : v).trim();
    let m, y, mo, j;
    if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) [, y, mo, j] = m;
    else if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4}|\d{2})(?!\d)/))) {
      [, j, mo, y] = m;
      if (y.length === 2) y = "20" + y;
    } else if ((m = s.match(/^(20\d\d)(\d\d)(\d\d)/))) [, y, mo, j] = m;
    else return null;
    if (+mo < 1 || +mo > 12 || +j < 1 || +j > 31 || +y < 1990 || +y > 2100) return null;
    return y + "-" + String(+mo).padStart(2, "0") + "-" + String(+j).padStart(2, "0");
  }
  const r2 = (n) => Math.round(n * 100) / 100;

  /* ---------- fichier → lignes ---------- */
  // octets du fichier → texte (UTF-8 ou Windows)
  function decoder(buf) {
    const b = new Uint8Array(buf);
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b);
    if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b);
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(b).replace(/^\ufeff/, "");
    } catch (e) {
      return new TextDecoder("windows-1252").decode(b);
    }
  }
  // texte CSV → tableau de lignes, guillemets et retours à la ligne compris
  function csv(txt, sep) {
    const out = [];
    let row = [],
      c = "",
      q = false;
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i];
      if (q) {
        if (ch === '"') {
          if (txt[i + 1] === '"') {
            c += '"';
            i++;
          } else q = false;
        } else c += ch;
      } else if (ch === '"' && c.trim() === "") {
        q = true;
        c = "";
      } else if (ch === sep) {
        row.push(c);
        c = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && txt[i + 1] === "\n") i++;
        row.push(c);
        c = "";
        out.push(row);
        row = [];
      } else c += ch;
    }
    if (c !== "" || row.length) {
      row.push(c);
      out.push(row);
    }
    return out.filter((r) => r.some((x) => x.trim() !== ""));
  }
  // devine « ; », « , », tabulation ou « | »
  function separateur(txt) {
    let best = ";",
      bs = -1;
    for (const s of [";", "\t", ",", "|"]) {
      const rows = csv(txt.slice(0, 20000), s).slice(0, 60),
        n = {};
      rows.forEach((r) => {
        if (r.length > 2) n[r.length] = (n[r.length] || 0) + 1;
      });
      const sc = Math.max(0, ...Object.entries(n).map(([k, v]) => v * Math.min(+k, 8)));
      if (sc > bs) {
        bs = sc;
        best = s;
      }
    }
    return best;
  }

  /* ---------- colonnes ---------- */
  const H = {
    // ordre = priorité
    date: [
      /^DATE ?(DE L.|D.|DE )?OP/,
      /^(STARTED|BOOKING|TRANSACTION) DATE/,
      /^DATE$/,
      /^DATE (DE )?(TRANSACTION|COMPTA)/,
      /^COMPLETED DATE/,
      /^DATE/,
    ],
    lib: [
      /^LIBELLE (SIMPLIFIE|COURT)/,
      /^LIBELLE/,
      /^(LABEL|DESCRIPTION|INTITULE|PAYEE|NATURE)/,
      /^(COUNTERPARTY|PARTNER|BENEFICIAIRE|NOM|NAME)/,
      /^(DETAIL|COMMUNICATION|OPERATION)/,
    ],
    det: [/^LIBELLE (DE L.)?OP/, /^INFORMATIONS? COMP/, /^(DETAIL|REFERENCE DE PAIEMENT|PAYMENT REFERENCE)/],
    deb: [/^DEBIT/, /^MONTANT (AU )?DEBIT/, /^SORTIE/, /^PAID OUT/],
    cre: [/^CREDIT/, /^MONTANT (AU )?CREDIT/, /^ENTREE/, /^PAID IN/],
    mon: [/^MONTANT/, /^AMOUNT/, /^SOMME/, /^VALEUR EN EUR/],
    typ: [/^TYPE/],
    sous: [/^SOUS.?CATEG/, /^CATEG/],
    frais: [/^(FEE|FRAIS)/],
    etat: [/^(STATE|STATUT|ETAT)/],
  };
  // reconnaît les colonnes d'après leur en-tête
  function colonnes(h) {
    const n = h.map((x) => plat(x)),
      pris = new Set(),
      o = {};
    for (const k of ["date", "deb", "cre", "mon", "sous", "lib", "det", "typ", "frais", "etat"]) {
      o[k] = -1;
      for (const re of H[k]) {
        const i = n.findIndex((x, j) => !pris.has(j) && re.test(x));
        if (i >= 0) {
          o[k] = i;
          pris.add(i);
          break;
        }
      }
    }
    if (o.lib < 0 && o.det >= 0) {
      o.lib = o.det;
      o.det = -1;
    }
    return o;
  }
  const complet = (c) => c && c.date >= 0 && c.lib >= 0 && (c.mon >= 0 || c.deb >= 0 || c.cre >= 0);

  function deviner(rows) {
    // pas d'en-tête : on regarde le contenu
    const nb = {};
    rows.forEach((r) => {
      if (date(r[0]) || r.some((x) => date(x))) nb[r.length] = (nb[r.length] || 0) + 1;
    });
    const large = +(Object.entries(nb).sort((a, b) => b[1] - a[1])[0] || [0])[0];
    const ech = rows.filter((r) => r.length === large && r.some((x) => date(x))).slice(0, 40);
    if (!ech.length) return null;
    const nc = Math.max(...ech.map((r) => r.length)),
      c = { date: -1, lib: -1, det: -1, deb: -1, cre: -1, mon: -1, typ: -1, sous: -1, frais: -1, etat: -1 };
    let lg = 0;
    for (let i = 0; i < nc; i++) {
      const v = ech.map((r) => (r[i] || "").trim()),
        nn = v.filter(Boolean);
      if (!nn.length) continue;
      const d = nn.filter((x) => date(x)).length / nn.length,
        m = nn.filter((x) => !date(x) && montant(x) != null && /[.,]\d{1,2}\D*$/.test(x)).length / nn.length;
      if (d > 0.8) {
        if (c.date < 0) c.date = i;
      } else if (m > 0.8 && nn.length > ech.length * 0.9) {
        if (c.mon < 0) c.mon = i;
      } else {
        const l = nn.reduce((a, x) => a + (/[A-Za-z]/.test(x) ? x.length : 0), 0) / ech.length;
        if (l > lg) {
          lg = l;
          c.lib = i;
        }
      }
    }
    return complet(c) ? c : null;
  }

  /* ---------- libellés ---------- */
  const PREF = [
    /^(VIR(EMENT)?S?\.?( SEPA)?( INST(ANT(ANE)?)?)?( WERO)?( (RECU|REÇU|EMIS|ÉMIS))?( (DE|VERS|POUR|EN FAVEUR DE|EN VOTRE FAVEUR))?)[ :-]+/i,
    /^(PRLV|PRELEVEMENT|PRÉLÈVEMENT)( EUROPEEN| SEPA)?( (DE|RECU))?( \d{6,})?[ :-]+/i,
    /^(ACHAT|PAIEMENT|FACTURE)S?( PAR)?( CB| CARTE)( DU)?( N°?)?( \d{6}\b| X?\d{4}\b)?( \d{6}\b| \d\d[./]\d\d([./]\d{2,4})?)?[ :*-]*/i,
    /^(CARTE|CB)( X?\d{4})?( \d\d[./]\d\d([./]\d{2,4})?| \d{6})?[ :*-]+/i,
    /^ENVOI WERO /i,
    /^WERO (DE|VERS) /i,
    /^(M|MR|MME|MLLE|MONSIEUR|MADAME)\.? (OU (M|MME)\.? )?/i,
  ];
  // libellé de la banque → libellé lisible
  function propre(l) {
    let s = String(l || "")
      .replace(/\s+/g, " ")
      .trim();
    if (/^X\d{4} /.test(s)) {
      const seg = s.split(" - ");
      s =
        seg.length > 1 && seg[1].trim().length > 2 && seg[1].length < 32 && !/^(CREDIT AGRICOLE|PAYLIB|AUTRE)/.test(plat(seg[1]))
          ? seg[1].trim()
          : seg[0].replace(/^X\d{4} /, "");
    }
    s = s.replace(/ \d\d\/\d\d( \d\dH\d\d)?$/i, "");
    for (let t = 0; t < 2; t++)
      for (const p of PREF) {
        const x = s.replace(p, "");
        if (x.length > 2) s = x;
      }
    s = s
      .replace(/ (CB\*?|CARTE( NUMERO| N°)?) ?[\dX*]{3,}$/i, "")
      .replace(/\s*\b\d\d[./]\d\d[./]\d{2,4}\b/g, "")
      .split(" - ")[0]
      .replace(/ ech\/\d+$/i, "")
      .replace(/[ ;:,*-]+$/, "")
      .trim();
    if (s.length < 3)
      s = String(l || "")
        .replace(/\s+/g, " ")
        .trim();
    if (s === s.toUpperCase())
      s = s
        .toLowerCase()
        .replace(/(^|[\s'’.\-/(*])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase())
        .replace(/\b(Edf|Gmf|Sncf|Caf|Sfr|Cpam|Macif|Maif|Cb|Kfc|Maaf)\b/g, (x) => x.toUpperCase())
        .replace(/ (De|Du|Des|La|Le|Et|Au|Aux|En|D'|L') /g, (x) => x.toLowerCase());
    return s.slice(0, 60);
  }
  // signature d'un marchand : sert à retenir un choix et à repérer ce qui revient
  function signature(l) {
    const t = plat(propre(l))
      .replace(/[^A-Z0-9' ]/g, " ")
      .split(" ")
      .filter((w) => w && !/\d/.test(w) && !["FR", "SAS", "SARL", "SA", "SC", "CB", "EUR", "FRANCE"].includes(w));
    const s = (t.length ? t : plat(l).split(" ")).slice(0, 3).join(" ");
    return s.slice(0, 28);
  }
  // virement, prélèvement, carte, retrait…
  function typeOp(typ, lib, det) {
    const t = plat(typ),
      l = plat(lib + " " + det),
      x = t + " | " + l;
    if (/DEBIT DIFFERE|DIFFEREE?\b.*CARTE|RELEVE (DE )?CARTE|TRANSACTION DIFFEREE/.test(x)) return "differe";
    if (/RETRAIT|DISTRIBUTEUR|\bDAB\b/.test(t) || /^(RETRAIT|RET DAB|DAB )/.test(l)) return "retrait";
    if (/VIR|TRANSFER|CUSTOMER_|TOPUP/.test(t) || /^(VIR|ENVOI WERO)/.test(l)) return "vir";
    if (/PREL|PRLV|DIRECT.?DEBIT/.test(t) || /^(PRLV|PRELEV)/.test(l)) return "prlv";
    if (/CARTE|CARD|\bCB\b|PAIEMENT/.test(t) || /^(CB|CARTE|PAIEMENT|ACHAT|FACTURE CARTE)/.test(l)) return "carte";
    if (/CHEQUE|CHQ/.test(x)) return "cheque";
    if (/FRAIS|COTIS|COMMISSION|INTERET/.test(t)) return "frais";
    return "autre";
  }

  /* ---------- lecture d'un fichier ---------- */
  const BANQUES = [
    ["Crédit Agricole", /LISTE DES OPERATIONS DU COMPTE|CREDIT AGRICOLE/],
    ["BoursoBank", /DATEOP.*DATEVAL|BOURSO/],
    ["Revolut", /STARTED DATE.*COMPLETED DATE/],
    ["N26", /PARTNER (NAME|IBAN)/],
    ["Fortuneo", /FORTUNEO/],
    ["La Banque Postale", /BANQUE POSTALE|MONTANT\(EUROS\)/],
    ["BNP Paribas", /BNP/],
    ["Société Générale", /SOCIETE GENERALE/],
    ["LCL", /\bLCL\b/],
    ["Crédit Mutuel", /CREDIT MUTUEL/],
    ["CIC", /\bCIC\b/],
    ["Banque Populaire", /BANQUE POPULAIRE/],
  ];
  // point d'entrée : un texte de fichier → des opérations
  function lire(txt, nom, map) {
    if (/<OFX>|OFXHEADER|<STMTTRN>/i.test(txt)) return ofx(txt, nom);
    if (/^(PK|%PDF|\{\\rtf|<\?xml|<html)/i.test(txt)) return { err: /^%PDF/.test(txt) ? "pdf" : "format" };
    return lireLignes(csv(txt, separateur(txt)), nom, map);
  }
  /* Un fichier peut contenir plusieurs comptes : soit des blocs à la suite (même en-tête répété), soit une colonne « compte ».
   Renvoie une lecture par compte ; « sec » est le nom du compte pour les suivants. */
  function lireTout(txt, nom) {
    const un = lire(txt, nom);
    if (un.err || !un.brut || un.hi < 0) return [un];
    const R = un.brut,
      ent = plat(R[un.hi].join(";")),
      tetes = [];
    R.forEach((r, i) => {
      if (plat(r.join(";")) === ent) tetes.push(i);
    });
    const fini = (L) => L.filter((x) => x && !x.err).map((x, i) => Object.assign(x, i ? { sec: x.sec } : { sec: "" }));
    if (tetes.length > 1) {
      const L = tetes.map((h, k) => {
        let de = 0;
        if (k) {
          de = h;
          while (de > tetes[k - 1] + 1 && !date(R[de - 1][un.cols.date])) de--;
        }
        let a = tetes[k + 1] || R.length;
        if (k < tetes.length - 1) while (a > h + 1 && !date(R[a - 1][un.cols.date])) a--;
        const av = R.slice(de, h)
            .map((r) => r.join(" ").trim())
            .filter(Boolean),
          t =
            av.find((x) => /COMPTE|LIVRET|LDD|PEL|CEL|EPARGNE|CSL/.test(plat(x)) && !/SOLDE|LISTE DES|TELECHARGEMENT/.test(plat(x))) ||
            "Compte " + (k + 1);
        return Object.assign(lireLignes(R.slice(de, a), nom), {
          sec: t
            .replace(/\s*(carte\s*)?n[°o].*$/i, "")
            .replace(/[\d;]{5,}/g, "")
            .trim()
            .slice(0, 24),
        });
      });
      return fini(L);
    }
    const ic = R[un.hi].findIndex((x) =>
      /^(ACCOUNTLABEL|ACCOUNTNUM|COMPTE|(NUMERO|N°|NOM|LIBELLE) (DE |DU )?COMPTE|PRODUCT|PRODUIT)$/.test(plat(x)),
    );
    if (ic >= 0) {
      const noms = [
        ...new Set(
          R.slice(un.hi + 1)
            .filter((r) => date(r[un.cols.date]))
            .map((r) => (r[ic] || "").trim())
            .filter(Boolean),
        ),
      ];
      if (noms.length > 1 && noms.length <= 8)
        return fini(
          noms.map((n) =>
            Object.assign(lireLignes(R.slice(0, un.hi + 1).concat(R.slice(un.hi + 1).filter((r) => (r[ic] || "").trim() === n)), nom), {
              sec: n.slice(0, 24),
            }),
          ),
        );
    }
    return [un];
  }
  // lit un tableau de lignes ; « map » = colonnes indiquées à la main
  function lireLignes(rows, nom, map) {
    if (!rows.length) return { err: "vide" };
    // en-tête Trade Republic
    let hi = rows.findIndex((r) => r.length >= 8 && plat(r[0]) === "DATETIME" && r.some((x) => plat(x) === "TRANSACTION_ID"));
    if (hi >= 0) return tr(rows, hi);
    let cols = null;
    hi = -1;
    if (map) {
      cols = map.cols;
      hi = map.hi;
    } else {
      for (let i = 0; i < Math.min(rows.length, 40) && !cols; i++) {
        if (rows[i].length < 3 || rows[i].some((x) => date(x))) continue;
        const c = colonnes(rows[i]);
        if (complet(c)) {
          cols = c;
          hi = i;
        }
      }
      if (!cols) cols = deviner(rows);
    }
    if (!cols) return { err: "colonnes", rows: rows.slice(0, 60), brut: rows };
    const tete = plat(
      rows
        .slice(0, hi + 1)
        .map((r) => r.join(" "))
        .join(" ") +
        " " +
        (nom || ""),
    );
    const ce = hi >= 0 && rows[hi].map(plat).includes("LIBELLE SIMPLIFIE") && rows[hi].map(plat).includes("POINTAGE OPERATION");
    const banque = ce ? "Caisse d'Épargne" : (BANQUES.find((b) => b[1].test(tete)) || ["Compte courant"])[0];
    const g = (r, k) => (cols[k] >= 0 ? String(r[cols[k]] == null ? "" : r[cols[k]]).trim() : "");
    const ops = [],
      idv = ce ? rows[hi].findIndex((x) => plat(x) === "DATE DE VALEUR") : -1;
    let ign = 0;
    for (const r of rows.slice(hi + 1)) {
      const d = date(g(r, "date"));
      if (!d) {
        ign++;
        continue;
      }
      let m = null;
      if (cols.mon >= 0) m = montant(g(r, "mon"));
      if (m == null && (cols.deb >= 0 || cols.cre >= 0)) {
        const a = montant(g(r, "deb")),
          b = montant(g(r, "cre"));
        if (a != null || b != null) m = -Math.abs(a || 0) + (b || 0);
      }
      if (m == null || /REVERTED|DECLINED|ANNUL/.test(plat(g(r, "etat")))) {
        ign++;
        continue;
      }
      if (map && map.inv) m = -m;
      const fr = montant(g(r, "frais"));
      if (fr && banque === "Revolut") m -= Math.abs(fr);
      let lib = g(r, "lib"),
        typ = g(r, "typ"),
        det = g(r, "det");
      if (/\n/.test(lib)) {
        const l = lib
          .split(/\r?\n/)
          .map((x) => x.trim())
          .filter(Boolean);
        if (l.length > 1) {
          typ = typ || l[0];
          det = l.slice(1).join(" ");
          lib = l[1];
        } else {
          typ = typ || l[0];
          lib = l[0];
        }
      }
      if (det && /^(CARTE|CB) X?\d+$/i.test(lib)) lib = det;
      if (!lib) lib = det || typ || "Opération";
      if (!r2(m)) continue;
      ops.push({
        d,
        m: r2(m),
        l: propre(lib),
        brut: (lib + " " + det).replace(/\s+/g, " ").trim().slice(0, 160),
        ty: typeOp(typ + (ce ? " " + g(r, "sous").replace(/.*(Transaction differee).*/i, "$1") : ""), lib, det),
        so: g(r, "sous"),
      });
      if (ce && idv >= 0) {
        const v = date(r[idv]);
        if (v && v > d) ops[ops.length - 1].dv = v;
      }
    }
    if (!ops.length) return { err: "colonnes", rows: rows.slice(0, 60), brut: rows };
    const solde = lireSolde(rows, hi, cols);
    const carte = ce && ops.length > 1 && ops.every((o) => o.ty === "carte");
    if (carte) ops.forEach((o) => (o.cd = 1));
    return { banque, ops, ign, cols, hi, rows: rows.slice(0, 60), brut: rows, carte, solde };
  }
  // solde indiqué par la banque : en haut du fichier ou dans une colonne « Solde »
  function lireSolde(rows, hi, cols) {
    if (hi < 0) return null;
    const av = rows.slice(0, hi),
      L = av.filter((r) => /\bSOLDE\b/.test(plat(r.join(" "))));
    if (L.length > 1) return null;
    if (L.length) {
      const t = L[0].join(" "),
        m = (t.replace(/\d\d[./]\d\d[./]\d{2,4}/g, " ").match(/[+-]?\s?\d[\d\s\u00a0\u202f.]*,\d\d(?!\d)/g) || []).pop(),
        dd = (x) => {
          const z = /\d\d[./]\d\d[./]\d{2,4}/.exec(x);
          return z ? date(z[0]) : null;
        };
      const d =
        dd(t) ||
        av
          .map((r) => dd(r.join(" ")))
          .filter(Boolean)
          .sort()
          .pop();
      return m && d ? { d, m: montant(m) } : null;
    }
    const i = rows[hi].findIndex((x) => /^(SOLDE|BALANCE|ACCOUNTBALANCE)/.test(plat(x)));
    if (i < 0) return null;
    const K = rows.slice(hi + 1).filter((r) => date(r[cols.date]) && montant(r[i]) != null);
    if (!K.length) return null;
    const a = date(K[0][cols.date]),
      b = date(K[K.length - 1][cols.date]);
    if (a === b && K.length > 1 && montant(K[0][i]) !== montant(K[K.length - 1][i])) return null;
    const z = a >= b ? K[0] : K[K.length - 1];
    return { d: a >= b ? a : b, m: montant(z[i]) };
  }
  // format Trade Republic
  function tr(rows, hi) {
    const h = rows[hi].map((x) => x.trim()),
      ix = (n) => h.indexOf(n),
      ops = [];
    let ign = 0;
    for (const r of rows.slice(hi + 1)) {
      const g = (n) => (r[ix(n)] || "").trim(),
        d = date(g("date")),
        a = montant(g("amount"));
      if (!d || a == null) {
        ign++;
        continue;
      }
      const m = r2(a + (montant(g("fee")) || 0) + (montant(g("tax")) || 0));
      if (!m) {
        ign++;
        continue;
      }
      const ty = g("type"),
        lib =
          { INTEREST_PAYMENT: "Intérêts", BONUS: "Bonus", BENEFITS_SAVEBACK: "Saveback" }[ty] ||
          g("name") ||
          g("counterparty_name") ||
          g("description") ||
          ty;
      ops.push({
        d,
        m,
        l: propre(lib),
        brut: (lib + " " + g("description")).slice(0, 160),
        ty: /TRANSFER|CUSTOMER_/.test(ty) ? "vir" : /CARD_TRANS/.test(ty) ? "carte" : "autre",
        so: "",
        tr: ty,
        mcc: g("mcc_code"),
        id: g("transaction_id"),
      });
    }
    return ops.length ? { banque: "Trade Republic", ops, ign } : { err: "vide" };
  }
  // format OFX
  function ofx(txt) {
    const ops = [];
    const bk = /<ORG>([^<\r\n]+)/i.exec(txt);
    for (const b of txt.split(/<STMTTRN>/i).slice(1)) {
      const g = (n) => {
        const m = new RegExp("<" + n + ">([^<\\r\\n]*)", "i").exec(b);
        return m ? m[1].trim().replace(/&amp;/g, "&") : "";
      };
      const d = date(g("DTPOSTED")),
        m = montant(g("TRNAMT")),
        lib = g("NAME") || g("MEMO");
      if (!d || !m) continue;
      ops.push({
        d,
        m: r2(m),
        l: propre(lib),
        brut: (lib + " " + g("MEMO")).slice(0, 160),
        ty: typeOp(
          { DIRECTDEBIT: "PRELEV", XFER: "VIR", POS: "CARTE", ATM: "RETRAIT", CHECK: "CHEQUE" }[g("TRNTYPE").toUpperCase()] || "",
          lib,
          g("MEMO"),
        ),
        so: "",
        id: g("FITID"),
      });
    }
    return ops.length
      ? {
          banque: bk ? bk[1].trim() : "Compte courant",
          ops,
          ign: 0,
          solde: ((b) => {
            const m = b && montant((/<BALAMT>([^<\r\n]*)/i.exec(b) || [])[1]),
              d = b && date((/<DTASOF>([^<\r\n]*)/i.exec(b) || [])[1]);
            return m != null && d ? { d, m } : null;
          })(txt.split(/<LEDGERBAL>/i)[1]),
        }
      : { err: "vide" };
  }

  /* ---------- catégorie ---------- */
  // devine la catégorie : choix de la personne, puis règles, puis indications de la banque
  function categorie(o, ctx) {
    ctx = ctx || {};
    const s = o.m < 0 ? -1 : 1,
      L = plat(o.l + " | " + (o.brut || "")),
      sig = signature(o.l);
    const r = (ctx.regles || []).find((x) => x.s === sig && x.g === s);
    if (r) return r.c;
    if (o.ty === "differe") return "Carte à débit différé";
    // virement à son propre nom
    if (ctx.prenom && ctx.nom && (o.ty === "vir" || o.ty === "autre")) {
      const p = plat(ctx.prenom),
        n = plat(ctx.nom),
        court = n.slice(0, Math.max(4, Math.min(6, n.length)));
      const net = " " + plat(o.l).replace(/[^A-Z0-9 ]/g, " ") + " ";
      if (
        net.includes(" " + p + " ") &&
        (net.includes(" " + court) || /BOURSO|TRADE REPUB|CAISSE EPARGNE|REVOLUT|N26|CREDIT AGRI|FORTUNEO|LIVRET|BNP|LCL|NICKEL/.test(net))
      )
        return "Virement entre mes comptes";
    }
    if (o.tr) {
      if (TR[o.tr]) return TR[o.tr];
      if (/TRANSFER|CUSTOMER_/.test(o.tr)) return "Virement entre mes comptes";
    }
    if (o.ty === "retrait") return "Retraits d'espèces";
    if (s > 0) {
      for (const [re, c] of R_PLUS) if (re.test(L)) return c;
      if (/SALAIRE/.test(plat(o.so))) return "Salaire";
      if (/AIDES|ALLOC/.test(plat(o.so))) return "Allocations & indemnités";
      if (o.ty === "carte") return "Remboursements & ventes";
      return CLASSER;
    }
    if (o.ty === "vir") {
      if (/^(CAISSE EPARGNE|BOURSO|TRADE REPUBLIC|REVOLUT|LIVRET)/.test(plat(o.l))) return "Virement entre mes comptes";
      if (/LOYER/.test(L)) return "Loyer / crédit immobilier";
      for (const [re, c] of SOUS) if (/LOYERS|EPARGNE|IMPOT/.test(plat(o.so)) && re.test(plat(o.so))) return c;
      return CLASSER;
    }
    const pl = plat(o.l);
    for (const [re, c] of R) if (re.test(pl)) return c;
    if (o.mcc && MCC[+o.mcc]) return MCC[+o.mcc];
    if (o.so && !/A CATEGORISER|- AUTRE$|^AUTRE/.test(plat(o.so))) for (const [re, c] of SOUS) if (re.test(plat(o.so))) return c;
    if (o.ty !== "carte") for (const [re, c] of R) if (re.test(L)) return c;
    if (/ALIMENTATION - AUTRE/.test(plat(o.so))) return "Courses";
    if (/SANTE - AUTRE/.test(plat(o.so))) return "Médecin / pharmacie";
    if (o.ty === "frais") return "Frais bancaires";
    return CLASSER;
  }

  /* ---------- ajout sans doublon ---------- */
  const cle = (o) => (o.id ? "id:" + o.id : [o.a, o.d, o.m.toFixed(2), alnum(o.l)].join("|"));
  const jours = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  let N = 0;
  const uid = () => Date.now().toString(36) + (N++).toString(36) + Math.random().toString(36).slice(2, 5);
  /* etat.ops est modifié. Renvoie { ajout, doublon, retrouve } */
  function fusion(etat, ops, compte) {
    const connus = {},
      vus = new Set(),
      avant = etat.ops.filter((o) => !o.man);
    avant.forEach((o) => {
      const k = cle(o);
      (connus[k] = connus[k] || []).push(o);
    });
    const main = etat.ops.filter((o) => o.man && o.a !== "Espèces"),
      lie = new Set(),
      neuf = [];
    let ajout = 0,
      doublon = 0,
      retrouve = 0;
    for (const x of ops) {
      const o = Object.assign({}, x, { a: compte, i: uid() }),
        k = cle(o);
      // 1. exactement la même ligne : déjà importée
      if (connus[k] && connus[k].length) {
        const e = connus[k].shift();
        vus.add(e.i);
        doublon++;
        if (o.dv && !e.dv) e.dv = o.dv;
        continue;
      }
      // 2. même montant noté à la main à 5 jours près : on garde la ligne de la banque avec le choix de catégorie
      const c = main
        .filter((z) => !lie.has(z.i) && Math.abs(z.m - o.m) < 0.005 && Math.abs(jours(z.d, o.d)) <= 5)
        .sort((a, b) => Math.abs(jours(a.d, o.d)) - Math.abs(jours(b.d, o.d)))[0];
      if (c) {
        lie.add(c.i);
        o.c = c.c;
        o.v = 1;
        if (c.ap) o.ap = 1;
        if (c.p) o.p = c.p;
        retrouve++;
      } else {
        o.c = categorie(o, etat);
        ajout++;
      }
      neuf.push(o);
    }
    const doutes = douteux(avant, vus, neuf, ops, compte);
    etat.ops = etat.ops.filter((o) => !lie.has(o.i)).concat(neuf);
    internes(etat);
    return { ajout, doublon, retrouve, neuf, doutes };
  }
  /* Même achat sous deux libellés : une ligne connue a disparu du nouveau fichier, alors qu'une ligne du même montant y figure
   à quelques jours près. La ligne actuelle reçoit « dt » (l'ancienne) ; l'appli pose ensuite la question. */
  function douteux(avant, vus, neuf, ops, compte) {
    if (!ops.length || ops[0].id) return 0;
    const min = ops.reduce((a, o) => (o.d < a ? o.d : a), "9"),
      max = ops.reduce((a, o) => (o.d > a ? o.d : a), ""),
      carte = ops.some((o) => o.cd),
      pris = new Set();
    let n = 0;
    const mots = (o) =>
        plat(o.l)
          .split(/[^A-Z0-9]+/)
          .filter((w) => w.length > 3),
      proche = (a, b) => {
        const m = new Set(mots(a));
        return mots(b).some((w) => m.has(w));
      };
    avant
      .filter((z) => z.a === compte && !z.ok && !vus.has(z.i) && !!z.cd === carte && z.d <= max && jours(z.d, min) <= 5)
      .forEach((z) => {
        const dedans = z.d >= min,
          L = neuf.concat(dedans ? avant.filter((o) => vus.has(o.i)) : []);
        const c = L.filter(
          (o) => !pris.has(o.i) && !o.dt && Math.abs(o.m - z.m) < 0.005 && Math.abs(jours(o.d, z.d)) <= 5 && (dedans || proche(o, z)),
        ).sort((a, b) => Math.abs(jours(a.d, z.d)) - Math.abs(jours(b.d, z.d)))[0];
        if (c) {
          pris.add(c.i);
          c.dt = z.i;
          n++;
        }
      });
    return n;
  }
  // virement sortant d'un compte + même somme entrante sur un autre à 3 jours près = virement entre ses comptes
  function internes(etat) {
    const v = etat.ops.filter((o) => o.ty === "vir" && !o.v && o.c === CLASSER),
      pris = new Set();
    v.filter((o) => o.m < 0).forEach((o) => {
      const e = v.find((z) => z.m === -o.m && z.a !== o.a && !pris.has(z.i) && Math.abs(jours(o.d, z.d)) <= 3);
      if (e) {
        pris.add(e.i);
        o.c = e.c = "Virement entre mes comptes";
      }
    });
  }

  /* ---------- mois budgétaire ---------- */
  const addM = (m, k) => {
    let [y, x] = m.split("-").map(Number);
    x += k;
    while (x < 1) {
      x += 12;
      y--;
    }
    while (x > 12) {
      x -= 12;
      y++;
    }
    return y + "-" + String(x).padStart(2, "0");
  };
  // jour où commence le mois de budget dans le mois m : le 31 devient le 30 en avril, le 28 ou le 29 en février
  const debutDans = (m, deb) => Math.min(deb, new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate());
  // mois de budget d'une date, selon le jour où commence le mois (1 à 31)
  function moisDe(d, deb) {
    const m = d.slice(0, 7),
      j = +d.slice(8);
    deb = deb || 1;
    if (deb <= 1) return m;
    if (deb > 15) return j >= debutDans(m, deb) ? addM(m, 1) : m;
    return j >= deb ? m : addM(m, -1);
  }
  // premier et dernier jour d'un mois de budget
  function bornes(mo, deb) {
    deb = deb || 1;
    const a = deb > 15 ? addM(mo, -1) : mo,
      b = addM(a, 1),
      jour = (m) => m + "-" + String(debutDans(m, deb)).padStart(2, "0"),
      de = jour(a);
    const f = new Date(jour(b) + "T12:00:00Z");
    f.setUTCDate(f.getUTCDate() - 1);
    return [de, f.toISOString().slice(0, 10)];
  }

  /* ---------- charges fixes ---------- */
  const med = (a) => {
    const s = [...a].sort((x, y) => x - y);
    return s[Math.floor((s.length - 1) / 2)];
  };
  const VARIABLE = new Set([
    "Courses",
    "Restaurants",
    "Carburant",
    "Retraits d'espèces",
    "Vêtements",
    "Shopping & équipement",
    "Sorties & loisirs",
    "Achats en ligne",
    "Coiffeur & beauté",
    "Virement entre mes comptes",
    "Carte à débit différé",
    "À ignorer",
    "Médecin / pharmacie",
  ]);
  const cleFixe = (o) => (o.c === "Loyer / crédit immobilier" ? "=" + o.c : signature(o.l));
  // repère ce qui revient tous les mois
  function recurrentes(ops) {
    const dern = ops.reduce((a, o) => (o.d > a ? o.d : a), ""),
      g = {};
    ops.forEach((o) => {
      if (o.m < 0 && !o.man && !VARIABLE.has(o.c)) {
        const k = cleFixe(o);
        (g[k] = g[k] || []).push(o);
      }
    });
    const out = [];
    for (const s in g) {
      const L = g[s].sort((a, b) => (a.d < b.d ? -1 : 1)),
        rec = L.filter((o) => jours(o.d, dern) <= 200);
      if (rec.length < 2) continue;
      const ms = new Set(rec.map((o) => o.d.slice(0, 7))),
        prlv = rec.some((o) => o.ty === "prlv");
      if (rec.length < (prlv ? 2 : 3) || rec.length > ms.size * 1.35) continue;
      const ec = rec.slice(1).map((o, i) => jours(rec[i].d, o.d)),
        e = med(ec);
      if (e < 25 || e > 36 || ec.filter((x) => x >= 22 && x <= 40).length < ec.length * 0.6) continue;
      if (jours(rec[rec.length - 1].d, dern) > 42) continue;
      const a = rec.map((o) => -o.m),
        m = med(a);
      if (a.filter((x) => Math.abs(x - m) <= Math.max(2, m * 0.3)).length < a.length * 0.7) continue;
      out.push({
        s,
        nom: s[0] === "=" ? "Loyer" : rec[rec.length - 1].l,
        montant: r2(a[a.length - 1] > 0 && Math.abs(a[a.length - 1] - m) <= m * 0.3 ? a[a.length - 1] : m),
        jour: med(rec.map((o) => +o.d.slice(8))),
        c: rec[rec.length - 1].c,
      });
    }
    return out.sort((x, y) => y.montant - x.montant);
  }

  root.Moteur = {
    CATS,
    CLASSER,
    plat,
    montant,
    date,
    decoder,
    csv,
    lire,
    lireTout,
    lireLignes,
    categorie,
    fusion,
    internes,
    signature,
    propre,
    moisDe,
    bornes,
    addM,
    recurrentes,
    uid,
    jours,
    r2,
    cleFixe,
    colonnes,
    complet,
  };
  if (typeof module !== "undefined") module.exports = root.Moteur;
})(typeof self !== "undefined" ? self : globalThis);

"use strict";

const M = Moteur,
  CL = M.CLASSER;
const GC = { Revenus: "var(--grev)", "Hors budget": "var(--gneu)", [CL]: "var(--gneu)" };
const GBASE = Object.keys(GC),
  GP = [
    "var(--g0)",
    "var(--g1)",
    "var(--g2)",
    "var(--g3)",
    "var(--g4)",
    "var(--g5)",
    "var(--g6)",
    "var(--g7)",
    "var(--g8)",
    "var(--g9)",
    "var(--g10)",
    "var(--g11)",
    "var(--g12)",
    "var(--g13)",
  ]; // couleurs douces, lisibles avec une icône foncée ; les 6 dernières : groupes de départ
const GDEF = ["Logement", "Transport", "Vie courante", "Santé", "Loisirs & achats", "Banque & épargne"];
let GROUPES = GDEF;
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  MAB = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
  JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const $ = (i) => document.getElementById(i);
const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const eur = (v, d = 0) => {
  const z = +v.toFixed(d);
  return (z < 0 ? "−" : "") + Math.abs(z).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }) + "\u00a0€";
};
const sg = (v, d = 0) => (+v.toFixed(d) > 0 ? "+" : "") + eur(v, d);
const cap = (t) => t.replace(/^./, (c) => c.toUpperCase());
const moLab = (m) => MOIS[+m.slice(5) - 1] + " " + m.slice(0, 4),
  moShort = (m) => MAB[+m.slice(5) - 1] + " " + m.slice(2, 4);
const jm = (d) => d.slice(8) + "/" + d.slice(5, 7),
  jma = (d) => jm(d) + "/" + d.slice(0, 4);
const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const auj = () => (E && E.demo ? demoJour() : iso(new Date()));
const ini = (s) =>
  (s || "?")
    .replace(/[^A-Za-zÀ-ÿ ]/g, "")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 2 || /[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase() || "•";
const pl = (n, s, p) => n + " " + (n > 1 ? p || s + "s" : s);
const MOB = () => matchMedia("(max-width:700px)").matches;
const INSTALLE = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/* ---------- état + enregistrement sur l'appareil ---------- */
const neuf = () => ({
  v: 1,
  pret: false,
  prof: { prenom: "", nom: "", debut: 1, coul: 0, ryt: 15, th: 0, gr: 0 },
  cats: M.CATS.map(([n, g, t]) => ({ n, g, t, b: 0 })),
  groupes: GDEF.map((n, i) => ({ n, k: 8 + i })),
  gv: 2,
  alias: [],
  soldes: [],
  env: [],
  vus: [],
  fixes: [],
  regles: [],
  ops: [],
  formats: [],
  imp: "",
  sauv: "",
  demo: false,
});
let E = neuf(),
  DB = null;
const ouvrirDB = () =>
  new Promise((ok, ko) => {
    const r = indexedDB.open("mes-comptes", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
const dbGet = (k) =>
  new Promise((ok, ko) => {
    const r = DB.transaction("kv").objectStore("kv").get(k);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
const dbPut = (k, v) =>
  new Promise((ok, ko) => {
    const t = DB.transaction("kv", "readwrite");
    t.objectStore("kv").put(v, k);
    t.oncomplete = () => ok();
    t.onerror = t.onabort = () => ko(t.error);
  });
let COURS = "",
  PREC = ""; // dernier état enregistré et celui d'avant : c'est ce qui permet d'annuler
// enregistre tout sur l'appareil (IndexedDB)
function garder() {
  const s = JSON.stringify(E);
  if (s !== COURS) {
    PREC = COURS;
    COURS = s;
  }
  if (E.demo) return Promise.resolve();
  if (!DB) {
    toast("Ce navigateur n'enregistre rien : ouvre l'appli hors navigation privée");
    return Promise.resolve();
  }
  return dbPut("etat", s).catch(() => toast("Enregistrement impossible : la mémoire de l'appareil est peut-être pleine"));
}
const ctx = () => ({ regles: E.regles, prenom: E.prof.prenom, nom: E.prof.nom });
const etatFusion = () => Object.assign(E, { prenom: E.prof.prenom, nom: E.prof.nom });

/* ---------- données dérivées ---------- */
let MODE = "mois",
  RA = 0,
  RB = 0,
  SEL = null,
  MLIST = [],
  FILT = { q: "", g: "Tout" },
  CATMODE = "tout",
  TAB = "accueil",
  OPLIM = 200,
  CATI = {},
  OPS = [];
const poser = (o, c) => {
    if (o.src) o.src.c = c;
    o.c = c;
  },
  orig = (n) => (CATI[n] && CATI[n].o) || n;
const estFixe = (o, f) =>
  f.s[0] === "=" ? o.c === f.s.slice(1) : M.signature(o.l) === f.s || (f.man && (M.plat(o.l + " " + (o.brut || "")).includes(M.plat(f.nom)) || (marqueDe(f.nom) && marqueDe(f.nom) === marqueDe(o.l))));
// une catégorie supprimée renvoie vers celle qui l'a remplacée, sinon vers « À classer »
function existe(c) {
  for (let k = 0; k < 20 && !CATI[c]; k++) {
    const a = E.alias.find((x) => x[0] === c);
    if (!a) return CL;
    c = a[1];
  }
  return CATI[c] ? c : CL;
}
const parDefaut = (c, t) => {
  const x = existe(c);
  return x !== CL ? x : (E.cats.find((z) => z.t === t) || { n: CL }).n;
};
// recalcule mois, groupe et type de chaque opération ; à appeler après toute modification
function deriver() {
  CATI = Object.create(null);
  E.cats.forEach((c) => (CATI[c.n] = c));
  E.cats.forEach((c) => {
    if (c.t === "D" && !E.groupes.some((g) => g.n === c.g)) E.groupes.push({ n: c.g, k: 0 });
  });
  E.groupes = E.groupes.filter((g) => E.cats.some((c) => c.g === g.n));
  Object.keys(GC).forEach((k) => {
    if (!GBASE.includes(k)) delete GC[k];
  });
  E.groupes.forEach((g) => (GC[g.n] = GP[g.k] || GP[0]));
  GROUPES = E.groupes.map((g) => g.n);
  if (FILT.g !== "Tout" && !GC[FILT.g]) FILT.g = "Tout";
  E.fixes.forEach((f) => {
    if (!CATI[f.c]) {
      const o = E.ops.find((o) => CATI[o.c] && CATI[o.c].t === "D" && estFixe(o, f));
      if (o) f.c = o.c;
    }
  });
  const der1 = (o) => {
    o.c = existe(o.c);
    const c = CATI[o.c];
    o.mo = M.moisDe(o.d, E.prof.debut);
    o.g = c ? c.g : CL;
    o.t = c ? c.t : o.m < 0 ? "D" : "E";
    o.n = o.t === "D" && E.fixes.some((f) => estFixe(o, f)) ? 1 : 0;
    return o;
  };
  // OPS : ce que l'on compte et affiche. Une opération partagée y devient une ligne par part.
  OPS = [];
  E.ops.forEach((o) => {
    if (o.p && o.p.length > 1) {
      o.p.forEach((q) => {
        q.c = existe(q.c);
        OPS.push(der1(Object.assign({}, o, { m: q.m, c: q.c, p: null, src: q })));
      });
      o.c = o.p[0].c;
      der1(o);
    } else {
      der1(o);
      OPS.push(o);
    }
  });
  const cur = M.moisDe(auj(), E.prof.debut),
    ms = E.ops.map((o) => o.mo),
    mi = ms.reduce((a, m) => (m < a ? m : a), cur),
    ma = ms.reduce((a, m) => (m > a ? m : a), cur);
  MLIST = [];
  for (let m = mi; m <= ma; m = M.addM(m, 1)) MLIST.push(m);
  if (!SEL || !MLIST.includes(SEL)) {
    const der = E.ops.reduce((a, o) => (o.d > a && o.d <= auj() ? o.d : a), "");
    SEL = der && M.jours(der, auj()) > 35 ? M.moisDe(der, E.prof.debut) : cur;
  }
  RB = Math.min(RB, MLIST.length - 1);
  RA = Math.min(RA, RB);
  if (MODE === "mois") {
    RB = MLIST.indexOf(SEL);
    RA = Math.max(0, RB - 2);
  }
  tournerEnv(cur);
}
const moisSel = () => (MODE === "mois" ? [SEL] : MLIST.slice(RA, RB + 1));
// entrées, dépenses, fixes, solde pour un ou plusieurs mois
function stats(ms) {
  const s = new Set([].concat(ms)),
    ops = OPS.filter((o) => s.has(o.mo));
  let ent = 0,
    dep = 0,
    fix = 0,
    sal = 0;
  ops.forEach((o) => {
    if (o.t === "E") {
      ent += o.m;
      if (/^(Salaire|Retraite|Allocations)/.test(orig(o.c))) sal += o.m;
    } else if (o.t === "D") {
      dep -= o.m;
      if (o.n) fix -= o.m;
    }
  });
  return { ops, ent, dep, fix, vari: dep - fix, sal, aut: ent - sal, sol: ent - dep };
}
// opérations sans catégorie, regroupées par marchand
function aClasser() {
  const g = {};
  OPS.forEach((o, i) => {
    if (o.c === CL) {
      const s = M.signature(o.l),
        k = o.src ? "p" + i : (o.m < 0 ? "-" : "+") + s;
      const x = (g[k] = g[k] || { s, g: o.m < 0 ? -1 : 1, ops: [], tot: 0 });
      x.ops.push(o);
      x.tot += o.m;
    }
  });
  return Object.values(g).sort((a, b) => Math.abs(b.tot) - Math.abs(a.tot));
}
// le 31 devient le 30 en avril, le 28 en février…
const jourDu = (m, j) => m + "-" + String(Math.min(j, new Date(+m.slice(0, 4), +m.slice(5), 0).getDate())).padStart(2, "0");
// charges fixes : payée, à venir ou pas vue
function etatFixes(MS) {
  const S = stats(MS),
    per = MS.length > 1,
    t = auj();
  return E.fixes
    .map((f, ix) => {
      const h = S.ops.filter((o) => o.t === "D" && estFixe(o, f)),
        p = -h.reduce((a, o) => a + o.m, 0),
        nm = new Set(h.map((o) => o.mo)).size;
      const [de, fin] = M.bornes(MS[MS.length - 1], E.prof.debut);
      let d = jourDu(de.slice(0, 7), f.jour);
      if (d < de) d = jourDu(M.addM(de.slice(0, 7), 1), f.jour);
      if (d > fin) d = fin;
      const e = Math.abs(p) > 0.005 ? (per && nm < MS.length ? "part" : "ok") : !per && M.jours(t, d) >= -2 ? "wait" : "miss";
      return Object.assign({}, f, { ix, p, nm, e, d, montant: f.montant * MS.length });
    })
    .sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : b.montant - a.montant));
}
// dépense moyenne par catégorie sur les 3 derniers mois complets
function moyennes() {
  // dépense moyenne par catégorie sur les derniers mois complets
  const B = E.ops.filter((o) => !o.man);
  const L = B.length ? B : E.ops;
  if (!L.length) return {};
  const de = L.reduce((a, o) => (o.d < a ? o.d : a), "9"),
    fi = L.reduce((a, o) => (o.d > a ? o.d : a), "");
  let ms = MLIST.filter((m) => {
    const [a, b] = M.bornes(m, E.prof.debut);
    return a >= de && M.jours(fi, b) <= 3;
  }).slice(-3);
  moyennes.ok = ms.length > 0;
  if (!ms.length) ms = MLIST.filter((m) => E.ops.some((o) => o.mo === m)).slice(-2);
  const r = {};
  moyennes.vari = -OPS.filter((o) => o.t === "D" && !o.n && ms.includes(o.mo) && !estAnnuel(o)).reduce((a, o) => a + o.m, 0) / ms.length;
  OPS.forEach((o) => {
    if (o.t === "D" && o.c !== CL && ms.includes(o.mo) && !estAnnuel(o)) r[o.c] = (r[o.c] || 0) - o.m / ms.length;
  });
  return r;
}
// budget proposé d'après les moyennes
function proposer() {
  const a = moyennes(),
    r = {};
  E.fixes.forEach((f) => {
    if (f.c) r[f.c] = (r[f.c] || 0) + f.montant;
  });
  for (const c in a) r[c] = r[c] && a[c] < r[c] * 0.6 ? a[c] : Math.max(r[c] || 0, a[c]);
  for (const c in r) {
    const v = r[c],
      p = v < 100 ? 5 : 10;
    r[c] = v < 1 ? 0 : Math.ceil(v / p - 0.02) * p;
  }
  return r;
}

/* Ce qui est affiché : accueil, budget, opérations, évolution. Un seul écran à la fois. */

/* ---------- petits outils d'affichage ---------- */
// petit message en bas, avec un bouton facultatif
function toast(t, avant, bouton) {
  const e = $("toast"),
    b = bouton || (avant ? ["Annuler", "annuler"] : null);
  e.textContent = t;
  ANNUL = avant || null;
  if (b) {
    const x = document.createElement("button");
    x.textContent = b[0];
    x.dataset.a = b[1];
    e.append(x);
  }
  e.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(
    () => {
      e.classList.remove("on");
      ANNUL = null;
    },
    bouton ? 15000 : avant ? 8000 : 3200,
  );
}
let ANNUL = null;
const DOUX = matchMedia("(prefers-reduced-motion: reduce)");
// fait défiler un nombre jusqu'à sa valeur (sauf si le téléphone demande moins de mouvement)
function anime(el, to, fmt, cle) {
  if (!el) return;
  const de = anime[cle];
  anime[cle] = to;
  if (DOUX.matches || de == null || de === to) return (el.textContent = fmt(to));
  const t0 = performance.now();
  (function f(t) {
    const k = Math.min(1, Math.max(0, (t - t0) / 280)),
      e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(de + (to - de) * e);
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}
const LOGO = '<img src="img/logo.svg" alt="" width="72" height="72">';
const fine = (h) => h.replace(/>([^<]*)</g, (m, t) => ">" + t.replace(/ ([:?!;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0") + "<");
const I = {
  jeu: '<path d="M9 20h6M12 4a3 3 0 0 1 1.6 5.5L15 17H9l1.4-7.5A3 3 0 0 1 12 4z"/>',
  ia: '<path d="M4 5h16v11H11l-4 4v-4H4z"/>',
  xls: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/>',
  aff: '<path d="M12 4a8 8 0 1 0 0 16c1.5 0 2-1 1.5-2.2-.6-1.6.4-2.8 2-2.8H18a2.5 2.5 0 0 0 2.5-2.5C20.5 7.5 16.5 4 12 4zM8 10.5h.01M11.5 8h.01M15.5 9.5h.01"/>',
  bil: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  up: '<path d="M4 16l5-5 4 4 7-8M15 7h5v5"/>',
  neu: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
  sol: '<path d="M4 7.5h14.5A1.5 1.5 0 0 1 20 9v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18V6.5A1.5 1.5 0 0 1 5.5 5H16M16 13.5h.01"/>',
  ann: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  imp: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M4.5 19.5h15"/>',
  sav: '<path d="M12 16V4M7.5 8.5L12 4l4.5 4.5M4.5 19.5h15"/>',
  res: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/>',
  moi: '<circle cx="12" cy="8" r="3.5"/><path d="M5 19.5c1-3.5 3.8-5 7-5s6 1.5 7 5"/>',
  fix: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  bud: '<path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12z"/>',
  cat: '<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1"/>',
  del: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5"/>',
  reg: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  // catégories
  cart: '<path d="M3.5 5H6l2 10h9.5l2-7H7M9 19h.01M17 19h.01"/>',
  fork: '<path d="M7 3.5V10M4.5 3.5V7a2.5 2.5 0 0 0 5 0V3.5M7 10v10.5M16.5 20.5v-17c-2.5 1.5-3.5 5.5-2.5 9.5h2.5"/>',
  fuel: '<path d="M5 20V5.5h8V20M3.5 20h11M5 11h8M13 9.5l4 2V16a1.8 1.8 0 0 0 3.5 0V9.5L18 7"/>',
  home: '<path d="M4 11l8-7 8 7v8.5H4zM10 19.5V14h4v5.5"/>',
  bolt: '<path d="M13 3.5L5.5 13.5H11l-.5 7 7.5-10h-5.5z"/>',
  drop: '<path d="M12 3.5c3 4 6 7 6 10.5a6 6 0 0 1-12 0c0-3.5 3-6.5 6-10.5z"/>',
  wifi: '<path d="M3.5 9.5c5-4.5 12-4.5 17 0M7 13c3-2.6 7-2.6 10 0M12 17h.01"/>',
  shield: '<path d="M12 3.5l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9v-5z"/>',
  tool: '<path d="M14.5 6.5a3.5 3.5 0 0 0 4.5 4.5L11 19a2 2 0 0 1-3-3l8-8a3.5 3.5 0 0 0-1.5-1.5z"/>',
  car: '<path d="M4 16v-4l2-5.5h12l2 5.5v4zM4 12h16M7 16v2.5M17 16v2.5"/>',
  bus: '<path d="M6 4h12a1 1 0 0 1 1 1v12H5V5a1 1 0 0 1 1-1zM5 11h14M8 17v2.5M16 17v2.5M8.5 14h.01M15.5 14h.01"/>',
  cash: '<path d="M4 7.5h16v9H4z"/><circle cx="12" cy="12" r="1.8"/>',
  scis: '<circle cx="6.5" cy="7" r="2.5"/><circle cx="6.5" cy="17" r="2.5"/><path d="M8.6 8.3L19 17M8.6 15.7L19 7"/>',
  shirt: '<path d="M8.5 4.5L3.5 8l2 4 2-1v8.5h9V11l2 1 2-4-5-3.5c-1 2.5-6 2.5-7 0z"/>',
  paw: '<circle cx="7" cy="10" r="1.8"/><circle cx="11" cy="6.5" r="1.8"/><circle cx="15.5" cy="7.5" r="1.8"/><circle cx="18" cy="11.5" r="1.8"/><path d="M8.5 17c0-2.5 2-4.5 4-4.5s4 2 4 4.5c0 1.5-1.5 2-2.5 1.5-1-.4-2-.4-3 0-1 .5-2.5 0-2.5-1.5z"/>',
  kid: '<circle cx="12" cy="6" r="2.5"/><path d="M8 20l1-6-2.5-3M16 20l-1-6 2.5-3M9 12h6"/>',
  cross: '<path d="M9.5 4.5h5v5h5v5h-5v5h-5v-5h-5v-5h5z"/>',
  gym: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>',
  tick: '<path d="M4 7.5h16V10a2 2 0 0 0 0 4v2.5H4V14a2 2 0 0 0 0-4zM14 7.5v9"/>',
  palm: '<path d="M12 20.5V11M12 11c-4.5-4.5-8-1-8 1.5 2.5-2 5.5-2.5 8-1.5zM12 11c4.5-4.5 8-1 8 1.5-2.5-2-5.5-2.5-8-1.5zM12 11c-1-4.5 1.5-7 4.5-6.5-2.5 2-4 4-4.5 6.5z"/>',
  rep: '<path d="M4 6.5h16v10H4zM9 20h6"/>',
  box: '<path d="M4 8l8-4 8 4v8.5l-8 4-8-4zM4 8l8 4 8-4M12 12v8.5"/>',
  bag: '<path d="M5 8h14l-1 12H6zM9 8V6.5a3 3 0 0 1 6 0V8"/>',
  gift: '<path d="M5 11h14v9H5zM4 7.5h16V11H4zM12 7.5V20M12 7.5C9 7.5 8 4 10 4s2 3.5 2 3.5 0-3.5 2-3.5 1 3.5-2 3.5"/>',
  card: '<path d="M3.5 6.5h17v11h-17zM3.5 10h17M7 14.5h4"/>',
  bank: '<path d="M4 9.5L12 5l8 4.5M5.5 10v7M10 10v7M14 10v7M18.5 10v7M4 19.5h16"/>',
  pct: '<path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
  pig: '<path d="M5 11.5a7 5.5 0 0 1 14 0V15l-2 1.5v2.5h-3v-1.5h-4V19H7v-2.5l-2-1.5zM15.5 10.5h.01M10 7.5h4"/>',
  swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  eye: '<path d="M4 4l16 16M10 6.2A9 9 0 0 1 21 12a10 10 0 0 1-2.4 3M6.3 7.6A10 10 0 0 0 3 12c2 4 5.5 6 9 6a8.7 8.7 0 0 0 4-1"/>',
  wal: '<path d="M4 7.5h16v9H4z"/><circle cx="12" cy="12" r="1.8"/>',
  back: '<path d="M9 7L4.5 11.5 9 16M5 11.5h9a5.5 5.5 0 0 1 0 11"/>',
  chev: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  down: '<path d="M6.5 9.5L12 15l5.5-5.5"/>',
  left: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  q: '<path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7v.5M12 17h.01"/>',
};
const svg = (k, s = 20) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || I.cat}</svg>`;
// une icône pour chaque catégorie, d'après son nom
const ICAT = [
  [/SALAIRE|RETRAITE|PENSION|ALLOC|INDEMN|REVENU/, "wal"],
  [/REMBOURS|VENTE/, "back"],
  [/LOYER|IMMOBIL|LOGEMENT/, "home"],
  [/ELECTRIC|GAZ|ENERGIE/, "bolt"],
  [/^EAU/, "drop"],
  [/INTERNET|TELEPHON|MOBILE/, "wifi"],
  [/MUTUELLE|PREVOYANCE|ASSURANCE/, "shield"],
  [/ENTRETIEN DU V|GARAGE/, "tool"],
  [/MAISON|BRICO|ENTRETIEN/, "tool"],
  [/CARBURANT|ESSENCE/, "fuel"],
  [/PEAGE|PARKING|TRANSPORT|TRAIN|BUS/, "bus"],
  [/AUTO|VOITURE|VEHICULE/, "car"],
  [/COURSES|SUPERMARCHE|ALIMENT/, "cart"],
  [/RESTAU|REPAS|CAFE/, "fork"],
  [/RETRAIT|ESPECE/, "cash"],
  [/COIFF|BEAUTE/, "scis"],
  [/VETEMENT|HABIT/, "shirt"],
  [/ANIMAU|CHIEN|CHAT/, "paw"],
  [/ENFANT|FAMILLE|BEBE/, "kid"],
  [/MEDECIN|PHARMA|SANTE|DENTI/, "cross"],
  [/SPORT/, "gym"],
  [/SORTIE|LOISIR|CINE/, "tick"],
  [/VACANCE|VOYAGE/, "palm"],
  [/ABONNEMENT|STREAMING/, "rep"],
  [/EN LIGNE|INTERNET/, "box"],
  [/SHOPPING|EQUIPEMENT|ACHAT/, "bag"],
  [/CADEAU|DON/, "gift"],
  [/DEBIT DIFFERE|CREDIT/, "card"],
  [/IMPOT|TAXE/, "bank"],
  [/FRAIS|BANCAIRE|AGIO/, "pct"],
  [/EPARGNE|LIVRET/, "pig"],
  [/VIREMENT|ENTRE MES/, "swap"],
  [/IGNORER/, "eye"],
];
const icCat = (n) => {
  if (n === CL) return svg("q");
  const p = M.plat(n || ""),
    x = ICAT.find((r) => r[0].test(p));
  return x ? svg(x[1]) : ini(n);
};
// une pastille de couleur avec l'icône de la catégorie
const pastille = (c, g) => (c === CL ? `<span class="r q">${svg("q")}</span>` : `<span class="r" style="--c:${CC(c, g)}">${icCat(c)}</span>`);
const ligneOp = (o, act = true) => {
  const hb = o.t === "H";
  return `<div class="op ${hb ? "hb" : ""}" ${act ? `data-a="op" data-x="${esc(o.i)}" role="button" tabindex="0"` : ""}>${rond(o.l, o.c, o.g)}<span class="n"><b>${esc(o.l)}</b><small>${act === 2 ? "" : jm(o.d) + " · "}${esc(o.c)}${act === 2 ? " · " + esc(o.a) : ""}${o.n ? '<span class="tag">Fixe</span>' : ""}${hb ? '<span class="tag">Hors budget</span>' : ""}</small></span><span class="a num ${o.m > 0 ? "ok" : ""}">${sg(o.m, 2)}</span></div>`;
};
const chev = () => `<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I.chev}</svg>`;

/* ---------- mois ou période ---------- */
let DUR = 1,
  BSUB = "cat";
const DUREES = () => [1, 3, 6, 12].concat(MLIST.length > 12 ? ["tout"] : []);
const labDur = (k) => (k === "tout" ? "Tout" : k === 12 ? "1 an" : k + " mois");
// le nom affiché : « Décembre », « Juil. → déc. »…
function libelle() {
  const MS = moisSel(),
    a = MS[0],
    b = MS[MS.length - 1],
    y = auj().slice(0, 4),
    an = (m) => (m.slice(0, 4) !== y ? " " + m.slice(0, 4) : "");
  if (MS.length < 2) return cap(MOIS[+a.slice(5) - 1]) + an(a);
  return cap(MAB[+a.slice(5) - 1]) + (a.slice(0, 4) !== b.slice(0, 4) ? " " + a.slice(0, 4) : "") + " → " + MAB[+b.slice(5) - 1] + an(b);
}
// ‹ Décembre ›  : les flèches changent de mois, le nom ouvre le choix de la durée
function pp() {
  const MS = moisSel(),
    i0 = MLIST.indexOf(MS[0]),
    i1 = MLIST.indexOf(MS[MS.length - 1]);
  return `<div class="pp"><button class="pv" data-a="pas" data-x="-1" aria-label="${MS.length > 1 ? "Période" : "Mois"} d'avant" ${i0 <= 0 ? "disabled" : ""}>${svg("left", 22)}</button><button class="pl" data-a="perMenu" aria-haspopup="dialog">${libelle()}${svg("down", 16)}</button><button class="pv" data-a="pas" data-x="1" aria-label="${MS.length > 1 ? "Période" : "Mois"} d'après" ${i1 >= MLIST.length - 1 ? "disabled" : ""}>${svg("chev", 22)}</button></div>`;
}
const durees = () =>
  `<div class="durs" role="group" aria-label="Durée">${DUREES()
    .map((k) => `<button class="${DUR === k ? "on" : ""}" data-a="duree" data-x="${k}" aria-pressed="${DUR === k}">${labDur(k)}</button>`)
    .join("")}</div>`;

/* ---------- écran principal ---------- */
// redessine l'écran en cours
function rendre() {
  deriver();
  habiller();
  document.body.dataset.p = TAB; document.body.classList.toggle("nav", rendre.t !== TAB); document.body.classList.toggle("prem", !rendre.t);
  rendre.t = TAB;
  document.querySelectorAll("#tabbar [data-t]").forEach((b) => {
    b.classList.toggle("on", b.dataset.t === TAB);
    b.setAttribute("aria-current", b.dataset.t === TAB ? "page" : "false");
  });
  if (!MLIST.includes(MODE === "mois" ? SEL : MLIST[RB])) DUR = 1;
  if (MODE === "mois") DUR = 1;
  const V = VUES[TAB] || VUES.accueil;
  $("app").innerHTML = TAB === "accueil" ? "" : V() + `<div class="foot">Tes données restent sur cet appareil. Rien n'est envoyé sur internet.</div>`;
  apres();
}
// tout ce qu'il faut savoir sur le mois (ou la période) choisi
function donnees() {
  const MS = moisSel(),
    NM = MS.length,
    PER = MODE === "periode" && NM > 1,
    LAST = MS[NM - 1],
    FIRST = MS[0],
    S = stats(MS),
    t = auj(),
    CUR = M.moisDe(t, E.prof.debut);
  const [, FIN] = M.bornes(LAST, E.prof.debut),
    [DEB] = M.bornes(FIRST, E.prof.debut);
  const avB = E.cats.some((c) => c.t === "D" && c.b > 0),
    bud = E.cats.filter((c) => c.t === "D").map((c) => Object.assign({}, c, { b: (+c.b || 0) * NM + (avB ? annuelsDe(c.n, MS) : 0) }));
  if (S.ops.some((o) => o.c === CL && o.t === "D")) bud.push({ n: CL, g: CL, t: "D", b: 0 });
  const btot = bud.reduce((a, c) => a + c.b, 0),
    AB = btot > 0,
    reste = AB ? btot - S.dep : S.sol;
  const cats = bud
    .map((c) => Object.assign(c, { sp: -S.ops.filter((o) => o.c === c.n && o.t === "D").reduce((a, o) => a + o.m, 0) }))
    .filter((c) => c.b > 0 || Math.abs(c.sp) > 0.005)
    .sort((a, b) => b.sp - a.sp);
  const dpas = AB ? cats.filter((c) => c.n !== CL && c.sp > c.b + 0.5) : [];
  return { MS, NM, PER, LAST, FIRST, S, t, CUR, FIN, DEB, bud, btot, AB, reste, cats, dpas, ICI: !PER && SEL === CUR };
}

/* ---------- accueil ---------- */
function vueAccueil() {
  const D = donnees(),
    { S, AB, reste, btot, PER, NM, ICI, CUR, dpas } = D,
    moi = E.prof.prenom;
  let h = `<section class="hero" id="hero">`;
  const lab = AB ? (reste >= 0 ? (moi ? esc(moi) + ", il te reste" : "Il te reste") : "Budget dépassé de") : PER ? "Solde de la période" : "Solde du mois";
  h += `<div class="lab"><span id="resteL">${lab}</span></div><div class="big num ${reste < 0 && AB ? "ko" : ""}" id="resteN" data-p></div>`;
  // ce qu'on dit sous le grand montant
  let say = "",
    crb = false;
  if (!AB) say = `<button class="chip" data-a="budgetPas">Fixer un budget</button><span>${eur(S.ent)} d'entrées, ${eur(S.dep)} de dépenses</span>`;
  else if (PER) say = `<span>${eur(S.dep)} dépensés sur ${eur(btot)}, en ${NM} mois</span>`;
  else {
    const C = courbe(D);
    crb = C;
    CB.lab = (reste >= 0 ? (moi ? moi + ", il te reste" : "Il te reste") : "Budget dépassé de");
    if (ICI && reste > 0 && C.jr > 0) say = `<span class="chip ${C.ec < 0 ? "bad" : ""}">${eur(Math.abs(C.ec))} ${C.ec < 0 ? "de retard" : "d'avance"}</span><span>${eur(reste / C.jr)} par jour</span>`;
    else if (dpas.length) say = `<button class="chip bad" data-a="depassees">${pl(dpas.length, "catégorie dépassée", "catégories dépassées")}</button>`;
    else say = `<span>${eur(S.dep)} dépensés sur ${eur(btot)}</span>`;
  }
  h += `<div class="say">${say}</div>`;
  h += crb ? crb.svg : `<p class="moy">${PER ? `En moyenne ${eur(S.dep / NM)} dépensés par mois.` : ""}</p>`;
  h += `</section>`;
  h += banniere(D.t);
  // à classer
  const AC = aClasser();
  if (AC.length) {
    const n = AC.reduce((a, x) => a + x.ops.length, 0),
      L = AC.slice(0, 3);
    h += `<button class="carte" data-a="classer"><span class="pile">${L.map((x, k) => `<i style="--c:${["var(--g9)", "var(--g8)", "var(--g11)"][k]}">${k ? "" : n}</i>`).join("")}</span><div><b>${n > 1 ? "Achats" : "Achat"} à classer</b><small>${esc(AC.map((x) => x.ops[0].l).join(", "))}</small></div>${chev()}</button>`;
  }
  if (ICI) h += carteSolde() + cartePasses([CUR]);
  if (!E.ops.length)
    h += `<div class="empty">Rien pour l'instant.<br>Importe le fichier de ta banque ou note une première dépense.</div><div class="row2"><button class="more" data-a="importer">Importer</button><button class="more" data-a="ajouter">Ajouter</button></div><button class="more" data-a="guide">Comment ça marche</button>`;
  // ce qui reste, par catégorie
  // les catégories des prélèvements (loyer…) sont vides dès qu'ils passent : on montre les autres
  const fixC = new Set(E.fixes.map((f) => f.c)),
    T0 = D.cats.filter((c) => c.b > 0 && c.n !== CL).sort((a, b) => b.b - a.b),
    T = (T0.some((c) => !fixC.has(c.n)) ? T0.filter((c) => !fixC.has(c.n)) : T0).slice(0, 6);
  if (T.length)
    h += `<div class="tt"><h2>Ce qui reste</h2><button data-a="bsub" data-x="cat">Tout voir</button></div><div class="mos">${T.map((c, i) => {
      const r = c.b - c.sp,
        v = r <= 0 ? 0 : Math.round((r / c.b) * 100) / 100;
      return `<button class="tu ${r < -0.5 ? "x" : ""} ${v >= (i ? 0.62 : 0.45) ? "pl" : ""}" data-a="cat" data-x="${esc(c.n)}" style="--c:${CC(c.n, c.g)};--v:${v};--i:${i}"><span class="ti">${icCat(c.n)}</span><b class="num" data-p>${r < -0.5 ? "−" + eur(-r) : eur(r)}</b><span>${esc(c.n)}</span></button>`;
    }).join("")}</div>`;
  // à venir
  if (ICI) {
    const av = etatFixes([CUR]).filter((f) => f.e === "wait").slice(0, 6);
    if (av.length)
      h += `<div class="tt"><h2>À venir</h2><button data-a="voirPrel">Tout voir</button></div><div class="avn">${av
        .map((f) => {
          const c = CATI[f.c];
          return `<button class="tk" data-a="fixe" data-x="${f.ix}">${rond(f.nom, f.c, c && c.g)}<small>Le ${+f.d.slice(8)}</small><b>${esc(f.nom)}</b><strong class="num" data-p>${eur(f.montant, f.montant < 100 ? 2 : 0)}</strong></button>`;
        })
        .join("")}</div>`;
  }
  const sv = aSavoir(ICI, CUR);
  if (sv) h += `<div class="tt"><h2>À savoir</h2></div><div class="bloc">${sv}</div>`;
  const rec = S.ops
    .filter((o) => o.t !== "H")
    .sort((a, b) => b.d.localeCompare(a.d))
    .slice(0, 5);
  if (rec.length)
    h += `<div class="tt"><h2>Dernières opérations</h2><button data-a="onglet" data-x="ops">Tout voir</button></div><div class="bloc">${rec.map((o) => ligneOp(o)).join("")}</div>`;
  return h;
}
function banniere(t) {
  const dernD = E.ops.filter((o) => o.ty === "differe").reduce((a, o) => (o.d > a ? o.d : a), ""),
    carteOk = E.ops.some((o) => o.cd),
    bruit = E.ops.length > 15 && !E.demo && (!E.sauv || M.jours(E.sauv, t) > 30);
  return E.demo
    ? `<div class="banner info"><span>Tu regardes un <b>exemple</b>, avec des chiffres inventés.</span><button data-a="finDemo">Commencer</button></div>`
    : dernD && !carteOk
      ? `<div class="banner"><span>Ta carte est à <b>débit différé</b> : importe aussi le fichier de la carte, sinon tes achats n'apparaissent pas.</span><button data-a="importer">Importer</button></div>`
      : E.imp && E.prof.ryt && M.jours(E.imp, t) >= E.prof.ryt
        ? `<div class="banner info"><span>Dernier fichier de la banque ajouté <b>il y a ${M.jours(E.imp, t)} jours</b>.</span><label class="bb">Ajouter le nouveau<input type="file" id="fb" multiple></label></div>`
        : bruit
          ? `<div class="banner"><span>${E.sauv ? "Ta dernière sauvegarde date du <b>" + jma(E.sauv) + "</b>." : "Tes données sont <b>uniquement sur cet appareil</b>. Pense à faire une sauvegarde."}</span><button data-a="sauver">Sauvegarder</button></div>`
          : "";
}
// la courbe de l'accueil : ce qui reste du budget, jour après jour
function courbe(D) {
  const { DEB, FIN, btot, S, t, ICI } = D,
    n = M.jours(DEB, FIN) + 1,
    par = new Array(n).fill(0);
  S.ops.forEach((o) => {
    if (o.t !== "D") return;
    const k = Math.min(n - 1, Math.max(0, M.jours(DEB, o.d)));
    par[k] -= o.m;
  });
  const ti = ICI ? Math.min(n - 1, Math.max(0, M.jours(DEB, t))) : n - 1,
    vals = [btot];
  let c = btot;
  for (let k = 0; k <= ti; k++) vals.push((c -= par[k]));
  // le rythme prévu : les prélèvements à leur date, le reste du budget réparti sur les jours
  const fx = etatFixes(D.MS).map((f) => [Math.max(0, M.jours(DEB, f.d)), f.montant]),
    FX = Math.min(btot, fx.reduce((a, f) => a + f[1], 0)),
    vb = btot - FX,
    prevu = (k) => btot - Math.min(FX, fx.reduce((a, f) => a + (f[0] <= k ? f[1] : 0), 0)) - (vb * (k + 1)) / n;
  const reste = vals[vals.length - 1],
    ideal = prevu(ti),
    W = Math.min(innerWidth, 560),
    H = 170,
    haut = 14,
    bas = 30,
    lo = Math.min(0, ...vals),
    hi = Math.max(btot, ...vals),
    X = (k) => (k / n) * W,
    Y = (v) => haut + ((hi - v) / (hi - lo || 1)) * (H - haut - bas);
  const P = vals.map((v, k) => [X(k), Y(v)]),
    ligne = P.map((p, k) => (k ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(""),
    [xe, ye] = P[P.length - 1],
    base = H - bas + 0.5;
  let s = `<path class="ar" d="${ligne}L${xe.toFixed(1)} ${base}L0 ${base}Z"/>`;
  if (ICI && ti < n - 1 && reste > 0) s += `<path class="fu" d="M${xe.toFixed(1)} ${ye.toFixed(1)}L${W} ${Y(0).toFixed(1)}L${W} ${base}L${xe.toFixed(1)} ${base}Z"/>`;
  s += `<path class="id" d="M0 ${Y(btot).toFixed(1)}${Array.from({ length: n }, (_, k) => "L" + X(k + 1).toFixed(1) + " " + Y(Math.max(lo, prevu(k))).toFixed(1)).join("")}"/><path class="li tr" d="${ligne}"/>`;
  s += `<line class="gu" id="crbG" y1="0" y2="${base}" style="display:none"/><circle class="pt" id="crbP" cx="${xe.toFixed(1)}" cy="${ye.toFixed(1)}" r="7" ${ICI ? "" : 'style="display:none"'}/>`;
  const lab = (x, txt, a) => `<text x="${x}" y="${H - 9}" text-anchor="${a}">${txt}</text>`;
  s += lab(24, +DEB.slice(8), "start") + lab(W - 24, +FIN.slice(8), "end");
  if (ICI && xe > 70 && xe < W - 70) s += lab(xe.toFixed(1), "aujourd'hui", "middle");
  CB = { vals, P, n, DEB, ICI, reste: D.reste, i: P.length - 1 };
  return {
    svg: `<svg class="crb" id="crb" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="slider" tabindex="0" aria-label="Ce qui reste du budget, jour après jour" aria-valuemin="1" aria-valuemax="${P.length - 1}" aria-valuenow="${P.length - 1}" aria-valuetext="${eur(reste)}">${s}</svg>`,
    ec: reste - ideal,
    jr: ICI ? n - 1 - ti + 1 : 0,
  };
}

/* Le curseur de la courbe : on glisse le doigt (ou flèches du clavier) pour lire ce qui restait chaque jour.
   Le grand montant suit, puis tout revient à aujourd'hui peu après avoir lâché. */
let CB = null; // points de la courbe affichée
function curseur(k) {
  const s = $("crb");
  if (!s) return;
  const fin = CB.P.length - 1,
    libre = k == null,
    i = libre ? fin : Math.max(1, Math.min(fin, k)),
    v = libre ? CB.reste : CB.vals[i],
    [x, y] = CB.P[i],
    d = new Date(CB.DEB + "T12:00:00"),
    b = $("resteN"),
    g = $("crbG"),
    p = $("crbP");
  d.setDate(d.getDate() + i - 1);
  const jour = (d.getDate() === 1 ? "1er" : d.getDate()) + " " + MOIS[d.getMonth()];
  CB.i = i;
  p.setAttribute("cx", x);
  p.setAttribute("cy", y);
  p.style.display = libre && !CB.ICI ? "none" : "";
  g.setAttribute("x1", x);
  g.setAttribute("x2", x);
  g.style.display = libre ? "none" : "";
  $("hero").classList.toggle("lit", !libre);
  $("resteL").textContent = libre ? CB.lab : `Le ${jour}, ${v < 0 ? "dépassé de" : "il te restait"}`;
  b.textContent = eur(Math.abs(v));
  b.classList.toggle("ko", v < 0);
  s.setAttribute("aria-valuenow", i);
  s.setAttribute("aria-valuetext", `${jour} : ${v < 0 ? "dépassé de " : ""}${eur(Math.abs(v))}`);
}
function brancherCourbe() {
  const s = $("crb");
  if (!s) return;
  let doigt = null;
  const lire = (e) => {
      const r = s.getBoundingClientRect();
      curseur(Math.round(((e.clientX - r.left) / r.width) * CB.n));
    },
    lacher = (ms) => {
      doigt = null;
      clearTimeout(curseur.t);
      curseur.t = setTimeout(curseur, ms);
    };
  s.onpointerdown = (e) => {
    if (doigt != null || e.button) return;
    doigt = e.pointerId;
    clearTimeout(curseur.t);
    s.setPointerCapture(doigt);
    lire(e);
  };
  s.onpointermove = (e) => e.pointerId === doigt && lire(e);
  s.onpointerup = (e) => e.pointerId === doigt && lacher(2500);
  // le téléphone a pris la main pour faire défiler la page
  s.onpointercancel = (e) => e.pointerId === doigt && lacher(0);
  s.onkeydown = (e) => {
    const pas = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
    if (!pas) return;
    e.preventDefault();
    clearTimeout(curseur.t);
    curseur(CB.i + pas);
  };
  s.onblur = () => doigt == null && lacher(0);
}

/* ---------- budget ---------- */
function vueBudget() {
  const D = donnees(),
    { S, AB, btot, cats, dpas, MS, NM, PER } = D;
  const k = ["mois", "cat", "prel"].indexOf(BSUB);
  let h = `<div class="titre"><h1>Mon budget</h1><button class="ib" data-a="onglet" data-x="accueil" aria-label="Revenir à la ville">${FERMX}</button></div>${pp()}
  <div class="seg2" role="tablist">${[
    ["mois", "Ton mois"],
    ["cat", "Catégories"],
    ["prel", "Prélèvements"],
  ]
    .map(([x, l]) => `<button role="tab" class="${BSUB === x ? "on" : ""}" aria-selected="${BSUB === x}" data-a="bsub" data-x="${x}">${l}</button>`)
    .join("")}<i class="th" style="transform:translateX(${k * 100}%)"></i></div>`;
  if (BSUB === "prel") return h + vuePrel(MS, PER, NM);
  if (BSUB === "mois") return h + vueAccueil();
  if (!AB)
    h += `<button class="carte" style="margin-top:18px" data-a="budgetPas"><span class="r" style="--c:var(--grev)">${svg("bud")}</span><div><b>Créer mon budget pas à pas</b><small>8 questions, tu vois tout de suite ce qu'il reste</small></div>${chev()}</button>`;
  h += roue(D);
  h += `<div class="tt" style="padding-top:18px"><div class="tabs"><button class="${CATMODE === "tout" ? "on" : ""}" data-a="catmode" data-x="tout">Toutes</button><button class="${CATMODE === "over" ? "on" : ""}" data-a="catmode" data-x="over">Dépassées${dpas.length ? " (" + dpas.length + ")" : ""}</button></div></div>`;
  const lst = CATMODE === "over" ? dpas : cats;
  let i = 0;
  const lignes = (L) =>
    L.map((c) => {
      const p = c.b > 0 ? c.sp / c.b : 0,
        r = c.b - c.sp,
        nob = c.b <= 0;
      return `<button class="ca" data-a="${c.n === CL ? "classer" : "cat"}" data-x="${esc(c.n)}" style="--i:${i++};--c:${CC(c.n, c.g)}">${pastille(c.n, c.g)}<b>${esc(c.n)}</b><strong class="num ${!nob && r < -0.5 ? "ko" : ""}" data-p>${nob ? eur(c.sp) : r < -0.5 ? "+" + eur(-r) : eur(r)}</strong>${nob ? `<span class="s2">${c.n === CL ? "à classer" : "sans budget"}</span>` : `<span class="bar ${p > 1 ? "x" : ""}"><i data-w="${Math.min(100, Math.max(0, (1 - p) * 100))}"></i></span><span class="s2">${r < -0.5 ? "de trop, " : ""}${eur(c.sp)} dépensés sur ${eur(c.b)}</span>`}</button>`;
    }).join("");
  if (!lst.length) h += `<div class="empty">${CATMODE === "over" ? "Aucune catégorie dépassée" : "Aucune dépense " + (PER ? "sur la période" : "ce mois-ci")}</div>`;
  else
    GROUPES.concat(CL).forEach((g) => {
      const L = lst.filter((c) => c.g === g);
      if (!L.length) return;
      const b = L.reduce((a, c) => a + c.b, 0),
        sp = L.reduce((a, c) => a + c.sp, 0);
      h += `<div class="gh"><span>${esc(g)}</span><span class="num" data-p>${b > 0 ? (b - sp >= 0 ? eur(b - sp) + " restants" : eur(sp - b) + " de trop") : eur(sp)}</span></div>${lignes(L)}`;
    });
  h += `<button class="more" style="margin-top:14px" data-a="budgetPas">${svg("bud", 18)}Refaire mon budget pas à pas</button><div class="row2"><button class="more" data-a="budgets">Les budgets</button><button class="more" data-a="gerer">Catégories</button></div>`;
  const gros = S.ops
    .filter((o) => o.t === "D" && !o.n && o.m < 0)
    .sort((a, b) => a.m - b.m)
    .slice(0, 5);
  if (gros.length) h += `<div class="tt"><h2>Plus grosses dépenses</h2></div><div class="bloc">${gros.map((o) => ligneOp(o)).join("")}</div>`;
  return h;
}
/* La roue des dépenses : une part par catégorie, rangées par groupe.
   On touche une part, ou on passe de l'une à l'autre avec les flèches (utile pour les très petites parts). */
let ROUE = null, // catégorie choisie
  RP = [], // parts de la roue
  RT = ""; // ce qui s'affiche au milieu sans choix
const RR = 92; // rayon de l'anneau
function roue(D) {
  const C = 2 * Math.PI * RR,
    L = GROUPES.concat(CL).flatMap((g) => D.cats.filter((c) => c.g === g && c.sp > 0.005).map((c, k) => ({ n: c.n, g, v: c.sp, k }))),
    tot = L.reduce((a, x) => a + x.v, 0) || 1;
  let ac = 0;
  RP = L.map((x) => {
    const p = Object.assign(x, { p: x.v / tot, a: ac });
    ac += p.p;
    return p;
  });
  if (!RP.some((x) => x.n === ROUE)) ROUE = null;
  RT = `<b class="num" data-p>${eur(D.S.dep)}</b><small>${D.AB ? "sur " + eur(D.btot) : "dépensés"}</small>`;
  const arcs = RP.map((x, i) => {
    const l = x.p * C,
      t = CQV[x.n] || (x.k % 2 ? `color-mix(in srgb, ${GC[x.g]} 68%, var(--bg))` : GC[x.g]);
    return `<circle class="${ROUE ? (x.n === ROUE ? "on" : "off") : ""}" data-i="${i}" cx="110" cy="110" r="${RR}" fill="none" style="stroke:${t}" stroke-dasharray="${Math.max(1.5, l - (RP.length > 1 ? 3 : 0)).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-x.a * C).toFixed(1)}"/>`;
  }).join("");
  const fl = (k, i, l) => `<button class="ib" data-a="rouePas" data-x="${k}" aria-label="${l}" ${RP.length ? "" : "disabled"}>${svg(i, 22)}</button>`;
  return `<div class="roue">${fl(-1, "left", "Catégorie d'avant")}<div class="donut" id="roue"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="${RR}" fill="none" style="stroke:var(--card2)"/>${arcs}</svg><button class="c" id="roueC" data-a="roueVoir" aria-live="polite" ${ROUE ? "" : "disabled"}>${roueMilieu()}</button></div>${fl(1, "chev", "Catégorie d'après")}</div>`;
}
function roueMilieu() {
  const x = RP.find((x) => x.n === ROUE);
  if (!x) return RT;
  const p = x.p * 100;
  return `<span>${esc(x.n)}</span><b class="num" data-p>${eur(x.v)}</b><small>${p < 1 ? "moins de 1" : Math.round(p)} %, ${x.n === CL ? "classer" : "voir"}</small>`;
}
// change la part choisie sans redessiner tout l'écran
function roueChoix(n) {
  ROUE = n;
  document.querySelectorAll("#roue circle[data-i]").forEach((c) => {
    const on = RP[+c.dataset.i].n === n;
    c.classList.toggle("on", !!n && on);
    c.classList.toggle("off", !!n && !on);
  });
  $("roueC").innerHTML = roueMilieu();
  $("roueC").disabled = !n;
}
// part sous le doigt : on se fie à l'angle, la zone de toucher est plus large que l'anneau
function roueToucher(e) {
  const r = $("roue").getBoundingClientRect(),
    u = 220 / r.width,
    x = (e.clientX - r.left) * u - 110,
    y = (e.clientY - r.top) * u - 110;
  if (Math.hypot(x, y) < 66 || Math.hypot(x, y) > 118 || !RP.length) return;
  const a = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1,
    p = RP.find((z) => a >= z.a && a < z.a + z.p) || RP[RP.length - 1];
  roueChoix(p.n === ROUE ? null : p.n);
}
// prélèvements : payés, à venir, pas vus
function vuePrel(MS, PER, NM) {
  const fx = etatFixes(MS),
    pas = fx.reduce((a, f) => a + f.p, 0),
    av = fx.filter((f) => f.e === "wait" || f.e === "miss").reduce((a, f) => a + f.montant, 0);
  let h = `<div class="duo3"><div><span>Passés</span><b class="num" data-p>${eur(pas)}</b></div><div><span>${PER ? "Pas vus" : "À venir"}</span><b class="num" data-p>${eur(av)}</b></div></div>`;
  h += cartePasses(MS);
  if (!PER && fx.length) h += calend(calMois(MS[0]), ...M.bornes(MS[0], E.prof.debut), 1);
  h += fx.length
    ? `<div class="bloc" style="margin-top:10px">${fx
        .map(
          (f) =>
            `<button class="fx" data-a="fixe" data-x="${f.ix}"><span class="fxr">${rond(f.nom, f.c, (CATI[f.c] || {}).g)}<em class="st ${f.e === "part" ? "miss" : f.e}">${f.e === "ok" ? svg("ok", 13) : f.e === "wait" ? svg("ann", 12) : "!"}</em></span><span class="n"><b>${esc(f.nom)}</b><small>${PER ? `passé ${f.nm} mois sur ${NM}` : f.e === "ok" ? "payé" : f.e === "wait" ? "prévu le " + +f.d.slice(8) + " " + MOIS[+f.d.slice(5, 7) - 1] : "pas vu ce mois-ci"}</small></span><span class="a num" data-p>${eur(f.e === "ok" || f.e === "part" ? f.p : f.montant, 2)}</span></button>`,
        )
        .join("")}</div>`
    : '<div class="empty">Loyer, électricité, téléphone… ajoute ce qui revient tous les mois.</div>';
  return h + `<div class="row2" style="margin-top:14px"><button class="more" data-a="chercherFixes">Les repérer</button><button class="more" data-a="fixe" data-x="-1">${svg("plus", 18)}Ajouter</button></div>`;
}

/* ---------- opérations ---------- */
function vueOps() {
  return `<div class="titre"><h1>Achats</h1><button class="ib" data-a="importer" aria-label="Importer le fichier de la banque">${svg("imp", 21)}</button></div>${pp()}<div class="prz"><input class="search" id="q" type="search" enterkeyhint="search" placeholder="Chercher" aria-label="Chercher une opération" value="${esc(FILT.q)}" autocomplete="off"></div><div class="gchips">${["Tout", "Revenus", ...GROUPES, CL, "Hors budget"].map((g) => `<button class="gchip ${FILT.g === g ? "on" : ""}" data-a="filtre" data-x="${esc(g)}" aria-pressed="${FILT.g === g}">${g !== "Tout" ? `<i style="background:${GC[g]}"></i>` : ""}${esc(g)}</button>`).join("")}</div><div class="opsN" id="opsN"></div><div class="bloc" id="opsL"></div>`;
}
// liste des opérations, avec recherche et filtre
function listeOps() {
  if (!$("opsL")) return;
  const q = M.plat(FILT.q),
    s = new Set(moisSel()),
    L = OPS.filter(
      (o) =>
        (q ? true : s.has(o.mo)) &&
        (FILT.g === "Tout" || o.g === FILT.g) &&
        (!q || M.plat(o.l + " " + o.c + " " + o.a + " " + (o.brut || "")).includes(q)),
    ).sort((a, b) => b.d.localeCompare(a.d) || a.m - b.m);
  $("opsN").textContent = pl(L.length, "opération") + (q ? ", tous les mois" : "");
  let h = "",
    cur = "";
  L.slice(0, OPLIM).forEach((o) => {
    if (o.d !== cur) {
      cur = o.d;
      const d = new Date(cur + "T12:00:00"),
        tot = L.filter((x) => x.d === cur && x.t !== "H").reduce((a, x) => a + x.m, 0);
      h += `<div class="day"><span>${JOURS[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()]}${q ? " " + d.getFullYear() : ""}</span><span class="num">${tot ? sg(tot, 2) : ""}</span></div>`;
    }
    h += ligneOp(o, 2);
  });
  if (L.length > OPLIM) h += `<button class="more" data-a="plus">Afficher plus (${L.length - OPLIM})</button>`;
  $("opsL").innerHTML = h || '<div class="empty">Aucune opération</div>';
}

/* ---------- évolution ---------- */
function vueEvol() {
  const D = donnees(),
    { S, MS, NM, PER, LAST } = D;
  const mois = [];
  for (let k = Math.max(NM, 12) - 1; k >= 0; k--) mois.push(M.addM(LAST, -k));
  const st = mois.map((m) => Object.assign({ m }, stats(m))),
    mx = Math.max(1, ...st.map((x) => x.dep));
  let h = `<section class="hero evo"><div class="titre"><h1>Bilan</h1></div>${durees()}<div class="hbar" style="margin-top:8px">${pp()}</div>
    <div class="k">${PER ? "Dépensé en " + NM + " mois" : "Dépensé en " + MOIS[+LAST.slice(5) - 1]}</div><div class="big num" id="depN" data-p></div>
    <div class="d" data-p>${PER ? eur(S.dep / NM) + " par mois en moyenne" : S.ent ? "pour " + eur(S.ent) + " d'entrées" : ""}</div>
    <div class="col" role="group" aria-label="Dépenses par mois">${st
      .map(
        (x, i) =>
          `<button class="${MS.includes(x.m) ? "on" : ""}" data-a="choisir" data-x="${x.m}" aria-label="${cap(moLab(x.m))} : ${eur(x.dep)} dépensés" style="--i:${i}"><i style="height:${Math.max(4, (x.dep / mx) * 118).toFixed(0)}px;--i:${i}"></i><span>${MAB[+x.m.slice(5) - 1].slice(0, 1).toUpperCase()}</span></button>`,
      )
      .join("")}</div>
    <p class="hint">${PER ? "Touche un mois : la période se termine sur ce mois." : "Touche un mois pour le voir."}</p></section>`;
  h += `<div class="trio"><div><span>Entrées</span><b class="num ok" data-p>${eur(S.ent)}</b><small data-p>dont ${eur(S.sal)} régulières</small></div><div><span>Dépenses</span><b class="num" data-p>${eur(S.dep)}</b><small data-p>dont ${eur(S.fix)} de charges fixes</small></div><div><span>${S.sol >= 0 ? "Gardé" : "Dépensé en plus des entrées"}</span><b class="num ${S.sol >= 0 ? "ok" : "ko"}" data-p>${eur(Math.abs(S.sol))}</b><small>${S.ent > 0 ? (S.sol >= 0 ? Math.round((S.sol / S.ent) * 100) + " % des entrées" : "les dépenses dépassent les entrées") : "aucune entrée notée"}</small></div></div>`;
  h += bref(S, D.cats, D.dpas, etatFixes(MS), PER, NM, D.FIRST, D.CUR, D.FIN, D.t);
  if (S.dep > 0.5) h += `<div class="tt"><h2>Où part ton argent</h2></div><div class="flx" id="flx"></div>`;
  h += `<div class="tt"><h2>Entrées et dépenses</h2></div><div class="clg"><span><i style="background:var(--green)"></i>Entrées</span><span><i style="background:var(--red)"></i>Dépenses</span><span><i style="background:var(--txt);border-radius:50%"></i>Solde</span></div><div class="ch" id="ch"></div><button class="more" data-a="bilan">${svg("bil", 18)}Bilan de ${MOIS[+moisBilan().slice(5) - 1]}</button>`;
  vueEvol.st = st;
  return h;
}
// « En bref »
function bref(S, cats, dpas, fx, PER, NM, FIRST, CUR, FIN, t) {
  if (!S.ops.length) return "";
  const prev = [];
  for (let k = NM; k >= 1; k--) prev.push(M.addM(FIRST, -k));
  const cours = !PER && SEL === CUR,
    [pd] = M.bornes(prev[0], E.prof.debut),
    [cd] = M.bornes(FIRST, E.prof.debut),
    J = M.jours(cd, t);
  let P = stats(prev);
  if (cours) {
    const o = P.ops.filter((x) => x.t === "D" && M.jours(pd, x.d) <= J);
    P = { dep: -o.reduce((a, x) => a + x.m, 0) };
  } // mois en cours : comparé au même nombre de jours
  const dv = P.dep > 0 ? (S.dep - P.dep) / P.dep : null,
    w = dpas.slice().sort((a, b) => b.sp - b.b - (a.sp - a.b))[0],
    nx = cours ? fx.find((f) => f.e === "wait") : null;
  const c = (k, v, s, a = "") => `<${a ? "button" : "div"} class="ins" ${a}><div class="k">${k}</div><div class="v num" data-p>${v}</div><small>${s}</small></${a ? "button" : "div"}>`;
  return (
    `<div class="tt"><h2>En bref</h2></div><div class="insights">` +
    (dv == null
      ? c("Dépenses", eur(S.dep), "premier mois suivi")
      : c(
          "Par rapport à " + (PER ? "la période d'avant" : MOIS[+prev[0].slice(5) - 1]),
          `<span class="${dv > 0 ? "ko" : "ok"}">${dv > 0 ? "+" : "−"}${Math.abs(Math.round(dv * 100))} %</span>`,
          "contre " + eur(P.dep),
        )) +
    (w ? c("Plus gros dépassement", `<span class="ko">+${eur(w.sp - w.b)}</span>`, esc(w.n), 'data-a="depassees"') : c("Dépassements", '<span class="ok">Aucun</span>', "budget tenu")) +
    (nx
      ? c("Prochain prélèvement", eur(nx.montant, nx.montant < 100 ? 2 : 0), esc(nx.nom) + ", le " + +nx.d.slice(8), 'data-a="voirPrel"')
      : c("Prélèvements", fx.filter((f) => f.p).length + " sur " + fx.length, "passés", 'data-a="voirPrel"')) +
    c(
      "Par jour",
      eur(S.dep / Math.max(1, cours ? J + 1 : M.jours(cd, FIN) + 1)),
      "en moyenne",
    ) +
    "</div>"
  );
}
// graphique : entrées, dépenses et solde par mois
function graphe(st, MS) {
  const el = $("ch");
  if (!el || !st) return;
  const W = el.clientWidth - 20 || innerWidth - 64,
    H = 220,
    g = 40,
    bas = 24,
    hh = H - bas - 8;
  if (W < 60) return;
  let mx = Math.max(100, ...st.map((x) => Math.max(x.ent, x.dep))),
    mn = Math.min(0, ...st.map((x) => Math.min(x.sol, x.ent, x.dep)));
  const pas = (() => {
    const r = (mx - mn) / 4,
      p = Math.pow(10, Math.floor(Math.log10(r)));
    return [1, 2, 2.5, 5, 10].map((k) => k * p).find((k) => k >= r);
  })();
  mx = Math.ceil(mx / pas) * pas;
  mn = Math.floor(mn / pas) * pas;
  const Y = (v) => 8 + ((mx - v) / (mx - mn)) * hh,
    cw = (W - g) / st.length,
    bw = Math.min(12, cw * 0.3),
    X = (i) => g + cw * (i + 0.5);
  let s = "";
  for (let v = mn; v <= mx + 0.1; v += pas)
    s += `<line x1="${g}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:rgba(var(--n),${Math.abs(v) < 0.1 ? 0.2 : 0.07})"/><text x="${g - 8}" y="${Y(v) + 4}" text-anchor="end">${Math.abs(v) >= 1000 ? (v / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " k" : Math.round(v)}</text>`;
  const barre = (x, v, c, op) => {
    const h = Math.abs(Y(0) - Y(v));
    return h < 0.5 ? "" : `<rect x="${x}" y="${Math.min(Y(0), Y(v))}" width="${bw}" height="${h}" rx="${Math.min(4, bw / 2, h / 2)}" style="fill:${c}" opacity="${op}"/>`;
  };
  st.forEach((x, i) => {
    const on = MS.includes(x.m) ? 1 : 0.4;
    s += barre(X(i) - bw - 1, x.ent, "var(--green)", on) + barre(X(i) + 1, x.dep, "var(--red)", on);
    if (cw > 30 || (st.length - 1 - i) % Math.ceil(30 / cw) === 0)
      s += `<text x="${X(i)}" y="${H - 4}" text-anchor="middle" ${on === 1 ? 'style="fill:var(--txt)"' : ""}>${MAB[+x.m.slice(5) - 1].slice(0, cw > 44 ? 4 : 1)}</text>`;
  });
  const P = st.map((x, i) => (x.ops.length ? [X(i), Y(x.sol), x] : null)).filter(Boolean);
  if (P.length)
    s +=
      `<polyline points="${P.map((p) => p[0] + "," + p[1]).join(" ")}" fill="none" style="stroke:var(--txt)" stroke-width="2.5" stroke-linejoin="round"/>` +
      P.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${MS.includes(p[2].m) ? 5 : 3}" style="fill:var(--card2);stroke:var(--txt)" stroke-width="2"/>`).join("");
  st.forEach(
    (x, i) =>
      (s += `<rect class="hit" x="${X(i) - cw / 2}" y="0" width="${cw}" height="${H}" data-a="choisir" data-x="${x.m}"><title>${cap(moLab(x.m))} : entrées ${eur(x.ent)}, dépenses ${eur(x.dep)}, solde ${sg(x.sol)}</title></rect>`),
  );
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Entrées, dépenses et solde par mois">${s}</svg>`;
}

/* ---------- après chaque dessin ---------- */
function apres() {
  if ($("fb")) $("fb").onchange = (e) => lireFichiers([...e.target.files]);
  if ($("q"))
    $("q").oninput = (e) => {
      FILT.q = e.target.value;
      listeOps();
    };
  listeOps();
  brancherCourbe();
  if (TAB === "evol") {
    graphe(vueEvol.st, moisSel());
    dessinerFlux();
  }
  const D = $("resteN") || TAB === "evol" ? donnees() : null;
  if ($("resteN")) anime($("resteN"), D.AB ? Math.abs(D.reste) : D.reste, (v) => (D.AB ? eur(v) : sg(v)), "reste");
  if (TAB === "evol") anime($("depN"), D.S.dep, (v) => eur(v), "dep");
  document.querySelectorAll("[data-w]").forEach((b) => (b.style.transform = `translateX(${b.dataset.w - 100}%)`));
  const g = document.querySelector(".gchips .on");
  if (g && g.offsetLeft > innerWidth - 120) g.parentNode.scrollLeft = g.offsetLeft - 20;
}

/* ---------- choix de la période ---------- */
function menuPeriode(par) {
  const p = $("pop"),
    r = par.getBoundingClientRect();
  p.innerHTML = `<h2>Combien de mois ?</h2>${durees()}<p class="hint">Avec les flèches ‹ et ›, tu passes au ${DUR === 1 ? "mois" : "groupe de mois"} d'avant ou d'après.</p>`;
  p.style.top = Math.min(r.bottom + 10, innerHeight - 220) + "px";
  p.style.transformOrigin = `${r.left + r.width / 2 - 14}px -10px`;
  p.classList.add("on");
  $("voile").classList.add("on");
  menuPeriode.par = par;
  const b = p.querySelector(".on");
  if (b) b.focus();
}
function fermePeriode() {
  $("pop").classList.remove("on");
  $("voile").classList.remove("on");
}

/* Les fenêtres du bas : ajouter, modifier, classer une opération. */

/* ---------- feuilles (fenêtres du bas) ---------- */
let OUV = false,
  FERM = null;
// ouvre une fenêtre du bas ; « fin » est appelé à la fermeture
function feuille(h, fin) {
  $("toast").classList.remove("on");
  fermePeriode();
  $("mod").innerHTML = fine(h);
  $("ov").classList.add("on");
  document.documentElement.classList.add("feu");
  $("mod").scrollTop = 0;
  FERM = fin || null;
  if (!OUV) {
    OUV = true;
    try {
      if (window === top) history.pushState({ f: 1 }, "");
    } catch (e) {}
  }
}
function cacher() {
  OUV = false;
  const ov = $("ov");
  document.documentElement.classList.remove("feu");
  // la fenêtre redescend un peu plus vite qu'elle n'est montée ; rouvrir pendant ce temps reprend où elle en est
  ov.classList.remove("on");
  document.activeElement && document.activeElement.blur();
  const f = FERM;
  FERM = null;
  if (f) f();
}
function fermer() {
  if (!OUV) return;
  const h = history.state && history.state.f;
  cacher();
  if (h) {
    RETOUR = true;
    history.back();
  }
}
let RETOUR = false;
addEventListener("popstate", () => {
  if (RETOUR) {
    RETOUR = false;
    return;
  }
  if (OUV) cacher();
});
const ok = (msg, definitif) => {
  garder();
  const p = PREC;
  fermer();
  rendre();
  if (msg) toast(msg, definitif ? null : p);
};

const ordreG = (s, vir) =>
  vir
    ? ["Hors budget", ...(s > 0 ? ["Revenus", ...GROUPES] : GROUPES)]
    : s > 0
      ? ["Revenus", "Hors budget", ...GROUPES]
      : [...GROUPES, "Hors budget"];
const grille = (s, sel, act = "gc", vir, sauf) =>
  ordreG(s, vir)
    .map((g) => {
      const L = E.cats.filter((c) => c.g === g && c.n !== "Carte à débit différé" && c.n !== sauf);
      return L.length
        ? `<div class="cg"><h4>${esc(g)}</h4><div>${L.map((c) => `<button class="cc ${c.n === sel ? "on" : ""}" data-a="${act}" data-x="${esc(c.n)}"><i style="background:${GC[g]}"></i>${esc(c.n)}</button>`).join("")}</div></div>`
        : "";
    })
    .join("");
const num = (id) => M.montant($(id).value);

let F = {}; // formulaire en cours
const puces = (L, sel, act) =>
  L.map(
    (n) =>
      `<button class="cc ${n === sel ? "on" : ""}" data-a="${act}" data-x="${esc(n)}"><i style="background:${GC[CATI[n].g]}"></i>${esc(n)}</button>`,
  ).join("");
// choix court : les plus probables, le reste sur demande
const choix = () => {
  const L = suggerer(F.o || { l: $("fL") ? $("fL").value : F.f ? F.f.nom : "", m: F.s, ty: F.f !== undefined ? "prlv" : "", man: 1 }, 4);
  if (F.c && CATI[F.c] && !L.includes(F.c)) {
    L.unshift(F.c);
    L.length = Math.min(L.length, 4);
  }
  return F.tout
    ? grille(F.s, F.c)
    : `<div class="cg" style="margin-bottom:4px"><h4>Catégorie</h4><div>${puces(L, F.c, "gc")}</div></div><button class="lnk" data-a="gtout" style="margin-bottom:8px">Toutes les catégories</button>`;
};
// ajouter ou modifier une opération
function formOp(o) {
  F = o ? { o, c: o.c, s: o.m < 0 ? -1 : 1 } : { o: null, c: parDefaut("Courses", "D"), s: -1 };
  const man = !o || o.man;
  const cp = [...new Set([...E.ops.map((x) => x.a), "Espèces"])];
  if (cp.length === 1) cp.unshift("Compte courant");
  const pref = o ? o.a : E.prof.cpt && cp.includes(E.prof.cpt) ? E.prof.cpt : cp[0];
  feuille(`<h3>${o ? (man ? "Modifier" : esc(o.l)) : "Nouvelle opération"}</h3>
    ${
      man
        ? `<div class="seg" style="margin-top:12px"><button id="sD" class="dep ${F.s < 0 ? "on" : ""}" data-a="sens" data-x="-1">Dépense</button><button id="sE" class="ent ${F.s > 0 ? "on" : ""}" data-a="sens" data-x="1">Entrée</button></div>
    <div class="f"><label for="fM">Montant</label><input id="fM" class="amt num" inputmode="decimal" autocomplete="off" placeholder="0,00 €" value="${o ? String(Math.abs(o.m)).replace(".", ",") : ""}"></div>
    <div class="f"><label for="fL">Libellé</label><input id="fL" autocomplete="off" placeholder="Boulangerie, plein d'essence…" value="${o ? esc(o.l) : ""}"></div>
    <div class="row2"><div class="f"><label for="fD">Date</label><input id="fD" type="date" value="${o ? o.d : auj()}"></div><div class="f"><label for="fA">Compte</label><select id="fA">${cp.map((a) => `<option ${a === pref ? "selected" : ""}>${esc(a)}</option>`).join("")}</select></div></div>`
        : `<p class="sub">${sg(o.m, 2)} · ${jma(o.d)} · ${esc(o.a)}<br>${esc(o.brut || "")}</p><label class="chk" ${o.p ? "hidden" : ""}><input type="checkbox" id="fT" ${o.p ? "" : "checked"}><span>Toujours classer « ${esc(o.l)} » ainsi</span></label>`
    }
    ${o && o.p ? `<div class="cg" style="margin-bottom:8px"><h4>Partagée en ${o.p.length}</h4></div>${o.p.map((q) => `<div class="ln"><span class="n">${esc(q.c)}</span><b class="num">${eur(Math.abs(q.m), 2)}</b></div>`).join("")}<div style="height:12px"></div>` : '<div id="grl"></div>'}
    <button class="btn primary full" data-a="opOk">Enregistrer</button>${o ? `<div class="row2"><button class="btn full" data-a="partager">${o.p ? "Changer le partage" : "Partager"}</button><button class="btn danger full" data-a="opDel">Supprimer</button></div>` : ""}<button class="btn ghost full" data-a="fermer">Annuler</button>`);
  if ($("grl")) $("grl").innerHTML = choix();
  if (!o && !MOB()) setTimeout(() => $("fM") && $("fM").focus(), 80);
  if (!o)
    $("fL").onblur = () => {
      if (F.main || F.prop === $("fL").value) return; // catégorie déjà choisie, à la main ou avec la proposition
      const c = existe(M.categorie({ m: F.s, l: $("fL").value, brut: "", ty: "carte", so: "" }, ctx()));
      if (c !== CL && $("fL").value.trim()) {
        F.c = c;
        $("grl").innerHTML = choix();
      }
    };
}
// retient un choix de catégorie pour un marchand
function regle(s, g, c) {
  E.regles = E.regles.filter((r) => !(r.s === s && r.g === g));
  E.regles.push({ s, g, c });
  let n = 0;
  E.ops.forEach((o) => {
    if (!o.v && !o.man && !o.p && (o.m < 0 ? -1 : 1) === g && M.signature(o.l) === s) {
      o.c = c;
      n++;
    }
  });
  return n;
}

/* ---------- propositions pendant qu'on écrit ---------- */
let PRO = null; // { el : champ, L : propositions, i : ligne choisie au clavier }
// magasins et prélèvements déjà vus, du plus fréquent au plus rare
function dejaVus(sens) {
  const G = new Map();
  E.ops.forEach((o) => {
    if (!o.l || (sens && (o.m < 0 ? -1 : 1) !== sens)) return;
    const k = M.plat(o.l),
      x = G.get(k) || { n: o.l, nb: 0, d: "", mois: new Set() };
    x.nb++;
    x.mois.add(o.d.slice(0, 7));
    if (o.d >= x.d) Object.assign(x, { n: o.l, d: o.d, m: Math.abs(o.m), c: o.p ? CL : existe(o.c) });
    G.set(k, x);
  });
  return [...G.values()].sort((a, b) => b.nb - a.nb || b.d.localeCompare(a.d));
}
const pastC = (n, c) => rond(n, c, CATI[c] ? CATI[c].g : CL);
// abonnements et charges : l'historique d'abord, puis les marques et factures courantes
function propCharges(vide) {
  if (vide) return [];
  const pris = new Set((B ? B.fx : E.fixes).map((f) => M.plat(f.nom))),
    H = dejaVus(-1)
      .filter((x) => x.mois.size > 1)
      .map((x) => ({ n: x.n, s: "Déjà sur ton relevé", v: eur(x.m, 2), ic: pastC(x.n, x.c), c: x.c, m: x.m, j: +x.d.slice(8), p: 1 })),
    A1 = ABOS.map((a) => ({ n: a[0], s: a[6] || "Abonnement", ic: pastC(a[0], "Abonnements"), c: existe(a[6] || "Abonnements") })),
    U = B ? [] : USU.filter((u) => u[0] !== "Abonnements").map((u) => ({ n: u[0], s: "Charge courante", ic: pastC(u[0], existe(u[1])), c: existe(u[1]) }));
  const vu = new Set();
  return H.concat(A1, U).filter((x) => {
    const k = (marqueDe(x.n) || [M.plat(x.n)])[0];
    return !pris.has(M.plat(x.n)) && !vu.has(k) && vu.add(k);
  });
}
const IDEES = [
  ["Taxe foncière", 1, 10],
  ["Noël", 1, 12],
  ["Vacances d'été", 1, 7],
  ["Rentrée scolaire", 1, 9],
  ["Assurance habitation", 1],
  ["Assurance auto", 1],
  ["Contrôle technique", 1],
  ["Entretien de la voiture", 1],
  ["Impôt sur le revenu", 1, 9],
  ["Anniversaires", 1],
  ["Licence de sport", 1, 9],
  ["Vétérinaire", 1],
  ["Entretien de la chaudière", 1],
  ["Vacances", 0],
  ["Épargne de secours", 0],
  ["Voiture", 0],
  ["Travaux", 0],
  ["Déménagement", 0],
  ["Vélo", 0],
  ["Ordinateur", 0],
  ["Téléphone", 0],
  ["Permis de conduire", 0],
  ["Mariage", 0],
  ["Naissance", 0],
  ["Meubles", 0],
];
const categorieProposee = (c) => {
  if (F.main || !$("grl") || !CATI[c] || c === CL) return;
  F.c = c;
  $("grl").innerHTML = choix();
};
// pour chaque champ : ce qu'on propose, et ce que remplit la proposition choisie
const PROP = {
  q: {
    vide: "Souvent dans tes comptes",
    L: () => {
      const C = {};
      OPS.forEach((o) => (C[o.c] = (C[o.c] || 0) + 1));
      return dejaVus()
        .map((x) => ({ n: x.n, s: pl(x.nb, "opération"), ic: pastC(x.n, x.c) }))
        .concat(Object.keys(C).map((c) => ({ n: c, s: "Catégorie, " + pl(C[c], "opération"), ic: pastille(c, CATI[c] ? CATI[c].g : CL), p: 1 })));
    },
    ok: () => $("q").blur(),
  },
  fL: {
    L: (vide) =>
      vide || F.o
        ? []
        : dejaVus(F.s)
            .map((x) => ({ n: x.n, s: x.c === CL ? pl(x.nb, "opération") : x.c, ic: pastC(x.n, x.c), c: x.c }))
            .concat(F.s < 0 ? ABOS.map((a) => ({ n: a[0], s: a[6] || "Abonnement", ic: pastC(a[0], "Abonnements"), c: existe(a[6] || "Abonnements") })) : []),
    ok: (x) => {
      F.prop = x.n;
      categorieProposee(x.c);
    },
  },
  xN: {
    L: propCharges,
    ok: (x) => {
      if (x.m && !$("xM").value) $("xM").value = String(x.m).replace(".", ",");
      if (x.j && !F.f) $("xJ").value = x.j;
      categorieProposee(x.c);
    },
  },
  bN: {
    L: propCharges,
    ok: (x) => {
      const t = B.t;
      t.nom = x.n;
      if (CATI[x.c] && x.c !== CL) t.c = x.c;
      t.m = t.m || x.m || 0;
      t.j = t.j || x.j || 0;
      buVoir();
      $("bM").focus({ preventScroll: true });
    },
  },
  eN: {
    vide: "Quelques idées",
    L: () => IDEES.filter((x) => !!x[1] === !!F.an && !E.env.some((e) => e !== F.e && M.plat(e.n) === M.plat(x[0]))).map((x) => ({ n: x[0], s: x[2] ? "En " + MOIS[x[2] - 1] : "", ic: `<span class="r" style="--c:var(--g8)">${ICAT.some((r) => r[0].test(M.plat(x[0]))) ? icCat(x[0]) : svg("pig")}</span>`, mois: x[2] })),
    ok: (x) => {
      if (F.an && x.mois && !F.e) $("eM").value = x.mois;
    },
  },
};
// une lettre de trop, oubliée ou échangée : on propose quand même
function proche(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}
function chercherProp(L, t) {
  const q = M.plat(t),
    note = (x) => {
      const p = M.plat(x.n),
        k = p.indexOf(q);
      return k < 0 ? 0 : k === 0 ? 3 : /[^A-Z0-9]/.test(p[k - 1]) ? 2 : q.length > 2 ? 1 : 0;
    };
  if (!q) return L.slice(0, 5);
  let R = L.map((x, i) => [note(x), i, x]).filter((x) => x[0]);
  if (R.some((x) => x[0] > 1)) R = R.filter((x) => x[0] > 1); // au milieu d'un mot : seulement faute de mieux
  if (!R.length && q.length > 3)
    R = L.map((x, i) => [M.plat(x.n).split(/[^A-Z0-9]+/).some((m) => proche(m, q) || proche(m.slice(0, q.length), q)) ? 1 : 0, i, x]).filter((x) => x[0]);
  const vu = new Set();
  return R.sort((a, b) => b[0] - a[0] || a[1] - b[1])
    .map((x) => x[2])
    .filter((x) => !vu.has(M.plat(x.n)) && vu.add(M.plat(x.n)))
    .slice(0, 5);
}
// met en gras ce qui a été tapé, sans se soucier des accents
function gras(n, t) {
  const nu = (s) => [...s].map((c) => c.normalize("NFD")[0].toUpperCase()).join(""),
    q = nu(t.trim()),
    k = q ? nu(n).indexOf(q) : -1,
    C = [...n];
  return k < 0 ? esc(n) : esc(C.slice(0, k).join("")) + "<b>" + esc(C.slice(k, k + q.length).join("")) + "</b>" + esc(C.slice(k + q.length).join(""));
}
function proposerNom(el) {
  const P = PROP[el.id],
    t = el.value,
    vide = !t.trim();
  let L = vide && !P.vide ? [] : chercherProp(P.L(vide), t);
  if (L.length === 1 && M.plat(L[0].n) === M.plat(t) && el.id === "q") L = []; // déjà écrit en entier
  if (!L.length) return finProp();
  let z = $("pro");
  if (!z || z.previousElementSibling !== el) {
    finProp();
    z = document.createElement("div");
    z.id = "pro";
    z.className = "pro";
    el.after(z);
    [
      ["role", "combobox"],
      ["aria-autocomplete", "list"],
      ["aria-controls", "proL"],
      ["aria-expanded", "true"],
    ].forEach((a) => el.setAttribute(...a));
  }
  PRO = { el, L, i: -1 };
  el.removeAttribute("aria-activedescendant");
  z.innerHTML = (vide ? `<p>${P.vide}</p>` : "") + `<div role="listbox" id="proL" aria-label="Propositions">${L.map((x, i) => `<div role="option" id="pro${i}" aria-selected="false" data-a="prop" data-x="${i}">${x.ic}<span class="n">${gras(x.n, t)}${x.s ? `<small>${esc(x.s)}</small>` : ""}</span>${x.v ? `<span class="num" data-p>${x.v}</span>` : ""}</div>`).join("")}</div>`;
}
function finProp() {
  if ($("pro")) $("pro").remove();
  if (PRO) {
    PRO.el.setAttribute("aria-expanded", "false");
    PRO.el.removeAttribute("aria-activedescendant");
  }
  PRO = null;
}
function prendreProp(i) {
  if (!PRO) return;
  const { el, L } = PRO,
    x = L[i];
  finProp();
  el.value = x.n;
  prendreProp.non = 1; // la liste ne se rouvre pas sur sa propre réponse
  el.dispatchEvent(new Event("input", { bubbles: true }));
  prendreProp.non = 0;
  PROP[el.id].ok(x);
}
document.addEventListener("input", (e) => PROP[e.target.id] && !prendreProp.non && proposerNom(e.target));
document.addEventListener("focusin", (e) => PROP[e.target.id] && !e.target.value.trim() && proposerNom(e.target));
document.addEventListener("focusout", (e) => PRO && e.target === PRO.el && finProp());
// toucher une proposition ne doit pas fermer le clavier avant le choix
document.addEventListener("pointerdown", (e) => e.target.closest && e.target.closest("#pro") && e.preventDefault());
document.addEventListener("mousedown", (e) => e.target.closest && e.target.closest("#pro") && e.preventDefault());
document.addEventListener(
  "keydown",
  (e) => {
    if (!PRO || e.target !== PRO.el || e.isComposing) return;
    const n = PRO.L.length,
      pas = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (pas) {
      PRO.i = PRO.i < 0 && pas < 0 ? n - 1 : (PRO.i + pas + n) % n;
      document.querySelectorAll("#pro [role=option]").forEach((o, i) => {
        o.classList.toggle("on", i === PRO.i);
        o.setAttribute("aria-selected", i === PRO.i);
      });
      PRO.el.setAttribute("aria-activedescendant", "pro" + PRO.i);
    } else if (e.key === "Enter" && PRO.i >= 0) prendreProp(PRO.i);
    else if (e.key === "Escape") finProp();
    else {
      if (e.key === "Enter") finProp();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
  },
  true,
);

let CQ = [],
  CN = 0,
  CFIN = null,
  CAV = null;
function classer(max, fin, seul) {
  CQ = aClasser()
    .filter((x) => !seul || x.ops.some((o) => seul.has(o.i)))
    .slice(0, max || 999);
  CN = 0;
  CFIN = fin || null;
  CAV = CAV || COURS;
  if (!CQ.length) {
    toast("Tout est classé");
    if (fin) fin();
    return;
  }
  carteClasser();
}
function carteClasser() {
  const x = CQ[CN];
  if (!x) {
    fermer();
    return;
  }
  const o = x.ops[0];
  feuille(
    `<p class="sub" style="margin:0 0 10px">${CN + 1} sur ${CQ.length}</p><h3>${esc(o.l)}</h3><p class="sub"><b class="num" style="color:var(--txt);font-size:16px">${sg(x.tot, 2)}</b> · ${x.ops.length > 1 ? x.ops.length + " opérations" : jma(o.d)} · ${esc(o.a)}${o.brut && M.plat(o.brut) !== M.plat(o.l) ? "<br>" + esc(o.brut.slice(0, 90)) : ""}</p><div class="cg"><h4>Suggestions</h4><div>${puces(suggerer(o, 4), "", "clOk")}</div></div>${grille(x.g, "", "clOk", o.ty === "vir")}<button class="btn ghost full" data-a="clNext">Passer</button><button class="btn ghost full" data-a="clFin">Terminer plus tard</button>`,
    () => {
      garder();
      const f = CFIN,
        p = CAV;
      CFIN = CAV = null;
      if (E.pret) rendre();
      if (f) f();
      else if (p && p !== COURS) toast(aClasser().length ? "✓ Enregistré" : "✓ Tout est classé", p);
    },
  );
}

/* ---------- catégories probables ---------- */
// catégories les plus probables pour une opération
function suggerer(o, n) {
  const vir = o.ty === "vir",
    s = o.m < 0 ? -1 : 1,
    sig = M.signature(o.l || ""),
    mots = new Set(
      M.plat(o.l || "")
        .split(/[^A-Z0-9]+/)
        .filter((w) => w.length > 3),
    ),
    P = {},
    plus = (c, v) => {
      c = existe(c);
      if (c !== CL && c !== "Carte à débit différé") P[c] = (P[c] || 0) + v;
    };
  OPS.forEach((x) => {
    if (x.c === CL || x.i === o.i || (x.m < 0 ? -1 : 1) !== s || (x.t === "H" && o.ty !== "vir")) return;
    let v = vir ? 0 : x.n ? 0.05 : o.ty && x.ty === o.ty ? 0.3 : 0.1;
    if (sig && M.signature(x.l) === sig) v += 50;
    else if (
      mots.size &&
      M.plat(x.l)
        .split(/[^A-Z0-9]+/)
        .some((w) => mots.has(w))
    )
      v += 4;
    if (v) plus(x.c, Math.min(v, 60));
  });
  if (o.l)
    plus(M.categorie({ m: o.m, l: o.l, brut: o.brut || "", ty: o.ty === "vir" ? "vir" : "carte", so: o.so || "", mcc: o.mcc }, ctx()), 20);
  (vir
    ? s > 0
      ? ["Remboursements & ventes", "Virement entre mes comptes", "Autres revenus", "Salaire"]
      : ["Virement entre mes comptes", "Cadeaux & dons", "Loyer / crédit immobilier", "À ignorer"]
    : s > 0
      ? ["Remboursements & ventes", "Salaire", "Autres revenus", "Allocations & indemnités"]
      : ["Courses", "Restaurants", "Shopping & équipement", "Achats en ligne"]
  ).forEach((c, i) => plus(c, 0.04 - i * 0.01));
  return Object.keys(P)
    .sort((a, b) => P[b] - P[a])
    .slice(0, n);
}

/* ---------- partager une opération ---------- */
// répartir une opération entre plusieurs catégories
function vuePartage() {
  const o = F.o,
    T = Math.abs(o.m),
    opt = (sel) =>
      ordreG(F.s)
        .map((g) => {
          const L = E.cats.filter((c) => c.g === g && c.n !== "Carte à débit différé");
          return L.length
            ? `<optgroup label="${esc(g)}">${L.map((c) => `<option value="${esc(c.n)}" ${c.n === sel ? "selected" : ""}>${esc(c.n)}</option>`).join("")}</optgroup>`
            : "";
        })
        .join("");
  feuille(
    `<h3>Partager ${eur(T, 2)}</h3><p class="sub">${esc(o.l)}. Indique le montant des autres parts : la première prend le reste.</p>${F.p.map((q, i) => `<div class="ln pt"><select data-pc="${i}" aria-label="Catégorie de la part ${i + 1}">${opt(q.c)}</select>${i ? `<input type="text" inputmode="decimal" data-pm="${i}" aria-label="Montant de la part ${i + 1}" placeholder="0 €" value="${q.m ? String(q.m).replace(".", ",") : ""}">` : `<b class="num" id="ptR"></b>`}</div>`).join("")}<button class="lnk" data-a="ptPlus">＋ Une part de plus</button><button class="btn primary full" data-a="ptOk">Enregistrer</button>${o.p ? `<button class="btn ghost danger full" data-a="ptNon">Ne plus partager</button>` : ""}<button class="btn ghost full" data-a="fermer">Annuler</button>`,
  );
  const maj = () => {
    const r = M.r2(T - F.p.slice(1).reduce((a, q) => a + (q.m || 0), 0));
    F.p[0].m = r;
    $("ptR").textContent = eur(r, 2);
    $("ptR").className = "num" + (r <= 0 ? " ko" : "");
  };
  document.querySelectorAll("[data-pm]").forEach(
    (e) =>
      (e.oninput = () => {
        F.p[+e.dataset.pm].m = Math.max(0, M.montant(e.value) || 0);
        maj();
      }),
  );
  document.querySelectorAll("[data-pc]").forEach((e) => (e.onchange = () => (F.p[+e.dataset.pc].c = e.value)));
  maj();
}

/* Import des fichiers de banque et vérification des doublons. */

/* ---------- import ---------- */
let IMP = [],
  IFIN = null,
  AVANT = null;
/* Où trouver le fichier, banque par banque. Chemins cherchés en décembre 2026 :
   aide officielle pour BNP Paribas, BoursoBank, La Banque Postale, Banque Populaire, Caisse d'Épargne ;
   guides d'autres sites pour les autres. À corriger ici si une banque change ses menus. */
const surSite = (s) => `Connecte-toi sur <strong>${s}</strong>, si possible depuis un ordinateur.`,
  cicCm = [
    "Ouvre <strong>Situation</strong>, puis <strong>Téléchargement</strong>. Reste sur <strong>Dernières opérations</strong>.",
    "Choisis le format <strong>CSV</strong> et coche un seul compte à la fois.",
    "Indique la période, puis touche <strong>Télécharger</strong>.",
  ],
  cmNote = "Seuls les deux derniers mois sont gratuits. Évite « Opérations archivées » : ce téléchargement est payant.",
  bpce = [
    "À côté de ton compte, touche <strong>Gérer</strong>, puis <strong>Télécharger les opérations</strong>.",
    "Choisis le format <strong>Excel (.csv)</strong>, la période et le séparateur <strong>;</strong> (point-virgule).",
  ],
  bpceNote = "Pas de bouton « Gérer » ? Touche ton nom en haut à droite, puis « Autres réglages » et « Fonctionnalités avancées » pour l'activer.";
const BQ = {
  "Banque Populaire": [[surSite("banquepopulaire.fr"), ...bpce], bpceNote],
  "BNP Paribas": [
    [
      surSite("mabanque.bnpparibas"),
      "Ouvre <strong>Comptes et contrats</strong> et affiche le détail de ton compte avec la flèche.",
      "Touche <strong>Télécharger mes opérations</strong> et choisis <strong>CSV</strong>.",
    ],
  ],
  BoursoBank: [
    [
      surSite("boursobank.com"),
      "Ouvre ton compte, choisis la période, puis touche <strong>Rechercher</strong>.",
      "Sous la liste, touche <strong>Exporter en format CSV</strong>.",
    ],
  ],
  "Caisse d'Épargne": [
    [surSite("caisse-epargne.fr"), ...bpce],
    bpceNote + " Si ta carte est à débit différé, télécharge aussi le fichier de la carte.",
  ],
  CIC: [[surSite("cic.fr"), ...cicCm], cmNote],
  "Crédit Agricole": [
    [
      surSite("credit-agricole.fr"),
      "Dans le menu du haut, ouvre <strong>Documents</strong>, puis <strong>Télécharger l'historique des opérations</strong>.",
      "Coche ton compte. Dans <strong>Format</strong>, remplace Excel par <strong>CSV</strong>.",
      "Indique la période, puis touche <strong>Valider</strong>.",
    ],
    "Le menu peut changer d'une région à l'autre.",
  ],
  "Crédit Mutuel": [
    [surSite("creditmutuel.fr"), ...cicCm],
    cmNote + " En Bretagne et dans le Sud-Ouest, le site est différent : cherche « Télécharger les opérations ».",
  ],
  "La Banque Postale": [
    [
      surSite("labanquepostale.fr"),
      "Ouvre <strong>Comptes bancaires</strong>, puis ton compte.",
      "Touche <strong>Télécharger le détail</strong>, puis <strong>Confirmer</strong>.",
      "Choisis <strong>CSV</strong>, puis confirme.",
    ],
  ],
  LCL: [
    [
      surSite("lcl.fr"),
      "Ouvre ton compte pour voir la liste des opérations.",
      "Touche <strong>Exporter les opérations</strong> et choisis <strong>CSV</strong>.",
    ],
    "LCL ne donne que les opérations récentes.",
  ],
  N26: [
    [
      surSite("n26.com"),
      "Ouvre ton compte principal et touche l'icône de téléchargement.",
      "Choisis <strong>CSV</strong> et la période.",
    ],
  ],
  Revolut: [
    [
      "Dans l'appli Revolut, sur l'accueil, touche <strong>Comptes</strong> et choisis ton compte en euros.",
      "Touche <strong>Plus (…)</strong>, puis <strong>Relevé</strong>.",
      "Choisis <strong>Excel</strong> et la période, puis touche <strong>Générer</strong>. Le fichier obtenu est bien un CSV.",
    ],
  ],
  "Société Générale (SG)": [
    [
      surSite("particuliers.sg.fr"),
      "Ouvre ton compte pour voir la liste des opérations.",
      "Touche le lien de téléchargement près de la liste et choisis <strong>CSV</strong>.",
    ],
    "SG ne donne que les six derniers mois.",
  ],
  "Trade Republic": [
    [
      "Dans l'appli Trade Republic, ouvre ton profil en haut à droite.",
      "Ouvre les <strong>relevés</strong>, puis l'<strong>export des transactions</strong>.",
      "Choisis la période, crée le fichier, puis enregistre-le.",
    ],
  ],
  "Une autre banque": [
    [
      "Connecte-toi sur le <strong>site</strong> de ta banque, si possible depuis un ordinateur.",
      "Ouvre ton compte et cherche <strong>Télécharger</strong> ou <strong>Exporter</strong> près de la liste des opérations.",
      "Choisis le format <strong>CSV</strong> ou <strong>OFX</strong>. Un PDF ne marche pas.",
    ],
  ],
};
// les étapes de la banque choisie, puis ce qui est vrai pour toutes
function etapesBq() {
  const b = BQ[E.prof.bq];
  if (!b) return "";
  const L = [...b[0], "Reviens ici et touche <strong>Choisir le fichier</strong>. Il est en général dans <strong>Téléchargements</strong>."];
  return fine(
    `<div class="big3">${L.map((t, i) => `<div><b>${i + 1}</b><span>${t}</span></div>`).join("")}</div>${b[1] ? `<p class="note">${b[1]}</p>` : ""}<p class="sub">La première fois, prends la période la plus longue. Ensuite, remonte un peu avant ton dernier fichier : ce qui est en double est ignoré.</p><p class="sub">Tu ne vois pas ces boutons ? Les banques changent parfois leurs menus : cherche « Télécharger » ou « Exporter ». Sur téléphone, dans Chrome, touche ⋮ puis « Version pour ordinateur ». Fichier pris sur un ordinateur ? Envoie-le-toi par mail et ouvre le mail sur cet appareil.</p>`,
  );
}
const aide = (ouvert) =>
  `<details class="h" ${ouvert ? "open" : ""}><summary>Où trouver ce fichier ?</summary><div class="f" style="margin-top:6px"><label for="bqS">Ta banque</label><select id="bqS"><option value="">Choisis ta banque</option>${Object.keys(BQ)
    .map((b) => `<option ${b === E.prof.bq ? "selected" : ""}>${b}</option>`)
    .join("")}</select></div><div id="bqA">${etapesBq()}</div></details>`;
const zone = `<label class="drop">Choisir le fichier<small>CSV ou OFX, un ou plusieurs à la fois.<br>Il est lu sur cet appareil et n'est envoyé nulle part.</small><input type="file" id="fi" multiple></label>`;
function importer(fin) {
  IFIN = typeof fin === "function" ? fin : null;
  IMP = [];
  feuille(
    `<h3>Importer un fichier</h3><p class="sub">Les opérations déjà présentes ne sont pas ajoutées deux fois.</p>${E.prof.bq ? zone + aide(false) : aide(true) + zone}<button class="btn ghost full" data-a="fermer">Annuler</button>`,
  );
  brancher();
}
const brancher = () => {
  const f = $("fi");
  if (f) f.onchange = () => lireFichiers([...f.files]);
  const s = $("bqS");
  if (s)
    s.onchange = () => {
      E.prof.bq = s.value;
      garder();
      $("bqA").innerHTML = etapesBq();
    };
};
async function lireFichiers(fs) {
  IMP = [];
  for (const f of fs) {
    let L;
    try {
      L = /\.(xlsx?|ods|numbers)$/i.test(f.name) ? [{ err: "xlsx" }] : M.lireTout(M.decoder(await f.arrayBuffer()), f.name);
    } catch (e) {
      L = [{ err: "format" }];
    }
    L.forEach((r, i) => {
      const t = Object.assign({ nom: f.name }, r);
      if (i) t.parent = IMP[IMP.length - i];
      if (t.brut || !t.err) reconnaitre(t);
      if (!t.err && !t.compte) t.compte = t.banque + (t.sec ? " · " + t.sec : "");
      IMP.push(t);
    });
  }
  if (!IMP.length) return;
  if (E.pret && !E.demo && IMP.every((x) => !x.err && x.direct)) A.impOk();
  else vueImport();
}
// comptes mélangés par une ancienne version : les opérations du 2e compte rejoignent le bon
function demeler(x, compte) {
  if (!x.parent) return;
  const de = (x.parent.compte || "").trim() || x.parent.banque,
    k = (o) => o.d + "|" + o.m.toFixed(2) + "|" + M.plat(o.l),
    n = {};
  if (de === compte) return;
  x.ops.forEach((o) => (n[k(o)] = (n[k(o)] || 0) + 1));
  x.parent.ops.forEach((o) => {
    if (n[k(o)]) delete n[k(o)];
  });
  E.ops.forEach((o) => {
    if (o.a === de && !o.man && n[k(o)] > 0) {
      n[k(o)]--;
      o.a = compte;
    }
  });
}
const entete = (x) =>
  x.rows
    ? (x.hi >= 0 ? M.plat(x.rows[x.hi].join(";")) : "#" + x.rows[x.rows.length - 1].length) + (x.sec ? "§" + M.plat(x.sec) : "")
    : "@" + x.banque;
const communs = (x, c) =>
  M.fusion({ ops: E.ops.filter((o) => o.a === c && !o.man).map((o) => Object.assign({}, o)), regles: [] }, x.ops, c).doublon;
// fichier déjà vu ? retrouve son compte et ses colonnes
function reconnaitre(t) {
  if (t.rows)
    for (const f of E.formats.filter((f) => f.cols)) {
      // colonnes indiquées à la main une fois
      const hi =
        f.h[0] === "#"
          ? t.rows[t.rows.length - 1].length === +f.h.slice(1) && t.rows[0].some(M.date)
            ? -1
            : null
          : t.rows.findIndex((r) => M.plat(r.join(";")) === f.h);
      if (hi == null || (hi < 0 && f.h[0] !== "#")) continue;
      const r = M.lireLignes(t.brut, t.nom, { cols: f.cols, hi, inv: f.inv });
      if (!r.err) {
        Object.assign(t, r, { err: null, map: 1, inv: f.inv });
        break;
      }
    }
  if (t.err) return;
  const h = entete(t),
    L = [...new Set(E.formats.filter((f) => f.h === h).map((f) => f.a))].map((a) => [a, communs(t, a)]).sort((a, b) => b[1] - a[1]);
  if (!L.length) return;
  t.compte = L[0][0];
  t.direct = L[0][1] > 0; // au moins une opération en commun : c'est bien la suite du même compte
  if (!t.direct) {
    const de = t.ops.reduce((a, o) => (o.d < a ? o.d : a), "9"),
      fi = E.ops.filter((o) => o.a === t.compte && !o.man).reduce((a, o) => (o.d > a ? o.d : a), "");
    t.trou = fi && de > fi ? [fi, de] : 0;
  }
}
const ERR = {
  pdf: "C'est un PDF. Il faut le fichier CSV (ou OFX) proposé par ta banque.",
  xlsx: "C'est un fichier Excel. Choisis plutôt le format CSV sur le site de ta banque.",
  vide: "Ce fichier ne contient aucune opération.",
  format: "Ce type de fichier n'est pas lisible. Choisis le format CSV ou OFX.",
  colonnes: "Je n'ai pas reconnu les colonnes. Indique-les et ça marchera.",
};
// écran « C'est bien ça ? »
function vueImport() {
  const bons = IMP.filter((x) => !x.err),
    n = bons.reduce((a, x) => a + x.ops.length, 0);
  feuille(
    `<h3>${bons.length ? "C'est bien ça ?" : "Petit souci"}</h3><p class="sub">${bons.length ? "Vérifie que les lignes et les signes sont justes." : ""}</p>` +
      IMP.map((x, i) =>
        x.err
          ? `<div class="fi"><div class="h"><span style="overflow-wrap:anywhere">${esc(x.nom)}</span></div><p class="sub" style="margin:8px 0">${ERR[x.err]}</p>${x.err === "colonnes" ? `<button class="btn" data-a="cols" data-x="${i}">Indiquer les colonnes</button>` : ""}</div>`
          : `<div class="fi"><div class="h"><span>${x.carte ? "Carte · " : ""}${pl(x.ops.length, "opération")}</span><small>${((z) => (z.slice(0, 4) === x.ops.reduce((a, o) => (o.d > a ? o.d : a), "").slice(0, 4) ? jm(z) : jma(z)))(x.ops.reduce((a, o) => (o.d < a ? o.d : a), "9"))} → ${jma(x.ops.reduce((a, o) => (o.d > a ? o.d : a), ""))}</small></div><table>${x.ops
              .slice(0, 4)
              .map((o) => `<tr><td>${jm(o.d)}</td><td>${esc(o.l)}</td><td class="num ${o.m > 0 ? "ok" : ""}">${sg(o.m, 2)}</td></tr>`)
              .join(
                "",
              )}</table>${x.trou ? `<p class="note">Il manque peut-être des opérations entre le ${jma(x.trou[0])} et le ${jma(x.trou[1])}. Si c'est le cas, télécharge une période plus longue.</p>` : ""}<div class="f"><label for="ic${i}">Nom du compte</label><input id="ic${i}" value="${esc(x.compte)}" autocomplete="off"></div>${x.cols ? `<button class="lnk" data-a="cols" data-x="${i}">Les colonnes ne sont pas bonnes</button>` : ""}</div>`,
      ).join("") +
      (bons.length ? `<button class="btn primary full" data-a="impOk">Ajouter ${pl(n, "opération")}</button>` : zone + aide(IMP.some((x) => x.err !== "colonnes"))) +
      `<button class="btn ghost full" data-a="fermer">Annuler</button>`,
  );
  brancher();
  IMP.forEach((x, i) => {
    const e = $("ic" + i);
    if (e) e.oninput = () => (x.compte = e.value);
  });
}
// écran pour indiquer les colonnes à la main
function vueCols(i) {
  const x = IMP[i],
    R = x.rows,
    hi =
      x.hi >= 0
        ? x.hi
        : R.findIndex((r, k) => R[k + 1] && r.length === R[k + 1].length && r.length > 2 && !r.some(M.date) && R[k + 1].some(M.date)),
    ex = R[hi + 1] || R.find((r) => r.some(M.date)) || R[0],
    nc = Math.max(...R.map((r) => r.length)),
    c = x.cols || {};
  const sel = (k, l, vide) =>
    `<div class="f"><label for="co_${k}">${l}</label><select id="co_${k}">${vide ? '<option value="-1">–</option>' : ""}${Array.from(
      { length: nc },
      (_, j) =>
        `<option value="${j}" ${c[k] === j ? "selected" : ""}>${esc(((hi >= 0 && R[hi][j]) || "Colonne " + (j + 1)).slice(0, 30))} : ${esc(
          String(ex[j] || "")
            .replace(/\s+/g, " ")
            .slice(0, 22),
        )}</option>`,
    ).join("")}</select></div>`;
  F = { i, hi };
  feuille(
    `<h3>Les colonnes</h3><p class="sub">Dis-moi ce que contient chaque colonne. Remplis « Montant », ou bien « Débit » et « Crédit ».</p>${sel("date", "Date")}${sel("lib", "Libellé")}${sel("mon", "Montant", 1)}<div class="row2">${sel("deb", "Débit", 1)}${sel("cre", "Crédit", 1)}</div><label class="chk"><input type="checkbox" id="co_inv"><span>Inverser les signes (les dépenses apparaissent en positif)</span></label><button class="btn primary full" data-a="colsOk">Valider</button><button class="btn ghost full" data-a="impVue">Retour</button>`,
  );
}

/* ---------- un achat compté deux fois ? ---------- */
const listeDoutes = () =>
  E.ops
    .filter((o) => o.dt)
    .map((o) => [o, E.ops.find((z) => z.i === o.dt)])
    .filter((x) => x[1]);
function vueDoute() {
  const L = listeDoutes(),
    x = L[0];
  if (!x) {
    fermer();
    rendre();
    return;
  }
  F = { x };
  const l = (o, t) =>
    `<div class="fi" style="margin-bottom:10px"><div class="h"><span>${esc(o.l)}</span><b class="num">${eur(o.m, 2)}</b></div><p class="sub" style="margin:4px 0 0">le ${jma(o.d)} · ${esc(o.a)}<br>${t}</p></div>`;
  feuille(
    `<h3>Un seul achat, ou deux ?</h3><p class="sub">Ces deux lignes ont le même montant, mais la première n'est plus dans le fichier de ta banque.${L.length > 1 ? ` Encore ${L.length - 1} à vérifier ensuite.` : ""}</p>${l(x[1], "importée avant")}${l(x[0], "dans le dernier fichier")}<button class="btn primary full" data-a="dtUn">C'est le même achat</button><button class="btn full" data-a="dtDeux">Ce sont deux achats</button><button class="btn ghost full" data-a="fermer">Plus tard</button>`,
    () => rendre(),
  );
}

function vueSoldes() {
  const C = comptes().length ? comptes() : ["Compte courant"];
  F = {
    C,
    v: C.map((a) => {
      const x = soldeCpt(a);
      return x == null ? "" : String(x).replace(".", ",");
    }),
  };
  feuille(
    `<h3>Solde de tes comptes</h3><p class="sub">Recopie le montant affiché aujourd'hui par ta banque. L'appli le fait ensuite évoluer avec tes opérations.</p>${C.map(
      (a, i) => {
        const z = E.soldes.find((s) => s.a === a);
        return `<div class="ln"><span class="n"><b>${esc(a)}</b><label class="mc"><input type="checkbox" data-sx="${i}" ${z && z.x ? "" : "checked"}>compter dans le total</label></span><input type="text" inputmode="text" data-sv="${i}" aria-label="Solde ${esc(a)}" placeholder="0 €" value="${F.v[i]}" style="width:120px"></div>`;
      },
    ).join(
      "",
    )}<button class="btn primary full" data-a="soldesOk">Enregistrer</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
  );
}

/* Réglages, affichage, groupes et catégories, sauvegarde. */

/* ---------- réglages ---------- */
const mn = (i, t, s, a) => `<button class="mn" data-a="${a}"><i>${svg(i)}</i><span>${t}<small>${s}</small></span></button>`;
function reglages() {
  feuille(
    `<h3>Réglages</h3><p class="sub" style="margin-bottom:6px">${E.demo ? "Exemple avec des chiffres inventés" : pl(E.ops.length, "opération") + " sur cet appareil"}</p>` +
      mn("imp", "Importer un fichier", "CSV ou OFX de ta banque", "importer") +
      mn("q", "Comment ça marche", "le guide en 4 étapes", "guide") +
      mn("sav", "Sauvegarde", E.sauv ? "dernière le " + jma(E.sauv) : "jamais faite", "sauver") +
      mn("xls", "Exporter", "vers Excel ou Google Sheets", "exporter") +
      mn("bud", "Budgets", "le montant prévu par catégorie", "budgets") +
      mn("cat", "Groupes et catégories", "ajouter, renommer, supprimer", "gerer") +
      mn("moi", "Mon profil", "prénom, début du mois, rappel", "profil") +
      mn("aff", "Affichage", "plateau, jour ou nuit, taille du texte", "affichage") +
      mn("jeu", "Jeu", "pion, sons et fluidité", "jeu") +
      mn("ia", "Assistant", "ce qu'il a le droit de faire", "iaReg") +
      mn("del", "Tout effacer", "repartir de zéro", "effacer") +
      `<p class="sub" style="text-align:center;margin:14px 0 0">Version ${VERSION} du ${DATE_VERSION}<br>Tes données restent sur cet appareil.<br>Logos : Simple Icons, CBI, SVG Logos, Arcticons (CC BY-SA). Les marques appartiennent à leurs propriétaires.</p><button class="btn ghost full" data-a="fermer">Fermer</button>`,
  );
}
const champsProfil = () =>
  `<div class="row2"><div class="f"><label for="pP">Prénom</label><input id="pP" value="${esc(E.prof.prenom)}" autocomplete="given-name"></div><div class="f"><label for="pN">Nom (facultatif)</label><input id="pN" value="${esc(E.prof.nom)}" autocomplete="family-name"></div></div><p class="sub">Le nom sert à reconnaître les virements entre tes propres comptes. Il reste sur cet appareil.</p>`;
// nom et pastille ; les couleurs elles-mêmes sont dans le style, une palette par ambiance
const AMB = [["Rouge", "#f0283f"], ["Bleu", "#3a63ff"], ["Vert", "#12a864"], ["Violet", "#8a4dff"], ["Orange", "#ff7a1a"], ["Nuit", "#33428f"]];
const NUIT = 5; // « Minuit » et « Portefeuille » sont sombres d'office
const champCoul = () =>
  `<div class="f" style="margin-bottom:6px"><label>Couleur du plateau</label></div><div class="amb">${AMB.map((a, i) => `<button class="${i === E.prof.coul ? "on" : ""}" data-a="coul" data-x="${i}" aria-pressed="${i === E.prof.coul}"><i style="--c:${a[1]}"></i>${a[0]}</button>`).join("")}</div>`;
const champDebut = () =>
  `<div class="f"><label for="pD">Ton mois commence le</label><select id="pD">${Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}" ${E.prof.debut === i + 1 ? "selected" : ""}>${i ? i + 1 : "1er du mois"}</option>`).join("")}</select></div><p class="sub">Si ce jour n'existe pas (le 30 en février, par exemple), ton mois commence le dernier jour du mois.</p>`;
const champRyt = () =>
  `<div class="f"><label for="pR">Me rappeler d'ajouter le fichier de la banque</label><select id="pR">${[
    [15, "Tous les 15 jours"],
    [30, "Tous les mois"],
    [0, "Jamais"],
  ]
    .map(([v, l]) => `<option value="${v}" ${E.prof.ryt === v ? "selected" : ""}>${l}</option>`)
    .join("")}</select></div>`;
const lireProfil = () => {
  if ($("pR")) E.prof.ryt = +$("pR").value;
  if ($("pP")) {
    E.prof.prenom = $("pP").value.trim().slice(0, 30);
    E.prof.nom = $("pN").value.trim().slice(0, 40);
  }
  if ($("pD")) E.prof.debut = +$("pD").value;
};
const listeBud = (b) => {
  const a = moyennes();
  return GROUPES.map(
    (g) =>
      `<div class="cg" style="margin:16px 0 0"><h4>${esc(g)}</h4></div>` +
      E.cats
        .filter((c) => c.g === g && c.t === "D")
        .map(
          (c) =>
            `<div class="ln"><span class="n"><b>${esc(c.n)}</b><small>${a[c.n] > 0.5 ? "en moyenne " + eur(a[c.n]) : ""}</small></span><input type="text" inputmode="decimal" data-b="${esc(c.n)}" aria-label="Budget ${esc(c.n)}" placeholder="0" value="${b[c.n] || ""}"></div>`,
        )
        .join(""),
  ).join("");
};
const lireBud = () =>
  document.querySelectorAll("[data-b]").forEach((i) => {
    const c = CATI[i.dataset.b];
    if (c) c.b = Math.max(0, M.montant(i.value) || 0);
  });
const budCour = () => Object.fromEntries(E.cats.map((c) => [c.n, c.b]));
const lignesFixes = (L) =>
  L.map(
    (f, i) =>
      `<label class="ln"><input type="checkbox" data-f="${i}" checked><span class="n"><b>${esc(f.nom)}</b><small>vers le ${f.jour} · ${esc(f.c)}</small></span><b class="num">${eur(f.montant, 2)}</b></label>`,
  ).join("");
const USU = [
  ["Loyer ou crédit immobilier", "Loyer / crédit immobilier"],
  ["Électricité, gaz", "Électricité / gaz"],
  ["Eau", "Eau"],
  ["Internet, téléphone", "Internet / téléphone"],
  ["Assurance habitation", "Assurance habitation"],
  ["Assurance auto", "Assurance auto"],
  ["Mutuelle", "Mutuelle / prévoyance"],
  ["Abonnements", "Abonnements"],
  ["Crédit", "Crédits"],
];
const lignesUsu = () =>
  USU.map(
    ([n], i) =>
      `<div class="ln"><span class="n"><b>${n}</b></span><input type="text" inputmode="decimal" data-um="${i}" placeholder="0 €" aria-label="Montant ${n}"><input type="text" inputmode="numeric" data-uj="${i}" value="5" style="width:52px;text-align:center;padding:0" aria-label="Jour ${n}"></div>`,
  ).join("");
const prendreUsu = () =>
  document.querySelectorAll("[data-um]").forEach((e) => {
    const i = +e.dataset.um,
      m = M.montant(e.value),
      j = document.querySelector(`[data-uj="${i}"]`);
    if (m > 0)
      E.fixes.push({
        s: "=" + USU[i][1],
        nom: USU[i][0],
        montant: m,
        jour: Math.min(31, Math.max(1, parseInt(j.value) || 5)),
        c: USU[i][1],
      });
  });
let PF = [];
const prendreFixes = () =>
  document.querySelectorAll("[data-f]").forEach((i) => {
    if (i.checked) E.fixes.push(PF[+i.dataset.f]);
  });
const nouvFixes = () =>
  (PF = M.recurrentes(E.ops.map((o) => Object.assign({}, o, { c: orig(o.c) })))
    .map((f) => Object.assign(f, { c: existe(f.c), s: f.s[0] === "=" ? "=" + existe(f.s.slice(1)) : f.s }))
    .filter((f) => !E.fixes.some((x) => x.s === f.s || x.s === "=" + f.c)));

/* ---------- affichage : thème, taille, couleur ---------- */
const SOMBRE = matchMedia("(prefers-color-scheme: dark)");
SOMBRE.addEventListener("change", () => habiller());
// sombre ou clair : le choix de l'utilisateur, sinon celui de l'ambiance
const estSombre = () => {
  const th = E.prof.th || 0, h = new Date().getHours();
  return th === 1 || (th !== 3 && (h >= 19 || h < 8));
};
// applique l'ambiance, le mode sombre et la taille du texte
function habiller() {
  const h = document.documentElement;
  h.dataset.th = estSombre() ? "n" : "c";
  h.dataset.am = AMB[E.prof.coul] ? E.prof.coul : 0;
  h.classList.toggle("gr", !!E.prof.gr);
  // la barre du téléphone prend la couleur du haut de l'écran
  if (0) document.querySelector('meta[name="theme-color"]').content = getComputedStyle(h)
    .getPropertyValue(TAB === "accueil" || TAB === "evol" ? "--hb" : "--bg")
    .trim();
}
function affichage() {
  const seg = (a, v, L) =>
    `<div class="seg">${L.map(([x, l]) => `<button class="${x === v ? "on" : ""}" data-a="${a}" data-x="${x}" aria-pressed="${x === v}">${l}</button>`).join("")}</div>`;
  feuille(
    `<h3>Affichage</h3><div style="height:10px"></div>${champCoul()}<div class="f" style="margin-bottom:6px"><label>Lumière</label></div>${seg(
      "theme",
      E.prof.th || 2,
      [
        [3, "Jour"],
        [1, "Nuit"],
        [2, "Selon l'heure"],
      ],
    )}<div class="f" style="margin-bottom:6px"><label>Taille du texte</label></div>${seg("taille", E.prof.gr || 0, [
      [0, "Normale"],
      [1, "Grande"],
    ])}<button class="btn primary full" data-a="fermer">Terminé</button>`,
    () => rendre(),
  );
}

/* ---------- groupes et catégories ---------- */
const optG = (sel, L = GROUPES) => L.map((g) => `<option value="${esc(g)}" ${g === sel ? "selected" : ""}>${esc(g)}</option>`).join("");
const memeNom = (a, b) => M.plat(a) === M.plat(b);
function gerer() {
  feuille(
    `<h3>Groupes et catégories</h3><p class="sub">Touche une catégorie pour la renommer, la déplacer ou la supprimer.</p><div class="row2" style="margin-bottom:20px"><button class="btn primary" data-a="newGrp">＋ Groupe</button><button class="btn" data-a="newCat">＋ Catégorie</button></div>` +
      [...GROUPES, "Revenus"]
        .map(
          (g) =>
            `<div class="cg"><h4 class="gh"><span><i style="background:${GC[g]}"></i>${esc(g)}</span>${g !== "Revenus" ? `<button class="lnk" data-a="grpMod" data-x="${esc(g)}" aria-label="Modifier le groupe ${esc(g)}">Modifier</button>` : ""}</h4><div>${E.cats
              .filter((c) => c.g === g)
              .map((c) => `<button class="cc" data-a="cat" data-x="${esc(c.n)}">${esc(c.n)}</button>`)
              .join("")}</div></div>`,
        )
        .join("") +
      `<button class="btn ghost full" data-a="fermer">Fermer</button>`,
  );
}
// retire la catégorie ; ses opérations vont dans « vers », ou dans « À classer » si vers est vide
function retirerCat(n, vers) {
  const c = CATI[n],
    L = OPS.filter((o) => o.c === n).sort((a, b) => (a.d < b.d ? 1 : -1)),
    deja = vers && OPS.some((o) => o.c === vers);
  E.env.forEach((e) => {
    if (e.c === n) e.c = vers || "";
  });
  E.fixes.forEach((f) => {
    if (f.s === "=" + n) {
      if (vers && !deja) f.s = "=" + vers;
      else if (L.length) f.s = M.signature(L[0].l);
      else {
        f.s = M.signature(f.nom);
        f.man = 1;
      }
    }
    if (f.c === n) f.c = vers || "";
  });
  L.forEach((o) => {
    poser(o, vers || CL);
    if (!vers) delete o.v;
  });
  E.regles = vers ? E.regles.map((r) => (r.c === n ? Object.assign({}, r, { c: vers }) : r)) : E.regles.filter((r) => r.c !== n);
  E.alias = E.alias.filter((a) => a[0] !== n && (vers || a[1] !== n)).map((a) => (a[1] === n ? [a[0], vers] : a));
  if (vers) {
    E.alias.push([n, vers]);
    if (CATI[vers].t === "D") CATI[vers].b = M.r2((+CATI[vers].b || 0) + (+c.b || 0));
  }
  E.cats = E.cats.filter((x) => x !== c);
  return new Set(L.map((o) => o.i));
}
const ajoutCat = (n, g) => {
  E.alias = E.alias.filter((a) => a[0] !== n);
  E.cats.push({ n, g, t: g === "Revenus" ? "E" : "D", b: 0, p: 1 });
};
const prise = (n) => memeNom(n, CL) || E.cats.some((c) => memeNom(c.n, n));
const pastilles = () =>
  `<div class="cols wrapc">${GP.map((c, i) => `<button class="${i === F.k ? "on" : ""}" style="background:${c}" data-a="grpCoul" data-x="${i}" aria-label="Couleur ${i + 1}"></button>`).join("")}</div>`;
function renommer(c, n) {
  // l'ancien nom reste connu : les prochaines opérations suivent
  const v = c.n;
  c.o = c.o || v;
  OPS.forEach((o) => {
    if (o.c === v) poser(o, n);
  });
  E.ops.forEach((o) => {
    if (o.c === v) o.c = n;
  });
  c.n = n;
  E.regles.forEach((r) => {
    if (r.c === v) r.c = n;
  });
  E.env.forEach((e) => {
    if (e.c === v) e.c = n;
  });
  E.fixes.forEach((f) => {
    if (f.c === v) f.c = n;
    if (f.s === "=" + v) f.s = "=" + n;
  });
  E.alias = E.alias.filter((a) => a[0] !== n).map((a) => (a[1] === v ? [a[0], n] : a));
  E.alias.push([v, n]);
}
const champNG = () =>
  `<input class="ngc" autocomplete="off" maxlength="30" aria-label="Nom de la catégorie" placeholder="Nom de la catégorie">`;

/* ---------- sauvegarde ---------- */
const nomSauv = () =>
  "portefeuille" +
  (E.prof.prenom
    ? "-" +
      M.plat(E.prof.prenom)
        .toLowerCase()
        .replace(/[^a-z]/g, "")
    : "") +
  "-" +
  auj() +
  ".txt";
const contenu = () => JSON.stringify({ app: "mes-comptes", date: auj(), etat: E });
function sauver() {
  const f = new File([contenu()], nomSauv(), { type: "text/plain" }),
    p = !!(navigator.canShare && navigator.canShare({ files: [f] }));
  feuille(
    `<h3>Sauvegarde</h3><p class="sub">Un fichier avec toutes tes opérations et tes réglages. Garde-le ailleurs que sur cet appareil : dans ton Drive, iCloud ou envoyé à toi-même par mail. Il n'est pas protégé par un mot de passe, alors ne le partage avec personne.</p>${p ? `<button class="btn primary full" data-a="sauvP">Envoyer vers Drive, mail…</button>` : ""}<button class="btn ${p ? "" : "primary"} full" data-a="sauvT">Télécharger le fichier</button><button class="btn ghost full" data-a="restaurer">Restaurer une sauvegarde</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
  );
}
const sauvOk = () => {
  E.sauv = auj();
  ok("✓ Sauvegarde faite", 1);
};
function restaurer() {
  feuille(
    `<h3>Restaurer</h3><p class="sub">Choisis un fichier de sauvegarde. Son nom commence par « portefeuille », ou « mes-comptes » s'il est plus ancien. ${E.ops.length && !E.demo ? "<b>Il remplacera tout ce qui est actuellement dans l'appli.</b>" : ""}</p><label class="drop">Choisir la sauvegarde<input type="file" id="fr"></label><button class="btn ghost full" data-a="fermer">Annuler</button>`,
  );
  $("fr").onchange = async () => {
    try {
      const j = JSON.parse(await $("fr").files[0].text());
      if (j.app !== "mes-comptes") throw 0;
      const n = assainir(j.etat);
      feuille(
        `<h3>Restaurer cette sauvegarde ?</h3><p class="sub">Sauvegarde du ${esc(jma(String(j.date || auj()).slice(0, 10)))} : ${pl(n.ops.length, "opération")}${n.prof.prenom ? ", " + esc(n.prof.prenom) : ""}.</p><button class="btn primary full" data-a="resOk">Restaurer</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
      );
      F = { n };
    } catch (e) {
      toast("Ce fichier n'est pas une sauvegarde de l'appli");
    }
  };
}
// relit une sauvegarde en ne gardant que des valeurs attendues
function assainir(x) {
  // ne garde que des valeurs attendues
  const n = neuf(),
    s = (v, l = 160) => String(v == null ? "" : v).slice(0, l),
    nb = (v) => (isFinite(+v) ? +v : 0),
    dt = (v) => (/^\d{4}-\d\d-\d\d$/.test(v) ? v : "");
  if (!x || !Array.isArray(x.ops)) throw 0;
  const p = x.prof || {};
  n.pret = true;
  n.prof = {
    prenom: s(p.prenom, 30),
    nom: s(p.nom, 40),
    debut: Math.min(31,Math.max(1, nb(p.debut) | 0)),
    coul: Math.min(5, Math.max(0, nb(p.coul) | 0)),
    cpt: s(p.cpt, 40),
  };
  const gr = (Array.isArray(x.groupes) ? x.groupes : [])
    .filter((g) => g && g.n && !GBASE.includes(g.n))
    .map((g) => ({ n: s(g.n, 40), k: Math.min(GP.length - 1, Math.max(0, nb(g.k) | 0)) }));
  n.groupes = x.gv === 2 ? gr : GDEF.map((g, i) => ({ n: g, k: 8 + i })).concat(gr.filter((g) => !GDEF.includes(g.n)));
  const mois = (v) => (/^\d{4}-\d\d$/.test(v) ? v : ""),
    L = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
  n.soldes = L(x.soldes)
    .filter((z) => dt(z.d) && isFinite(+z.m))
    .map((z) => ({ a: s(z.a, 40), d: z.d, m: M.r2(+z.m), x: z.x ? 1 : 0 }));
  n.vus = L(x.vus)
    .map((v) => s(v, 80))
    .slice(-200);
  n.env = L(x.env).map((e) => ({
    i: s(e.i, 30) || M.uid(),
    n: s(e.n, 40),
    cible: Math.max(0, nb(e.cible)),
    ech: mois(e.ech),
    an: e.an ? 1 : 0,
    c: s(e.c, 40),
    mis: Math.max(0, nb(e.mis)),
    pm: Math.max(0, nb(e.pm)),
    fait: mois(e.fait),
    cre: mois(e.cre),
  }));
  if (p.ns) n.prof.ns = 1;
  if (nb(p.rev) > 0) n.prof.rev = nb(p.rev);
  if (Object.hasOwn(BQ, p.bq)) n.prof.bq = p.bq;
  if ([2, 3, 4, 5].includes(p.et)) n.prof.et = p.et;
  n.prof.th = [0, 1, 2, 3].includes(p.th) ? p.th : 0;
  n.prof.gr = p.gr ? 1 : 0;
  n.alias = (Array.isArray(x.alias) ? x.alias : [])
    .filter((a) => Array.isArray(a) && a.length === 2)
    .map((a) => [s(a[0], 40), s(a[1], 40)]);
  if (Array.isArray(x.cats) && x.cats.length)
    n.cats = x.cats
      .filter((c) => c && ["D", "E", "H"].includes(c.t) && (GBASE.includes(c.g) || n.groupes.some((g) => g.n === c.g)))
      .map((c) => ({ n: s(c.n, 40), g: c.g, t: c.t, b: Math.max(0, nb(c.b)), p: c.p ? 1 : 0, o: s(c.o, 40) }));
  n.fixes = (x.fixes || []).map((f) => ({
    s: s(f.s, 60),
    nom: s(f.nom, 60),
    montant: nb(f.montant),
    jour: Math.min(31, Math.max(1, nb(f.jour) | 0)),
    c: s(f.c, 40),
    man: f.man ? 1 : 0,
  }));
  n.regles = (x.regles || []).map((r) => ({ s: s(r.s, 40), g: r.g > 0 ? 1 : -1, c: s(r.c, 40) }));
  n.ops = x.ops
    .filter((o) => o && dt(o.d) && isFinite(+o.m))
    .map((o) => {
      const z = { i: s(o.i, 30) || M.uid(), d: o.d, m: M.r2(+o.m), l: s(o.l, 60), c: s(o.c, 40), a: s(o.a, 40), ty: s(o.ty, 12) };
      if (o.brut) z.brut = s(o.brut);
      if (o.so) z.so = s(o.so, 60);
      if (o.id) z.id = s(o.id, 80);
      if (o.tr) z.tr = s(o.tr, 40);
      if (o.mcc) z.mcc = s(o.mcc, 6);
      if (dt(o.dv)) z.dv = o.dv;
      if (Array.isArray(o.p) && o.p.length > 1) z.p = o.p.slice(0, 12).map((q) => ({ c: s(q.c, 40), m: M.r2(nb(q.m)) }));
      if (o.dt) z.dt = s(o.dt, 30);
      ["man", "v", "cd", "ap", "ok"].forEach((k) => {
        if (o[k]) z[k] = 1;
      });
      return z;
    });
  n.formats = (Array.isArray(x.formats) ? x.formats : []).map((f) => {
    const z = { h: s(f.h, 600), a: s(f.a, 40) };
    if (f.cols) {
      z.cols = {};
      for (const k of ["date", "lib", "mon", "deb", "cre", "det", "typ", "sous", "frais", "etat"])
        z.cols[k] = f.cols[k] == null ? -1 : nb(f.cols[k]) | 0;
      z.inv = f.inv ? 1 : 0;
    }
    return z;
  });
  n.prof.ryt = [0, 15, 30].includes(p.ryt) ? p.ryt : 15;
  n.imp = dt(x.imp);
  n.sauv = dt(x.sauv);
  return n;
}

/* Premier lancement et exemple. */

/* ---------- premier lancement ---------- */
let ET = 0,
  PROMPT = null;
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  PROMPT = e;
  if (ET === -1) accueil();
});
const etape = (n, t, p, c, b, total = 5) => {
  $("ob").classList.add("on");
  $("ob").scrollTop = 0;
  $("obi").innerHTML = fine(
    (n
      ? `<div class="pr">${Array.from({ length: total }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div>`
      : `<div class="logo" style="width:72px;height:72px;border-radius:18px;margin-top:20px">${LOGO}</div>`) +
      `<h2>${t}</h2><p class="p">${p}</p>${c}<div class="btm">${b}</div>`,
  );
};
const bt = (t, a, k = "primary") => `<button class="btn ${k} full" data-a="${a}">${t}</button>`;
function accueil() {
  const mob = IOS || /Android/.test(navigator.userAgent);
  if (mob && !INSTALLE && ET <= 0) {
    ET = -1;
    return etape(
      0,
      "Installe d'abord l'appli",
      IOS
        ? "Sur iPhone, ce que tu notes ici ne suivrait pas dans l'appli installée. Commence donc par l'installer."
        : "Elle aura sa propre icône et marchera même sans internet.",
      IOS
        ? `<div class="big3"><div><b>1</b><span>Ouvre cette page dans <strong>Safari</strong>, puis touche le bouton <strong>Partager</strong> (le carré avec une flèche).</span></div><div><b>2</b><span>Choisis <strong>Sur l'écran d'accueil</strong>, puis <strong>Ajouter</strong>.</span></div><div><b>3</b><span>Ouvre <strong>Portefeuille</strong> depuis ton écran d'accueil.</span></div></div>`
        : PROMPT
          ? ""
          : `<div class="big3"><div><b>1</b><span>Ouvre cette page dans <strong>Chrome</strong>, puis touche <strong>⋮</strong> en haut à droite.</span></div><div><b>2</b><span>Choisis <strong>Installer l'application</strong> ou <strong>Ajouter à l'écran d'accueil</strong>, puis <strong>Installer</strong>.</span></div><div><b>3</b><span>Ouvre <strong>Portefeuille</strong> depuis ton écran d'accueil.</span></div></div>`,
      (PROMPT ? bt("Installer", "installer") : "") + bt("Continuer sans installer", "ob1", PROMPT ? "ghost" : "ghost"),
    );
  }
  etape(
    0,
    "Tes comptes, simplement",
    "Combien il te reste ce mois-ci, où part ton argent, ce qui va être prélevé.",
    `<div class="lst">${[
      ["Rien ne quitte cet appareil", "Pas de compte à créer, pas de mot de passe de banque à donner."],
      ["Tu importes le fichier de ta banque", "Les dépenses se classent toutes seules, et l'appli retient tes corrections."],
      ["Ou tu notes tes dépenses à la main", "Les deux marchent ensemble, sans doublon."],
    ]
      .map(
        (x) =>
          `<div class="ln"><span class="n"><b style="white-space:normal">${x[0]}</b><small style="font-size:13px;line-height:1.45;display:block;margin-top:2px">${x[1]}</small></span></div>`,
      )
      .join("")}</div>`,
    bt("Commencer", "ob2") + bt("Voir un exemple", "demo", "") + bt("J'ai une sauvegarde", "restaurer", "ghost"),
  );
}
/* ---------- guide « Comment ça marche » : au premier lancement, puis dans les réglages ---------- */
const GUIDE = [
  [
    "Tu récupères le fichier de ta banque",
    "Une ou deux fois par mois, tu télécharges la liste de tes opérations sur le site de ta banque. L'appli te montre où cliquer, banque par banque.",
    () =>
      `<div class="gd c"><span class="r" style="--c:var(--g8)">${svg("bank")}</span>${chev()}<span class="r" style="--c:var(--g10)">${svg("imp")}</span><b>Le fichier arrive dans Téléchargements</b></div>`,
  ],
  [
    "Tu l'ajoutes dans l'appli",
    "Sur l'île des achats, à gauche, touche Importer, puis choisis le fichier. Il reste sur ton appareil. Une opération déjà présente n'est pas ajoutée deux fois.",
    () => `<div class="gd h"><span>Importer</span><i class="ib on">${svg("imp", 21)}</i></div>`,
  ],
  [
    "Tu ranges ce qu'elle ne connaît pas",
    "L'appli range seule les magasins connus. Pour les autres, elle te demande. Tu réponds une fois, elle s'en souvient pour le même magasin.",
    () =>
      `<div class="gd"><div class="op">${pastille(CL)}<span class="n"><b>Boutique Lila</b><small>C'est quoi ?</small></span><span class="a num">−24,90 €</span></div><div class="gdc"><span class="cc on">Cadeaux</span><span class="cc">Vêtements</span><span class="cc">Maison</span></div></div>`,
  ],
  [
    "Tu regardes ce qu'il te reste",
    "Le grand montant de l'accueil, c'est ton budget du mois moins tes dépenses. Ce n'est pas l'argent qu'il y a sur ton compte. Pour noter une dépense à la main, touche Ajouter.",
    () => `<div class="gd h l"><small>Il te reste</small><strong class="num">412 €</strong><small>1 300 € de budget − 888 € dépensés</small></div>`,
  ],
];
function guide(i) {
  const [t, p, v] = GUIDE[i],
    n = GUIDE.length,
    fin = i === n - 1,
    ob1 = $("ob").classList.contains("on"),
    vue = `<div aria-hidden="true">${v()}</div>`,
    b =
      bt(fin ? (ob1 ? "À toi de jouer" : "J'ai compris") : "Suivant", fin ? "guideFin" : "guide").replace(">", ` data-x="${i + 1}">`) +
      (fin ? "" : bt("Passer", "guideFin", "ghost"));
  if (ob1) etape(i + 1, t, p, vue, b, n);
  else feuille(`<p class="sub" style="margin:0">Étape ${i + 1} sur ${n}</p><h3>${t}</h3><p class="sub">${p}</p>${vue}${b}`);
}
const ob = {
  1: () => etape(1, "On fait connaissance", "", champsProfil() + champCoul(), bt("Continuer", "obn")),
  2: () =>
    etape(
      2,
      "Quand commence ton mois ?",
      "Le 1er, ou le jour où tombe ta paie ou ta pension. Si elle arrive le 28, choisis 28 : elle comptera pour le mois qu'elle finance.",
      champDebut(),
      bt("Continuer", "obn"),
    ),
  3: () =>
    etape(
      3,
      "Tes opérations",
      "Avec le fichier de ta banque, l'appli trouve tes charges fixes et te propose un budget. Tu peux quitter l'appli pour aller le chercher : tu reprendras ici.",
      aide(true) + zone,
      bt("Plus tard, ou je noterai à la main", "ob4x", "ghost"),
    ),
  4: () => {
    nouvFixes();
    if (!E.ops.length) return buOuvrir();
    etape(
      4,
      "Tes charges fixes",
      PF.length
        ? "Voici ce qui semble revenir tous les mois. Décoche ce qui n'en est pas."
        : "Indique le montant de ce que tu paies tous les mois et le jour où c'est prélevé. Laisse vide ce qui ne te concerne pas.",
      PF.length ? `<div class="lst">${lignesFixes(PF)}</div>` : `<div class="lst">${lignesUsu()}</div>`,
      bt("Continuer", "obn"),
    );
  },
  5: () => {
    const b = proposer(),
      t = Object.values(b).reduce((a, v) => a + v, 0);
    etape(
      5,
      "Ton budget du mois",
      t
        ? `Proposé d'après ce que tu dépenses d'habitude : <b>${eur(t)}</b> par mois. Change ce que tu veux.`
        : "Indique ce que tu veux dépenser au maximum. Tu peux laisser vide et y revenir plus tard.",
      `<div class="lst" style="padding-bottom:10px">${listeBud(b)}</div>`,
      bt("C'est parti", "obn"),
    );
  },
};
function suite() {
  if (ET === 1 || ET === 2) lireProfil();
  if (ET === 4) {
    prendreFixes();
    prendreUsu();
  }
  if (ET === 5) lireBud();
  deriver();
  ET++;
  E.prof.et = ET > 5 ? 0 : ET; // si l'appli est fermée en route, on reprend à cette étape
  garder();
  if (ET > 5) {
    E.pret = true;
    garder();
    $("ob").classList.remove("on");
    SEL = null;
    TAB = "accueil";
    rendre();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    if (aClasser().length) setTimeout(() => toast("Dernière étape : classe ce que l'appli n'a pas reconnu"), 900);
  } else ob[ET]();
}

/* ---------- budget pas à pas : une question à la fois, l'anneau se remplit au fur et à mesure ---------- */
// [clé, titre, explication, couleur, icône, catégories]
const BE = [
  ["rev", "Ce qui rentre chaque mois", "Salaire, pension, aides : le total", "var(--grev)", "wal"],
  ["loy", "Loyer ou crédit immobilier", "Montant par mois", "var(--g8)", "home"],
  ["fac", "Tes factures", "Touche celles que tu paies", "var(--g5)", "bolt"],
  ["abo", "Tes abonnements", "Touche ceux que tu as", "var(--g1)", "rep"],
  ["tra", "Transport", "Budget par mois", "var(--g9)", "car", ["Carburant", "Péages, parking, transports"]],
  ["cou", "Courses", "Budget par mois", "var(--g10)", "cart", ["Courses"]],
  ["sor", "Restaurants et sorties", "Budget par mois", "var(--g13)", "fork", ["Restaurants", "Sorties & loisirs"]],
  ["ach", "Achats", "Budget par mois", "var(--g0)", "bag", ["Vêtements", "Shopping & équipement"]],
];
const LOY = "Loyer / crédit immobilier";
// Logos des abonnements courants, pour les reconnaître d'un coup d'œil. Marques de leurs propriétaires.
// Dessins : Simple Icons (CC0), CoreUI Brand Icons / CBI (MIT), SVG Logos (CC0), Arcticons (CC BY-SA 4.0).
// nom, fond, couleur, ce qu'on lit sur le relevé, cadre, dessin, catégorie (« Abonnements » par défaut)
const ABOS = [
  ["Netflix", "#000000", "#e50914", /NETFLIX/, "24 24", `<path fill="currentColor" d="m5.398 0 8.348 23.602c2.346.059 4.856.398 4.856.398L10.113 0H5.398zm8.489 0v9.172l4.715 13.33V0h-4.715zM5.398 1.5V24c1.873-.225 2.81-.312 4.715-.398V14.83L5.398 1.5z"/>`],
  ["Spotify", "#1ed760", "#000000", /SPOTIFY/, "24 24", `<path fill="currentColor" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>`],
  ["Disney+", "#0c1f5c", "#fff", /DISNEY/, "24 24", `<path fill="currentColor" d="M2.96 7.303c-.44 0-.96-.058-.96-.319c0-1.839 3.238-1.918 4.618-1.918c1.799 0 4.097.558 6.055 1.258c2.979 1.08 9.016 4.678 9.016 8.795c0 3.638-3.918 5.377-7.556 5.377a20 20 0 0 1-2.918-.3c-.06.221-.1.38-.24.84a4 4 0 0 1-.7.079l-.459-.039c-.3-.36-.4-.939-.52-1.559c-1.818-1.059-2.999-1.959-3.538-2.579c-.46-.48-.98-1.12-.98-1.739c0-.319.2-.6.66-.918c.94-.7 2.139-1.08 4.098-1.421l.04-.818c.02-.2.22-2.339.68-2.739c.739.6.819 1.219.879 2.139c.02.4.04.819.1 1.259h.28c1.399 0 5.677.359 5.677 2.378c0 .48-.7 1.379-1.38 1.379a1.73 1.73 0 0 1-.879-.259c.299-.341.739-.64.859-.9c-.4-.48-2.558-1.039-4.137-1.039a4 4 0 0 0-.52.02l.02 4.378c.639.4 1.419.439 1.918.439c2.2 0 6.756-.379 6.756-3.938c0-3.518-4.497-6.236-7.855-7.515a19.5 19.5 0 0 0-7.216-1.36a6.6 6.6 0 0 0-1.639.18c-.339.08-.459.16-.459.24c0 .139.679.22.76.26a.2.2 0 0 1 .1.159a.24.24 0 0 1-.08.16c-.081 0-.26.02-.48.02m6.495 7.016c-1.978.161-4.178.361-4.178 1.06c0 .54.92 1.2 1.48 1.619a6.4 6.4 0 0 0 2.518 1.2Zm10.141-8.955a31 31 0 0 0-.038 1.567c0 .272 0 .583.009.933c-.038.176-.291.195-.418.253a1 1 0 0 1-.233-.174V5.482c0-.264.009-.535.009-.944c0-.205 0-.438-.009-.72c0-.175.029-.34.137-.729a.31.31 0 0 1 .272-.204c.223.058.447.155.525.34c-.234.691-.214 1.449-.254 2.139m-.349-.077c.389.019.856.038 1.566.038c.272 0 .584 0 .933-.009c.176.037.196.291.254.417q-.071.129-.175.234h-2.461c-.262 0-.535-.009-.942-.009c-.205 0-.439 0-.72.009c-.176.002-.341-.027-.73-.135a.32.32 0 0 1-.205-.272c.058-.224.156-.448.34-.526c.691.234 1.45.214 2.141.253Z"/>`],
  ["Prime Video", "#0f79ee", "#fff", /PRIME ?VIDEO|AMAZON PRIME/, "24 24", `<path fill="currentColor" d="M19.437 6.004a3.6 3.6 0 0 0 .569.045a1 1 0 0 0 .31-.027a.43.43 0 0 0 .368-.278a.55.55 0 0 0 .013-.251a.36.36 0 0 0-.221-.304a.8.8 0 0 0-.255-.058a.72.72 0 0 0-.757.453a1.3 1.3 0 0 0-.093.334c-.005.08-.005.08.066.086m-.976-.364a1.645 1.645 0 0 1 1.485-1.234a2.2 2.2 0 0 1 .96.092c.596.204.918.846.722 1.445a.9.9 0 0 1-.444.534a1.8 1.8 0 0 1-.6.192a3.2 3.2 0 0 1-1.098-.015a1 1 0 0 0-.132-.02a.8.8 0 0 0 .651.867a2.4 2.4 0 0 0 .904 0c.14-.03.275-.059.415-.093s.198.011.198.155v.356a.22.22 0 0 1-.164.236a2.7 2.7 0 0 1-.569.155a3 3 0 0 1-1.103-.009a1.51 1.51 0 0 1-1.237-1.157a2.67 2.67 0 0 1 .015-1.505Zm.288 5.788a2.4 2.4 0 0 1 .92.035a1.76 1.76 0 0 1 1.282 1.487v.01h-.013v.091a.07.07 0 0 0 .022.072v-.019l.006.009v.555l-.01.019v-.009c-.028.018-.019.043-.019.073v.067a1.66 1.66 0 0 1-1.494 1.561a2.4 2.4 0 0 1-.907-.047a1.55 1.55 0 0 1-1.133-1.013a2.57 2.57 0 0 1 0-1.823a1.58 1.58 0 0 1 1.347-1.068Zm-6.75-6.749q0-.059.015-.115a.145.145 0 0 1 .134-.093h.609a.17.17 0 0 1 .167.134c.025.068.04.133.064.201c.048 0 .078-.031.11-.05a2.5 2.5 0 0 1 .86-.362a1.8 1.8 0 0 1 .723 0a.9.9 0 0 1 .559.375l.027.035v.011c.12-.07.247-.148.378-.214a2.2 2.2 0 0 1 1.093-.242a.964.964 0 0 1 .996.933v2.694c0 .217-.027.246-.246.246H16.9a1 1 0 0 1-.114 0a.14.14 0 0 1-.117-.111a1 1 0 0 1-.009-.159V5.728a1 1 0 0 0-.03-.266a.36.36 0 0 0-.327-.268a1.7 1.7 0 0 0-.829.16a.08.08 0 0 0-.057.088v2.534a1 1 0 0 1-.01.141a.116.116 0 0 1-.116.116h-.736c-.179 0-.218-.043-.218-.221V5.727a1 1 0 0 0-.024-.251a.364.364 0 0 0-.337-.289a1.7 1.7 0 0 0-.844.164a.077.077 0 0 0-.054.093V8.02c0 .177-.04.214-.217.214h-.64c-.171 0-.213-.048-.213-.21Zm2.464 9.017a.2.2 0 0 0-.067-.01a2 2 0 0 0 .051.295a.76.76 0 0 0 .637.578a2.5 2.5 0 0 0 .989-.034a6 6 0 0 0 .314-.077c.14-.034.202.021.202.154v.35a.214.214 0 0 1-.172.247a3.1 3.1 0 0 1-1.038.197a2.7 2.7 0 0 1-.723-.072a1.48 1.48 0 0 1-1.105-1.032a2.7 2.7 0 0 1-.018-1.615a1.68 1.68 0 0 1 1.671-1.239a2.2 2.2 0 0 1 .72.092c.4.112.704.436.789.843a1.4 1.4 0 0 1 0 .534a.89.89 0 0 1-.486.64a2 2 0 0 1-.81.209a3.8 3.8 0 0 1-.96-.061Zm-2.848-2.002c.024-.033.011-.068.011-.101v-1.55c0-.184.033-.217.216-.217h.667c.147.006.189.04.189.189v5.078c0 .134-.045.183-.179.183h-.627a.17.17 0 0 1-.169-.133a.7.7 0 0 0-.052-.168c-.043.007-.063.041-.097.061a1.56 1.56 0 0 1-1.468.251a1.4 1.4 0 0 1-.834-.738a2.3 2.3 0 0 1-.242-1.027a2.7 2.7 0 0 1 .17-1.114a1.5 1.5 0 0 1 .751-.859a1.6 1.6 0 0 1 1.557.101a.3.3 0 0 0 .107.053Zm-.725-3.47h-.666a.3.3 0 0 1-.068 0a.134.134 0 0 1-.134-.124V4.631c0-.115.049-.16.164-.164a18 18 0 0 1 .752 0c.111 0 .145.034.155.144v3.335a1 1 0 0 1-.009.16a.12.12 0 0 1-.116.109h-.081Zm-.95-4.953a.56.56 0 0 1 .584-.533h.058a.6.6 0 0 1 .226.033a.545.545 0 0 1 .373.609a.536.536 0 0 1-.46.486a.9.9 0 0 1-.323 0a.534.534 0 0 1-.458-.6ZM7.129 7.997V4.713c0-.222.024-.246.246-.246h.464a.19.19 0 0 1 .216.163c.034.12.064.239.091.37a.14.14 0 0 0 .083-.059a4 4 0 0 1 .275-.245a1.27 1.27 0 0 1 .876-.266c.126 0 .169.044.179.164c.009.163 0 .332 0 .495a1 1 0 0 1-.011.2a.134.134 0 0 1-.133.133a2 2 0 0 1-.2 0a2.3 2.3 0 0 0-.934.133c-.067.024-.067.072-.067.126v2.434a.12.12 0 0 1-.116.111a1 1 0 0 1-.12 0v.009H7.35a1 1 0 0 1-.106 0a.136.136 0 0 1-.115-.12Zm.822 2.935a.6.6 0 0 1-.174 0a1 1 0 0 1-.16-.019a.545.545 0 0 1-.424-.636a.534.534 0 0 1 .516-.487a.5.5 0 0 1 .1 0a.6.6 0 0 1 .285.049a.51.51 0 0 1 .328.449a.567.567 0 0 1-.471.651Zm.4.777v3.422a.134.134 0 0 1-.121.144h-.8a.134.134 0 0 1-.147-.116v-.024a1 1 0 0 1 0-.091v-3.336c0-.149.041-.191.191-.191h.683c.149.006.192.049.192.198Zm-1.555.043l-.288.767l-.97 2.522c-.009.029-.025.057-.034.086a.236.236 0 0 1-.241.159h-.638a.27.27 0 0 1-.289-.198c-.121-.317-.246-.64-.366-.959q-.437-1.134-.873-2.276a1 1 0 0 1-.063-.189c-.014-.095.019-.143.116-.143h.82c.116 0 .168.077.198.178c.052.183.106.371.163.554c.198.667.391 1.345.588 2.016h.009l.087-.28l.666-2.236l.028-.087a.195.195 0 0 1 .194-.133h.738c.182-.003.221.049.16.222ZM2.714 4.565a.35.35 0 0 1 .289-.098h.444a.19.19 0 0 1 .213.164q.011.073.033.145a.02.02 0 0 0 .018.014a.4.4 0 0 0 .1-.073a1.7 1.7 0 0 1 1.442-.321c.436.104.795.411.965.826a2.3 2.3 0 0 1 .186.725h-.007c.046.404.01.812-.108 1.201a1.76 1.76 0 0 1-.5.8a1.42 1.42 0 0 1-1.134.353a1.64 1.64 0 0 1-.837-.334c-.036.03-.02.067-.02.103v1.369c0 .299 0 .299-.304.299h-.52a.26.26 0 0 1-.267-.115Zm17.609 13.839a.55.55 0 0 1-.16.182a10.6 10.6 0 0 1-1.784 1.134a14 14 0 0 1-3.774 1.278a16 16 0 0 1-2.282.245v.02h-.59v-.016c-.266-.013-.525-.024-.789-.043a14 14 0 0 1-2.087-.32a14.15 14.15 0 0 1-6.259-3.263c-.168-.149-.328-.303-.491-.458a.4.4 0 0 1-.092-.132a.177.177 0 0 1 .089-.233a.18.18 0 0 1 .134 0a1 1 0 0 1 .125.063a18.7 18.7 0 0 0 5.604 2.314a20 20 0 0 0 2.011.362a18.6 18.6 0 0 0 2.92.133a16 16 0 0 0 1.568-.133a19 19 0 0 0 3.577-.815a17 17 0 0 0 1.793-.705a.4.4 0 0 1 .29-.039a.3.3 0 0 1 .218.362l-.02.06Zm.934 1.353a3.3 3.3 0 0 1-.559.688a.36.36 0 0 1-.154.097a.112.112 0 0 1-.154-.112a.6.6 0 0 1 .035-.148c.168-.451.332-.9.463-1.367a5 5 0 0 0 .164-.781a1.6 1.6 0 0 0 0-.289a.37.37 0 0 0-.267-.353a1.8 1.8 0 0 0-.463-.086a7.6 7.6 0 0 0-1.326.058l-.583.073c-.064 0-.12 0-.155-.059a.16.16 0 0 1 .013-.173a.6.6 0 0 1 .147-.134a3.4 3.4 0 0 1 1.181-.511a6 6 0 0 1 .997-.11q.473.002.935.11a1.4 1.4 0 0 1 .251.092c.11.046.187.148.199.267a1.8 1.8 0 0 1 .013.413a5.3 5.3 0 0 1-.733 2.319Zm-2.318-5.2a1 1 0 0 0 .274.009a.64.64 0 0 0 .459-.266a.9.9 0 0 0 .134-.28l-.009.013a1.7 1.7 0 0 0 .068-.617a3 3 0 0 0 0-.266a1.5 1.5 0 0 0-.134-.546a.63.63 0 0 0-.439-.341a.8.8 0 0 0-.275-.01a.64.64 0 0 0-.492.299a1.1 1.1 0 0 0-.134.318a2.6 2.6 0 0 0-.038.848a1.4 1.4 0 0 0 .133.477a.62.62 0 0 0 .452.361Zm-3.202-1.782a.43.43 0 0 0-.359-.582c-.023 0-.042-.009-.066-.009a.73.73 0 0 0-.705.275a1.2 1.2 0 0 0-.191.525c-.014.043.009.063.052.067a5 5 0 0 0 .584.048q.15.008.298-.024a.42.42 0 0 0 .387-.3m-5.438-.232a1 1 0 0 0-.096.237a2.5 2.5 0 0 0-.059.906a1.4 1.4 0 0 0 .134.487a.66.66 0 0 0 .516.356a1.18 1.18 0 0 0 .756-.144a.14.14 0 0 0 .078-.133v-.879h.007c0-.293-.009-.582 0-.88a.136.136 0 0 0-.087-.141a1.46 1.46 0 0 0-.743-.134a.62.62 0 0 0-.506.325M4.595 7.501a.68.68 0 0 0 .444-.171a.73.73 0 0 0 .22-.386a2.5 2.5 0 0 0 .06-.911a1.4 1.4 0 0 0-.123-.491a.59.59 0 0 0-.459-.348a1.3 1.3 0 0 0-.829.125a.145.145 0 0 0-.096.149v1.743a.14.14 0 0 0 .082.133a1.34 1.34 0 0 0 .701.155"/>`],
  ["Canal+", "#000000", "#fff", /CANAL ?(\+|PLUS)|MYCANAL|CANALSAT/, "24 24", `<path fill="currentColor" d="M8.335 17.015c-.115.266-.218.515-.23.539s.145.055.345.055s.37-.025.37-.055a7 7 0 0 0-.236-.988c-.018-.024-.134.176-.249.449M12 14.227H2v6.121h20v-6.121Zm-6.277 3.969a1.3 1.3 0 0 1 .364-.072a2.4 2.4 0 0 1-.055.478c-.072.449-.085.461-.3.534a3 3 0 0 1-.709.073a1.52 1.52 0 0 1-.9-.2a1.734 1.734 0 0 1-.994-1.855a1.8 1.8 0 0 1 .188-.855a1.95 1.95 0 0 1 1.34-1.1a3 3 0 0 1 1.515.1a1.3 1.3 0 0 1 .369.188a1 1 0 0 1-.03.406c-.115.588-.085.558-.4.4a1.273 1.273 0 0 0-1.788.425c-.423.951.346 1.769 1.4 1.478m3.891.928h-.485l-.072-.334l-.073-.339l-.673.018l-.667.018l-.151.3l-.158.3l-.557.019a2.5 2.5 0 0 1-.564-.019c0-.018.418-.86.927-1.878l.922-1.855l.63.018l.636.018l.382 1.788c.206.982.382 1.825.382 1.861c0 .063-.133.085-.479.085m4.449-.031h-1.031l-.648-1.151c-.358-.637-.655-1.133-.655-1.109c0 .109-.309 2.151-.333 2.218c-.018.048-.182.073-.521.073h-.491l.03-.2c.018-.1.133-.915.255-1.8s.23-1.643.242-1.685s.188-.073.57-.073h.545l.588 1.03a10 10 0 0 0 .612 1.006c.024-.024.315-1.848.321-1.993a1.6 1.6 0 0 1 .516-.043c.5 0 .515.006.509.133c0 .079-.115.916-.255 1.867Zm3.763.031h-.5l-.121-.315l-.121-.322l-.667-.018l-.667-.018l-.121.321l-.121.321l-.533.019c-.491.018-.528.006-.491-.091c.024-.061.345-.909.721-1.885l.679-1.77l.545.012l.54.018l.684 1.788c.37.982.679 1.825.679 1.861c.003.057-.132.079-.506.079M21 18.639v.485h-2.362v-3.879h1.152v2.909H21ZM4.716 12.431a8.4 8.4 0 0 0 .155-1.712a18.5 18.5 0 0 1 .522-4a1.35 1.35 0 0 1 .223-.551a5 5 0 0 1 .638 1.441a20.5 20.5 0 0 1 .474 3.232c.068.919.2 1.112.687 1c.213-.058.233-.116.233-.571a14.2 14.2 0 0 1 .764-4.179l.188-.484l.116.29c.058.155.29.919.5 1.693a18 18 0 0 0 .561 1.81c.165.377.213.416.513.416c.416 0 .455-.1.793-1.742c.136-.667.281-1.277.31-1.354a4 4 0 0 1 .329 1.238a17 17 0 0 0 .416 1.713c.126.3.184.338.493.338c.213 0 .368-.058.4-.145a2.7 2.7 0 0 0-.135-.9c-.32-1.18-.32-1.2.077-1.306a2.1 2.1 0 0 0 1.19-1.122l.194-.436l.29.358a1.45 1.45 0 0 0 1.277.649a1.41 1.41 0 0 0 1.18-.513c.339-.319.349-.31.494.368l.087.387l-1.243 1.209a6 6 0 0 0-1.548 1.867c-.416.9-.367 1.4.174 1.916a2.35 2.35 0 0 0 1.819.532c.7-.135 1.529-1.258 1.79-2.438a10.6 10.6 0 0 0 .049-2.583c-.058-.213.029-.3.745-.842C20.632 7.139 21 6.802 21 6.636c0-.329-.745-.368-1.025-.068a10 10 0 0 1-.794.7c-.706.561-.725.551-.9-.416a2 2 0 0 1 .048-1.15a2.77 2.77 0 0 0 .048-1.626a.52.52 0 0 0-.6-.416a.354.354 0 0 0-.378.261a7 7 0 0 0-.164 1.239c-.049.8-.1 1.025-.291 1.306c-.4.58-.812.967-1.025.967c-.445 0-.832-.677-1.074-1.848c-.165-.832-.242-.957-.571-.957c-.348 0-.426.145-.532.919a4.05 4.05 0 0 1-.687 2.128c-.348.387-.551.436-.609.116a22 22 0 0 1-.194-.977a3.7 3.7 0 0 0-.3-.987a.51.51 0 0 0-.7-.155a6.3 6.3 0 0 0-.789 2.13a3.6 3.6 0 0 1-.271.861c-.019-.019-.145-.455-.28-.948C9.4 5.862 8.789 5.078 8.2 5.514a8.8 8.8 0 0 0-.89 1.964c-.058.155-.106.1-.242-.31a4.23 4.23 0 0 0-1.48-2.244c-.484-.184-.735.261-1.181 2.012c-.4 1.548-.6 5.225-.319 5.505a.48.48 0 0 0 .628-.01m13.1-2.97c.049 0 .087.281.087.629a4.03 4.03 0 0 1-.938 2.816c-.407.406-.726.425-1.1.048c-.571-.571-.31-1.229 1-2.583a9 9 0 0 1 .951-.91m-1.45 7.241a44 44 0 0 0-.334 1.007a1.7 1.7 0 0 0 .364.018c.261 0 .364-.025.364-.079a6 6 0 0 0-.334-1c-.012-.015-.042.009-.06.054"/>`],
  ["YouTube", "#ff0000", "#fff", /YOUTUBE/, "24 24", `<path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`],
  ["Apple Music", "#fa243c", "#fff", /APPLE MUSIC/, "24 24", `<path fill="currentColor" d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/>`],
  ["Deezer", "#a238ff", "#fff", /DEEZER/, "24 24", `<path fill="currentColor" d="M.693 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807C.312 4.41 0 5.666 0 7.217s.312 2.808.693 2.808ZM21.038 1.56c-.364 0-.684.805-.91 2.096C19.765 1.446 19.184 0 18.526 0c-.78 0-1.464 2.036-1.784 5-.312-2.158-.788-3.536-1.325-3.536-.745 0-1.386 2.704-1.62 6.472-.442-1.932-1.083-3.145-1.793-3.145s-1.35 1.213-1.793 3.145c-.242-3.76-.874-6.463-1.628-6.463-.537 0-1.013 1.378-1.325 3.535C6.938 2.036 6.262 0 5.474 0c-.658 0-1.247 1.447-1.602 3.665-.217-1.291-.546-2.105-.91-2.105-.675 0-1.221 2.807-1.221 6.272 0 3.466.546 6.273 1.221 6.273.277 0 .537-.476.736-1.273.32 2.928.996 4.938 1.776 4.938.606 0 1.143-1.204 1.507-3.11.251 3.622.875 6.195 1.602 6.195.46 0 .875-1.023 1.187-2.677C10.142 21.6 11 24 12.004 24c1.005 0 1.863-2.4 2.235-5.822.312 1.654.727 2.677 1.186 2.677.728 0 1.352-2.573 1.603-6.195.364 1.906.9 3.11 1.507 3.11.78 0 1.455-2.01 1.775-4.938.208.797.46 1.273.737 1.273.675 0 1.22-2.807 1.22-6.273-.008-3.457-.553-6.272-1.23-6.272ZM23.307 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807-.381 0-.693 1.256-.693 2.807s.312 2.808.693 2.808Z"/>`],
  ["iCloud", "#3693f3", "#fff", /ICLOUD/, "24 24", `<path fill="currentColor" d="M13.762 4.29a6.51 6.51 0 0 0-5.669 3.332 3.571 3.571 0 0 0-1.558-.36 3.571 3.571 0 0 0-3.516 3A4.918 4.918 0 0 0 0 14.796a4.918 4.918 0 0 0 4.92 4.914 4.93 4.93 0 0 0 .617-.045h14.42c2.305-.272 4.041-2.258 4.043-4.589v-.009a4.594 4.594 0 0 0-3.727-4.508 6.51 6.51 0 0 0-6.511-6.27z"/>`],
  ["Basic-Fit", "#ff6a00", "#fff", /BASIC.?FIT/, "48 48", `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="m25.71 21.93l-.607-1.085c.147-.768.268-1.578-.146-2.515c-.182-.41.147-1.294.17-2.043c.022-.742-.361-.761-.22-2.158c.315.01.753-.358.369-.481c-.04-.327-.017-1.178-.41-1.199c-.39-.02-.839.204-1.125.5c-.309.319-.034.677.212.98c-.126 1.83-.585 2.25-.21 3.74c-.25 2.54-.349 2.656-.296 4.546c-2.186 3.164-1.746 3.03-2.259 4.599c-2.227 3.491-1.84 7.726-2.066 8.458c-.338.863-.846 1.763-.965 2.578l-.369 2.521l-1.088 1.996c-.477.876.773 1.483 1.354.907c.473-.546.966-1.072 1.747-1.301c.019-.952.047-1.904.226-2.808c.16-.805.86-2.086.904-3.407l1.794-3.386c.15-.284.63-.285.862.068l1.422 2.166c.462.703.86 1.062 1.085 2.038c.568 1.434 1.69 2.621 2 3.375c.091.94-.023 1.453.74 1.668l-.064.817c1.15.146 1.425.683 3.603.58c.241-.322-.13-1.117-1.002-1.477c-.786-.325-1.23-1.792-1.775-2.94c-.249-1.275-.76-1.89-1.416-2.835c-.823-1.187-.345-2.428-1.829-4.535c-.044-.847-.425-1.41-.829-1.953l.227-.503c.29-.643.539-1.02.522-1.97c.864-.414 1.783-1.499 1.295-2.43c-.254-.485-.588-.93-.452-1.39c.306-1.028 1.912-1.027 1.76-3.06c-.106-1.396-1.88-1.44-2.484-.817c-.606.625-.64 1.582-.2 2.304zm.427-10.882l6.453.028m-17.18-.074l6.437.028m1.947-6.53l.121 4.812m-1.514.681l-2.963-3.236m9.11-.285l-3.133 3.376"/>`, "Sport"],
  ["Fitness Park", "#ffd800", "#17141f", /FITNESS.?PARK/, "48 48", `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M13.791 8.531c9.642 1.561 23.859 12.716 11.405 32.97"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M16.348 41.5c4.567-4.404 7.22-8.721 7.22-14.223c0-6.62-3.385-12.257-10.89-12.257c-4.95 0-7.178 2.557-7.178 5.736c0 4.26 3.425 5.473 5.538 5.473c3.048 0 4.064-3.016 4.064-3.016M32.8 41.5c4.456-11.339 6.967-21.015-6.162-35m13.109 35c4.14-12.06 3.411-21.046-.852-29.101"/>`, "Sport"],
  ["ChatGPT", "#0d0d0d", "#fff", /OPENAI|CHATGPT/, "24 24", `<path fill="currentColor" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>`],
  ["HBO Max", "#000000", "#fff", /HBO ?MAX/, "24 24", `<path fill="currentColor" d="M7.042 16.896H4.414v-3.754H2.708v3.754H.01L0 7.22h2.708v3.6h1.706v-3.6h2.628zm12.043.046C21.795 16.94 24 14.689 24 11.978a4.89 4.89 0 0 0-4.915-4.92c-2.707-.002-4.09 1.991-4.432 2.795.003-1.207-1.187-2.632-2.58-2.634H7.59v9.674l4.181.001c1.686 0 2.886-1.46 2.888-2.713.385.788 1.72 2.762 4.427 2.76zm-7.665-3.936c.387 0 .692.382.692.817 0 .435-.305.817-.692.817h-1.33v-1.634zm.005-3.633c.387 0 .692.382.692.817 0 .436-.305.818-.692.818h-1.33V9.373zm1.77 2.607c.305-.039.813-.387.992-.61-.063.276-.068 1.074.006 1.35-.204-.314-.688-.701-.998-.74zm3.43 0a2.462 2.462 0 1 1 4.924 0 2.462 2.462 0 0 1-4.925 0zm2.462 1.936a1.936 1.936 0 1 0 0-3.872 1.936 1.936 0 0 0 0 3.872Z"/>`],
  ["Apple TV", "#000000", "#fff", /APPLE TV/, "24 24", `<path fill="currentColor" d="M20.57 17.735h-1.815l-3.34-9.203h1.633l2.02 5.987c.075.231.273.9.586 2.012l.297-.997.33-1.006 2.094-6.004H24zm-5.344-.066a5.76 5.76 0 0 1-1.55.207c-1.23 0-1.84-.693-1.84-2.087V9.646h-1.063V8.532h1.121V7.081l1.476-.602v2.062h1.707v1.113H13.38v5.805c0 .446.074.75.214.932.14.182.396.264.75.264.207 0 .495-.041.883-.115zm-7.29-5.343c.017 1.764 1.55 2.358 1.567 2.366-.017.042-.248.842-.808 1.658-.487.71-.99 1.418-1.79 1.435-.783.016-1.03-.462-1.93-.462-.89 0-1.17.445-1.913.478-.758.025-1.344-.775-1.838-1.484-.998-1.451-1.765-4.098-.734-5.88.51-.89 1.426-1.451 2.416-1.46.75-.016 1.468.512 1.93.512.461 0 1.327-.627 2.234-.536.38.016 1.452.157 2.136 1.154-.058.033-1.278.743-1.27 2.219M6.468 7.988c.404-.495.685-1.18.61-1.864-.585.025-1.294.388-1.723.883-.38.437-.71 1.138-.619 1.806.652.05 1.328-.338 1.732-.825Z"/>`],
  ["Paramount+", "#0064ff", "#fff", /PARAMOUNT/, "24 24", `<path fill="currentColor" d="M16.347 21.373c.057-.084.151-.314-.025-.74l-.53-1.428c-.073-.182.084-.293.19-.173 0 0 1.004 1.157 1.264 1.64l.495.822c.425.028 1.6.06 2.732.06a3.26 3.26 0 0 1-.316-.364c-1.93-2.392-3.154-3.724-3.166-3.737-.391-.426-.572-.508-.87-.643a4.82 4.82 0 0 1-.138-.065v.364c0 .047-.057.073-.086.022l-2.846-5.001a1.598 1.598 0 0 0-.508-.587l-.277-.194-1.354 3.123c.212 0 .354.216.27.409l-1.25 2.893h1.147c.443 0 .883.087 1.294.255l.302.125s-.913 1.878-.913 2.867c0 .181.028.362.075.534h2.104l-.096-.595s1.266.294 2.502.413M12 2.437c-6.627 0-12 5.373-12 12 0 2.669.873 5.133 2.346 7.126.503-.218.783-.542.983-.791l2.234-2.858a.467.467 0 0 1 .179-.138l.336-.146 3.674-4.659.534-.417 1.094-1.524a.482.482 0 0 1 .101-.102l.478-.347a.34.34 0 0 1 .398-.004l.578.407c.308.216.557.504.726.84l2.322 4.077c.051.09.09.129.182.174.454.227.732.268 1.33.913.277.304 1.495 1.666 3.203 3.784.236.318.538.588.963.783A11.948 11.948 0 0 0 24 14.437c0-6.627-5.373-12-12-12M3.236 15.1l-.778-.253-.48.662v-.818l-.778-.253.778-.253v-.818l.48.662.778-.253-.48.662Zm-.185 2.676-.252.778-.253-.778h-.818l.661-.481-.253-.777.663.48.66-.48-.252.777.662.481Zm.156-6.195.253.778-.661-.48-.663.48.253-.778-.66-.48h.817l.253-.778.252.777h.818Zm1.314-1.76L4.04 9.16l-.778.253.48-.661-.48-.663.778.254.48-.662v.818l.778.253-.777.252Zm2.045-2.862-.253.777-.252-.777h-.818l.662-.48-.253-.778.661.48.661-.48-.252.777.662.48Zm2.577-1.313-.48.661V5.49l-.779-.254.778-.253v-.817l.48.66.78-.253-.481.663.48.66zm3.265-.75.253.778-.661-.48-.662.48.252-.777-.66-.481h.818L12 3.637l.252.778h.818zm2.93.595v.816l-.481-.661-.777.252.48-.662-.48-.662.777.253.48-.66v.817l.779.252zm5.426 8.285.778.253.48-.662v.818l.778.253-.778.253v.818l-.48-.662-.778.253.48-.662zm-3.077-6.04-.253-.777h-.818l.662-.48-.253-.778.662.48.662-.48-.254.778.662.48h-.818zm1.792 2.086v-.818l-.777-.252.777-.253V7.68l.481.662.777-.254-.48.663.48.66-.777-.252zm1.469 1.278.253-.777.254.777h.816l-.66.481.252.778-.662-.48-.661.48.253-.778-.662-.48zm.506 6.676-.253.778-.253-.778h-.817l.662-.481-.253-.777.66.48.663-.48-.253.777.661.481zm-12.08-.615.76-1.588c.024-.048-.032-.108-.067-.067l-.664.668c-.313.329-.847 1.25-.95 1.421l-.808 1.335a.109.109 0 0 1 .1.162l-.739 1.238c-.18.309.145.523.189.452 1.157-1.868 1.832-1.719 1.832-1.719l.387-.897c.022-.047-.001-.1-.05-.12-.12-.05-.316-.27.01-.885z"/>`],
  ["Crunchyroll", "#ff5e00", "#fff", /CRUNCHYROLL/, "24 24", `<path fill="currentColor" d="M2.909 13.436C2.914 7.61 7.642 2.893 13.468 2.898c5.576.005 10.137 4.339 10.51 9.819q.021-.351.022-.706C24.007 5.385 18.64.006 12.012 0S.007 5.36 0 11.988 5.36 23.994 11.988 24q.412 0 .815-.027c-5.526-.338-9.9-4.928-9.894-10.538Zm16.284.155a4.1 4.1 0 0 1-4.095-4.103 4.1 4.1 0 0 1 2.712-3.855 8.95 8.95 0 0 0-4.187-1.037 9.007 9.007 0 1 0 8.997 9.016q-.001-.847-.15-1.651a4.1 4.1 0 0 1-3.278 1.63Z"/>`],
  ["DAZN", "#f8f8f5", "#0c161c", /\bDAZN\b/, "24 24", `<path fill="currentColor" d="M14.774 8.291l.772-2.596.79 2.596zm3.848 2.268l-2.025-6.128c-.045-.135-.097-.224-.154-.266-.059-.041-.152-.063-.28-.063h-1.12a.485.485 0 0 0-.284.068c-.06.045-.11.132-.149.261l-2.045 6.128c-.025.032-.038.096-.038.192 0 .149.09.223.27.223h.84c.076 0 .139-.003.187-.01a.207.207 0 0 0 .116-.048.326.326 0 0 0 .077-.116c.022-.051.046-.119.072-.202l.318-1.071h2.306l.327 1.051c.026.09.051.16.077.213a.395.395 0 0 0 .087.12c.031.028.07.047.114.053h.002c.045.006.103.01.173.01h.897c.18 0 .27-.074.27-.223a.59.59 0 0 0-.005-.09.878.878 0 0 0-.036-.108l.003.006zm-.994 2.467h-.646c-.168 0-.279.024-.333.072-.055.049-.082.147-.082.295v3.638l-1.91-3.647c-.076-.155-.152-.253-.226-.295-.074-.041-.204-.063-.39-.063h-.599c-.167 0-.278.025-.332.073-.055.048-.082.147-.082.294v6.138c0 .148.025.246.077.294.052.048.16.072.328.072h.656c.167 0 .278-.024.332-.072.055-.048.082-.146.082-.294v-3.648l1.91 3.657c.077.155.152.253.227.295.073.042.204.062.39.062h.598c.167 0 .278-.024.333-.072.054-.048.082-.146.082-.294v-6.138c0-.148-.028-.246-.082-.294-.055-.048-.166-.073-.333-.073zm3.203-.581l1.665 1.665v8.385H1.505V14.11l1.663-1.664a.63.63 0 0 0 0-.89L1.504 9.891V1.505h20.991v8.384l-1.665 1.666a.63.63 0 0 0 0 .89zM24 0H0v10.613L1.387 12 0 13.387V24h24V13.387L22.613 12 24 10.613zM10.67 18.469H7.96l2.855-4.014a.67.67 0 0 0 .087-.155.425.425 0 0 0 .019-.135v-.772c0-.148-.028-.246-.082-.294-.055-.048-.166-.073-.334-.073H6.382c-.149 0-.245.028-.29.082-.045.055-.068.169-.068.343v.58c0 .172.023.287.068.341.045.055.141.083.29.083h2.545L6.11 18.469a.438.438 0 0 0-.107.27v.792c0 .148.027.245.082.294.055.048.167.072.334.072h4.25c.148 0 .245-.027.29-.081.045-.055.068-.17.068-.344v-.579c0-.173-.023-.287-.068-.342-.045-.055-.142-.082-.29-.082zM9.408 8.233c0 .264-.017.484-.052.661-.036.177-.093.32-.174.43a.648.648 0 0 1-.318.231 1.523 1.523 0 0 1-.487.068h-.79v-4.17h.79c.366 0 .63.11.79.324.16.215.241.571.241 1.067v1.389zm1.38-2.789c-.225-.457-.533-.795-.921-1.013-.39-.219-.88-.328-1.47-.328H6.418c-.167 0-.278.024-.333.072-.054.049-.082.147-.082.294v6.138c0 .148.028.246.082.295.055.048.166.072.333.072h2.218c1.048 0 1.765-.447 2.15-1.342.09-.205.153-.413.188-.622a4.91 4.91 0 0 0 .054-.796V6.911c0-.367-.018-.656-.054-.868a2.2 2.2 0 0 0-.193-.612l.006.013z"/>`],
  ["beIN", "#5c2d91", "#fff", /\bBEIN\b/, "48 48", `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M24.991 19.844a3.616 3.616 0 1 1 .564-1.94h-4.13m-11.925 0a3.617 3.617 0 1 0 7.233 0a3.617 3.617 0 1 0-7.233 0v-6.318m19.437 9.83v-5.148c0-1.725 2.246-2.563 3.328-1.037c1.128 1.59 3.018 5.428 3.018 5.428c.847 1.405 3.217.5 3.217-.992v-5.276m-11.355 0v7.025m1.594 9.527l-9.478 5.472V25.471z"/><rect width="37" height="37" x="5.5" y="5.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" rx="4" ry="4"/>`],
  ["PlayStation", "#0070d1", "#fff", /PLAYSTATION/, "24 24", `<path fill="currentColor" d="M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z"/>`],
  ["Xbox", "#107c10", "#fff", /\bXBOX\b/, "24 24", `<path fill="currentColor" d="M4.102 21.033C6.211 22.881 8.977 24 12 24c3.026 0 5.789-1.119 7.902-2.967 1.877-1.912-4.316-8.709-7.902-11.417-3.582 2.708-9.779 9.505-7.898 11.417zm11.16-14.406c2.5 2.961 7.484 10.313 6.076 12.912C23.002 17.48 24 14.861 24 12.004c0-3.34-1.365-6.362-3.57-8.536 0 0-.027-.022-.082-.042-.063-.022-.152-.045-.281-.045-.592 0-1.985.434-4.805 3.246zM3.654 3.426c-.057.02-.082.041-.086.042C1.365 5.642 0 8.664 0 12.004c0 2.854.998 5.473 2.661 7.533-1.401-2.605 3.579-9.951 6.08-12.91-2.82-2.813-4.216-3.245-4.806-3.245-.131 0-.223.021-.281.046v-.002zM12 3.551S9.055 1.828 6.755 1.746c-.903-.033-1.454.295-1.521.339C7.379.646 9.659 0 11.984 0H12c2.334 0 4.605.646 6.766 2.085-.068-.046-.615-.372-1.52-.339C14.946 1.828 12 3.545 12 3.545v.006z"/>`],
  ["Google One", "#fff", "#17141f", /GOOGLE ?ONE|GOOGLE STORAGE/, "256 516", `<defs><linearGradient id="SVGDvi8keKw" x1="50%" x2="50%" y1="100.777%" y2="-.04%"><stop offset="0%" stop-color="#1a73e8"/><stop offset="100%" stop-color="#4285f4"/></linearGradient></defs><path fill="#34a853" d="M256 404.228v54.076c0 31.638-25.573 57.3-57.122 57.3c-31.55 0-57.124-25.633-57.124-57.3V316.726z"/><path fill="url(#SVGDvi8keKw)" d="M256 57.299v346.929l-114.246-87.502V178.752l93.477-77.278c13.71-11.307 20.77-27.682 20.77-44.175"/><path fill="#ea4335" d="M255.971 55.307c.03.644.03 1.289.03 1.963c0 16.492-7.06 32.868-20.77 44.175l-93.477 77.278V57.299c0-18.748 8.994-35.446 22.967-45.904a38 38 0 0 1 3.076-2.138c.498-.322.966-.645 1.464-.938c.908-.585 1.875-1.113 2.754-1.581l2.52-1.26l2.108-.967c.85-.351 1.7-.703 2.608-1.025c.85-.322 1.757-.615 2.636-.908c1.64-.498 3.31-.967 5.039-1.318c.498-.118 1.025-.205 1.581-.323l1.143-.175c.674-.118 1.347-.205 2.021-.293a32 32 0 0 1 2.402-.264c.645-.059 1.29-.117 1.934-.146c.937-.03 1.904-.059 2.87-.059h.03c2.08 0 4.101.117 6.152.322q1.493.176 3.075.44c.996.146 1.992.351 3.047.586c.996.205 1.992.468 2.988.761c.82.205 1.67.469 2.49.762c1.611.527 3.222 1.113 4.746 1.787a78 78 0 0 1 2.285 1.025c.966.469 1.933.967 2.87 1.465a59 59 0 0 1 4.102 2.519c.146.117.292.205.439.293c1.435.996 2.812 2.08 4.189 3.193c.674.586 1.347 1.142 2.021 1.758l.059.058c.644.615 1.289 1.23 1.933 1.875s1.29 1.318 1.904 1.963c1.26 1.347 2.402 2.783 3.486 4.247c.762.996 1.465 2.05 2.139 3.076c.322.498.644.967.937 1.465c.586.908 1.113 1.875 1.582 2.754c.352.703.908 1.845 1.26 2.519c.322.703.644 1.406.937 2.109c.352.85.703 1.728 1.025 2.607c.323.85.616 1.758.88 2.637c.38 1.26.702 2.519.995 3.75c.176.585.293 1.142.381 1.728c.176.82.322 1.61.469 2.402c.117.644.175 1.289.263 1.933c.118.791.205 1.582.264 2.402c.059.645.117 1.29.146 1.934c-.029.293 0 .615 0 .937"/><path fill="#fbbc04" d="M162.494 13.065a39 39 0 0 1 2.168-1.67c-13.914 10.458-22.908 27.127-22.908 45.904v121.453l-48.51 40.162c-10.605 8.817-23.436 13.065-36.237 13.065c-16.434 0-32.75-7.09-44-20.828C-7 186.72-3.543 150.63 20.741 130.534z"/>`],
  ["Audible", "#f8991c", "#17141f", /AUDIBLE/, "24 24", `<path fill="currentColor" d="M12.008 17.362L24 9.885v2.028l-11.992 7.509L0 11.912V9.886l12.008 7.477zm0-9.378c-2.709 0-5.085 1.363-6.448 3.47.111-.111.175-.175.286-.254 3.374-2.804 8.237-2.17 10.883 1.362l1.758-1.124c-1.394-2.044-3.786-3.454-6.48-3.454m0 3.47a4.392 4.392 0 0 0-3.548 1.821 3.597 3.597 0 0 1 2.139-.697c1.299 0 2.455.666 3.232 1.79l1.679-1.045c-.729-1.157-2.028-1.87-3.501-1.87M3.897 8.412c4.943-3.897 11.929-2.836 15.652 2.344l.031.032 1.822-1.125a11.214 11.214 0 0 0-9.394-5.085c-3.897 0-7.366 1.996-9.394 5.085.364-.412.824-.903 1.283-1.251"/>`],
  ["Strava", "#fc4c02", "#fff", /\bSTRAVA\b/, "24 24", `<path fill="currentColor" d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169"/>`, "Sport"],
  ["Duolingo", "#58cc02", "#fff", /DUOLINGO/, "24 24", `<path fill="currentColor" d="M14.484 18.213c1.142 1.033 2.657 1.662 4.316 1.662l.294-.001c1.985-.038 3.749-.976 4.905-2.422v1.98c0 2.522-2.043 4.568-4.567 4.568H4.569C2.045 23.998.002 21.954.002 19.43v-1.92c1.181 1.443 2.976 2.365 4.985 2.365l.35-.001c1.61-.027 3.076-.646 4.191-1.648.555.764 1.456 1.26 2.473 1.26 1.023 0 1.928-.502 2.483-1.273zm-5.349-.996c-.989 1.022-2.375 1.658-3.909 1.658h-.239c-2.229 0-4.146-1.343-4.987-3.262v-7.16c.281-.64.68-1.216 1.169-1.699-.035-.731.132-1.469.511-2.128.256-.44.867-.504 1.21-.124l.766.851c.007-.003.014-.003.021-.005-.098-.78.037-1.587.419-2.308.24-.45.757-.53 1.114-.164 0 0 3.939 3.979 4.035 4.084 1.542 1.348 4.066 1.287 5.686-.18.002-.003.007-.005.009-.007.042-.042 3.855-3.9 3.855-3.9.3361-.3451.8619-.3101 1.113.164.385.724.518 1.535.417 2.32.002.001.003.001.004.002l.007.002c.001 0 .002 0 .003.001l.776-.86c.342-.38.954-.316 1.207.124.387.673.553 1.427.509 2.173.496.501.897 1.099 1.169 1.762v6.941c-.816 1.978-2.761 3.373-5.032 3.373H18.8c-1.547 0-2.945-.648-3.936-1.686a.8386.8386 0 0 0-.009-.067c.313-.017.528-.162.688-.33.152-.16.299-.397.299-.776 0 0-.022-.312-.024-.324.693.767 1.696 1.249 2.811 1.249 2.092 0 3.787-1.696 3.787-3.787v-2.243c0-2.092-1.697-3.787-3.787-3.787-2.093 0-3.787 1.695-3.787 3.787v2.243c0 .266.027.526.079.776-.712-.784-1.744-1.278-2.842-1.278-1.239 0-2.339.523-3.064 1.355.063-.274.097-.56.097-.853v-2.243c0-2.092-1.697-3.787-3.788-3.787-2.09 0-3.787 1.695-3.787 3.787v2.243c0 2.093 1.697 3.787 3.787 3.787 1.151 0 2.182-.513 2.876-1.322-.008.035-.039.395-.039.395 0 .378.147.616.298.775.16.168.374.312.688.331a.7783.7783 0 0 0-.012.097zm.997.073c.729.131 1.733.305 1.792.305h.157c.059 0 1.789-.303 1.789-.303-.327.705-1.041 1.194-1.869 1.194-.829 0-1.543-.49-1.869-1.196zm-.971-1.379c.246-1.313 1.462-2.259 2.918-2.259 1.324 0 2.521.97 2.763 2.259v.105c0 .082-.029.115-.103.106l-2.658.473h-.157l-2.66-.476c-.075.01-.103-.023-.103-.105Zm8.023-6.392c.255-.14.549-.22.861-.22.992 0 1.798.804 1.798 1.798v1.919c0 .991-.804 1.797-1.798 1.797-.991 0-1.797-.803-1.797-1.797v-1.542c.034.003.068.005.103.005.64 0 1.16-.518 1.16-1.156 0-.312-.125-.596-.327-.804zM5.162 9.461c.227-.104.48-.162.746-.162.991 0 1.798.804 1.798 1.798v1.919c0 .991-.804 1.797-1.798 1.797-.991 0-1.797-.803-1.797-1.797v-1.571c.089.022.182.034.278.034.641 0 1.16-.518 1.16-1.156 0-.342-.149-.65-.387-.862ZM.002 6.554V4.568C.002 2.044 2.045 0 4.569 0h14.865c2.522 0 4.565 2.044 4.565 4.568v2.041a5.1847 5.1847 0 0 0-.164-.197 4.8592 4.8592 0 0 0-.646-2.284c-.433-.754-1.315-1.037-2.07-.786a4.785 4.785 0 0 0-.327-.774h-.001c-.287-.54-.758-.835-1.248-.908-.493-.073-1.033.072-1.464.515l-3.82 3.864c-1.226 1.11-3.127 1.199-4.313.205-.103-.109-4.025-4.071-4.025-4.071-.427-.438-.966-.584-1.46-.51-.489.073-.961.367-1.248.907v.002c-.133.25-.241.508-.327.771-.753-.252-1.635.029-2.071.782 0 0-.001.001-.001.002-.4.694-.613 1.459-.645 2.23-.057.065-.113.13-.167.197z"/>`],
  ["Qobuz", "#000000", "#fff", /QOBUZ/, "48 48", `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M39.203 39.203A21.43 21.43 0 0 0 45.5 24c0-11.874-9.626-21.5-21.5-21.5S2.5 12.126 2.5 24S12.126 45.5 24 45.5c4.89 0 9.4-1.633 13.012-4.383"/><circle cx="24" cy="24" r="4.873" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M32.944 32.944L45.5 45.5"/>`],
  ["Le Monde", "#fff", "#17141f", /^LE ?MONDE$|LEMONDE|LE MONDE (ABO|FR)/, "48 48", `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="m42.959 36.337l-4.71 2.855c-1.904-1.24-2.424-1.686-2.424-2.427s-.069-15.535-.069-16.494s.163-2.888 3.292-4.896m2.276-1.792s-1.642 1.564-1.626 3.342s.043 16.512.043 17.945s.675 1.713 1.83 2.276m-8.752-25.4l6.186 3.642l4.495-3.425m-13.507 1.473l5.536-3.488c4.47 2.41 4.702 2.997 6.956 2.753m-22.291.66l5.526-3.384l4.229 3.322s.042 22.11.042 23.048s-.408.904-4.006 2.878l-.017-24.134c0-.88-1.019-1.552-3.096-3.395M10.42 8.509c-1.15 1.65-2.946 3.415-2.07 4.485c1.899 2.32 7.6-2.273 7.6 2.583v13.859c0 2.714-1.492 3.695-1.492 3.695c3.765-2.678 5.642-2.933 5.647-5.953l.022-14.62c.002-1.317-1.097-2.401-2.01-2.683c-4.199-.817-7.57 4.135-8.89.246m12.128 25.798l-5.204 3.209s-.911-2.219-4.005-2.278C7.28 36.758 4.5 39.491 4.5 39.491c1.712-1.578 4.698-3.801 7.544-4.42c3.351-.727 5.429-.25 7.431 1.96"/>`],
  ["NordVPN", "#3e5fff", "#fff", /NORD ?VPN/, "24 24", `<path fill="currentColor" d="M2.2838 21.5414A11.9866 11.9866 0 010 14.4832C0 7.8418 5.3727 2.4586 12 2.4586c6.6279 0 12 5.3832 12 12.0246a11.9853 11.9853 0 01-2.2838 7.0582l-5.7636-9.3783-.5565.9419.5645 2.6186L12 8.9338l-2.45 4.1447.5707 2.6451-2.0764-3.5555-5.7605 9.3733z"/>`],
];
// la marque reconnue dans un nom ou un libellé de banque
const MARQ = new Map();
const marqueDe = (t) => {
  if (!MARQ.has(t)) {
    const p = M.plat(t);
    MARQ.set(t, ABOS.find((x) => x[3].test(p) || M.plat(x[0]) === p) || null);
  }
  return MARQ.get(t);
};
const logo = (a) => `<svg viewBox="0 0 ${a[4]}" aria-hidden="true">${a[5]}</svg>`;
// pastille ronde : le logo si on connaît la marque, sinon l'icône de la catégorie
const rond = (nom, c, g) => {
  const a = c === CL ? null : marqueDe(nom);
  return a ? `<span class="r lg" style="--c:${a[1]};color:${a[2]}">${logo(a)}</span>` : pastille(c, g);
};
// des dessins différents pour les factures qui se ressemblent
const IFAC = [
  [/AUTO/, "car"],
  [/HABITATION/, "home"],
  [/MUTUELLE/, "cross"],
];
let B = null; // réponses en cours ; rien n'est enregistré avant la fin
const buBase = () => JSON.stringify([E.fixes, E.cats.map((c) => [c.n, c.b]), E.prof.rev || 0]);
const buCats = (e) => (e[5] || []).map(existe).filter((c, i, L) => c !== CL && L.indexOf(c) === i);
const buVars = () => BE.flatMap(buCats);
const facCats = () => USU.map((u) => existe(u[1])).filter((c) => c !== CL && c !== existe(LOY) && c !== existe("Abonnements"));
// à quelle question appartient une charge fixe
const buDe = (f) => (f.c === existe(LOY) ? "loy" : buVars().includes(f.c) ? "" : facCats().includes(f.c) ? "fac" : "abo");
const somme = (L) => L.reduce((a, v) => a + v, 0);
const buFx = (k) => B.fx.filter((f) => buDe(f) === k);
// budget de chaque catégorie si on enregistre maintenant
function buFutur() {
  const par = (L, c) => somme(L.filter((f) => f.c === c).map((f) => f.montant)),
    r = {};
  E.cats.forEach((c) => {
    if (c.t !== "D") return;
    if (c.n in B.v) return (r[c.n] = B.v[c.n]);
    const o = par(E.fixes, c.n),
      n = par(B.fx, c.n);
    r[c.n] = Math.abs(o - n) < 0.005 && (c.b > 0 || !n) ? c.b : Math.ceil(n + Math.max(0, c.b - Math.ceil(o)) - 0.001);
  });
  return r;
}
const buVal = (k) => (k === "rev" ? B.rev : BE.find((e) => e[0] === k)[5] ? somme(buCats(BE.find((e) => e[0] === k)).map((c) => B.v[c] || 0)) : somme(buFx(k).map((f) => f.montant)));
function buTot() {
  const tot = somme(Object.values(buFutur())),
    P = BE.slice(1).map((e) => ({ k: e[0], c: e[3], v: buVal(e[0]) }));
  P.push({ k: "", c: "var(--mut)", v: tot - somme(P.map((p) => p.v)) });
  const der = P[P.length - 1];
  if (der.v <= B.fx.length) der.v = 0; // simple arrondi des charges fixes à l'euro
  return { tot, P, reste: B.rev - tot };
}
function buOuvrir() {
  const rev = () => {
    const c = M.moisDe(auj(), E.prof.debut),
      L = MLIST.filter((m) => m < c).slice(-3).map((m) => stats(m).sal).filter((v) => v > 0);
    return L.length ? Math.round(somme(L) / L.length) : 0;
  };
  if (!B || B.base !== buBase()) {
    B = { i: 0, base: buBase(), rev: E.prof.rev || rev(), fx: E.fixes.map((f) => Object.assign({}, f)), v: {}, t: null };
    buVars().forEach((c) => (B.v[c] = CATI[c].b || 0));
  }
  B.t = null;
  $("toast").classList.remove("on");
  $("ob").classList.add("on");
  if (E.pret && !OUV) {
    // plein écran, mais le bouton retour du téléphone le ferme comme une fenêtre
    OUV = true;
    document.documentElement.classList.add("feu");
    FERM = () => $("ob").classList.remove("on");
    try {
      if (window === top) history.pushState({ f: 1 }, "");
    } catch (e) {}
  }
  buVoir();
}
const buAnneau = (g) => {
  const T = buTot();
  return `<div class="ban ${g ? "gd2" : ""}" id="ban"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53" style="stroke:var(--card2)"/>${T.P.map((p) => `<circle class="s" cx="60" cy="60" r="53" style="stroke:${p.c}" stroke-dasharray="0 400"/>`).join("")}</svg><div><b class="num" data-p></b><small></small></div></div>`;
};
// met à jour l'anneau et le montant du milieu sans redessiner l'écran
function buMaj(frappe) {
  const T = buTot(),
    C = 2 * Math.PI * 53,
    base = Math.max(B.rev, T.tot, 1),
    el = $("ban");
  if (!el) return;
  let a = 0;
  if (B.arcs && !el.dataset.ok)
    el.querySelectorAll(".s").forEach((s, i) => {
      s.setAttribute("stroke-dasharray", B.arcs[i][0]);
      s.setAttribute("stroke-dashoffset", B.arcs[i][1]);
    });
  if (!el.dataset.ok) el.getBoundingClientRect(); // départ de l'animation
  el.dataset.ok = 1;
  B.arcs = [];
  el.querySelectorAll(".s").forEach((s, i) => {
    const l = (T.P[i].v / base) * C;
    s.setAttribute("stroke-dasharray", `${l < 0.2 ? 0 : Math.max(0.8, l - 1.2).toFixed(1)} ${C.toFixed(1)}`);
    s.setAttribute("stroke-dashoffset", (-a).toFixed(1));
    s.style.opacity = l < 0.2 ? 0 : 1;
    B.arcs.push([s.getAttribute("stroke-dasharray"), s.getAttribute("stroke-dashoffset")]);
    a += l;
  });
  const b = el.querySelector("b");
  const vise = B.rev ? Math.abs(T.reste) : T.tot,
    de = frappe || B.aff == null || DOUX.matches ? vise : B.aff,
    t0 = performance.now();
  B.aff = vise;
  b.textContent = eur(de);
  cancelAnimationFrame(buMaj.r);
  (function pas(t) {
    const k = de === vise ? 1 : Math.min(1, Math.max(0, (t - t0) / 250));
    b.textContent = eur(de + (vise - de) * (1 - Math.pow(1 - k, 3)));
    if (k < 1) buMaj.r = requestAnimationFrame(pas);
  })(t0);
  b.className = "num " + (B.rev && T.reste < -0.5 ? "ko" : "");
  el.querySelector("small").textContent = B.rev ? (T.reste < -0.5 ? "de trop" : "restants") : "prévus";
  document.querySelectorAll(".bps button").forEach((x, i) => {
    const v = buVal(BE[i][0]);
    x.classList.toggle("fait", v > 0);
    x.querySelector("span").textContent = v > 0 ? Math.round(v).toLocaleString("fr-FR") : "";
  });
}
const buJours = (j) => {
  const pris = new Set(B.fx.map((f) => f.jour));
  return `<div class="bq">Quel jour du mois ?</div><div class="bj" role="group" aria-label="Jour du mois">${Array.from({ length: 31 }, (_, i) => `<button class="${j === i + 1 ? "on" : ""} ${pris.has(i + 1) ? "pris" : ""}" data-a="buJour" data-x="${i + 1}" aria-pressed="${j === i + 1}">${i + 1}</button>`).join("")}</div>`;
};
const buTxt = (m) => (m > 0 ? String(m).replace(".", ",") : "");
const buMont = (m, l) => `<label class="bm"><input id="bM" inputmode="decimal" enterkeyhint="done" autocomplete="off" placeholder="0" maxlength="8" value="${buTxt(m)}" aria-label="${esc(l)}"><span>€</span></label>`;
const semaine = (v) => (v > 0 ? `soit ${eur((v * 12) / 52)} par semaine` : "");
const marque = (n, c) => {
  const a = marqueDe(n),
    f = IFAC.find((x) => x[0].test(M.plat(n)));
  return a ? `<i class="mq lg" style="--m:${a[1]};--e:${a[2]}">${logo(a)}</i>` : `<i class="mq v">${!n ? svg("plus") : f ? svg(f[1]) : icCat(c && c !== existe("Abonnements") ? c : n)}</i>`;
};
function buVoir(dir = 0) {
  $("obi").innerHTML = fine(buHtml());
  $("obi").classList.toggle("va", !!dir); // glisse seulement en changeant de question
  $("obi").style.setProperty("--dx", dir * 24 + "px");
  $("ob").scrollTop = 0;
  buMaj();
  buBouton();
}
function buHtml() {
  const e = BE[B.i];
  const tete = `<div class="bh1"><button class="pv" data-a="buPas" data-x="-1" aria-label="${B.i || B.t ? "Question d'avant" : "Fermer"}">${svg("left", 22)}</button><div class="bps">${BE.map((x, i) => `<button class="${i === B.i ? "on" : ""}" style="--c:${x[3]}" data-a="buAller" data-x="${i}" aria-label="${x[1]}" ${i === B.i ? 'aria-current="step"' : ""}><i>${svg(x[4])}</i><span class="num" data-p></span></button>`).join("")}</div></div>`;
  if (!e) return tete + buRecap();
  const [k, titre, sous, coul, ic] = e,
    hd = (i, t, s) => `<div class="hd">${i}<span><h2>${t}</h2><small>${s}</small></span></div>`,
    past = `<span class="r">${svg(ic)}</span>`;
  let c = "";
  if (B.t) {
    const t = B.t;
    c =
      hd(marque(t.nom, t.c), t.nom && !t.libre ? esc(t.nom) : "Autre abonnement", "Montant par mois") +
      (t.libre ? `<div class="prz"><input class="bnm" id="bN" maxlength="40" autocomplete="off" placeholder="Nom, comme sur ton relevé" aria-label="Nom" value="${esc(t.nom)}"></div>` : "") +
      buMont(t.m, "Montant par mois") +
      buJours(t.j);
  } else if (k === "rev") c = hd(past, titre, sous) + buMont(B.rev, titre) + `<p class="bhi">Sans ce montant, l'anneau montre seulement tes dépenses prévues.</p>`;
  else if (k === "loy") {
    const f = buFx("loy")[0];
    c = hd(past, titre, sous) + buMont(f && f.montant, titre) + buJours(B.jl || (f && f.jour));
  } else if (k === "fac" || k === "abo") {
    const L = buFx(k),
      P = k === "fac" ? USU.filter((u) => facCats().includes(existe(u[1])) && !L.some((f) => f.c === existe(u[1]))).map((u) => [u[0], existe(u[1])]) : ABOS.filter((a) => !L.some((f) => marqueDe(f.nom) === a)).map((a) => [a[0], a[6] || "Abonnements"]);
    c =
      hd(past, titre, sous) +
      `<div class="bt3">${L.map((f) => `<button class="on" data-a="buFixe" data-x="${B.fx.indexOf(f)}" aria-label="${esc(f.nom)}, ${eur(f.montant, 2)}, modifier">${marque(f.nom, f.c)}<span>${esc(f.nom)}</span><small class="num" data-p>${eur(f.montant, f.montant % 1 ? 2 : 0)}</small></button>`).join("")}${(k === "abo" && !B.tous ? P.slice(0, Math.max(2, 11 - L.length)) : P).map((p) => `<button data-a="buNeuf" data-x="${esc(p[0])}">${marque(p[0], p[1])}<span>${esc(p[0])}</span></button>`).join("")}${k === "abo" ? `<button data-a="buNeuf" data-x="">${marque("")}<span>Un autre</span></button>` : ""}</div>${k === "abo" && !B.tous ? `<button class="lnk btl" data-a="buTous">Voir plus d'abonnements</button>` : ""}`;
  } else {
    const L = buCats(e),
      m = B.moy || (B.moy = moyennes()),
      hab = (n) => (m[n] > 0.5 ? "en moyenne " + eur(m[n]) : ""),
      rep = (n) => (m[n] > 0.5 && !B.v[n] ? `<button class="cc" data-a="buMoy" data-x="${esc(n)}">Reprendre ${eur(Math.ceil(m[n] / 5 - 0.02) * 5)}</button>` : "");
    c =
      hd(past, titre, sous) +
      (L.length === 1
        ? buMont(B.v[L[0]], L[0]) + `<p class="bhi"><span id="bS">${semaine(B.v[L[0]])}</span>${hab(L[0]) ? "<br>" + cap(hab(L[0])) + " par mois ces derniers temps" : ""}</p><div class="brp">${rep(L[0])}</div>`
        : L.map((n) => `<label class="bl"><span>${esc(n)}<small>${hab(n)}</small></span><span class="bx"><input inputmode="decimal" enterkeyhint="done" autocomplete="off" maxlength="8" placeholder="0" data-bv="${esc(n)}" value="${buTxt(B.v[n])}"> €</span></label>`).join("") + `<p class="bhi" id="bS">${semaine(buVal(k))}</p>`);
    if (L.length > 1 && L.some((n) => rep(n))) c += `<div class="brp">${L.filter((n) => rep(n)).map((n) => rep(n).replace("Reprendre", esc(n.split(",")[0]) + " :")).join("")}</div>`;
  }
  return `${tete}${buAnneau()}<div style="--c:${coul}"><div class="bk">${c}</div><button class="btn full" id="bB" data-a="buOk"></button>${B.t && B.t.ix >= 0 ? `<button class="btn ghost danger full" data-a="buOter">Retirer</button>` : ""}${!B.t && E.pret && B.i < BE.length - 1 ? `<button class="btn ghost full" data-a="buAller" data-x="${BE.length}">Aller au résumé</button>` : ""}</div>`;
}
// le texte du bouton dit ce qui manque encore
function buBouton() {
  const b = $("bB"),
    e = BE[B.i];
  if (!b || !e) return;
  const f = B.t || (e[0] === "loy" ? { m: buVal("loy"), j: B.jl || (buFx("loy")[0] || {}).jour } : null);
  let t = buVal(e[0]) > 0 ? "Continuer" : "Plus tard",
    non = false;
  if (B.t || (f && f.m > 0)) {
    t = !(f.m > 0) ? "Indique le montant" : !f.j ? "Choisis un jour" : f.libre && f.nom.trim().length < 2 ? "Indique son nom" : `Le ${f.j === 1 ? "1er" : f.j} de chaque mois`;
    non = !/^Le /.test(t);
  }
  b.textContent = t;
  b.disabled = non;
  b.classList.toggle("bc", !non && t !== "Plus tard");
}
// calendrier du mois : P = [{ d, nom, m, c, e }]
function calend(P, de, fin, touche) {
  const t = auj(),
    pj = {};
  P.forEach((p) => (pj[p.d] = pj[p.d] || []).push(p));
  let h = "";
  const d = new Date(de + "T12:00:00");
  for (let k = (d.getDay() + 6) % 7; k > 0; k--) h += "<span></span>";
  for (; iso(d) <= fin; d.setDate(d.getDate() + 1)) {
    const x = iso(d),
      L = pj[x],
      cl = x === t ? " auj" : "";
    if (!L) {
      h += `<span class="cj${cl}">${d.getDate()}</span>`;
      continue;
    }
    const p = L.slice().sort((a, b) => Math.abs(b.m) - Math.abs(a.m))[0],
      m = somme(L.map((q) => q.m)),
      ca = CATI[p.c],
      mq = marqueDe(p.nom),
      et = E.ops.length && L.some((q) => q.e === "miss") ? " rate" : L.every((q) => q.e === "ok") ? " fait" : "",
      dit = `${d.getDate()} ${MOIS[d.getMonth()]} : ${L.map((q) => q.nom + " " + eur(Math.abs(q.m), 2)).join(", ")}`,
      tag = touche ? "button" : "span";
    h += `<${tag} class="cj ev${cl}${et}" ${touche ? `data-a="calJour" data-x="${x}" aria-label="${esc(dit)}"` : ""}>${d.getDate()}<i ${mq ? `class="lg" style="--c:${mq[1]};color:${mq[2]}">${logo(mq)}` : `style="--c:${ca ? GC[ca.g] : "var(--gneu)"}">${icCat(p.c || p.nom)}`}${L.length > 1 ? `<em>${L.length}</em>` : ""}</i><small class="num ${m > 0 ? "ok" : ""}" data-p>${(m > 0 ? "+" : "") + Math.round(Math.abs(m)).toLocaleString("fr-FR")} €</small></${tag}>`;
  }
  return `<div class="cal"><div class="js" aria-hidden="true">${["L", "M", "M", "J", "V", "S", "D"].map((j) => `<span>${j}</span>`).join("")}</div><div>${h}</div></div>`;
}
// sans fichier de banque, rien ne dit que les prélèvements sont passés : on propose de les noter d'un coup
const passesNonNotes = () => {
  const c = M.moisDe(auj(), E.prof.debut);
  return E.ops.some((o) => !o.man) ? [] : etatFixes([c]).filter((f) => !f.p && f.d <= auj());
};
function cartePasses(MS) {
  const L = MS.length === 1 && MS[0] === M.moisDe(auj(), E.prof.debut) ? passesNonNotes() : [];
  return L.length
    ? `<button class="carte" data-a="toutPaye"><span class="r" style="--c:var(--g10)">${svg("ok")}</span><div><b>Noter ${L.length > 1 ? L.length + " prélèvements comme payés" : "un prélèvement comme payé"}</b><small>${eur(somme(L.map((f) => f.montant)))} prévus avant aujourd'hui</small></div>${chev()}</button>`
    : "";
}
// ce qui passe dans le mois : charges fixes au jour réel si elles sont passées, et les rentrées régulières
function calMois(m) {
  const S = stats(m);
  return etatFixes([m])
    .map((f) => {
      const o = f.e === "ok" && S.ops.find((o) => o.t === "D" && estFixe(o, f));
      return { d: o ? o.d : f.d, nom: f.nom, m: -(f.e === "ok" ? f.p : f.montant), c: f.c, e: f.e, ix: f.ix };
    })
    .concat(S.ops.filter((o) => o.t === "E" && /^(Salaire|Retraite|Allocations)/.test(orig(o.c))).map((o) => ({ d: o.d, nom: o.l, m: o.m, c: o.c, e: "ok", op: o.i })));
}
function buRecap() {
  const T = buTot(),
    [de, fin] = M.bornes(M.moisDe(auj(), E.prof.debut), E.prof.debut),
    P = B.fx.map((f) => {
      let d = jourDu(de.slice(0, 7), f.jour);
      if (d < de) d = jourDu(M.addM(de.slice(0, 7), 1), f.jour);
      return { d: d > fin ? fin : d, nom: f.nom, m: -f.montant, c: f.c };
    }),
    L = T.P.filter((p) => p.v > 0.5).map((p) => Object.assign(p, { e: BE.find((e) => e[0] === p.k) })).sort((a, b) => b.v - a.v),
    base = Math.max(B.rev, T.tot, 1);
  return `${buAnneau(1)}<h2 style="margin:0 0 6px;text-align:center;font-size:27px">${!T.tot ? "Rien de prévu pour l'instant" : !B.rev ? "Ton budget est prêt" : T.reste < -0.5 ? "Tu prévois plus que ce qui rentre" : "Il te reste " + eur(T.reste) + " à épargner"}</h2><p class="p" style="text-align:center">${!T.tot ? "Reviens en arrière pour remplir au moins un montant." : `${eur(T.tot)} de dépenses prévues${B.rev ? " sur " + eur(B.rev) : " par mois"}.${B.rev && T.reste < -0.5 ? " Baisse un montant en touchant son icône, en haut." : ""}`}</p>${P.length ? calend(P, de, fin) : ""}<div class="brl">${L.map((p) => `<button class="ca" style="--c:${p.k ? p.c : "#c2c7d0"}" ${p.k ? `data-a="buAller" data-x="${BE.indexOf(p.e)}"` : "disabled"}><span class="r">${svg(p.k ? p.e[4] : "cat")}</span><b>${p.k ? p.e[1].replace("Tes f", "F").replace("Tes a", "A") : "Autres budgets déjà fixés"}</b><strong class="num" data-p>${eur(p.v)}</strong><span class="bar"><i style="transform:translateX(${((p.v / base) * 100 - 100).toFixed(1)}%)"></i></span></button>`).join("")}</div><div class="btm"><button class="btn primary full" data-a="buFin" ${T.tot ? "" : "disabled"}>Enregistrer mon budget</button>${T.tot && B.rev && T.reste >= 10 ? bt("Enregistrer et épargner ce reste", "buProjet", "") : ""}${E.pret || T.tot ? "" : bt("Passer", "buPasser", "ghost")}</div>`;
}
// lit ce qui est écrit à l'écran, à chaque frappe
function buLire(x) {
  const m = Math.min(999999, Math.max(0, M.montant(x.value) || 0)),
    k = BE[B.i] && BE[B.i][0];
  if (x.id === "bN") B.t.nom = x.value;
  else if (x.dataset.bv) B.v[x.dataset.bv] = m;
  else if (x.id === "bM") {
    if (B.t) B.t.m = m;
    else if (k === "rev") B.rev = m;
    else if (k === "loy") {
      const f = buFx("loy")[0];
      if (f && m) f.montant = m;
      else if (f) B.fx.splice(B.fx.indexOf(f), 1);
      else if (m) B.fx.push({ s: "=" + existe(LOY), nom: "Loyer ou crédit immobilier", montant: m, jour: B.jl || 0, c: existe(LOY) });
    } else B.v[buCats(BE[B.i])[0]] = m;
  }
  if ($("bS")) $("bS").textContent = semaine(buVal(k));
  buMaj(1); // au clavier, le montant suit tout de suite
  buBouton();
}
// un loyer sans jour choisi ne doit jamais être gardé tel quel
const buJourLoyer = () => buFx("loy").forEach((f) => (f.jour = f.jour || B.jl || 5));
const actionsBu = {
  budgetPas: buOuvrir,
  buAller: (i) => {
    buJourLoyer();
    const dir = Math.sign(+i - B.i);
    B.t = null;
    B.i = +i;
    buVoir(dir);
  },
  buPas: () => {
    if (B.t) {
      B.t = null;
      return buVoir();
    }
    if (B.i) return A.buAller(B.i - 1);
    if (E.pret) return fermer();
    ET = 3;
    ob[3]();
  },
  buNeuf: (n) => {
    const u = BE[B.i][0] === "fac" && USU.find((x) => x[0] === n),
      a = ABOS.find((x) => x[0] === n),
      v = a && a[6] ? existe(a[6]) : CL;
    B.t = { ix: -1, nom: n, libre: !n, c: u ? existe(u[1]) : v !== CL ? v : parDefaut("Abonnements", "D"), s: u ? "=" + existe(u[1]) : "", m: 0, j: 0 };
    buVoir();
    $(n ? "bM" : "bN").focus({ preventScroll: true });
  },
  buFixe: (i) => {
    const f = B.fx[+i];
    B.t = { ix: +i, nom: f.nom, c: f.c, m: f.montant, j: f.jour };
    buVoir();
  },
  buJour: (j) => {
    if (B.t) B.t.j = +j;
    else {
      B.jl = +j;
      buFx("loy").slice(0, 1).forEach((f) => (f.jour = +j));
    }
    document.querySelectorAll(".bj button").forEach((b) => {
      b.classList.toggle("on", b.dataset.x === j);
      b.setAttribute("aria-pressed", b.dataset.x === j);
    });
    buBouton();
  },
  buTous: () => {
    const y = $("ob").scrollTop;
    B.tous = 1;
    buVoir();
    $("ob").scrollTop = y;
  },
  // reprend la dépense habituelle comme budget
  buMoy: (n) => {
    B.v[n] = Math.ceil(B.moy[n] / 5 - 0.02) * 5;
    buVoir();
  },
  buProjet: () => {
    const v = Math.floor(buTot().reste);
    A.buFin();
    A.env("");
    Object.assign(F, { an: 0, m: 0, pm: v, n: "Épargne" });
    vueEnv();
  },
  toutPaye: () => {
    const L = passesNonNotes();
    L.forEach((f) => ajoutMan({ ty: "prlv", d: f.d, m: -f.montant, l: f.nom, c: f.c, a: E.prof.cpt || "Compte courant" }));
    ok("✓ " + pl(L.length, "prélèvement noté", "prélèvements notés"));
  },
  buOter: () => {
    B.fx.splice(B.t.ix, 1);
    B.t = null;
    buVoir();
  },
  buOk: () => {
    const t = B.t;
    if (!t) return A.buAller(B.i + 1);
    const nom = t.nom.trim();
    if (t.ix >= 0) Object.assign(B.fx[t.ix], { montant: t.m, jour: t.j });
    else B.fx.push(Object.assign({ s: t.s || M.signature(nom), nom, montant: t.m, jour: t.j, c: t.c }, t.s ? {} : { man: 1 }));
    B.t = null;
    buVoir();
  },
  buFin: () => {
    const b = buFutur();
    buJourLoyer();
    E.cats.forEach((c) => {
      if (c.n in b) c.b = b[c.n];
    });
    E.fixes = B.fx;
    E.prof.rev = B.rev;
    B = null;
    if (!E.pret) return A.buPasser();
    CATMODE = "tout";
    BSUB = "cat";
    ok("✓ Budget enregistré");
  },
  buPasser: () => {
    B = null;
    ET = 5;
    suite();
  },
  calJour: (d) => {
    const L = calMois(SEL).filter((p) => p.d === d),
      aller = (p) => (p.op ? A.op(p.op) : A.fixe(p.ix));
    if (L.length === 1) return aller(L[0]);
    feuille(
      `<h3>Le ${+d.slice(8)} ${MOIS[+d.slice(5, 7) - 1]}</h3><p class="sub">${pl(L.length, "mouvement")}</p>${L.map((p) => `<button class="fx" data-a="${p.op ? "op" : "fixe"}" data-x="${p.op ? esc(p.op) : p.ix}">${rond(p.nom, p.c, (CATI[p.c] || {}).g)}<span class="n"><b>${esc(p.nom)}</b><small>${p.e === "ok" ? (p.m > 0 ? "reçu" : "payé") : p.e === "wait" ? "à venir" : "pas vu ce mois-ci"}</small></span><span class="a num ${p.m > 0 ? "ok" : ""}" data-p>${sg(p.m, 2)}</span></button>`).join("")}<button class="btn ghost full" data-a="fermer">Fermer</button>`,
    );
  },
  // touche un groupe, dans le schéma ou dans la liste. On change les classes sans redessiner : l'ouverture reste fluide
  prop: (i) => prendreProp(+i),
  fluxG: (n) => {
    FXS = FXS === n ? "" : n;
    const el = $("flx");
    fluxVoir(FXS);
    el.querySelectorAll(".ft[aria-expanded]").forEach((x) => {
      const o = x.dataset.x === FXS;
      x.setAttribute("aria-expanded", o);
      x.nextElementSibling.classList.toggle("ouv", o);
      x.nextElementSibling.inert = !o;
    });
  },
  flux: (n) => {
    if (n === CL) return A.classer();
    F = { c: CATI[n] };
    if (F.c) A.voirCat();
  },
};
$("obi").addEventListener("input", (e) => {
  if (B && (e.target.id === "bM" || e.target.id === "bN" || e.target.dataset.bv)) buLire(e.target);
});
$("obi").addEventListener("keydown", (e) => {
  if (B && e.key === "Enter" && e.target.matches("input")) {
    e.preventDefault();
    e.target.blur();
    if ($("bB") && !$("bB").disabled) $("bB").click();
  }
});

/* ---------- « Où part ton argent » : les entrées se partagent entre les groupes ; la liste donne le détail ---------- */
let FXS = "", // groupe choisi : mis en avant dans le schéma, déplié dans la liste
  FXV = false, // le schéma s'est déjà déroulé une fois
  FXP = {}; // la phrase de chaque groupe, et la place de chaque bloc
// ce que chaque groupe et chaque catégorie coûtent d'habitude : moyenne des 3 mois d'avant.
// Mois en cours : on s'arrête au même jour, sinon tout paraîtrait en baisse.
function habitude() {
  const MS = moisSel();
  if (MS.length > 1) return null;
  const av = [];
  for (let k = 1; k <= 3; k++) av.push(M.addM(MS[0], -k));
  const cours = SEL === donnees().CUR,
    J = cours ? M.jours(M.bornes(MS[0], E.prof.debut)[0], auj()) : 99,
    L = av.map((m) => [m, stats(m).ops]).filter((x) => x[1].length);
  if (L.length < 2) return null;
  const h = { n: L.length, cours, g: {}, c: {} };
  L.forEach(([m, ops]) => {
    const d = M.bornes(m, E.prof.debut)[0];
    ops.forEach((o) => {
      if (o.t !== "D" || M.jours(d, o.d) > J) return;
      h.g[o.g] = (h.g[o.g] || 0) - o.m / L.length;
      h.c[o.c] = (h.c[o.c] || 0) - o.m / L.length;
    });
  });
  return h;
}
// écart qui mérite d'être dit : au moins 5 €, et au moins 5 %
const ecartH = (v, h) => (Math.abs(v - (h || 0)) < Math.max(5, (h || 0) * 0.05) ? 0 : v - (h || 0));
function fluxGroupes(S) {
  const par = {};
  S.ops.forEach((o) => {
    if (o.t === "D") (par[o.g] = par[o.g] || {})[o.c] = (par[o.g][o.c] || 0) - o.m;
  });
  const G = GROUPES.concat(CL)
    .map((g) => {
      const L = Object.entries(par[g] || {}).filter((x) => x[1] > 0.5).sort((a, b) => b[1] - a[1]);
      return { g, c: GC[g], v: somme(L.map((x) => x[1])), L, ic: L.length ? icCat(L[0][0]) : "" };
    })
    .filter((x) => x.v > 0)
    .sort((a, b) => b.v - a.v);
  const dep = somme(G.map((x) => x.v));
  if (dep && S.ent - dep > 0.5) G.push({ g: "Gardé", c: "var(--gok)", v: S.ent - dep, L: [], ic: svg("pig"), fin: 1 });
  return { G, dep, ent: S.ent, tot: Math.max(S.ent, dep) };
}
function flux(S, W) {
  const { G, dep, ent, tot } = fluxGroupes(S);
  if (!dep) return "";
  const p100 = (v) => Math.round((v / tot) * 100),
    pc = (v) => (p100(v) < 1 ? "&lt; 1" : p100(v)) + "\u00a0%",
    gros = G.find((x) => !x.fin && x.g !== CL) || G[0],
    n1 = (v) => v.toFixed(1),
    hab = habitude(),
    diff = (d, fin = "") => (d ? `<span class="${d > 0 ? "ko" : "ok"}">${eur(Math.abs(d))} de ${d > 0 ? "plus" : "moins"}${fin}</span>` : "Comme d'habitude");
  // la phrase dit l'essentiel, sans avoir à lire le schéma
  const ph =
    ent <= 0
      ? `<b>${esc(gros.g)}</b> prend la plus grosse part\u00a0: ${pc(gros.v)} de tes dépenses.`
      : dep - ent > 0.5
        ? `Tu as dépensé ${eur(dep - ent)} de plus que tes entrées. <b>${esc(gros.g)}</b> prend la plus grosse part.`
        : `Sur 100\u00a0€ d'entrées, <b>${esc(gros.g)}</b> prend ${p100(gros.v)}\u00a0€${ent - dep > 0.5 ? ` et tu gardes ${p100(ent - dep)}\u00a0€` : ""}.`;
  // deuxième ligne : le groupe qui a le plus bougé
  const bouge = hab && G.filter((g) => !g.fin && g.g !== CL).map((g) => [g, ecartH(g.v, hab.g[g.g])]).sort((a, b) => b[1] - a[1])[0],
    sous = !bouge ? "" : bouge[1] > 0 ? `<b>${esc(bouge[0].g)}</b> monte le plus : <span class="ko">+${eur(bouge[1])}</span>` : "Aucun groupe ne dépasse tes habitudes.";
  FXP = { "": [ph, sous], x: [] };
  G.forEach((g) => {
    const d = hab && !g.fin && g.g !== CL ? ecartH(g.v, hab.g[g.g]) : null;
    FXP["g" + g.g] = [
      `<b>${esc(g.g)}</b><strong class="num">${eur(g.v)}</strong>`,
      (ent > 0 && dep - ent <= 0.5 ? `${pc(g.v)} de tes entrées` : `${pc(g.v)} de tes dépenses`) + (d == null ? "" : d ? ", " + diff(d, " que d'habitude") : ", comme d'habitude"),
    ];
  });
  // largeurs : en proportion, avec un minimum pour que l'icône de chaque groupe reste visible
  const E1 = 4,
    libre = W - E1 * (G.length - 1),
    MIN = Math.min(24, libre / G.length / 1.3);
  let pet = [],
    larg = () => 0;
  for (let k = 0; k < G.length; k++) {
    const vg = tot - somme(pet.map((g) => g.v)),
      reste = libre - pet.length * MIN,
      dp = pet;
    larg = (g) => (dp.includes(g) ? MIN : (g.v / vg) * reste);
    const n = G.filter((g) => larg(g) <= MIN);
    if (n.length === pet.length) break;
    pet = n;
  }
  const Y1 = 36,
    Y2 = 112,
    HB = 40;
  let xh = 0,
    xb = 0,
    s = "",
    df = "";
  G.forEach((g, i) => {
    const a = (g.v / tot) * W,
      l = larg(g),
      ti = l < 32 ? 15 : 20,
      m = (Y1 + Y2) / 2,
      cx = xb + l / 2;
    df += `<linearGradient id="fx${i}" x1="0" x2="0" y1="0" y2="1"><stop style="stop-color:${g.c}" stop-opacity=".3"/><stop offset="1" style="stop-color:${g.c}" stop-opacity=".75"/></linearGradient>`;
    s += `<g class="${g.g === FXS ? "on" : ""}" data-x="${esc(g.g)}" style="--i:${i}"><path class="rb" fill="url(#fx${i})" d="M${n1(xh)} ${Y1}C${n1(xh)} ${m} ${n1(xb)} ${m} ${n1(xb)} ${Y2}H${n1(xb + l)}C${n1(xb + l)} ${m} ${n1(xh + a)} ${m} ${n1(xh + a)} ${Y1}Z"/><rect class="bl" x="${n1(xb)}" y="${Y2}" width="${n1(l)}" height="${HB}" rx="${Math.min(10, l / 2)}" style="fill:${g.c}"/>${l >= 18 ? `<svg x="${n1(cx - ti / 2)}" y="${Y2 + HB / 2 - ti / 2}" width="${ti}" height="${ti}" viewBox="0 0 24 24" class="ic">${g.ic.startsWith("<svg") ? g.ic.replace(/width="\d+" height="\d+"/, "") : ""}</svg>` : ""}${l >= 34 ? `<text x="${n1(cx)}" y="${Y2 + HB + 18}" text-anchor="middle">${pc(g.v)}</text>` : ""}</g>`;
    FXP.x.push([xb + l + E1 / 2, g.g]);
    xh += a;
    xb += l + E1;
  });
  const we = (Math.max(0, ent) / tot) * W,
    plus = W - we > 1,
    tx = ent > 0 ? "Entrées " + eur(ent) : "";
  const haut = `${we > 0 ? `<rect width="${n1(plus ? we - 2 : we)}" height="${Y1 - 4}" rx="10" style="fill:var(--grev)"/>` : ""}${plus ? `<rect x="${n1(we > 0 ? we + 2 : 0)}" width="${n1(W - (we > 0 ? we + 2 : 0))}" height="${Y1 - 4}" rx="10" style="fill:var(--g13)"/>` : ""}${we > 140 ? `<text class="en" data-p x="12" y="21">${tx}</text>` : ent <= 0 ? `<text class="en" data-p x="12" y="21">Dépenses ${eur(dep)}</text>` : ""}${we > 0 && W - we > 78 ? `<text class="en" data-p x="${n1(we + 12)}" y="21">+${eur(dep - ent)}</text>` : ""}`;
  const H = Y2 + HB + 26;
  const lignes = G.map((g) => {
    const ouv = g.g === FXS,
      d = hab && !g.fin && g.g !== CL ? ecartH(g.v, hab.g[g.g]) : null,
      sl = g.fin ? "Ce qui reste de tes entrées" : g.g === CL ? "Range ces achats" : d == null ? "" : diff(d),
      tete = `<span class="r" style="--c:${g.c}">${g.ic}</span><b>${esc(g.g)}${sl ? `<small data-p>${sl}</small>` : ""}</b><strong class="num" data-p>${eur(g.v)}<small>${pc(g.v)}</small></strong>`;
    if (g.fin) return `<div class="fg"><div class="ft">${tete}<span class="fl"></span></div></div>`;
    if (g.g === CL) return `<div class="fg"><button class="ft" data-a="flux" data-x="${esc(CL)}">${tete}${chev()}</button></div>`;
    return `<div class="fg"><button class="ft" data-a="fluxG" data-x="${esc(g.g)}" aria-expanded="${ouv}">${tete}<span class="fl">${svg("down", 18)}</span></button><div class="fd ${ouv ? "ouv" : ""}" ${ouv ? "" : "inert"}><div>${g.L.map(
      ([n, v]) => {
        const e = hab ? ecartH(v, hab.c[n]) : 0;
        return `<button class="fc" data-a="flux" data-x="${esc(n)}" style="--c:${g.c}"><span><b>${esc(n)}</b><strong class="num" data-p>${eur(v)}</strong></span><i><i style="width:${n1((v / g.v) * 100)}%"></i></i>${e ? `<small data-p>${diff(e)}</small>` : ""}</button>`;
      },
    ).join("")}</div></div></div>`;
  }).join("");
  return `<div class="ph" data-p><p></p><small></small></div><svg class="sch ${G.some((g) => g.g === FXS) ? "sel" : ""}" viewBox="0 0 ${W} ${H}" height="${H}" aria-hidden="true"><defs>${df}</defs>${haut}${s}</svg>${hab ? `<p class="cmp">Comparé à tes ${hab.n} derniers mois${hab.cours ? ", au même jour" : ""}</p>` : ""}<div class="fls">${lignes}</div>`;
}
// met un groupe en avant dans le schéma et le raconte dans la phrase
function fluxVoir(n) {
  const el = $("flx"),
    [a, b] = FXP["g" + n] || FXP[""],
    p = el.querySelector(".ph");
  p.firstChild.innerHTML = a;
  p.lastChild.innerHTML = b;
  el.querySelector(".sch").classList.toggle("sel", !!FXP["g" + n]);
  el.querySelectorAll(".sch g[data-x]").forEach((x) => x.classList.toggle("on", x.dataset.x === n));
}
function dessinerFlux() {
  const el = $("flx");
  if (!el) return;
  el.innerHTML = flux(stats(moisSel()), el.clientWidth - 32);
  const s = el.querySelector(".sch"),
    p = el.querySelector(".ph");
  if (!s) return;
  if (!FXP["g" + FXS]) FXS = "";
  // hauteur de la plus longue phrase : on passe d'un groupe à l'autre sans que le reste bouge
  let hp = 0;
  ["", ...FXP.x.map((x) => x[1])].forEach((n) => {
    fluxVoir(n);
    hp = Math.max(hp, p.offsetHeight);
  });
  p.style.minHeight = hp + "px";
  fluxVoir(FXS);
  // premier passage : l'argent « coule » quand le schéma arrive à l'écran
  if (!FXV && "IntersectionObserver" in window) {
    s.classList.add("att");
    const o = new IntersectionObserver(
      (x) => {
        if (!x[0].isIntersecting) return;
        o.disconnect();
        FXV = true;
        s.classList.remove("att");
      },
      { threshold: 0.4 },
    );
    o.observe(s);
  }
  // le doigt glisse sur le schéma pour lire chaque groupe ; en le levant, le détail s'ouvre dans la liste
  let doigt = null,
    vu = "";
  const lire = (e) => {
    const r = s.getBoundingClientRect(),
      x = ((e.clientX - r.left) / r.width) * s.viewBox.baseVal.width,
      n = (FXP.x.find((b) => x < b[0]) || FXP.x[FXP.x.length - 1])[1];
    if (n !== vu) fluxVoir((vu = n));
  };
  s.onpointerdown = (e) => {
    if (doigt != null || e.button) return;
    doigt = e.pointerId;
    vu = "";
    s.setPointerCapture(doigt);
    lire(e);
  };
  s.onpointermove = (e) => e.pointerId === doigt && lire(e);
  s.onpointerup = (e) => {
    if (e.pointerId !== doigt) return;
    doigt = null;
    A.fluxG(vu);
  };
  // le téléphone a pris la main pour faire défiler la page
  s.onpointercancel = (e) => {
    if (e.pointerId !== doigt) return;
    doigt = null;
    fluxVoir(FXS);
  };
}

/* ---------- comptes en cartes ---------- */
const CBC = [
  ["var(--b0a)", "var(--b0b)"],
  ["var(--b1a)", "var(--b1b)"],
  ["var(--b2a)", "var(--b2b)"],
  ["var(--b3a)", "var(--b3b)"],
  ["var(--b4a)", "var(--b4b)"],
  ["var(--b5a)", "var(--b5b)"],
];
function cartesComptes(t) {
  const L = comptes().map((a) => [a, E.ops.filter((o) => o.a === a && o.d <= t).reduce((x, o) => (o.d > x ? o.d : x), ""), soldeCpt(a)]),
    su = L.filter((x) => x[2] != null),
    nc = L.length - su.length;
  return `<div class="tt"><h2>Tes comptes</h2><button data-a="soldes">Soldes</button></div>${
    su.length ? `<div class="tot" style="padding:0 4px 14px"><strong class="num" style="font-size:42px" data-p>${eur(somme(su.map((x) => x[2])), 2)}</strong><span>${nc ? `au total, sans ${pl(nc, "compte")} au solde inconnu` : L.length > 1 ? "au total" : "sur ton compte"}</span></div>` : ""
  }${L.length ? `<div class="cbs ${L.length % 2 ? "imp" : ""}">${L.map(([n, d, v], i) => `<button class="cb" data-a="soldes" style="--a:${CBC[i % 6][0]};--b:${CBC[i % 6][1]}"><b>${esc(n)}</b><small>${d ? "au " + jm(d) : "aucune opération"}</small><strong class="num" data-p>${v == null ? "Solde ?" : eur(v, 2)}</strong></button>`).join("")}</div>` : '<div class="empty">Aucun compte</div>'}`;
}

/* ---------- projets : une carte, avec la date où ce sera prêt ---------- */
// mois où le projet sera financé, au rythme choisi
const finProjet = (e, cur) => {
  const r = e.cible - e.mis,
    m = parMois(e, cur);
  return r < 0.005 || !m ? "" : e.ech || M.addM(cur, Math.ceil(r / m - 0.001) - (e.fait === cur ? 0 : 1));
};
function carteProjet(e, cur, coul) {
  const p = e.cible ? Math.min(1, e.mis / e.cible) : 0,
    m = parMois(e, cur),
    f = finProjet(e, cur),
    n = f ? ecart(cur, f) : 0;
  return `<button class="pj" style="--c:${coul}" data-a="env" data-x="${esc(e.i)}"><span class="ht"><i class="r">${ICAT.some((x) => x[0].test(M.plat(e.n))) ? icCat(e.n) : svg("pig")}</i><span class="nm"><b>${esc(e.n)}</b><small data-p>Objectif de ${eur(e.cible)}</small></span>${p >= 1 ? '<span class="fin">Prêt</span>' : f ? `<span class="fin">${n < 1 ? "Ce mois-ci" : "Dans " + n + " mois"}</span>` : ""}</span><p data-p>${p >= 1 ? "Tout l'argent est de côté." : f ? `En gardant <b>${eur(Math.ceil(m))} par mois</b>, ce sera prêt en ${moLab(f)}.` : "Choisis un montant par mois pour connaître la date."}</p><span class="bs"><strong class="num" data-p>${eur(e.mis)}</strong><small>de côté</small><em class="num">${Math.floor(p * 100)} %</em></span><span class="bar"><i data-w="${p * 100}"></i></span></button>`;
}

/* ---------- exemple (chiffres inventés) ---------- */
function demo() {
  E = neuf();
  E.demo = true;
  E.pret = true;
  E.prof = { prenom: "Camille", nom: "", debut: 1, coul: 0 };
  let z = 7;
  const r = () => (z = (z * 16807) % 2147483647) / 2147483647,
    t = auj(),
    L = [];
  const F0 = [
    ["Loyer", 620, 5, "Loyer / crédit immobilier"],
    ["Électricité", 74, 8, "Électricité / gaz"],
    ["Forfait mobile", 19.99, 12, "Internet / téléphone"],
    ["Assurance auto", 46.5, 10, "Assurance auto"],
    ["Mutuelle", 31.2, 6, "Mutuelle / prévoyance"],
    ["Netflix", 14.99, 18, "Abonnements"],
    ["Spotify", 12, 11, "Abonnements"],
    ["Basic-Fit", 24.99, 28, "Sport"],
    ["Box internet", 29.99, 26, "Internet / téléphone"],
    ["Canal+", 22.99, 27, "Abonnements"],
    ["iCloud", 2.99, 29, "Abonnements"],
  ];
  const V = [
    ["Supermarché", 25, 70, "Courses", 6],
    ["Boulangerie", 3, 9, "Courses", 5],
    ["Restaurant", 14, 38, "Restaurants", 2],
    ["Station-service", 35, 58, "Carburant", 2],
    ["Pharmacie", 6, 22, "Médecin / pharmacie", 1],
    ["Boutique", 20, 60, "Vêtements", 1],
    ["Cinéma", 9, 22, "Sorties & loisirs", 1],
    ["Animalerie", 18, 40, "Animaux", 1],
  ];
  for (let k = 7; k >= 0; k--) {
    const m = M.addM(t.slice(0, 7), -k),
      dj = (j) => m + "-" + String(j).padStart(2, "0"),
      add = (l, v, j, c, ty) => {
        const d = dj(j);
        if (d <= t) L.push({ i: M.uid(), d, m: M.r2(v), l, c, a: "Compte courant", ty, man: 0 });
      };
    add("Salaire", 2080 + Math.round(r() * 60), 1, "Salaire", "vir");
    if (r() > 0.5) add("Vente en ligne", 15 + r() * 40, 14, "Remboursements & ventes", "vir");
    if (!k) {
      // deux achats que l'appli ne connaît pas, pour montrer le classement
      add("Atelier Lila", -24.9, Math.max(1, +t.slice(8) - 2), CL, "carte");
      add("Maison Oriel", -38.5, Math.max(1, +t.slice(8) - 4), CL, "carte");
    }
    F0.forEach((f) => add(f[0], -f[1], f[2], f[3], "prlv"));
    V.forEach((v) => {
      for (let i = 0; i < v[4]; i++) add(v[0], -(v[1] + r() * (v[2] - v[1])), 1 + Math.floor(r() * 27), v[3], "carte");
    });
  }
  E.ops = L;
  E.fixes = F0.map((f) => ({ s: M.cleFixe({ l: f[0], c: f[3] }), nom: f[0], montant: f[1], jour: f[2], c: f[3] }));
  deriver();
  const b = {
    Courses: 320,
    Restaurants: 50,
    Carburant: 95,
    "Médecin / pharmacie": 20,
    Vêtements: 15,
    "Sorties & loisirs": 25,
    Animaux: 30,
  };
  E.fixes.forEach((f) => (b[f.c] = (b[f.c] || 0) + Math.ceil(f.montant / 5) * 5));
  for (const c in b) CATI[c].b = b[c];
  const mc = t.slice(0, 7);
  E.soldes = [
    { a: "Compte courant", d: t, m: 1184.6, x: 0 },
    { a: "Livret A", d: t, m: 2350, x: 1 },
    { a: "Compte joint", d: t, m: 412.35, x: 1 },
  ];
  E.env = [
    { i: "d1", n: "Taxe foncière", cible: 780, ech: M.addM(mc, 10), an: 1, c: "Impôts", mis: 130, fait: "", cre: mc },
    { i: "d2", n: "Vacances", cible: 900, ech: M.addM(mc, 7), an: 0, c: "", mis: 340, fait: "", cre: mc },
    { i: "d3", n: "Acheter un vélo", cible: 650, ech: "", an: 0, c: "", mis: 195, pm: 65, fait: "", cre: mc },
  ];
  $("ob").classList.remove("on");
  SEL = null;
  TAB = "accueil";
  rendre();
  scrollTo(0, 0);
}

/* Solde des comptes, dépenses annuelles et projets. */

/* ---------- solde des comptes ---------- */
const comptes = () => {
  const L = [...new Set(E.ops.map((o) => o.a).concat(E.soldes.map((s) => s.a)))];
  return L.filter((a) => a !== "Espèces").concat(L.includes("Espèces") ? ["Espèces"] : []);
};
// solde connu + tout ce qui est passé depuis. « ap » : notée à la main après le relevé du solde, pas encore vue par la banque
function soldeCpt(a) {
  const s = E.soldes.find((z) => z.a === a),
    t = auj();
  return s
    ? M.r2(
        s.m +
          E.ops.reduce(
            (x, o) => (o.a === a && !o.cd && o.d <= t && (o.d > s.d || (o.ap && (!o.man || M.jours(o.d, t) <= 10))) ? x + o.m : x),
            0,
          ),
      )
    : null;
}
// note le solde d'un compte à une date
function poserSolde(a, d, m, main) {
  const z = E.soldes.find((s) => s.a === a);
  if (z) {
    if (!main && d < z.d) return;
    Object.assign(z, { d, m: M.r2(m) });
  } else E.soldes.push({ a, d, m: M.r2(m), x: 0 });
  E.ops.forEach((o) => {
    if (o.a === a && o.ap && (main || !o.man)) delete o.ap;
  });
}
const soldeLu = (a, s) => {
  if (s.d <= auj()) poserSolde(a, s.d, s.m, false);
};
// ajoute une opération notée à la main
function ajoutMan(o) {
  const s = E.soldes.find((z) => z.a === o.a),
    n = Object.assign({ i: M.uid(), man: 1 }, o);
  if (s && n.d >= s.d) n.ap = 1;
  E.ops.push(n);
  return n;
}
// achats par carte pas encore débités (débit différé)
function encoursCarte(t, suivi = () => true) {
  const der = E.ops.reduce((a, o) => (o.ty === "differe" && o.d > a ? o.d : a), "");
  return -E.ops.filter((o) => o.cd && suivi(o.a) && o.d <= t && (o.dv ? o.dv > t : o.d > der)).reduce((a, o) => a + o.m, 0);
}
// tout ce qui touche au solde, calculé une seule fois pour la carte et pour la fiche.
// On ne retire que ce qui sera prélevé sur un compte dont le solde est connu.
function calculSolde() {
  const L = E.soldes.filter((s) => !s.x),
    t = auj(),
    c = M.moisDe(t, E.prof.debut),
    FIN = M.bornes(c, E.prof.debut)[1],
    suivi = (a) => L.some((s) => s.a === a),
    compteDe = (f) => {
      const o = E.ops.filter((o) => estFixe(o, f)).sort((a, b) => (a.d < b.d ? 1 : -1))[0];
      return o && o.a;
    },
    av = etatFixes([c]).filter((f) => {
      const a = f.e === "wait" && compteDe(f);
      return f.e === "wait" && (!a || suivi(a));
    }),
    tot = L.reduce((a, s) => a + soldeCpt(s.a), 0);
  const pre = av.reduce((a, f) => a + f.montant, 0),
    ca = encoursCarte(t, suivi),
    cote = aFaireEnv(c),
    dis = tot - pre - ca - cote,
    j = M.jours(t, FIN);
  moyennes();
  return {
    n: L.length,
    tot,
    nb: av.length,
    pre,
    ca,
    cote,
    dis,
    fin: FIN,
    j,
    est: moyennes.ok && j > 1 ? dis - (Math.max(0, moyennes.vari) / 30.4) * j : null,
    rel: L.reduce((a, s) => (s.d < a ? s.d : a), "9"),
  };
}
// accueil : une ligne. Le détail est dans la fiche, pour ne garder qu'un seul grand montant à l'écran
function carteSolde() {
  const S = calculSolde();
  if (!S.n) return "";
  return `<button class="carte" data-a="solde"><span class="r" style="--c:var(--g8)">${svg("sol", 22)}</span><div><b class="num" data-p>${S.dis < 0 ? "Il manquera " + eur(-S.dis) : eur(S.dis) + " disponibles"}</b><small class="${S.dis < 0 ? "ko" : ""}" data-p>${S.dis < 0 ? "d'ici le " + jm(S.fin) + ", " + eur(S.tot) + " sur " + (S.n > 1 ? "tes comptes" : "ton compte") : S.est != null ? "Le " + jm(S.fin) + ", il restera environ " + eur(Math.round(S.est / 10) * 10) : eur(S.tot) + " sur " + (S.n > 1 ? "tes comptes" : "ton compte")}</small></div>${chev()}</button>`;
}
function vueSolde() {
  const S = calculSolde(),
    li = (n, v) => (v > 0.5 ? `<div class="sl"><span>${n}</span><b class="num">−${eur(v)}</b></div>` : "");
  feuille(
    `<h3>Sur ${S.n > 1 ? "tes comptes" : "ton compte"}</h3><div style="height:8px"></div><div class="sl"><span>Aujourd'hui</span><b class="num">${eur(S.tot, 2)}</b></div>${li(pl(S.nb, "prélèvement") + " à venir", S.pre)}${li("Carte, débit à venir", S.ca)}${li("À mettre de côté", S.cote)}<div class="sl tt"><span>Disponible jusqu'au ${jm(S.fin)}</span><b class="num ${S.dis < 0 ? "ko" : "ok"}">${eur(S.dis)}</b></div>${S.est != null ? `<p class="sn">Si tu dépenses comme d'habitude, il te restera environ <b>${eur(Math.round(S.est / 10) * 10)}</b> le ${jm(S.fin)}, sans compter l'argent qui doit rentrer.</p>` : ""}<p class="sn">Solde relevé le ${jma(S.rel)}, puis suivi avec tes opérations.${M.jours(S.rel, auj()) > 20 ? " Pense à le vérifier." : ""}</p><button class="btn full" data-a="soldes">Corriger le solde</button><button class="btn primary full" data-a="fermer">Fermer</button>`,
  );
}

/* ---------- mettre de côté : dépenses annuelles et projets ---------- */
const ecart = (a, b) => (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + (+b.slice(5) - +a.slice(5));
const parMois = (e, cur) => {
  const r = Math.max(0, e.cible - e.mis);
  if (!e.ech) return Math.min(r, e.pm || 0); // sans date : le montant choisi
  return r < 0.005 ? 0 : r / Math.max(1, ecart(cur, e.ech) - (e.fait === cur ? 1 : 0));
};
const aFaireEnv = (cur) => E.env.reduce((a, e) => a + (e.fait === cur ? 0 : parMois(e, cur)), 0);
const tournerEnv = (cur) =>
  E.env.forEach((e) => {
    while (e.an && e.ech && e.ech < cur) {
      e.ech = M.addM(e.ech, 12);
      e.mis = Math.max(0, M.r2(e.mis - e.cible));
    }
  });
const memeMois = (m, e) => e.an && e.ech && m.slice(5) === e.ech.slice(5) && m >= (e.cre || "");
const annuelsDe = (c, MS) => E.env.reduce((a, e) => a + (e.c === c ? MS.filter((m) => memeMois(m, e)).length * e.cible : 0), 0); // le mois où elle tombe, le budget s'agrandit d'autant
const estAnnuel = (o) => E.env.some((e) => e.an && e.c === o.c && e.ech && o.mo.slice(5) === e.ech.slice(5) && -o.m >= e.cible * 0.6);
function carteEnv(cur) {
  const L = E.env.slice().sort((a, b) => ((a.ech || "9") < (b.ech || "9") ? -1 : 1)),
    af = aFaireEnv(cur),
    PAL = ["var(--g9)", "var(--g8)", "var(--g13)", "var(--g10)", "var(--g11)", "var(--g12)"];
  const PJ = L.filter((e) => !e.an),
    AN = L.filter((e) => e.an);
  return `<div class="tot"><span>À mettre de côté ce mois-ci</span><strong class="num" data-p>${eur(af)}</strong><span>${af > 0.5 ? "pour être prêt à temps, sans mauvaise surprise" : L.some((e) => e.fait === cur) ? "c'est fait pour ce mois-ci" : L.length ? "rien à mettre de côté ce mois-ci" : "pour les grosses dépenses de l'année"}</span></div>${
    L.length
      ? `${PJ.map((e, i) => carteProjet(e, cur, CE(e))).join("")}<div class="bloc" style="margin-top:8px">${AN.map((e, i) => {
          const p = e.cible ? e.mis / e.cible : 0,
            m = parMois(e, cur),
            c = CATI[e.c];
          return `<button class="env" data-a="env" data-x="${esc(e.i)}"><span class="r" style="--c:${CE(e)}">${e.c ? icCat(e.c) : icCat(e.n)}</span><b>${esc(e.n)}</b><strong class="num" data-p>${p >= 1 ? "Prêt" : m ? eur(m) + " par mois" : eur(e.mis)}</strong><span class="bar" style="--c:${CE(e)}"><i data-w="${Math.min(100, p * 100)}"></i></span><small data-p>${eur(e.mis)} sur ${eur(e.cible)}${e.ech ? ", " + (e.an ? "en " + MOIS[+e.ech.slice(5) - 1] : "pour " + moLab(e.ech)) : ""}</small></button>`;
        }).join("")}</div>`
      : '<div class="empty">Taxe foncière, assurance, Noël, vacances… L\'appli calcule combien garder chaque mois pour ne pas être pris de court.</div>'
  }<div class="row2" style="margin-top:14px">${L.length ? `<button class="more" data-a="envMis">J'ai mis de côté</button>` : ""}<button class="more" ${L.length ? "" : 'style="grid-column:span 2"'} data-a="env" data-x="">${svg("plus", 18)}Ajouter</button></div>`;
}
function vueEnv() {
  const e = F.e,
    cur = M.moisDe(auj(), E.prof.debut),
    an = F.an,
    y = +cur.slice(0, 4);
  feuille(`<h3>${e ? esc(e.n) : "Mettre de côté"}</h3>${e ? '<div style="height:10px"></div>' : `<div class="seg" style="margin-top:12px"><button class="${an ? "on" : ""}" data-a="envT" data-x="1">Dépense annuelle</button><button class="${an ? "" : "on"}" data-a="envT" data-x="">Projet</button></div>`}<div class="f"><label for="eN">Nom</label><input id="eN" maxlength="40" autocomplete="off" placeholder="${an ? "Taxe foncière, Noël…" : "Vacances, voiture…"}" value="${esc(F.n)}"></div><div class="row2"><div class="f"><label for="eC">Montant total</label><input id="eC" inputmode="decimal" autocomplete="off" placeholder="0 €" value="${F.cible ? String(F.cible).replace(".", ",") : ""}"></div><div class="f"><label for="eS">Déjà de côté</label><input id="eS" inputmode="decimal" autocomplete="off" placeholder="0 €" value="${F.mis ? String(F.mis).replace(".", ",") : ""}"></div></div>
    <div class="${an ? "f" : "row2"}">${an ? "" : '<div class="f">'}<label for="eM">${an ? "Elle tombe en" : "Pour"}</label><select id="eM">${an ? "" : '<option value="">pas de date</option>'}${MOIS.map((m, i) => `<option value="${i + 1}" ${F.m === i + 1 ? "selected" : ""}>${m}</option>`).join("")}</select>${an ? "" : `</div><div class="f"><label for="eY">Année</label><select id="eY">${[0, 1, 2, 3, 4, 5].map((k) => `<option ${F.y === y + k ? "selected" : ""}>${y + k}</option>`).join("")}</select></div>`}</div>
    ${
      an
        ? `<div class="f"><label for="eK">Catégorie</label><select id="eK"><option value="">Aucune</option>${GROUPES.map(
            (g) =>
              `<optgroup label="${esc(g)}">${E.cats
                .filter((c) => c.g === g)
                .map((c) => `<option value="${esc(c.n)}" ${c.n === F.c ? "selected" : ""}>${esc(c.n)}</option>`)
                .join("")}</optgroup>`,
          ).join("")}</select></div>`
        : ""
    }
    ${an ? "" : `<div class="f" id="ePm" ${F.m ? "hidden" : ""}><label for="eP">Combien par mois</label><input id="eP" inputmode="decimal" autocomplete="off" placeholder="0 €" value="${F.pm ? String(F.pm).replace(".", ",") : ""}"><small class="es">L'appli te dira quand ce sera prêt.</small></div>`}
    <button class="btn primary full" data-a="envOk">Enregistrer</button>${e ? `<div class="row2"><button class="btn full" data-a="envPaye">${e.an ? "C'est payé" : "Projet terminé"}</button><button class="btn danger full" data-a="envDel">Supprimer</button></div>` : ""}<button class="btn ghost full" data-a="fermer">Annuler</button>`);
  if (!an) $("eM").onchange = () => ($("ePm").hidden = !!+$("eM").value); // une date ou un rythme, pas les deux
}
const lireEnv = () => {
  F.n = $("eN").value.trim();
  F.cible = num("eC") || 0;
  F.mis = Math.max(0, num("eS") || 0);
  F.m = +$("eM").value;
  if ($("eY")) F.y = +$("eY").value;
  if ($("eK")) F.c = $("eK").value;
  if ($("eP")) F.pm = Math.max(0, num("eP") || 0);
};

/* Carte « À savoir » et bilan du mois. */

/* ---------- à savoir : une seule carte pour tout ce qui mérite un regard ---------- */
// hausses et nouveaux prélèvements du mois
function alertes(cur) {
  const L = [],
    vu = (k) => E.vus.includes(k),
    t = auj(),
    B = E.ops.filter((o) => !o.man && o.m < 0);
  E.fixes.forEach((f, ix) => {
    const H = B.filter((o) => estFixe(o, f)),
      par = {};
    H.forEach((o) => (par[o.mo] = par[o.mo] || []).push(o));
    const K = Object.keys(par).sort(),
      a = par[cur],
      b = par[K[K.indexOf(cur) - 1]];
    if (!a || !b || a.length > 1 || b.length > 1) return;
    const v = -a[0].m,
      w = -b[0].m,
      k = "h" + f.s + cur + v;
    if (v - w > Math.max(0.5, w * 0.02) && !vu(k))
      L.push({ k, i: "up", t: f.nom + " a augmenté de " + eur(v - w, 2), s: eur(v, 2) + " au lieu de " + eur(w, 2), a: "alF", ix, v });
  });
  const deb = {},
    pre = {};
  B.slice()
    .sort((a, b) => (a.d < b.d ? -1 : 1))
    .forEach((o) => {
      if (!deb[o.a]) deb[o.a] = o.d;
      const s = M.signature(o.l);
      if (!pre[s]) pre[s] = o;
    });
  Object.keys(pre).forEach((s) => {
    const o = pre[s],
      k = "n" + s;
    if (o.ty === "prlv" && o.mo === cur && o.t === "D" && !o.n && M.jours(deb[o.a], o.d) >= 60 && !vu(k))
      L.push({ k, i: "neu", t: "Nouveau prélèvement : " + o.l, s: eur(-o.m, 2) + " le " + jm(o.d), a: "alN", o });
  });
  E.env.forEach((e) => {
    const k = "e" + e.i + e.ech;
    if (e.an && e.ech && e.mis < e.cible && ecart(cur, e.ech) >= 0 && ecart(cur, e.ech) <= 1 && !vu(k))
      L.push({
        k,
        i: "ann",
        t: e.n + (e.ech === cur ? " tombe ce mois-ci" : " tombe le mois prochain"),
        s: eur(e.cible) + " prévus, " + eur(e.mis) + " de côté",
        a: "alE",
        e,
      });
  });
  return L;
}
let AL = [];
function aSavoir(ici, cur) {
  const AC = aClasser(),
    DT = listeDoutes(),
    pv = M.addM(cur, -1),
    li = (ic, t, s, a, x = "") =>
      `<div class="sa" data-a="${a}" data-x="${x}" role="button" tabindex="0"><i style="--c:${{ res: "var(--g9)", cat: "var(--g11)", bil: "var(--g10)", sol: "var(--g8)", up: "var(--g9)" }[ic] || "var(--sof2)"}">${svg(ic, 21)}</i><span><b>${esc(t)}</b><small>${esc(s)}</small></span><em>›</em></div>`;
  let h = "";
  if (DT.length)
    h += li(
      "res",
      pl(DT.length, "achat compté deux fois ?", "achats comptés deux fois ?"),
      DT[0][0].l + ", " + eur(-DT[0][0].m, 2),
      "doutes",
    );
  if (AC.length && !$("hud")) {
    const n = AC.reduce((a, x) => a + x.ops.length, 0);
    h += li(
      "cat",
      pl(n, "opération") + " à classer",
      AC.length < n ? pl(AC.length, "question suffit", "questions suffisent") : "l'appli retient tes choix",
      "classer",
    );
  }
  AL = ici ? alertes(cur) : [];
  AL.slice(0, 3).forEach((a, i) => (h += li(a.i, a.t, a.s, "alerte", i)));
  if (ici && !E.vus.includes("b" + pv) && M.jours(M.bornes(cur, E.prof.debut)[0], auj()) < 10 && OPS.filter((o) => o.mo === pv).length >= 5)
    h += li("bil", "Ton bilan de " + MOIS[+pv.slice(5) - 1] + " est prêt", "ce qui a monté, ce qui a baissé", "bilan", pv);
  if (ici && !E.soldes.length && !E.prof.ns && E.ops.length)
    h += li("sol", "Combien te restera-t-il à la fin du mois ?", "indique le solde de ton compte", "soldeInv");
  return h;
}

/* ---------- bilan du mois ---------- */
const moisBilan = () => {
  const c = M.moisDe(auj(), E.prof.debut),
    p = M.addM(c, -1);
  return SEL === c && MLIST.includes(p) ? p : SEL;
};
// fenêtre du bilan d'un mois
function bilan(m) {
  const S = stats(m),
    cur = M.moisDe(auj(), E.prof.debut),
    P = [1, 2, 3].map((k) => M.addM(m, -k)).filter((x) => MLIST.includes(x) && OPS.some((o) => o.mo === x)),
    nom = MOIS[+m.slice(5) - 1],
    cat = (ms, d = 1) => {
      const r = {};
      ms.forEach((x) =>
        stats(x).ops.forEach((o) => {
          if (o.t === "D" && o.c !== CL) r[o.c] = (r[o.c] || 0) - o.m / d;
        }),
      );
      return r;
    };
  const a = cat([m]),
    b = P.length ? cat(P, P.length) : {},
    D = P.length
      ? [...new Set([...Object.keys(a), ...Object.keys(b)])]
          .map((c) => [c, (a[c] || 0) - (b[c] || 0), a[c] || 0])
          .filter((x) => Math.abs(x[1]) >= 10)
      : [],
    up = D.filter((x) => x[1] > 0)
      .sort((x, y) => y[1] - x[1])
      .slice(0, 3),
    dn = D.filter((x) => x[1] < 0)
      .sort((x, y) => x[1] - y[1])
      .slice(0, 3);
  const bt = E.cats.reduce((s, c) => s + (c.t === "D" ? +c.b || 0 : 0), 0),
    bu = bt ? bt + E.cats.reduce((s, c) => s + (c.t === "D" ? annuelsDe(c.n, [m]) : 0), 0) : 0,
    md = P.length ? P.reduce((s, x) => s + stats(x).dep, 0) / P.length : 0,
    gr = S.ops.filter((o) => o.t === "D" && !o.n).sort((x, y) => x.m - y.m)[0],
    i = MLIST.indexOf(m);
  const l = (n, v, s = "", k = "") =>
      `<div class="ln"><span class="n"><b>${n}</b>${s ? `<small>${s}</small>` : ""}</span><b class="num ${k}">${v}</b></div>`,
    bl = (t, L, k) =>
      L.length
        ? `<div class="cg" style="margin:20px 0 0"><h4>${t}</h4></div>${L.map((x) => l(esc(x[0]), sg(x[1]), eur(x[2]) + " ce mois-là", k)).join("")}`
        : "";
  feuille(
    `<div class="bh"><button class="btn icon" data-a="bilan" data-x="${i > 0 ? MLIST[i - 1] : ""}" ${i > 0 ? "" : "disabled"} aria-label="Mois précédent">‹</button><h3>${cap(moLab(m))}</h3><button class="btn icon" data-a="bilan" data-x="${m < cur && i < MLIST.length - 1 ? MLIST[i + 1] : ""}" ${m < cur && i < MLIST.length - 1 ? "" : "disabled"} aria-label="Mois suivant">›</button></div>${S.ops.length ? `<p class="bg ${S.sol >= 0 ? "ok" : "ko"} num">${sg(S.sol)}</p><p class="sub" style="text-align:center">${m === cur ? "pour l'instant, le mois n'est pas fini" : S.ent <= 0 ? "aucune entrée d'argent notée ce mois-là" : S.sol >= 0 ? "tu as dépensé moins que tes entrées" : "tu as dépensé plus que tes entrées"}</p>${l("Entrées", eur(S.ent))}${l("Dépenses", eur(S.dep), md ? "d'habitude " + eur(md) : "")}${l("dont charges fixes", eur(S.fix))}${bu ? l("Budget", S.dep <= bu ? "tenu" : "dépassé de " + eur(S.dep - bu), eur(bu) + " prévus", S.dep <= bu ? "ok" : "ko") : ""}${gr ? l("Plus grosse dépense", eur(-gr.m), esc(gr.l) + ", le " + jm(gr.d)) : ""}${bl("Ce qui a augmenté", up, "ko")}${bl("Ce qui a baissé", dn, "ok")}${P.length ? `<p class="sub" style="margin:16px 0 0">Comparé à la moyenne ${P.length > 1 ? "des " + P.length + " mois" : "du mois"} d'avant.</p>` : ""}` : `<div class="empty">Aucune opération en ${nom}</div>`}<button class="btn primary full" data-a="fermer">Fermer</button>`,
  );
  if (!E.vus.includes("b" + m) && m < cur) {
    E.vus.push("b" + m);
    garder();
    FERM = () => rendre();
  } else if (m < cur) FERM = () => rendre();
}

/* Fabrication du fichier Excel. */

/* ---------- export Excel (fichier .xlsx fabriqué ici, sans service extérieur) ---------- */
const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return (b) => {
    let c = ~0;
    for (const x of b) c = t[(c ^ x) & 255] ^ (c >>> 8);
    return ~c >>> 0;
  };
})();
// un .xlsx est un zip de fichiers XML : on le fabrique ici
function zip(fs) {
  const te = new TextEncoder(),
    P = [],
    C = [];
  let off = 0;
  const v = (L) => {
    const b = new Uint8Array(L.reduce((a, x) => a + x[1], 0)),
      d = new DataView(b.buffer);
    let p = 0;
    L.forEach(([x, n]) => {
      n === 4 ? d.setUint32(p, x, true) : d.setUint16(p, x, true);
      p += n;
    });
    return b;
  };
  for (const [nom, txt] of fs) {
    const n = te.encode(nom),
      b = te.encode(txt),
      c = CRC(b),
      h = [
        [20, 2],
        [0x800, 2],
        [0, 2],
        [0, 2],
        [0x21, 2],
        [c, 4],
        [b.length, 4],
        [b.length, 4],
        [n.length, 2],
        [0, 2],
      ];
    P.push(v([[0x04034b50, 4], ...h]), n, b);
    C.push(v([[0x02014b50, 4], [20, 2], ...h, [0, 2], [0, 2], [0, 2], [0, 4], [off, 4]]), n);
    off += 30 + n.length + b.length;
  }
  const cd = C.reduce((a, x) => a + x.length, 0);
  return new Blob(
    [
      ...P,
      ...C,
      v([
        [0x06054b50, 4],
        [0, 2],
        [0, 2],
        [fs.length, 2],
        [fs.length, 2],
        [cd, 4],
        [off, 4],
        [0, 2],
      ]),
    ],
    { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  );
}
const colX = (n) => {
  let s = "";
  for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};
// les deux feuilles du fichier Excel
function classeur() {
  const x = (s) => esc(String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")),
    jr = (d) => Math.round(Date.parse(d + "T00:00:00Z") / 864e5) + 25569;
  const cel = (v, s, r, c, f) =>
    v === "" || v == null
      ? `<c r="${colX(c)}${r}" s="${s}"/>`
      : typeof v === "number"
        ? `<c r="${colX(c)}${r}" s="${s}">${f ? `<f>${f}</f>` : ""}<v>${v}</v></c>`
        : `<c r="${colX(c)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  const rg = (L, r) => `<row r="${r}">${L.map(([v, s, f], c) => cel(v, s || 0, r, c, f)).join("")}</row>`;
  const fe = (rows, larg, fig, filtre) =>
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ${fig} activePane="${/xSplit/.test(fig) ? "bottomRight" : "bottomLeft"}" state="frozen"/></sheetView></sheetViews><cols>${larg.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${rows.map((L, i) => rg(L, i + 1)).join("")}</sheetData>${filtre ? `<autoFilter ref="${filtre}"/>` : ""}</worksheet>`;
  const T = { D: "Dépense", E: "Entrée", H: "Hors budget" },
    O = OPS.slice().sort((a, b) => (b.d < a.d ? -1 : b.d > a.d ? 1 : a.m - b.m)),
    A1 = [["Date", "Libellé", "Montant", "Catégorie", "Groupe", "Type", "Compte", "Mois du budget"].map((v) => [v, 1])].concat(
      O.map((o) => [[jr(o.d), 2], [o.l], [o.m, 3], [o.c], [o.g], [T[o.t]], [o.a], [cap(moLab(o.mo))]]),
    );
  const ms = MLIST.filter((m) => OPS.some((o) => o.mo === m)).slice(-24),
    nc = ms.length,
    V = {};
  OPS.forEach((o) => {
    if (o.t !== "H") {
      const k = o.t + o.c;
      (V[k] = V[k] || {})[o.mo] = M.r2((V[k][o.mo] || 0) + (o.t === "D" ? -o.m : o.m));
    }
  });
  const B1 = [[["Catégorie", 1], ...ms.map((m) => [cap(moShort(m)), 4]), ["Total", 4], ["Moyenne", 4]]],
    bloc = (t, ttl, L) => {
      const de = B1.length + 1;
      L.forEach((c) => {
        const v = V[t + c] || {},
          r = B1.length + 1,
          som = M.r2(ms.reduce((a, m) => a + (v[m] || 0), 0));
        B1.push([
          [c],
          ...ms.map((m) => [v[m] || 0, 3]),
          [som, 3, `SUM(B${r}:${colX(nc)}${r})`],
          [M.r2(som / nc), 3, `AVERAGE(B${r}:${colX(nc)}${r})`],
        ]);
      });
      const a = B1.length,
        tt = (c) => (L.length ? M.r2(B1.slice(de - 1, a).reduce((s, r) => s + r[c][0], 0)) : 0);
      B1.push([
        [ttl, 5],
        ...Array.from({ length: nc + 2 }, (_, i) => [tt(i + 1), 6, L.length ? `SUM(${colX(i + 1)}${de}:${colX(i + 1)}${a})` : "0"]),
      ]);
      return B1.length;
    };
  const cs = (t) =>
      E.cats
        .map((c) => c.n)
        .concat(CL)
        .filter((c) => V[t + c]),
    re = bloc("E", "Total des entrées", cs("E")),
    rd = bloc("D", "Total des dépenses", cs("D"));
  B1.push([
    ["Solde", 5],
    ...Array.from({ length: nc + 2 }, (_, i) => [
      M.r2(B1[re - 1][i + 1][0] - B1[rd - 1][i + 1][0]),
      6,
      `${colX(i + 1)}${re}-${colX(i + 1)}${rd}`,
    ]),
  ]);
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    PK = "http://schemas.openxmlformats.org/package/2006/",
    SM = "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
    ct = "application/vnd.openxmlformats-officedocument.spreadsheetml.";
  const xf = (n, f, b, al = "") =>
    `<xf numFmtId="${n}" fontId="${f}" fillId="${b}" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1"${al ? ` applyAlignment="1"><alignment horizontal="${al}"/></xf>` : "/>"}`;
  return zip([
    [
      "[Content_Types].xml",
      `${X}<Types xmlns="${PK}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${ct}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${ct}worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="${ct}worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${ct}styles+xml"/></Types>`,
    ],
    [
      "_rels/.rels",
      `${X}<Relationships xmlns="${PK}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    ],
    [
      "xl/workbook.xml",
      `${X}<workbook xmlns="${SM}" xmlns:r="${R}"><sheets><sheet name="Opérations" sheetId="1" r:id="rId1"/><sheet name="Par mois" sheetId="2" r:id="rId2"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'Opérations'!$A$1:$H$${A1.length}</definedName></definedNames></workbook>`,
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `${X}<Relationships xmlns="${PK}relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${R}/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="${R}/styles" Target="styles.xml"/></Relationships>`,
    ],
    [
      "xl/styles.xml",
      `${X}<styleSheet xmlns="${SM}"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.00\\ &quot;€&quot;"/><numFmt numFmtId="165" formatCode="dd/mm/yyyy"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF15171C"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFECE8DE"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7">${xf(0, 0, 0)}${xf(0, 1, 2)}${xf(165, 0, 0, "left")}${xf(164, 0, 0)}${xf(0, 1, 2, "right")}${xf(0, 2, 3)}${xf(164, 2, 3)}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    ],
    ["xl/worksheets/sheet1.xml", fe(A1, [12, 38, 14, 28, 20, 13, 22, 18], 'ySplit="1" topLeftCell="A2"', "A1:H" + A1.length)],
    ["xl/worksheets/sheet2.xml", fe(B1, [30, ...ms.map(() => 13), 14, 14], 'xSplit="1" ySplit="1" topLeftCell="B2"')],
  ]);
}

/* ---------- fenêtres d'export ---------- */
// Google Sheets ouvre le même fichier : l'appli n'envoie rien elle-même, c'est l'utilisatrice qui le dépose dans son Drive
const nomExcel = () => nomSauv().replace(".txt", ".xlsx");
const fichierExcel = () => {
  const b = classeur();
  return new File([b], nomExcel(), { type: b.type });
};
function telechargerExcel() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(classeur());
  a.download = nomExcel();
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function vueExport() {
  feuille(
    `<h3>Exporter</h3><p class="sub">Toutes tes opérations, et le total de chaque catégorie par mois. Le fichier n'est pas protégé : ne le partage avec personne.</p><button class="btn primary full" data-a="excel">Fichier Excel</button><button class="btn full" data-a="sheets">Google Sheets</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
  );
}
function vueSheets() {
  const f = fichierExcel(),
    p = !!(navigator.canShare && navigator.canShare({ files: [f] }));
  feuille(
    `<h3>Vers Google Sheets</h3><p class="sub">Google Sheets sait ouvrir le fichier Excel. Une fois dans ton Drive, il est aussi chez Google.</p><div class="big3">${[
      p ? "Touche <strong>Envoyer vers Drive</strong> et choisis Google Drive." : "Télécharge le fichier avec le bouton ci-dessous.",
      ...(p ? [] : ["Ouvre <strong>Google Drive</strong>, touche <strong>+</strong> ou <strong>Nouveau</strong>, puis importe le fichier."]),
      "Dans Drive, ouvre le fichier avec <strong>Google Sheets</strong>.",
    ]
      .map((t, i) => `<div><b>${i + 1}</b><span>${t}</span></div>`)
      .join("")}</div>${p ? `<button class="btn primary full" data-a="sheetsP">Envoyer vers Drive</button>` : ""}<button class="btn ${p ? "" : "primary"} full" data-a="sheetsT">Télécharger le fichier</button><button class="btn ghost full" data-a="fermer">Fermer</button>`,
  );
}

/* Ce qui se passe quand on touche un bouton. Un bouton data-a="nom" appelle A.nom(). */

/* ---------- actions ---------- */
const A = {
  fermer,
  ajouter: () => formOp(null),
  importer: () => importer(),
  reglages,
  sauver,
  restaurer,
  demo,
  onglet: (x) => {
    fermePeriode();
    if (TAB === x) return scrollTo({ top: 0, behavior: DOUX.matches ? "auto" : "smooth" });
    TAB = x;
    rendre();
    scrollTo(0, 0);
  },
  voirPrel: () => {
    BSUB = "prel";
    A.onglet("budget");
  },
  bsub: (x) => {
    BSUB = x;
    rendre();
  },
  // flèches de la roue : catégorie d'avant ou d'après
  rouePas: (k) => {
    const i = RP.findIndex((x) => x.n === ROUE);
    if (RP.length) roueChoix(RP[i < 0 ? (+k > 0 ? 0 : RP.length - 1) : (i + +k + RP.length) % RP.length].n);
  },
  roueVoir: () => ROUE && (ROUE === CL ? A.classer() : A.cat(ROUE)),
  depassees: () => {
    CATMODE = "over";
    BSUB = "cat";
    A.onglet("budget");
  },
  catmode: (x) => {
    CATMODE = x;
    rendre();
  },
  plus: () => {
    OPLIM += 300;
    listeOps();
  },
  pas: (k) => {
    k = +k;
    if (MODE === "periode") {
      if (RA + k >= 0 && RB + k < MLIST.length) {
        RA += k;
        RB += k;
        SEL = MLIST[RB];
        rendre();
      }
      return;
    }
    const i = MLIST.indexOf(SEL) + k;
    if (i >= 0 && i < MLIST.length) {
      SEL = MLIST[i];
      rendre();
    }
  },
  // un mois touché sur le graphique : il devient le mois choisi, ou la fin de la période
  choisir: (m) => {
    const i = MLIST.indexOf(m);
    if (i < 0) return;
    if (MODE === "periode") {
      const n = RB - RA + 1;
      RB = Math.min(MLIST.length - 1, Math.max(i, n - 1));
      RA = Math.max(0, RB - n + 1);
      SEL = MLIST[RB];
    } else SEL = m;
    rendre();
  },
  // 1 mois, 3 mois, 6 mois, 1 an ou tout : la période finit sur le mois affiché
  duree: (k) => {
    fermePeriode();
    const fin = MODE === "periode" ? RB : MLIST.indexOf(SEL);
    k = k === "tout" ? k : +k;
    if (k === 1) {
      MODE = "mois";
      SEL = MLIST[fin];
    } else {
      MODE = "periode";
      RB = fin;
      RA = k === "tout" ? 0 : Math.max(0, RB - k + 1);
      if (k !== "tout" && RB - RA + 1 < k) RB = Math.min(MLIST.length - 1, RA + k - 1);
      SEL = MLIST[RB];
    }
    DUR = k;
    rendre();
  },
  perMenu: () => menuPeriode(document.activeElement && document.activeElement.closest(".pp") ? document.activeElement : document.querySelector(".pp .pl")),
  filtre: (g) => {
    if (TAB !== "ops") {
      FILT.g = g;
      return A.onglet("ops");
    }
    FILT.g = FILT.g === g ? "Tout" : g;
    const e = document.querySelector(".gchips"),
      s = e ? e.scrollLeft : 0;
    rendre();
    const f = document.querySelector(".gchips");
    if (f) f.scrollLeft = s;
  },
  op: (i) => {
    const o = E.ops.find((x) => x.i === i);
    if (o) formOp(o);
  },
  sens: (x) => {
    F.s = +x;
    F.c = F.s > 0 ? parDefaut("Salaire", "E") : parDefaut("Courses", "D");
    $("sD").classList.toggle("on", F.s < 0);
    $("sE").classList.toggle("on", F.s > 0);
    $("grl").innerHTML = choix();
  },
  gc: (c) => {
    F.c = c;
    F.main = 1;
    $("grl").innerHTML = choix();
  },
  opOk: () => {
    const o = F.o;
    if (!o || o.man) {
      const m = num("fM"),
        l = $("fL").value.trim(),
        d = M.date($("fD").value);
      if (!(m > 0)) return toast("Indique un montant");
      if (!d) return toast("Indique une date");
      const n = { d, m: M.r2(m) * F.s, l: (l || F.c).slice(0, 60), c: F.c, a: $("fA").value };
      E.prof.cpt = n.a;
      if (o) {
        if (o.p && o.m !== n.m) delete o.p;
        if (o.p) delete n.c;
        Object.assign(o, n);
      } else {
        ajoutMan(Object.assign({ ty: "autre" }, n));
        if (MODE === "mois") SEL = M.moisDe(d, E.prof.debut);
      }
      return ok("✓ Enregistré");
    }
    if (o.p) return fermer();
    if ($("fT").checked) {
      delete o.v;
      const n = regle(M.signature(o.l), o.m < 0 ? -1 : 1, F.c);
      o.c = F.c;
      ok("✓ " + pl(n, "opération classée", "opérations classées"));
    } else {
      o.c = F.c;
      o.v = 1;
      ok("✓ Enregistré");
    }
  },
  opDel: () => {
    const o = F.o;
    feuille(
      `<h3>Supprimer ?</h3><p class="sub">${esc(o.l)}, ${sg(o.m, 2)} le ${jma(o.d)}.${o.man ? "" : " Elle reviendra si tu réimportes le même fichier. Pour l'écarter durablement, classe-la dans « À ignorer »."}</p><button class="btn primary full" data-a="opDel2">Supprimer</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
    );
  },
  opDel2: () => {
    E.ops = E.ops.filter((x) => x !== F.o);
    ok("Opération supprimée");
  },
  classer: () => classer(),
  clOk: (c) => {
    const x = CQ[CN];
    if (!x.ops[0].src) regle(x.s, x.g, c);
    x.ops.forEach((o) => poser(o, c));
    garder();
    CN++;
    carteClasser();
  },
  clNext: () => {
    CN++;
    carteClasser();
  },
  clFin: fermer,
  impVue: vueImport,
  cols: (i) => vueCols(+i),
  colsOk: () => {
    const c = { det: -1, typ: -1, sous: -1, frais: -1, etat: -1 };
    ["date", "lib", "mon", "deb", "cre"].forEach((k) => (c[k] = +$("co_" + k).value));
    if (c.mon >= 0) c.deb = c.cre = -1;
    if (!M.complet(c)) return toast("Il manque le montant");
    const x = IMP[F.i],
      r = M.lireLignes(x.brut, x.nom, { cols: c, hi: F.hi, inv: $("co_inv").checked });
    if (r.err) return toast("Aucune opération lisible avec ces colonnes");
    Object.assign(x, r, { err: null, map: 1, inv: $("co_inv").checked, compte: x.compte || r.banque });
    vueImport();
  },
  impOk: () => {
    if (E.demo && !IMP.every((x) => x.nom === FAUX)) E = Object.assign(neuf(), { pret: true });
    AVANT = E.pret ? JSON.stringify(E) : null;
    const R = { ajout: 0, doublon: 0, retrouve: 0, doutes: 0 };
    const bons = IMP.filter((x) => !x.err);
    bons.forEach((x) => demeler(x, (x.compte || "").trim() || x.banque));
    bons.forEach((x) => {
      const z = M.fusion(etatFusion(), x.ops, (x.compte || "").trim() || x.banque);
      for (const k in R) R[k] += z[k];
      const h = entete(x),
        a = (x.compte || "").trim() || x.banque;
      E.formats = E.formats.filter((f) => !(f.h === h && f.a === a));
      E.formats.push(Object.assign({ h, a }, x.map ? { cols: x.cols, inv: x.inv ? 1 : 0 } : {}));
    });
    IMP.filter((x) => !x.err && x.solde && !x.carte).forEach((x) => soldeLu((x.compte || "").trim() || x.banque, x.solde));
    E.imp = auj();
    delete E.prenom;
    delete E.nom;
    deriver();
    garder();
    const f = IFIN;
    IFIN = null;
    if (ET === 3) {
      const n = aClasser().length;
      if (n)
        return feuille(
          `<h3>${pl(R.ajout, "opération ajoutée", "opérations ajoutées")}</h3><p class="sub">${Math.round(100 - (100 * E.ops.filter((o) => o.c === CL).length) / E.ops.length)} % ont été classées automatiquement. Classe les plus importantes maintenant pour avoir un budget juste : ${pl(Math.min(8, n), "question")}, pas plus.</p><button class="btn primary full" data-a="obCl">D'accord</button><button class="btn ghost full" data-a="fermer">Plus tard</button>`,
          suite,
        );
      fermer();
      return suite();
    }
    SEL = null;
    rendre();
    const n = aClasser().length;
    feuille(
      `<h3>${R.ajout + R.retrouve ? "C'est ajouté" : "Déjà à jour"}</h3><div class="ln"><span class="n">Nouvelles opérations</span><b class="num">${R.ajout}</b></div>${R.doublon ? `<div class="ln"><span class="n">Déjà présentes, ignorées</span><b class="num">${R.doublon}</b></div>` : ""}${R.retrouve ? `<div class="ln"><span class="n">Notées à la main et retrouvées</span><b class="num">${R.retrouve}</b></div>` : ""}${R.doutes ? `<p class="note" style="margin:14px 0 4px">${pl(R.doutes, "achat semble", "achats semblent")} compté${R.doutes > 1 ? "s" : ""} deux fois : la banque a changé ${R.doutes > 1 ? "leur" : "son"} libellé.</p><button class="btn primary full" data-a="doutes">Vérifier</button>` : n ? `<button class="btn primary full" data-a="classer">Classer ce qui reste (${n})</button>` : ""}<button class="btn ${n || R.doutes ? "ghost" : "primary"} full" data-a="fermer">Terminé</button>${R.ajout + R.retrouve ? `<button class="btn ghost danger full" data-a="annulImp">Annuler cet ajout</button>` : ""}`,
    );
    if (f) f();
  },
  annulImp: () => {
    if (AVANT) {
      E = JSON.parse(AVANT);
      AVANT = null;
      SEL = null;
    }
    ok("Ajout annulé", 1);
  },
  obCl: () => classer(8, () => suite()),
  fixe: (x) => {
    const f = E.fixes[+x];
    F = { f: f || null, c: f ? f.c : parDefaut("Loyer / crédit immobilier", "D"), s: -1 };
    const e = f && MODE === "mois" && etatFixes([SEL]).find((z) => z.ix === +x);
    F.e = e;
    feuille(
      `<h3>${f ? esc(f.nom) : "Nouvelle charge fixe"}</h3><p class="sub">${f ? "Ce qui revient tous les mois." : "Écris le nom comme il apparaît sur ton relevé, pour que l'appli le reconnaisse."}</p>${e && (e.e === "miss" || e.e === "wait") ? `<button class="btn full" style="margin:0 0 16px" data-a="fxPaye">Noter comme payée ce mois-ci</button>` : ""}<div class="f"><label for="xN">Nom</label><input id="xN" value="${f ? esc(f.nom) : ""}" placeholder="Loyer, assurance…" autocomplete="off"></div><div class="row2"><div class="f"><label for="xM">Montant</label><input id="xM" inputmode="decimal" value="${f ? String(f.montant).replace(".", ",") : ""}" placeholder="0,00"></div><div class="f"><label for="xJ">Jour du mois</label><input id="xJ" inputmode="numeric" value="${f ? f.jour : 5}"></div></div><div id="grl"></div><button class="btn primary full" data-a="fxOk">Enregistrer</button>${f ? `<button class="btn ghost danger full" data-a="fxDel">Retirer des charges fixes</button>` : ""}<button class="btn ghost full" data-a="fermer">Annuler</button>`,
    );
    $("grl").innerHTML = choix();
  },
  fxOk: () => {
    const n = $("xN").value.trim(),
      m = num("xM"),
      j = Math.min(31, Math.max(1, parseInt($("xJ").value) || 1));
    if (n.length < 2) return toast("Indique un nom");
    if (!(m > 0)) return toast("Indique un montant");
    if (F.f) Object.assign(F.f, { nom: n, montant: m, jour: j, c: F.c });
    else
      E.fixes.push({
        s: F.c === existe("Loyer / crédit immobilier") ? "=" + F.c : M.signature(n),
        nom: n,
        montant: m,
        jour: j,
        c: F.c,
        man: 1,
      });
    ok("✓ Enregistré");
  },
  fxDel: () => {
    E.fixes = E.fixes.filter((f) => f !== F.f);
    ok("Retirée des charges fixes");
  },
  fxPaye: () => {
    const f = F.f,
      d = F.e.d > auj() ? auj() : F.e.d;
    ajoutMan({ ty: "prlv", d, m: -f.montant, l: f.nom, c: f.c, a: E.prof.cpt || (E.ops.find((o) => !o.man) || {}).a || "Compte courant" });
    ok("✓ Notée comme payée");
  },
  chercherFixes: () => {
    nouvFixes();
    if (!PF.length) return toast("Rien de nouveau à ajouter");
    feuille(
      `<h3>Charges repérées</h3><p class="sub">Décoche ce qui n'en est pas.</p>${lignesFixes(PF)}<button class="btn primary full" data-a="fxPrendre">Ajouter</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
    );
  },
  fxPrendre: () => {
    prendreFixes();
    ok("✓ Charges fixes ajoutées");
  },
  gerer,
  cat: (n) => {
    const c = CATI[n];
    if (!c) return;
    F = { c };
    const a = moyennes()[n],
      D = c.t === "D";
    feuille(
      `<h3>${esc(n)}</h3><p class="sub">${!D ? "Catégorie d'entrées d'argent." : a > 0.5 ? "En moyenne " + eur(a) + " par mois ces derniers temps." : "Pas encore de moyenne."}</p><div class="f"><label for="cN">Nom</label><input id="cN" value="${esc(n)}" maxlength="30" autocomplete="off"></div>${D ? `<div class="f"><label for="cB">Budget par mois</label><input id="cB" class="amt num" inputmode="decimal" value="${c.b ? String(c.b).replace(".", ",") : ""}" placeholder="0 €"></div><div class="f"><label for="cG">Groupe</label><select id="cG">${optG(c.g)}</select></div>` : ""}<button class="btn primary full" data-a="catOk">Enregistrer</button><div class="row2"><button class="btn full" data-a="voirCat">Ses opérations</button><button class="btn danger full" data-a="catDel">Supprimer</button></div><button class="btn ghost full" data-a="fermer">Annuler</button>`,
    );
  },
  catOk: () => {
    const c = F.c,
      n = $("cN").value.trim();
    if (!n) return toast("Indique un nom");
    if (n !== c.n && (memeNom(n, CL) || E.cats.some((x) => x !== c && memeNom(x.n, n)))) return toast("Ce nom est déjà pris");
    if (c.t === "D") {
      c.b = Math.max(0, num("cB") || 0);
      c.g = $("cG").value;
    }
    if (n !== c.n) renommer(c, n);
    ok("✓ Enregistré");
  },
  voirCat: () => {
    const n = F.c.n,
      L = OPS.filter((o) => o.c === n && moisSel().includes(o.mo)).sort((a, b) => b.d.localeCompare(a.d));
    feuille(
      `<h3>${esc(n)}</h3><p class="sub">${pl(L.length, "opération")} · ${eur(-L.reduce((a, o) => a + o.m, 0), 2)}</p>${L.map((o) => ligneOp(o)).join("") || '<div class="empty">Aucune opération</div>'}<button class="btn ghost full" data-a="fermer">Fermer</button>`,
    );
  },
  catDel: () => {
    const c = F.c,
      n = c.n,
      k = OPS.filter((o) => o.c === n).length,
      seul = c.t === "D" && E.cats.filter((x) => x.g === c.g).length === 1,
      fin = seul ? ` C'est la dernière du groupe « ${esc(c.g)} », qui disparaîtra aussi.` : "",
      bud = c.b > 0 ? eur(c.b) : "";
    if (!k)
      return feuille(
        `<h3>Supprimer « ${esc(n)} » ?</h3><p class="sub">Aucune opération n'est classée dedans.${bud ? ` Son budget de ${bud} sera supprimé.` : ""}${fin}</p><button class="btn primary full" data-a="catDel0">Supprimer</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
      );
    feuille(
      `<h3>Supprimer « ${esc(n)} »</h3><p class="sub"><b style="color:var(--txt)">${pl(k, "opération est classée", "opérations sont classées")} dedans.</b> Choisis où ${k > 1 ? "les" : "la"} mettre, ou reclasse-${k > 1 ? "les marchand par marchand" : "la à part"}.${fin}</p><button class="btn full" style="margin:0 0 20px" data-a="catUn">${k > 1 ? "Les reclasser marchand par marchand" : "La reclasser à part"}</button><div class="cg" style="margin:0"><h4 style="text-transform:none;letter-spacing:0;font-size:14px;color:var(--txt)">${k > 1 ? "Ou tout déplacer dans" : "Ou la déplacer dans"}</h4></div>${grille(c.t === "E" ? 1 : -1, "", "catVers", false, n)}<button class="btn ghost full" data-a="fermer">Annuler</button>`,
    );
  },
  catDel0: () => {
    retirerCat(F.c.n, "");
    ok("Catégorie supprimée");
  },
  catVers: (v) => {
    F.v = v;
    const c = F.c,
      k = OPS.filter((o) => o.c === c.n).length;
    feuille(
      `<h3>C'est bien ça ?</h3><p class="sub">« ${esc(c.n)} » sera supprimée et ${pl(k, "opération ira", "opérations iront")} dans <b style="color:var(--txt)">${esc(v)}</b>. Les prochaines iront aussi dedans.${c.b > 0 && CATI[v].t === "D" ? ` Son budget de ${eur(c.b)} s'ajoutera à celui de cette catégorie.` : ""}</p><button class="btn primary full" data-a="catVersOk">Supprimer et déplacer</button><button class="btn ghost full" data-a="catDel">Retour</button>`,
    );
  },
  catVersOk: () => {
    const k = retirerCat(F.c.n, F.v).size;
    ok("✓ " + pl(k, "opération déplacée", "opérations déplacées"));
  },
  catUn: () => {
    CAV = COURS;
    const ids = retirerCat(F.c.n, "");
    deriver();
    garder();
    rendre();
    classer(0, null, ids);
  },
  newGrp: () => {
    const pris = E.groupes.map((g) => g.k);
    F = {
      k: Math.max(
        0,
        GP.findIndex((_, i) => !pris.includes(i)),
      ),
      dep: new Set(),
    };
    feuille(
      `<h3>Nouveau groupe</h3><p class="sub">Un groupe rassemble plusieurs catégories, comme « Logement » ou « Transport ».</p><div class="f"><label for="gN">Nom du groupe</label><input id="gN" autocomplete="off" maxlength="24" placeholder="Études, Bébé, Travaux…"></div><div class="f" style="margin-bottom:6px"><label>Couleur</label></div>${pastilles()}<div class="f" style="margin-bottom:0"><label>Ses nouvelles catégories</label><div id="ngl">${champNG() + champNG() + champNG()}</div></div><button class="lnk" data-a="grpPlus" style="margin-bottom:12px">＋ Une ligne de plus</button><details class="h"><summary>Y déplacer des catégories existantes</summary><div style="height:10px"></div>${GROUPES.map(
        (g) =>
          `<div class="cg"><h4>${esc(g)}</h4><div>${E.cats
            .filter((c) => c.g === g)
            .map((c) => `<button class="cc" data-a="grpDep" data-x="${esc(c.n)}" aria-pressed="false">${esc(c.n)}</button>`)
            .join("")}</div></div>`,
      ).join(
        "",
      )}</details><button class="btn primary full" data-a="grpOk">Créer le groupe</button><button class="btn ghost full" data-a="gerer">Retour</button>`,
    );
  },
  grpCoul: (i) => {
    F.k = +i;
    document.querySelectorAll(".wrapc button").forEach((b, j) => b.classList.toggle("on", j === +i));
  },
  grpPlus: () => {
    $("ngl").insertAdjacentHTML("beforeend", champNG());
    $("ngl").lastElementChild.focus();
  },
  grpDep: (n) => {
    const on = !F.dep.has(n);
    F.dep[on ? "add" : "delete"](n);
    document.querySelectorAll('#mod [data-a="grpDep"]').forEach((b) => {
      if (b.dataset.x === n) {
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on);
      }
    });
  },
  grpOk: () => {
    const n = $("gN").value.trim(),
      L = [...document.querySelectorAll(".ngc")].map((i) => i.value.trim()).filter(Boolean);
    if (!n) return toast("Donne un nom au groupe");
    if ([...GROUPES, "Revenus", "Hors budget", CL, "Tout"].some((g) => memeNom(g, n))) return toast("Ce groupe existe déjà");
    if (!L.length && !F.dep.size) return toast("Ajoute au moins une catégorie");
    const d = L.find((x, i) => prise(x) || L.findIndex((y) => memeNom(x, y)) !== i);
    if (d) return toast("« " + d + " » existe déjà");
    const g = n;
    E.groupes.push({ n, k: F.k });
    L.forEach((x) => ajoutCat(x, g));
    E.cats.forEach((c) => {
      if (F.dep.has(c.n)) c.g = g;
    });
    ok("✓ Groupe « " + g + " » créé");
  },
  grpDel: (g) => {
    const L = E.cats.filter((c) => c.g === g),
      A2 = GROUPES.filter((x) => x !== g);
    if (!A2.length) return toast("C'est ton seul groupe");
    F = { g };
    feuille(
      `<h3>Supprimer le groupe « ${esc(g)} » ?</h3><p class="sub">${L.length > 1 ? `Ses ${L.length} catégories sont gardées` : "Sa catégorie est gardée"}, avec ${L.length > 1 ? "leurs" : "ses"} opérations et ${L.length > 1 ? "leurs budgets" : "son budget"}. Choisis le groupe qui ${L.length > 1 ? "les" : "la"} reprend.</p><div class="f"><label for="gV">Déplacer dans</label><select id="gV">${optG("", A2)}</select></div><button class="btn primary full" data-a="grpDelOk">Supprimer le groupe</button><button class="btn ghost full" data-a="gerer">Retour</button>`,
    );
  },
  grpDelOk: () => {
    const v = $("gV").value;
    E.cats.forEach((c) => {
      if (c.g === F.g) c.g = v;
    });
    ok("Groupe supprimé");
  },
  budgets: () => {
    feuille(
      `<h3>Budgets par mois</h3><p class="sub">Laisse vide ce que tu ne veux pas suivre.</p><button class="btn full" data-a="budAuto" style="margin:0">Proposer d'après mes dépenses</button>${listeBud(budCour())}<button class="btn primary full" data-a="budOk">Enregistrer</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
    );
  },
  budAuto: () => {
    const b = proposer();
    document.querySelectorAll("[data-b]").forEach((i) => (i.value = b[i.dataset.b] || ""));
    toast("Proposé. Ajuste, puis enregistre.");
  },
  budOk: () => {
    lireBud();
    ok("✓ Budgets enregistrés");
  },
  newCat: () =>
    feuille(
      `<h3>Nouvelle catégorie</h3><p class="sub">Elle apparaîtra dans le groupe choisi.</p><div class="f"><label for="nC">Nom</label><input id="nC" autocomplete="off" maxlength="30"></div><div class="f"><label for="nG">Groupe</label><select id="nG">${optG("", [...GROUPES, "Revenus"])}</select></div><button class="btn primary full" data-a="catNew">Ajouter</button><button class="btn ghost full" data-a="gerer">Retour</button>`,
    ),
  catNew: () => {
    const n = $("nC").value.trim();
    if (!n) return toast("Indique un nom");
    if (prise(n)) return toast("Elle existe déjà");
    ajoutCat(n, $("nG").value);
    ok("✓ Catégorie ajoutée");
  },
  profil: () =>
    feuille(
      `<h3>Mon profil</h3><div style="height:12px"></div>${champsProfil()}${champDebut()}${champRyt()}<button class="btn primary full" data-a="profOk">Enregistrer</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
    ),
  profOk: () => {
    lireProfil();
    SEL = null;
    ok("✓ Profil enregistré", 1);
  },
  // nouvelle ambiance : elle s'étend en cercle depuis la pastille touchée
  coul: (x) => {
    const b = document.querySelector(`[data-a="coul"][data-x="${x}"]`),
      r = b ? b.getBoundingClientRect() : { left: innerWidth / 2, top: 0, width: 0, height: 0 },
      cx = r.left + r.width / 2,
      cy = r.top + r.height / 2,
      fait = () => {
        E.prof.coul = +x;
        habiller();
        document.querySelectorAll("[data-a=coul]").forEach((c) => c.classList.toggle("on", c.dataset.x === String(x)));
      };
    if (!document.startViewTransition || DOUX.matches) {
      fait();
      return garder();
    }
    const t = document.startViewTransition(fait);
    t.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy))}px at ${cx}px ${cy}px)`] },
          { duration: 450, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
    t.finished.then(garder, garder);
  },
  sauvP: async () => {
    try {
      await navigator.share({ files: [new File([contenu()], nomSauv(), { type: "text/plain" })] });
      sauvOk();
    } catch (e) {
      if (e.name !== "AbortError") toast("Le partage a échoué : utilise « Télécharger »");
    }
  },
  sauvT: () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([contenu()], { type: "text/plain" }));
    a.download = nomSauv();
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    sauvOk();
  },
  resOk: () => {
    E = F.n;
    SEL = null;
    MODE = "mois";
    $("ob").classList.remove("on");
    ET = 9;
    ok("✓ Sauvegarde restaurée");
  },
  effacer: () =>
    feuille(
      `<h3>Tout effacer ?</h3><p class="sub">Toutes tes opérations, tes budgets et tes réglages seront supprimés de cet appareil. C'est définitif, sauf si tu as une sauvegarde.</p><button class="btn full" data-a="sauver">Sauvegarder d'abord</button><button class="btn ghost danger full" data-a="effacer2">Tout effacer</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
    ),
  effacer2: () => {
    E = neuf();
    garder();
    const p = PREC;
    setTimeout(() => toast("Tout est effacé", p), 50);
    fermer();
    ET = 0;
    MODE = "mois";
    SEL = null;
    accueil();
  },
  finDemo: () => {
    E = neuf();
    ET = 1;
    MODE = "mois";
    FILT = { q: "", g: "Tout" };
    DUR = 1;
    deriver();
    $("ob").classList.add("on");
    guide(0);
  },
  installer: async () => {
    if (!PROMPT) return;
    PROMPT.prompt();
    const r = await PROMPT.userChoice;
    PROMPT = null;
    if (r.outcome === "accepted")
      etape(
        0,
        "C'est installé",
        "Ferme cette page et ouvre <b>Portefeuille</b> depuis ton écran d'accueil.",
        "",
        bt("Continuer ici", "ob1", "ghost"),
      );
  },
  ob1: () => {
    ET = 0.5;
    accueil();
  },
  ob2: () => guide(0),
  guide: (x) => guide(+x || 0),
  guideFin: () => {
    if (!$("ob").classList.contains("on")) return fermer();
    ET = 1;
    ob[1]();
  },
  obn: suite,
  ob4x: suite,
};
Object.assign(A, actionsBu);
function suiteDoute(m) {
  garder();
  const p = PREC;
  if (listeDoutes().length) return vueDoute();
  fermer();
  rendre();
  toast(m, p);
}

Object.assign(A, {
  annuler: () => {
    if (!ANNUL) return;
    E = JSON.parse(ANNUL);
    if (E.pret) {
      $("ob").classList.remove("on");
      ET = 9;
    }
    habiller();
    rendre();
    garder();
    toast("✓ Annulé");
  },
  gtout: () => {
    F.tout = 1;
    $("grl").innerHTML = choix();
  },
  affichage,
  theme: (x) => {
    E.prof.th = +x;
    garder();
    habiller();
    affichage();
  },
  taille: (x) => {
    E.prof.gr = +x;
    garder();
    habiller();
    affichage();
  },
  solde: vueSolde,
  doutes: vueDoute,
  recharger: () => location.reload(),
  dtUn: () => {
    const [o, z] = F.x;
    o.c = z.c;
    ["v", "ap", "p"].forEach((k) => {
      if (z[k]) o[k] = z[k];
    });
    delete o.dt;
    E.ops = E.ops.filter((y) => y !== z);
    suiteDoute("✓ Compté une seule fois");
  },
  dtDeux: () => {
    const [o, z] = F.x;
    delete o.dt;
    z.ok = 1;
    suiteDoute("✓ Les deux sont gardés");
  },
  soldes: vueSoldes,
  soldeInv: () => {
    E.prof.ns = 1;
    garder();
    vueSoldes();
    FERM = () => rendre();
  },
  soldesOk: () => {
    let bad = 0;
    const L = F.C.map((a, i) => {
      const t = document.querySelector(`[data-sv="${i}"]`).value.trim(),
        m = M.montant(t);
      if (t && m == null) bad = 1;
      return { a, t, m, ch: t !== F.v[i], x: document.querySelector(`[data-sx="${i}"]`).checked ? 0 : 1 };
    });
    if (bad) return toast("Ce montant n'est pas lisible");
    L.forEach((z) => {
      if (z.ch) {
        if (!z.t) E.soldes = E.soldes.filter((s) => s.a !== z.a);
        else poserSolde(z.a, auj(), z.m, true);
      }
      const s = E.soldes.find((s) => s.a === z.a);
      if (s) s.x = z.x;
    });
    ok("✓ Soldes enregistrés");
  },
  partager: () => {
    const o = F.o;
    if (o.man && num("fM") > 0 && M.r2(num("fM")) !== Math.abs(o.m)) return toast("Enregistre d'abord le nouveau montant");
    F.p = o.p
      ? o.p.map((q) => ({ c: q.c, m: Math.abs(q.m) }))
      : [
          { c: CATI[F.c] ? F.c : parDefaut("Courses", "D"), m: 0 },
          { c: suggerer({ m: F.s, l: "", i: o.i }, 4).find((c) => c !== F.c) || F.c, m: 0 },
        ];
    vuePartage();
  },
  ptPlus: () => {
    if (F.p.length < 8) {
      F.p.push({ c: F.p[0].c, m: 0 });
      vuePartage();
    }
  },
  ptNon: () => {
    delete F.o.p;
    ok("✓ Partage retiré");
  },
  ptOk: () => {
    const P = F.p.filter((q, i) => !i || q.m > 0);
    if (P.length < 2) return toast("Indique au moins un montant");
    if (P[0].m <= 0) return toast("Le total des parts dépasse le montant");
    F.o.p = P.map((q) => ({ c: q.c, m: M.r2(q.m * F.s) }));
    ok("✓ Opération partagée en " + P.length);
  },
  env: (i) => {
    const e = E.env.find((x) => x.i === i),
      c = M.moisDe(auj(), E.prof.debut),
      n = M.addM(c, 6);
    F = e
      ? {
          e,
          an: e.an,
          n: e.n,
          cible: e.cible,
          mis: e.mis,
          pm: e.pm || 0,
          m: e.ech ? +e.ech.slice(5) : 0,
          y: e.ech ? +e.ech.slice(0, 4) : +c.slice(0, 4),
          c: e.c,
        }
      : { e: null, an: 1, n: "", cible: 0, mis: 0, m: +n.slice(5), y: +n.slice(0, 4), c: "" };
    vueEnv();
  },
  envT: (x) => {
    lireEnv();
    F.an = x ? 1 : 0;
    // un projet n'a pas forcément de date : on propose d'abord un montant par mois
    if (!F.e) F.m = F.an ? F.m || +M.addM(M.moisDe(auj(), E.prof.debut), 6).slice(5) : 0;
    vueEnv();
  },
  envOk: () => {
    lireEnv();
    const c = M.moisDe(auj(), E.prof.debut);
    if (!F.n) return toast("Donne un nom");
    if (!(F.cible > 0)) return toast("Indique le montant");
    let ech = F.m ? (F.an ? c.slice(0, 4) : F.y) + "-" + String(F.m).padStart(2, "0") : "";
    if (F.an && ech < c) ech = M.addM(ech, 12);
    if (!F.an && ech && ech <= c) return toast("Choisis un mois à venir");
    const z = { n: F.n, cible: M.r2(F.cible), mis: M.r2(F.mis), ech, an: F.an ? 1 : 0, c: F.an ? F.c : "", pm: F.an || ech ? 0 : M.r2(F.pm || 0) };
    if (F.e) Object.assign(F.e, z);
    else E.env.push(Object.assign({ i: M.uid(), fait: "", cre: c }, z));
    ok("✓ Enregistré");
  },
  envDel: () => {
    E.env = E.env.filter((e) => e !== F.e);
    ok("Supprimé");
  },
  envPaye: () => {
    const e = F.e;
    if (!e.an) {
      E.env = E.env.filter((x) => x !== e);
      return ok("✓ Projet terminé");
    }
    e.mis = Math.max(0, M.r2(e.mis - e.cible));
    e.ech = M.addM(e.ech, 12);
    ok("✓ Payé, rendez-vous en " + moLab(e.ech));
  },
  envMis: () => {
    const c = M.moisDe(auj(), E.prof.debut);
    feuille(
      `<h3>Mettre de côté</h3><p class="sub">L'appli note ces montants mais ne déplace pas l'argent : pense à faire le virement vers ton épargne.</p>${E.env.map((e, i) => `<div class="ln"><span class="n"><b>${esc(e.n)}</b><small>${eur(e.mis)} sur ${eur(e.cible)}</small></span><input type="text" inputmode="decimal" data-em="${i}" aria-label="Montant pour ${esc(e.n)}" placeholder="0 €" value="${e.fait === c || !parMois(e, c) ? "" : Math.ceil(parMois(e, c))}"></div>`).join("")}<button class="btn primary full" data-a="envMisOk">C'est fait</button><button class="btn ghost full" data-a="fermer">Annuler</button>`,
    );
  },
  envMisOk: () => {
    const c = M.moisDe(auj(), E.prof.debut);
    let t = 0;
    document.querySelectorAll("[data-em]").forEach((i) => {
      const m = Math.max(0, M.montant(i.value) || 0),
        e = E.env[+i.dataset.em];
      if (m) {
        e.mis = M.r2(e.mis + m);
        e.fait = c;
        t += m;
      }
    });
    if (!t) return toast("Indique un montant");
    ok("✓ " + eur(t) + " de côté");
  },
  alerte: (i) => {
    const a = AL[+i];
    F = { a };
    if (a.a === "alE") {
      E.vus.push(a.k);
      garder();
      A.env(a.e.i);
      FERM = () => rendre();
      return;
    }
    feuille(
      `<h3>${esc(a.t)}</h3><p class="sub">${esc(a.s)}${a.o ? " · " + esc(a.o.a) : ""}.<br>${a.a === "alF" ? "Le montant prévu de cette charge peut être mis à jour." : "S'il revient tous les mois, ajoute-le à tes charges fixes. Si tu ne le reconnais pas, vérifie auprès de ta banque."}</p><button class="btn primary full" data-a="alOk">${a.a === "alF" ? "Mettre à jour" : "Ajouter aux charges fixes"}</button><button class="btn ghost full" data-a="alVu">J'ai vu</button>`,
    );
  },
  alOk: () => {
    const a = F.a;
    E.vus.push(a.k);
    if (a.a === "alF") E.fixes[a.ix].montant = a.v;
    else E.fixes.push({ s: M.signature(a.o.l), nom: a.o.l, montant: -a.o.m, jour: +a.o.d.slice(8), c: a.o.c });
    ok("✓ Enregistré");
  },
  alVu: () => {
    E.vus.push(F.a.k);
    ok("");
  },
  bilan: (m) => bilan(m || moisBilan()),
  exporter: () => (OPS.length ? vueExport() : toast("Aucune opération à exporter")),
  excel: () => {
    telechargerExcel();
    fermer();
    toast("✓ Fichier Excel dans tes téléchargements");
  },
  sheets: vueSheets,
  sheetsT: () => {
    telechargerExcel();
    toast("✓ Fichier dans tes téléchargements");
  },
  sheetsP: async () => {
    try {
      await navigator.share({ files: [fichierExcel()] });
    } catch (e) {
      if (e.name !== "AbortError") toast("Le partage a échoué : utilise « Télécharger »");
    }
  },
  grpMod: (g) => {
    const z = E.groupes.find((x) => x.n === g);
    F = { g, z, k: z.k };
    feuille(
      `<h3>Modifier le groupe</h3><div style="height:10px"></div><div class="f"><label for="gN">Nom</label><input id="gN" maxlength="24" autocomplete="off" value="${esc(g)}"></div><div class="f" style="margin-bottom:6px"><label>Couleur</label></div>${pastilles()}<button class="btn primary full" data-a="grpModOk">Enregistrer</button><button class="btn ghost danger full" data-a="grpDel" data-x="${esc(g)}">Supprimer le groupe</button><button class="btn ghost full" data-a="gerer">Retour</button>`,
    );
  },
  grpModOk: () => {
    const n = $("gN").value.trim(),
      z = F.z;
    if (!n) return toast("Donne un nom au groupe");
    if (n !== z.n && ([...GBASE, "Tout"].some((g) => memeNom(g, n)) || E.groupes.some((g) => g !== z && memeNom(g.n, n))))
      return toast("Ce groupe existe déjà");
    E.cats.forEach((c) => {
      if (c.g === z.n) c.g = n;
    });
    if (FILT.g === z.n) FILT.g = "Tout";
    z.n = n;
    z.k = F.k;
    ok("✓ Enregistré");
  },
});

// sans écouteur de toucher, Safari sur iPhone n'applique pas les effets « :active »
document.addEventListener("touchstart", () => {}, { passive: true });
document.addEventListener("click", (e) => {
  if (e.target === $("ov")) return fermer();
  if (e.target === $("voile")) return fermePeriode();
  if (e.target.closest("#roue") && !e.target.closest("#roueC")) return roueToucher(e);
  const b = e.target.closest("[data-a]");
  if (b && A[b.dataset.a]) {
    A[b.dataset.a](b.dataset.x);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if ($("pop").classList.contains("on")) {
      fermePeriode();
      return menuPeriode.par && menuPeriode.par.focus();
    }
    return fermer();
  }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button][data-a]")) {
    e.preventDefault();
    e.target.click();
  }
});
let LW = innerWidth;
addEventListener("resize", () => {
  // le clavier vient de s'ouvrir : le champ en cours reste visible au-dessus
  if (document.activeElement && document.activeElement.matches("input, select")) document.activeElement.scrollIntoView({ block: "nearest" });
  if (innerWidth !== LW && E.pret && !OUV) {
    LW = innerWidth;
    rendre();
  }
});
let JR = auj();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && JR !== auj() && E.pret && !OUV) {
    JR = auj();
    SEL = null;
    rendre();
  }
});
document.querySelectorAll(".lgo").forEach((x) => (x.innerHTML = LOGO));
// zone de dépôt du premier lancement : le champ fichier est branché à chaque étape
new MutationObserver(() => {
  if (ET === 3 && !OUV) brancher();
}).observe($("obi"), { childList: true });
