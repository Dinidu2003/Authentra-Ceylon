const fs = require('fs');
const path = require('path');

const locales = ['en', 'fr', 'de', 'it'];
const basePath = path.join(__dirname, 'src', 'locales');

const translations = {
    'en': {
        'experiences': {
            'hero': { 'subtitle': 'Explore our meticulously crafted itineraries under this theme.' },
            'backToJourneys': 'Back to Journeys',
            'overview': { 'startingFrom': 'Starting from:', 'enquire': 'Enquire Now' },
            'itinerary': { 'title': 'Itinerary', 'subtitle': 'Day by Day' },
            'destinations': { 'title': 'Destinations', 'subtitle': 'Places You Will Visit' },
            'package': { 
                'title': 'Package Details', 
                'subtitle': "What's included in your journey", 
                'signature': 'Signature Experiences', 
                'included': "What's Included", 
                'pkgLabel': 'Package', 
                'actLabel': 'Activities included', 
                'notIncluded': 'Not Included', 
                'noExclusions': 'No exclusions listed.' 
            },
            'cta': { 
                'title': 'Ready to Experience this journey?', 
                'desc': 'Let our expert travel designers customize this itinerary to match your exact preferences and travel dates.', 
                'btn': 'Start Planning' 
            }
        }
    },
    'fr': {
        'experiences': {
            'hero': { 'subtitle': 'Explorez nos itinéraires méticuleusement conçus sous ce thème.' },
            'backToJourneys': 'Retour aux voyages',
            'overview': { 'startingFrom': 'À partir de:', 'enquire': 'Se renseigner' },
            'itinerary': { 'title': 'Itinéraire', 'subtitle': 'Jour par jour' },
            'destinations': { 'title': 'Destinations', 'subtitle': 'Lieux que vous visiterez' },
            'package': { 
                'title': 'Détails du forfait', 
                'subtitle': "Ce qui est inclus dans votre voyage", 
                'signature': 'Expériences exclusives', 
                'included': "Ce qui est inclus", 
                'pkgLabel': 'Forfait', 
                'actLabel': 'Activités incluses', 
                'notIncluded': 'Non inclus', 
                'noExclusions': 'Aucune exclusion listée.' 
            },
            'cta': { 
                'title': 'Prêt à vivre ce voyage ?', 
                'desc': 'Laissez nos experts en voyages personnaliser cet itinéraire en fonction de vos préférences et de vos dates de voyage.', 
                'btn': 'Commencer à planifier' 
            }
        }
    },
    'de': {
        'experiences': {
            'hero': { 'subtitle': 'Entdecken Sie unsere sorgfältig zusammengestellten Reiserouten unter diesem Thema.' },
            'backToJourneys': 'Zurück zu Reisen',
            'overview': { 'startingFrom': 'Ab:', 'enquire': 'Jetzt anfragen' },
            'itinerary': { 'title': 'Reiseplan', 'subtitle': 'Tag für Tag' },
            'destinations': { 'title': 'Reiseziele', 'subtitle': 'Orte, die Sie besuchen werden' },
            'package': { 
                'title': 'Paketdetails', 
                'subtitle': "Was in Ihrer Reise enthalten ist", 
                'signature': 'Exklusive Erlebnisse', 
                'included': "Was ist enthalten", 
                'pkgLabel': 'Paket', 
                'actLabel': 'Enthaltene Aktivitäten', 
                'notIncluded': 'Nicht enthalten', 
                'noExclusions': 'Keine Ausschlüsse aufgeführt.' 
            },
            'cta': { 
                'title': 'Bereit für diese Reise?', 
                'desc': 'Lassen Sie unsere Reiseexperten diese Reiseroute an Ihre genauen Vorlieben und Reisedaten anpassen.', 
                'btn': 'Planung beginnen' 
            }
        }
    },
    'it': {
        'experiences': {
            'hero': { 'subtitle': 'Esplora i nostri itinerari meticolosamente realizzati con questo tema.' },
            'backToJourneys': 'Torna ai viaggi',
            'overview': { 'startingFrom': 'A partire da:', 'enquire': 'Richiedi informazioni' },
            'itinerary': { 'title': 'Itinerario', 'subtitle': 'Giorno per giorno' },
            'destinations': { 'title': 'Destinazioni', 'subtitle': 'Luoghi che visiterai' },
            'package': { 
                'title': 'Dettagli del pacchetto', 
                'subtitle': "Cosa è incluso nel tuo viaggio", 
                'signature': 'Esperienze esclusive', 
                'included': "Cosa è incluso", 
                'pkgLabel': 'Pacchetto', 
                'actLabel': 'Attività incluse', 
                'notIncluded': 'Non incluso', 
                'noExclusions': 'Nessuna esclusione elencata.' 
            },
            'cta': { 
                'title': 'Pronto per vivere questo viaggio?', 
                'desc': 'Lascia che i nostri esperti di viaggio personalizzino questo itinerario in base alle tue preferenze e date di viaggio.', 
                'btn': 'Inizia a pianificare' 
            }
        }
    }
};

for (const lang of locales) {
    const filePath = path.join(basePath, lang, 'translation.json');
    if (fs.existsSync(filePath)) {
        const rawData = fs.readFileSync(filePath, 'utf-8');
        let data = JSON.parse(rawData);
        
        if (!data.translation) data.translation = {};

        data.translation.experiences = { ...data.translation.experiences, ...translations[lang].experiences };
        
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        console.log("Updated journey translations for " + lang);
    }
}
