const chai = require('chai');
const assert = chai.assert;

const Translator = require('../components/translator.js');
const translator = new Translator();

suite('Unit Tests', () => {

  suite('American to British', () => {

    test('Mangoes are my favorite fruit.', () => {
      const input = 'Mangoes are my favorite fruit.';
      const expected = 'Mangoes are my favourite fruit.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('I ate yogurt for breakfast.', () => {
      const input = 'I ate yogurt for breakfast.';
      const expected = 'I ate yoghurt for breakfast.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test("We had a party at my friend's condo.", () => {
      const input = "We had a party at my friend's condo.";
      const expected = "We had a party at my friend's flat.";
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('Can you toss this in the trashcan for me?', () => {
      const input = 'Can you toss this in the trashcan for me?';
      const expected = 'Can you toss this in the bin for me?';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('The parking lot was full.', () => {
      const input = 'The parking lot was full.';
      const expected = 'The car park was full.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('Like a high tech Rube Goldberg machine.', () => {
      const input = 'Like a high tech Rube Goldberg machine.';
      const expected = 'Like a high tech Heath Robinson device.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('To play hooky means to skip class or work.', () => {
      const input = 'To play hooky means to skip class or work.';
      const expected = 'To bunk off means to skip class or work.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('No Mr. Bond, I expect you to die.', () => {
      const input = 'No Mr. Bond, I expect you to die.';
      const expected = 'No Mr Bond, I expect you to die.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('Dr. Grosh will see you now.', () => {
      const input = 'Dr. Grosh will see you now.';
      const expected = 'Dr Grosh will see you now.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('Lunch is at 12:15 today.', () => {
      const input = 'Lunch is at 12:15 today.';
      const expected = 'Lunch is at 12.15 today.';
      const plain = translator.translate(input, 'american-to-british').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

  });

  suite('British to American', () => {

    test('We watched the footie match for a while.', () => {
      const input = 'We watched the footie match for a while.';
      const expected = 'We watched the soccer match for a while.';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('Paracetamol takes up to an hour to work.', () => {
      const input = 'Paracetamol takes up to an hour to work.';
      const expected = 'Tylenol takes up to an hour to work.';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('First, caramelise the onions.', () => {
      const input = 'First, caramelise the onions.';
      const expected = 'First, caramelize the onions.';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('I spent the bank holiday at the funfair.', () => {
      const input = 'I spent the bank holiday at the funfair.';
      const expected = 'I spent the public holiday at the carnival.';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('I had a bicky then went to the chippy.', () => {
      const input = 'I had a bicky then went to the chippy.';
      const expected = 'I had a cookie then went to the fish-and-chip shop.';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test("I've just got bits and bobs in my bum bag.", () => {
      const input = "I've just got bits and bobs in my bum bag.";
      const expected = "I've just got odds and ends in my fanny pack.";
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('The car boot sale at Boxted Airfield was called off.', () => {
      const input = 'The car boot sale at Boxted Airfield was called off.';
      const expected = 'The swap meet at Boxted Airfield was called off.';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('Have you met Mrs Kalyani?', () => {
      const input = 'Have you met Mrs Kalyani?';
      const expected = 'Have you met Mrs. Kalyani?';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test("Prof Joyner of King's College, London.", () => {
      const input = "Prof Joyner of King's College, London.";
      const expected = "Prof. Joyner of King's College, London.";
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

    test('Tea time is usually around 4 or 4.30.', () => {
      const input = 'Tea time is usually around 4 or 4.30.';
      const expected = 'Tea time is usually around 4 or 4:30.';
      const plain = translator.translate(input, 'british-to-american').replace(/<\/?span[^>]*>/g, '');
      assert.equal(plain, expected);
    });

  });

  suite('Highlight translation', () => {

    test('Highlight translation in Mangoes are my favorite fruit.', () => {
      const input = 'Mangoes are my favorite fruit.';
      const translation = translator.translate(input, 'american-to-british');
      assert.include(translation, '<span class="highlight">');
      assert.include(translation, 'favourite');
    });

    test('Highlight translation in I ate yogurt for breakfast.', () => {
      const input = 'I ate yogurt for breakfast.';
      const translation = translator.translate(input, 'american-to-british');
      assert.include(translation, '<span class="highlight">');
      assert.include(translation, 'yoghurt');
    });

    test('Highlight translation in We watched the footie match for a while.', () => {
      const input = 'We watched the footie match for a while.';
      const translation = translator.translate(input, 'british-to-american');
      assert.include(translation, '<span class="highlight">');
      assert.include(translation, 'soccer');
    });

    test('Highlight translation in Paracetamol takes up to an hour to work.', () => {
      const input = 'Paracetamol takes up to an hour to work.';
      const translation = translator.translate(input, 'british-to-american');
      assert.include(translation, '<span class="highlight">');
      assert.include(translation, 'Tylenol');
    });

  });

});
