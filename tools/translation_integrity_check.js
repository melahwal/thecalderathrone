#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repoRoot = path.resolve(__dirname, "..");
const translationPath = path.join(repoRoot, "data", "translation", "site-translations.js");
const novelsPath = path.join(repoRoot, "novels.html");
const scriptPath = path.join(repoRoot, "script.js");
const translationSource = fs.readFileSync(translationPath, "utf8");
const novelsSource = fs.readFileSync(novelsPath, "utf8");
const scriptSource = fs.readFileSync(scriptPath, "utf8");
const sandbox = { window: {} };
const failures = [];

vm.runInNewContext(translationSource, sandbox, { filename: translationPath });

const translations = sandbox.window.CALDERA_SITE_TRANSLATIONS;
const expectedVersion = "2026-06-09-novels-translation-parity-enforcement";
const englishBookIds = ["book-one", "book-two", "book-three"];
const englishBookTitles = [
  "THE STILL AND THE BURNING",
  "THE EMPIRE OF LEDGERS",
  "WHAT THE MOUNTAIN KEPT"
];
const expectedBookTitles = {
  ar: ["السكون والاحتراق", "إمبراطورية الدفاتر", "ما احتفظ به الجبل"],
  fr: ["Le Silence et l’Incendie", "L’Empire des registres", "Ce que la montagne a gardé"],
  es: ["La Quietud y el Ardor", "El Imperio de los Registros", "Lo que guardó la montaña"],
  de: ["Die Stille und das Brennen", "Das Reich der Register", "Was der Berg bewahrte"],
  it: ["La quiete e l’incendio", "L’impero dei registri", "Ciò che la montagna custodiva"],
  pt: ["A Quietude e o Ardor", "O Império dos Registros", "O que a montanha guardou"],
  tr: ["Sessizlik ve Yanış", "Defterlerin İmparatorluğu", "Dağın Sakladığı"],
  ja: ["静寂と燃焼", "台帳の帝国", "山が秘めていたもの"],
  "zh-cn": ["静止与燃烧", "账簿帝国", "群山所守之物"],
  hi: ["निस्तब्धता और दहन", "बही-खातों का साम्राज्य", "पहाड़ ने जो संभाला"]
};
const expectedWordCountNeedles = [
  ["115", "000"],
  ["112", "000"],
  ["120", "000"]
];
const requiredArabicTerms = [
  "مملكة فوهة البركان",
  "السكون والاحتراق",
  "إمبراطورية الدفاتر",
  "ما احتفظ به الجبل",
  "العاصمة الإمبراطورية",
  "ماركوس",
  "أدريان",
  "غريغر",
  "توماس",
  "الملك أوريليوس",
  "هيلينا",
  "ليفيا",
  "فارين",
  "آشبرن",
  "ريا",
  "روريك",
  "ماريا",
  "مارياني",
  "ماي",
  "داريا",
  "كايتو",
  "أكيرا",
  "مهركان",
  "أزاده",
  "أرفاند",
  "بابك",
  "جيان",
  "شين",
  "غريهوك",
  "مور فالاس",
  "تيريلوس",
  "الفاركان",
  "أراش",
  "غيف",
  "فاريك",
  "إليانا"
];
const forbiddenArabicTerms = [
  "THE STILL AND THE BURNING",
  "THE EMPIRE OF LEDGERS",
  "WHAT THE MOUNTAIN KEPT",
  "THE IMPERIAL CAPITAL",
  "The Caldera Throne",
  "THE CALDERA THRONE",
  "Mor Vallas",
  "Varkans",
  "Marcus",
  "Adrian",
  "Marya",
  "Maryan",
  "Mai",
  "Darya",
  "[اسم الشخص]",
  "[اسم النظام]",
  "[name]",
  "[system]",
  "TODO",
  "TBD",
  "undefined",
  "null"
];
const placeholderTerms = [
  "[اسم الشخص]",
  "[اسم النظام]",
  "[name]",
  "[system]",
  "TODO",
  "TBD",
  "undefined",
  "null"
];

