'use strict';

const Translator = require('../components/translator.js');

module.exports = function (app) {

  const translator = new Translator();

  app.route('/api/translate')
    .post((req, res) => {
      const { text, locale } = req.body;

      
      if (text === undefined || locale === undefined) {
        return res.json({ error: 'Required field(s) missing' });
      }

      
      if (text === '') {
        return res.json({ error: 'No text to translate' });
      }

      
      const validLocales = ['american-to-british', 'british-to-american'];
      if (!validLocales.includes(locale)) {
        return res.json({ error: 'Invalid value for locale field' });
      }

      const translation = translator.translate(text, locale);

      
      const plainTranslation = translation.replace(/<\/?span[^>]*>/g, '');

      if (plainTranslation === text) {
        return res.json({ text, translation: 'Everything looks good to me!' });
      }

      return res.json({ text, translation });
    });
};
