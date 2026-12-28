const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const year = document.querySelector("[data-year]");
const footerTopLinks = document.querySelectorAll(".site-footer-top");

function syncActiveNavLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const linkPath = link.getAttribute("href");

    if (linkPath === currentPath) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function syncHeaderMetrics() {
  if (!header) {
    return;
  }

  const measuredHeight = Math.max(header.offsetHeight, Math.ceil(header.getBoundingClientRect().height));
  document.documentElement.style.setProperty("--runtime-header-height", `${measuredHeight}px`);
}

function syncHeader() {
  if (!header) {
    return;
  }

  header.classList.toggle("scrolled", window.scrollY > 20);
}

syncActiveNavLink();

function setMobileNavOpenState(isOpen) {
  if (!nav || !navToggle) {
    return;
  }

  nav.classList.toggle("open", Boolean(isOpen));
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  document.body.classList.toggle("mobile-nav-open", Boolean(isOpen));
  window.requestAnimationFrame(syncHeaderMetrics);
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const shouldOpen = !nav.classList.contains("open");
    setMobileNavOpenState(shouldOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      setMobileNavOpenState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && nav.classList.contains("open")) {
      setMobileNavOpenState(false);
    }
  }, { passive: true });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

if (footerTopLinks.length) {
  footerTopLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  });
}

syncHeaderMetrics();
syncHeader();
window.addEventListener("load", syncHeaderMetrics);
window.addEventListener("resize", syncHeaderMetrics, { passive: true });
window.addEventListener("scroll", syncHeader, { passive: true });

/* === Image lightbox === */

const lightboxImages = document.querySelectorAll("[data-lightbox-image]");

if (lightboxImages.length) {
  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Image preview");
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.tabIndex = -1;
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close image">&times;</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous image">&#10094;</button>
    <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="">
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Next image">&#10095;</button>
  `;

  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".lightbox-close");
  const previousButton = lightbox.querySelector(".lightbox-prev");
  const nextButton = lightbox.querySelector(".lightbox-next");

  let activeImageIndex = 0;
  let lastFocusedElement = null;

  const focusableLightboxSelector = [
    "button:not([disabled])",
    "a[href]",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])"
  ].join(",");

  function focusElement(element) {
    if (!element || typeof element.focus !== "function") {
      return;
    }

    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  }

  function getLightboxFocusableElements() {
    return [...lightbox.querySelectorAll(focusableLightboxSelector)]
      .filter((element) => element.offsetParent !== null);
  }

  function showLightboxImage(index) {
    activeImageIndex = (index + lightboxImages.length) % lightboxImages.length;
    const image = lightboxImages[activeImageIndex];

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || "";
  }

  function openLightbox(index, trigger) {
    lastFocusedElement = trigger || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    showLightboxImage(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    focusElement(closeButton);
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";

    if (lastFocusedElement && document.contains(lastFocusedElement)) {
      focusElement(lastFocusedElement);
    }

    lastFocusedElement = null;
  }

  lightboxImages.forEach((image, index) => {
    const imageAlt = image.getAttribute("alt") || "image";
    const hadKeyboardAccess = image.hasAttribute("tabindex");

    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `Open image preview: ${imageAlt}`);

    if (!hadKeyboardAccess) {
      image.setAttribute("tabindex", "0");
      image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(index, image);
        }
      });
    }

    image.addEventListener("click", () => {
      openLightbox(index, image);
    });
  });

  previousButton.addEventListener("click", () => {
    showLightboxImage(activeImageIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showLightboxImage(activeImageIndex + 1);
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "Tab") {
      const focusableElements = getLightboxFocusableElements();

      if (!focusableElements.length) {
        event.preventDefault();
        focusElement(lightbox);
        return;
      }

      const firstFocusable = focusableElements[0];
      const lastFocusable = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstFocusable) {
        event.preventDefault();
        focusElement(lastFocusable);
      } else if (!event.shiftKey && document.activeElement === lastFocusable) {
        event.preventDefault();
        focusElement(firstFocusable);
      }
    }

    if (event.key === "ArrowLeft") {
      showLightboxImage(activeImageIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showLightboxImage(activeImageIndex + 1);
    }
  });
}

/* === Contact form === */

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  const contactStatus = contactForm.querySelector("[data-contact-status]");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const placeholderEndpointToken = "REPLACE_WITH_MY_FORMSPREE_ID";
  const contactLanguageUrl = (() => {
    try {
      return new URL(window.location.href);
    } catch {
      return null;
    }
  })();
  const contactStoredLanguage = (() => {
    try {
      return localStorage.getItem("caldera:selected-language") || "";
    } catch {
      return "";
    }
  })();
  const contactLanguage = (
    contactLanguageUrl?.searchParams.get("lang") ||
    contactStoredLanguage ||
    document.documentElement.lang ||
    "en"
  ).toLowerCase().split("-")[0];
  const contactCopy = contactLanguage === "ar"
    ? {
        sending: "جارٍ إرسال الاستفسار...",
        fallback: "تم فتح تطبيق البريد الإلكتروني متضمناً تفاصيل الاستفسار. إذا لم يفتح تلقائياً، يُرجى مراسلة melahwal@hotmail.com مباشرة.",
        success: "شكراً لك. تم إرسال الاستفسار بنجاح.",
        error: "تعذّر إرسال الرسالة. يُرجى مراسلة melahwal@hotmail.com مباشرة."
      }
    : {
        sending: "Sending your inquiry...",
        fallback: "Your email app has been opened with the inquiry details. If it does not open, please email melahwal@hotmail.com directly.",
        success: "Thank you. Your inquiry has been sent successfully.",
        error: "Sorry, your message could not be sent. Please email melahwal@hotmail.com directly."
      };

  function buildFallbackEmailUrl(formData) {
    const subject = formData.get("_subject") || "The Caldera Throne - Rights / Contact Inquiry";
    const lines = [
      `Name: ${formData.get("name") || ""}`,
      `Email: ${formData.get("email") || ""}`,
      `Organization: ${formData.get("organization") || ""}`,
      `Inquiry Type: ${formData.get("inquiryType") || ""}`,
      "",
      formData.get("message") || ""
    ];

    return `mailto:melahwal@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactStatus || !submitButton) {
      return;
    }

    contactStatus.textContent = contactCopy.sending;
    contactStatus.className = "form-status full";
    submitButton.disabled = true;

    const formData = new FormData(contactForm);

    if (contactForm.action.includes(placeholderEndpointToken) || contactForm.action.startsWith("mailto:")) {
      window.location.href = buildFallbackEmailUrl(formData);
      contactStatus.textContent = contactCopy.fallback;
      contactStatus.classList.add("success");
      submitButton.disabled = false;
      return;
    }

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Form submission failed.");
      }

      contactForm.reset();
      contactStatus.textContent = contactCopy.success;
      contactStatus.classList.add("success");
    } catch (error) {
      contactStatus.textContent = contactCopy.error;
      contactStatus.classList.add("error");
    } finally {
      submitButton.disabled = false;
    }
  });
}

/* === Visitor counters === */
/*
  Counter rules:
  - Unique Visitors starts at 1,200 and counts once per browser/device, but only from the live homepage.
  - Total Visits starts from the last visible live total and increases once per browser session, but only from the live homepage.
  - Every page renders the same shared counter snapshot, then refreshes from the same remote source when available.
  - No raw visitor identifiers are stored by this script.
*/

const visitorCounter = (() => {
  const uniqueVisitors = document.querySelector("[data-unique-visitors]");
  const totalVisits = document.querySelector("[data-total-visits]");

  if (!uniqueVisitors || !totalVisits) {
    return null;
  }

  const uniqueBase = 1200;
  const totalBase = 2634;
  const fallbackUniqueCounterValue = 38;
  const fallbackTotalCounterValue = 47;
  const productionCounterApiBaseUrl = "https://api.counterapi.dev/v1/thecalderathrone.com";
  const uniqueCounterKey = "unique-homepage-visitors";
  const totalCounterKey = "homepage-session-visits";

  const uniqueFlagStorageKey = "calderaThroneRemoteUniqueVisitorCounted_v20260517";
  const uniqueValueStorageKey = "calderaThroneRemoteUniqueVisitorsValue_v20260517";
  const totalValueStorageKey = "calderaThroneRemoteTotalVisitsValue_v20260517";
  const sessionVisitKey = "calderaThroneRemoteHomeVisitCountedThisSession_v20260517";

  const isLocalPreview = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);
  const isTranslateProxy = window.location.hostname.includes("translate.goog");
  const searchParams = new URLSearchParams(window.location.search);
  const hasTranslateQuery = [...searchParams.keys()].some((key) => key.startsWith("_x_tr_"));
  const isLivePrimaryOrigin = window.location.origin === "https://thecalderathrone.com";
  const localCounterApiBaseUrl = isLocalPreview ? searchParams.get("counterApiBaseUrl") : "";
  const shouldUseCounterProxy = !localCounterApiBaseUrl && (isLivePrimaryOrigin || isTranslateProxy || hasTranslateQuery);
  const counterProxyEndpoint = isLivePrimaryOrigin
    ? "/counter"
    : "https://thecalderathrone.com/counter";
  const counterApiBaseUrl = localCounterApiBaseUrl || (shouldUseCounterProxy ? counterProxyEndpoint : productionCounterApiBaseUrl);

  function isHomePage() {
    const path = window.location.pathname.replace(/\/+$/, "");
    const file = path.split("/").pop();

    return (
      path === "" ||
      path === "/" ||
      file === "" ||
      file === "index.html"
    );
  }

  function isEligibleLiveHomepageCounterHit() {
    return isLivePrimaryOrigin && isHomePage() && !isTranslateProxy && !hasTranslateQuery;
  }

  function canReadRemoteCounter() {
    return Boolean(localCounterApiBaseUrl || shouldUseCounterProxy);
  }

  function formatCount(value) {
    return Number(value).toLocaleString("en-US");
  }

  function formatDisplayCount(value, baseValue) {
    const formatted = formatCount(value);
    return value <= baseValue ? `${formatted}+` : formatted;
  }

  function normalizeCounterValue(value, fallbackValue) {
    const numericValue = Number(value);
    return Number.isFinite(numericValue) && numericValue >= 0 ? numericValue : fallbackValue;
  }

  function renderCounts(uniqueCounterValue = fallbackUniqueCounterValue, totalCounterValue = fallbackTotalCounterValue) {
    const uniqueCount = uniqueBase + normalizeCounterValue(uniqueCounterValue, fallbackUniqueCounterValue);
    const totalCount = totalBase + normalizeCounterValue(totalCounterValue, fallbackTotalCounterValue);

    uniqueVisitors.textContent = formatDisplayCount(uniqueCount, uniqueBase);
    totalVisits.textContent = formatDisplayCount(totalCount, totalBase);
  }

  function readStoredCounter(storageKey) {
    try {
      const rawValue = localStorage.getItem(storageKey);
      const value = Number(rawValue);
      return Number.isFinite(value) && value >= 0 ? value : 0;
    } catch (error) {
      return 0;
    }
  }

  function writeStoredCounter(storageKey, value) {
    try {
      localStorage.setItem(storageKey, String(value));
    } catch (error) {
      /* localStorage unavailable; keep the in-memory display only. */
    }
  }

  function hasStoredUniqueHit() {
    try {
      return localStorage.getItem(uniqueFlagStorageKey) === "true";
    } catch (error) {
      return false;
    }
  }

  function hasCountedSessionVisit() {
    try {
      return sessionStorage.getItem(sessionVisitKey) === "true";
    } catch (error) {
      return false;
    }
  }

  function markSessionVisitCounted() {
    try {
      sessionStorage.setItem(sessionVisitKey, "true");
    } catch (error) {
      /* sessionStorage unavailable; counter display still updates for the current view. */
    }
  }

  function markUniqueVisitorCounted() {
    try {
      localStorage.setItem(uniqueFlagStorageKey, "true");
    } catch (error) {
      /* localStorage unavailable; counter display still updates for the current view. */
    }
  }

  function hasLocalStorage() {
    try {
      const testKey = "calderaThroneStorageTest";
      localStorage.setItem(testKey, "1");
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  function hasSessionStorage() {
    try {
      const testKey = "calderaThroneSessionStorageTest";
      sessionStorage.setItem(testKey, "1");
      sessionStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  async function fetchCounter(counterName, shouldIncrement = false) {
    const requestUrl = buildCounterUrl(counterName, shouldIncrement);
    let response = await fetch(requestUrl, {
      cache: "no-store"
    });

    if (shouldIncrement && (response.status === 400 || response.status === 404)) {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 200);
      });

      response = await fetch(requestUrl, {
        cache: "no-store"
      });
    }

    if (response.status === 400 || response.status === 404) {
      return 0;
    }

    if (!response.ok) {
      throw new Error(`Counter request failed with ${response.status}`);
    }

    const payload = await response.json();
    const value = Number(payload && payload.count);

    return Number.isFinite(value) && value >= 0 ? value : 0;
  }

  function buildCounterUrl(counterName, shouldIncrement = false) {
    if (shouldUseCounterProxy) {
      const proxyUrl = new URL(counterApiBaseUrl, window.location.origin);
      proxyUrl.searchParams.set("name", counterName);

      if (shouldIncrement) {
        proxyUrl.searchParams.set("action", "up");
      }

      return proxyUrl.toString();
    }

    const encodedName = encodeURIComponent(counterName);
    const action = shouldIncrement ? "/up" : "/";

    return `${counterApiBaseUrl}/${encodedName}${action}`;
  }

  function rememberRemoteCounts(uniqueCounterValue, totalCounterValue) {
    writeStoredCounter(uniqueValueStorageKey, uniqueCounterValue);
    writeStoredCounter(totalValueStorageKey, totalCounterValue);
  }

  function syncLocalCounts() {
    if (!isEligibleLiveHomepageCounterHit()) {
      return;
    }

    if (hasLocalStorage() && !hasStoredUniqueHit()) {
      markUniqueVisitorCounted();
    }

    if (hasSessionStorage() && !hasCountedSessionVisit()) {
      markSessionVisitCounted();
    }
  }

  async function syncRemoteCounts() {
    if (!canReadRemoteCounter()) {
      return;
    }

    const shouldIncrementCounters = isEligibleLiveHomepageCounterHit() || Boolean(localCounterApiBaseUrl && isHomePage());
    const shouldIncrementUnique = shouldIncrementCounters && hasLocalStorage() && !hasStoredUniqueHit();
    const shouldIncrementTotal = shouldIncrementCounters && hasSessionStorage() && !hasCountedSessionVisit();

    if (shouldIncrementUnique) {
      markUniqueVisitorCounted();
    }

    if (shouldIncrementTotal) {
      markSessionVisitCounted();
    }

    try {
      const [remoteUnique, remoteTotal] = await Promise.all([
        fetchCounter(uniqueCounterKey, shouldIncrementUnique),
        fetchCounter(totalCounterKey, shouldIncrementTotal)
      ]);

      rememberRemoteCounts(remoteUnique, remoteTotal);
      renderCounts(remoteUnique, remoteTotal);
    } catch (error) {
      renderCounts();
    }
  }

  function init() {
    renderCounts();

    if (canReadRemoteCounter()) {
      syncRemoteCounts();
      return;
    }

    syncLocalCounts();
  }

  init();

  return {
    init
  };
})();

