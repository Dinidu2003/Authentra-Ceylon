# -*- coding: utf-8 -*-
import json
import os

locales = {
    'en': {
        'experiencesPage': {
            'exploreTitle': 'Explore Experiences',
            'exploreSubtitle': 'The Best of Sri Lanka'
        }
    },
    'fr': {
        'experiencesPage': {
            'exploreTitle': 'Explorer les expériences',
            'exploreSubtitle': 'Le meilleur du Sri Lanka'
        }
    },
    'de': {
        'experiencesPage': {
            'exploreTitle': 'Erlebnisse entdecken',
            'exploreSubtitle': 'Das Beste von Sri Lanka'
        }
    },
    'it': {
        'experiencesPage': {
            'exploreTitle': 'Esplora le esperienze',
            'exploreSubtitle': 'Il meglio dello Sri Lanka'
        }
    }
}

base_path = r'c:\Users\foxme\OneDrive\Desktop\Websites\Authentra ceylon\src\locales'

for lang, content in locales.items():
    file_path = os.path.join(base_path, lang, 'translation.json')
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        if 'experiencesPage' not in data:
            data['experiencesPage'] = {}
        data['experiencesPage']['exploreTitle'] = content['experiencesPage']['exploreTitle']
        data['experiencesPage']['exploreSubtitle'] = content['experiencesPage']['exploreSubtitle']
        
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Updated {lang}")
