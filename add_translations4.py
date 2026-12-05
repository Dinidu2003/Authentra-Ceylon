# -*- coding: utf-8 -*-
import json
import os

locales = {
    'en': {
        'experiencesPage': {
            'title': 'Experiences',
            'subtitle': 'Discover authentic moments, from ancient temples and wildlife safaris to vibrant local markets and serene beaches.',
            'btn': 'Discover Experiences'
        }
    },
    'fr': {
        'experiencesPage': {
            'title': 'Expériences',
            'subtitle': "Découvrez des moments authentiques, des temples anciens et safaris d'animaux sauvages aux marchés locaux animés et plages sereines.",
            'btn': 'Découvrir les expériences'
        }
    },
    'de': {
        'experiencesPage': {
            'title': 'Erlebnisse',
            'subtitle': 'Entdecken Sie authentische Momente, von alten Tempeln und Wildsafaris bis hin zu lebhaften lokalen Märkten und ruhigen Stränden.',
            'btn': 'Erlebnisse entdecken'
        }
    },
    'it': {
        'experiencesPage': {
            'title': 'Esperienze',
            'subtitle': 'Scopri momenti autentici, da antichi templi e safari faunistici a vivaci mercati locali e spiagge serene.',
            'btn': 'Scopri le esperienze'
        }
    }
}

base_path = r'c:\Users\foxme\OneDrive\Desktop\Websites\Authentra ceylon\src\locales'

for lang, content in locales.items():
    file_path = os.path.join(base_path, lang, 'translation.json')
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        data['experiencesPage'] = content['experiencesPage']
        
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Updated {lang}")