function assert(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function decodeHtml(value) {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&mdash;/g, "—")
    .replace(/&amp;/g, "&")
    .replace(/&rsquo;/g, "'")
    .replace(/&#333;/g, "ō")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractEnglishBooks() {
  return englishBookIds.map((id) => {
    const start = novelsSource.indexOf(`<article class="book-panel" id="${id}"`);
    assert(start !== -1, `English novels source is missing ${id}.`);

    const end = novelsSource.indexOf("</article>", start);
    assert(end !== -1, `English novels source has an unterminated article for ${id}.`);

    const section = novelsSource.slice(start, end + "</article>".length);
    const title = decodeHtml((section.match(/<h3>[\s\S]*?<\/h3>/) || [""])[0]);
    const paragraphs = [...section.matchAll(/<p(?![^>]*class="(?:series-label|word-count)")[^>]*>([\s\S]*?)<\/p>/g)]
      .map((match) => decodeHtml(match[1]));
    const wordCount = decodeHtml((section.match(/<p class="word-count">[\s\S]*?<\/p>/) || [""])[0]);
    const rights = decodeHtml((section.match(/<a class="text-button"[\s\S]*?<\/a>/) || [""])[0]);
    const coverAlt = (section.match(/book-cover-visual[\s\S]*?<img[^>]*alt="([^"]+)"/) || [])[1] || "";
    const mapAlt = (section.match(/novel-map[\s\S]*?<img[^>]*alt="([^"]+)"/) || [])[1] || "";

    return { id, title, paragraphs, wordCount, rights, coverAlt, mapAlt };
  });
}

function collectStringValues(value, currentPath = [], output = []) {
  if (typeof value === "string") {
    if (currentPath[currentPath.length - 1] !== "selector") {
      output.push({ path: currentPath.join("."), value });
    }
    return output;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => collectStringValues(item, [...currentPath, index], output));
    return output;
  }

  if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => collectStringValues(item, [...currentPath, key], output));
  }

  return output;
}

function hasSelector(novels, selector) {
  return (novels.selectors || []).some((entry) => entry.selector === selector && (entry.text || entry.html));
}

function includesAll(value, needles) {
  return needles.every((needle) => value.includes(needle));
}

assert(translations, "Translation bundle did not initialize.");
assert(translations?.version === expectedVersion, `Translation version must be ${expectedVersion}.`);

const englishBooks = extractEnglishBooks();
const expectedParagraphCounts = englishBooks.map((book) => book.paragraphs.length);
assert(JSON.stringify(expectedParagraphCounts) === JSON.stringify([19, 31, 39]), `Unexpected English paragraph counts: ${expectedParagraphCounts.join(", ")}.`);

const normalizeLanguageCode = (code) => String(code).toLowerCase();
const languageCodes = (translations?.supportedLanguages || []).map((language) => normalizeLanguageCode(language.code));
const exposedLanguageCodes = languageCodes.filter((code) => code !== "en");
const scriptLanguageCodes = [...scriptSource.matchAll(/code:\s*"([^"]+)"/g)].map((match) => normalizeLanguageCode(match[1]));

languageCodes.forEach((code) => {
  assert(scriptLanguageCodes.includes(code), `Language switcher is missing supported language ${code}.`);
});

["ar", "fr", "es", "de", "it", "pt", "tr"].forEach((code) => {
  assert(languageCodes.includes(code), `Core native language is not exposed: ${code}.`);
});

