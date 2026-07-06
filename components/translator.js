const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require('./american-to-british-titles.js');
const britishOnly = require('./british-only.js');

class Translator {

  
  constructor() {
    this.britishToAmericanSpelling = {};
    for (const key in americanToBritishSpelling) {
      this.britishToAmericanSpelling[americanToBritishSpelling[key]] = key;
    }

    this.britishToAmericanTitles = {};
    for (const key in americanToBritishTitles) {
      
      this.britishToAmericanTitles[americanToBritishTitles[key]] = key;
    }
  }

  
  escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  
  matchCase(original, replacement) {
    if (original === original.toUpperCase()) {
      return replacement.toUpperCase();
    }
    
    if (original[0] === original[0].toUpperCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }

  
  highlightText(text) {
    return `<span class="highlight">${text}</span>`;
  }

  
  translateTime(text, locale, highlight) {
    let result = text;
    if (locale === 'american-to-british') {
      result = result.replace(/(\d{1,2}):(\d{2})/g, (match, h, m) => {
        const translated = `${h}.${m}`;
        return highlight ? this.highlightText(translated) : translated;
      });
    } else if (locale === 'british-to-american') {
      result = result.replace(/(\d{1,2})\.(\d{2})/g, (match, h, m) => {
        const translated = `${h}:${m}`;
        return highlight ? this.highlightText(translated) : translated;
      });
    }
    return result;
  }

  
  translateTitles(text, locale, highlight) {
    let result = text;
    let dictionary;

    if (locale === 'american-to-british') {
      dictionary = americanToBritishTitles;
    } else {
      dictionary = this.britishToAmericanTitles;
    }

    for (const key in dictionary) {
      
      const regex = new RegExp(`\\b${this.escapeRegExp(key)}(?=\\s|$)`, 'gi');
      result = result.replace(regex, (match) => {
        const translated = this.matchCase(match, dictionary[key]);
        
        const capitalized = translated.charAt(0).toUpperCase() + translated.slice(1);
        return highlight ? this.highlightText(capitalized) : capitalized;
      });
    }
    return result;
  }

  
  translateWords(text, dictionary, highlight) {
    let result = text;

    
    const keys = Object.keys(dictionary).sort((a, b) => b.length - a.length);

    keys.forEach((key) => {
      const regex = new RegExp(`\\b${this.escapeRegExp(key)}\\b`, 'gi');
      result = result.replace(regex, (match) => {
        const translated = this.matchCase(match, dictionary[key]);
        return highlight ? this.highlightText(translated) : translated;
      });
    });

    return result;
  }

  translate(text, locale) {
    if (text === undefined || text === null) return null;
    if (typeof text !== 'string') return null;

    let translated = text;
    const highlight = true;

    
    translated = this.translateTitles(translated, locale, highlight);

    if (locale === 'american-to-british') {
      translated = this.translateWords(translated, americanOnly, highlight);
      translated = this.translateWords(translated, americanToBritishSpelling, highlight);
    } else if (locale === 'british-to-american') {
      translated = this.translateWords(translated, britishOnly, highlight);
      translated = this.translateWords(translated, this.britishToAmericanSpelling, highlight);
    }

    translated = this.translateTime(translated, locale, highlight);

    return translated;
  }

  
  translateNoHighlight(text, locale) {
    let translated = text;
    translated = this.translateTitles(translated, locale, false);

    if (locale === 'american-to-british') {
      translated = this.translateWords(translated, americanOnly, false);
      translated = this.translateWords(translated, americanToBritishSpelling, false);
    } else if (locale === 'british-to-american') {
      translated = this.translateWords(translated, britishOnly, false);
      translated = this.translateWords(translated, this.britishToAmericanSpelling, false);
    }

    translated = this.translateTime(translated, locale, false);
    return translated;
  }
}

module.exports = Translator;
