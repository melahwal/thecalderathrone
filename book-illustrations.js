(() => {
  const bookReader = document.querySelector("[data-book-reader]");

  if (!bookReader) {
    return;
  }

  if (bookReader.dataset.bookReaderInitialized === "true") {
    return;
  }

  bookReader.dataset.bookReaderInitialized = "true";

  const imagePage = (src, caption) => ({ src, caption });
  const pad2 = (n) => String(n).padStart(2, "0");
  const pad3 = (n) => String(n).padStart(3, "0");
  const optimizedViewerBase = "images/optimized/illustrations/viewer";
  const optimizedSrcFor = (src) => {
    const fileName = String(src).replace(/\\/g, "/").split("/").pop();

    return `${optimizedViewerBase}/${fileName.replace(/\.(png|jpe?g)$/i, ".webp")}`;
  };
  const arabicBookKickers = {
    "Book 1": "الكتاب الأول",
    "Book 2": "الكتاب الثاني",
    "Book 3": "الكتاب الثالث",
    "Book 4": "الكتاب الرابع"
  };
  const arabicBookOrdinals = {
    1: "الأول",
    2: "الثاني",
    3: "الثالث",
    4: "الرابع"
  };
  const normalizeLanguageCode = (languageCode) => {
    const normalized = String(languageCode || "en").toLowerCase().replace(/_/g, "-").trim();
    const baseLanguage = normalized.split("-")[0];

    if (baseLanguage === "zh") {
      if (normalized.startsWith("zh-cn") || normalized.startsWith("zh-hans")) return "zh-cn";
      if (normalized.startsWith("zh-tw") || normalized.startsWith("zh-hant")) return "zh-tw";
      return "zh";
    }

    return baseLanguage || "en";
  };
  const getCurrentLanguage = () => normalizeLanguageCode(
    new URL(window.location.href).searchParams.get("lang") ||
      document.documentElement.dataset.language ||
      document.documentElement.getAttribute("lang") ||
      "en"
  );
  const getReaderTranslations = () => window.CALDERA_SITE_TRANSLATIONS?.languages?.[getCurrentLanguage()]?.reader || null;
  const formatReaderTemplate = (template, values = {}) => String(template || "").replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

  const books = [
    {
      id: "book-1",
      kicker: "Book 1",
      title: "The Still and the Burning",
      entryImage: "images/optimized/illustrations/book1-001-title-page.webp",
      pages: [
        imagePage("images/book 1/book1-001-title-page.png", "Title Page"),
        imagePage("images/book 1/book1-002-opening-scene.png", "Opening Scene"),
        ...Array.from({ length: 44 }, (_, i) => {
          const n = i + 3;
          return imagePage(
            `images/book 1/book1-${pad3(n)}-scene-${pad2(n)}.png`,
            `Book 1 Illustration ${pad2(n)}`
          );
        }),
        imagePage("images/book 1/book1-047-last-illustration.png", "Last Illustration")
      ]
    },
    {
      id: "book-2",
      kicker: "Book 2",
      title: "The Empire of Ledgers",
      entryImage: "images/optimized/illustrations/b2_main_01.webp",
      pages: [
        imagePage("images/book 2/b2_main_02.png", "Book 2 Main Illustration"),
        ...Array.from({ length: 33 }, (_, i) => {
          const n = i + 1;
          return imagePage(
            `images/book 2/b2_${pad2(n)}.png`,
            `Book 2 Illustration ${pad2(n)}`
          );
        })
      ]
    },
    {
      id: "book-3",
      kicker: "Book 3",
      title: "What the Mountain Kept",
      entryImage: "images/optimized/illustrations/b3_main.webp",
      pages: [
        imagePage("images/book 3/b3_main.png", "Book 3 Main Illustration"),
        ...Array.from({ length: 35 }, (_, i) => {
          const n = i + 1;
          return imagePage(
            `images/book 3/b3_${pad2(n)}.png`,
            `Book 3 Illustration ${pad2(n)}`
          );
        })
      ]
    },
    {
      id: "book-4",
      kicker: "Book 4",
      title: "The Imperial Capital",
      entryImage: "images/optimized/illustrations/b4_main_01.webp",
      pages: [
        imagePage("images/Book 4/b4_main_01.png", "Book 4 Main Illustration"),
        ...Array.from({ length: 10 }, (_, i) => {
          const n = i + 1;
          return imagePage(
            `images/Book 4/b4_${pad2(n)}.png`,
            `Book 4 Illustration ${pad2(n)}`
          );
        })
      ]
    }
  ];

  const els = {
    selection: bookReader.querySelector("[data-book-selection]"),
    viewer: bookReader.querySelector("[data-book-viewer]"),
    displayTitle: bookReader.querySelector("[data-book-display-title]"),
    left: bookReader.querySelector("[data-book-left]"),
    right: bookReader.querySelector("[data-book-right]"),
    turning: bookReader.querySelector("[data-turning-page]"),
    progress: bookReader.querySelector("[data-book-progress]"),
    status: bookReader.querySelector("[data-book-status]"),
    first: [...bookReader.querySelectorAll("[data-book-first]")],
    prev: [...bookReader.querySelectorAll("[data-book-prev-button]")],
    next: [...bookReader.querySelectorAll("[data-book-next-button]")],
    last: [...bookReader.querySelectorAll("[data-book-last]")],
    returns: [...bookReader.querySelectorAll("[data-return-selection]")]
  };

  const protectedTitleMarkup = (title, displayTitle = title) => {
    const isLocalizedTitle = displayTitle !== title;
    const language = isLocalizedTitle && isArabicView() ? "ar" : "en";
    const direction = isLocalizedTitle && isArabicView() ? "rtl" : "ltr";

    return `<span class="notranslate skiptranslate protected-inline-term protected-title" translate="no" data-protected-name="${escapeHtml(title)}" lang="${language}" dir="${direction}">${escapeHtml(displayTitle)}</span>`;
  };

  if (!els.selection || !els.viewer || !els.displayTitle || !els.left || !els.right || !els.progress) {
    return;
  }

  let bookIndex = 0;
  let pageIndex = 0;
  let isTurning = false;
  let openFrame = 0;
  let resizeFrame = 0;
  let resizeTimer = 0;
  let turnTimer = 0;
  let lastSpreadSize = 0;
  const prefetchedImages = new Set();

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const isMobileView = () => window.matchMedia("(max-width: 820px)").matches;
  const isArabicView = () => document.body.classList.contains("lang-ar") || document.documentElement.classList.contains("lang-ar");
  const localizedBookKicker = (book) => getReaderTranslations()?.bookKickers?.[book.kicker] || (isArabicView() ? arabicBookKickers[book.kicker] || book.kicker : book.kicker);
  const localizedBookTitle = (book) => getReaderTranslations()?.bookTitles?.[book.title] || book.title;
  const localizedSeriesTitle = () => isArabicView() ? "مملكة فوهة البركان" : "The Caldera Throne";
  const titleLine = (book) => `${localizedBookKicker(book)} \u2014 ${localizedBookTitle(book)}`;
  const focusElement = (element) => {
    if (!element || typeof element.focus !== "function") {
      return;
    }

    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  };
  const localizedProgress = (leftNumber, rightNumber, total) => {
    const controls = getReaderTranslations()?.controls;

    if (controls) {
      return rightNumber
        ? `${leftNumber}\u2013${rightNumber} ${controls.of} ${total}`
        : `${leftNumber} ${controls.of} ${total}`;
    }

    if (!isArabicView()) {
      return rightNumber ? `${leftNumber}\u2013${rightNumber} of ${total}` : `${leftNumber} of ${total}`;
    }

    return rightNumber ? `${leftNumber}\u2013${rightNumber} من ${total}` : `${leftNumber} من ${total}`;
  };
  const localizedCaption = (caption) => {
    const readerTranslations = getReaderTranslations();
    const captions = readerTranslations?.captions;

    if (captions) {
      if (caption === "Title Page") return captions.titlePage || caption;
      if (caption === "Opening Scene") return captions.openingScene || caption;
      if (caption === "Last Illustration") return captions.lastIllustration || caption;

      const mainMatch = caption.match(/^Book (\d+) Main Illustration$/);
      if (mainMatch && captions.mainIllustration) {
        const bookNumber = isArabicView() ? arabicBookOrdinals[mainMatch[1]] || mainMatch[1] : mainMatch[1];
        return formatReaderTemplate(captions.mainIllustration, { book: bookNumber });
      }

      const illustrationMatch = caption.match(/^Book (\d+) Illustration (\d+)$/);
      if (illustrationMatch && captions.illustration) {
        const bookNumber = isArabicView() ? arabicBookOrdinals[illustrationMatch[1]] || illustrationMatch[1] : illustrationMatch[1];
        return formatReaderTemplate(captions.illustration, { book: bookNumber, number: illustrationMatch[2] });
      }
    }

    if (!isArabicView()) {
      return caption;
    }

    if (caption === "Title Page") return "صفحة العنوان";
    if (caption === "Opening Scene") return "المشهد الافتتاحي";
    if (caption === "Last Illustration") return "الرسم الأخير";

    const mainMatch = caption.match(/^Book (\d+) Main Illustration$/);
    if (mainMatch) {
      return `الرسم الرئيسي للكتاب ${arabicBookOrdinals[mainMatch[1]] || mainMatch[1]}`;
    }

    const illustrationMatch = caption.match(/^Book (\d+) Illustration (\d+)$/);
    if (illustrationMatch) {
      return `رسم الكتاب ${arabicBookOrdinals[illustrationMatch[1]] || illustrationMatch[1]} رقم ${illustrationMatch[2]}`;
    }

    return caption;
  };
  const localizeStaticControls = () => {
    const controls = getReaderTranslations()?.controls;

    if (!controls) {
      return;
    }

    els.returns.forEach((button) => { button.textContent = controls.return; });
    els.first.forEach((button) => { button.textContent = controls.first; });
    els.prev.forEach((button) => { button.textContent = controls.previous; });
    els.next.forEach((button) => { button.textContent = controls.next; });
    els.last.forEach((button) => { button.textContent = controls.last; });
  };
  const currentSpreadSize = () => (isMobileView() ? 1 : 2);
  const openBookElement = bookReader.querySelector(".open-book");
  let fitFrame = 0;
  const functionalControlSelector = [
    "[data-select-book]",
    "[data-action]",
    "[data-return-selection]",
    "[data-book-first]",
    "[data-book-prev-button]",
    "[data-book-next-button]",
    "[data-book-last]"
  ].join(",");

  const markFunctionalControl = (element, action) => {
    if (!element) {
      return;
    }

    if (action && !element.dataset.action) {
      element.dataset.action = action;
    }

    element.classList.add("notranslate", "skiptranslate");
    element.setAttribute("translate", "no");
  };

  const protectFunctionalControls = (root = bookReader) => {
    root.querySelectorAll("[data-select-book]").forEach((element) => markFunctionalControl(element, "select-book"));
    root.querySelectorAll("[data-return-selection]").forEach((element) => markFunctionalControl(element, "return"));
    root.querySelectorAll("[data-book-first]").forEach((element) => markFunctionalControl(element, "first"));
    root.querySelectorAll("[data-book-prev-button]").forEach((element) => markFunctionalControl(element, "previous"));
    root.querySelectorAll("[data-book-next-button]").forEach((element) => markFunctionalControl(element, "next"));
    root.querySelectorAll("[data-book-last]").forEach((element) => markFunctionalControl(element, "last"));
  };

  const runWhenIdle = (callback) => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(callback, { timeout: 900 });
      return;
    }

    window.setTimeout(callback, 120);
  };

  const fitOpenBookToViewport = () => {
    if (!openBookElement || els.viewer.hidden) {
      return;
    }

    els.viewer.style.setProperty("--book-fit-scale", "1");
    els.viewer.style.removeProperty("--book-fit-height");
  };

  const queueOpenBookFit = () => {
    window.cancelAnimationFrame(fitFrame);
    fitFrame = window.requestAnimationFrame(fitOpenBookToViewport);
  };

  const scrollViewerIntoPlace = () => {
    const section = bookReader.closest(".book-illustrations-section") || bookReader;
    const header = document.querySelector("[data-header]");
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const targetTop = section.getBoundingClientRect().top + window.scrollY - headerHeight - 10;

    window.scrollTo({
      top: Math.max(0, targetTop),
      left: 0,
      behavior: "auto"
    });
  };

  const watchCurrentImagesForFit = () => {
    if (!els.viewer || els.viewer.hidden) {
      return;
    }

    els.viewer.querySelectorAll(".book-illustration img").forEach((image) => {
      if (!image.complete) {
        image.addEventListener("load", queueOpenBookFit, { once: true });
        image.addEventListener("error", queueOpenBookFit, { once: true });
      }
    });
  };

  const lastSpreadIndex = (total) => {
    if (total <= 1) return 0;
    if (isMobileView()) return total - 1;
    return total % 2 === 0 ? total - 2 : total - 1;
  };

  const normalizePageIndex = (index, total) => {
    const safeIndex = Math.max(0, Math.min(index, total - 1));

    if (isMobileView()) {
      return safeIndex;
    }

    const lastIndex = lastSpreadIndex(total);
    if (safeIndex >= lastIndex) {
      return lastIndex;
    }

    return safeIndex - (safeIndex % 2);
  };

  // Use the image filename, not the spread number: single-page and spread views share captions.
  const scenes = {
    "book1-001-title-page.webp": "Mor Vallas",
    "book1-002-opening-scene.webp": "@citadel",
    "book1-003-scene-03.webp": "@ensemble",
    "book1-004-scene-04.webp": "@aurelian",
    "book1-005-scene-05.webp": "@varkan",
    "book1-006-scene-06.webp": "@ensemble",
    "book1-007-scene-07.webp": "Tomas, Adrian, Greger",
    "book1-008-scene-08.webp": "@bread",
    "book1-009-scene-09.webp": "Tomas, Adrian, Greger · @cell",
    "book1-010-scene-10.webp": "Marcus, Ashbourne",
    "book1-011-scene-11.webp": "Marcus",
    "book1-012-scene-12.webp": "Marcus, Livia",
    "book1-013-scene-13.webp": "Livia, Kellus",
    "book1-014-scene-14.webp": "@room",
    "book1-015-scene-15.webp": "Kael",
    "book1-016-scene-16.webp": "Cassandra, Kael",
    "book1-017-scene-17.webp": "Aurelius, Kael",
    "book1-018-scene-18.webp": "Marcus, Kael, Cassandra",
    "book1-019-scene-19.webp": "Draven, Elyanna, Kael",
    "book1-020-scene-20.webp": "@varkan",
    "book1-021-scene-21.webp": "Greyhook",
    "book1-022-scene-22.webp": "Greyhook · @coast",
    "book1-023-scene-23.webp": "Tyrellos",
    "book1-024-scene-24.webp": "Tyrellos · @coast",
    "book1-025-scene-25.webp": "@pass",
    "book1-026-scene-26.webp": "@bay",
    "book1-027-scene-27.webp": "@crags",
    "book1-028-scene-28.webp": "@cove",
    "book1-029-scene-29.webp": "Aurelius · @council",
    "book1-030-scene-30.webp": "Adrian · @ensemble",
    "book1-031-scene-31.webp": "Tyrellos · @harbor",
    "book1-032-scene-32.webp": "@villa",
    "book1-033-scene-33.webp": "Ashbourne, Helena",
    "book1-034-scene-34.webp": "Elyanna, Rorik",
    "book1-035-scene-35.webp": "Livia, Marcus",
    "book1-036-scene-36.webp": "Rhia · @ensemble",
    "book1-037-scene-37.webp": "Ashbourne, Livia, Kellus, Varyn",
    "book1-038-scene-38.webp": "Greger · @bread",
    "book1-039-scene-39.webp": "Adrian, Kael · @duel",
    "book1-040-scene-40.webp": "@boats",
    "book1-041-scene-41.webp": "@ruins",
    "book1-042-scene-42.webp": "@court",
    "book1-043-scene-43.webp": "Tyrellos",
    "book1-044-scene-44.webp": "@bay",
    "book1-045-scene-45.webp": "Mor Vallas",
    "book1-046-scene-46.webp": "@ensemble",
    "book1-047-last-illustration.webp": "Mor Vallas · @lake",
    "b2_main_02.webp": "Kaishō · @harbor",
    "b2_01.webp": "@daryan",
    "b2_02.webp": "@maryan",
    "b2_03.webp": "Azadeh, Arash",
    "b2_04.webp": "Azadeh, Arvand",
    "b2_05.webp": "Azadeh, Arvand",
    "b2_06.webp": "Jian, Bahram, Giv",
    "b2_07.webp": "Azadeh, Bahram, Rustom",
    "b2_08.webp": "@daryan",
    "b2_09.webp": "@court",
    "b2_10.webp": "@council",
    "b2_11.webp": "@daryan",
    "b2_12.webp": "@daryan",
    "b2_13.webp": "Bahram, Giv, Arvand, Babak",
    "b2_14.webp": "Kaishō",
    "b2_15.webp": "Bahram, Giv, Arvand, Babak",
    "b2_16.webp": "@council",
    "b2_17.webp": "Jian, Rustom",
    "b2_18.webp": "Arvand, Babak",
    "b2_19.webp": "Mai · @riders",
    "b2_20.webp": "Mehrakan",
    "b2_21.webp": "Mai · @harbor",
    "b2_22.webp": "Mai, Rustom · @riders",
    "b2_23.webp": "Mai, Rustom · @riders",
    "b2_24.webp": "Mai · @court",
    "b2_25.webp": "Azadeh, Mai",
    "b2_26.webp": "@maryan",
    "b2_27.webp": "@maryan",
    "b2_28.webp": "@maryan",
    "b2_29.webp": "Giv · @cell",
    "b2_30.webp": "Bahram · @cell",
    "b2_31.webp": "Azadeh · @records",
    "b2_32.webp": "@duel",
    "b2_33.webp": "Mai · @riders",
    "b3_main.webp": "Mai · @ensemble",
    "b3_01.webp": "Elyanna · @fleet",
    "b3_02.webp": "Adrian · @fleet",
    "b3_03.webp": "Elyanna · @capture",
    "b3_04.webp": "Greyhook · @council",
    "b3_05.webp": "@council",
    "b3_06.webp": "Mor Vallas · @council",
    "b3_07.webp": "Varric · @council",
    "b3_08.webp": "Ashbourne, Helena",
    "b3_09.webp": "@boats",
    "b3_10.webp": "Rustom",
    "b3_11.webp": "@pass",
    "b3_12.webp": "@boats",
    "b3_13.webp": "Mor Vallas · @revolt",
    "b3_14.webp": "Marcus · @escape",
    "b3_15.webp": "Marcus · @bread",
    "b3_16.webp": "Marcus · @bread",
    "b3_17.webp": "Marcus · @coast",
    "b3_18.webp": "Greger · @capture",
    "b3_19.webp": "Tomas · @capture",
    "b3_20.webp": "Marcus · @capture",
    "b3_21.webp": "Varric, Elyanna, Jian",
    "b3_22.webp": "Marcus, Tomas",
    "b3_23.webp": "Greger · @bread",
    "b3_24.webp": "@ship",
    "b3_25.webp": "@ship",
    "b3_26.webp": "Arvand, Babak",
    "b3_27.webp": "@cell",
    "b3_28.webp": "Azadeh · @records",
    "b3_29.webp": "Giv · @cell",
    "b3_30.webp": "@gallows",
    "b3_31.webp": "@duel",
    "b3_32.webp": "Arvand, Babak, Adrian",
    "b3_33.webp": "Giv, Adrian · @cell",
    "b3_34.webp": "@duel",
    "b3_35.webp": "Adrian, Giv · @escape",
    "b4_main_01.webp": "Sarkathar",
    "b4_01.webp": "Sarkathar · @palace",
    "b4_02.webp": "Sarkathar · @villa",
    "b4_03.webp": "Sarkathar · @warship",
    "b4_04.webp": "Sarkathar · @army",
    "b4_05.webp": "Sarkathar · @army",
    "b4_06.webp": "Sarkathar · @harbor",
    "b4_07.webp": "Sarkathar",
    "b4_08.webp": "Sarkathar · @harbor",
    "b4_09.webp": "Sarkathar · @market",
    "b4_10.webp": "Sarkathar · @market"
  };
  const sceneLabels = {
    "en": {
      "citadel": "The Varkan Citadel",
      "ensemble": "Island portraits",
      "court": "The royal court",
      "bread": "Bread at the market",
      "cell": "Behind bars",
      "room": "The bedchamber",
      "night": "Night in the garden",
      "ruins": "Among the ruins",
      "council": "The council",
      "coast": "The rocky coast",
      "pass": "The Corridor",
      "bay": "The Sea Bay",
      "crags": "The Varkan Crags",
      "cove": "The hidden cove",
      "harbor": "The harbor",
      "villa": "The villa",
      "duel": "Blades drawn",
      "boats": "The crossing",
      "lake": "The lake",
      "daryan": "The Daryan Royal Court",
      "maryan": "The Maryan Royal Court",
      "riders": "Riders",
      "records": "The archive",
      "fleet": "The fleet at dawn",
      "capture": "Taken prisoner",
      "revolt": "The uprising",
      "escape": "The escape",
      "ship": "Aboard the Maryan ship",
      "gallows": "The gallows",
      "palace": "The palace",
      "warship": "Warship",
      "army": "The army",
      "market": "The market",
      "aurelian": "The Aurelian Royal Court",
      "varkan": "The Varkan court"
    },
    "ar": {
      "citadel": "قلعة الفاركان",
      "ensemble": "وجوه من الجزيرة",
      "court": "البلاط الملكي",
      "bread": "الخبز في السوق",
      "cell": "خلف القضبان",
      "room": "المخدع",
      "night": "ليل في الحديقة",
      "ruins": "بين الأطلال",
      "council": "المجلس",
      "coast": "الساحل الصخري",
      "pass": "الممر",
      "bay": "خليج البحر",
      "crags": "جروف الفاركان",
      "cove": "الخليج الخفي",
      "harbor": "الميناء",
      "villa": "الفيلا",
      "duel": "سيوف مسلولة",
      "boats": "العبور",
      "lake": "البحيرة",
      "daryan": "بلاط داريا الملكي",
      "maryan": "بلاط ماريا الملكي",
      "riders": "الفرسان",
      "records": "دار المحفوظات",
      "fleet": "الأسطول عند الفجر",
      "capture": "في قبضة الحرس",
      "revolt": "الانتفاضة",
      "escape": "الفرار",
      "ship": "على متن سفينة ماريا",
      "gallows": "المشنقة",
      "palace": "القصر",
      "warship": "سفينة حربية",
      "army": "الجيش",
      "market": "السوق",
      "aurelian": "البلاط الملكي الأوريلي",
      "varkan": "بلاط الفاركان"
    },
    "fr": {
      "citadel": "La citadelle varkane",
      "ensemble": "Visages de l’île",
      "court": "La cour royale",
      "bread": "Le pain au marché",
      "cell": "Derrière les barreaux",
      "room": "La chambre",
      "night": "Nuit au jardin",
      "ruins": "Parmi les ruines",
      "council": "Le conseil",
      "coast": "La côte rocheuse",
      "pass": "Le Corridor",
      "bay": "La baie",
      "crags": "Les falaises varkanes",
      "cove": "La crique secrète",
      "harbor": "Le port",
      "villa": "La villa",
      "duel": "Lames tirées",
      "boats": "La traversée",
      "lake": "Le lac",
      "daryan": "La cour royale de Darya",
      "maryan": "La cour royale de Marya",
      "riders": "Les cavaliers",
      "records": "Les archives",
      "fleet": "La flotte à l’aube",
      "capture": "La capture",
      "revolt": "Le soulèvement",
      "escape": "La fuite",
      "ship": "À bord du navire de Marya",
      "gallows": "Le gibet",
      "palace": "Le palais",
      "warship": "Navire de guerre",
      "army": "L’armée",
      "market": "Le marché",
      "aurelian": "La cour royale aurélienne",
      "varkan": "La cour varkane"
    },
    "es": {
      "citadel": "La ciudadela varkana",
      "ensemble": "Rostros de la isla",
      "court": "La corte real",
      "bread": "Pan en el mercado",
      "cell": "Tras las rejas",
      "room": "La alcoba",
      "night": "Noche en el jardín",
      "ruins": "Entre las ruinas",
      "council": "El consejo",
      "coast": "La costa rocosa",
      "pass": "El Corredor",
      "bay": "La bahía",
      "crags": "Los riscos varkanos",
      "cove": "La cala oculta",
      "harbor": "El puerto",
      "villa": "La villa",
      "duel": "Espadas desenvainadas",
      "boats": "La travesía",
      "lake": "El lago",
      "daryan": "La corte real de Darya",
      "maryan": "La corte real de Marya",
      "riders": "Jinetes",
      "records": "El archivo",
      "fleet": "La flota al amanecer",
      "capture": "La captura",
      "revolt": "La revuelta",
      "escape": "La huida",
      "ship": "A bordo del navío de Marya",
      "gallows": "La horca",
      "palace": "El palacio",
      "warship": "Buque de guerra",
      "army": "El ejército",
      "market": "El mercado",
      "aurelian": "La corte real aureliana",
      "varkan": "La corte varkana"
    },
    "de": {
      "citadel": "Die varkanische Zitadelle",
      "ensemble": "Gesichter der Insel",
      "court": "Der Königshof",
      "bread": "Brot auf dem Markt",
      "cell": "Hinter Gittern",
      "room": "Das Schlafgemach",
      "night": "Nachts im Garten",
      "ruins": "In den Ruinen",
      "council": "Der Rat",
      "coast": "Die Felsenküste",
      "pass": "Der Korridor",
      "bay": "Die Meeresbucht",
      "crags": "Die varkanischen Klippen",
      "cove": "Die verborgene Bucht",
      "harbor": "Der Hafen",
      "villa": "Die Villa",
      "duel": "Gezogene Klingen",
      "boats": "Die Überfahrt",
      "lake": "Der See",
      "daryan": "Der Königshof von Darya",
      "maryan": "Der Königshof von Marya",
      "riders": "Reiter",
      "records": "Das Archiv",
      "fleet": "Die Flotte im Morgengrauen",
      "capture": "Gefangennahme",
      "revolt": "Der Aufstand",
      "escape": "Die Flucht",
      "ship": "An Bord des Schiffs aus Marya",
      "gallows": "Der Galgen",
      "palace": "Der Palast",
      "warship": "Kriegsschiff",
      "army": "Das Heer",
      "market": "Der Markt",
      "aurelian": "Der aurelische Königshof",
      "varkan": "Der varkanische Hof"
    },
    "it": {
      "citadel": "La cittadella varkana",
      "ensemble": "Volti dell’isola",
      "court": "La corte reale",
      "bread": "Il pane al mercato",
      "cell": "Dietro le sbarre",
      "room": "La camera da letto",
      "night": "Notte in giardino",
      "ruins": "Tra le rovine",
      "council": "Il consiglio",
      "coast": "La costa rocciosa",
      "pass": "Il Corridoio",
      "bay": "La baia",
      "crags": "Le rupi varkane",
      "cove": "L’insenatura nascosta",
      "harbor": "Il porto",
      "villa": "La villa",
      "duel": "Lame sguainate",
      "boats": "La traversata",
      "lake": "Il lago",
      "daryan": "La corte reale di Darya",
      "maryan": "La corte reale di Marya",
      "riders": "Cavalieri",
      "records": "L’archivio",
      "fleet": "La flotta all’alba",
      "capture": "La cattura",
      "revolt": "La rivolta",
      "escape": "La fuga",
      "ship": "A bordo della nave di Marya",
      "gallows": "Il patibolo",
      "palace": "Il palazzo",
      "warship": "Nave da guerra",
      "army": "L’esercito",
      "market": "Il mercato",
      "aurelian": "La corte reale aureliana",
      "varkan": "La corte varkana"
    },
    "pt": {
      "citadel": "A cidadela varkana",
      "ensemble": "Rostos da ilha",
      "court": "A corte real",
      "bread": "Pão no mercado",
      "cell": "Atrás das grades",
      "room": "O quarto",
      "night": "Noite no jardim",
      "ruins": "Entre ruínas",
      "council": "O conselho",
      "coast": "A costa rochosa",
      "pass": "O Corredor",
      "bay": "A baía",
      "crags": "As escarpas varkanas",
      "cove": "A enseada escondida",
      "harbor": "O porto",
      "villa": "A vila",
      "duel": "Espadas desembainhadas",
      "boats": "A travessia",
      "lake": "O lago",
      "daryan": "A corte real de Darya",
      "maryan": "A corte real de Marya",
      "riders": "Cavaleiros",
      "records": "O arquivo",
      "fleet": "A frota ao amanhecer",
      "capture": "A captura",
      "revolt": "A revolta",
      "escape": "A fuga",
      "ship": "A bordo do navio de Marya",
      "gallows": "A forca",
      "palace": "O palácio",
      "warship": "Navio de guerra",
      "army": "O exército",
      "market": "O mercado",
      "aurelian": "A corte real aureliana",
      "varkan": "A corte varkana"
    },
    "tr": {
      "citadel": "Varkan Hisarı",
      "ensemble": "Adadan yüzler",
      "court": "Kraliyet sarayı",
      "bread": "Pazarda ekmek",
      "cell": "Parmaklıklar ardında",
      "room": "Yatak odası",
      "night": "Bahçede gece",
      "ruins": "Harabeler arasında",
      "council": "Konsey",
      "coast": "Kayalık sahil",
      "pass": "Koridor",
      "bay": "Körfez",
      "crags": "Varkan kayalıkları",
      "cove": "Gizli koy",
      "harbor": "Liman",
      "villa": "Köşk",
      "duel": "Çekilmiş kılıçlar",
      "boats": "Geçiş",
      "lake": "Göl",
      "daryan": "Darya kraliyet sarayı",
      "maryan": "Marya kraliyet sarayı",
      "riders": "Atlılar",
      "records": "Arşiv",
      "fleet": "Şafakta donanma",
      "capture": "Esaret",
      "revolt": "Ayaklanma",
      "escape": "Kaçış",
      "ship": "Marya gemisinde",
      "gallows": "Darağacı",
      "palace": "Saray",
      "warship": "Savaş gemisi",
      "army": "Ordu",
      "market": "Çarşı",
      "aurelian": "Aurelia kraliyet sarayı",
      "varkan": "Varkan sarayı"
    },
    "ja": {
      "citadel": "ヴァルカンの城塞",
      "ensemble": "島の人々",
      "court": "王宮の人々",
      "bread": "市場のパン",
      "cell": "鉄格子の向こう",
      "room": "寝室",
      "night": "夜の庭",
      "ruins": "廃墟にて",
      "council": "評議会",
      "coast": "岩の海岸",
      "pass": "回廊",
      "bay": "入り江",
      "crags": "ヴァルカンの岩峰",
      "cove": "隠された入り江",
      "harbor": "港",
      "villa": "別邸",
      "duel": "抜かれた剣",
      "boats": "渡海",
      "lake": "湖",
      "daryan": "ダリヤの王宮",
      "maryan": "マリヤの王宮",
      "riders": "騎馬の一行",
      "records": "記録保管庫",
      "fleet": "夜明けの艦隊",
      "capture": "捕縛",
      "revolt": "蜂起",
      "escape": "脱出",
      "ship": "マリヤの船上",
      "gallows": "絞首台",
      "palace": "宮殿",
      "warship": "軍艦",
      "army": "軍勢",
      "market": "市場",
      "aurelian": "アウレリアの王宮",
      "varkan": "ヴァルカンの宮廷"
    },
    "zh-cn": {
      "citadel": "瓦尔坎要塞",
      "ensemble": "岛上群像",
      "court": "王室宫廷",
      "bread": "集市上的面包",
      "cell": "铁窗之后",
      "room": "寝室",
      "night": "花园之夜",
      "ruins": "废墟之间",
      "council": "议事会",
      "coast": "岩岸",
      "pass": "长廊",
      "bay": "海湾",
      "crags": "瓦尔坎峭壁",
      "cove": "隐秘海湾",
      "harbor": "港口",
      "villa": "别院",
      "duel": "拔剑相向",
      "boats": "渡海",
      "lake": "湖畔",
      "daryan": "达里亚王廷",
      "maryan": "玛里亚王廷",
      "riders": "骑队",
      "records": "档案室",
      "fleet": "黎明时的舰队",
      "capture": "被俘",
      "revolt": "起义",
      "escape": "逃脱",
      "ship": "玛里亚船上",
      "gallows": "绞刑架",
      "palace": "宫殿",
      "warship": "战舰",
      "army": "大军",
      "market": "集市",
      "aurelian": "奥雷利亚王廷",
      "varkan": "瓦尔坎宫廷"
    },
    "hi": {
      "citadel": "वार्कन का गढ़",
      "ensemble": "द्वीप के चेहरे",
      "court": "राजदरबार",
      "bread": "बाज़ार में रोटियाँ",
      "cell": "सलाखों के पीछे",
      "room": "शयनकक्ष",
      "night": "बगीचे में रात",
      "ruins": "खंडहरों के बीच",
      "council": "परिषद",
      "coast": "पथरीला तट",
      "pass": "गलियारा",
      "bay": "समुद्री खाड़ी",
      "crags": "वार्कन की चट्टानें",
      "cove": "छिपी हुई खाड़ी",
      "harbor": "बंदरगाह",
      "villa": "कोठी",
      "duel": "खिंची तलवारें",
      "boats": "समुद्र पार",
      "lake": "झील",
      "daryan": "दार्या का राजदरबार",
      "maryan": "मार्या का राजदरबार",
      "riders": "घुड़सवार",
      "records": "अभिलेखागार",
      "fleet": "भोर में बेड़ा",
      "capture": "गिरफ़्तारी",
      "revolt": "विद्रोह",
      "escape": "पलायन",
      "ship": "मार्या के जहाज़ पर",
      "gallows": "फाँसी का तख़्ता",
      "palace": "महल",
      "warship": "युद्धपोत",
      "army": "सेना",
      "market": "बाज़ार",
      "aurelian": "ऑरेलिया का राजदरबार",
      "varkan": "वार्कन का दरबार"
    }
  };

  function describeScene(src, fallback) {
    const scene = scenes[src.split("/").pop()];
    if (!scene) return localizedCaption(fallback);
    const language = getCurrentLanguage();
    const labels = sceneLabels[language] || sceneLabels.en;
    const names = window.CALDERA_SITE_TRANSLATIONS?.languages?.ar?.pages?.characters?.characterNames || {};
    const arabic = { ...names, Bahram: "بهرام", Kael: "كايل", "Kaishō": "كايشو", Sarkathar: "ساركاثار" };
    return scene.split(" · ").map(part => {
      if (part.startsWith("@")) return labels[part.slice(1)];
      if (language !== "ar") return part;
      return part.split(", ").map(name => arabic[name] || name).join("، ");
    }).join(" · ");
  }

  const renderPage = (page, side) => {
    if (!page) {
      return '<div class="book-blank-page" aria-hidden="true"></div>';
    }

    const optimizedSrc = optimizedSrcFor(page.src);
    const caption = describeScene(optimizedSrc, page.caption);
    const altText = caption;

    return `
      <figure class="book-illustration book-illustration-${side}">
        <img src="${encodeURI(optimizedSrc)}" data-fallback-src="${encodeURI(page.src)}" alt="${escapeHtml(altText)}" loading="eager" decoding="async">
        <figcaption>${escapeHtml(caption)}</figcaption>
      </figure>
    `;
  };

  const renderSelection = () => {
    const controls = getReaderTranslations()?.controls;
    els.selection.innerHTML = books.map((book, index) => `
      <button class="book-select-card notranslate skiptranslate" type="button" translate="no" data-action="select-book" data-control="book-select" data-book="${index}" data-select-book="${index}" aria-label="${escapeHtml(controls ? `${controls.open} ${titleLine(book)}` : (isArabicView() ? `فتح ${titleLine(book)}` : `Open ${titleLine(book)}`))}">
        <span class="book-select-image">
          <img src="${encodeURI(book.entryImage)}" alt="${escapeHtml(isArabicView() ? `${titleLine(book)} صورة دخول` : `${titleLine(book)} entry image`)}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async">
        </span>
        <span class="book-select-kicker">${escapeHtml(localizedBookKicker(book))}</span>
        <strong>${protectedTitleMarkup(book.title, localizedBookTitle(book))}</strong>
      </button>
    `).join("");
    protectFunctionalControls(els.selection);
    localizeStaticControls();
  };

  const renderCurrent = () => {
    const book = books[bookIndex];
    const total = book.pages.length;

    pageIndex = normalizePageIndex(pageIndex, total);

    els.displayTitle.innerHTML = `${escapeHtml(localizedBookKicker(book))} &mdash; ${protectedTitleMarkup(book.title, localizedBookTitle(book))}`;

    const left = book.pages[pageIndex];
    const right = isMobileView() ? null : (book.pages[pageIndex + 1] || null);

    els.left.innerHTML = renderPage(left, "left");
    els.right.hidden = isMobileView();
    els.right.innerHTML = right ? renderPage(right, "right") : '<div class="book-blank-page" aria-hidden="true"></div>';

    const leftNumber = pageIndex + 1;
    const rightNumber = right ? pageIndex + 2 : null;

    els.progress.textContent = localizedProgress(leftNumber, rightNumber, total);
    if (els.status) {
      const controls = getReaderTranslations()?.controls;
      els.status.textContent = rightNumber
        ? (controls
          ? `${titleLine(book)}, ${controls.images} ${leftNumber}–${rightNumber} ${controls.of} ${total}`
          : isArabicView()
          ? `${titleLine(book)}، الصور ${leftNumber} إلى ${rightNumber} من ${total}`
          : `${titleLine(book)}, images ${leftNumber} to ${rightNumber} of ${total}`)
        : (controls
          ? `${titleLine(book)}, ${controls.image} ${leftNumber} ${controls.of} ${total}`
          : isArabicView()
          ? `${titleLine(book)}، الصورة ${leftNumber} من ${total}`
          : `${titleLine(book)}, image ${leftNumber} of ${total}`);
    }

    const atStart = pageIndex === 0;
    const atEnd = pageIndex >= lastSpreadIndex(total);

    els.first.forEach((button) => { button.disabled = atStart; });
    els.prev.forEach((button) => { button.disabled = atStart; });
    els.next.forEach((button) => { button.disabled = atEnd; });
    els.last.forEach((button) => { button.disabled = atEnd; });
    protectFunctionalControls(els.viewer);
    localizeStaticControls();
    watchCurrentImagesForFit();
    queueOpenBookFit();
    prefetchAdjacentPages();
  };

  const prefetchImage = (page) => {
    if (!page) {
      return;
    }

    const src = optimizedSrcFor(page.src);

    if (prefetchedImages.has(src)) {
      return;
    }

    prefetchedImages.add(src);
    const image = new Image();
    image.decoding = "async";
    image.loading = "lazy";
    image.src = src;
  };

  function prefetchAdjacentPages() {
    const book = books[bookIndex];

    if (!book || els.viewer.hidden) {
      return;
    }

    const spreadSize = currentSpreadSize();
    const candidates = [
      pageIndex - spreadSize,
      pageIndex + spreadSize,
      pageIndex + spreadSize + 1,
    ];

    runWhenIdle(() => {
      candidates.forEach((candidateIndex) => {
        if (candidateIndex >= 0 && candidateIndex < book.pages.length) {
          prefetchImage(book.pages[candidateIndex]);
        }
      });
    });
  }

  const showSelection = () => {
    window.cancelAnimationFrame(openFrame);
    window.cancelAnimationFrame(resizeFrame);
    window.clearTimeout(resizeTimer);
    window.clearTimeout(turnTimer);
    isTurning = false;
    els.viewer.hidden = true;
    els.selection.hidden = false;
    els.viewer.style.removeProperty("--book-fit-scale");
    els.viewer.style.removeProperty("--book-fit-height");
    if (els.turning) {
      els.turning.className = "turning-page";
    }

    window.requestAnimationFrame(() => {
      focusElement(els.selection.querySelector("[data-select-book]"));
    });
  };

  const openBook = (index) => {
    const nextBookIndex = Number(index);

    if (!Number.isInteger(nextBookIndex) || !books[nextBookIndex]) {
      return;
    }

    window.cancelAnimationFrame(openFrame);
    window.clearTimeout(turnTimer);
    isTurning = false;
    bookIndex = nextBookIndex;
    pageIndex = 0;
    lastSpreadSize = currentSpreadSize();
    els.selection.hidden = true;
    els.viewer.hidden = false;

    openFrame = window.requestAnimationFrame(() => {
      renderCurrent();
      window.requestAnimationFrame(() => {
        scrollViewerIntoPlace();
        queueOpenBookFit();
        focusElement(els.returns[0] || els.next[0] || els.viewer);
      });
    });
  };

  const flip = (direction, afterTurn) => {
    if (isTurning || els.viewer.hidden) return;

    isTurning = true;
    window.clearTimeout(turnTimer);
    if (els.turning) {
      els.turning.className = `turning-page turn-${direction}`;
    }

    turnTimer = window.setTimeout(() => {
      if (!els.viewer.hidden) {
        afterTurn();
        renderCurrent();
      }

      if (els.turning) {
        els.turning.className = "turning-page";
      }

      isTurning = false;
      turnTimer = 0;
    }, isMobileView() ? 260 : 820);
  };

  const firstView = () => {
    if (pageIndex <= 0) return;
    flip("backward", () => { pageIndex = 0; });
  };

  const previousView = () => {
    if (pageIndex <= 0) return;
    flip("backward", () => {
      pageIndex = Math.max(0, pageIndex - currentSpreadSize());
    });
  };

  const nextView = () => {
    const total = books[bookIndex].pages.length;
    const last = lastSpreadIndex(total);
    if (pageIndex >= last) return;
    flip("forward", () => {
      pageIndex = Math.min(last, pageIndex + currentSpreadSize());
    });
  };

  const lastView = () => {
    const last = lastSpreadIndex(books[bookIndex].pages.length);
    if (pageIndex >= last) return;
    flip("forward", () => { pageIndex = last; });
  };

  bookReader.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const control = target?.closest(functionalControlSelector);

    if (!control || !bookReader.contains(control)) {
      return;
    }

    const action =
      control.dataset.action ||
      (control.matches("[data-select-book]") ? "select-book" : "") ||
      (control.matches("[data-return-selection]") ? "return" : "") ||
      (control.matches("[data-book-first]") ? "first" : "") ||
      (control.matches("[data-book-prev-button]") ? "previous" : "") ||
      (control.matches("[data-book-next-button]") ? "next" : "") ||
      (control.matches("[data-book-last]") ? "last" : "");

    if (!action) {
      return;
    }

    event.preventDefault();

    if (control instanceof HTMLButtonElement && control.disabled) {
      return;
    }

    if (action === "select-book") {
      const index = control.dataset.book || control.dataset.selectBook;
      openBook(Number(index));
      return;
    }

    if (action === "return") {
      showSelection();
      return;
    }

    if (action === "first") {
      firstView();
      return;
    }

    if (action === "previous") {
      previousView();
      return;
    }

    if (action === "next") {
      nextView();
      return;
    }

    if (action === "last") {
      lastView();
    }
  });

  bookReader.addEventListener("keydown", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const control = target?.closest(functionalControlSelector);

    if (!control || !bookReader.contains(control) || (event.key !== "Enter" && event.key !== " ")) {
      return;
    }

    if (control.matches("button")) {
      return;
    }

    event.preventDefault();
    control.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });

  bookReader.addEventListener("error", (event) => {
    const image = event.target;

    if (!(image instanceof HTMLImageElement)) {
      return;
    }

    const fallbackSrc = image.dataset.fallbackSrc;

    if (!fallbackSrc || image.dataset.fallbackActive === "true") {
      image.closest(".book-illustration")?.classList.add("book-illustration-missing");
      return;
    }

    image.dataset.fallbackActive = "true";
    image.src = fallbackSrc;
  }, true);

  protectFunctionalControls();

  document.addEventListener("keydown", (event) => {
    if (els.viewer.hidden) return;

    if (event.key === "ArrowRight") nextView();
    if (event.key === "ArrowLeft") previousView();
    if (event.key === "Home") firstView();
    if (event.key === "End") lastView();
    if (event.key === "Escape") showSelection();
  });

  window.addEventListener("resize", () => {
    if (!els.viewer.hidden) {
      window.cancelAnimationFrame(resizeFrame);
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeFrame = window.requestAnimationFrame(() => {
          const nextSpreadSize = currentSpreadSize();

          if (nextSpreadSize !== lastSpreadSize) {
            lastSpreadSize = nextSpreadSize;
            renderCurrent();
          }

          queueOpenBookFit();
        });
      }, 140);
    }
  });

  window.calderaBookIllustrations = {
    books,
    openBook,
    showSelection,
    getState() {
      return {
        bookIndex,
        pageIndex,
        spreadSize: currentSpreadSize(),
        viewerHidden: els.viewer.hidden,
        selectionHidden: els.selection.hidden,
        totalPages: books[bookIndex]?.pages.length || 0
      };
    }
  };

  renderSelection();
  showSelection();
})();
