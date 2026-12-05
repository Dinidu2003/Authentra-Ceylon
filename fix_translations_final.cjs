const fs = require('fs');
const path = require('path');

const locales = ['en', 'fr', 'de', 'it'];
const basePath = path.join(__dirname, 'src', 'locales');

// Re-inject the pristine translations properly to avoid encoding artifacts from the root
const translations = {
    'en': {
        'experiencesPage': {
            'title': 'Experiences',
            'subtitle': 'Discover authentic moments, from ancient temples and wildlife safaris to vibrant local markets and serene beaches.',
            'btn': 'Discover Experiences',
            'exploreTitle': 'Explore Experiences',
            'exploreSubtitle': 'The Best of Sri Lanka'
        },
        'footer': {
            'nav': {
                'destinations': 'Experiences',
                'privacyPolicy': 'Privacy Policy',
                'termsConditions': 'Terms & Conditions'
            },
            'contact': {
                'hotline': 'Hotline:',
                'email': 'Email:',
                'address': 'Address:',
                'addressValue': 'Sri Lanka',
                'openingHours': 'Opening Hours:',
                'openingHoursValue': 'Mon - Sun, 9:00 AM - 6:00 PM'
            },
            'newsletter': {
                'stayConnected': 'Stay connected',
                'subscribeText': 'Subscribe to our newsletter for exclusive offers.',
                'placeholder': 'Enter your email...',
                'subscribeBtn': 'Subscribe',
                'successMsg': '✓ Successfully subscribed!'
            },
            'copyright': 'Authentra Ceylon, All Rights Reserved'
        }
    },
    'fr': {
        'experiencesPage': {
            'title': 'Expériences',
            'subtitle': 'Découvrez des moments authentiques, des temples anciens et safaris d\'animaux sauvages aux marchés locaux animés et plages sereines.',
            'btn': 'Découvrir les expériences',
            'exploreTitle': 'Explorer les expériences',
            'exploreSubtitle': 'Le meilleur du Sri Lanka'
        },
        'footer': {
            'nav': {
                'destinations': 'Expériences',
                'privacyPolicy': 'Politique de confidentialité',
                'termsConditions': 'Conditions générales'
            },
            'contact': {
                'hotline': 'Assistance téléphonique:',
                'email': 'E-mail:',
                'address': 'Adresse:',
                'addressValue': 'Sri Lanka',
                'openingHours': 'Heures d\'ouverture:',
                'openingHoursValue': 'Lun - Dim, 9h00 - 18h00'
            },
            'newsletter': {
                'stayConnected': 'Restez connecté',
                'subscribeText': 'Abonnez-vous à notre newsletter pour des offres exclusives.',
                'placeholder': 'Entrez votre e-mail...',
                'subscribeBtn': 'S\'abonner',
                'successMsg': '✓ Abonnement réussi!'
            },
            'copyright': 'Authentra Ceylan, Tous droits réservés'
        }
    },
    'de': {
        'experiencesPage': {
            'title': 'Erlebnisse',
            'subtitle': 'Entdecken Sie authentische Momente, von alten Tempeln und Wildsafaris bis hin zu lebhaften lokalen Märkten und ruhigen Stränden.',
            'btn': 'Erlebnisse entdecken',
            'exploreTitle': 'Erlebnisse entdecken',
            'exploreSubtitle': 'Das Beste von Sri Lanka'
        },
        'footer': {
            'nav': {
                'destinations': 'Erlebnisse',
                'privacyPolicy': 'Datenschutzrichtlinie',
                'termsConditions': 'Allgemeine Geschäftsbedingungen'
            },
            'contact': {
                'hotline': 'Hotline:',
                'email': 'E-Mail:',
                'address': 'Adresse:',
                'addressValue': 'Sri Lanka',
                'openingHours': 'Öffnungszeiten:',
                'openingHoursValue': 'Mo - So, 9:00 - 18:00 Uhr'
            },
            'newsletter': {
                'stayConnected': 'In Verbindung bleiben',
                'subscribeText': 'Abonnieren Sie unseren Newsletter für exklusive Angebote.',
                'placeholder': 'Geben Sie Ihre E-Mail-Adresse ein...',
                'subscribeBtn': 'Abonnieren',
                'successMsg': '✓ Erfolgreich abonniert!'
            },
            'copyright': 'Authentra Ceylon, Alle Rechte vorbehalten'
        }
    },
    'it': {
        'experiencesPage': {
            'title': 'Esperienze',
            'subtitle': 'Scopri momenti autentici, da antichi templi e safari faunistici a vivaci mercati locali e spiagge serene.',
            'btn': 'Scopri le esperienze',
            'exploreTitle': 'Esplora le esperienze',
            'exploreSubtitle': 'Il meglio dello Sri Lanka'
        },
        'footer': {
            'nav': {
                'destinations': 'Esperienze',
                'privacyPolicy': 'Informativa sulla privacy',
                'termsConditions': 'Termini e condizioni'
            },
            'contact': {
                'hotline': 'Assistenza telefonica:',
                'email': 'E-mail:',
                'address': 'Indirizzo:',
                'addressValue': 'Sri Lanka',
                'openingHours': 'Orari di apertura:',
                'openingHoursValue': 'Lun - Dom, 9:00 - 18:00'
            },
            'newsletter': {
                'stayConnected': 'Rimani connesso',
                'subscribeText': 'Iscriviti alla nostra newsletter per offerte esclusive.',
                'placeholder': 'Inserisci la tua email...',
                'subscribeBtn': 'Iscriviti',
                'successMsg': '✓ Iscrizione avvenuta con successo!'
            },
            'copyright': 'Authentra Ceylon, Tutti i diritti riservati'
        }
    }
};

for (const lang of locales) {
    const filePath = path.join(basePath, lang, 'translation.json');
    if (fs.existsSync(filePath)) {
        const rawData = fs.readFileSync(filePath, 'utf-8');
        let data = JSON.parse(rawData);
        
        // Ensure "translation" key exists
        if (!data.translation) data.translation = {};

        // Move all root keys (except 'translation') INTO 'translation'
        for (const key of Object.keys(data)) {
            if (key !== 'translation') {
                data.translation[key] = { ...data.translation[key], ...data[key] };
                delete data[key];
            }
        }
        
        // Apply our fresh, untainted translations inside 'translation'
        data.translation.experiencesPage = { ...data.translation.experiencesPage, ...translations[lang].experiencesPage };
        data.translation.footer = { ...data.translation.footer, ...translations[lang].footer };
        
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        console.log("Fixed " + lang);
    }
}
