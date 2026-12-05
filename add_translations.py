import json
import os

locales = ['en', 'de', 'fr', 'it']
base_path = r'c:\Users\foxme\OneDrive\Desktop\Websites\Authentra ceylon\src\locales'

new_keys = {
    'footer': {
        'nav': {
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
            'successMsg': '? Successfully subscribed!'
        },
        'copyright': 'Authentra Ceylon, All Rights Reserved'
    },
    'home': {
        'topDestinations': 'Top Destinations'
    },
    'journeyCategories': {
        'exploreMore': 'Explore more'
    },
    'journey': {
        'viewJourney': 'View journey'
    },
    'experiencesPage': {
        'title': 'Experiences'
    }
}

for lang in locales:
    file_path = os.path.join(base_path, lang, 'translation.json')
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        # update footer
        if 'footer' not in data:
            data['footer'] = {}
        if 'nav' not in data['footer']:
            data['footer']['nav'] = {}
        data['footer']['nav']['privacyPolicy'] = new_keys['footer']['nav']['privacyPolicy']
        data['footer']['nav']['termsConditions'] = new_keys['footer']['nav']['termsConditions']
        
        data['footer']['contact'] = new_keys['footer']['contact']
        data['footer']['newsletter'] = new_keys['footer']['newsletter']
        data['footer']['copyright'] = new_keys['footer']['copyright']
        
        # update home
        if 'home' not in data:
            data['home'] = {}
        if 'featured' not in data['home']:
            data['home']['featured'] = {}
        data['home']['featured']['viewAll'] = 'View all journeys'
        data['home']['topDestinations'] = new_keys['home']['topDestinations']
        
        # update journeyCategories
        if 'journeyCategories' not in data:
            data['journeyCategories'] = {}
        data['journeyCategories']['exploreMore'] = new_keys['journeyCategories']['exploreMore']
        
        # update journey
        if 'journey' not in data:
            data['journey'] = {}
        data['journey']['viewJourney'] = new_keys['journey']['viewJourney']

        # update experiences
        if 'experiencesPage' not in data:
            data['experiencesPage'] = {}
        data['experiencesPage']['title'] = new_keys['experiencesPage']['title']
        
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Updated {lang}/translation.json")
