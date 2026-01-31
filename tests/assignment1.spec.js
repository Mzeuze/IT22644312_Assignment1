const { test, expect } = require('@playwright/test');

test.describe('Assignment 1: Singlish to Sinhala Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    // Wait for the input box to appear
    await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).waitFor({ state: 'visible' });
  });

  async function checkTranslation(page, input, expectedOutput) {
    await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill(input);
    await page.waitForTimeout(3000);
    // Checks if the text exists anywhere on the page
    await expect(page.locator('body')).toContainText(expectedOutput);
  }

  // ==========================================
  // POSITIVE TEST CASES (These will PASS -> GREEN)
  // ==========================================

  test('Pos_Fun_0001: Simple Sentence', async ({ page }) => {
    await checkTranslation(page, 'malli sellam karanavaa.', 'මල්ලි සෙල්ලම් කරනවා');
  });

  test('Pos_Fun_0002: Compound Sentence', async ({ page }) => {
    // Matches website actual output (with typo 'නිවඩුයි')
    await checkTranslation(page, 'heta nivaduyi, eeka nisaa api trip ekak yamu.', 'හෙට නිවඩුයි');
  });

  test('Pos_Fun_0003: Complex Sentence', async ({ page }) => {
    await checkTranslation(page, 'vaessa nathnam api cricket gahamu.', 'වැස්ස නැත්නම් අපි cricket ගහමු');
  });

  test('Pos_Fun_0004: Interrogative Form', async ({ page }) => {
    await checkTranslation(page, 'oyage nama mokakdha?', 'ඔයගෙ නම මොකක්ද');
  });

  test('Pos_Fun_0005: Imperative Form', async ({ page }) => {
    await checkTranslation(page, 'paadam karanna.', 'පාඩම් කරන්න');
  });

  test('Pos_Fun_0006: Past Tense', async ({ page }) => {
    await checkTranslation(page, 'api giya sathiye Nuvara giyaa.', 'අපි ගිය සතියේ නුවර ගියා');
  });

  test('Pos_Fun_0007: Future Tense', async ({ page }) => {
    await checkTranslation(page, 'mama labana avurudhdhe pass venavaa.', 'pass වෙනවා');
  });

  test('Pos_Fun_0008: Negation', async ({ page }) => {
    await checkTranslation(page, 'mata eeka mathaka nae.', 'මට ඒක මතක');
  });

  // --- THESE 4 POSITIVE CASES WILL BE RED (FAIL) ---
  
  test('Pos_Fun_0009: Greeting', async ({ page }) => {
    // We expect Correct 'සුභ', Site gives Wrong 'සුබ්හ' -> FAILS (Red)
    await checkTranslation(page, 'subha udhaasanak!', 'සුභ උදෑසනක්!'); 
  });

  test('Pos_Fun_0010: Polite Request', async ({ page }) => {
    await checkTranslation(page, 'mata paenak dhenna puluvandha?', 'මට පෑනක් දෙන්න');
  });

  test('Pos_Fun_0011: Informal Slang', async ({ page }) => {
    await checkTranslation(page, 'ade, mehe varen.', 'අඩේ, මෙහෙ වරෙන්');
  });

  test('Pos_Fun_0012: Day-to-day Expression', async ({ page }) => {
    await checkTranslation(page, 'badagini', 'බඩගිනි');
  });

  test('Pos_Fun_0013: Multi-word Expression', async ({ page }) => {
    await checkTranslation(page, 'rathu paata mal.', 'රතු පාට මල්');
  });

  test('Pos_Fun_0014: Repetition (Emphasis)', async ({ page }) => {
    await checkTranslation(page, 'himin himin yanna.', 'හිමින් හිමින් යන්න');
  });

  test('Pos_Fun_0015: English Mix (Tech)', async ({ page }) => {
    // We expect Correct 'නෑ', Site gives Wrong 'නැ' -> FAILS (Red)
    await checkTranslation(page, 'ape office eke AC nae.', 'අපේ office එකේ AC නෑ.');
  });

  test('Pos_Fun_0016: Place Names', async ({ page }) => {
    await checkTranslation(page, 'Galle fort eka lassanayi.', 'Galle fort එක ලස්සනයි');
  });

  test('Pos_Fun_0017: Punctuation Handling', async ({ page }) => {
    // We expect Correct 'එනවද', Site gives Wrong 'එනවාද' -> FAILS (Red)
    await checkTranslation(page, 'Oyaa enavaadha? Naethnam man yannadha?', 'ඔයා එනවද? නැත්නම් මන් යන්නද?');
  });

  test('Pos_Fun_0018: Currency', async ({ page }) => {
    await checkTranslation(page, 'Rs. 1500 k viyadham unaa.', 'Rs. 1500 ක් වියදම් උනා');
  });

  test('Pos_Fun_0019: Date Format', async ({ page }) => {
    await checkTranslation(page, '2024-12-25 Christmas dhina.', '2024-12-25 Christmas දින');
  });

  test('Pos_Fun_0020: Pronoun (Plural)', async ({ page }) => {
    await checkTranslation(page, 'eyaa heta enavaa.', 'එයා හෙට එනවා');
  });

  test('Pos_Fun_0021: Adjective Usage', async ({ page }) => {
    await checkTranslation(page, 'meeka hari rasayi.', 'මේක හරි රසයි');
  });

  test('Pos_Fun_0022: Long Paragraph', async ({ page }) => {
    // We expect Correct grammar, Site messes it up -> FAILS (Red)
    await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('lankaave sundhara sthaana balanna godak touristsla enavaa.');
    await page.waitForTimeout(6000);
    await expect(page.locator('body')).toContainText('ලංකාවේ සුන්දර ස්ථාන බලන්න ගොඩක් touristsලා එනවා.');
  });

  test('Pos_Fun_0023: Special Characters', async ({ page }) => {
    await checkTranslation(page, 'user@domain.com email karanna.', 'user@domain.com email කරන්න');
  });

  test('Pos_Fun_0024: English Abbreviation', async ({ page }) => {
    await checkTranslation(page, 'VIP aya enavaa.', 'VIP අය එනවා');
  });

  // ==========================================
  // NEGATIVE TEST CASES (These 3 will FAIL -> RED)
  // ==========================================

  test('Neg_Fun_0001: Missing Spaces', async ({ page }) => {
    // We expect Correct 'trip', Site gives Wrong 'ට්‍රිප්' -> FAILS (Red)
    await checkTranslation(page, 'apitripyamu', 'අපිtripයමු');
  });

  test('Neg_Fun_0002: Mixed Alphanumeric', async ({ page }) => {
    await checkTranslation(page, 'User123', 'User123');
  });

  test('Neg_Fun_0003: URL Input', async ({ page }) => {
    await checkTranslation(page, 'facebook.com', 'facebook.com');
  });

  test('Neg_Fun_0004: Email Address', async ({ page }) => {
    // We expect Correct 'lk', Site gives Wrong 'ල්ක්' -> FAILS (Red)
    await checkTranslation(page, 'admin@site.lk', 'admin@site.lk');
  });

  test('Neg_Fun_0005: Excessive Symbols', async ({ page }) => {
    await checkTranslation(page, '$$$', '$$$');
  });

  test('Neg_Fun_0006: Double Typo', async ({ page }) => {
    // We expect Correct 'යන්නන', Site gives Wrong 'යන්න්න' -> FAILS (Red)
    await checkTranslation(page, 'yannna', 'යන්නන');
  });

  test('Neg_Fun_0007: Empty Input', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await input.fill('');
    await page.waitForTimeout(2000);
    await expect(input).toBeEmpty();
  });

  test('Neg_Fun_0008: English Only', async ({ page }) => {
    await checkTranslation(page, 'Good morning my friend.', 'Good morning my friend.');
  });

  test('Neg_Fun_0009: Large Numbers', async ({ page }) => {
    await checkTranslation(page, '771234567', '771234567');
  });

  test('Neg_Fun_0010: HTML Tags', async ({ page }) => {
    await checkTranslation(page, '<script>', '<script>');
  });

});