/* === Translation UX, RTL, and protected-name repairs === */

(() => {
  const publicSiteOrigin = "https://thecalderathrone.com";
  const selectedLanguageStorageKey = "caldera:selected-language";
  const languageRouteParameters = ["lang", "hl", "tl", "_x_tr_tl", "_x_tr_hl", "_x_tr_sl", "_x_tr_url", "u"];
  const rtlLanguageCodes = new Set(["ar", "fa", "ur", "he", "ps"]);
  const languageChoices = [
    { code: "en", label: "English" },
    { code: "ar", label: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629" },
    { code: "fr", label: "French" },
    { code: "es", label: "Spanish" },
    { code: "de", label: "German" },
    { code: "it", label: "Italian" },
    { code: "pt", label: "Portuguese" },
    { code: "tr", label: "Turkish" },
    { code: "ja", label: "Japanese" },
    { code: "zh-CN", label: "Chinese" },
    { code: "hi", label: "Hindi" },
  ];
  const pagePathMappings = {
    index: { local: "/index.html", public: "/" },
    novels: { local: "/novels.html", public: "/novels" },
    characters: { local: "/characters.html", public: "/characters" },
    illustrations: { local: "/illustrations.html", public: "/illustrations" },
    adaptation: { local: "/adaptation.html", public: "/adaptation" },
    author: { local: "/author.html", public: "/author" },
    rights: { local: "/rights.html", public: "/rights" },
    world: { local: "/world.html", public: "/world" },
  };
  const arabicAuthorName = "\u0645\u0635\u0637\u0641\u0649 \u0645\u062d\u0645\u062f \u0627\u0644\u0623\u062d\u0648\u0644";
  const latinAuthorName = "Mustafa EL Ahwal";
  const arabicSeriesTitle = "مملكة فوهة البركان";
  const arabicBookTitleDisplayNames = {
    "THE CALDERA THRONE": arabicSeriesTitle,
    "The Caldera Throne": arabicSeriesTitle,
    "THE STILL AND THE BURNING": "السكون والاحتراق",
    "The Still and the Burning": "السكون والاحتراق",
    "THE EMPIRE OF LEDGERS": "إمبراطورية الدفاتر",
    "The Empire of Ledgers": "إمبراطورية الدفاتر",
    "WHAT THE MOUNTAIN KEPT": "ما احتفظ به الجبل",
    "What the Mountain Kept": "ما احتفظ به الجبل",
    "THE IMPERIAL CAPITAL": "العاصمة الإمبراطورية",
    "The Imperial Capital": "العاصمة الإمبراطورية"
  };
  const englishSeriesTitleVariants = new Set(["the caldera throne"]);
  const arabicTitleReplacements = [
    ["المملكة فوهة البركان", arabicSeriesTitle],
    ["عرش الكالديرا", arabicSeriesTitle],
    ["عرش كالديرا", arabicSeriesTitle],
    ["عرش الفوهة", arabicSeriesTitle],
    ["عرش البركان", arabicSeriesTitle],
    ["العرش كالديرا", arabicSeriesTitle],
    ["THE STILL AND THE BURNING", arabicBookTitleDisplayNames["THE STILL AND THE BURNING"]],
    ["The Still and the Burning", arabicBookTitleDisplayNames["The Still and the Burning"]],
    ["THE EMPIRE OF LEDGERS", arabicBookTitleDisplayNames["THE EMPIRE OF LEDGERS"]],
    ["The Empire of Ledgers", arabicBookTitleDisplayNames["The Empire of Ledgers"]],
    ["WHAT THE MOUNTAIN KEPT", arabicBookTitleDisplayNames["WHAT THE MOUNTAIN KEPT"]],
    ["What the Mountain Kept", arabicBookTitleDisplayNames["What the Mountain Kept"]],
    ["THE IMPERIAL CAPITAL", arabicBookTitleDisplayNames["THE IMPERIAL CAPITAL"]],
    ["The Imperial Capital", arabicBookTitleDisplayNames["The Imperial Capital"]],
    ["THE CALDERA THRONE", arabicSeriesTitle],
    ["The Caldera Throne", arabicSeriesTitle],
    ["حقوق البث التلفزيوني والعرض على الشاشة", "حقوق الاقتباس التلفزيوني والسينمائي"],
    ["حقوق التلفزيون والشاشة", "حقوق الاقتباس التلفزيوني والسينمائي"],
    ["حقوق التلفزيون والعرض على الشاشة", "حقوق الاقتباس التلفزيوني والسينمائي"],
    ["معرضٌ للحكام والناجين والخبراء الاستراتيجيين والأدوات الهادئة للتغيير.", "معرضٌ للحكام والناجين والمخططين الاستراتيجيين وصنّاع التغيير في الظل."],
    ["معرض للحكام والناجين والخبراء الاستراتيجيين والأدوات الهادئة للتغيير.", "معرضٌ للحكام والناجين والمخططين الاستراتيجيين وصنّاع التغيير في الظل."]
  ];
  const authorNamePattern = /Mustafa(?:\s+M\.?|\s+M)?\s+(?:El|EL|el|Al)\s+Ahwal|Mustafa\s+M\.\s+Ahwal|Mustafa\s+Ahwal/g;
  const incorrectArabicAuthorVariants = [
    "\u0645\u0635\u0637\u0641\u0649 \u0645. \u0627\u0644\u0623\u0647\u0648\u0627\u0644",
    "\u0645\u0635\u0637\u0641\u0649 \u0645\u062d\u0645\u062f \u0627\u0644\u0623\u0647\u0648\u0627\u0644",
    "\u0645\u0635\u0637\u0641\u0649 \u0645. \u0627\u0644\u0623\u062d\u0648\u0644",
    "\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0623\u062d\u0648\u0644",
    "\u0645\u0635\u0637\u0641\u0649 \u0625\u0645. \u0627\u0644\u0623\u0647\u0648\u0627\u0644",
    "\u0645\u0635\u0637\u0641\u0649 \u0645. \u0622\u0644 \u0623\u0647\u0648\u0644",
    "\u0645\u0635\u0637\u0641\u0649 \u0645. \u0627\u0644\u0623\u062d\u0648\u0627\u0644",
    "\u0645\u0635\u0637\u0641\u0649 \u0645\u062d\u0645\u062f \u0627\u0644\u0623\u062d\u0648\u0627\u0644",
    "\u0627\u0644\u0623\u0647\u0648\u0627\u0644",
  ];
  const protectedTerms = [
    "THE CALDERA THRONE",
    "THE STILL AND THE BURNING",
    "THE EMPIRE OF LEDGERS",
    "WHAT THE MOUNTAIN KEPT",
    "The Still and the Burning",
    "The Empire of Ledgers",
    "What the Mountain Kept",
    "The Caldera Throne",
    "Mor Vallas",
    "Greyhook",
    "Tyrellos",
    "Varren",
    "Sea Bay",
    "Varkans",
    "Varkan",
    "Varka",
    "Aurelians",
    "Aurelian",
    "Maryana",
    "Maryans",
    "Maryan",
    "Marya",
    "Daryanas",
    "Daryans",
    "Daryan",
    "Darya",
    "Kaish\u014d",
    "Kaisho",
    "Mehrakan",
    "Sarkathar",
    "Sarkath",
    "Varyn Ironfist",
    "Turqut Turan",
    "Turgut",
    "Turan",
    "Ashbourne",
    "Aurelius",
    "Cassandra",
    "Elyanna",
    "Marcus",
    "Helena",
    "Draven",
    "Varric",
    "Rorik",
    "Kaito",
    "Akira",
    "Azadeh",
    "Arvand",
    "Babak",
    "Livia",
    "Kellus",
    "Varyn",
    "Greger",
    "Tomas",
    "Rustom",
    "Rellin",
    "Adrian",
    "Narseh",
    "Saburo",
    "Sorush",
    "Drosan",
    "Namik",
    "Arash",
    "Elara",
    "Mira",
    "Oru",
    "Rhia",
    "Shen",
    "Kael",
    "Jian",
    "Giv",
    "Mai",
  ];
  const arabicNavLabels = {
    novels: "\u0627\u0644\u0631\u0648\u0627\u064a\u0627\u062a",
    characters: "\u0627\u0644\u0634\u062e\u0635\u064a\u0627\u062a",
    illustrations: "\u0627\u0644\u0631\u0633\u0648\u0645",
    adaptation: "\u0627\u0644\u0627\u0642\u062a\u0628\u0627\u0633",
    author: "\u0627\u0644\u0645\u0624\u0644\u0641",
    rights: "\u0627\u0644\u062d\u0642\u0648\u0642 \u0648\u0627\u0644\u062a\u0648\u0627\u0635\u0644",
  };
  const arabicCharacterDisplayNames = {
    Marcus: "ماركوس",
    Elyanna: "إليانا",
    Mai: "ماي",
    Adrian: "أدريان",
    Greger: "غريغر",
    Tomas: "توماس",
    "King Aurelius": "الملك أوريليوس",
    Aurelius: "أوريليوس",
    Helena: "هيلينا",
    Livia: "ليفيا",
    Varyn: "فارين",
    "Varyn Ironfist": "فارين",
    Ashbourne: "آشبرن",
    Rhia: "ريا",
    Rorik: "روريك",
    Marya: "ماريا",
    Maryan: "ماريان",
    Darya: "داريا",
    Kaito: "كايتو",
    Akira: "أكيرا",
    Mehrakan: "مهركان",
    Azadeh: "أزاده",
    Arvand: "أرفاند",
    Babak: "بابك",
    Jian: "جيان",
    Shen: "شين",
    "King Shen": "الملك شين",
    "King Bahram": "الملك بهرام",
    Greyhook: "غريهوك",
    "Mor Vallas": "مور فالاس",
    Tyrellos: "تيريلوس",
    Varkan: "فاركان",
    Varkans: "الفاركان",
    Arash: "أراش",
    Giv: "غيف",
    Varric: "فاريك",
    Cassandra: "كاساندرا",
    Rustom: "رستم",
    Draven: "درافن",
    "Prince Kael": "الأمير كايل",
    Kellus: "كيلوس",
    "The Twins – Turgut & Turan": "التوأمان تورغوت وتوران",
    Turgut: "تورغوت",
    Turan: "توران",
    Ilva: "إيلفا",
    Elara: "إلارا",
    Mira: "ميرا",
    Narseh: "نارسه",
    Saburo: "سابورو",
    Rellin: "ريلين",
    Sorush: "سوروش",
    Drosan: "دروسان",
    Namik: "نامك",
    Oru: "أورو"
  };
  const arabicProtectedDisplayNames = {
    ...arabicBookTitleDisplayNames,
    ...arabicCharacterDisplayNames
  };
  const arabicVisibleTermReplacements = [
    ...arabicTitleReplacements,
    ...Object.entries(arabicCharacterDisplayNames)
  ].sort((a, b) => b[0].length - a[0].length);
  const arabicCharacterDescriptions = {
    Adrian: "حدّاد من دمٍ ملكي واستراتيجي ينجذب إلى سلطةٍ لم يسعَ إليها.",
    Mai: "أميرة ماريّا وقائدة منضبطة تحمل حزن مملكةٍ كاملة نحو العودة.",
    Elyanna: "جسرٌ حي بين البرّ الرئيسي والجزيرة بعد ثلاثين عاماً من الصمت.",
    Marcus: "حاكم ذكي ومدمّر يخلط بين الطاعة والشرعية.",
    Helena: "الملكة الأم، ذاكرة القصر، وحارسة خطرة لحقائق مدفونة.",
    "King Aurelius": "ملك شرعي آفل، تفتح سرقته الصامتة شقاً في مستقبل الجزيرة.",
    Tomas: "جزّار وأب وثقل أخلاقي للمقاومة العادية.",
    Greger: "خبّاز قزم، صديق وفيّ، شاهد حاد، ومرآة صادقة للحكاية.",
    Livia: "قارئة للأنماط تحوّل السجلات والمسارات والشذوذ إلى استخبارات.",
    Rorik: "يتمزّق روريك، قائد الحرس، بين قَسَمه وضميره، فينقذ إيلفا ويفرّ معها من عنف الفاركان بحثًا عن ملاذ في غريهوك.",
    Rhia: "قائدة غريهوك؛ عملية، منضبطة، وصافية البصيرة تحت الضغط.",
    Cassandra: "أخت هيلينا، ضحّية الثقة وسلاح ماركوس بعد الموت.",
    Azadeh: "أميرة داريانية عالقة داخل نظام تفهمه أكثر ممن يستخدمونه.",
    "King Shen": "ملك مارياني يتحول حزنه إلى سياسة، وذاكرته إلى أسطول يُعاد بناؤه.",
    "King Bahram": "ملك دارياني يقرأ الهوامش والسجلات والديون القديمة أفضل من الخطب.",
    Jian: "ناجٍ من الأسطول الغارق وملاحٌ للمياه والحقيقة والصمت.",
    Rustom: "أمير دارياني شاب وجسر عملي بين البرّ الرئيسي والجزيرة.",
    Ashbourne: "مشغّل سياسي أنيق يحوّل الوصول والسجلات والخدمة إلى نفوذ.",
    Draven: "زعيم فاركاني يحكم بالخوف والدَّين والغضب المضبوط.",
    Varric: "مهندس فاركاني وعقل استخباراتي يحرس أسرار الجبل المدفونة.",
    Kaito: "جنرال مارياني تحوّل عقيدته الهجوم إلى واجب.",
    Akira: "سلاح اجتماعي نبيل المولد يجرح ماي بالتوقيت والنبرة والإجراء.",
    Arvand: "صانع انقلاب إداري يسيطر على الواقع بالسجلات والأختام والتأخير.",
    Babak: "أداة أرفاند في الممرات؛ خطره يتجلى في الغرف الصغيرة والعتبات الهادئة.",
    "Prince Kael": "ابن درافن، يائس لإثبات نفسه، وتسلله يجرح القصر.",
    "Varyn Ironfist": "سيد الحرب؛ جندي صارم وناجٍ من ولاءات متبدلة.",
    Kellus: "سيد المال، يترك بتحذيره الأخير مفتاح اللعبة في يد ليفيا.",
    Giv: "حارس بهرام الصامت؛ وفيّ كالصخر وخطر قبل أن يُرى الخطر.",
    "The Twins – Turgut & Turan": "التوأمان تورغوت وتوران؛ منفّذان لا يرحمان، يخشاهما الجميع لعنفهما وولائهما وقوتهما الخام.",
    Arash: "شاهد أزاده الهادئ، يصون السجل قبل أن يُدفن.",
    Ilva: "طفلة فاركانية تقرأ إشارات الجبل قبل أن يستطيع الآخرون تسميتها.",
    Elara: "زوجة توماس، تمسك بالدكان والطفلة ونفسها كي لا يتفكك شيء.",
    Mira: "ابنة توماس، والسبب الإنساني الكامن خلف قوته.",
    Narseh: "كاتب مثقل بالديون يُفسد عبر محادثة ممر قابلة للإنكار.",
    Saburo: "قائد قافلة ماي؛ دقيق، منضبط، ولا يمكن تشتيته.",
    Rellin: "قائد حرس القصر، تنتهي طاعته الباردة تحت نظرة ماركوس.",
    Sorush: "مهندس مراسلات يبني الصمود داخل شبكة الاستخبارات.",
    Drosan: "قائد فاريك الأقدم، منفّذ القرارات وكاتب كلفتها.",
    Namik: "كاتب أرشيف يحفظ البيت الكامل حيث تنسى الذاكرة الرسمية أن تبحث.",
    Oru: "رئيس مرفأ كايشو، يحوّل الحزن إلى عمل ويواصل البناء."
  };

  let repairQueued = false;
  let repairRunning = false;
  let translationRepairObserver = null;
  let languageSwitcherEventsInstalled = false;

  function getFloatingLanguageSwitcher() {
    return document.getElementById("persistent-language-switcher");
  }

  function syncFloatingLanguageSwitcherState(isOpen) {
    const switcher = getFloatingLanguageSwitcher();

    if (!switcher) {
      return;
    }

    const button = switcher.querySelector(".translate-floating-button");
    switcher.classList.toggle("open", Boolean(isOpen));

    if (button) {
      button.setAttribute("aria-expanded", String(Boolean(isOpen)));
    }
  }

  function getEventElement(event) {
    if (event.target instanceof Element) {
      return event.target;
    }

    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    return path.find((entry) => entry instanceof Element) || null;
  }

  function getLanguageToggleFromEvent(event, switcher = getFloatingLanguageSwitcher()) {
    if (!switcher) {
      return null;
    }

    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    const pathToggle = path.find((entry) => entry instanceof Element && entry.matches?.("[data-language-toggle], .translate-floating-button"));

    if (pathToggle && switcher.contains(pathToggle)) {
      return pathToggle;
    }

    const target = getEventElement(event);
    const toggle = target?.closest?.("[data-language-toggle], .translate-floating-button");

    return toggle && switcher.contains(toggle) ? toggle : null;
  }

  function toggleFloatingLanguageSwitcher(event) {
    const switcher = getFloatingLanguageSwitcher();

    if (!switcher) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    syncFloatingLanguageSwitcherState(!switcher.classList.contains("open"));
  }

  function installFloatingLanguageSwitcherEvents() {
    if (languageSwitcherEventsInstalled) {
      return;
    }

    languageSwitcherEventsInstalled = true;

    document.addEventListener("click", (event) => {
      const switcher = getFloatingLanguageSwitcher();

      if (!switcher) {
        return;
      }

      const target = getEventElement(event);
      const toggle = getLanguageToggleFromEvent(event, switcher);
      const menu = switcher.querySelector("[data-language-menu], .translate-floating-menu");

      if (toggle) {
        toggleFloatingLanguageSwitcher(event);
        return;
      }

      const languageLink = target?.closest?.("[data-translate-lang]");

      if (languageLink && menu && menu.contains(languageLink)) {
        storeSelectedLanguage(languageLink.getAttribute("data-translate-lang"));
        syncFloatingLanguageSwitcherState(false);
        return;
      }

      if (target && menu && menu.contains(target)) {
        return;
      }

      syncFloatingLanguageSwitcherState(false);
    }, true);

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") {
        return;
      }

      syncFloatingLanguageSwitcherState(false);
    });
  }

  function setProtectedLanguageAttributes(element, languageCode = "en") {
    if (!element) {
      return;
    }

    if (languageCode === "ar") {
      element.setAttribute("lang", "ar");
      element.setAttribute("dir", "rtl");
      return;
    }

    element.setAttribute("lang", "en");
    element.setAttribute("dir", "ltr");
  }

  function normalizeProtectedTitle(value = "") {
    return String(value).replace(/\s+/g, " ").trim().toLowerCase();
  }

  function isSeriesTitle(value = "") {
    return englishSeriesTitleVariants.has(normalizeProtectedTitle(value));
  }

  function getProtectedDisplayName(protectedName, isArabic) {
    if (!isArabic) {
      return protectedName;
    }

    return arabicProtectedDisplayNames[protectedName] || protectedName;
  }

  function normalizeCharacterNameKey(value = "") {
    return String(value)
      .replace(/&amp;/g, "&")
      .replace(/Ã¢â‚¬â€œ|â€“|—|-/g, "–")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getArabicCharacterDisplayName(protectedName = "") {
    const normalizedName = normalizeCharacterNameKey(protectedName);

    return arabicCharacterDisplayNames[normalizedName] || arabicCharacterDisplayNames[protectedName] || "";
  }

  function withArabicCharacterDisplayName(protectedName = "", description = "") {
    const displayName = getArabicCharacterDisplayName(protectedName);
    const trimmedDescription = String(description || "").trim();

    if (!displayName || !trimmedDescription || trimmedDescription.includes(displayName)) {
      return trimmedDescription;
    }

    return `${displayName}، ${trimmedDescription}`;
  }

  function applyArabicPhraseReplacements(value) {
    return arabicVisibleTermReplacements.reduce(
      (nextValue, [source, replacement]) => nextValue.split(source).join(replacement),
      value
    );
  }

  function normalizeLanguageCode(languageCode) {
    if (!languageCode) {
      return "en";
    }

    const normalized = languageCode.toLowerCase().replace(/_/g, "-").trim();
    const baseLanguage = normalized.split("-")[0];

    if (baseLanguage === "zh") {
      if (normalized.startsWith("zh-cn") || normalized.startsWith("zh-hans")) return "zh-cn";
      if (normalized.startsWith("zh-tw") || normalized.startsWith("zh-hant")) return "zh-tw";
      return "zh";
    }

    return baseLanguage || "en";
  }

  function getSupportedLanguageCode(languageCode) {
    if (!languageCode || !String(languageCode).trim()) {
      return "";
    }

    const normalizedLanguageCode = normalizeLanguageCode(languageCode);
    const supportedLanguage = languageChoices.some(
      (language) => normalizeLanguageCode(language.code) === normalizedLanguageCode
    );

    return supportedLanguage ? normalizedLanguageCode : "";
  }

  function isRtlLanguageCode(languageCode) {
    return rtlLanguageCodes.has(normalizeLanguageCode(languageCode));
  }

  function getUrl(urlValue) {
    try {
      return new URL(urlValue, window.location.href);
    } catch {
      return null;
    }
  }

  function isLocalHostName(hostName) {
    return hostName === "localhost" || hostName === "127.0.0.1" || hostName === "0.0.0.0";
  }

  function isTranslateProxyUrl(urlObject) {
    return Boolean(urlObject && urlObject.hostname.includes("translate.goog"));
  }

  function isTranslateEntryUrl(urlObject) {
    return Boolean(urlObject && urlObject.hostname === "translate.google.com" && urlObject.pathname.includes("/translate"));
  }

  function normalizePublicPath(pathName = "/") {
    const path = pathName || "/";

    if (path === "/" || path.endsWith("/index") || path.endsWith("/index.html")) return "/";
    if (path.endsWith("/novels") || path.endsWith("/novels.html")) return "/novels";
    if (path.endsWith("/characters") || path.endsWith("/characters.html")) return "/characters";
    if (
      path.endsWith("/illustrations") ||
      path.endsWith("/illustrations.html") ||
      path.endsWith("/book-illustrations") ||
      path.endsWith("/book-illustrations.html")
    ) {
      return "/illustrations";
    }
    if (path.endsWith("/adaptation") || path.endsWith("/adaptation.html")) return "/adaptation";
    if (path.endsWith("/author") || path.endsWith("/author.html")) return "/author";
    if (path.endsWith("/rights") || path.endsWith("/rights.html")) return "/rights";
    if (path.endsWith("/world") || path.endsWith("/world.html")) return "/world";

    return path.startsWith("/") ? path : `/${path}`;
  }

  function getSourcePageUrl(urlValue = window.location.href) {
    const parsedUrl = getUrl(urlValue);

    if (!parsedUrl) {
      return getUrl(publicSiteOrigin);
    }

    const sourceUrl = parsedUrl.searchParams.get("u") || parsedUrl.searchParams.get("_x_tr_url");

    if (sourceUrl && (isTranslateEntryUrl(parsedUrl) || isTranslateProxyUrl(parsedUrl) || parsedUrl.searchParams.has("_x_tr_url"))) {
      return getSourcePageUrl(sourceUrl);
    }

    if (isTranslateProxyUrl(parsedUrl)) {
      return getUrl(`${publicSiteOrigin}${normalizePublicPath(parsedUrl.pathname)}`);
    }

    return parsedUrl;
  }

  function getCurrentPageKey() {
    const sourceUrl = getSourcePageUrl();
    const path = (sourceUrl && sourceUrl.pathname.toLowerCase()) || "/";

    if (path === "/" || path.endsWith("/index") || path.endsWith("/index.html")) return "index";
    if (path.endsWith("/novels") || path.endsWith("/novels.html")) return "novels";
    if (path.endsWith("/characters") || path.endsWith("/characters.html")) return "characters";
    if (
      path.endsWith("/illustrations") ||
      path.endsWith("/illustrations.html") ||
      path.endsWith("/book-illustrations") ||
      path.endsWith("/book-illustrations.html")
    ) {
      return "illustrations";
    }
    if (path.endsWith("/adaptation") || path.endsWith("/adaptation.html")) return "adaptation";
    if (path.endsWith("/author") || path.endsWith("/author.html")) return "author";
    if (path.endsWith("/rights") || path.endsWith("/rights.html")) return "rights";
    if (path.endsWith("/world") || path.endsWith("/world.html")) return "world";

    return "index";
  }

  function isCurrentHomePage() {
    return getCurrentPageKey() === "index";
  }

  function getCleanOriginalPageUrl() {
    const sourceUrl = getSourcePageUrl();

    if (!sourceUrl) {
      return `${publicSiteOrigin}/`;
    }

    if (isLocalHostName(sourceUrl.hostname) && !isTranslateProxyUrl(getUrl(window.location.href))) {
      const pageKey = getCurrentPageKey();
      const mapping = pagePathMappings[pageKey] || pagePathMappings.index;

      return `${sourceUrl.origin}${mapping.local}`;
    }

    return `${publicSiteOrigin}${normalizePublicPath(sourceUrl.pathname)}`;
  }

  function getUrlLanguage(currentUrl) {
    if (!currentUrl) {
      return "";
    }

    return getSupportedLanguageCode(currentUrl.searchParams.get("lang") || "");
  }

  function getStoredLanguage() {
    try {
      return getSupportedLanguageCode(localStorage.getItem(selectedLanguageStorageKey) || "");
    } catch {
      return "";
    }
  }

  function storeSelectedLanguage(languageCode) {
    const normalizedLanguageCode = getSupportedLanguageCode(languageCode) || "en";

    try {
      localStorage.setItem(selectedLanguageStorageKey, normalizedLanguageCode);
    } catch {
      /* localStorage may be blocked; URL language remains authoritative. */
    }
  }

  function getCurrentLanguage() {
    const currentUrl = getUrl(window.location.href);
    const urlLanguage = getUrlLanguage(currentUrl);

    if (urlLanguage) {
      storeSelectedLanguage(urlLanguage);
      return urlLanguage;
    }

    const storedLanguage = getStoredLanguage();

    return storedLanguage || "en";
  }

  function isTranslatedPage(languageCode = getCurrentLanguage()) {
    return normalizeLanguageCode(languageCode) !== "en";
  }

  function getCleanPageUrl(pageKey = getCurrentPageKey()) {
    const mapping = pagePathMappings[pageKey] || pagePathMappings.index;
    const sourceUrl = getSourcePageUrl();

    if (sourceUrl && isLocalHostName(sourceUrl.hostname) && !isTranslateProxyUrl(getUrl(window.location.href))) {
      return `${sourceUrl.origin}${mapping.local}`;
    }

    return getCleanOriginalPageUrl();
  }

  function getLanguageUrl(languageCode) {
    const normalizedLanguageCode = normalizeLanguageCode(languageCode);
    const pageUrl = new URL(getCleanPageUrl(), window.location.href);

    languageRouteParameters.forEach((parameterName) => pageUrl.searchParams.delete(parameterName));

    if (normalizedLanguageCode !== "en") {
      pageUrl.searchParams.set("lang", normalizedLanguageCode);
    }

    return pageUrl.toString();
  }

  function markNoTranslate(element) {
    if (!element) {
      return;
    }

    element.classList.add("notranslate", "skiptranslate");
    element.setAttribute("translate", "no");
  }

  function protectHeaderTranslation() {
    document.querySelectorAll(".site-header, .brand, .site-nav, .site-nav a, .nav-toggle").forEach(markNoTranslate);
  }

  function hasLocalNoTranslateBoundary(element) {
    const boundary = element?.closest?.(".notranslate, .skiptranslate, #persistent-language-switcher");

    return Boolean(boundary && boundary !== document.documentElement && boundary !== document.body);
  }

  function shouldSkipTextNode(node) {
    const parent = node.parentElement;

    if (!parent || !node.nodeValue.trim()) {
      return true;
    }

    if (normalizeLanguageCode(getCurrentLanguage()) === "de" && isCurrentHomePage() && parent.closest(".home-hero .eyebrow")) {
      return true;
    }

    return Boolean(parent.closest("script, style, noscript, textarea, select, option") || hasLocalNoTranslateBoundary(parent));
  }

  function wrapTextMatches(root, pattern, createElement) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        pattern.lastIndex = 0;
        const hasMatch = pattern.test(node.nodeValue);
        pattern.lastIndex = 0;

        return shouldSkipTextNode(node) || !hasMatch ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    nodes.forEach((node) => {
      const fragment = document.createDocumentFragment();
      const text = node.nodeValue;
      let lastIndex = 0;

      pattern.lastIndex = 0;
      text.replace(pattern, (match, ...args) => {
        const index = args[args.length - 2];

        if (index > lastIndex) {
          fragment.append(document.createTextNode(text.slice(lastIndex, index)));
        }

        fragment.append(createElement(match));
        lastIndex = index + match.length;
        return match;
      });

      if (lastIndex < text.length) {
        fragment.append(document.createTextNode(text.slice(lastIndex)));
      }

      node.parentNode.replaceChild(fragment, node);
    });
  }

  function protectVisibleAuthorNames() {
    wrapTextMatches(document.body, authorNamePattern, () => {
      const span = document.createElement("span");
      span.className = "notranslate skiptranslate protected-author-name protected-inline-term";
      span.setAttribute("translate", "no");
      span.setAttribute("data-author-name", "true");
      span.textContent = latinAuthorName;
      setProtectedLanguageAttributes(span, "en");
      return span;
    });
  }

  function startsWithWordLikeCharacter(value) {
    return /^[A-Za-z0-9À-ž\u0600-\u06FF]/.test(value);
  }

  function endsWithWordLikeCharacter(value) {
    return /[A-Za-z0-9À-ž\u0600-\u06FF,;:]$/.test(value);
  }

  function ensureProtectedInlineSpacing() {
    document.querySelectorAll("[data-author-name], .protected-author-name, [data-protected-name]").forEach((element) => {
      const previous = element.previousSibling;
      const next = element.nextSibling;

      if (previous?.nodeType === Node.TEXT_NODE) {
        const value = previous.nodeValue || "";

        if (value && !/\s$/.test(value) && endsWithWordLikeCharacter(value)) {
          previous.nodeValue = `${value} `;
        }
      } else if (previous && previous.nodeType !== Node.TEXT_NODE) {
        const text = previous.textContent || "";

        if (text && endsWithWordLikeCharacter(text)) {
          element.parentNode?.insertBefore(document.createTextNode(" "), element);
        }
      }

      if (next?.nodeType === Node.TEXT_NODE) {
        const value = next.nodeValue || "";

        if (value && !/^\s/.test(value) && startsWithWordLikeCharacter(value)) {
          next.nodeValue = ` ${value}`;
        }
      } else if (next && next.nodeType !== Node.TEXT_NODE) {
        const text = next.textContent || "";

        if (text && startsWithWordLikeCharacter(text)) {
          element.parentNode?.insertBefore(document.createTextNode(" "), next);
        }
      }
    });
  }

  function ensureProtectedAuthorNameSpacing() {
    ensureProtectedInlineSpacing();
  }

  function protectCharacterNameHeadings() {
    const isArabic = normalizeLanguageCode(getCurrentLanguage()) === "ar";

    document.querySelectorAll(".character-card h3").forEach((heading) => {
      const protectedName = heading.getAttribute("data-protected-name") || heading.textContent.trim();
      const displayName = isArabic ? getArabicCharacterDisplayName(protectedName) : "";
      const targetName = displayName || protectedName;

      heading.classList.add("notranslate");
      heading.setAttribute("translate", "no");
      heading.setAttribute("data-protected-name", protectedName);

      if (targetName && heading.textContent.trim() !== targetName) {
        heading.textContent = targetName;
      }

      setProtectedLanguageAttributes(heading, displayName ? "ar" : "en");
    });
  }

  function protectVisibleTerms() {
    protectedTerms
      .slice()
      .sort((a, b) => b.length - a.length)
      .forEach((term) => {
        const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const pattern = new RegExp(`\\b${escapedTerm}\\b`, "g");

        wrapTextMatches(document.body, pattern, () => {
          const span = document.createElement("span");
          span.className = "notranslate skiptranslate protected-inline-term protected-title";
          span.setAttribute("translate", "no");
          span.setAttribute("data-protected-name", term);
          span.textContent = term;
          setProtectedLanguageAttributes(span, "en");
          return span;
        });
      });
  }

  function repairTextNodeContent(node, isArabic) {
    if (shouldSkipTextNode(node)) {
      return;
    }

    let nextText = node.nodeValue;

    incorrectArabicAuthorVariants.forEach((variant) => {
      nextText = nextText.split(variant).join(isArabic ? arabicAuthorName : latinAuthorName);
    });

    nextText = nextText.replace(/\u0627\u0639\u0637/g, "Giv");

    nextText = nextText.replace(authorNamePattern, isArabic ? arabicAuthorName : latinAuthorName);
    nextText = nextText
      .replace(/([A-Za-z0-9À-ž\u0600-\u06FF,;:])(Mustafa EL Ahwal)/g, "$1 $2")
      .replace(/(Mustafa EL Ahwal)(?=[A-Za-z0-9À-ž\u0600-\u06FF])/g, "$1 ")
      .replace(/([A-Za-z0-9À-ž\u0600-\u06FF,;:])(\u0645\u0635\u0637\u0641\u0649 \u0645\u062d\u0645\u062f \u0627\u0644\u0623\u062d\u0648\u0644)/g, "$1 $2")
      .replace(/(\u0645\u0635\u0637\u0641\u0649 \u0645\u062d\u0645\u062f \u0627\u0644\u0623\u062d\u0648\u0644)(?=[A-Za-z0-9À-ž\u0600-\u06FF])/g, "$1 ");

    protectedTerms.forEach((term) => {
      const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      nextText = nextText
        .replace(new RegExp(`([A-Za-z0-9À-ž\\u0600-\\u06FF,;:])(${escapedTerm})`, "g"), "$1 $2")
        .replace(new RegExp(`(${escapedTerm})(?=[A-Za-z0-9À-ž\\u0600-\\u06FF])`, "g"), "$1 ");
    });

    if (isArabic) {
      nextText = applyArabicPhraseReplacements(nextText);
    }

    if (nextText !== node.nodeValue) {
      node.nodeValue = nextText;
    }
  }

  function repairLooseText(isArabic) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    nodes.forEach((node) => repairTextNodeContent(node, isArabic));
  }

  function repairProtectedElements(isArabic) {
    document.querySelectorAll("[data-author-name], .protected-author-name").forEach((element) => {
      const targetName = isArabic ? arabicAuthorName : latinAuthorName;

      if (element.textContent !== targetName) {
        element.textContent = targetName;
      }

      markNoTranslate(element);
      element.classList.add("protected-author-name");
      element.classList.add("protected-inline-term");
      element.setAttribute("data-author-name", "true");
      setProtectedLanguageAttributes(element, isArabic ? "ar" : "en");
    });

    ensureProtectedAuthorNameSpacing();

    document.querySelectorAll("[data-protected-name]:not([data-author-name])").forEach((element) => {
      const protectedName = element.getAttribute("data-protected-name");
      const characterHeading = element.closest?.(".character-card h3");

      if (characterHeading) {
        const displayName = isArabic ? getArabicCharacterDisplayName(protectedName) : "";
        const targetName = displayName || protectedName;

        if (targetName && characterHeading.textContent.trim() !== targetName) {
          characterHeading.textContent = targetName;
        }

        markNoTranslate(characterHeading);
        characterHeading.classList.add("protected-inline-term");
        setProtectedLanguageAttributes(characterHeading, displayName ? "ar" : "en");
        return;
      }

      const targetName = getProtectedDisplayName(protectedName, isArabic);

      if (targetName && element.textContent !== targetName) {
        element.textContent = targetName;
      }

      markNoTranslate(element);
      element.classList.add("protected-inline-term");
      setProtectedLanguageAttributes(element, isArabic && targetName !== protectedName ? "ar" : "en");
    });

    ensureProtectedInlineSpacing();
  }

  function replaceArabicVisibleTerms(value) {
    if (!value || typeof value !== "string") {
      return value;
    }

    return applyArabicPhraseReplacements(value);
  }

  function normalizeArabicVisibleLocalization(isArabic) {
    if (!isArabic) {
      return;
    }

    document.title = replaceArabicVisibleTerms(document.title);
    [
      'meta[name="description"]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[name="twitter:title"]',
      'meta[name="twitter:description"]'
    ].forEach((selector) => {
      const element = document.querySelector(selector);
      const content = element?.getAttribute("content");

      if (content) {
        element.setAttribute("content", replaceArabicVisibleTerms(content));
      }
    });

    const ignoredSelector = [
      "script",
      "style",
      "noscript",
      "textarea",
      "select",
      "option",
      "#persistent-language-switcher",
      ".site-nav",
      ".nav-toggle",
      "button",
      "label"
    ].join(", ");
    const roots = [
      document.querySelector("main"),
      document.querySelector(".brand"),
      document.querySelector(".site-footer")
    ].filter(Boolean);

    roots.forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;

          if (!parent || !node.nodeValue.trim() || parent.closest(ignoredSelector)) {
            return NodeFilter.FILTER_REJECT;
          }

          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const nodes = [];

      while (walker.nextNode()) {
        nodes.push(walker.currentNode);
      }

      nodes.forEach((node) => {
        const nextValue = replaceArabicVisibleTerms(node.nodeValue);

        if (nextValue !== node.nodeValue) {
          node.nodeValue = nextValue;
        }
      });

      const attributeElements = [
        ...(root.matches?.("[alt], [aria-label], [title]") ? [root] : []),
        ...root.querySelectorAll("[alt], [aria-label], [title]")
      ];

      attributeElements.forEach((element) => {
        ["alt", "aria-label", "title"].forEach((attribute) => {
          const currentValue = element.getAttribute(attribute);

          if (!currentValue) {
            return;
          }

          const nextValue = replaceArabicVisibleTerms(currentValue);

          if (nextValue !== currentValue) {
            element.setAttribute(attribute, nextValue);
          }
        });
      });
    });
  }

  function applyArabicNavLabels(isArabic) {
    if (!isArabic) {
      return;
    }

    document.querySelectorAll(".site-nav a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const key = Object.keys(arabicNavLabels).find((candidate) => href.includes(candidate));

      if (key) {
        link.textContent = arabicNavLabels[key];
      }
    });
  }

  function localizedAuthorMarkup() {
    return `<span class="notranslate skiptranslate protected-author-name protected-inline-term" translate="no" data-author-name="true" lang="ar" dir="rtl">${arabicAuthorName}</span>`;
  }

  function localizedProtectedTitleMarkup(protectedName, displayName = getProtectedDisplayName(protectedName, true)) {
    const usesArabicDisplayName = displayName && displayName !== protectedName;
    const language = usesArabicDisplayName ? "ar" : "en";
    const direction = usesArabicDisplayName ? "rtl" : "ltr";

    return `<span class="notranslate skiptranslate protected-inline-term protected-title" translate="no" data-protected-name="${protectedName}" lang="${language}" dir="${direction}">${displayName}</span>`;
  }

  function setArabicText(selector, value, root = document) {
    root.querySelectorAll(selector).forEach((element) => {
      if (element.textContent.trim() !== value) {
        element.textContent = value;
      }

      element.setAttribute("lang", "ar");
      element.setAttribute("dir", "rtl");
    });
  }

  function setArabicHtml(selector, value, root = document) {
    root.querySelectorAll(selector).forEach((element) => {
      if (element.innerHTML.trim() !== value.trim()) {
        element.innerHTML = value;
      }

      element.setAttribute("lang", "ar");
      element.setAttribute("dir", "rtl");
    });
  }

  function getControlledTranslationStore() {
    return window.CALDERA_SITE_TRANSLATIONS || null;
  }

  function getControlledLanguageData(languageCode = getCurrentLanguage()) {
    const store = getControlledTranslationStore();
    const normalizedLanguageCode = normalizeLanguageCode(languageCode);

    if (!store || normalizedLanguageCode === "en") {
      return null;
    }

    return store.languages?.[normalizedLanguageCode] || null;
  }

  function hasControlledLanguageData(languageCode = getCurrentLanguage()) {
    return Boolean(getControlledLanguageData(languageCode));
  }

  function escapeLocalizedHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function markLocalizedElement(element, languageCode, direction) {
    if (!element) {
      return;
    }

    element.setAttribute("lang", languageCode);
    element.setAttribute("dir", direction);
  }

  function setLocalizedText(selector, value, languageCode, direction, root = document) {
    if (!value) {
      return;
    }

    root.querySelectorAll(selector).forEach((element) => {
      if (element.textContent.trim() !== value) {
        element.textContent = value;
      }

      markLocalizedElement(element, languageCode, direction);
    });
  }

  function setLocalizedHtml(selector, value, languageCode, direction, root = document) {
    if (!value) {
      return;
    }

    root.querySelectorAll(selector).forEach((element) => {
      if (element.dataset.controlledTranslationLang !== languageCode) {
        element.innerHTML = value;
        element.dataset.controlledTranslationLang = languageCode;
      }

      markLocalizedElement(element, languageCode, direction);
    });
  }

  function applyLocalizedSelectors(entries = [], languageCode, direction) {
    entries.forEach((entry) => {
      if (!entry || !entry.selector) {
        return;
      }

      if (Object.prototype.hasOwnProperty.call(entry, "html")) {
        setLocalizedHtml(entry.selector, entry.html, languageCode, direction);
        return;
      }

      setLocalizedText(entry.selector, entry.text, languageCode, direction);
    });
  }

  function setMetadataValue(selector, value) {
    const element = document.querySelector(selector);

    if (element && value) {
      element.setAttribute("content", value);
    }
  }

  function updateJsonLdMetadata(meta, languageCode) {
    if (!meta) {
      return;
    }

    document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
      try {
        const payload = JSON.parse(script.textContent);
        const updateNode = (node) => {
          if (!node || typeof node !== "object") {
            return;
          }

          if (node.url && typeof node.url === "string" && node.url.includes("thecalderathrone.com")) {
            if (meta.title && node.name) node.name = meta.title;
            if (meta.description && node.description) node.description = meta.description;
            if (node.inLanguage) node.inLanguage = languageCode;
          }

          Object.values(node).forEach((value) => {
            if (Array.isArray(value)) {
              value.forEach(updateNode);
            } else {
              updateNode(value);
            }
          });
        };

        updateNode(payload);
        script.textContent = JSON.stringify(payload, null, 2);
      } catch {
        // Leave existing structured data untouched if a block is not parseable.
      }
    });
  }

  function applyLocalizedMetadata(meta, languageCode) {
    if (!meta) {
      return;
    }

    if (meta.title) {
      document.title = meta.title;
      setMetadataValue('meta[property="og:title"]', meta.title);
      setMetadataValue('meta[name="twitter:title"]', meta.title);
    }

    if (meta.description) {
      setMetadataValue('meta[name="description"]', meta.description);
      setMetadataValue('meta[property="og:description"]', meta.description);
      setMetadataValue('meta[name="twitter:description"]', meta.description);
    }

    const localeMap = {
      ar: "ar_AR",
      de: "de_DE",
      fr: "fr_FR",
      es: "es_ES",
      it: "it_IT",
      pt: "pt_PT",
      tr: "tr_TR",
      ja: "ja_JP",
      "zh-cn": "zh_CN",
      hi: "hi_IN"
    };
    setMetadataValue('meta[property="og:locale"]', localeMap[languageCode] || languageCode);
    updateJsonLdMetadata(meta, languageCode);
  }

  function applyLocalizedCommon(languageData, languageCode, direction) {
    const common = languageData.common || {};

    setLocalizedText(".skip-link", common.skipLink, languageCode, direction);

    Object.entries(common.nav || {}).forEach(([key, value]) => {
      document.querySelectorAll(".site-nav a").forEach((link) => {
        const href = link.getAttribute("href") || "";
        if (href.includes(key)) {
          link.textContent = value;
          markLocalizedElement(link, languageCode, direction);
        }
      });
    });

    const footer = common.footer || {};
    const footerCopy = document.querySelector(".site-footer-copy");
    if (footerCopy && footer.rights) {
      const visibleAuthorName = languageCode === "ar" ? arabicAuthorName : latinAuthorName;
      footerCopy.innerHTML = `&copy; 2026 <span class="protected-author-name" data-author-name="true">${escapeLocalizedHtml(visibleAuthorName)}</span>. ${escapeLocalizedHtml(footer.rights)}`;
      markLocalizedElement(footerCopy, languageCode, direction);
    }

    const statLabels = document.querySelectorAll(".footer-stat-label");
    if (statLabels[0] && footer.uniqueVisitors) statLabels[0].textContent = footer.uniqueVisitors;
    if (statLabels[1] && footer.totalVisits) statLabels[1].textContent = footer.totalVisits;
    statLabels.forEach((label) => markLocalizedElement(label, languageCode, direction));
    setLocalizedText(".site-footer-top", footer.returnTop, languageCode, direction);

    const languageButton = common.languageButton || {};
    const buttonLabel = document.querySelector(".translate-floating-label");
    const button = document.querySelector(".translate-floating-button");
    if (buttonLabel && languageButton.label) {
      buttonLabel.textContent = languageButton.label;
    }
    if (button && languageButton.aria) {
      button.setAttribute("aria-label", languageButton.aria);
    }
  }

  function buildLocalizedBookHtml(book) {
    const paragraphs = (book.paragraphs || [])
      .map((paragraph) => `<p>${escapeLocalizedHtml(paragraph)}</p>`)
      .join("\n\n");

    return `
      <p class="series-label">${escapeLocalizedHtml(book.ordinal)}</p>
      <h3>${escapeLocalizedHtml(book.title)}</h3>
      ${paragraphs}
      <p class="word-count">${escapeLocalizedHtml(book.wordCount)}</p>
      <a class="text-button" href="/rights">${escapeLocalizedHtml(book.rights)}</a>
    `;
  }

  function applyLocalizedNovels(pageData, languageCode, direction) {
    (pageData.books || []).forEach((book, index) => {
      const panel = document.querySelectorAll(".book-panel")[index];
      const copy = panel?.querySelector(".book-copy");
      const caption = panel?.querySelector(".novel-map figcaption");
      const coverImage = panel?.querySelector(".book-cover-visual img");
      const mapImage = panel?.querySelector(".novel-map img");

      if (copy && copy.dataset.controlledTranslationLang !== languageCode) {
        copy.innerHTML = buildLocalizedBookHtml(book);
        copy.dataset.controlledTranslationLang = languageCode;
      }

      if (copy) {
        markLocalizedElement(copy, languageCode, direction);
      }

      if (caption && book.mapCaption) {
        caption.textContent = book.mapCaption;
        markLocalizedElement(caption, languageCode, direction);
      }

      if (coverImage && book.coverAlt) {
        coverImage.alt = book.coverAlt;
        markLocalizedElement(coverImage, languageCode, direction);
      }

      if (mapImage && book.mapAlt) {
        mapImage.alt = book.mapAlt;
        markLocalizedElement(mapImage, languageCode, direction);
      }
    });
  }

  function applyLocalizedCharacters(pageData, languageCode, direction) {
    const descriptions = pageData.characterDescriptions || {};
    const displayNames = pageData.characterNames || {};
    const fallback = pageData.characterFallback || "";
    const isArabic = normalizeLanguageCode(languageCode) === "ar";

    document.querySelectorAll(".character-card").forEach((card) => {
      const nameElement = card.querySelector("[data-protected-name], h3");
      const description = card.querySelector("p");
      const name = (
        nameElement?.getAttribute?.("data-protected-name") ||
        nameElement?.textContent ||
        ""
      );
      const normalizedName = normalizeCharacterNameKey(name);
      const displayName = isArabic
        ? getArabicCharacterDisplayName(normalizedName)
        : displayNames[normalizedName];
      const value = descriptions[normalizedName] || descriptions[name] || fallback.replace("{name}", normalizedName);
      const localizedDescription = isArabic ? withArabicCharacterDisplayName(normalizedName, value) : value;

      if (nameElement && displayName) {
        if (nameElement.textContent.trim() !== displayName) {
          nameElement.textContent = displayName;
        }

        markNoTranslate(nameElement);
        nameElement.setAttribute("data-protected-name", normalizedName);
        setProtectedLanguageAttributes(nameElement, isArabic ? "ar" : languageCode);
      }

      if (description && localizedDescription) {
        description.textContent = localizedDescription;
        markLocalizedElement(description, languageCode, direction);
      }
    });
  }

  function setLocalizedLabelForControl(control, value, languageCode, direction) {
    const label = control?.closest?.("label");

    if (!label || !value) {
      return;
    }

    const textNode = Array.from(label.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());

    if (textNode) {
      textNode.nodeValue = `\n          ${value}\n          `;
    } else {
      label.insertBefore(document.createTextNode(`\n          ${value}\n          `), control);
    }

    markLocalizedElement(label, languageCode, direction);
  }

  function applyLocalizedContactForm(pageData, languageCode, direction) {
    const form = pageData.form;

    if (!form) {
      return;
    }

    [
      'input[name="name"]',
      'input[name="email"]',
      'input[name="organization"]',
      'select[name="inquiryType"]',
      'textarea[name="message"]'
    ].forEach((selector, index) => {
      setLocalizedLabelForControl(document.querySelector(selector), form.labels?.[index], languageCode, direction);
    });

    const select = document.querySelector('select[name="inquiryType"]');
    if (select && Array.isArray(form.options)) {
      while (select.options.length < form.options.length) {
        select.add(new Option("", ""));
      }

      while (select.options.length > form.options.length) {
        select.remove(select.options.length - 1);
      }

      Array.from(select.options).forEach((option, index) => {
        if (form.options[index]) {
          option.textContent = form.options[index];
          option.value = index === 0 ? "" : form.options[index];
        }
      });
      markLocalizedElement(select, languageCode, direction);
    }
  }

  function applyControlledTranslations(languageCode = getCurrentLanguage()) {
    const normalizedLanguageCode = normalizeLanguageCode(languageCode);
    const languageData = getControlledLanguageData(normalizedLanguageCode);

    if (!languageData) {
      return false;
    }

    const direction = languageData.dir || (isRtlLanguageCode(normalizedLanguageCode) ? "rtl" : "ltr");
    const pageKey = getCurrentPageKey();
    const pageData = languageData.pages?.[pageKey];

    applyLocalizedCommon(languageData, normalizedLanguageCode, direction);

    if (!pageData) {
      return true;
    }

    applyLocalizedMetadata(pageData.meta, normalizedLanguageCode);
    applyLocalizedSelectors(pageData.selectors, normalizedLanguageCode, direction);

    if (pageKey === "novels") {
      applyLocalizedNovels(pageData, normalizedLanguageCode, direction);
    }

    if (pageKey === "characters") {
      applyLocalizedCharacters(pageData, normalizedLanguageCode, direction);
    }

    if (pageKey === "rights") {
      applyLocalizedContactForm(pageData, normalizedLanguageCode, direction);
    }

    document.dispatchEvent(new CustomEvent("caldera:controlled-translation-applied", {
      detail: { language: normalizedLanguageCode, page: pageKey }
    }));

    return true;
  }

  function setArabicLabelForControl(selector, labelText) {
    const control = document.querySelector(selector);
    const label = control?.closest("label");

    if (!label) {
      return;
    }

    const directTextNode = Array.from(label.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());

    if (directTextNode) {
      directTextNode.nodeValue = `\n          ${labelText}\n          `;
    } else {
      label.insertBefore(document.createTextNode(`\n          ${labelText}\n          `), label.firstChild);
    }

    label.setAttribute("lang", "ar");
    label.setAttribute("dir", "rtl");
  }

  function setSelectOptionsArabic(selector, labels) {
    const select = document.querySelector(selector);

    if (!select) {
      return;
    }

    while (select.options.length < labels.length) {
      select.add(new Option("", ""));
    }

    while (select.options.length > labels.length) {
      select.remove(select.options.length - 1);
    }

    Array.from(select.options).forEach((option, index) => {
      if (labels[index]) {
        option.textContent = labels[index];
        option.value = index === 0 ? "" : labels[index];
      }
    });
  }

  function localizeArabicFooter() {
    setArabicHtml(".site-footer-copy", `&copy; 2026 ${localizedAuthorMarkup()}. جميع الحقوق محفوظة.`);
    document.querySelectorAll(".footer-stat").forEach((stat, index) => {
      const label = stat.querySelector(".footer-stat-label");

      if (label) {
        label.textContent = index === 0 ? "زوار فريدون" : "إجمالي الزيارات";
        label.setAttribute("lang", "ar");
        label.setAttribute("dir", "rtl");
      }
    });
    setArabicText(".site-footer-top", "العودة إلى الأعلى");
  }

  function localizeArabicIllustrationReader() {
    const bookKickers = ["الكتاب الأول", "الكتاب الثاني", "الكتاب الثالث", "الكتاب الرابع"];

    document.querySelectorAll("[data-select-book]").forEach((card) => {
      const index = Number(card.getAttribute("data-select-book"));
      const kicker = card.querySelector(".book-select-kicker");

      if (kicker && bookKickers[index]) {
        kicker.textContent = bookKickers[index];
        kicker.setAttribute("lang", "ar");
        kicker.setAttribute("dir", "rtl");
      }
    });

    setArabicText("[data-return-selection]", "العودة إلى اختيار الكتب");
    setArabicText("[data-book-first]", "الصفحة الأولى");
    setArabicText(".book-reader-controls [data-book-prev-button]", "السابق");
    setArabicText(".book-reader-controls [data-book-next-button]", "التالي");
    setArabicText("[data-book-last]", "الصفحة الأخيرة");
  }

  function localizeArabicContactForm() {
    setArabicLabelForControl('input[name="name"]', "الاسم");
    setArabicLabelForControl('input[name="email"]', "البريد الإلكتروني");
    setArabicLabelForControl('input[name="organization"]', "الشركة أو الجهة");
    setArabicLabelForControl('select[name="inquiryType"]', "نوع الاستفسار");
    setArabicLabelForControl('textarea[name="message"]', "الرسالة");
    setSelectOptionsArabic('select[name="inquiryType"]', [
      "اختر نوع الاستفسار",
      "الوكلاء الأدبيون",
      "النشر",
      "الاقتباس التلفزيوني أو السينمائي",
      "الرسوم والتطوير البصري",
      "التواصل العام",
      "استفسار آخر"
    ]);
    setArabicText(".direct-inquiries", "للاستفسارات المباشرة: melahwal@hotmail.com");
    setArabicText(".contact-form .button.primary", "إرسال");
  }

  function localizeArabicCharacterCards() {
    document.querySelectorAll(".character-card").forEach((card) => {
      const heading = card.querySelector("[data-protected-name], h3");
      const protectedName = normalizeCharacterNameKey(
        heading?.getAttribute("data-protected-name") ||
        heading?.textContent ||
        ""
      );
      const displayName = getArabicCharacterDisplayName(protectedName);
      const description = arabicCharacterDescriptions[protectedName];
      const paragraph = card.querySelector("p");

      if (heading && displayName) {
        if (heading.textContent.trim() !== displayName) {
          heading.textContent = displayName;
        }

        markNoTranslate(heading);
        heading.setAttribute("data-protected-name", protectedName);
        setProtectedLanguageAttributes(heading, "ar");
      }

      if (!description || !paragraph) {
        return;
      }

      paragraph.textContent = withArabicCharacterDisplayName(protectedName, description);
      paragraph.setAttribute("lang", "ar");
      paragraph.setAttribute("dir", "rtl");
    });
  }

  function applyArabicLocalizations(isArabic) {
    if (!isArabic) {
      return;
    }

    const pageKey = getCurrentPageKey();

    localizeArabicFooter();
    localizeArabicIllustrationReader();

    switch (pageKey) {
      case "index":
        setArabicText(".home-hero-actions-top .button.primary", "ادخل إلى الروايات");
        setArabicHtml(".home-hero .eyebrow", `${localizedAuthorMarkup()} يقدّم`);
        setArabicText(".home-hero .hero-subtitle", "سلسلة فانتازيا سياسية حربية أصلية بطابع فاخر");
        setArabicText(".home-hero .tagline", "الحرب عبر الأنظمة. والسلطة عبر الصمت.");
        setArabicText(".home-copy-frame > p:not(.hero-hook)", "ملحمة سياسية حربية من خمسة كتب عن الشرعية والذاكرة والغذاء والسجلات والنبوءة وكلفة الحكم؛ حيث تبدأ الحروب في دفاتر الحساب قبل أن تصل إلى السيف.");
        setArabicHtml(".home-copy-frame .hero-hook", `${localizedProtectedTitleMarkup("The Caldera Throne")} سلسلة فانتازيا سياسية ملحمية للبالغين بقلم ${localizedAuthorMarkup()}، تتشكل حول السلطة والشرعية والنبوءة والدفاتر واللوجستيات والخلافة الملكية وانهيار المؤسسات. عبر ${localizedProtectedTitleMarkup("The Still and the Burning", "The Still and the Burning")}، و${localizedProtectedTitleMarkup("The Empire of Ledgers", "The Empire of Ledgers")}، و${localizedProtectedTitleMarkup("What the Mountain Kept", "What the Mountain Kept")}، تستكشف السلسلة كيف تصنع السجلات وخطوط الإمداد والصمت والأنظمة مسار الحروب قبل السيوف والجيوش.`);
        break;

      case "novels":
        setArabicText(".page-title", "الروايات");
        setArabicText(".shared-page-header h2", "ثلاثة كتب من الضغط والإرث والانهيار المؤسسي؛ فانتازيا سياسية حربية راقية تتحرك فيها السلطة عبر المجالس والدفاتر والشرعية المدفونة قبل أن تزحف الجيوش.");
        document.querySelectorAll(".series-label").forEach((label, index) => {
          const names = ["الكتاب الأول من", "الكتاب الثاني من", "الكتاب الثالث من"];
          if (names[index]) {
            label.innerHTML = `${names[index]} ${localizedProtectedTitleMarkup("The Caldera Throne")}`;
            label.setAttribute("lang", "ar");
            label.setAttribute("dir", "rtl");
          }
        });
        document.querySelectorAll(".word-count").forEach((count, index) => {
          const values = ["عدد الكلمات: 115,000 كلمة", "عدد الكلمات: نحو 112,000 كلمة", "عدد الكلمات: 120,000 كلمة"];
          if (values[index]) {
            count.textContent = values[index];
            count.setAttribute("lang", "ar");
            count.setAttribute("dir", "rtl");
          }
        });
        setArabicText(".text-button", "الحقوق والاستفسارات");
        break;

      case "characters":
        setArabicText(".page-title", "الشخصيات");
        setArabicText(".characters-subtitle", "معرضٌ للحكام والناجين والمخططين الاستراتيجيين وصنّاع التغيير في الظل.");
        localizeArabicCharacterCards();
        break;

      case "illustrations":
        setArabicText(".page-title", "التطوير البصري");
        setArabicHtml(".page-disclaimer", `تعرض هذه الصفحة تطويراً بصرياً تصورياً لسلسلة ${localizedProtectedTitleMarkup("The Caldera Throne")}. الروايات أعمال غير منشورة قيد التطوير، ولم يُنتج أو يُكلّف أي اقتباس تلفزيوني أو سينمائي حتى الآن.`);
        break;

      case "world":
        setArabicText(".page-title", "الرسوم");
        setArabicHtml(".shared-page-header h2", `رسوم الكتب من ${localizedProtectedTitleMarkup("The Caldera Throne")}.`);
        document.querySelectorAll(".series-label").forEach((label, index) => {
          const names = ["الكتاب الأول", "الكتاب الثاني", "الكتاب الثالث"];
          if (names[index]) {
            label.textContent = names[index];
            label.setAttribute("lang", "ar");
            label.setAttribute("dir", "rtl");
          }
        });
        break;

      case "adaptation":
        setArabicText(".page-title", "حقوق الاقتباس التلفزيوني والسينمائي");
        setArabicText(".adaptation-hero h2", "فانتازيا سياسية حربية فاخرة متعددة المواسم، مبنية حول السلطة والشرعية والنبوءة واللوجستيات وكلفة الحكم.");
        setArabicText(".adaptation-hero p:first-of-type", "تتتبّع الثلاثية المكتملة مصير حدّاد ينجرف على مضض في خضمّ انهيار مملكة، وأميرة تفاوض على مستقبل إمبراطورية بحرية، وبلاط داريا المستوحى من بلاد فارس، حيث قد يحسم بند واحد مصير أمم. وبين حضارات أبدع الخيال رسم تفاصيلها، تجمع الحكاية صراعات الأسر الحاكمة ومكائد السياسة وخيارات البشر في أخصّ شؤونهم، على امتداد ملحمة درامية عالمية.");
        setArabicText(".screen-grid .pitch-card:nth-child(1) h3", "محرك سياسي");
        setArabicText(".screen-grid .pitch-card:nth-child(1) p", "تتحرك السلطة عبر المجالس والسجلات وأنظمة الغذاء وادعاءات الخلافة والسرديات المضبوطة قبل أن تتحرك الجيوش.");
        setArabicText(".screen-grid .pitch-card:nth-child(2) h3", "عوالم بصرية متمايزة");
        setArabicText(".screen-grid .pitch-card:nth-child(2) p", "جزيرة بركانية، عاصمة داخل فوهة، حصون ساحلية، قاعات سجلات في البر الرئيسي، مرافئ ملكية، وضغط إمبراطوري من ساركاثر.");
        setArabicText(".screen-grid .pitch-card:nth-child(3) h3", "طاقم جماعي واسع");
        setArabicText(".screen-grid .pitch-card:nth-child(3) p", "شخصيات بالغة متعددة الطبقات، صالحة للولاء والخيانة والتصدع الأخلاقي وتراكم العائد الدرامي عبر المواسم.");
        setArabicText(".screen-grid .pitch-card:nth-child(4) h3", "تصاعد موسمي");
        setArabicText(".screen-grid .pitch-card:nth-child(4) p", "كل موسم يدفع الملكية السردية إلى مرحلة جديدة: الانهيار، حرب الحبر، العودة، إعادة البناء، ثم الحساب الأخير.");
        setArabicText(".saga-overview h2", "محرك السلسلة");
        setArabicHtml(".saga-overview p", `${localizedProtectedTitleMarkup("THE CALDERA THRONE")} فانتازيا سياسية حربية للبالغين من خمسة كتب، عن الشرعية والذاكرة وكلفة إعادة بناء عالم مكسور. تصل الحرب عبر الدفاتر قبل السيوف. وتعمل النبوءة كأداة ضبط للدولة قبل أن تعمل كشيء غيبي. تقدم الثلاثية المكتملة الانهيار والتقارب، بينما تنفتح الكتب الرابعة والخامسة على إعادة البناء والضغط الإمبراطوري والخلافة والحساب الأخير.`);
        setArabicText("#season-structure-title", "بنية المواسم");
        setArabicText(".season-summary", "يُختتم الموسم الأول بعد ثلاثين عامًا على غرق أسطول ماريا. تلوح في الأفق أشرعة جديدة، ولم ينزل أحد إلى الشاطئ بعد. ويعود الموسم الثاني بالزمن ليروي كيف أعادت ماريا بناء أسطولها وموّلت تجهيزه وسط مفاوضات المعاهدة ودسائس البرّ الرئيسي. وفي الموسم الثالث يصل الأسطول إلى الجزيرة، ويسقط النظام القديم في المواجهة التي تعقب وصوله. أما الموسمان الرابع والخامس، فلا يزالان في طور التخطيط، ويستمدّان الإلهام من الأناضول القديمة وتركيا الحديثة.");
        document.querySelectorAll(".season-format").forEach((paragraph, index) => {
          const values = [
            "يُتصور كل موسم في 8 حلقات تتراوح مدة الواحدة منها بين 50 و60 دقيقة تقريباً.",
            "تُبنى السلسلة لاقتباس من خمسة مواسم، يتمحور كل موسم حول محرك درامي واضح: الانهيار، حرب الحبر، العودة، إعادة البناء، والحساب."
          ];
          if (values[index]) {
            paragraph.textContent = values[index];
            paragraph.setAttribute("lang", "ar");
            paragraph.setAttribute("dir", "rtl");
          }
        });
        document.querySelectorAll(".season-timeline article").forEach((item, index) => {
          const seasonLabels = ["الموسم الأول — الانهيار", "الموسم الثاني — حرب الحبر", "الموسم الثالث — العودة", "الموسم الرابع — إعادة البناء", "الموسم الخامس — الحساب"];
          const bookLabels = [
            `الكتاب الأول: ${localizedProtectedTitleMarkup("The Still and the Burning", "The Still and the Burning")}`,
            `الكتاب الثاني: ${localizedProtectedTitleMarkup("The Empire of Ledgers", "The Empire of Ledgers")}`,
            `الكتاب الثالث: ${localizedProtectedTitleMarkup("What the Mountain Kept", "What the Mountain Kept")}`,
            "قوس التوسّع",
            "قوس التوسّع"
          ];
          const span = item.querySelector("span");
          const strong = item.querySelector("strong");
          if (span && seasonLabels[index]) span.textContent = seasonLabels[index];
          if (strong && bookLabels[index]) strong.innerHTML = bookLabels[index];
          item.setAttribute("lang", "ar");
          item.setAttribute("dir", "rtl");
        });
        setArabicText(".rights-positioning h2", "تموضع حقوق الاقتباس");
        setArabicText(".rights-positioning p", "تُبنى السلسلة لتلفزيون متسلسل فاخر: كثيف سياسياً، متميز بصرياً، جماعي الشخصيات، ومؤسس على العواقب لا على الاستعراض وحده. تشكّل الكتب الثلاثة الأولى قوساً أساسياً مكتملاً، وتمدد الكتب الرابعة والخامسة العالم نحو إعادة البناء والضغط الإمبراطوري والخلافة.");
        document.querySelectorAll(".series-status span").forEach((item, index) => {
          item.textContent = index === 0 ? "الثلاثية الأساسية: الكتب 1–3 مكتملة" : "قوس التوسّع: الكتابان 4–5 قيد التطوير";
          item.setAttribute("lang", "ar");
          item.setAttribute("dir", "rtl");
        });
        break;

      case "author":
        setArabicText(".author-final-title", "عن المؤلف");
        setArabicHtml(".author-final-name", localizedAuthorMarkup());
        setArabicHtml(".author-final-bio p:nth-child(1)", `نهاراً، يعمل ${localizedAuthorMarkup()} في عالم المال شديد التعقيد؛ مهنة علّمته كيف تدور العجلات الهادئة للسلطة والحوكمة بالفعل. لكنه في جوهره بنّاء عوالم.`);
        setArabicHtml(".author-final-bio p:nth-child(2)", `في ساعاته الهادئة، يصنع مصطفى بيوتاً مصغّرة دقيقة، ويجد سلامه في الصبر اللازم لنسج التفاصيل الصغيرة داخل عالم حي. هذه العناية نفسها تمنح الحياة لـ <em>${localizedProtectedTitleMarkup("The Caldera Throne")}</em>. إنه يبني قصته طبقة بعد طبقة، من الاتساع الهائل للممالك إلى ثقل اختيار خاص واحد.`);
        setArabicText(".author-final-bio p:nth-child(3)", "وُلد كثير من عمله في صمت الصحراء العميق. وبوصفه محباً للتخييم الفردي، كثيراً ما يكتب مصطفى تحت سماء الليل المفتوحة، حيث تساعده رحابة الأرض ووحدتها على تشكيل الروح المناخية لرواياته.");
        setArabicText(".author-miniatures-heading", "عوالم مصغّرة وحِرفية");
        setArabicHtml(".author-miniatures-copy", `بيوت وداخلات مصغّرة دقيقة صُنعت بالصبر نفسه والحس نفسه بالمقياس والجو الذي يشكل ${localizedProtectedTitleMarkup("The Caldera Throne")}.`);
        break;

      case "rights":
        setArabicText(".page-title", "استفسارات الحقوق والتواصل");
        setArabicText(".shared-page-header h2", "للوكلاء الأدبيين، والنشر، والاقتباس التلفزيوني أو السينمائي، والتواصل العام.");
        localizeArabicContactForm();
        break;
    }
  }

  function applyDocumentLanguageMode(languageCode = getCurrentLanguage()) {
    const normalizedLanguageCode = normalizeLanguageCode(languageCode);
    const isArabic = normalizedLanguageCode === "ar";
    const isRtlLanguage = isRtlLanguageCode(normalizedLanguageCode);
    const translated = isTranslatedPage(normalizedLanguageCode);
    const currentUrl = getUrl(window.location.href);
    const isGoogleProxyPage = Boolean(currentUrl && isTranslateProxyUrl(currentUrl));
    const languageClassName = `lang-${normalizedLanguageCode.toLowerCase()}`;

    document.documentElement.classList.toggle("translated-ltr", translated && !isRtlLanguage);
    document.documentElement.classList.toggle("translated-rtl", translated && isRtlLanguage);
    document.documentElement.classList.toggle("is-arabic-translation", isArabic);
    document.documentElement.classList.toggle("is-translated", translated);
    document.documentElement.classList.toggle("is-untranslated", !translated);
    document.documentElement.classList.toggle("is-google-translated", translated);
    document.documentElement.classList.toggle("is-google-translate", translated);
    document.documentElement.classList.toggle("google-proxy-page", isGoogleProxyPage);
    document.documentElement.classList.toggle("is-rtl", isRtlLanguage);
    document.documentElement.classList.toggle("is-ltr", !isRtlLanguage);
    document.body.classList.toggle("translated-ltr", translated && !isRtlLanguage);
    document.body.classList.toggle("translated-rtl", translated && isRtlLanguage);
    document.body.classList.toggle("google-translated", translated);
    document.body.classList.toggle("is-translated", translated);
    document.body.classList.toggle("is-untranslated", !translated);
    document.body.classList.toggle("is-google-translated", translated);
    document.body.classList.toggle("is-google-translate", translated);
    document.body.classList.toggle("translated-ar", isArabic);
    document.body.classList.toggle("rtl-lang", isRtlLanguage);
    document.body.classList.toggle("lang-ar", isArabic);
    document.body.classList.toggle("is-arabic-translation", isArabic);
    document.body.classList.toggle("is-rtl", isRtlLanguage);
    document.body.classList.toggle("is-ltr", !isRtlLanguage);
    document.body.classList.toggle("google-proxy-page", isGoogleProxyPage);
    document.documentElement.classList.remove(...Array.from(document.documentElement.classList).filter((className) => className.startsWith("lang-")));
    document.body.classList.remove(...Array.from(document.body.classList).filter((className) => className.startsWith("lang-")));
    document.documentElement.classList.add(languageClassName);
    document.body.classList.add(languageClassName);
    document.documentElement.dataset.language = normalizedLanguageCode;
    document.documentElement.dataset.translationMode = translated ? "translated" : "source";
    document.body.dataset.language = normalizedLanguageCode;
    document.body.dataset.translationMode = translated ? "translated" : "source";

    if (isRtlLanguage) {
      document.documentElement.setAttribute("lang", normalizedLanguageCode);
      document.documentElement.setAttribute("dir", "rtl");
      document.body.setAttribute("lang", normalizedLanguageCode);
      document.body.setAttribute("dir", "rtl");
      document.querySelectorAll("main, .hero, .home-hero, .home-frame-stack, .home-gold-frame").forEach((element) => {
        element.style.removeProperty("direction");
      });
    } else {
      document.documentElement.setAttribute("lang", normalizedLanguageCode === "en" ? "en" : normalizedLanguageCode);
      document.documentElement.setAttribute("dir", "ltr");
      document.body.setAttribute("lang", normalizedLanguageCode === "en" ? "en" : normalizedLanguageCode);
      document.body.setAttribute("dir", "ltr");
      document.querySelectorAll("main, .hero, .home-hero, .home-frame-stack, .home-gold-frame").forEach((element) => {
        element.style.removeProperty("direction");
      });
    }

    document.documentElement.classList.add("notranslate");
    document.documentElement.setAttribute("translate", "no");
    document.body.setAttribute("translate", "no");

    return isArabic;
  }

  function updateExistingLanguageLinks() {
    document.querySelectorAll("[data-translate-lang]").forEach((link) => {
      const languageCode = normalizeLanguageCode(link.getAttribute("data-translate-lang"));
      link.href = getLanguageUrl(languageCode);
      link.rel = "nofollow noopener";
    });
  }

  function getMappedPageKeyFromPath(pathName = "/") {
    const normalizedPath = normalizePublicPath(pathName);

    return Object.entries(pagePathMappings).find(([, mapping]) => (
      normalizedPath === mapping.public ||
      pathName === mapping.local ||
      pathName.endsWith(mapping.local)
    ))?.[0] || "";
  }

  function shouldUpdateInternalLanguageLink(link) {
    const rawHref = link?.getAttribute?.("href") || "";

    if (
      !rawHref.trim() ||
      rawHref.trim().startsWith("#") ||
      /^(?:mailto|tel|javascript|data):/i.test(rawHref) ||
      link.matches("[data-translate-lang]") ||
      link.closest("#persistent-language-switcher, .translate-floating-control, [data-language-menu]")
    ) {
      return false;
    }

    const linkUrl = getUrl(rawHref);

    if (!linkUrl) {
      return false;
    }

    const currentUrl = getUrl(window.location.href);
    const allowedOrigins = new Set([publicSiteOrigin]);

    if (currentUrl) {
      allowedOrigins.add(currentUrl.origin);
    }

    return allowedOrigins.has(linkUrl.origin) && Boolean(getMappedPageKeyFromPath(linkUrl.pathname));
  }

  function getLanguagePreservedLinkUrl(link, languageCode) {
    const linkUrl = getUrl(link.getAttribute("href"));
    const currentUrl = getUrl(window.location.href);
    const pageKey = getMappedPageKeyFromPath(linkUrl?.pathname);
    const mapping = pagePathMappings[pageKey];

    if (!linkUrl || !mapping) {
      return "";
    }

    const normalizedLanguageCode = normalizeLanguageCode(languageCode);
    const preserveLocalPath = Boolean(
      currentUrl &&
      linkUrl.origin === currentUrl.origin &&
      isLocalHostName(currentUrl.hostname)
    );

    linkUrl.pathname = preserveLocalPath ? mapping.local : mapping.public;
    languageRouteParameters.forEach((parameterName) => linkUrl.searchParams.delete(parameterName));

    if (normalizedLanguageCode !== "en") {
      linkUrl.searchParams.set("lang", normalizedLanguageCode);
    }

    return linkUrl.toString();
  }

  function updateInternalLanguageLinks(languageCode = getCurrentLanguage()) {
    document.querySelectorAll("a[href]").forEach((link) => {
      if (!shouldUpdateInternalLanguageLink(link)) {
        return;
      }

      const nextHref = getLanguagePreservedLinkUrl(link, languageCode);

      if (nextHref) {
        link.href = nextHref;
      }
    });
  }

  function getLanguageSwitcherMount() {
    return document.querySelector("[data-header]") || document.body;
  }

  function mountLanguageSwitcher(switcher) {
    const mount = getLanguageSwitcherMount();

    if (switcher && mount && switcher.parentElement !== mount) {
      mount.append(switcher);
    }
  }

  function decorateLanguageButton(button) {
    if (!button) {
      return;
    }

    const currentLanguage = getCurrentLanguage();
    const controlledLanguageData = getControlledLanguageData(currentLanguage);
    const buttonCopy = controlledLanguageData?.common?.languageButton;
    const isArabic = currentLanguage === "ar";
    const buttonLabel = buttonCopy?.label || (isArabic ? "اللغة" : "LANG");
    const buttonAriaLabel = buttonCopy?.aria || (isArabic ? "اختيار لغة الموقع" : "Choose site language");

    button.innerHTML = `
      <span class="translate-floating-globe" aria-hidden="true">\uD83C\uDF10</span>
      <span class="translate-floating-label">${buttonLabel}</span>
    `;
    button.setAttribute("aria-label", buttonAriaLabel);
    button.setAttribute("data-language-toggle", "true");
    button.setAttribute("aria-haspopup", "true");
    button.type = "button";
  }

  function createFloatingLanguageSwitcher() {
    const existingSwitcher = document.getElementById("persistent-language-switcher");
    installFloatingLanguageSwitcherEvents();

    if (existingSwitcher) {
      const currentLanguage = getCurrentLanguage();
      const existingButton = existingSwitcher.querySelector(".translate-floating-button");
      const existingMenu = existingSwitcher.querySelector(".translate-floating-menu");

      mountLanguageSwitcher(existingSwitcher);
      decorateLanguageButton(existingButton);
      existingMenu?.setAttribute("data-language-menu", "true");

      existingSwitcher.querySelectorAll("[data-translate-lang]").forEach((link) => {
        const languageCode = normalizeLanguageCode(link.getAttribute("data-translate-lang"));
        link.href = getLanguageUrl(languageCode);
        link.classList.toggle("current", languageCode === currentLanguage);
      });

      syncFloatingLanguageSwitcherState(existingSwitcher.classList.contains("open"));
      return;
    }

    const currentLanguage = getCurrentLanguage();
    const switcher = document.createElement("div");
    const button = document.createElement("button");
    const menu = document.createElement("div");

    switcher.id = "persistent-language-switcher";
    switcher.className = "translate-floating-control notranslate skiptranslate";
    switcher.setAttribute("translate", "no");

    button.className = "translate-floating-button";
    button.setAttribute("aria-expanded", "false");
    decorateLanguageButton(button);

    menu.className = "translate-floating-menu";
    menu.setAttribute("data-language-menu", "true");

    languageChoices.forEach((language) => {
      const link = document.createElement("a");
      link.href = getLanguageUrl(language.code);
      link.textContent = language.label;
      link.className = normalizeLanguageCode(language.code) === currentLanguage ? "current" : "";
      link.setAttribute("data-translate-lang", language.code);
      link.rel = "nofollow noopener";
      menu.append(link);
    });

    switcher.append(button, menu);
    mountLanguageSwitcher(switcher);
    syncFloatingLanguageSwitcherState(false);
    syncHeaderMetrics();
  }

  function ensureLanguageSwitcherVisibility(languageCode = getCurrentLanguage()) {
    createFloatingLanguageSwitcher();
    updateExistingLanguageLinks();
    updateInternalLanguageLinks(languageCode);

    const switcher = document.getElementById("persistent-language-switcher");
    const button = switcher?.querySelector(".translate-floating-button");

    if (!switcher || !button) {
      return;
    }

    mountLanguageSwitcher(switcher);
    decorateLanguageButton(button);
    switcher.classList.add("notranslate", "skiptranslate");
    switcher.setAttribute("translate", "no");
    button.setAttribute("aria-expanded", String(switcher.classList.contains("open")));
    syncHeaderMetrics();
  }

  function queueLanguageSwitcherVisibilityCheck(languageCode = getCurrentLanguage()) {
    [0, 240].forEach((delay) => {
      window.setTimeout(() => {
        ensureLanguageSwitcherVisibility(languageCode);
      }, delay);
    });
  }

  function restoreLanguageSpecificPresentationCopy(languageCode) {
    const normalizedLanguageCode = normalizeLanguageCode(languageCode);

    if (normalizedLanguageCode === "de" && isCurrentHomePage()) {
      const eyebrow = document.querySelector(".home-hero .eyebrow");

      if (eyebrow) {
        eyebrow.textContent = "Mustafa El Ahwal präsentiert";
        markLocalizedElement(eyebrow, "de", "ltr");
      }
    }
  }

  function applyTranslationRepairs() {
    if (repairRunning) {
      return;
    }

    repairRunning = true;
    if (translationRepairObserver) {
      translationRepairObserver.disconnect();
    }

    const languageCode = getCurrentLanguage();
    const isArabic = applyDocumentLanguageMode(languageCode);

    try {
      ensureLanguageSwitcherVisibility(languageCode);
      const controlledTranslationsApplied = applyControlledTranslations(languageCode);
      protectHeaderTranslation();
      applyControlledTranslations(languageCode);
      protectVisibleAuthorNames();
      protectCharacterNameHeadings();
      protectVisibleTerms();
      repairProtectedElements(isArabic);
      repairLooseText(isArabic);
      ensureProtectedAuthorNameSpacing();
      if (!controlledTranslationsApplied) {
        applyArabicNavLabels(isArabic);
      }
      ensureLanguageSwitcherVisibility(languageCode);
      applyControlledTranslations(languageCode);
      protectVisibleAuthorNames();
      protectCharacterNameHeadings();
      protectVisibleTerms();
      if (!controlledTranslationsApplied) {
        applyArabicLocalizations(isArabic);
      }
      normalizeArabicVisibleLocalization(isArabic);
      restoreLanguageSpecificPresentationCopy(languageCode);
      syncHeaderMetrics();
    } finally {
      repairRunning = false;
      queueLanguageSwitcherVisibilityCheck(languageCode);
      observeTranslationRepairMutations();
    }
  }

  function isIgnoredTranslationRepairNode(node) {
    if (!node) {
      return true;
    }

    const element = node instanceof Element ? node : node.parentElement;

    return Boolean(
      element?.closest?.(
        "[data-book-reader], [data-book-viewer], [data-book-selection], [data-book-status], #persistent-language-switcher, script, style, noscript"
      )
    );
  }

  function isLanguageSwitcherNode(node) {
    const element = node instanceof Element ? node : node?.parentElement;

    return Boolean(element?.matches?.("#persistent-language-switcher, .translate-floating-control") || element?.closest?.("#persistent-language-switcher, .translate-floating-control"));
  }

  function shouldRunTranslationRepairs(mutations = []) {
    if (!mutations.length) {
      return true;
    }

    return mutations.some((mutation) => {
      if (mutation.target === document.body || mutation.target === document.documentElement) {
        return true;
      }

      if (isIgnoredTranslationRepairNode(mutation.target)) {
        return false;
      }

      const changedNodes = [...mutation.addedNodes, ...mutation.removedNodes];

      if (changedNodes.some(isLanguageSwitcherNode)) {
        return true;
      }

      return !changedNodes.length || changedNodes.some((node) => !isIgnoredTranslationRepairNode(node));
    });
  }

  function queueTranslationRepairs(mutations = []) {
    if (!shouldRunTranslationRepairs(mutations)) {
      return;
    }

    if (repairQueued) {
      return;
    }

    repairQueued = true;
    window.setTimeout(() => {
      repairQueued = false;
      applyTranslationRepairs();
    }, 140);
  }

  function observeTranslationRepairMutations() {
    if (!translationRepairObserver || !document.body || repairRunning) {
      return;
    }

    translationRepairObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  function installTranslationRepairObserver() {
    if (!("MutationObserver" in window) || translationRepairObserver) {
      return;
    }

    translationRepairObserver = new MutationObserver(queueTranslationRepairs);
    observeTranslationRepairMutations();
  }

  if (document.body) {
    applyTranslationRepairs();
    queueLanguageSwitcherVisibilityCheck(getCurrentLanguage());
    installTranslationRepairObserver();
  }
})();