exposedLanguageCodes.forEach((code) => {
  const novels = translations.languages?.[code]?.pages?.novels;
  assert(novels, `${code} is exposed but has no novels page data.`);
  assert(hasSelector(novels || {}, ".page-title"), `${code} novels page title selector is missing.`);
  assert(hasSelector(novels || {}, ".shared-page-header h2"), `${code} novels intro selector is missing.`);
  assert(novels?.books?.length === englishBooks.length, `${code} novels page must expose exactly ${englishBooks.length} books.`);

  novels?.books?.forEach((book, index) => {
    const englishBook = englishBooks[index];
    const expectedTitle = expectedBookTitles[code]?.[index];

    assert(book.ordinal, `${code} book ${index + 1} is missing an ordinal.`);
    assert(book.title, `${code} book ${index + 1} is missing a title.`);
    assert(!englishBookTitles.includes(book.title), `${code} book ${index + 1} still uses an English visible title.`);
    if (expectedTitle) {
      assert(book.title === expectedTitle, `${code} book ${index + 1} title must be "${expectedTitle}".`);
    }

    assert(Array.isArray(book.paragraphs), `${code} book ${index + 1} paragraphs must be an array.`);
    assert(book.paragraphs?.length === englishBook.paragraphs.length, `${code} book ${index + 1} paragraph count ${book.paragraphs?.length} must match English count ${englishBook.paragraphs.length}.`);
    book.paragraphs?.forEach((paragraph, paragraphIndex) => {
      assert(paragraph.trim().length > 0, `${code} book ${index + 1} paragraph ${paragraphIndex + 1} is empty.`);
      assert(paragraph !== englishBook.paragraphs[paragraphIndex], `${code} book ${index + 1} paragraph ${paragraphIndex + 1} falls back to the English source.`);
    });

    assert(book.wordCount && includesAll(book.wordCount, expectedWordCountNeedles[index]), `${code} book ${index + 1} word-count line does not preserve the expected value.`);
    assert(book.rights && book.rights !== "Rights & Enquiries", `${code} book ${index + 1} rights line is missing or still English.`);
    assert(book.coverAlt, `${code} book ${index + 1} cover alt text is missing.`);
    assert(book.mapAlt, `${code} book ${index + 1} map alt text is missing.`);
    assert(book.mapCaption, `${code} book ${index + 1} map caption is missing.`);
  });
});

const allLanguageValues = Object.entries(translations.languages || {}).flatMap(([code, languageData]) => (
  collectStringValues(languageData).map((entry) => ({ ...entry, code }))
));
allLanguageValues.forEach((entry) => {
  placeholderTerms.forEach((term) => {
    assert(!entry.value.includes(term), `${entry.code} value ${entry.path} contains placeholder/debug term ${term}.`);
  });
});

const arabic = translations.languages?.ar;
const arabicValues = collectStringValues(arabic);
const arabicText = arabicValues.map((entry) => entry.value).join("\n");

requiredArabicTerms.forEach((term) => {
  assert(arabicText.includes(term), `Arabic content is missing required term: ${term}`);
});
forbiddenArabicTerms.forEach((term) => {
  arabicValues.forEach((entry) => {
    assert(!entry.value.includes(term), `Arabic value ${entry.path} still contains forbidden visible term: ${term}`);
  });
});

const arabicNovelsText = collectStringValues(arabic?.pages?.novels).map((entry) => entry.value).join("\n");
const arabicLatinLeak = arabicNovelsText.match(/[A-Za-z][A-Za-z\u0100-\u017FōšŠ'-]*/g) || [];
assert(arabicLatinLeak.length === 0, `Arabic novels visible data still contains Latin text: ${[...new Set(arabicLatinLeak)].slice(0, 20).join(", ")}`);

Object.entries(expectedBookTitles).forEach(([code, titles]) => {
  const readerTitles = translations.languages?.[code]?.reader?.bookTitles || {};
  titles.forEach((title) => {
    assert(Object.values(readerTitles).includes(title), `${code} reader book-title map is missing ${title}.`);
  });
});

if (failures.length) {
  console.error("Translation integrity check failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("Translation integrity check passed.");
console.log(`Version: ${translations.version}`);
console.log(`Supported languages checked: ${languageCodes.join(", ")}`);
console.log(`English source paragraph counts: ${expectedParagraphCounts.join(", ")}`);
console.log("Arabic title/name cleanup, placeholder checks, language switcher coverage, and novels paragraph parity passed.");
console.log("Rendered horizontal-overflow validation is handled by the local browser QA pass, not this static checker.");
