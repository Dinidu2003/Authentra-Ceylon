const fs = require('fs');

const langs = ['en', 'fr', 'de', 'it'];

const featuredAdditions = {
  en: {
    title: "Signature Journeys",
    subtitle: "Discover our most popular itineraries, crafted to showcase the best of Sri Lanka.",
    days7: "7 Days",
    essenceTitle: "The Essence of Ceylon",
    culturalCategory: "Cultural Wonders",
    days10: "10 Days",
    wildTitle: "Into the Wild",
    wildCategory: "Wild Escapes",
    days13: "13 Days",
    adventureTitle: "Adventure Across Ceylon",
    adventureCategory: "Island Adventures"
  },
  fr: {
    title: "Voyages Signatures",
    subtitle: "Découvrez nos itinéraires les plus populaires, conçus pour mettre en valeur le meilleur du Sri Lanka.",
    days7: "7 Jours",
    essenceTitle: "L'Essence de Ceylan",
    culturalCategory: "Merveilles Culturelles",
    days10: "10 Jours",
    wildTitle: "Dans la Vie Sauvage",
    wildCategory: "Évasions Sauvages",
    days13: "13 Jours",
    adventureTitle: "Aventure à Travers Ceylan",
    adventureCategory: "Aventures Insulaires"
  },
  de: {
    title: "Besondere Reisen",
    subtitle: "Entdecken Sie unsere beliebtesten Reiserouten, die das Beste von Sri Lanka zeigen.",
    days7: "7 Tage",
    essenceTitle: "Die Essenz von Ceylon",
    culturalCategory: "Kulturelle Wunder",
    days10: "10 Tage",
    wildTitle: "In die Wildnis",
    wildCategory: "Wilde Fluchten",
    days13: "13 Tage",
    adventureTitle: "Abenteuer quer durch Ceylon",
    adventureCategory: "Inselabenteuer"
  },
  it: {
    title: "Viaggi Esclusivi",
    subtitle: "Scopri i nostri itinerari più popolari, progettati per mostrare il meglio dello Sri Lanka.",
    days7: "7 Giorni",
    essenceTitle: "L'Essenza di Ceylon",
    culturalCategory: "Meraviglie Culturali",
    days10: "10 Giorni",
    wildTitle: "Nelle Terre Selvagge",
    wildCategory: "Fughe Selvagge",
    days13: "13 Giorni",
    adventureTitle: "Avventura Attraverso Ceylon",
    adventureCategory: "Avventure sull'Isola"
  }
};

for (const lang of langs) {
  const filePath = "c:/Users/foxme/OneDrive/Desktop/Websites/Authentra ceylon/src/locales/" + lang + "/translation.json";
  let data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  
  if (!data.translation.home) data.translation.home = {};
  if (!data.translation.home.featured) data.translation.home.featured = {};
  
  Object.assign(data.translation.home.featured, featuredAdditions[lang]);
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
console.log('Fixed home featured translations');
