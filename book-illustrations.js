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

  const renderPage = (page, side) => {
    if (!page) {
      return '<div class="book-blank-page" aria-hidden="true"></div>';
    }

    const caption = localizedCaption(page.caption);
    const optimizedSrc = optimizedSrcFor(page.src);
    const altText = isArabicView()
      ? `${caption} من ${localizedSeriesTitle()}.`
      : `${caption} illustration from ${localizedSeriesTitle()}.`;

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
