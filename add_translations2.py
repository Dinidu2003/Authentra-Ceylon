import json
import os

locales = ['en', 'de', 'fr', 'it']
base_path = r'c:\Users\foxme\OneDrive\Desktop\Websites\Authentra ceylon\src\locales'

for lang in locales:
    file_path = os.path.join(base_path, lang, 'translation.json')
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        if 'destinationHighlights' not in data:
            data['destinationHighlights'] = {}
        data['destinationHighlights']['title'] = 'Top Destinations'
        data['destinationHighlights']['subtitle'] = 'Explore our most popular destinations across the island.'
        
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Updated {lang}/translation.json for destinationHighlights")
