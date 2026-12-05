const fs = require('fs');

const langs = ['en', 'fr', 'de', 'it'];

// additions for footer
const footerAdditions = {
  en: { discover: "Discover", ourStory: "About Us", connect: "Contact Us" },
  fr: { discover: "Découvrir", ourStory: "Notre Histoire", connect: "Contact" },
  de: { discover: "Entdecken", ourStory: "Über Uns", connect: "Kontakt" },
  it: { discover: "Scoprire", ourStory: "Chi Siamo", connect: "Contattaci" },
};

const navAdditions = {
  en: { journeys: "Journeys" },
  fr: { journeys: "Voyages" },
  de: { journeys: "Reisen" },
  it: { journeys: "Viaggi" }
};

const experiencesAdditions = {
  en: {
    backToJourneys: "Back to Journeys",
    hero: { subtitle: "Explore our meticulously crafted itineraries under this theme." },
    overview: { startingFrom: "Starting from:", doubleOccupancy: "(based on double occupancy)", quadOccupancy: "(based on quadruple occupancy)", enquire: "Enquire Now" },
    itinerary: { title: "Itinerary", subtitle: "Day by Day" },
    destinations: { title: "Destinations", subtitle: "Places You Will Visit" },
    package: { title: "Package Details", subtitle: "What's included in your journey", signature: "Signature Experiences", included: "What's Included", pkgLabel: "Package", actLabel: "Activities included", notIncluded: "Not Included", noExclusions: "No exclusions listed." },
    cta: { title: "Ready to Experience {{title}}?", desc: "Let our expert travel designers customize this itinerary to match your exact preferences and travel dates.", btn: "Start Planning" }
  },
  fr: {
    backToJourneys: "Retour aux voyages",
    hero: { subtitle: "Explorez nos itinéraires méticuleusement conçus sous ce thème." },
    overview: { startingFrom: "À partir de :", doubleOccupancy: "(sur la base d'une occupation double)", quadOccupancy: "(sur la base d'une occupation quadruple)", enquire: "Se renseigner" },
    itinerary: { title: "Itinéraire", subtitle: "Jour après jour" },
    destinations: { title: "Destinations", subtitle: "Lieux que vous visiterez" },
    package: { title: "Détails du forfait", subtitle: "Ce qui est inclus dans votre voyage", signature: "Expériences Signatures", included: "Ce qui est inclus", pkgLabel: "Forfait", actLabel: "Activités incluses", notIncluded: "Non Inclus", noExclusions: "Aucune exclusion listée." },
    cta: { title: "Prêt à vivre ce voyage ?", desc: "Laissez nos concepteurs de voyage experts personnaliser cet itinéraire pour correspondre à vos préférences exactes et vos dates de voyage.", btn: "Commencer à planifier" }
  },
  de: {
    backToJourneys: "Zurück zu den Reisen",
    hero: { subtitle: "Entdecken Sie unsere sorgfältig ausgearbeiteten Reiserouten zu diesem Thema." },
    overview: { startingFrom: "Ab:", doubleOccupancy: "(basierend auf Doppelbelegung)", quadOccupancy: "(basierend auf Viererbelegung)", enquire: "Jetzt anfragen" },
    itinerary: { title: "Reiseroute", subtitle: "Tag für Tag" },
    destinations: { title: "Reiseziele", subtitle: "Orte, die Sie besuchen werden" },
    package: { title: "Paketdetails", subtitle: "Was in Ihrer Reise enthalten ist", signature: "Besondere Erlebnisse", included: "Was ist inbegriffen", pkgLabel: "Paket", actLabel: "Inbegriffene Aktivitäten", notIncluded: "Nicht inbegriffen", noExclusions: "Keine Ausschlüsse aufgeführt." },
    cta: { title: "Bereit für diese Reise?", desc: "Lassen Sie unsere erfahrenen Reisedesigner diese Route genau an Ihre Vorlieben und Reisedaten anpassen.", btn: "Planung beginnen" }
  },
  it: {
    backToJourneys: "Torna ai Viaggi",
    hero: { subtitle: "Esplora i nostri itinerari meticolosamente realizzati con questo tema." },
    overview: { startingFrom: "A partire da:", doubleOccupancy: "(basato su occupazione doppia)", quadOccupancy: "(basato su occupazione quadrupla)", enquire: "Richiedi Ora" },
    itinerary: { title: "Itinerario", subtitle: "Giorno per Giorno" },
    destinations: { title: "Destinazioni", subtitle: "Luoghi che Visiterai" },
    package: { title: "Dettagli del Pacchetto", subtitle: "Cosa è incluso nel tuo viaggio", signature: "Esperienze Esclusive", included: "Cosa è Incluso", pkgLabel: "Pacchetto", actLabel: "Attività incluse", notIncluded: "Non Incluso", noExclusions: "Nessuna esclusione elencata." },
    cta: { title: "Pronto a vivere questo viaggio?", desc: "Lascia che i nostri esperti travel designer personalizzino questo itinerario in base alle tue preferenze e date di viaggio.", btn: "Inizia a Pianificare" }
  }
};

