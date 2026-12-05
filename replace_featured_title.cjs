const fs = require('fs');

const langs = ['en', 'fr', 'de', 'it'];

const replacements = {
  en: {
    title: "Go beyond the familiar.",
    subtitle: "Discover the authentic heart of Ceylon.<br />Your journey. Your story."
  },
  fr: {
    title: "Allez au-delà du familier.",
    subtitle: "Découvrez le cœur authentique de Ceylan.<br />Votre voyage. Votre histoire."
  },
  de: {
    title: "Gehen Sie über das Bekannte hinaus.",
    subtitle: "Entdecken Sie das authentische Herz von Ceylon.<br />Ihre Reise. Ihre Geschichte."
  },
  it: {
    title: "Vai oltre il consueto.",
    subtitle: "Scopri il cuore autentico di Ceylon.<br />Il tuo viaggio. La tua storia."
  }
};

for (const lang of langs) {
  const filePath = "c:/Users/foxme/OneDrive/Desktop/Websites/Authentra ceylon/src/locales/" + lang + "/translation.json";
  let data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  
  if (data.translation.home && data.translation.home.featured) {
    data.translation.home.featured.title = replacements[lang].title;
    data.translation.home.featured.subtitle = replacements[lang].subtitle;
  }
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
console.log('Replaced title and subtitle in all languages');
