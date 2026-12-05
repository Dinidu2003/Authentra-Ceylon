# -*- coding: utf-8 -*-
import json
import os

locales = {
    'en': {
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
}

base_path = r'c:\Users\foxme\OneDrive\Desktop\Websites\Authentra ceylon\src\locales'

for lang, content in locales.items():
    file_path = os.path.join(base_path, lang, 'translation.json')
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        data['footer'] = content['footer']
        
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Updated {lang}")
