(() => {
  const author = "Mustafa EL Ahwal";
  const arAuthorShort = "مصطفى الأحول";
  const arAuthorFull = "مصطفى محمد الأحول";
  const series = "The Caldera Throne";
  const book1 = "The Still and the Burning";
  const book2 = "The Empire of Ledgers";
  const book3 = "What the Mountain Kept";

  const commonPages = {
    index: "Home",
    novels: "Novels",
    characters: "Characters",
    illustrations: "Illustrations",
    adaptation: "Adaptation",
    author: "Author",
    rights: "Rights"
  };

  const protectedTerms = [
    author,
    "Mustafa El Ahwal",
    "Mustafa Mohamed El Ahwal",
    series,
    book1,
    book2,
    book3,
    "Aurelia",
    "Mor Vallas",
    "Greyhook",
    "Tyrellos",
    "Varkans",
    "Varkan",
    "Varka",
    "Marya",
    "Maryan",
    "Darya",
    "Daryan",
    "Kaishō",
    "Mehrakan",
    "Sarkathar",
    "Sarkath",
    "Adrian",
    "Mai",
    "Elyanna",
    "Marcus",
    "Helena",
    "King Aurelius",
    "Tomas",
    "Greger",
    "Livia",
    "Rorik",
    "Rhia",
    "Cassandra",
    "Azadeh",
    "King Shen",
    "King Bahram",
    "Jian",
    "Rustom",
    "Ashbourne",
    "Draven",
    "Varric",
    "Kaito",
    "Akira",
    "Arvand",
    "Babak",
    "Prince Kael",
    "Varyn Ironfist",
    "Kellus",
    "Giv",
    "The Twins – Turgut & Turan",
    "Turgut",
    "Turan",
    "Arash",
    "Ilva",
    "Elara",
    "Mira",
    "Narseh",
    "Saburo",
    "Rellin",
    "Sorush",
    "Drosan",
    "Namik",
    "Oru"
  ];

  const characterNames = [
    "Adrian", "Mai", "Elyanna", "Marcus", "Helena", "King Aurelius", "Tomas", "Greger", "Livia", "Rorik",
    "Rhia", "Cassandra", "Azadeh", "King Shen", "King Bahram", "Jian", "Rustom", "Ashbourne", "Draven",
    "Varric", "Kaito", "Akira", "Arvand", "Babak", "Prince Kael", "Varyn Ironfist", "Kellus", "Giv",
    "The Twins – Turgut & Turan", "Arash", "Ilva", "Elara", "Mira", "Narseh", "Saburo", "Rellin", "Sorush",
    "Drosan", "Namik", "Oru"
  ];

  const makeCharacterDescriptions = (fallback, overrides = {}) =>
    Object.fromEntries(characterNames.map((name) => [name, overrides[name] || fallback.replace("{name}", name)]));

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

  const buildReader = (labels) => ({
    bookKickers: labels.bookKickers,
    captions: labels.captions,
    controls: labels.controls
  });

  const translations = {
    version: "2026-06-09-novels-translation-integrity-fix",
    supportedLanguages: [
      { code: "en", label: "English", dir: "ltr" },
      { code: "ar", label: "العربية", dir: "rtl" },
      { code: "fr", label: "French", dir: "ltr" },
      { code: "es", label: "Spanish", dir: "ltr" },
      { code: "de", label: "German", dir: "ltr" },
      { code: "it", label: "Italian", dir: "ltr" },
      { code: "pt", label: "Portuguese", dir: "ltr" },
      { code: "tr", label: "Turkish", dir: "ltr" },
      { code: "ja", label: "Japanese", dir: "ltr" },
      { code: "zh-cn", label: "Chinese", dir: "ltr" },
      { code: "hi", label: "Hindi", dir: "ltr" }
    ],
    protectedTerms,
    commonPages,
    languages: {
      ar: {
        label: "العربية",
        dir: "rtl",
        common: {
          skipLink: "تجاوز إلى المحتوى الرئيسي",
          nav: {
            novels: "الروايات",
            characters: "الشخصيات",
            illustrations: "الرسوم",
            adaptation: "الاقتباس",
            author: "المؤلف",
            rights: "الحقوق"
          },
          footer: {
            rights: "جميع الحقوق محفوظة.",
            uniqueVisitors: "الزوار الفريدون",
            totalVisits: "إجمالي الزيارات",
            returnTop: "العودة إلى الأعلى"
          },
          languageButton: {
            label: "اللغة",
            aria: "اختيار لغة الموقع"
          }
        },
        reader: buildReader({
          bookKickers: { "Book 1": "الكتاب الأول", "Book 2": "الكتاب الثاني", "Book 3": "الكتاب الثالث", "Book 4": "الكتاب الرابع" },
          captions: {
            titlePage: "صفحة العنوان",
            openingScene: "المشهد الافتتاحي",
            lastIllustration: "الرسم الأخير",
            mainIllustration: "الرسم الرئيسي للكتاب {book}",
            illustration: "رسم الكتاب {book} رقم {number}"
          },
          controls: {
            return: "العودة إلى اختيار الكتاب",
            first: "الصفحة الأولى",
            previous: "السابق",
            next: "التالي",
            last: "الصفحة الأخيرة",
            of: "من",
            open: "فتح",
            images: "الصور",
            image: "الصورة"
          }
        }),
        pages: {
          index: {
            meta: {
              title: `${series} | سلسلة فانتازيا سياسية حربية للبالغين`,
              description: `${series} بقلم ${arAuthorFull}: فانتازيا سياسية حربية راقية عن الشرعية والذاكرة والسلطة والصمت.`
            },
            selectors: [
              { selector: ".home-hero-actions-top .button.primary", text: "ادخل إلى الروايات" },
              { selector: ".home-hero .eyebrow", text: `${arAuthorShort} يقدم` },
              { selector: ".home-hero .hero-subtitle", text: "سلسلة فانتازيا سياسية حربية أصلية للبالغين بطابع فاخر" },
              { selector: ".home-hero .tagline", text: "حرب تصوغها الأنظمة. وسلطة يحرسها الصمت." },
              { selector: ".home-copy-frame > p:not(.hero-hook)", text: "ملحمة سياسية حربية من خمسة كتب عن الشرعية والذاكرة والغذاء والسجلات والنبوءة وكلفة الحكم؛ حيث تبدأ الحروب في الدفاتر قبل أن تبلغ حد السيف." },
              { selector: ".home-copy-frame .hero-hook", html: `${series} سلسلة فانتازيا سياسية ملحمية للبالغين بقلم ${arAuthorFull}، تتشكل حول السلطة والشرعية والنبوءة والسجلات واللوجستيات والخلافة الملكية وانهيار المؤسسات. عبر ${book1} و${book2} و${book3}، تلاحق السلسلة كيف تصنع السجلات وخطوط الإمداد والصمت والأنظمة مصائر الحروب قبل أن تنطق السيوف.` }
            ]
          },
          novels: {
            meta: {
              title: `روايات ${series} | فانتازيا سياسية حربية للبالغين`,
              description: `استكشف روايات ${series} بقلم ${arAuthorFull}، وهي سلسلة مخطوطات فانتازيا سياسية حربية تبدأ بـ ${book1}.`
            },
            selectors: [
              { selector: ".page-title", text: "الروايات" },
              { selector: ".shared-page-header h2", text: "ثلاثة كتب من الضغط والإرث والانهيار المؤسسي؛ فانتازيا سياسية حربية راقية تتحرك فيها السلطة عبر المجالس والسجلات والشرعية المدفونة قبل أن تزحف الجيوش." }
            ],
            books: [
              {
                ordinal: `الكتاب الأول من ${series}`,
                title: "THE STILL AND THE BURNING",
                paragraphs: [
                  "نجت الجزيرة لأنها سيطرت على ما يُسمح لشعبها أن يتذكره.",
                  "لثلاثين عاماً عاشت أوريليا بين جبل يعلوها وبحر يعزلها عن البر الرئيسي. في مور فالاس تحكم السلطة بالقانون والسجل والطقس ونسخٍ مصانة من الماضي؛ اختُصرت النبوءة، ودُفنت أبيات أقدم، وصار التاريخ الملكي قانوناً يحرس عرشاً بالصمت.",
                  "حين يسكن البحر ويبدأ الجبل في التنفس على نحو مختلف، تتحول العلامات إلى ديون مستحقة. أدريان، حداد من دم ملكي في تيريلوس، لا يريد عرشاً ولا راية، لكن شجاراً في السوق ووفاءه لغريغر وتوماس يدفعانه إلى قصة لا يستطيع القصر ضبطها.",
                  "في غريهوك يرى أدريان نقاط ضعف الجدار كما يرى ضغط الحديد. ومع مقتل الملك أوريليوس يحول ماركوس الليل إلى رواية رسمية: الجثث أدلة حين تخدمه، والسجلات تُختم أو تُغيّر، والطعام والإجراء يصيران سلاحين إداريين.",
                  "تتجمع الحرب بلا إعلان: قصر ضد صخر، تاج ضد سجل، جوع ضد طاعة، وذاكرة ضد نسخة مختومة في القانون. ثم يظهر أسطول على الأفق، ولا تفهم الجزيرة بعد ما هو آتٍ."
                ],
                wordCount: "عدد الكلمات: 115,000 كلمة",
                rights: "الحقوق والاستفسارات",
                mapCaption: "خريطة العمليات — الكتاب الأول"
              },
              {
                ordinal: `الكتاب الثاني من ${series}`,
                title: "THE EMPIRE OF LEDGERS",
                paragraphs: [
                  "في ما وراء البحر، تبدأ الحرب قبل أن تتحرك السفن.",
                  "قبل ثلاثين عاماً ابتلع البحر مئتي سفينة ماريانية، لكنه لم يبتلع الدين. في كايشو يبني الملك شين أسطولاً وحقاً في العودة إلى الجزيرة البركانية، وربما إلى اسمٍ لم يستطع دفنه: إليانا، أخته المفقودة خلف الماء.",
                  "تذهب الأميرة ماي إلى مهركان لتطلب تمويلاً من داريا من دون أن تسمح للمساعدة بأن تتحول إلى ملكية. هناك تُختم الحقيقة وتُحفظ وتُؤخر حتى تختفي، وتقرأ آزاده الفخ قبل أن يسميه الآخرون.",
                  "يجرح كايتو وأكيرا سمعة ماي قبل وصول الحقائق، بينما يحول أرفاند وبابك الإجراء إلى سلاح: أختام، ممرات، شهود مرهقون، واتهامات قابلة للإنكار. تصبح المفاوضات حرب بنود، وكل جملة معقولة قد تغدو قيداً مستقبلياً.",
                  "تنتزع ماي الاتفاق، لكنه ينزف قبل أن يغادر مهركان. وبينما يتحرك الأسطول أخيراً، ينحني البر الرئيسي تحت يد أرفاند، وتتقدم كايشو نحو غيابٍ يستغله الطامعون. تظهر الجزيرة على الأفق، ولم يحدث الإنزال بعد."
                ],
                wordCount: "عدد الكلمات: نحو 112,000 كلمة",
                rights: "الحقوق والاستفسارات",
                mapCaption: "خريطة التخطيط الاستراتيجي — الكتاب الثاني"
              },
              {
                ordinal: `الكتاب الثالث من ${series}`,
                title: "WHAT THE MOUNTAIN KEPT",
                paragraphs: [
                  "لم يعد البحر يفصل ما تأخر طويلاً.",
                  "يصل الأسطول المارياني عند الفجر، لكن ماي لا تنزل. يتحول الصمت إلى ضغط مرئي، فيرى كل برج وكل فصيل أن الجزيرة بدأت تتحرك قبل أن يلمس أول جندي الشاطئ. لا يستطيع ماركوس قتال ما لم يهبط بعد، فيشد قبضته على الطرق والطعام والسجلات والخوف.",
                  "في غريهوك يبني أدريان بنية مقاومة تستطيع العمل خارج مور فالاس. معه وثائق زنازين الشتاء التي تثبت أن ماركوس زوّر رواية موت الملك أوريليوس، لكن الدليل يحتاج شهوداً وحماية وشكلاً سياسياً يصمد أمام الحقيقة.",
                  "حين تُؤخذ إليانا، يصبح الإنقاذ حرباً سياسية. تنتشر الحرب طبقات: حصن ضد قصر، أسطول ضد صمت، جوع ضد طاعة، ونبوءة ضد من حاول امتلاكها. وفي الجبل يتقدم فاريك نحو غرفة مختومة، حيث لم تكن الآية القديمة وعداً بل حساباً.",
                  "ينهض القلب، تتحرك التحالفات، ويسقط حكم ماركوس لأن الأنظمة التي حفظته تبدأ في خيانته من الداخل. تظهر الحقيقة، لكن الانهيار ليس تسوية. لقد بدأ الحساب، ولم يكتمل بعد."
                ],
                wordCount: "عدد الكلمات: 120,000 كلمة",
                rights: "الحقوق والاستفسارات",
                mapCaption: "خريطة الحملة النشطة — الكتاب الثالث"
              }
            ]
          },
          characters: {
            meta: {
              title: `الشخصيات | ${series}`,
              description: `تعرف إلى شخصيات ${series}: حكام وناجون ومخططون تصوغهم السلطة والصمت والولاء والخيانة والحرب.`
            },
            selectors: [
              { selector: ".page-title", text: "الشخصيات" },
              { selector: ".characters-subtitle", text: "معرض للحكام والناجين والمخططين الاستراتيجيين وصناع التغيير في الظل." }
            ],
            characterFallback: "شخصية محورية في صراع السلطة والذاكرة والولاء داخل The Caldera Throne.",
            characterNames: arabicCharacterDisplayNames,
            characterDescriptions: makeCharacterDescriptions("شخصية محورية في صراع السلطة والذاكرة والولاء داخل The Caldera Throne.", {
              Adrian: "حداد من دم ملكي واستراتيجي ينجذب إلى سلطة لم يطلبها.",
              Mai: "أميرة ماريا وقائدة منضبطة تحمل حزن مملكة كاملة نحو العودة.",
              Elyanna: "جسر حي بين البر الرئيسي والجزيرة بعد ثلاثين عاماً من الصمت.",
              Marcus: "حاكم ذكي ومدمر يخلط بين الطاعة والشرعية.",
              Helena: "الملكة الأم، ذاكرة القصر، وحارسة خطرة لحقائق مدفونة.",
              "King Aurelius": "ملك شرعي آفل تفتح سرقته الصامتة شقاً في مستقبل الجزيرة.",
              Tomas: "جزار وأب وثقل أخلاقي للمقاومة العادية.",
              Greger: "خباز قزم، صديق وفي، شاهد حاد، ومرآة صادقة للحكاية.",
              Livia: "قارئة أنماط تحول السجلات والمسارات والشذوذ إلى استخبارات.",
              Rorik: "قائد حرس يتحول قسمه المكسور إلى تصدع أخلاقي داخل القصر.",
              Rhia: "قائدة غريهوك؛ عملية ومنضبطة وصافية البصيرة تحت الضغط.",
              Cassandra: "أخت هيلينا، ضحية الثقة وسلاح ماركوس بعد الموت.",
              Azadeh: "أميرة داريانية حبيسة نظام تفهمه أفضل ممن يستخدمونه.",
              "King Shen": "ملك مارياني يحول حزنه إلى سياسة وذاكرته إلى أسطول يعاد بناؤه.",
              "King Bahram": "ملك دارياني يقرأ الهوامش والسجلات والديون القديمة أفضل من الخطب.",
              Jian: "ناجٍ من الأسطول الغارق وملاح للمياه والحقيقة والصمت.",
              Rustom: "أمير دارياني شاب وجسر عملي بين البر الرئيسي والجزيرة.",
              Ashbourne: "مشغل سياسي أنيق يحول الوصول والسجلات والخدمة إلى نفوذ.",
              Draven: "زعيم فاركاني يحكم بالخوف والدين والغضب المضبوط.",
              Varric: "مهندس فاركاني وعقل استخباراتي يحرس أسرار الجبل المدفونة.",
              Kaito: "جنرال مارياني تحوّل عقيدته الهجوم إلى واجب.",
              Akira: "سلاح اجتماعي نبيل يجرح ماي بالتوقيت والنبرة والإجراء.",
              Arvand: "صانع انقلاب إداري يسيطر على الواقع بالسجلات والأختام والتأخير.",
              Babak: "أداة أرفاند في الممرات؛ خطره يظهر في الغرف الصغيرة والعتبات الهادئة.",
              "Prince Kael": "أمير يتحرك في ظل إرث ثقيل، حيث يصبح النسب وعداً وخطراً في آن واحد.",
              "Varyn Ironfist": "قائد صلب الإرادة، يجعل النظام العسكري امتداداً للقسم والسمعة.",
              Kellus: "رجل بلا ضجيج، لكن حضوره يكشف كيف تصنع التفاصيل الصغيرة مسار الولاء.",
              Giv: "محارب ومرافق تتشكل قيمته في المسافة بين الطاعة والاختيار الشخصي.",
              "The Twins – Turgut & Turan": "التوأمان تورغوت وتوران؛ حضور مزدوج يحول الرابطة العائلية إلى ضغط سياسي وميداني.",
              Arash: "اسم يرتبط بالسرعة والحسم، حيث لا تنفصل الشجاعة عن عواقبها.",
              Ilva: "امرأة ترى ما يفوته الآخرون حين تنشغل القصور بأصواتها العالية.",
              Elara: "شخصية تقف عند حدود الذاكرة والولاء، وتدفع الأسئلة الهادئة نحو العلن.",
              Mira: "حضور إنساني رقيق داخل عالم لا يرحم الضعف ولا ينسى الديون.",
              Narseh: "رجل سياسة وميزان، يقرأ المصالح كما تُقرأ الخرائط في زمن الانقسام.",
              Saburo: "صوت قادم من كايشو، يربط الانضباط البحري بثمن العودة إلى الجزيرة.",
              Rellin: "أداة من أدوات البقاء، تتحرك حيث تصبح المعرفة الصغيرة قوة حاسمة.",
              Sorush: "حامل رسائل وحدود، يعرف أن الطريق بين الممالك قد يكون أخطر من المعركة.",
              Drosan: "شخصية من عالم خشن، تحمل أثر العنف حين يتحول النظام إلى عادة يومية.",
              Namik: "اسم يعمل في الهامش، حيث تصنع الهمسات والعبور الصامت نتائج كبيرة.",
              Oru: "حضور مقتصد، لكنه يذكّر بأن الحروب الكبرى تقوم أحياناً على أكتاف من لا يذكرهم التاريخ."
            })
          },
          illustrations: {
            meta: {
              title: `الفن التصوري والرسوم | ${series}`,
              description: `تطوير بصري تصوري لسلسلة ${series}. الروايات أعمال غير منشورة قيد التطوير ولا يوجد اقتباس تلفزيوني أو سينمائي مؤكد.`
            },
            selectors: [
              { selector: ".page-title", text: "التطوير البصري" },
              { selector: ".page-disclaimer", html: `تعرض هذه الصفحة تطويراً بصرياً تصورياً لسلسلة ${series}. الروايات أعمال غير منشورة قيد التطوير، ولم يُنتج أو يُكلّف أي اقتباس تلفزيوني أو سينمائي حتى الآن. تبقى النصوص الظاهرة داخل الصور كما هي ضمن العمل الفني.` }
            ]
          },
          adaptation: {
            meta: {
              title: `حقوق الشاشة والاقتباس التلفزيوني | ${series}`,
              description: `حقوق الشاشة وإمكانات الاقتباس التلفزيوني والسينمائي لـ ${series} بقلم ${arAuthorFull}. لا يوجد إنتاج شاشة أو ارتباط استوديو مؤكد.`
            },
            selectors: [
              { selector: ".page-title", text: "حقوق التلفزيون والشاشة" },
              { selector: ".adaptation-hero h2", text: "فانتازيا سياسية حربية فاخرة متعددة المواسم، مبنية حول السلطة والشرعية والنبوءة واللوجستيات وكلفة الحكم." },
              { selector: ".adaptation-hero p:nth-of-type(1)", html: `${series} مصممة لتلفزيون طويل النفس بطابع فاخر: عمل للبالغين، سياسي، سينمائي، ومحكوم بعواقب القرارات. تتحرك دراماها عبر المجالس والسجلات وأنظمة الغذاء والضغط العسكري والشرعية المدفونة والكلفة الأخلاقية للحكم. تشكل الكتب الثلاثة الأولى قوساً أساسياً مكتملاً، بينما توسع الكتب الرابعة والخامسة الملحمة نحو إعادة البناء والضغط الإمبراطوري والخلافة.` },
              { selector: ".adaptation-hero p:nth-of-type(2)", text: "تُعرض حقوق الاقتباس للنقاش فقط. لم يُنتج أو يؤكد أي مسلسل تلفزيوني أو فيلم أو إنتاج شاشة أو ارتباط باستوديو أو اقتباس مكلّف." },
              { selector: ".screen-grid .pitch-card:nth-child(1) h3", text: "محرك سياسي" },
              { selector: ".screen-grid .pitch-card:nth-child(1) p", text: "تتحرك السلطة عبر المجالس والسجلات وأنظمة الغذاء وادعاءات الخلافة والسرديات المضبوطة قبل أن تتحرك الجيوش." },
              { selector: ".screen-grid .pitch-card:nth-child(2) h3", text: "عوالم بصرية متمايزة" },
              { selector: ".screen-grid .pitch-card:nth-child(2) p", text: "جزيرة بركانية، عاصمة داخل فوهة، حصون ساحلية، قاعات سجلات في البر الرئيسي، مرافئ ملكية، وضغط إمبراطوري من ساركاث." },
              { selector: ".screen-grid .pitch-card:nth-child(3) h3", text: "طاقم جماعي واسع" },
              { selector: ".screen-grid .pitch-card:nth-child(3) p", text: "شخصيات بالغة متعددة الطبقات، صالحة للولاء والخيانة والتصدع الأخلاقي وتراكم العائد الدرامي عبر المواسم." },
              { selector: ".screen-grid .pitch-card:nth-child(4) h3", text: "تصاعد موسمي" },
              { selector: ".screen-grid .pitch-card:nth-child(4) p", text: "كل موسم يدفع الملكية السردية إلى مرحلة جديدة: الانهيار، حرب الحبر، العودة، إعادة البناء، ثم الحساب الأخير." },
              { selector: ".saga-overview h2", text: "محرك السلسلة" },
              { selector: ".saga-overview p", html: `${series} فانتازيا سياسية حربية للبالغين من خمسة كتب عن الشرعية والذاكرة وكلفة إعادة بناء عالم مكسور. تصل الحرب عبر الدفاتر قبل السيوف، وتعمل النبوءة كأداة ضبط للدولة قبل أي معنى غيبي. تقدم الثلاثية المكتملة الانهيار والتقارب، بينما تنفتح الكتب الرابعة والخامسة على إعادة البناء والضغط الإمبراطوري والخلافة والحساب الأخير.` },
              { selector: "#season-structure-title", text: "بنية المواسم" },
              { selector: ".season-format:nth-of-type(1)", text: "يُتصور كل موسم في 8 حلقات تتراوح مدة الواحدة منها بين 50 و60 دقيقة تقريباً." },
              { selector: ".season-format:nth-of-type(2)", text: "تُبنى السلسلة لاقتباس من خمسة مواسم، يتمحور كل موسم حول محرك درامي واضح: الانهيار، حرب الحبر، العودة، إعادة البناء، والحساب." },
              { selector: ".season-timeline article:nth-child(1) span", text: "الموسم الأول — الانهيار" },
              { selector: ".season-timeline article:nth-child(1) strong", html: `الكتاب الأول: ${book1}` },
              { selector: ".season-timeline article:nth-child(2) span", text: "الموسم الثاني — حرب الحبر" },
              { selector: ".season-timeline article:nth-child(2) strong", html: `الكتاب الثاني: ${book2}` },
              { selector: ".season-timeline article:nth-child(3) span", text: "الموسم الثالث — العودة" },
              { selector: ".season-timeline article:nth-child(3) strong", html: `الكتاب الثالث: ${book3}` },
              { selector: ".season-timeline article:nth-child(4) span", text: "الموسم الرابع — إعادة البناء" },
              { selector: ".season-timeline article:nth-child(4) strong", text: "قوس التوسع" },
              { selector: ".season-timeline article:nth-child(5) span", text: "الموسم الخامس — الحساب" },
              { selector: ".season-timeline article:nth-child(5) strong", text: "قوس التوسع" },
              { selector: ".rights-positioning h2", text: "تموضع حقوق الشاشة" },
              { selector: ".rights-positioning p", text: "تُبنى السلسلة لتلفزيون متسلسل فاخر: كثيف سياسياً، متميز بصرياً، جماعي الشخصيات، ومؤسس على العواقب لا على الاستعراض وحده. تشكل الكتب الثلاثة الأولى قوساً أساسياً مكتملاً، وتمدد الكتب الرابعة والخامسة العمل نحو إعادة البناء والضغط الإمبراطوري والخلافة." },
              { selector: ".series-status span:nth-child(1)", text: "الثلاثية الأساسية: الكتب 1–3 مكتملة" },
              { selector: ".series-status span:nth-child(2)", text: "قوس التوسع: الكتابان 4–5 قيد التطوير" }
            ]
          },
          author: {
            meta: {
              title: `${arAuthorFull} | مؤلف ${series}`,
              description: `عن ${arAuthorFull}، مؤلف ${series}، وهي سلسلة فانتازيا سياسية حربية للبالغين تتشكل بالحكم وبناء العوالم والتمويل والحرفية المصغرة.`
            },
            selectors: [
              { selector: ".author-final-title", text: "عن المؤلف" },
              { selector: ".author-final-name", text: arAuthorFull },
              { selector: ".author-final-bio p:nth-child(1)", html: `نهاراً، يعمل ${arAuthorFull} في عالم المال شديد التعقيد؛ مهنة علمته كيف تدور العجلات الهادئة للسلطة والحوكمة بالفعل. لكنه في جوهره بنّاء عوالم.` },
              { selector: ".author-final-bio p:nth-child(2)", html: `في ساعاته الهادئة، يصنع مصطفى بيوتاً مصغرة دقيقة، ويجد سلامه في الصبر اللازم لنسج التفاصيل الصغيرة داخل عالم حي. هذه العناية نفسها تمنح الحياة لـ ${series}. إنه يبني قصته طبقة بعد طبقة، من الاتساع الهائل للممالك إلى ثقل اختيار خاص واحد.` },
              { selector: ".author-final-bio p:nth-child(3)", text: "وُلد كثير من عمله في صمت الصحراء العميق. وبوصفه محباً للتخييم الفردي، كثيراً ما يكتب مصطفى تحت سماء الليل المفتوحة، حيث تساعده رحابة الأرض ووحدتها على تشكيل الروح المناخية لرواياته." },
              { selector: ".author-miniatures-heading", text: "عوالم مصغرة وحرفية" },
              { selector: ".author-miniatures-copy", html: `بيوت وداخلات مصغرة دقيقة صُنعت بالصبر نفسه والحس نفسه بالمقياس والجو الذي يشكل ${series}.` }
            ]
          },
          rights: {
            meta: {
              title: `الحقوق والتواصل | ${series} بقلم ${arAuthorFull}`,
              description: `استفسارات الحقوق والتواصل الخاصة بـ ${series} بقلم ${arAuthorFull}، بما في ذلك النشر وحقوق الشاشة ومناقشات الاقتباس التلفزيوني أو السينمائي.`
            },
            selectors: [
              { selector: ".page-title", text: "استفسارات الحقوق والتواصل" },
              { selector: ".shared-page-header h2", text: "للتمثيل الأدبي، والنشر، والاقتباس التلفزيوني أو السينمائي، والتواصل العام." },
              { selector: ".direct-inquiries:nth-of-type(1)", text: "للاستفسارات المباشرة: melahwal@hotmail.com" },
              { selector: ".direct-inquiries:nth-of-type(2)", text: "ملاحظة الخصوصية: تُرسل الاستفسارات عبر البريد الإلكتروني أو مزود النموذج المكوّن. لا ترسل مخطوطات سرية أو عقوداً أو معلومات شخصية حساسة عبر هذا النموذج." },
              { selector: ".contact-form .button", text: "إرسال" }
            ],
            form: {
              labels: ["الاسم", "البريد الإلكتروني", "الشركة أو الجهة", "نوع الاستفسار", "الرسالة"],
              options: ["اختر نوع الاستفسار", "الوكلاء الأدبيون", "النشر", "الاقتباس التلفزيوني أو السينمائي", "الرسوم والتطوير البصري", "التواصل العام", "استفسار آخر"]
            }
          }
        }
      },
      de: {
        label: "Deutsch",
        dir: "ltr",
        common: {
          skipLink: "Zum Hauptinhalt springen",
          nav: { novels: "Romane", characters: "Figuren", illustrations: "Bilder", adaptation: "Adaption", author: "Autor", rights: "Rechte" },
          footer: { rights: "Alle Rechte vorbehalten.", uniqueVisitors: "Eindeutige Besucher", totalVisits: "Besuche gesamt", returnTop: "Nach oben" },
          languageButton: { label: "Sprache", aria: "Sprache der Website wählen" }
        },
        reader: buildReader({
          bookKickers: { "Book 1": "Buch 1", "Book 2": "Buch 2", "Book 3": "Buch 3", "Book 4": "Buch 4" },
          captions: { titlePage: "Titelseite", openingScene: "Eröffnungsszene", lastIllustration: "Letzte Illustration", mainIllustration: "Hauptillustration zu Buch {book}", illustration: "Illustration {number} zu Buch {book}" },
          controls: { return: "Zur Buchauswahl", first: "Erste Seite", previous: "Zurück", next: "Weiter", last: "Letzte Seite", of: "von", open: "Öffnen", images: "Bilder", image: "Bild" }
        }),
        pages: {
          index: {
            meta: { title: `${series} | Politische Kriegsfantasy für Erwachsene`, description: `${series} von ${author}: eine gehobene politische Kriegsfantasy über Legitimität, Erinnerung, Macht und Schweigen.` },
            selectors: [
              { selector: ".home-hero-actions-top .button.primary", text: "Zu den Romanen" },
              { selector: ".home-hero .eyebrow", text: "Mustafa El Ahwal präsentiert" },
              { selector: ".home-hero .hero-subtitle", text: "Eine hochwertige originale politische Kriegsfantasy-Serie" },
              { selector: ".home-hero .tagline", text: "Krieg durch Systeme. Macht durch Schweigen." },
              { selector: ".home-copy-frame > p:not(.hero-hook)", text: "Eine politische Kriegsfantasy in fünf Büchern über Legitimität, Erinnerung, Nahrung, Aufzeichnungen, Prophezeiung und den Preis des Herrschens, in der Kriege in Kontobüchern beginnen, lange bevor sie das Schwert erreichen." },
              { selector: ".home-copy-frame .hero-hook", html: `${series} ist eine epische politische Kriegsfantasy für Erwachsene von ${author}, gebaut um Macht, Legitimität, Prophezeiung, Bücher, Logistik, Thronfolge und den Zusammenbruch von Institutionen. Über ${book1}, ${book2} und ${book3} hinweg zeigt die Serie, wie Kriege nicht nur von Schwertern und Armeen geformt werden, sondern von Aufzeichnungen, Versorgungslinien, Schweigen und Systemen.` }
            ]
          },
          novels: {
            meta: { title: `Die Romane von ${series} | Politische Kriegsfantasy`, description: `Die Romane von ${series} von ${author}: eine Manuskriptserie politischer Kriegsfantasy, beginnend mit ${book1}.` },
            selectors: [
              { selector: ".page-title", text: "Die Romane" },
              { selector: ".shared-page-header h2", text: "Drei Bücher über Druck, Erbe und institutionellen Zusammenbruch; hochwertige politische Kriegsfantasy, in der Macht durch Räte, Bücher und vergrabene Legitimität wandert, lange bevor Armeen marschieren." }
            ],
            books: [
              {
                ordinal: `Buch eins von ${series}`,
                title: "THE STILL AND THE BURNING",
                paragraphs: [
                  "Die Insel hat überlebt, weil sie kontrollierte, woran ihr Volk sich erinnern durfte.",
                  "Seit dreißig Jahren lebt das vulkanische Königreich Aurelia zwischen zwei Gefahren: dem Berg über sich und dem Meer, das es vom Festland trennt. Mor Vallas herrscht durch Gesetz, Akten, Ritual und sorgsam bewahrte Fassungen der Vergangenheit; die Prophezeiung wurde gekürzt, ältere Verse vergraben, und ein Thron durch Schweigen geschützt.",
                  "Als das Meer stillsteht und der Berg anders zu atmen beginnt, werden Zeichen zu fälligen Schulden. Adrian, ein königsblütiger Schmied aus Tyrellos, will keinen Thron und kein Banner. Doch ein Kampf auf dem Markt und seine Treue zu Greger und Tomas machen ihn zu einer Geschichte, die der Hof nicht kontrollieren kann.",
                  "In Greyhook liest Adrian die Schwächen einer Mauer wie Druck im Eisen. Nach dem Mord an King Aurelius verwandelt Marcus die Nacht in einen amtlichen Bericht: Leichen zählen nur, wenn sie ihm dienen; Akten werden versiegelt, verändert oder umgeleitet; Nahrung, Bewegung und Verfahren werden zu Klingen.",
                  "Der Krieg sammelt sich ohne Erklärung: Palast gegen Fels, Krone gegen Aufzeichnung, Hunger gegen Gehorsam, Erinnerung gegen die Fassung im Gesetz. Dann erscheint eine Flotte am Horizont, und die Insel begreift noch nicht, was kommt."
                ],
                wordCount: "Umfang: 115.000 Wörter",
                rights: "Rechte & Anfragen",
                mapCaption: "Operationskarte — Buch I"
              },
              {
                ordinal: `Buch zwei von ${series}`,
                title: "THE EMPIRE OF LEDGERS",
                paragraphs: [
                  "Jenseits des Meeres beginnt der Krieg, bevor Schiffe sich bewegen.",
                  "Vor dreißig Jahren verschlang das Meer zweihundert Maryan-Schiffe. Die Schuld verschlang es nicht. In Kaishō baut King Shen nicht nur eine Flotte wieder auf, sondern das Recht, zur vulkanischen Insel zurückzukehren, die Marya brach und Elyanna, seine Schwester, im Schweigen gefangen hielt.",
                  "Princess Mai reitet nach Mehrakan, um Daryan-Finanzierung zu sichern, ohne Hilfe in Besitz verwandeln zu lassen. In Darya wird Wahrheit gestempelt, abgelegt, bezeugt und verzögert; Azadeh erkennt die Unregelmäßigkeiten, bevor der Hof den Käfig sieht.",
                  "Kaito und Akira verwunden Mai durch Doktrin, Ruf und Timing. Arvand und Babak machen Verfahren zur Waffe: Siegelräume, müde Zeugen, bezahlte Läufer, falsche Anschuldigungen und Männer, die töten, bevor ein Name ausgesprochen wird. Die Verhandlungen werden zu einem Krieg der Klauseln.",
                  "Mai gewinnt das Abkommen, doch das Dokument blutet vor ihrer Abreise. Während die Flotte endlich ausläuft, baut Arvand auf dem Festland einen Notstand, und Kaito weitet in Kaishō seinen Zugriff aus. Die Insel erscheint am Horizont; die Landung hat noch nicht begonnen."
                ],
                wordCount: "Umfang: etwa 112.000 Wörter",
                rights: "Rechte & Anfragen",
                mapCaption: "Strategische Planungskarte — Buch II"
              },
              {
                ordinal: `Buch drei von ${series}`,
                title: "WHAT THE MOUNTAIN KEPT",
                paragraphs: [
                  "Das Meer trennt nicht länger, was nur aufgeschoben wurde.",
                  "Die Maryan-Flotte erreicht im Morgengrauen die Insel, doch Mai landet nicht. Ihre sichtbare Zurückhaltung wird zu Druck; jeder Turm und jede Fraktion bewegt sich, bevor ein Soldat den Strand berührt. Marcus kann nicht bekämpfen, was noch nicht gelandet ist, also zieht er Straßen, Nahrung, Akten, Gefangene und Angst enger zusammen.",
                  "In Greyhook baut Adrian mit Rhia, Livia, Rorik und Küstenkontakten eine Ordnung außerhalb von Mor Vallas auf. Die Akten aus den Winter Cells beweisen, dass Marcus den Tod von King Aurelius verfälschte, doch Beweise brauchen Zeugen, Schutz und eine politische Form, die die Wahrheit überlebt.",
                  "Als Elyanna genommen wird, wird Rettung zum politischen Krieg. Festung gegen Palast, Flotte gegen Schweigen, Hunger gegen Gehorsam, Prophezeiung gegen jene, die sie besitzen wollten. Im Berg nähert Varric sich der versiegelten Kammer; der alte Vers war kein Versprechen, sondern eine Abrechnung.",
                  "Das Herz steigt auf, die Bündnisse werden vorläufig, und Marcus fällt nicht nur durch eine äußere Armee, sondern weil die Systeme, die ihn trugen, ihn von innen verraten. Die Wahrheit ist aufgetaucht. Eine Ordnung hat sie noch nicht gefunden."
                ],
                wordCount: "Umfang: 120.000 Wörter",
                rights: "Rechte & Anfragen",
                mapCaption: "Aktive Feldzugskarte — Buch III"
              }
            ]
          },
          characters: {
            meta: { title: `Figuren | ${series}`, description: `Die Figuren von ${series}: Herrscher, Überlebende, Taktiker und stille Werkzeuge des Wandels.` },
            selectors: [
              { selector: ".page-title", text: "Figuren" },
              { selector: ".characters-subtitle", text: "Eine Galerie von Herrschern, Überlebenden, Taktikern und stillen Werkzeugen des Wandels." }
            ],
            characterFallback: "{name} ist eine Schlüsselfigur in einem Kampf um Macht, Erinnerung, Loyalität und Krieg.",
            characterDescriptions: makeCharacterDescriptions("{name} ist eine Schlüsselfigur in einem Kampf um Macht, Erinnerung, Loyalität und Krieg.", {
              Adrian: "Königsblütiger Schmied und Stratege, hingezogen zu einer Macht, die er nie wollte.",
              Mai: "Prinzessin von Marya und disziplinierte Kommandantin, die die Trauer eines Königreichs zur Rückkehr trägt.",
              Elyanna: "Lebendige Brücke zwischen Festland und Insel nach dreißig Jahren Schweigen.",
              Marcus: "Kluger, zerstörerischer Herrscher, der Gehorsam mit Legitimität verwechselt.",
              Helena: "Königinmutter, Gedächtnis des Palastes und gefährliche Hüterin vergrabener Wahrheiten.",
              "King Aurelius": "Verblassender rechtmäßiger König, dessen stiller Diebstahl die Zukunft der Insel aufbricht.",
              Tomas: "Metzger, Vater und moralisches Gewicht gewöhnlichen Widerstands.",
              Greger: "Zwergenbäcker, treuer Freund, scharfer Zeuge und ehrlicher Spiegel der Geschichte.",
              Livia: "Musterleserin, die Akten, Wege und Abweichungen in Nachrichtendienst verwandelt.",
              Rorik: "Wachhauptmann, dessen gebrochener Eid zur moralischen Spaltung im Palast wird.",
              Rhia: "Hauptfrau von Greyhook, praktisch, kontrolliert und unter Druck klaräugig.",
              Cassandra: "Helenas Schwester, durch Vertrauen geopfert und von Marcus nach dem Tod zur Waffe gemacht.",
              Azadeh: "Daryan-Prinzessin, gefangen in einem System, das sie besser versteht als seine Nutzer.",
              "King Shen": "Maryan-König, dessen Trauer Politik wird und dessen Erinnerung eine Flotte wieder aufbaut.",
              "King Bahram": "Daryan-König, der Ränder, Akten und alte Schulden besser liest als Reden."
            })
          },
          illustrations: {
            meta: { title: `Konzeptkunst & Illustrationen | ${series}`, description: `Konzeptuelle visuelle Entwicklung für ${series}. Die Romane sind unveröffentlichte Werke in Entwicklung; keine Film- oder Fernsehproduktion ist bestätigt.` },
            selectors: [
              { selector: ".page-title", text: "Visuelle Entwicklung" },
              { selector: ".page-disclaimer", html: `Diese Seite zeigt konzeptuelle visuelle Entwicklung für ${series}. Die Romane sind unveröffentlichte Werke in Entwicklung; bisher wurde keine Fernseh- oder Filmadaption produziert oder beauftragt.` }
            ]
          },
          adaptation: {
            meta: { title: `Bildschirmrechte & TV-Adaption | ${series}`, description: `Bildschirmrechte und TV-/Filmpotenzial für ${series} von ${author}. Keine Produktion, Studioanbindung oder beauftragte Adaption ist bestätigt.` },
            selectors: [
              { selector: ".page-title", text: "TV- & Bildschirmrechte" },
              { selector: ".adaptation-hero h2", text: "Hochwertige politische Kriegsfantasy für mehrere Staffeln, gebaut um Macht, Legitimität, Prophezeiung, Logistik und den Preis des Herrschens." },
              { selector: ".adaptation-hero p:nth-of-type(1)", html: `${series} ist für langformatiges Premiumfernsehen angelegt: erwachsen, politisch, filmisch und von Konsequenz getrieben. Die Dramatik bewegt sich durch Räte, Akten, Ernährungssysteme, militärischen Druck, vergrabene Legitimität und die moralischen Kosten des Regierens.` },
              { selector: ".adaptation-hero p:nth-of-type(2)", text: "Adaptionsrechte werden nur zur Diskussion vorgestellt. Es gibt keine bestätigte Serie, keinen Film, keine Screen-Produktion, keine Studioanbindung und keine beauftragte Adaption." },
              { selector: ".screen-grid .pitch-card:nth-child(1) h3", text: "Politischer Motor" },
              { selector: ".screen-grid .pitch-card:nth-child(1) p", text: "Macht bewegt sich durch Räte, Akten, Nahrungssysteme, Erbansprüche und kontrollierte Erzählungen, bevor Armeen sich bewegen." },
              { selector: ".screen-grid .pitch-card:nth-child(2) h3", text: "Eigenständige Bildwelten" },
              { selector: ".screen-grid .pitch-card:nth-child(2) p", text: "Eine Vulkaninsel, eine Caldera-Hauptstadt, Küstenforts, Aktenhallen des Festlands, königliche Häfen und Sarkaths imperialer Druck." },
              { selector: ".screen-grid .pitch-card:nth-child(3) h3", text: "Ensemble-Besetzung" },
              { selector: ".screen-grid .pitch-card:nth-child(3) p", text: "Ein großes erwachsenes Figurenensemble für geschichtete Loyalität, Verrat, moralische Brüche und langfristige Figurenwirkung." },
              { selector: ".screen-grid .pitch-card:nth-child(4) h3", text: "Staffel-Eskalation" },
              { selector: ".screen-grid .pitch-card:nth-child(4) p", text: "Jede Staffel treibt die Marke voran: Zusammenbruch, Tintenkrieg, Rückkehr, Wiederaufbau und letzte Abrechnung." },
              { selector: ".saga-overview h2", text: "Serienmotor" },
              { selector: ".saga-overview p", html: `${series} ist eine politische Kriegsfantasy für Erwachsene in fünf Büchern über Legitimität, Erinnerung und den Preis, eine zerbrochene Welt wieder aufzubauen. Krieg kommt durch Bücher vor Schwertern; Prophezeiung wirkt als staatliche Kontrolle, bevor sie mystisch wird.` },
              { selector: "#season-structure-title", text: "Staffelstruktur" },
              { selector: ".season-format:nth-of-type(1)", text: "Jede Staffel ist als acht Folgen von etwa 50 bis 60 Minuten gedacht." },
              { selector: ".season-format:nth-of-type(2)", text: "Die Serie ist für fünf Staffeln angelegt, jeweils mit klarem dramatischem Motor: Zusammenbruch, Tintenkrieg, Rückkehr, Wiederaufbau und Abrechnung." },
              { selector: ".season-timeline article:nth-child(1) span", text: "Staffel 1 — Zusammenbruch" },
              { selector: ".season-timeline article:nth-child(1) strong", html: `Buch 1: ${book1}` },
              { selector: ".season-timeline article:nth-child(2) span", text: "Staffel 2 — Tintenkrieg" },
              { selector: ".season-timeline article:nth-child(2) strong", html: `Buch 2: ${book2}` },
              { selector: ".season-timeline article:nth-child(3) span", text: "Staffel 3 — Rückkehr" },
              { selector: ".season-timeline article:nth-child(3) strong", html: `Buch 3: ${book3}` },
              { selector: ".season-timeline article:nth-child(4) span", text: "Staffel 4 — Wiederaufbau" },
              { selector: ".season-timeline article:nth-child(4) strong", text: "Erweiterungsbogen" },
              { selector: ".season-timeline article:nth-child(5) span", text: "Staffel 5 — Abrechnung" },
              { selector: ".season-timeline article:nth-child(5) strong", text: "Erweiterungsbogen" },
              { selector: ".rights-positioning h2", text: "Positionierung der Bildschirmrechte" },
              { selector: ".rights-positioning p", text: "Die Serie ist für hochwertiges serielles Fernsehen strukturiert: politisch dicht, visuell eigenständig, ensemblegetrieben und auf Konsequenzen gebaut, nicht nur auf Spektakel." },
              { selector: ".series-status span:nth-child(1)", text: "Kerntrilogie: Bücher 1–3 abgeschlossen" },
              { selector: ".series-status span:nth-child(2)", text: "Erweiterungsbogen: Bücher 4–5 in Entwicklung" }
            ]
          },
          author: {
            meta: { title: `${author} | Autor von ${series}`, description: `Über ${author}, Autor von ${series}, einer politischen Kriegsfantasy für Erwachsene, geprägt von Governance, Weltenbau, Finanzen und Miniaturhandwerk.` },
            selectors: [
              { selector: ".author-final-title", text: "Über den Autor" },
              { selector: ".author-final-name", text: author },
              { selector: ".author-final-bio p:nth-child(1)", html: `Tagsüber arbeitet ${author} in der vielschichtigen Welt der Finanzen, einer Laufbahn, die ihn lehrte, wie die leisen Räder von Macht und Governance wirklich greifen. Im Kern aber ist er ein Erbauer.` },
              { selector: ".author-final-bio p:nth-child(2)", html: `In stillen Stunden fertigt Mustafa detailreiche Miniaturhäuser und findet Ruhe in der Geduld, kleine Elemente zu einer lebendigen Welt zu verweben. Dieselbe Sorgfalt haucht ${series} Leben ein.` },
              { selector: ".author-final-bio p:nth-child(3)", text: "Vieles seiner Arbeit wurde in der tiefen Stille der Wüste geboren. Als Liebhaber des Alleincampings schreibt Mustafa oft unter offenem Nachthimmel, wo Weite und Einsamkeit der Landschaft die atmosphärische Seele seiner Romane formen." },
              { selector: ".author-miniatures-heading", text: "Miniaturwelten & Handwerk" },
              { selector: ".author-miniatures-copy", html: `Detailreiche Miniaturhäuser und Innenräume, gebaut mit derselben Geduld, demselben Maßgefühl und derselben Atmosphäre, die ${series} prägen.` }
            ]
          },
          rights: {
            meta: { title: `Rechte & Kontakt | ${series} von ${author}`, description: `Rechte- und Kontaktanfragen zu ${series} von ${author}, einschließlich Verlags-, Screen-Rights- und TV-/Filmgesprächen.` },
            selectors: [
              { selector: ".page-title", text: "Kontakt / Rechteanfrage" },
              { selector: ".shared-page-header h2", text: "Für literarische Vertretung, Verlag, TV-/Filmadaption und allgemeinen Kontakt." },
              { selector: ".direct-inquiries:nth-of-type(1)", text: "Direkte Anfragen: melahwal@hotmail.com" },
              { selector: ".direct-inquiries:nth-of-type(2)", text: "Datenschutzhinweis: Anfragen werden per E-Mail oder über den konfigurierten Formularanbieter gesendet. Bitte senden Sie keine vertraulichen Manuskripte, Verträge oder sensiblen personenbezogenen Daten über dieses Formular." },
              { selector: ".contact-form .button", text: "Anfrage senden" }
            ],
            form: {
              labels: ["Name", "E-Mail", "Organisation", "Art der Anfrage", "Nachricht"],
              options: ["Art der Anfrage wählen", "Literarische Vertretung", "Verlagsanfrage", "TV-/Filmadaptionsanfrage", "Allgemeiner Kontakt"]
            }
          }
        }
      }
    }
  };

  const makeDerivedLanguage = (code, label, common, pageText) => {
    const fallback = pageText.characterFallback;
    return {
      label,
      dir: "ltr",
      common,
      reader: buildReader(pageText.reader),
      pages: {
        index: {
          meta: pageText.meta.index,
          selectors: [
            { selector: ".home-hero-actions-top .button.primary", text: pageText.enterNovels },
            { selector: ".home-hero .eyebrow", text: pageText.presents },
            { selector: ".home-hero .hero-subtitle", text: pageText.heroSubtitle },
            { selector: ".home-hero .tagline", text: pageText.tagline },
            { selector: ".home-copy-frame > p:not(.hero-hook)", text: pageText.homeIntro },
            { selector: ".home-copy-frame .hero-hook", html: pageText.homeHook }
          ]
        },
        novels: {
          meta: pageText.meta.novels,
          selectors: [
            { selector: ".page-title", text: pageText.novelsTitle },
            { selector: ".shared-page-header h2", text: pageText.novelsIntro }
          ],
          books: pageText.books
        },
        characters: {
          meta: pageText.meta.characters,
          selectors: [
            { selector: ".page-title", text: pageText.charactersTitle },
            { selector: ".characters-subtitle", text: pageText.charactersIntro }
          ],
          characterFallback: fallback,
          characterDescriptions: makeCharacterDescriptions(fallback, pageText.characterDescriptions || {})
        },
        illustrations: {
          meta: pageText.meta.illustrations,
          selectors: [
            { selector: ".page-title", text: pageText.illustrationsTitle },
            { selector: ".page-disclaimer", html: pageText.illustrationsDisclaimer }
          ]
        },
        adaptation: {
          meta: pageText.meta.adaptation,
          selectors: pageText.adaptation
        },
        author: {
          meta: pageText.meta.author,
          selectors: pageText.author
        },
        rights: {
          meta: pageText.meta.rights,
          selectors: pageText.rights,
          form: pageText.form
        }
      }
    };
  };

  const derivedCommon = {
    fr: {
      skipLink: "Aller au contenu principal",
      nav: { novels: "Romans", characters: "Personnages", illustrations: "Images", adaptation: "Adaptation", author: "Auteur", rights: "Droits" },
      footer: { rights: "Tous droits réservés.", uniqueVisitors: "Visiteurs uniques", totalVisits: "Visites totales", returnTop: "Retour en haut" },
      languageButton: { label: "Langue", aria: "Choisir la langue du site" }
    },
    es: {
      skipLink: "Saltar al contenido principal",
      nav: { novels: "Novelas", characters: "Personajes", illustrations: "Imágenes", adaptation: "Adaptación", author: "Autor", rights: "Derechos" },
      footer: { rights: "Todos los derechos reservados.", uniqueVisitors: "Visitantes únicos", totalVisits: "Visitas totales", returnTop: "Volver arriba" },
      languageButton: { label: "Idioma", aria: "Elegir idioma del sitio" }
    },
    it: {
      skipLink: "Vai al contenuto principale",
      nav: { novels: "Romanzi", characters: "Personaggi", illustrations: "Immagini", adaptation: "Adattamento", author: "Autore", rights: "Diritti" },
      footer: { rights: "Tutti i diritti riservati.", uniqueVisitors: "Visitatori unici", totalVisits: "Visite totali", returnTop: "Torna su" },
      languageButton: { label: "Lingua", aria: "Scegli la lingua del sito" }
    },
    pt: {
      skipLink: "Ir para o conteúdo principal",
      nav: { novels: "Romances", characters: "Personagens", illustrations: "Imagens", adaptation: "Adaptação", author: "Autor", rights: "Direitos" },
      footer: { rights: "Todos os direitos reservados.", uniqueVisitors: "Visitantes únicos", totalVisits: "Visitas totais", returnTop: "Voltar ao topo" },
      languageButton: { label: "Idioma", aria: "Escolher o idioma do site" }
    },
    tr: {
      skipLink: "Ana içeriğe geç",
      nav: { novels: "Romanlar", characters: "Karakterler", illustrations: "Görseller", adaptation: "Uyarlama", author: "Yazar", rights: "Haklar" },
      footer: { rights: "Tüm hakları saklıdır.", uniqueVisitors: "Tekil ziyaretçiler", totalVisits: "Toplam ziyaret", returnTop: "Başa dön" },
      languageButton: { label: "Dil", aria: "Site dilini seç" }
    },
    ja: {
      skipLink: "本文へ移動",
      nav: { novels: "小説", characters: "登場人物", illustrations: "イラスト", adaptation: "映像化", author: "著者", rights: "権利・連絡" },
      footer: { rights: "全著作権所有。", uniqueVisitors: "ユニーク訪問者", totalVisits: "総訪問数", returnTop: "ページ上部へ" },
      languageButton: { label: "言語", aria: "サイトの言語を選択" }
    },
    "zh-cn": {
      skipLink: "跳到主要内容",
      nav: { novels: "小说", characters: "人物", illustrations: "插图", adaptation: "影视改编", author: "作者", rights: "版权与联系" },
      footer: { rights: "保留所有权利。", uniqueVisitors: "独立访客", totalVisits: "总访问量", returnTop: "返回顶部" },
      languageButton: { label: "语言", aria: "选择网站语言" }
    },
    hi: {
      skipLink: "मुख्य सामग्री पर जाएं",
      nav: { novels: "उपन्यास", characters: "पात्र", illustrations: "चित्रांकन", adaptation: "रूपांतरण", author: "लेखक", rights: "अधिकार व संपर्क" },
      footer: { rights: "सर्वाधिकार सुरक्षित।", uniqueVisitors: "विशिष्ट आगंतुक", totalVisits: "कुल यात्राएँ", returnTop: "ऊपर लौटें" },
      languageButton: { label: "भाषा", aria: "साइट की भाषा चुनें" }
    }
  };

  const compactReaders = {
    fr: { bookKickers: { "Book 1": "Livre 1", "Book 2": "Livre 2", "Book 3": "Livre 3", "Book 4": "Livre 4" }, captions: { titlePage: "Page de titre", openingScene: "Scène d'ouverture", lastIllustration: "Dernière illustration", mainIllustration: "Illustration principale du livre {book}", illustration: "Illustration {number} du livre {book}" }, controls: { return: "Retour à la sélection", first: "Première page", previous: "Précédent", next: "Suivant", last: "Dernière page", of: "sur", open: "Ouvrir", images: "images", image: "image" } },
    es: { bookKickers: { "Book 1": "Libro 1", "Book 2": "Libro 2", "Book 3": "Libro 3", "Book 4": "Libro 4" }, captions: { titlePage: "Página de título", openingScene: "Escena inicial", lastIllustration: "Última ilustración", mainIllustration: "Ilustración principal del libro {book}", illustration: "Ilustración {number} del libro {book}" }, controls: { return: "Volver a la selección", first: "Primera página", previous: "Anterior", next: "Siguiente", last: "Última página", of: "de", open: "Abrir", images: "imágenes", image: "imagen" } },
    it: { bookKickers: { "Book 1": "Libro 1", "Book 2": "Libro 2", "Book 3": "Libro 3", "Book 4": "Libro 4" }, captions: { titlePage: "Pagina del titolo", openingScene: "Scena iniziale", lastIllustration: "Ultima illustrazione", mainIllustration: "Illustrazione principale del libro {book}", illustration: "Illustrazione {number} del libro {book}" }, controls: { return: "Torna alla selezione", first: "Prima pagina", previous: "Precedente", next: "Successivo", last: "Ultima pagina", of: "di", open: "Apri", images: "immagini", image: "immagine" } },
    pt: { bookKickers: { "Book 1": "Livro 1", "Book 2": "Livro 2", "Book 3": "Livro 3", "Book 4": "Livro 4" }, captions: { titlePage: "Página de título", openingScene: "Cena de abertura", lastIllustration: "Última ilustração", mainIllustration: "Ilustração principal do livro {book}", illustration: "Ilustração {number} do livro {book}" }, controls: { return: "Voltar à seleção", first: "Primeira página", previous: "Anterior", next: "Próxima", last: "Última página", of: "de", open: "Abrir", images: "imagens", image: "imagem" } },
    tr: { bookKickers: { "Book 1": "Kitap 1", "Book 2": "Kitap 2", "Book 3": "Kitap 3", "Book 4": "Kitap 4" }, captions: { titlePage: "Başlık sayfası", openingScene: "Açılış sahnesi", lastIllustration: "Son illüstrasyon", mainIllustration: "{book}. kitabın ana illüstrasyonu", illustration: "{book}. kitap illüstrasyonu {number}" }, controls: { return: "Kitap seçimine dön", first: "İlk sayfa", previous: "Önceki", next: "Sonraki", last: "Son sayfa", of: "/", open: "Aç", images: "görseller", image: "görsel" } },
    ja: { bookKickers: { "Book 1": "第1巻", "Book 2": "第2巻", "Book 3": "第3巻", "Book 4": "第4巻" }, captions: { titlePage: "タイトルページ", openingScene: "冒頭場面", lastIllustration: "最後のイラスト", mainIllustration: "第{book}巻メインイラスト", illustration: "第{book}巻イラスト{number}" }, controls: { return: "本の選択へ戻る", first: "最初のページ", previous: "前へ", next: "次へ", last: "最後のページ", of: "/", open: "開く", images: "画像", image: "画像" } },
    "zh-cn": { bookKickers: { "Book 1": "第一部", "Book 2": "第二部", "Book 3": "第三部", "Book 4": "第四部" }, captions: { titlePage: "标题页", openingScene: "开场场景", lastIllustration: "最后一幅插图", mainIllustration: "第{book}部主插图", illustration: "第{book}部插图 {number}" }, controls: { return: "返回图书选择", first: "第一页", previous: "上一页", next: "下一页", last: "最后一页", of: "/", open: "打开", images: "图像", image: "图像" } },
    hi: { bookKickers: { "Book 1": "पुस्तक 1", "Book 2": "पुस्तक 2", "Book 3": "पुस्तक 3", "Book 4": "पुस्तक 4" }, captions: { titlePage: "शीर्षक पृष्ठ", openingScene: "आरंभिक दृश्य", lastIllustration: "अंतिम चित्र", mainIllustration: "पुस्तक {book} का मुख्य चित्र", illustration: "पुस्तक {book} का चित्र {number}" }, controls: { return: "पुस्तक चयन पर लौटें", first: "पहला पृष्ठ", previous: "पिछला", next: "अगला", last: "अंतिम पृष्ठ", of: "में से", open: "खोलें", images: "चित्र", image: "चित्र" } }
  };

  const derivedText = {
    fr: {
      reader: compactReaders.fr,
      meta: {
        index: { title: `${series} | Série de fantasy politique et guerrière adulte`, description: `${series} de ${author}, une fantasy politique et guerrière haut de gamme sur la légitimité, la mémoire, le pouvoir et le silence.` },
        novels: { title: `Les romans de ${series} | Fantasy politique et guerrière`, description: `Découvrez les romans de ${series} par ${author}, une série manuscrite de fantasy politique et guerrière commençant avec ${book1}.` },
        characters: { title: `Personnages | ${series}`, description: `Les personnages de ${series}: souverains, survivants, tacticiens et instruments silencieux du changement.` },
        illustrations: { title: `Art conceptuel & illustrations | ${series}`, description: `Développement visuel conceptuel pour ${series}; aucune adaptation télévisée ou cinématographique n'est confirmée.` },
        adaptation: { title: `Droits écran & potentiel TV | ${series}`, description: `Droits écran et potentiel TV/cinéma pour ${series} par ${author}; aucune production ou attache de studio confirmée.` },
        author: { title: `${author} | Auteur de ${series}`, description: `À propos de ${author}, auteur de ${series}, série de fantasy politique et guerrière adulte.` },
        rights: { title: `Droits & contact | ${series} par ${author}`, description: `Demandes de droits et contact pour ${series} par ${author}, incluant édition et adaptation TV/cinéma.` }
      },
      enterNovels: "Entrer dans les romans",
      presents: `${author} présente`,
      heroSubtitle: "Une série originale premium de fantasy politique et guerrière",
      tagline: "La guerre par les systèmes. Le pouvoir par le silence.",
      homeIntro: "Une fantasy politique et guerrière en cinq livres sur la légitimité, la mémoire, la nourriture, les archives, la prophétie et le coût du pouvoir, où les guerres commencent dans les registres avant d'atteindre l'épée.",
      homeHook: `${series} est une série de fantasy politique épique adulte de ${author}, bâtie autour du pouvoir, de la légitimité, de la prophétie, des registres, de la logistique, de la succession royale et de l'effondrement des institutions. À travers ${book1}, ${book2} et ${book3}, elle explore comment les guerres sont façonnées par les archives, les lignes d'approvisionnement, le silence et les systèmes autant que par les armées.`,
      novelsTitle: "Les romans",
      novelsIntro: "Trois livres de pression, d'héritage et d'effondrement institutionnel; une fantasy politique et guerrière premium où le pouvoir circule par les conseils, les registres et la légitimité enfouie avant que les armées ne marchent.",
      books: [
        { ordinal: `Livre un de ${series}`, title: "THE STILL AND THE BURNING", paragraphs: ["L'île a survécu en contrôlant ce que son peuple avait le droit de se rappeler.", "Depuis trente ans, Aurelia vit entre le volcan et la mer. Mor Vallas gouverne par la loi, les archives et le rituel; la prophétie a été raccourcie, les anciens vers enterrés, et le trône protégé par le silence.", "Lorsque la mer s'immobilise, Adrian, forgeron de sang royal à Tyrellos, devient malgré lui une histoire que la cour ne peut contenir.", "Après le meurtre de King Aurelius, Marcus transforme la nuit en récit officiel, et la nourriture, les déplacements et les procédures deviennent des armes.", "La guerre se rassemble sans déclaration; puis une flotte apparaît à l'horizon."], wordCount: "Nombre de mots: 115 000", rights: "Droits & demandes", mapCaption: "Carte opérationnelle — Livre I" },
        { ordinal: `Livre deux de ${series}`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["Au-delà de la mer, la guerre commence avant que les navires bougent.", "À Kaishō, King Shen reconstruit une flotte et le droit de revenir vers l'île qui a brisé Marya.", "Mai part à Mehrakan chercher le financement de Darya sans livrer sa souveraineté. Azadeh voit le piège dans les sceaux, les relais et les classifications.", "Arvand et Babak changent la procédure en arme; Kaito et Akira blessent Mai par doctrine, réputation et timing.", "L'accord est gagné dans le sang. La flotte part enfin, tandis que le continent se plie sous d'autres mains."], wordCount: "Nombre de mots: environ 112 000", rights: "Droits & demandes", mapCaption: "Carte de planification stratégique — Livre II" },
        { ordinal: `Livre trois de ${series}`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["La mer ne sépare plus ce qui a été différé.", "La flotte Maryan arrive à l'aube, mais Mai ne débarque pas; son silence devient pression visible sur toute l'île.", "À Greyhook, Adrian bâtit une résistance autour de preuves que Marcus a falsifié la mort de King Aurelius.", "Quand Elyanna est prise, le sauvetage devient guerre politique, et Varric avance vers la chambre scellée du mont.", "Le cœur se lève, Marcus tombe par les systèmes qui le trahissent, et la vérité surgit sans encore donner une forme au pouvoir."], wordCount: "Nombre de mots: 120 000", rights: "Droits & demandes", mapCaption: "Carte de campagne active — Livre III" }
      ],
      charactersTitle: "Personnages",
      charactersIntro: "Une galerie de souverains, survivants, tacticiens et instruments silencieux du changement.",
      characterFallback: "{name} est une figure clé d'une lutte pour le pouvoir, la mémoire, la loyauté et la guerre.",
      illustrationsTitle: "Prototypage visuel",
      illustrationsDisclaimer: `Cette page présente un développement visuel conceptuel pour ${series}. Les romans sont des œuvres inédites en développement, et aucune adaptation télévisée ou cinématographique n'a été produite ou commandée.`,
      adaptation: [
        { selector: ".page-title", text: "Droits TV & écran" },
        { selector: ".adaptation-hero h2", text: "Une fantasy politique et guerrière premium sur plusieurs saisons, bâtie autour du pouvoir, de la légitimité, de la prophétie, de la logistique et du coût du règne." },
        { selector: ".adaptation-hero p:nth-of-type(1)", html: `${series} est conçu pour une télévision premium au long cours: adulte, politique, cinématographique et portée par les conséquences.` },
        { selector: ".adaptation-hero p:nth-of-type(2)", text: "Les droits d'adaptation sont présentés uniquement pour discussion. Aucune série, film, production écran, attache de studio ou adaptation commandée n'est confirmé." },
        { selector: ".screen-grid .pitch-card:nth-child(1) h3", text: "Moteur politique" },
        { selector: ".screen-grid .pitch-card:nth-child(1) p", text: "Le pouvoir circule par les conseils, les archives, les systèmes alimentaires, les successions et les récits contrôlés avant les armées." },
        { selector: ".screen-grid .pitch-card:nth-child(2) h3", text: "Mondes visuels distincts" },
        { selector: ".screen-grid .pitch-card:nth-child(2) p", text: "Île volcanique, capitale de caldeira, forts côtiers, salles d'archives du continent, ports royaux et pression impériale de Sarkath." },
        { selector: ".screen-grid .pitch-card:nth-child(3) h3", text: "Distribution chorale" },
        { selector: ".screen-grid .pitch-card:nth-child(3) p", text: "Un vaste ensemble adulte pour loyautés, trahisons, fractures morales et retombées longues." },
        { selector: ".screen-grid .pitch-card:nth-child(4) h3", text: "Escalade des saisons" },
        { selector: ".screen-grid .pitch-card:nth-child(4) p", text: "Chaque saison avance la propriété: effondrement, guerre d'encre, retour, reconstruction et jugement final." },
        { selector: ".saga-overview h2", text: "Moteur de la série" },
        { selector: ".saga-overview p", html: `${series} est une fantasy politique et guerrière adulte en cinq livres sur la légitimité, la mémoire et le prix de reconstruire un monde brisé.` },
        { selector: "#season-structure-title", text: "Structure des saisons" },
        { selector: ".season-format:nth-of-type(1)", text: "Chaque saison est envisagée en 8 épisodes d'environ 50 à 60 minutes." },
        { selector: ".season-format:nth-of-type(2)", text: "La série est structurée pour cinq saisons, chacune portée par un moteur dramatique clair." },
        { selector: ".season-timeline article:nth-child(1) span", text: "Saison 1 — Effondrement" },
        { selector: ".season-timeline article:nth-child(1) strong", html: `Livre 1: ${book1}` },
        { selector: ".season-timeline article:nth-child(2) span", text: "Saison 2 — Guerre d'encre" },
        { selector: ".season-timeline article:nth-child(2) strong", html: `Livre 2: ${book2}` },
        { selector: ".season-timeline article:nth-child(3) span", text: "Saison 3 — Retour" },
        { selector: ".season-timeline article:nth-child(3) strong", html: `Livre 3: ${book3}` },
        { selector: ".season-timeline article:nth-child(4) span", text: "Saison 4 — Reconstruction" },
        { selector: ".season-timeline article:nth-child(4) strong", text: "Arc d'expansion" },
        { selector: ".season-timeline article:nth-child(5) span", text: "Saison 5 — Jugement" },
        { selector: ".season-timeline article:nth-child(5) strong", text: "Arc d'expansion" },
        { selector: ".rights-positioning h2", text: "Positionnement des droits écran" },
        { selector: ".rights-positioning p", text: "La série est structurée pour une télévision premium sérielle: dense politiquement, visuellement distincte, chorale et fondée sur les conséquences." },
        { selector: ".series-status span:nth-child(1)", text: "Trilogie centrale: livres 1–3 achevés" },
        { selector: ".series-status span:nth-child(2)", text: "Arc d'expansion: livres 4–5 en développement" }
      ],
      author: [
        { selector: ".author-final-title", text: "À propos de l'auteur" },
        { selector: ".author-final-name", text: author },
        { selector: ".author-final-bio p:nth-child(1)", html: `Le jour, ${author} travaille dans le monde complexe de la finance, une carrière qui lui a appris comment tournent réellement les rouages discrets du pouvoir et de la gouvernance.` },
        { selector: ".author-final-bio p:nth-child(2)", html: `Dans ses heures calmes, Mustafa construit des maisons miniatures détaillées. Cette même patience donne souffle à ${series}.` },
        { selector: ".author-final-bio p:nth-child(3)", text: "Une grande part de son travail est née dans le silence profond du désert, sous un ciel nocturne ouvert qui nourrit l'âme atmosphérique de ses romans." },
        { selector: ".author-miniatures-heading", text: "Mondes miniatures & artisanat" },
        { selector: ".author-miniatures-copy", html: `Maisons et intérieurs miniatures façonnés avec la même patience, la même échelle et la même atmosphère que ${series}.` }
      ],
      rights: [
        { selector: ".page-title", text: "Contact / demande de droits" },
        { selector: ".shared-page-header h2", text: "Pour représentation littéraire, édition, adaptation TV/cinéma et contact général." },
        { selector: ".direct-inquiries:nth-of-type(1)", text: "Demandes directes: melahwal@hotmail.com" },
        { selector: ".direct-inquiries:nth-of-type(2)", text: "Note de confidentialité: les demandes sont envoyées par e-mail ou via le fournisseur de formulaire configuré. N'envoyez pas de manuscrits, contrats ou données sensibles." },
        { selector: ".contact-form .button", text: "Envoyer la demande" }
      ],
      form: { labels: ["Nom", "E-mail", "Organisation", "Type de demande", "Message"], options: ["Sélectionner le type de demande", "Représentation littéraire", "Demande d'édition", "Demande d'adaptation TV / film", "Contact général"] }
    }
  };

  const cloneTextForLanguage = (code, replacements) => {
    const source = JSON.parse(JSON.stringify(derivedText.fr));
    const merged = { ...source, ...replacements, reader: compactReaders[code] || source.reader };
    merged.meta = { ...source.meta, ...(replacements.meta || {}) };
    return merged;
  };

  derivedText.es = cloneTextForLanguage("es", {
    meta: {
      index: { title: `${series} | Serie de fantasía política bélica adulta`, description: `${series} de ${author}: fantasía política bélica premium sobre legitimidad, memoria, poder y silencio.` },
      novels: { title: `Las novelas de ${series} | Fantasía política bélica`, description: `Explora las novelas de ${series} de ${author}, una serie manuscrita que comienza con ${book1}.` },
      characters: { title: `Personajes | ${series}`, description: `Personajes de ${series}: gobernantes, supervivientes, estrategas e instrumentos silenciosos del cambio.` },
      illustrations: { title: `Arte conceptual e ilustraciones | ${series}`, description: `Desarrollo visual conceptual de ${series}; no hay adaptación televisiva o cinematográfica confirmada.` },
      adaptation: { title: `Derechos de pantalla y potencial televisivo | ${series}`, description: `Derechos de pantalla y potencial de TV/cine de ${series} por ${author}; no hay producción ni estudio confirmado.` },
      author: { title: `${author} | Autor de ${series}`, description: `Sobre ${author}, autor de ${series}.` },
      rights: { title: `Derechos y contacto | ${series} por ${author}`, description: `Consultas de derechos y contacto para ${series} por ${author}.` }
    },
    enterNovels: "Entrar en las novelas",
    presents: `${author} presenta`,
    heroSubtitle: "Una serie original premium de fantasía política bélica",
    tagline: "Guerra mediante sistemas. Poder mediante silencio.",
    homeIntro: "Una fantasía política bélica en cinco libros sobre legitimidad, memoria, alimento, registros, profecía y el coste de gobernar, donde las guerras empiezan en los libros contables antes de llegar a la espada.",
    homeHook: `${series} es una serie de fantasía política épica adulta de ${author}, construida sobre poder, legitimidad, profecía, registros, logística, sucesión real y colapso institucional. A través de ${book1}, ${book2} y ${book3}, explora cómo las guerras se forman por archivos, suministros, silencio y sistemas tanto como por ejércitos.`,
    novelsTitle: "Las novelas",
    novelsIntro: "Tres libros de presión, herencia y colapso institucional; fantasía política bélica premium donde el poder se mueve por consejos, registros y legitimidad enterrada antes de que marchen los ejércitos.",
    books: [
      { ordinal: `Libro uno de ${series}`, title: "THE STILL AND THE BURNING", paragraphs: ["La isla sobrevivió controlando lo que su pueblo podía recordar.", "Durante treinta años, Aurelia ha vivido entre el volcán y el mar. Mor Vallas gobierna por ley, registro y rito; la profecía fue recortada y el trono protegido por silencio.", "Cuando el mar queda inmóvil, Adrian, herrero de sangre real en Tyrellos, se convierte en una historia que la corte no puede controlar.", "Tras el asesinato de King Aurelius, Marcus convierte la noche en versión oficial, y la comida, el movimiento y el procedimiento se vuelven armas.", "La guerra se reúne sin declaración; entonces una flota aparece en el horizonte."], wordCount: "Extensión: 115.000 palabras", rights: "Derechos y consultas", mapCaption: "Mapa operativo — Libro I" },
      { ordinal: `Libro dos de ${series}`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["Al otro lado del mar, la guerra empieza antes de que se muevan los barcos.", "En Kaishō, King Shen reconstruye una flota y el derecho de regresar a la isla que quebró a Marya.", "Mai viaja a Mehrakan para asegurar financiación de Darya sin entregar soberanía; Azadeh lee la trampa en sellos y documentos.", "Arvand y Babak convierten el procedimiento en arma, mientras Kaito y Akira hieren a Mai con doctrina, reputación y tiempo.", "El acuerdo se gana con sangre. La flota zarpa, y el continente empieza a doblarse bajo otras manos."], wordCount: "Extensión: unas 112.000 palabras", rights: "Derechos y consultas", mapCaption: "Mapa de planificación estratégica — Libro II" },
      { ordinal: `Libro tres de ${series}`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["El mar ya no separa lo que fue aplazado.", "La flota Maryan llega al amanecer, pero Mai no desembarca; su silencio presiona a toda la isla.", "En Greyhook, Adrian construye una resistencia con pruebas de que Marcus falsificó la muerte de King Aurelius.", "Cuando Elyanna es tomada, el rescate se convierte en guerra política, y Varric avanza hacia la cámara sellada del monte.", "El Corazón asciende, Marcus cae por los sistemas que lo traicionan desde dentro, y la verdad emerge sin que el poder haya encontrado aún su forma."], wordCount: "Extensión: 120.000 palabras", rights: "Derechos y consultas", mapCaption: "Mapa de campaña activa — Libro III" }
    ],
    charactersTitle: "Personajes",
    charactersIntro: "Una galería de gobernantes, supervivientes, estrategas e instrumentos silenciosos del cambio.",
    characterFallback: "{name} es una figura clave en una lucha por poder, memoria, lealtad y guerra.",
    illustrationsTitle: "Prototipado visual",
    illustrationsDisclaimer: `Esta página presenta desarrollo visual conceptual para ${series}. Las novelas son obras inéditas en desarrollo y no se ha producido ni encargado ninguna adaptación televisiva o cinematográfica.`
  });

  derivedText.it = cloneTextForLanguage("it", {
    enterNovels: "Entra nei romanzi",
    presents: `${author} presenta`,
    heroSubtitle: "Una serie originale premium di fantasy politico e bellico",
    tagline: "Guerra attraverso i sistemi. Potere attraverso il silenzio.",
    homeIntro: "Una fantasy politico-bellica in cinque libri sulla legittimità, la memoria, il cibo, i registri, la profezia e il costo del governo.",
    homeHook: `${series} è una serie fantasy politica epica per adulti di ${author}, costruita intorno a potere, legittimità, profezia, registri, logistica, successione reale e collasso istituzionale.`,
    novelsTitle: "I romanzi",
    novelsIntro: "Tre libri di pressione, eredità e collasso istituzionale; fantasy politica e bellica premium in cui il potere passa per consigli, registri e legittimità sepolta.",
    books: [
      { ordinal: `Libro uno di ${series}`, title: "THE STILL AND THE BURNING", paragraphs: ["L'isola è sopravvissuta controllando ciò che il suo popolo poteva ricordare.", "Per trent'anni Aurelia è vissuta tra il vulcano e il mare. Mor Vallas governa con legge, registri e rito; la profezia è stata accorciata e il trono protetto dal silenzio.", "Quando il mare si ferma, Adrian diventa una storia che la corte non riesce più a controllare.", "Dopo l'assassinio di King Aurelius, Marcus trasforma la notte in versione ufficiale e la procedura in lama.", "La guerra si raccoglie senza dichiarazione; poi una flotta appare all'orizzonte."], wordCount: "Conteggio parole: 115.000", rights: "Diritti e richieste", mapCaption: "Mappa operativa — Libro I" },
      { ordinal: `Libro due di ${series}`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["Oltre il mare, la guerra inizia prima che le navi si muovano.", "A Kaishō, King Shen ricostruisce una flotta e il diritto di tornare all'isola che spezzò Marya.", "Mai va a Mehrakan per ottenere fondi da Darya senza consegnare sovranità; Azadeh legge la trappola nei sigilli e nei documenti.", "Arvand e Babak trasformano la procedura in arma, mentre Kaito e Akira feriscono Mai con dottrina e reputazione.", "L'accordo viene conquistato nel sangue. La flotta salpa, e il continente si piega sotto altre mani."], wordCount: "Conteggio parole: circa 112.000", rights: "Diritti e richieste", mapCaption: "Mappa di pianificazione strategica — Libro II" },
      { ordinal: `Libro tre di ${series}`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["Il mare non separa più ciò che è stato rimandato.", "La flotta Maryan arriva all'alba, ma Mai non sbarca; il suo silenzio diventa pressione visibile.", "A Greyhook, Adrian costruisce una resistenza con prove contro la versione di Marcus sulla morte di King Aurelius.", "Quando Elyanna viene presa, il salvataggio diventa guerra politica, e Varric avanza verso la camera sigillata nel monte.", "Il Cuore sale, Marcus cade per i sistemi che lo tradiscono dall'interno, e la verità emerge senza che l'autorità abbia ancora forma."], wordCount: "Conteggio parole: 120.000", rights: "Diritti e richieste", mapCaption: "Mappa della campagna attiva — Libro III" }
    ],
    charactersTitle: "Personaggi",
    charactersIntro: "Una galleria di sovrani, sopravvissuti, tattici e strumenti silenziosi del cambiamento.",
    characterFallback: "{name} è una figura chiave in una lotta per potere, memoria, lealtà e guerra.",
    illustrationsTitle: "Prototipazione visiva",
    illustrationsDisclaimer: `Questa pagina presenta sviluppo visivo concettuale per ${series}. I romanzi sono opere inedite in sviluppo e non esiste alcun adattamento televisivo o cinematografico prodotto o commissionato.`
  });

  derivedText.pt = cloneTextForLanguage("pt", {
    enterNovels: "Entrar nos romances",
    presents: `${author} apresenta`,
    heroSubtitle: "Uma série original premium de fantasia política de guerra",
    tagline: "Guerra pelos sistemas. Poder pelo silêncio.",
    homeIntro: "Uma fantasia política de guerra em cinco livros sobre legitimidade, memória, alimento, registros, profecia e o custo de governar.",
    homeHook: `${series} é uma série de fantasia política épica adulta de ${author}, construída em torno de poder, legitimidade, profecia, registros, logística, sucessão real e colapso institucional.`,
    novelsTitle: "Os romances",
    novelsIntro: "Três livros de pressão, herança e colapso institucional; fantasia política de guerra premium em que o poder se move por conselhos, registros e legitimidade enterrada.",
    books: [
      { ordinal: `Livro um de ${series}`, title: "THE STILL AND THE BURNING", paragraphs: ["A ilha sobreviveu controlando o que seu povo podia lembrar.", "Por trinta anos Aurelia viveu entre o vulcão e o mar. Mor Vallas governa por lei, registro e ritual; a profecia foi encurtada e o trono protegido pelo silêncio.", "Quando o mar fica imóvel, Adrian se torna uma história que a corte não consegue controlar.", "Depois do assassinato de King Aurelius, Marcus transforma a noite em versão oficial e o procedimento em lâmina.", "A guerra se reúne sem declaração; então uma frota surge no horizonte."], wordCount: "Contagem de palavras: 115.000", rights: "Direitos e consultas", mapCaption: "Mapa operacional — Livro I" },
      { ordinal: `Livro dois de ${series}`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["Do outro lado do mar, a guerra começa antes que os navios se movam.", "Em Kaishō, King Shen reconstrói uma frota e o direito de voltar à ilha que quebrou Marya.", "Mai vai a Mehrakan buscar financiamento de Darya sem entregar soberania; Azadeh lê a armadilha em selos e documentos.", "Arvand e Babak transformam procedimento em arma, enquanto Kaito e Akira ferem Mai com doutrina e reputação.", "O acordo é conquistado em sangue. A frota parte, e o continente se dobra sob outras mãos."], wordCount: "Contagem de palavras: cerca de 112.000", rights: "Direitos e consultas", mapCaption: "Mapa de planejamento estratégico — Livro II" },
      { ordinal: `Livro três de ${series}`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["O mar já não separa o que foi adiado.", "A frota Maryan chega ao amanhecer, mas Mai não desembarca; seu silêncio se torna pressão visível.", "Em Greyhook, Adrian constrói uma resistência com provas contra a versão de Marcus sobre a morte de King Aurelius.", "Quando Elyanna é tomada, o resgate vira guerra política, e Varric avança para a câmara selada da montanha.", "O Coração se ergue, Marcus cai pelos sistemas que o traem por dentro, e a verdade emerge sem que a autoridade tenha encontrado forma."], wordCount: "Contagem de palavras: 120.000", rights: "Direitos e consultas", mapCaption: "Mapa de campanha ativa — Livro III" }
    ],
    charactersTitle: "Personagens",
    charactersIntro: "Uma galeria de governantes, sobreviventes, estrategistas e instrumentos silenciosos de mudança.",
    characterFallback: "{name} é uma figura-chave em uma luta por poder, memória, lealdade e guerra.",
    illustrationsTitle: "Prototipagem visual",
    illustrationsDisclaimer: `Esta página apresenta desenvolvimento visual conceitual para ${series}. Os romances são obras inéditas em desenvolvimento e nenhuma adaptação televisiva ou cinematográfica foi produzida ou encomendada.`
  });

  derivedText.tr = cloneTextForLanguage("tr", {
    enterNovels: "Romanlara gir",
    presents: `${author} sunar`,
    heroSubtitle: "Premium özgün politik savaş fantazisi serisi",
    tagline: "Sistemlerle savaş. Sessizlikle iktidar.",
    homeIntro: "Meşruiyet, hafıza, erzak, kayıtlar, kehanet ve yönetmenin bedeli üzerine beş kitaplık bir politik savaş fantazisi.",
    homeHook: `${series}, ${author} tarafından yazılmış, iktidar, meşruiyet, kehanet, kayıtlar, lojistik, kraliyet ardıllığı ve kurumsal çöküş etrafında örülen yetişkin bir epik politik savaş fantazisidir.`,
    novelsTitle: "Romanlar",
    novelsIntro: "Baskı, miras ve kurumsal çöküş üzerine üç kitap; gücün ordulardan önce meclisler, kayıtlar ve gömülü meşruiyet üzerinden aktığı premium politik savaş fantazisi.",
    books: [
      { ordinal: `${series} birinci kitap`, title: "THE STILL AND THE BURNING", paragraphs: ["Ada, halkının neyi hatırlayabileceğini denetleyerek hayatta kaldı.", "Aurelia otuz yıl boyunca volkanla deniz arasında yaşadı. Mor Vallas yasa, kayıt ve ritüelle hükmeder; kehanet kısaltılmış, taht sessizlikle korunmuştur.", "Deniz durduğunda Adrian sarayın kontrol edemediği bir hikâyeye dönüşür.", "King Aurelius öldürüldükten sonra Marcus geceyi resmi anlatıya, usulü de bir bıçağa çevirir.", "Savaş ilan beklemeden toplanır; sonra ufukta bir filo belirir."], wordCount: "Kelime sayısı: 115.000", rights: "Haklar ve sorular", mapCaption: "Operasyon haritası — Kitap I" },
      { ordinal: `${series} ikinci kitap`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["Denizin ötesinde savaş, gemiler hareket etmeden başlar.", "Kaishō'da King Shen bir filoyu ve Marya'yı kıran adaya dönme hakkını yeniden kurar.", "Mai, Darya desteğini egemenlik kaybetmeden almak için Mehrakan'a gider; Azadeh tuzağı mühürlerde ve belgelerde okur.", "Arvand ile Babak usulü silaha çevirirken Kaito ve Akira, Mai'yi doktrin ve itibar üzerinden yaralar.", "Antlaşma kanla kazanılır. Filo yola çıkar, kıta ise başka ellerin altında bükülür."], wordCount: "Kelime sayısı: yaklaşık 112.000", rights: "Haklar ve sorular", mapCaption: "Stratejik planlama haritası — Kitap II" },
      { ordinal: `${series} üçüncü kitap`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["Deniz artık ertelenmiş olanı ayırmaz.", "Maryan filosu şafakta varır ama Mai karaya çıkmaz; sessizliği adanın üstünde görünen bir baskıya dönüşür.", "Greyhook'ta Adrian, Marcus'un King Aurelius'un ölümünü çarpıttığını gösteren kanıtlarla bir direniş kurar.", "Elyanna alındığında kurtarma politik savaşa dönüşür, Varric ise dağın mühürlü odasına ilerler.", "Kalp yükselir, Marcus onu içeriden terk eden sistemler yüzünden düşer, gerçek ortaya çıkar ama otorite henüz biçimini bulamaz."], wordCount: "Kelime sayısı: 120.000", rights: "Haklar ve sorular", mapCaption: "Aktif harekât haritası — Kitap III" }
    ],
    charactersTitle: "Karakterler",
    charactersIntro: "Hükümdarlar, hayatta kalanlar, stratejistler ve değişimin sessiz araçlarından oluşan bir galeri.",
    characterFallback: "{name}, güç, hafıza, sadakat ve savaş mücadelesinde kilit bir figürdür.",
    illustrationsTitle: "Görsel prototipleme",
    illustrationsDisclaimer: `Bu sayfa ${series} için kavramsal görsel geliştirmeyi sunar. Romanlar yayımlanmamış geliştirme aşamasındaki eserlerdir; televizyon veya film uyarlaması üretilmiş ya da onaylanmış değildir.`
  });

  derivedText.ja = cloneTextForLanguage("ja", {
    enterNovels: "小説へ入る",
    presents: `${author} 提供`,
    heroSubtitle: "大人のための重厚な政治戦争ファンタジー",
    tagline: "制度が戦争を動かし、沈黙が権力を動かす。",
    homeIntro: "正統性、記憶、食糧、記録、予言、統治の代償をめぐる全五巻の政治戦争ファンタジー。",
    homeHook: `${series} は、${author} による大人向けの叙事的政治戦争ファンタジーです。権力、正統性、予言、帳簿、物流、王位継承、制度崩壊を軸に展開します。`,
    novelsTitle: "小説",
    novelsIntro: "圧力、継承、制度崩壊を描く三冊。軍が動く前に、評議会、記録、埋もれた正統性を通じて権力が動く重厚な政治戦争ファンタジー。",
    books: [
      { ordinal: `${series} 第1巻`, title: "THE STILL AND THE BURNING", paragraphs: ["島は、人々が何を記憶してよいかを支配することで生き延びてきた。", "Aurelia は三十年、火山と海のあいだに閉ざされてきた。Mor Vallas は法、記録、儀式によって支配し、予言は削られ、玉座は沈黙で守られた。", "海が止まると、Tyrellos の王血を引く鍛冶 Adrian は、宮廷が制御できない物語へ変わっていく。", "King Aurelius の殺害後、Marcus は夜を公式記録へ変え、手続きと食糧を刃にする。", "宣戦を待たず戦争は集まり、やがて水平線に艦隊が現れる。"], wordCount: "語数: 115,000語", rights: "権利・問い合わせ", mapCaption: "作戦地図 — 第I巻" },
      { ordinal: `${series} 第2巻`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["海の向こうでは、船が動く前に戦争が始まる。", "Kaishō で King Shen は艦隊と、Marya を砕いた島へ戻る権利を再建している。", "Mai は主権を失わず Darya の資金を得るため Mehrakan へ向かう。Azadeh は印章と文書の中に罠を読む。", "Arvand と Babak は手続きを武器にし、Kaito と Akira は評判と時機で Mai を傷つける。", "協定は血の中で勝ち取られ、艦隊はついに出る。だが大陸は別の手に曲げられ始める。"], wordCount: "語数: 約112,000語", rights: "権利・問い合わせ", mapCaption: "戦略計画図 — 第II巻" },
      { ordinal: `${series} 第3巻`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["海は、先送りされたものをもはや隔てない。", "Maryan 艦隊は夜明けに現れるが、Mai は上陸しない。その沈黙が島全体への圧力となる。", "Greyhook で Adrian は、Marcus が King Aurelius の死を偽造した証拠を軸に抵抗の形を作る。", "Elyanna が奪われると救出は政治戦争となり、Varric は山の封印された部屋へ進む。", "心臓が昇り、Marcus は内側から裏切る制度によって倒れる。真実は現れたが、権威はまだ形を得ていない。"], wordCount: "語数: 120,000語", rights: "権利・問い合わせ", mapCaption: "進行中の戦役図 — 第III巻" }
    ],
    charactersTitle: "登場人物",
    charactersIntro: "支配者、生存者、戦術家、そして変化をもたらす静かな器たち。",
    characterFallback: "{name} は、権力、記憶、忠誠、戦争をめぐる争いの重要人物です。",
    illustrationsTitle: "ビジュアル・プロトタイピング",
    illustrationsDisclaimer: `このページは ${series} の概念的なビジュアル開発を示します。小説は未刊行の開発中作品であり、テレビまたは映画化は制作・委託されていません。`
  });

  derivedText["zh-cn"] = cloneTextForLanguage("zh-cn", {
    enterNovels: "进入小说",
    presents: `${author} 呈现`,
    heroSubtitle: "一部高级原创成人政治战争幻想系列",
    tagline: "战争由制度推动。权力由沉默推动。",
    homeIntro: "一部五卷政治战争幻想，关于合法性、记忆、粮食、档案、预言与统治的代价；战争先在账册中开始，才抵达刀剑。",
    homeHook: `${series} 是 ${author} 创作的成人史诗政治战争幻想系列，围绕权力、合法性、预言、账册、后勤、王位继承与制度崩塌展开。`,
    novelsTitle: "小说",
    novelsIntro: "三本关于压力、继承与制度崩塌的作品；在军队行进之前，权力已通过议会、账册与被埋藏的合法性流动。",
    books: [
      { ordinal: `${series} 第一部`, title: "THE STILL AND THE BURNING", paragraphs: ["这座岛通过控制人民被允许记住的事而幸存。", "三十年来，Aurelia 夹在火山与大海之间。Mor Vallas 以法律、档案与仪式统治；预言被删短，王座由沉默守护。", "当海面静止，Tyrellos 的王血铁匠 Adrian 成为宫廷无法控制的故事。", "King Aurelius 被杀后，Marcus 将黑夜改写为官方叙述，把食物、通行和程序变成武器。", "战争不等宣告便聚集；随后，一支舰队出现在地平线上。"], wordCount: "字数：115,000词", rights: "版权与咨询", mapCaption: "行动地图 — 第一部" },
      { ordinal: `${series} 第二部`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["海的另一端，战争在船只移动之前已经开始。", "在 Kaishō，King Shen 重建的不只是舰队，还有返回那座击碎 Marya 的岛的权利。", "Mai 前往 Mehrakan 寻求 Darya 资金，却不能交出主权；Azadeh 在印章与文件中读出陷阱。", "Arvand 与 Babak 把程序变成武器，Kaito 与 Akira 则用教条、名声和时机伤害 Mai。", "协议在血中取得。舰队终于出航，而大陆正在另一只手下弯折。"], wordCount: "字数：约112,000词", rights: "版权与咨询", mapCaption: "战略规划图 — 第二部" },
      { ordinal: `${series} 第三部`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["海不再隔开被拖延的一切。", "Maryan 舰队在黎明抵达，但 Mai 没有登陆；她的沉默成为压向全岛的可见力量。", "在 Greyhook，Adrian 以 Marcus 伪造 King Aurelius 之死的证据建立抵抗。", "Elyanna 被夺走时，营救成为政治战争，Varric 则走向山中封闭的密室。", "心脏升起，Marcus 被从内部背叛他的制度推倒；真相浮现，但权威尚未找到形状。"], wordCount: "字数：120,000词", rights: "版权与咨询", mapCaption: "进行中的战役图 — 第三部" }
    ],
    charactersTitle: "人物",
    charactersIntro: "统治者、幸存者、战术家与静默改变者的画廊。",
    characterFallback: "{name} 是围绕权力、记忆、忠诚与战争的关键人物。",
    illustrationsTitle: "视觉原型",
    illustrationsDisclaimer: `本页展示 ${series} 的概念视觉开发。小说为未出版的开发中作品，尚未制作或委托任何电视或电影改编。`
  });

  derivedText.hi = cloneTextForLanguage("hi", {
    enterNovels: "उपन्यासों में प्रवेश करें",
    presents: `${author} प्रस्तुत करते हैं`,
    heroSubtitle: "एक प्रीमियम मौलिक वयस्क राजनीतिक युद्ध फैंटेसी श्रृंखला",
    tagline: "प्रणालियों से युद्ध। मौन से शक्ति।",
    homeIntro: "वैधता, स्मृति, भोजन, अभिलेख, भविष्यवाणी और शासन की कीमत पर आधारित पाँच पुस्तकों की राजनीतिक युद्ध फैंटेसी।",
    homeHook: `${series}, ${author} की वयस्क महाकाव्यात्मक राजनीतिक युद्ध फैंटेसी श्रृंखला है, जो शक्ति, वैधता, भविष्यवाणी, अभिलेख, रसद, राजकीय उत्तराधिकार और संस्थागत पतन के इर्द-गिर्द बनी है।`,
    novelsTitle: "उपन्यास",
    novelsIntro: "दबाव, विरासत और संस्थागत पतन की तीन पुस्तकें; जहाँ सेनाओं से पहले शक्ति परिषदों, अभिलेखों और दबी हुई वैधता से चलती है।",
    books: [
      { ordinal: `${series} की पहली पुस्तक`, title: "THE STILL AND THE BURNING", paragraphs: ["द्वीप इसलिए बचा रहा क्योंकि उसने नियंत्रित किया कि उसके लोग क्या याद रख सकते हैं।", "तीस वर्षों से Aurelia पर्वत और समुद्र के बीच जी रहा है। Mor Vallas कानून, अभिलेख और अनुष्ठान से शासन करता है; भविष्यवाणी काटी गई और सिंहासन को मौन ने बचाया।", "जब समुद्र स्थिर हो जाता है, Tyrellos का राजवंशी लोहार Adrian दरबार के नियंत्रण से बाहर कहानी बन जाता है।", "King Aurelius की हत्या के बाद Marcus रात को सरकारी कथा बना देता है और प्रक्रिया को हथियार।", "युद्ध घोषणा के बिना इकट्ठा होता है; फिर क्षितिज पर एक बेड़ा दिखाई देता है।"], wordCount: "शब्द संख्या: 115,000", rights: "अधिकार व पूछताछ", mapCaption: "संचालन मानचित्र — पुस्तक I" },
      { ordinal: `${series} की दूसरी पुस्तक`, title: "THE EMPIRE OF LEDGERS", paragraphs: ["समुद्र के पार युद्ध जहाज़ों के चलने से पहले शुरू होता है।", "Kaishō में King Shen एक बेड़ा और उस द्वीप पर लौटने का अधिकार फिर से बना रहा है जिसने Marya को तोड़ा था।", "Mai, Darya की सहायता पाने पर भी संप्रभुता बचाने के लिए Mehrakan जाती है; Azadeh मुहरों और दस्तावेज़ों में जाल पढ़ती है।", "Arvand और Babak प्रक्रिया को हथियार बना देते हैं, जबकि Kaito और Akira प्रतिष्ठा और समय से Mai को घायल करते हैं।", "समझौता रक्त में जीता जाता है। बेड़ा रवाना होता है, और मुख्यभूमि किसी और हाथ के नीचे झुकती है।"], wordCount: "शब्द संख्या: लगभग 112,000", rights: "अधिकार व पूछताछ", mapCaption: "रणनीतिक योजना मानचित्र — पुस्तक II" },
      { ordinal: `${series} की तीसरी पुस्तक`, title: "WHAT THE MOUNTAIN KEPT", paragraphs: ["समुद्र अब टाले गए सत्य को अलग नहीं रखता।", "Maryan बेड़ा भोर में आता है, पर Mai उतरती नहीं; उसका मौन पूरे द्वीप पर दबाव बन जाता है।", "Greyhook में Adrian उन प्रमाणों से प्रतिरोध बनाता है कि Marcus ने King Aurelius की मृत्यु का वृत्तांत गढ़ा था।", "Elyanna के पकड़े जाने पर बचाव राजनीतिक युद्ध बन जाता है, और Varric पर्वत के बंद कक्ष की ओर बढ़ता है।", "हृदय उठता है, Marcus उन प्रणालियों से गिरता है जो भीतर से उसे धोखा देती हैं, और सत्य उभरता है पर सत्ता अभी रूप नहीं पाती।"], wordCount: "शब्द संख्या: 120,000", rights: "अधिकार व पूछताछ", mapCaption: "सक्रिय अभियान मानचित्र — पुस्तक III" }
    ],
    charactersTitle: "पात्र",
    charactersIntro: "शासकों, बचे हुए लोगों, रणनीतिकारों और परिवर्तन के मौन साधनों की गैलरी।",
    characterFallback: "{name} शक्ति, स्मृति, निष्ठा और युद्ध के संघर्ष में एक प्रमुख पात्र है।",
    illustrationsTitle: "दृश्य प्रोटोटाइप",
    illustrationsDisclaimer: `यह पृष्ठ ${series} के लिए वैचारिक दृश्य विकास प्रस्तुत करता है। उपन्यास अप्रकाशित विकासाधीन रचनाएँ हैं और कोई टीवी या फिल्म रूपांतरण निर्मित या स्वीकृत नहीं है।`
  });

  const makeAdaptationSelectors = (copy) => [
    { selector: ".page-title", text: copy.pageTitle },
    { selector: ".adaptation-hero h2", text: copy.hero },
    { selector: ".adaptation-hero p:nth-of-type(1)", html: copy.intro },
    { selector: ".adaptation-hero p:nth-of-type(2)", text: copy.disclaimer },
    { selector: ".screen-grid .pitch-card:nth-child(1) h3", text: copy.pitch1Title },
    { selector: ".screen-grid .pitch-card:nth-child(1) p", text: copy.pitch1 },
    { selector: ".screen-grid .pitch-card:nth-child(2) h3", text: copy.pitch2Title },
    { selector: ".screen-grid .pitch-card:nth-child(2) p", text: copy.pitch2 },
    { selector: ".screen-grid .pitch-card:nth-child(3) h3", text: copy.pitch3Title },
    { selector: ".screen-grid .pitch-card:nth-child(3) p", text: copy.pitch3 },
    { selector: ".screen-grid .pitch-card:nth-child(4) h3", text: copy.pitch4Title },
    { selector: ".screen-grid .pitch-card:nth-child(4) p", text: copy.pitch4 },
    { selector: ".saga-overview h2", text: copy.seriesEngine },
    { selector: ".saga-overview p", html: copy.seriesBody },
    { selector: "#season-structure-title", text: copy.seasonStructure },
    { selector: ".season-format:nth-of-type(1)", text: copy.seasonFormat1 },
    { selector: ".season-format:nth-of-type(2)", text: copy.seasonFormat2 },
    { selector: ".season-timeline article:nth-child(1) span", text: copy.season1 },
    { selector: ".season-timeline article:nth-child(1) strong", html: `${copy.bookLabel} 1: ${book1}` },
    { selector: ".season-timeline article:nth-child(2) span", text: copy.season2 },
    { selector: ".season-timeline article:nth-child(2) strong", html: `${copy.bookLabel} 2: ${book2}` },
    { selector: ".season-timeline article:nth-child(3) span", text: copy.season3 },
    { selector: ".season-timeline article:nth-child(3) strong", html: `${copy.bookLabel} 3: ${book3}` },
    { selector: ".season-timeline article:nth-child(4) span", text: copy.season4 },
    { selector: ".season-timeline article:nth-child(4) strong", text: copy.expansionArc },
    { selector: ".season-timeline article:nth-child(5) span", text: copy.season5 },
    { selector: ".season-timeline article:nth-child(5) strong", text: copy.expansionArc },
    { selector: ".rights-positioning h2", text: copy.positioningTitle },
    { selector: ".rights-positioning p", text: copy.positioning },
    { selector: ".series-status span:nth-child(1)", text: copy.coreStatus },
    { selector: ".series-status span:nth-child(2)", text: copy.expansionStatus }
  ];

  const makeAuthorSelectors = (copy) => [
    { selector: ".author-final-title", text: copy.pageTitle },
    { selector: ".author-final-name", text: author },
    { selector: ".author-final-bio p:nth-child(1)", html: copy.bio1 },
    { selector: ".author-final-bio p:nth-child(2)", html: copy.bio2 },
    { selector: ".author-final-bio p:nth-child(3)", text: copy.bio3 },
    { selector: ".author-miniatures-heading", text: copy.miniTitle },
    { selector: ".author-miniatures-copy", html: copy.miniBody }
  ];

  const makeRightsSelectors = (copy) => [
    { selector: ".page-title", text: copy.pageTitle },
    { selector: ".shared-page-header h2", text: copy.intro },
    { selector: ".direct-inquiries:nth-of-type(1)", text: copy.direct },
    { selector: ".direct-inquiries:nth-of-type(2)", text: copy.privacy },
    { selector: ".contact-form .button", text: copy.submit }
  ];

  const sharedLocalizedPages = {
    es: {
      adaptation: {
        pageTitle: "Derechos de TV y pantalla",
        hero: "Fantasía política bélica premium para varias temporadas, construida alrededor del poder, la legitimidad, la profecía, la logística y el coste de gobernar.",
        intro: `${series} está concebida para televisión premium de largo recorrido: adulta, política, cinematográfica y movida por consecuencias.`,
        disclaimer: "Los derechos de adaptación se presentan solo para conversación. No hay serie, película, producción de pantalla, estudio vinculado ni adaptación encargada confirmados.",
        pitch1Title: "Motor político", pitch1: "El poder se mueve por consejos, registros, sistemas de alimento, reclamos sucesorios y relatos controlados antes de que se muevan los ejércitos.",
        pitch2Title: "Mundos visuales distintos", pitch2: "Isla volcánica, capital en una caldera, fuertes costeros, salas de archivo continentales, puertos reales y presión imperial de Sarkath.",
        pitch3Title: "Reparto coral", pitch3: "Un amplio elenco adulto para lealtades, traiciones, fracturas morales y desarrollo de largo alcance.",
        pitch4Title: "Escalada por temporadas", pitch4: "Cada temporada avanza la propiedad: colapso, guerra de tinta, retorno, reconstrucción y ajuste final.",
        seriesEngine: "Motor de la serie", seriesBody: `${series} es una fantasía política bélica adulta en cinco libros sobre legitimidad, memoria y el precio de reconstruir un mundo roto.`,
        seasonStructure: "Estructura de temporadas", seasonFormat1: "Cada temporada se concibe con 8 episodios de aproximadamente 50 a 60 minutos.", seasonFormat2: "La serie está estructurada para cinco temporadas, cada una con un motor dramático claro.",
        season1: "Temporada 1 — Colapso", season2: "Temporada 2 — Guerra de tinta", season3: "Temporada 3 — Retorno", season4: "Temporada 4 — Reconstrucción", season5: "Temporada 5 — Ajuste final",
        bookLabel: "Libro", expansionArc: "Arco de expansión", positioningTitle: "Posicionamiento de derechos de pantalla", positioning: "La serie está estructurada para televisión serial premium: políticamente densa, visualmente distintiva, coral y basada en consecuencias.", coreStatus: "Trilogía central: libros 1–3 completos", expansionStatus: "Arco de expansión: libros 4–5 en desarrollo"
      },
      author: {
        pageTitle: "Sobre el autor", bio1: `De día, ${author} trabaja en el complejo mundo de las finanzas, una carrera que le enseñó cómo giran realmente las ruedas silenciosas del poder y la gobernanza.`, bio2: `En sus horas tranquilas, Mustafa crea casas en miniatura detalladas. Esa misma paciencia da vida a ${series}.`, bio3: "Gran parte de su obra nació en el silencio profundo del desierto, bajo cielos nocturnos abiertos que ayudan a moldear el alma atmosférica de sus novelas.", miniTitle: "Mundos en miniatura y artesanía", miniBody: `Casas e interiores en miniatura construidos con la misma paciencia, escala y atmósfera que dan forma a ${series}.`
      },
      rights: {
        pageTitle: "Contacto / consulta de derechos", intro: "Para representación literaria, publicación, adaptación de TV o cine y contacto general.", direct: "Consultas directas: melahwal@hotmail.com", privacy: "Nota de privacidad: las consultas se envían por correo electrónico o mediante el proveedor configurado. No envíe manuscritos confidenciales, contratos ni información personal sensible.", submit: "Enviar consulta", labels: ["Nombre", "Correo electrónico", "Organización", "Tipo de consulta", "Mensaje"], options: ["Seleccione el tipo de consulta", "Representación literaria", "Consulta editorial", "Consulta de adaptación TV / cine", "Contacto general"]
      }
    },
    it: {
      adaptation: {
        pageTitle: "Diritti TV e schermo", hero: "Fantasy politica e bellica premium per più stagioni, costruita intorno a potere, legittimità, profezia, logistica e costo del governo.", intro: `${series} è pensata per una televisione premium di lunga durata: adulta, politica, cinematografica e guidata dalle conseguenze.`, disclaimer: "I diritti di adattamento sono presentati solo per discussione. Nessuna serie, film, produzione, studio o adattamento commissionato è confermato.", pitch1Title: "Motore politico", pitch1: "Il potere si muove attraverso consigli, registri, sistemi alimentari, pretese di successione e narrazioni controllate prima degli eserciti.", pitch2Title: "Mondi visivi distinti", pitch2: "Isola vulcanica, capitale nella caldera, forti costieri, archivi continentali, porti reali e pressione imperiale di Sarkath.", pitch3Title: "Cast corale", pitch3: "Un ampio cast adulto per lealtà, tradimenti, fratture morali e payoff di lungo periodo.", pitch4Title: "Escalation stagionale", pitch4: "Ogni stagione avanza: collasso, guerra d'inchiostro, ritorno, ricostruzione e resa dei conti.", seriesEngine: "Motore della serie", seriesBody: `${series} è una fantasy politica e bellica per adulti in cinque libri sulla legittimità, la memoria e il prezzo di ricostruire un mondo spezzato.`, seasonStructure: "Struttura stagionale", seasonFormat1: "Ogni stagione è pensata in 8 episodi da circa 50–60 minuti.", seasonFormat2: "La serie è strutturata per cinque stagioni, ciascuna con un motore drammatico chiaro.", season1: "Stagione 1 — Collasso", season2: "Stagione 2 — Guerra d'inchiostro", season3: "Stagione 3 — Ritorno", season4: "Stagione 4 — Ricostruzione", season5: "Stagione 5 — Resa dei conti", bookLabel: "Libro", expansionArc: "Arco di espansione", positioningTitle: "Posizionamento dei diritti schermo", positioning: "La serie è strutturata per televisione seriale premium: densa politicamente, distinta visivamente, corale e fondata sulle conseguenze.", coreStatus: "Trilogia centrale: libri 1–3 completi", expansionStatus: "Arco di espansione: libri 4–5 in sviluppo"
      },
      author: { pageTitle: "Sull'autore", bio1: `Di giorno, ${author} lavora nel mondo complesso della finanza, una carriera che gli ha insegnato come girano davvero gli ingranaggi silenziosi del potere.`, bio2: `Nelle ore tranquille, Mustafa costruisce case in miniatura dettagliate. La stessa pazienza dà vita a ${series}.`, bio3: "Molto del suo lavoro è nato nel profondo silenzio del deserto, sotto cieli notturni aperti.", miniTitle: "Mondi in miniatura e artigianato", miniBody: `Case e interni in miniatura creati con la stessa pazienza, scala e atmosfera che plasmano ${series}.` },
      rights: { pageTitle: "Contatto / richiesta diritti", intro: "Per rappresentanza letteraria, editoria, adattamento TV o cinema e contatto generale.", direct: "Richieste dirette: melahwal@hotmail.com", privacy: "Nota sulla privacy: le richieste vengono inviate via e-mail o tramite il provider configurato. Non inviare manoscritti, contratti o dati personali sensibili.", submit: "Invia richiesta", labels: ["Nome", "Email", "Organizzazione", "Tipo di richiesta", "Messaggio"], options: ["Seleziona tipo di richiesta", "Rappresentanza letteraria", "Richiesta editoriale", "Richiesta adattamento TV / film", "Contatto generale"] }
    },
    pt: {
      adaptation: {
        pageTitle: "Direitos de TV e tela", hero: "Fantasia política de guerra premium para várias temporadas, construída em torno de poder, legitimidade, profecia, logística e custo de governar.", intro: `${series} foi concebida para televisão premium de longa duração: adulta, política, cinematográfica e guiada por consequências.`, disclaimer: "Os direitos de adaptação são apresentados apenas para discussão. Nenhuma série, filme, produção, estúdio ou adaptação encomendada está confirmado.", pitch1Title: "Motor político", pitch1: "O poder se move por conselhos, registros, sistemas alimentares, sucessão e narrativas controladas antes dos exércitos.", pitch2Title: "Mundos visuais distintos", pitch2: "Ilha vulcânica, capital em caldeira, fortes costeiros, salas de registros continentais, portos reais e pressão imperial de Sarkath.", pitch3Title: "Elenco coral", pitch3: "Um grande elenco adulto para lealdade, traição, fratura moral e desenvolvimento de longo prazo.", pitch4Title: "Escalada por temporadas", pitch4: "Cada temporada avança: colapso, guerra de tinta, retorno, reconstrução e acerto final.", seriesEngine: "Motor da série", seriesBody: `${series} é uma fantasia política de guerra adulta em cinco livros sobre legitimidade, memória e o preço de reconstruir um mundo quebrado.`, seasonStructure: "Estrutura das temporadas", seasonFormat1: "Cada temporada é imaginada com 8 episódios de aproximadamente 50–60 minutos.", seasonFormat2: "A série é estruturada para cinco temporadas, cada uma com motor dramático claro.", season1: "Temporada 1 — Colapso", season2: "Temporada 2 — Guerra de tinta", season3: "Temporada 3 — Retorno", season4: "Temporada 4 — Reconstrução", season5: "Temporada 5 — Acerto final", bookLabel: "Livro", expansionArc: "Arco de expansão", positioningTitle: "Posicionamento dos direitos de tela", positioning: "A série é estruturada para televisão serial premium: politicamente densa, visualmente distinta, coral e baseada em consequências.", coreStatus: "Trilogia central: livros 1–3 completos", expansionStatus: "Arco de expansão: livros 4–5 em desenvolvimento"
      },
      author: { pageTitle: "Sobre o autor", bio1: `De dia, ${author} trabalha no complexo mundo das finanças, uma carreira que lhe ensinou como as rodas silenciosas do poder realmente giram.`, bio2: `Nas horas quietas, Mustafa cria casas em miniatura detalhadas. A mesma paciência dá vida a ${series}.`, bio3: "Grande parte de seu trabalho nasceu no silêncio profundo do deserto, sob o céu noturno aberto.", miniTitle: "Mundos em miniatura e artesanato", miniBody: `Casas e interiores em miniatura construídos com a mesma paciência, escala e atmosfera que moldam ${series}.` },
      rights: { pageTitle: "Contato / consulta de direitos", intro: "Para representação literária, publicação, adaptação de TV ou cinema e contato geral.", direct: "Consultas diretas: melahwal@hotmail.com", privacy: "Nota de privacidade: as consultas são enviadas por e-mail ou pelo provedor configurado. Não envie manuscritos, contratos ou dados pessoais sensíveis.", submit: "Enviar consulta", labels: ["Nome", "Email", "Organização", "Tipo de consulta", "Mensagem"], options: ["Selecione o tipo de consulta", "Representação literária", "Consulta editorial", "Consulta de adaptação TV / filme", "Contato geral"] }
    },
    tr: {
      adaptation: {
        pageTitle: "TV ve ekran hakları", hero: "İktidar, meşruiyet, kehanet, lojistik ve yönetmenin bedeli etrafında kurulan çok sezonluk premium politik savaş fantazisi.", intro: `${series}, uzun soluklu premium televizyon için tasarlanmıştır: yetişkin, politik, sinematik ve sonuçların ağırlığıyla ilerleyen.`, disclaimer: "Uyarlama hakları yalnızca görüşme amacıyla sunulmuştur. Onaylanmış dizi, film, ekran prodüksiyonu, stüdyo bağlantısı veya sipariş uyarlama yoktur.", pitch1Title: "Politik motor", pitch1: "Güç, ordulardan önce meclisler, kayıtlar, gıda sistemleri, ardıllık iddiaları ve kontrollü anlatılarla hareket eder.", pitch2Title: "Ayrı görsel dünyalar", pitch2: "Volkanik ada, kaldera başkenti, kıyı kaleleri, kıta kayıt salonları, kraliyet limanları ve Sarkath'ın imparatorluk baskısı.", pitch3Title: "Ensemble kadro", pitch3: "Katmanlı sadakat, ihanet, ahlaki kırılma ve uzun soluklu karakter karşılığı için geniş yetişkin kadro.", pitch4Title: "Sezon yükselişi", pitch4: "Her sezon mülkü ilerletir: çöküş, mürekkep savaşı, dönüş, yeniden inşa ve hesaplaşma.", seriesEngine: "Seri motoru", seriesBody: `${series}, meşruiyet, hafıza ve kırılmış bir dünyayı yeniden kurmanın bedeli üzerine beş kitaplık yetişkin politik savaş fantazisidir.`, seasonStructure: "Sezon yapısı", seasonFormat1: "Her sezon yaklaşık 50–60 dakikalık 8 bölüm olarak tasarlanır.", seasonFormat2: "Seri beş sezonluk uyarlama için yapılandırılmıştır; her sezonun net bir dramatik motoru vardır.", season1: "Sezon 1 — Çöküş", season2: "Sezon 2 — Mürekkep savaşı", season3: "Sezon 3 — Dönüş", season4: "Sezon 4 — Yeniden inşa", season5: "Sezon 5 — Hesaplaşma", bookLabel: "Kitap", expansionArc: "Genişleme arkı", positioningTitle: "Ekran hakları konumu", positioning: "Seri premium seri televizyon için yapılandırılmıştır: politik yoğun, görsel olarak ayrı, ensemble odaklı ve sonuçlar üzerine kurulu.", coreStatus: "Ana üçleme: 1–3. kitaplar tamamlandı", expansionStatus: "Genişleme arkı: 4–5. kitaplar geliştirme aşamasında"
      },
      author: { pageTitle: "Yazar hakkında", bio1: `${author} gündüzleri finansın karmaşık dünyasında çalışır; bu kariyer ona iktidar ve yönetişimin sessiz çarklarının nasıl döndüğünü öğretmiştir.`, bio2: `Sessiz saatlerinde Mustafa ayrıntılı minyatür evler yapar. Aynı sabır ${series}'a hayat verir.`, bio3: "Eserlerinin çoğu çölün derin sessizliğinde, açık gece göğünün altında doğmuştur.", miniTitle: "Minyatür dünyalar ve zanaat", miniBody: `${series}'ı şekillendiren sabır, ölçek ve atmosferle yapılan ayrıntılı minyatür evler ve iç mekânlar.` },
      rights: { pageTitle: "İletişim / haklar başvurusu", intro: "Edebi temsil, yayıncılık, TV veya film uyarlaması ve genel iletişim için.", direct: "Doğrudan başvurular: melahwal@hotmail.com", privacy: "Gizlilik notu: Başvurular e-posta veya yapılandırılmış form sağlayıcısı üzerinden gönderilir. Gizli el yazmaları, sözleşmeler veya hassas kişisel bilgiler göndermeyin.", submit: "Başvuru gönder", labels: ["Ad", "E-posta", "Kuruluş", "Başvuru türü", "Mesaj"], options: ["Başvuru türünü seç", "Edebi temsil", "Yayıncılık başvurusu", "TV / film uyarlaması başvurusu", "Genel iletişim"] }
    },
    ja: {
      adaptation: {
        pageTitle: "TV・映像化権", hero: "権力、正統性、予言、物流、統治の代償を軸にした複数シーズン向けの重厚な政治戦争ファンタジー。", intro: `${series} は、長編プレミアムテレビに適した大人向けで政治的、映像的、結果重視の物語として設計されています。`, disclaimer: "映像化権は協議のために提示されています。テレビシリーズ、映画、制作、スタジオ提携、委託された映像化はいずれも確認されていません。", pitch1Title: "政治的エンジン", pitch1: "軍が動く前に、評議会、記録、食糧制度、継承権、管理された物語が権力を動かします。", pitch2Title: "独自の映像世界", pitch2: "火山島、カルデラの都、沿岸砦、大陸の記録殿、王港、そして Sarkath の帝国的圧力。", pitch3Title: "群像キャスト", pitch3: "忠誠、裏切り、道徳的亀裂、長期的な人物の結実に耐える大人の群像。", pitch4Title: "シーズンごとの高まり", pitch4: "崩壊、インクの戦争、帰還、再建、最後の清算へと各シーズンが進みます。", seriesEngine: "シリーズの核", seriesBody: `${series} は、正統性、記憶、壊れた世界を再建する代償を描く全五巻の大人向け政治戦争ファンタジーです。`, seasonStructure: "シーズン構成", seasonFormat1: "各シーズンは約50〜60分の8話構成を想定しています。", seasonFormat2: "五シーズン構成で、それぞれ明確なドラマの核を持ちます。", season1: "シーズン1 — 崩壊", season2: "シーズン2 — インクの戦争", season3: "シーズン3 — 帰還", season4: "シーズン4 — 再建", season5: "シーズン5 — 清算", bookLabel: "第", expansionArc: "拡張篇", positioningTitle: "映像化権の位置づけ", positioning: "政治的に濃密で、視覚的に明確、群像劇として結果に基づくプレミアム連続テレビ向けの構造です。", coreStatus: "中核三部作: 第1〜3巻完成", expansionStatus: "拡張篇: 第4〜5巻開発中"
      },
      author: { pageTitle: "著者について", bio1: `${author} は日中、複雑な金融の世界で働き、権力と統治の静かな歯車が実際にどう回るかを学びました。`, bio2: `静かな時間には、Mustafa は精密なミニチュアハウスを制作します。同じ忍耐が ${series} に息を吹き込みます。`, bio3: "作品の多くは、開けた夜空の下、砂漠の深い静けさの中で生まれました。", miniTitle: "ミニチュア世界と手仕事", miniBody: `${series} を形づくるのと同じ忍耐、尺度、空気で作られたミニチュアの家と室内。` },
      rights: { pageTitle: "連絡 / 権利問い合わせ", intro: "文芸代理、出版、TV・映画化、一般連絡について。", direct: "直接の問い合わせ: melahwal@hotmail.com", privacy: "プライバシー注記: 問い合わせはメールまたは設定済みフォーム経由で送信されます。機密原稿、契約書、機微な個人情報は送らないでください。", submit: "問い合わせを送信", labels: ["氏名", "メール", "組織", "問い合わせ種別", "メッセージ"], options: ["問い合わせ種別を選択", "文芸代理", "出版問い合わせ", "TV / 映画化問い合わせ", "一般連絡"] }
    },
    "zh-cn": {
      adaptation: {
        pageTitle: "电视与影视版权", hero: "围绕权力、合法性、预言、后勤与统治代价构建的多季高级政治战争幻想。", intro: `${series} 为长篇高级电视叙事而设计：成人、政治、电影感，并由后果推动。`, disclaimer: "改编权仅供讨论。尚无确认的电视剧、电影、影视制作、工作室绑定或委托改编。", pitch1Title: "政治引擎", pitch1: "在军队移动之前，权力已通过议会、档案、粮食系统、继承主张和受控叙事流动。", pitch2Title: "鲜明视觉世界", pitch2: "火山岛、火山口都城、海岸堡垒、大陆档案厅、王家港口以及 Sarkath 的帝国压力。", pitch3Title: "群像角色", pitch3: "庞大的成人群像，承载层层忠诚、背叛、道德断裂与长期人物回报。", pitch4Title: "季节升级", pitch4: "每一季推进：崩塌、墨水之战、归来、重建与最终清算。", seriesEngine: "系列引擎", seriesBody: `${series} 是五卷成人政治战争幻想，关于合法性、记忆以及重建破碎世界的代价。`, seasonStructure: "季节结构", seasonFormat1: "每季设想为8集，每集约50至60分钟。", seasonFormat2: "系列按五季改编结构设计，每季都有清晰的戏剧引擎。", season1: "第一季 — 崩塌", season2: "第二季 — 墨水之战", season3: "第三季 — 归来", season4: "第四季 — 重建", season5: "第五季 — 清算", bookLabel: "第", expansionArc: "扩展篇章", positioningTitle: "影视版权定位", positioning: "本系列适合高级连续剧：政治密度高、视觉鲜明、群像驱动，并建立在后果而非单纯奇观之上。", coreStatus: "核心三部曲：第1–3部完成", expansionStatus: "扩展篇章：第4–5部开发中"
      },
      author: { pageTitle: "关于作者", bio1: `${author} 白天从事复杂的金融工作，这让他理解权力与治理的静默齿轮如何真正运转。`, bio2: `在安静时刻，Mustafa 制作精细的微缩房屋。同样的耐心也赋予 ${series} 生命。`, bio3: "他的许多作品诞生于沙漠深处的寂静，在开阔夜空下形成小说的气候与灵魂。", miniTitle: "微缩世界与手工艺", miniBody: `以塑造 ${series} 的同样耐心、尺度与氛围建成的微缩房屋和室内空间。` },
      rights: { pageTitle: "联系 / 版权咨询", intro: "用于文学代理、出版、电视或电影改编以及一般联系。", direct: "直接咨询: melahwal@hotmail.com", privacy: "隐私说明：咨询将通过电子邮件或配置的表单服务发送。请勿通过此表单发送保密手稿、合同或敏感个人信息。", submit: "发送咨询", labels: ["姓名", "电子邮件", "机构", "咨询类型", "留言"], options: ["选择咨询类型", "文学代理", "出版咨询", "电视 / 电影改编咨询", "一般联系"] }
    },
    hi: {
      adaptation: {
        pageTitle: "टीवी और स्क्रीन अधिकार", hero: "शक्ति, वैधता, भविष्यवाणी, रसद और शासन की कीमत पर आधारित बहु-सीज़न प्रीमियम राजनीतिक युद्ध फैंटेसी।", intro: `${series} लंबी प्रीमियम टेलीविज़न कथा के लिए बनाई गई है: वयस्क, राजनीतिक, सिनेमाई और परिणामों से संचालित।`, disclaimer: "रूपांतरण अधिकार केवल चर्चा के लिए प्रस्तुत हैं। कोई टीवी श्रृंखला, फिल्म, स्क्रीन उत्पादन, स्टूडियो जुड़ाव या कमीशन रूपांतरण पुष्टि नहीं है।", pitch1Title: "राजनीतिक इंजन", pitch1: "सेनाओं से पहले शक्ति परिषदों, अभिलेखों, खाद्य प्रणालियों, उत्तराधिकार दावों और नियंत्रित कथाओं से चलती है।", pitch2Title: "विशिष्ट दृश्य संसार", pitch2: "ज्वालामुखीय द्वीप, कैल्डेरा राजधानी, तटीय किले, मुख्यभूमि अभिलेख कक्ष, राजकीय बंदरगाह और Sarkath का साम्राज्यिक दबाव।", pitch3Title: "समूह पात्र", pitch3: "स्तरीय निष्ठा, विश्वासघात, नैतिक टूटन और दीर्घ चरित्र प्रतिफल के लिए व्यापक वयस्क समूह।", pitch4Title: "सीज़न वृद्धि", pitch4: "हर सीज़न आगे बढ़ता है: पतन, स्याही युद्ध, वापसी, पुनर्निर्माण और अंतिम हिसाब।", seriesEngine: "श्रृंखला इंजन", seriesBody: `${series} वैधता, स्मृति और टूटे संसार के पुनर्निर्माण की कीमत पर आधारित पाँच पुस्तकों की वयस्क राजनीतिक युद्ध फैंटेसी है।`, seasonStructure: "सीज़न संरचना", seasonFormat1: "हर सीज़न लगभग 50–60 मिनट के 8 एपिसोड के रूप में कल्पित है।", seasonFormat2: "श्रृंखला पाँच सीज़न के रूपांतरण के लिए संरचित है, हर सीज़न का स्पष्ट नाटकीय इंजन है।", season1: "सीज़न 1 — पतन", season2: "सीज़न 2 — स्याही युद्ध", season3: "सीज़न 3 — वापसी", season4: "सीज़न 4 — पुनर्निर्माण", season5: "सीज़न 5 — हिसाब", bookLabel: "पुस्तक", expansionArc: "विस्तार आर्क", positioningTitle: "स्क्रीन अधिकार स्थिति", positioning: "श्रृंखला प्रीमियम धारावाहिक टेलीविज़न के लिए बनी है: राजनीतिक रूप से घनी, दृश्य रूप से विशिष्ट, समूह-केंद्रित और परिणामों पर आधारित।", coreStatus: "मुख्य त्रयी: पुस्तकें 1–3 पूर्ण", expansionStatus: "विस्तार आर्क: पुस्तकें 4–5 विकास में"
      },
      author: { pageTitle: "लेखक के बारे में", bio1: `दिन में ${author} वित्त की जटिल दुनिया में काम करते हैं, जिसने उन्हें शक्ति और शासन के मौन पहियों की वास्तविक चाल सिखाई।`, bio2: `शांत समय में Mustafa सूक्ष्म मिनिएचर घर बनाते हैं। वही धैर्य ${series} में जीवन भरता है।`, bio3: "उनके काम का बड़ा हिस्सा रेगिस्तान की गहरी चुप्पी में, खुले रात के आकाश के नीचे जन्मा।", miniTitle: "मिनिएचर संसार और शिल्प", miniBody: `${series} को आकार देने वाले समान धैर्य, पैमाने और वातावरण से बने सूक्ष्म घर और अंदरूनी दृश्य।` },
      rights: { pageTitle: "संपर्क / अधिकार पूछताछ", intro: "साहित्यिक प्रतिनिधित्व, प्रकाशन, टीवी या फिल्म रूपांतरण और सामान्य संपर्क के लिए।", direct: "सीधी पूछताछ: melahwal@hotmail.com", privacy: "गोपनीयता नोट: पूछताछ ईमेल या कॉन्फ़िगर किए गए फ़ॉर्म प्रदाता से भेजी जाती है। इस फ़ॉर्म से गोपनीय पांडुलिपियाँ, अनुबंध या संवेदनशील निजी जानकारी न भेजें।", submit: "पूछताछ भेजें", labels: ["नाम", "ईमेल", "संगठन", "पूछताछ प्रकार", "संदेश"], options: ["पूछताछ प्रकार चुनें", "साहित्यिक प्रतिनिधित्व", "प्रकाशन पूछताछ", "टीवी / फिल्म रूपांतरण पूछताछ", "सामान्य संपर्क"] }
    }
  };

  Object.entries(sharedLocalizedPages).forEach(([code, copy]) => {
    if (!derivedText[code]) return;
    derivedText[code].adaptation = makeAdaptationSelectors(copy.adaptation);
    derivedText[code].author = makeAuthorSelectors(copy.author);
    derivedText[code].rights = makeRightsSelectors(copy.rights);
    derivedText[code].form = { labels: copy.rights.labels, options: copy.rights.options };
    derivedText[code].meta = {
      ...derivedText[code].meta,
      adaptation: derivedText[code].meta.adaptation,
      author: derivedText[code].meta.author,
      rights: derivedText[code].meta.rights
    };
  });

  const metaOverrides = {
    it: {
      index: { title: `${series} | Serie fantasy politica e bellica per adulti`, description: `${series} di ${author}: fantasy politica e bellica premium su legittimità, memoria, potere e silenzio.` },
      novels: { title: `I romanzi di ${series} | Fantasy politica e bellica`, description: `Esplora i romanzi di ${series} di ${author}, una serie manoscritta che inizia con ${book1}.` },
      characters: { title: `Personaggi | ${series}`, description: `I personaggi di ${series}: sovrani, sopravvissuti, strateghi e strumenti silenziosi del cambiamento.` },
      illustrations: { title: `Concept art e illustrazioni | ${series}`, description: `Sviluppo visivo concettuale per ${series}; nessun adattamento TV o cinematografico è confermato.` },
      adaptation: { title: `Diritti schermo e potenziale TV | ${series}`, description: `Diritti schermo e potenziale TV/cinema per ${series} di ${author}; nessuna produzione o studio confermato.` },
      author: { title: `${author} | Autore di ${series}`, description: `Informazioni su ${author}, autore di ${series}.` },
      rights: { title: `Diritti e contatti | ${series} di ${author}`, description: `Richieste di diritti e contatti per ${series} di ${author}.` }
    },
    pt: {
      index: { title: `${series} | Série de fantasia política de guerra adulta`, description: `${series} de ${author}: fantasia política de guerra premium sobre legitimidade, memória, poder e silêncio.` },
      novels: { title: `Os romances de ${series} | Fantasia política de guerra`, description: `Explore os romances de ${series} de ${author}, uma série manuscrita iniciada com ${book1}.` },
      characters: { title: `Personagens | ${series}`, description: `Personagens de ${series}: governantes, sobreviventes, estrategistas e instrumentos silenciosos de mudança.` },
      illustrations: { title: `Arte conceitual e ilustrações | ${series}`, description: `Desenvolvimento visual conceitual de ${series}; nenhuma adaptação de TV ou cinema está confirmada.` },
      adaptation: { title: `Direitos de tela e potencial de TV | ${series}`, description: `Direitos de tela e potencial de TV/cinema para ${series} de ${author}; nenhuma produção ou estúdio confirmado.` },
      author: { title: `${author} | Autor de ${series}`, description: `Sobre ${author}, autor de ${series}.` },
      rights: { title: `Direitos e contato | ${series} de ${author}`, description: `Consultas de direitos e contato para ${series} de ${author}.` }
    },
    tr: {
      index: { title: `${series} | Yetişkin politik savaş fantazisi serisi`, description: `${series}, ${author} tarafından yazılmış; meşruiyet, hafıza, güç ve sessizlik üzerine premium politik savaş fantazisi.` },
      novels: { title: `${series} romanları | Politik savaş fantazisi`, description: `${author} tarafından yazılan ${series} romanlarını keşfedin; seri ${book1} ile başlar.` },
      characters: { title: `Karakterler | ${series}`, description: `${series} karakterleri: hükümdarlar, hayatta kalanlar, stratejistler ve değişimin sessiz araçları.` },
      illustrations: { title: `Konsept sanat ve illüstrasyonlar | ${series}`, description: `${series} için kavramsal görsel geliştirme; onaylanmış TV veya film uyarlaması yoktur.` },
      adaptation: { title: `Ekran hakları ve TV potansiyeli | ${series}`, description: `${author} tarafından yazılan ${series} için ekran hakları ve TV/film potansiyeli; onaylı yapım veya stüdyo bağlantısı yoktur.` },
      author: { title: `${author} | ${series} yazarı`, description: `${series} yazarı ${author} hakkında.` },
      rights: { title: `Haklar ve iletişim | ${series}`, description: `${series} için haklar ve iletişim başvuruları.` }
    },
    ja: {
      index: { title: `${series} | 大人向け政治戦争ファンタジー`, description: `${author} による ${series}: 正統性、記憶、権力、沈黙を描く重厚な政治戦争ファンタジー。` },
      novels: { title: `${series} の小説 | 政治戦争ファンタジー`, description: `${author} による ${series} の小説群。${book1} から始まる未刊行シリーズ。` },
      characters: { title: `登場人物 | ${series}`, description: `${series} の登場人物: 支配者、生存者、戦術家、静かな変化の器。` },
      illustrations: { title: `コンセプトアート・イラスト | ${series}`, description: `${series} の概念的ビジュアル開発。TVまたは映画化は確認されていません。` },
      adaptation: { title: `映像化権とTV展開可能性 | ${series}`, description: `${series} の映像化権とTV/映画化可能性。制作やスタジオ提携は確認されていません。` },
      author: { title: `${author} | ${series} 著者`, description: `${series} の著者 ${author} について。` },
      rights: { title: `権利・連絡 | ${series}`, description: `${series} の権利および連絡問い合わせ。` }
    },
    "zh-cn": {
      index: { title: `${series} | 成人政治战争幻想系列`, description: `${author} 创作的 ${series}: 关于合法性、记忆、权力与沉默的高级政治战争幻想。` },
      novels: { title: `${series} 小说 | 政治战争幻想`, description: `探索 ${author} 创作的 ${series} 小说系列，从 ${book1} 开始。` },
      characters: { title: `人物 | ${series}`, description: `${series} 的人物：统治者、幸存者、战略家与静默的改变者。` },
      illustrations: { title: `概念艺术与插图 | ${series}`, description: `${series} 的概念视觉开发；尚无确认的电视或电影改编。` },
      adaptation: { title: `影视版权与电视潜力 | ${series}`, description: `${series} 的影视版权与电视/电影潜力；尚无确认制作或工作室绑定。` },
      author: { title: `${author} | ${series} 作者`, description: `关于 ${series} 作者 ${author}。` },
      rights: { title: `版权与联系 | ${series}`, description: `${series} 的版权与联系咨询。` }
    },
    hi: {
      index: { title: `${series} | वयस्क राजनीतिक युद्ध फैंटेसी श्रृंखला`, description: `${author} की ${series}: वैधता, स्मृति, शक्ति और मौन पर आधारित प्रीमियम राजनीतिक युद्ध फैंटेसी।` },
      novels: { title: `${series} उपन्यास | राजनीतिक युद्ध फैंटेसी`, description: `${author} की ${series} उपन्यास श्रृंखला देखें, जिसकी शुरुआत ${book1} से होती है।` },
      characters: { title: `पात्र | ${series}`, description: `${series} के पात्र: शासक, बचे हुए लोग, रणनीतिकार और परिवर्तन के मौन साधन।` },
      illustrations: { title: `कॉन्सेप्ट कला और चित्रांकन | ${series}`, description: `${series} के लिए वैचारिक दृश्य विकास; कोई टीवी या फिल्म रूपांतरण पुष्टि नहीं है।` },
      adaptation: { title: `स्क्रीन अधिकार और टीवी संभावना | ${series}`, description: `${series} के स्क्रीन अधिकार और टीवी/फिल्म संभावना; कोई उत्पादन या स्टूडियो जुड़ाव पुष्टि नहीं है।` },
      author: { title: `${author} | ${series} के लेखक`, description: `${series} के लेखक ${author} के बारे में।` },
      rights: { title: `अधिकार व संपर्क | ${series}`, description: `${series} के अधिकार और संपर्क पूछताछ।` }
    }
  };

  Object.entries(metaOverrides).forEach(([code, meta]) => {
    if (derivedText[code]) {
      derivedText[code].meta = { ...derivedText[code].meta, ...meta };
    }
  });

  Object.entries(derivedText).forEach(([code, value]) => {
    if (!translations.languages[code]) {
      translations.languages[code] = makeDerivedLanguage(code, value.label || code, derivedCommon[code], value);
    }
  });

  const arabicSeriesTitle = "مملكة فوهة البركان";
  const arabicBookTitles = {
    book1: "السكون والاحتراق",
    book2: "إمبراطورية الدفاتر",
    book3: "ما احتفظ به الجبل",
    imperialCapital: "العاصمة الإمبراطورية"
  };
  const arabicVisibleTermMap = [
    ["THE STILL AND THE BURNING", arabicBookTitles.book1],
    ["The Still and the Burning", arabicBookTitles.book1],
    [book1, arabicBookTitles.book1],
    ["THE EMPIRE OF LEDGERS", arabicBookTitles.book2],
    ["The Empire of Ledgers", arabicBookTitles.book2],
    [book2, arabicBookTitles.book2],
    ["WHAT THE MOUNTAIN KEPT", arabicBookTitles.book3],
    ["What the Mountain Kept", arabicBookTitles.book3],
    [book3, arabicBookTitles.book3],
    ["THE IMPERIAL CAPITAL", arabicBookTitles.imperialCapital],
    ["The Imperial Capital", arabicBookTitles.imperialCapital],
    ["المملكة فوهة البركان", arabicSeriesTitle],
    ["عرش الكالديرا", arabicSeriesTitle],
    ["عرش كالديرا", arabicSeriesTitle],
    ["عرش الفوهة", arabicSeriesTitle],
    ["عرش البركان", arabicSeriesTitle],
    ["العرش كالديرا", arabicSeriesTitle],
    ["THE CALDERA THRONE", arabicSeriesTitle],
    [series, arabicSeriesTitle],
    ["King Aurelius", "الملك أوريليوس"],
    ["Mor Vallas", "مور فالاس"],
    ["Varyn Ironfist", "فارين"],
    ["Marcus", "ماركوس"],
    ["Adrian", "أدريان"],
    ["Greger", "غريغر"],
    ["Tomas", "توماس"],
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
    ["Tyrellos", "تيريلوس"],
    ["Varkans", "الفاركان"],
    ["Varkan", "فاركان"],
    ["Arash", "أراش"],
    ["Giv", "غيف"],
    ["Varric", "فاريك"],
    ["Elyanna", "إليانا"]
  ].sort((a, b) => b[0].length - a[0].length);

  const localizeArabicVisibleTerms = (value) => {
    if (typeof value !== "string") {
      return value;
    }

    return arabicVisibleTermMap.reduce((nextValue, [source, replacement]) => (
      nextValue.split(source).join(replacement)
    ), value);
  };

  const localizeArabicTranslationValues = (value) => {
    if (Array.isArray(value)) {
      return value.map(localizeArabicTranslationValues);
    }

    if (value && typeof value === "object") {
      Object.keys(value).forEach((key) => {
        value[key] = localizeArabicTranslationValues(value[key]);
      });
      return value;
    }

    return localizeArabicVisibleTerms(value);
  };

  const ensureArabicSelector = (selectors, entry) => {
    if (!selectors.some((candidate) => candidate.selector === entry.selector)) {
      selectors.unshift(entry);
    }
  };

  localizeArabicTranslationValues(translations.languages.ar);
  const arabicHomeSelectors = translations.languages.ar.pages.index.selectors;
  ensureArabicSelector(arabicHomeSelectors, { selector: ".home-hero h1", text: arabicSeriesTitle });
  ensureArabicSelector(arabicHomeSelectors, { selector: ".brand span:not(.brand-mark)", text: arabicSeriesTitle });
  translations.languages.ar.reader.bookTitles = {
    [book1]: arabicBookTitles.book1,
    [book2]: arabicBookTitles.book2,
    [book3]: arabicBookTitles.book3,
    "The Imperial Capital": arabicBookTitles.imperialCapital
  };
  translations.languages.ar.pages.novels.books.forEach((book) => {
    book.coverAlt = `غلاف ${book.title}`;
    book.mapAlt = `خريطة ${book.title}`;
  });

  window.CALDERA_SITE_TRANSLATIONS = translations;
})();