const experienceCategoriesData = {
  en: {
    "cultural-wonders": { "title": "01. Cultural Wonders", "tours": [{ "title": "The Essence of Ceylon", "duration": "7 Days", "description": "Classic first-time Sri Lanka" }, { "title": "The Grand Ceylon Journey", "duration": "21 Days", "description": "Complete island circuit" }] },
    "wild-escapes": { "title": "02. Wild Escapes", "tours": [{ "title": "Into the Wild", "duration": "10 Days", "description": "Wilpattu · Sigiriya · Gal Oya · Yala" }, { "title": "The Elephant Trail", "duration": "10 Days", "description": "Habarana · Mahiyanganaya · Nuwara Eliya · Ella" }] },
    "mountain-trails": { "title": "03. Mountain Trails", "tours": [{ "title": "Misty Mountains of Ceylon", "duration": "10 Days", "description": "Kandy · Nuwara Eliya · Haputale · Ella" }, { "title": "Highlands to the Horizon", "duration": "12 Days", "description": "Mountains · Tea · Train · Nature" }] },
    "coastal-bliss": { "title": "04. Coastal Bliss", "tours": [{ "title": "Southern Shores of Ceylon", "duration": "18 Days", "description": "Negombo • Kalpitiya • Wilpattu • Habarana • Kandy • Nuwara Eliya • Ella • Udawalawe • Mirissa • Unawatuna • Colombo" }, { "title": "Coasts of Ceylon", "duration": "17 Days", "description": "Galle • Ella • Nuwara Eliya • Kandy • Habarana • Passikudah • Trincomalee • Anuradhapura • Kalpitiya • Negombo" }] },
    "local-flavours": { "title": "05. Local Flavours", "tours": [{ "title": "Taste of Ceylon", "duration": "18 Days", "description": "Markets · cooking · local food" }] },
    "island-adventures": { "title": "06. Island Adventures", "tours": [{ "title": "Adventure Across Ceylon", "duration": "13 Days", "description": "Kitulgala · Knuckles · Ella · Arugam Bay" }] },
    "wellness-retreats": { "title": "07. Wellness Retreats", "tours": [{ "title": "Slow Ceylon", "duration": "14 Days", "description": "Tea country · wellness · coast" }] },
    "hidden-ceylon": { "title": "08. Hidden Ceylon", "tours": [{ "title": "Beyond the Familiar", "duration": "11 Days", "description": "Riverston · Gal Oya · Mahiyanganaya" }, { "title": "Northern Soul of Ceylon", "duration": "17 Days", "description": "Jaffna · Nainativu · Delft · Mannar" }] },
    "family-journeys": { "title": "09. Family Journeys", "tours": [{ "title": "Ceylon Family Journey", "duration": "14 Days", "description": "Culture · safari · mountains · beach" }, { "title": "Little Explorers of Sri Lanka", "duration": "14 Days", "description": "Family activities + nature" }, { "title": "A Family Journey Through Ceylon", "duration": "21 Days", "description": "Complete family circuit" }] },
    "romantic-getaways": { "title": "10. Romantic Getaways", "tours": [{ "title": "A Ceylon Romance", "duration": "10 Days", "description": "Culture · Ella · Yala · beach" }, { "title": "Two Hearts, One Island", "duration": "14 Days", "description": "Romantic luxury circuit" }] }
  },
  fr: {
    "cultural-wonders": { "title": "01. Merveilles Culturelles", "tours": [{ "title": "L'Essence de Ceylan", "duration": "7 Jours", "description": "Sri Lanka classique pour la première fois" }, { "title": "Le Grand Voyage Ceylan", "duration": "21 Jours", "description": "Circuit complet de l'île" }] },
    "wild-escapes": { "title": "02. Évasions Sauvages", "tours": [{ "title": "Dans la Vie Sauvage", "duration": "10 Jours", "description": "Wilpattu · Sigiriya · Gal Oya · Yala" }, { "title": "La Piste des Éléphants", "duration": "10 Jours", "description": "Habarana · Mahiyanganaya · Nuwara Eliya · Ella" }] },
    "mountain-trails": { "title": "03. Sentiers de Montagne", "tours": [{ "title": "Montagnes Brumeuses de Ceylan", "duration": "10 Jours", "description": "Kandy · Nuwara Eliya · Haputale · Ella" }, { "title": "Des Hautes Terres à l'Horizon", "duration": "12 Jours", "description": "Montagnes · Thé · Train · Nature" }] },
    "coastal-bliss": { "title": "04. Bonheur Côtier", "tours": [{ "title": "Côtes Sud de Ceylan", "duration": "18 Jours", "description": "Negombo • Kalpitiya • Wilpattu • Habarana • Kandy • Nuwara Eliya • Ella • Udawalawe • Mirissa • Unawatuna • Colombo" }, { "title": "Côtes de Ceylan", "duration": "17 Jours", "description": "Galle • Ella • Nuwara Eliya • Kandy • Habarana • Passikudah • Trincomalee • Anuradhapura • Kalpitiya • Negombo" }] },
    "local-flavours": { "title": "05. Saveurs Locales", "tours": [{ "title": "Goût de Ceylan", "duration": "18 Jours", "description": "Marchés · cuisine · nourriture locale" }] },
    "island-adventures": { "title": "06. Aventures Insulaires", "tours": [{ "title": "Aventure à Travers Ceylan", "duration": "13 Jours", "description": "Kitulgala · Knuckles · Ella · Arugam Bay" }] },
    "wellness-retreats": { "title": "07. Retraites Bien-être", "tours": [{ "title": "Ceylan Lent", "duration": "14 Jours", "description": "Pays du thé · bien-être · côte" }] },
    "hidden-ceylon": { "title": "08. Ceylan Caché", "tours": [{ "title": "Au-delà du Familier", "duration": "11 Jours", "description": "Riverston · Gal Oya · Mahiyanganaya" }, { "title": "Âme Nordique de Ceylan", "duration": "17 Jours", "description": "Jaffna · Nainativu · Delft · Mannar" }] },
    "family-journeys": { "title": "09. Voyages en Famille", "tours": [{ "title": "Voyage en Famille à Ceylan", "duration": "14 Jours", "description": "Culture · safari · montagnes · plage" }, { "title": "Petits Explorateurs du Sri Lanka", "duration": "14 Jours", "description": "Activités familiales + nature" }, { "title": "Un Voyage en Famille à Travers Ceylan", "duration": "21 Jours", "description": "Circuit familial complet" }] },
    "romantic-getaways": { "title": "10. Escapades Romantiques", "tours": [{ "title": "Une Romance Ceylanaise", "duration": "10 Jours", "description": "Culture · Ella · Yala · plage" }, { "title": "Deux Cœurs, Une Île", "duration": "14 Jours", "description": "Circuit de luxe romantique" }] }
  },
  de: {
    "cultural-wonders": { "title": "01. Kulturelle Wunder", "tours": [{ "title": "Die Essenz von Ceylon", "duration": "7 Tage", "description": "Klassisches Erstmal-Sri-Lanka" }, { "title": "Die Große Ceylon-Reise", "duration": "21 Tage", "description": "Komplette Inselrundfahrt" }] },
    "wild-escapes": { "title": "02. Wilde Fluchten", "tours": [{ "title": "In die Wildnis", "duration": "10 Tage", "description": "Wilpattu · Sigiriya · Gal Oya · Yala" }, { "title": "Der Elefantenpfad", "duration": "10 Tage", "description": "Habarana · Mahiyanganaya · Nuwara Eliya · Ella" }] },
    "mountain-trails": { "title": "03. Bergpfade", "tours": [{ "title": "Neblige Berge von Ceylon", "duration": "10 Tage", "description": "Kandy · Nuwara Eliya · Haputale · Ella" }, { "title": "Vom Hochland zum Horizont", "duration": "12 Tage", "description": "Berge · Tee · Zug · Natur" }] },
    "coastal-bliss": { "title": "04. Küstenglück", "tours": [{ "title": "Südküsten von Ceylon", "duration": "18 Tage", "description": "Negombo • Kalpitiya • Wilpattu • Habarana • Kandy • Nuwara Eliya • Ella • Udawalawe • Mirissa • Unawatuna • Colombo" }, { "title": "Küsten von Ceylon", "duration": "17 Tage", "description": "Galle • Ella • Nuwara Eliya • Kandy • Habarana • Passikudah • Trincomalee • Anuradhapura • Kalpitiya • Negombo" }] },
    "local-flavours": { "title": "05. Lokale Aromen", "tours": [{ "title": "Geschmack von Ceylon", "duration": "18 Tage", "description": "Märkte · Kochen · lokales Essen" }] },
    "island-adventures": { "title": "06. Inselabenteuer", "tours": [{ "title": "Abenteuer quer durch Ceylon", "duration": "13 Tage", "description": "Kitulgala · Knuckles · Ella · Arugam Bay" }] },
    "wellness-retreats": { "title": "07. Wellness-Rückzugsorte", "tours": [{ "title": "Langsames Ceylon", "duration": "14 Tage", "description": "Teeland · Wellness · Küste" }] },
    "hidden-ceylon": { "title": "08. Verborgenes Ceylon", "tours": [{ "title": "Jenseits des Bekannten", "duration": "11 Tage", "description": "Riverston · Gal Oya · Mahiyanganaya" }, { "title": "Nördliche Seele von Ceylon", "duration": "17 Tage", "description": "Jaffna · Nainativu · Delft · Mannar" }] },
    "family-journeys": { "title": "09. Familienreisen", "tours": [{ "title": "Ceylon Familienreise", "duration": "14 Tage", "description": "Kultur · Safari · Berge · Strand" }, { "title": "Kleine Entdecker von Sri Lanka", "duration": "14 Tage", "description": "Familienaktivitäten + Natur" }, { "title": "Eine Familienreise durch Ceylon", "duration": "21 Tage", "description": "Komplette Familienrundfahrt" }] },
    "romantic-getaways": { "title": "10. Romantische Ausflüge", "tours": [{ "title": "Eine Ceylon-Romanze", "duration": "10 Tage", "description": "Kultur · Ella · Yala · Strand" }, { "title": "Zwei Herzen, eine Insel", "duration": "14 Tage", "description": "Romantische Luxusrundfahrt" }] }
  },
  it: {
    "cultural-wonders": { "title": "01. Meraviglie Culturali", "tours": [{ "title": "L'Essenza di Ceylon", "duration": "7 Giorni", "description": "Primo viaggio classico in Sri Lanka" }, { "title": "Il Grande Viaggio a Ceylon", "duration": "21 Giorni", "description": "Circuito completo dell'isola" }] },
    "wild-escapes": { "title": "02. Fughe Selvagge", "tours": [{ "title": "Nelle Terre Selvagge", "duration": "10 Giorni", "description": "Wilpattu · Sigiriya · Gal Oya · Yala" }, { "title": "Il Sentiero degli Elefanti", "duration": "10 Giorni", "description": "Habarana · Mahiyanganaya · Nuwara Eliya · Ella" }] },
    "mountain-trails": { "title": "03. Sentieri di Montagna", "tours": [{ "title": "Montagne Nebbiose di Ceylon", "duration": "10 Giorni", "description": "Kandy · Nuwara Eliya · Haputale · Ella" }, { "title": "Dagli Altipiani all'Orizzonte", "duration": "12 Giorni", "description": "Montagne · Tè · Treno · Natura" }] },
    "coastal-bliss": { "title": "04. Estasi Costiera", "tours": [{ "title": "Coste Meridionali di Ceylon", "duration": "18 Giorni", "description": "Negombo • Kalpitiya • Wilpattu • Habarana • Kandy • Nuwara Eliya • Ella • Udawalawe • Mirissa • Unawatuna • Colombo" }, { "title": "Coste di Ceylon", "duration": "17 Giorni", "description": "Galle • Ella • Nuwara Eliya • Kandy • Habarana • Passikudah • Trincomalee • Anuradhapura • Kalpitiya • Negombo" }] },
    "local-flavours": { "title": "05. Sapori Locali", "tours": [{ "title": "Sapore di Ceylon", "duration": "18 Giorni", "description": "Mercati · cucina · cibo locale" }] },
    "island-adventures": { "title": "06. Avventure sull'Isola", "tours": [{ "title": "Avventura Attraverso Ceylon", "duration": "13 Giorni", "description": "Kitulgala · Knuckles · Ella · Arugam Bay" }] },
    "wellness-retreats": { "title": "07. Ritiri di Benessere", "tours": [{ "title": "Ceylon Lenta", "duration": "14 Giorni", "description": "Terra del tè · benessere · costa" }] },
    "hidden-ceylon": { "title": "08. Ceylon Nascosta", "tours": [{ "title": "Oltre il Familiare", "duration": "11 Giorni", "description": "Riverston · Gal Oya · Mahiyanganaya" }, { "title": "L'Anima del Nord di Ceylon", "duration": "17 Giorni", "description": "Jaffna · Nainativu · Delft · Mannar" }] },
    "family-journeys": { "title": "09. Viaggi in Famiglia", "tours": [{ "title": "Viaggio in Famiglia a Ceylon", "duration": "14 Giorni", "description": "Cultura · safari · montagne · spiaggia" }, { "title": "Piccoli Esploratori dello Sri Lanka", "duration": "14 Giorni", "description": "Attività per famiglie + natura" }, { "title": "Un Viaggio in Famiglia Attraverso Ceylon", "duration": "21 Giorni", "description": "Circuito familiare completo" }] },
    "romantic-getaways": { "title": "10. Fughe Romantiche", "tours": [{ "title": "Un Romanzo a Ceylon", "duration": "10 Giorni", "description": "Cultura · Ella · Yala · spiaggia" }, { "title": "Due Cuori, Un'Isola", "duration": "14 Giorni", "description": "Circuito di lusso romantico" }] }
  }
};

for (const lang of langs) {
  const filePath = "c:/Users/foxme/OneDrive/Desktop/Websites/Authentra ceylon/src/locales/" + lang + "/translation.json";
  let data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  
  if (!data.translation.footer) data.translation.footer = { nav: {} };
  if (!data.translation.footer.nav) data.translation.footer.nav = {};
  Object.assign(data.translation.footer.nav, footerAdditions[lang]);
  
  if (!data.translation.nav) data.translation.nav = {};
  Object.assign(data.translation.nav, navAdditions[lang]);
  
  data.translation.experiences = experiencesAdditions[lang];
  data.translation.experienceCategories = experienceCategoriesData[lang];
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
console.log('Fixed translations');
