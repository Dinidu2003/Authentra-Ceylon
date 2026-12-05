import json
import os

locales = ['en', 'de', 'fr', 'it']
base_path = r'c:\Users\foxme\OneDrive\Desktop\Websites\Authentra ceylon\src\locales'

experiences_keys = {
    'default': {
        'title': 'Journey Details',
        'duration': 'Custom',
        'description': 'A beautiful journey across Sri Lanka.'
    },
    'hero': {
        'subtitle': 'Explore our meticulously crafted itineraries under this theme.'
    },
    'backToJourneys': 'Back to Journeys',
    'overview': {
        'startingFrom': 'Starting from:',
        'enquire': 'Enquire Now'
    },
    'itinerary': {
        'title': 'Itinerary',
        'subtitle': 'Day by Day'
    },
    'destinations': {
        'title': 'Destinations',
        'subtitle': 'Places You Will Visit'
    },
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

for lang in locales:
    file_path = os.path.join(base_path, lang, 'translation.json')
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        data['experiences'] = experiences_keys
        
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Updated {lang}/translation.json for experiences")
