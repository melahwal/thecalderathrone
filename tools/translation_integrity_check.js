#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repoRoot = path.resolve(__dirname, "..");
const translationPath = path.join(repoRoot, "data", "translation", "site-translations.js");
const source = fs.readFileSync(translationPath, "utf8");
const sandbox = { window: {} };

vm.runInNewContext(source, sandbox, { filename: translationPath });

const translations = sandbox.window.CALDERA_SITE_TRANSLATIONS;
const failures = [];

function assert(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function collectStringValues(value, currentPath = [], output = []) {
  if (typeof value === "string") {
    output.push({ path: currentPath.join("."), value });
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

function includesAny(value, terms) {
  return terms.some((term) => value.includes(term));
}

assert(translations, "Translation bundle did not initialize.");
assert(translations.version === "2026-06-09-novels-translation-integrity-fix", "Translation version was not bumped for this fix.");

const languages = translations.languages || {};
const exposedLanguageCodes = (translations.supportedLanguages || [])
  .map((language) => language.code)
  .filter((code) => code !== "en");
const coreNativeLanguageCodes = ["ar", "fr", "es", "de", "it", "pt", "tr"];
const arabic = languages.ar;
const arabicValues = collectStringValues(arabic);
const arabicText = arabicValues.map((entry) => entry.value).join("\n");

[
  "مملكة فوهة البركان",
  "السكون والاحتراق",
  "إمبراطورية الدفاتر",
  "ما احتفظ به الجبل",
  "العاصمة الإمبراطورية"
].forEach((term) => {
  assert(arabicText.includes(term), `Arabic content is missing required term: ${term}`);
});

[
  "The Caldera Throne",
  "THE CALDERA THRONE",
  "المملكة فوهة البركان",
  "THE STILL AND THE BURNING",
  "The Still and the Burning",
  "THE EMPIRE OF LEDGERS",
  "The Empire of Ledgers",
  "WHAT THE MOUNTAIN KEPT",
  "What the Mountain Kept",
  "THE IMPERIAL CAPITAL",
  "The Imperial Capital"
].forEach((term) => {
  arabicValues.forEach((entry) => {
    assert(!entry.value.includes(term), `Arabic value ${entry.path} still contains forbidden title term: ${term}`);
  });
});

[
  ["Marcus", "ماركوس"],
  ["Adrian", "أدريان"],
  ["Greger", "غريغر"],
  ["Tomas", "توماس"],
  ["King Aurelius", "الملك أوريليوس"],
  ["Aurelius", "أوريليوس"],
  ["Helena", "هيلينا"],
  ["Livia", "ليفيا"],
  ["Varyn", "فارين"],
  ["Ashbourne", "آشبرن"],
  ["Rhia", "ريا"],
  ["Rorik", "روريك"],
  ["Marya", "ماريا"],
  ["Maryan", "ماريان"],
  ["Mai", "ماي"],
  ["Darya", "داريا"],
  ["Kaito", "كايتو"],
  ["Akira", "أكيرا"],
  ["Mehrakan", "مهركان"],
  ["Azadeh", "أزاده"],
  ["Arvand", "أرفاند"],
  ["Babak", "بابك"],
  ["Jian", "جيان"],
  ["Shen", "شين"],
  ["Greyhook", "غريهوك"],
  ["Mor Vallas", "مور فالاس"],
  ["Tyrellos", "تيريلوس"],
  ["Varkan", "فاركان"],
  ["Varkans", "الفاركان"],
  ["Arash", "أراش"],
  ["Giv", "غيف"],
  ["Varric", "فاريك"],
  ["Elyanna", "إليانا"]
].forEach(([englishName, arabicName]) => {
  assert(arabicText.includes(arabicName), `Arabic content is missing required name: ${arabicName}`);
  arabicValues.forEach((entry) => {
    assert(!entry.value.includes(englishName), `Arabic value ${entry.path} still contains English name: ${englishName}`);
  });
});

const placeholderTerms = [
  "[اسم الشخص]",
  "[اسم النظام]",
  "[name]",
  "[system name]",
  "TODO",
  "TBD",
  "undefined",
  "null"
];
Object.entries(languages).forEach(([code, languageData]) => {
  collectStringValues(languageData).forEach((entry) => {
    assert(!includesAny(entry.value, placeholderTerms), `${code} value ${entry.path} contains a placeholder/debug term.`);
  });
});

coreNativeLanguageCodes.forEach((code) => {
  assert(languages[code], `Missing core native language data: ${code}`);
});

exposedLanguageCodes.forEach((code) => {
  const novels = languages[code]?.pages?.novels;
  assert(novels, `${code} is exposed but has no novels page data.`);
  assert(novels?.books?.length === 3, `${code} novels page must expose exactly three books.`);
  novels?.books?.forEach((book, index) => {
    assert(book.ordinal && book.title && book.wordCount && book.rights && book.mapCaption, `${code} book ${index + 1} is missing visible book fields.`);
    assert(Array.isArray(book.paragraphs) && book.paragraphs.length >= 5, `${code} book ${index + 1} needs at least five translated paragraphs.`);
  });
  assert((novels?.selectors || []).some((entry) => entry.selector === ".page-title"), `${code} novels page title selector is missing.`);
  assert((novels?.selectors || []).some((entry) => entry.selector === ".shared-page-header h2"), `${code} novels page intro selector is missing.`);
});

assert(arabic.pages.index.selectors.some((entry) => entry.selector === ".home-hero h1"), "Arabic home page does not localize the main series title.");
assert(arabic.pages.index.selectors.some((entry) => entry.selector === ".brand span:not(.brand-mark)"), "Arabic pages do not localize the visible brand title.");

if (failures.length) {
  console.error("Translation integrity check failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("Translation integrity check passed.");
console.log(`Version: ${translations.version}`);
console.log(`Exposed native language data checked: ${exposedLanguageCodes.join(", ")}`);
console.log("Arabic title, book title, name, placeholder, home, and novels parity checks passed.");
