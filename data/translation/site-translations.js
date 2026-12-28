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
    version: "2026-06-09-novels-translation-parity-enforcement",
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
              Rorik: "يتمزّق روريك، قائد الحرس، بين قَسَمه وضميره، فينقذ إيلفا ويفرّ معها من عنف الفاركان بحثًا عن ملاذ في غريهوك.",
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
              { selector: ".season-timeline article:nth-child(1) > span", text: "الموسم الأول — الانهيار" },
              { selector: ".season-timeline article:nth-child(1) strong", html: `الكتاب الأول: ${book1}` },
              { selector: ".season-timeline article:nth-child(2) > span", text: "الموسم الثاني — حرب الحبر" },
              { selector: ".season-timeline article:nth-child(2) strong", html: `الكتاب الثاني: ${book2}` },
              { selector: ".season-timeline article:nth-child(3) > span", text: "الموسم الثالث — العودة" },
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
              description: `${arAuthorFull}، مؤلف «مملكة فوهة البركان»، كاتب بريطاني من أصل فلسطيني يتخذ من قطر وطنًا له ويعتزّ بتراثه الفلسطيني.`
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
              Rorik: "Hin- und hergerissen zwischen seinem Eid und seinem Gewissen rettet Wachhauptmann Rorik Ilva. Gemeinsam fliehen sie vor der Gewalt der Varkans und suchen Zuflucht in Greyhook.",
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
              { selector: ".season-timeline article:nth-child(1) > span", text: "Staffel 1 — Zusammenbruch" },
              { selector: ".season-timeline article:nth-child(1) strong", html: `Buch 1: ${book1}` },
              { selector: ".season-timeline article:nth-child(2) > span", text: "Staffel 2 — Tintenkrieg" },
              { selector: ".season-timeline article:nth-child(2) strong", html: `Buch 2: ${book2}` },
              { selector: ".season-timeline article:nth-child(3) > span", text: "Staffel 3 — Rückkehr" },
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
            meta: { title: `${author} | Autor von ${series}`, description: `${author} ist ein britischer Schriftsteller palästinensischer Herkunft. Er ist in Katar zu Hause und stolz auf sein palästinensisches Erbe.` },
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
        author: { title: `${author} | Auteur de ${series}`, description: `${author} est un écrivain britannique d’origine palestinienne. Très attaché au Qatar, où il vit, il est fier de son héritage palestinien.` },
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
      characterDescriptions: { Rorik: "Tiraillé entre son serment et sa conscience, Rorik, capitaine de la garde, sauve Ilva. Ensemble, ils fuient la violence des Varkans et cherchent refuge à Greyhook." },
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
        { selector: ".season-timeline article:nth-child(1) > span", text: "Saison 1 — Effondrement" },
        { selector: ".season-timeline article:nth-child(1) strong", html: `Livre 1: ${book1}` },
        { selector: ".season-timeline article:nth-child(2) > span", text: "Saison 2 — Guerre d'encre" },
        { selector: ".season-timeline article:nth-child(2) strong", html: `Livre 2: ${book2}` },
        { selector: ".season-timeline article:nth-child(3) > span", text: "Saison 3 — Retour" },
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
      author: { title: `${author} | Autor de ${series}`, description: `${author} es un escritor británico de origen palestino que ha hecho de Catar su hogar y se enorgullece de su herencia palestina.` },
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
    characterDescriptions: { Rorik: "Dividido entre su juramento y su conciencia, Rorik, capitán de la guardia, rescata a Ilva. Juntos huyen de la violencia de los Varkans y buscan refugio en Greyhook." },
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
    characterDescriptions: { Rorik: "Diviso tra il giuramento e la coscienza, Rorik, capitano della guardia, mette in salvo Ilva. Insieme fuggono dalla violenza dei Varkans e cercano rifugio a Greyhook." },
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
    characterDescriptions: { Rorik: "Dividido entre o juramento e a consciência, Rorik, capitão da guarda, salva Ilva. Juntos, fogem da violência dos Varkans e procuram refúgio em Greyhook." },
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
    characterDescriptions: { Rorik: "Yemini ile vicdanı arasında kalan muhafız yüzbaşısı Rorik, Ilva’yı kurtarır. Birlikte Varkan şiddetinden kaçarak Greyhook’a sığınmaya çalışırlar." },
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
    characterDescriptions: { Rorik: "誓いと良心の間で揺れる衛兵隊長Rorikは、Ilvaを救い出す。二人はVarkanの暴力から逃れ、Greyhookに避難の地を求める。" },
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
    characterDescriptions: { Rorik: "在誓言与良知之间挣扎的卫队长Rorik救出了Ilva。两人一同逃离Varkan的暴行，前往Greyhook寻求庇护。" },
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
    characterDescriptions: { Rorik: "अपनी शपथ और अंतरात्मा के बीच जूझता हुआ पहरेदारों का कप्तान Rorik, Ilva को बचाता है। दोनों Varkan की हिंसा से बचने के लिए साथ भागते हैं और Greyhook में शरण तलाशते हैं।" },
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
    { selector: ".season-timeline article:nth-child(1) > span", text: copy.season1 },
    { selector: ".season-timeline article:nth-child(1) strong", html: `${copy.bookLabel} 1: ${book1}` },
    { selector: ".season-timeline article:nth-child(2) > span", text: copy.season2 },
    { selector: ".season-timeline article:nth-child(2) strong", html: `${copy.bookLabel} 2: ${book2}` },
    { selector: ".season-timeline article:nth-child(3) > span", text: copy.season3 },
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
      author: { title: `${author} | Autore di ${series}`, description: `${author} è uno scrittore britannico di origine palestinese. Ha fatto del Qatar la sua casa ed è fiero delle sue radici palestinesi.` },
      rights: { title: `Diritti e contatti | ${series} di ${author}`, description: `Richieste di diritti e contatti per ${series} di ${author}.` }
    },
    pt: {
      index: { title: `${series} | Série de fantasia política de guerra adulta`, description: `${series} de ${author}: fantasia política de guerra premium sobre legitimidade, memória, poder e silêncio.` },
      novels: { title: `Os romances de ${series} | Fantasia política de guerra`, description: `Explore os romances de ${series} de ${author}, uma série manuscrita iniciada com ${book1}.` },
      characters: { title: `Personagens | ${series}`, description: `Personagens de ${series}: governantes, sobreviventes, estrategistas e instrumentos silenciosos de mudança.` },
      illustrations: { title: `Arte conceitual e ilustrações | ${series}`, description: `Desenvolvimento visual conceitual de ${series}; nenhuma adaptação de TV ou cinema está confirmada.` },
      adaptation: { title: `Direitos de tela e potencial de TV | ${series}`, description: `Direitos de tela e potencial de TV/cinema para ${series} de ${author}; nenhuma produção ou estúdio confirmado.` },
      author: { title: `${author} | Autor de ${series}`, description: `${author} é um escritor britânico de origem palestiniana que fez do Catar a sua casa e se orgulha das suas raízes palestinianas.` },
      rights: { title: `Direitos e contato | ${series} de ${author}`, description: `Consultas de direitos e contato para ${series} de ${author}.` }
    },
    tr: {
      index: { title: `${series} | Yetişkin politik savaş fantazisi serisi`, description: `${series}, ${author} tarafından yazılmış; meşruiyet, hafıza, güç ve sessizlik üzerine premium politik savaş fantazisi.` },
      novels: { title: `${series} romanları | Politik savaş fantazisi`, description: `${author} tarafından yazılan ${series} romanlarını keşfedin; seri ${book1} ile başlar.` },
      characters: { title: `Karakterler | ${series}`, description: `${series} karakterleri: hükümdarlar, hayatta kalanlar, stratejistler ve değişimin sessiz araçları.` },
      illustrations: { title: `Konsept sanat ve illüstrasyonlar | ${series}`, description: `${series} için kavramsal görsel geliştirme; onaylanmış TV veya film uyarlaması yoktur.` },
      adaptation: { title: `Ekran hakları ve TV potansiyeli | ${series}`, description: `${author} tarafından yazılan ${series} için ekran hakları ve TV/film potansiyeli; onaylı yapım veya stüdyo bağlantısı yoktur.` },
      author: { title: `${author} | ${series} yazarı`, description: `${author}, Katar’ı yuvası bilen ve Filistin kökeniyle gurur duyan Britanyalı bir yazardır.` },
      rights: { title: `Haklar ve iletişim | ${series}`, description: `${series} için haklar ve iletişim başvuruları.` }
    },
    ja: {
      index: { title: `${series} | 大人向け政治戦争ファンタジー`, description: `${author} による ${series}: 正統性、記憶、権力、沈黙を描く重厚な政治戦争ファンタジー。` },
      novels: { title: `${series} の小説 | 政治戦争ファンタジー`, description: `${author} による ${series} の小説群。${book1} から始まる未刊行シリーズ。` },
      characters: { title: `登場人物 | ${series}`, description: `${series} の登場人物: 支配者、生存者、戦術家、静かな変化の器。` },
      illustrations: { title: `コンセプトアート・イラスト | ${series}`, description: `${series} の概念的ビジュアル開発。TVまたは映画化は確認されていません。` },
      adaptation: { title: `映像化権とTV展開可能性 | ${series}`, description: `${series} の映像化権とTV/映画化可能性。制作やスタジオ提携は確認されていません。` },
      author: { title: `${author} | ${series} 著者`, description: `${author}は、カタールをわが家とするパレスチナ系の英国人作家。カタールの風土を愛し、パレスチナから受け継いだ文化を誇りに思っている。` },
      rights: { title: `権利・連絡 | ${series}`, description: `${series} の権利および連絡問い合わせ。` }
    },
    "zh-cn": {
      index: { title: `${series} | 成人政治战争幻想系列`, description: `${author} 创作的 ${series}: 关于合法性、记忆、权力与沉默的高级政治战争幻想。` },
      novels: { title: `${series} 小说 | 政治战争幻想`, description: `探索 ${author} 创作的 ${series} 小说系列，从 ${book1} 开始。` },
      characters: { title: `人物 | ${series}`, description: `${series} 的人物：统治者、幸存者、战略家与静默的改变者。` },
      illustrations: { title: `概念艺术与插图 | ${series}`, description: `${series} 的概念视觉开发；尚无确认的电视或电影改编。` },
      adaptation: { title: `影视版权与电视潜力 | ${series}`, description: `${series} 的影视版权与电视/电影潜力；尚无确认制作或工作室绑定。` },
      author: { title: `${author} | ${series} 作者`, description: `${author} 是一位以卡塔尔为家的巴勒斯坦裔英国作家。他深爱卡塔尔的沙丘、沙漠和大海，也为自己传承的巴勒斯坦文化而自豪。` },
      rights: { title: `版权与联系 | ${series}`, description: `${series} 的版权与联系咨询。` }
    },
    hi: {
      index: { title: `${series} | वयस्क राजनीतिक युद्ध फैंटेसी श्रृंखला`, description: `${author} की ${series}: वैधता, स्मृति, शक्ति और मौन पर आधारित प्रीमियम राजनीतिक युद्ध फैंटेसी।` },
      novels: { title: `${series} उपन्यास | राजनीतिक युद्ध फैंटेसी`, description: `${author} की ${series} उपन्यास श्रृंखला देखें, जिसकी शुरुआत ${book1} से होती है।` },
      characters: { title: `पात्र | ${series}`, description: `${series} के पात्र: शासक, बचे हुए लोग, रणनीतिकार और परिवर्तन के मौन साधन।` },
      illustrations: { title: `कॉन्सेप्ट कला और चित्रांकन | ${series}`, description: `${series} के लिए वैचारिक दृश्य विकास; कोई टीवी या फिल्म रूपांतरण पुष्टि नहीं है।` },
      adaptation: { title: `स्क्रीन अधिकार और टीवी संभावना | ${series}`, description: `${series} के स्क्रीन अधिकार और टीवी/फिल्म संभावना; कोई उत्पादन या स्टूडियो जुड़ाव पुष्टि नहीं है।` },
      author: { title: `${author} | ${series} के लेखक`, description: `${author} फ़िलिस्तीनी मूल के ब्रिटिश लेखक हैं। वे क़तर को अपना घर मानते हैं और उन्हें अपनी फ़िलिस्तीनी विरासत पर गर्व है।` },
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

  const novelsParityByLanguage = {
  "ar": {
    "meta": {
      "title": "\u0631\u0648\u0627\u064a\u0627\u062a \u0645\u0645\u0644\u0643\u0629 \u0641\u0648\u0647\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646 | \u0641\u0627\u0646\u062a\u0627\u0632\u064a\u0627 \u0633\u064a\u0627\u0633\u064a\u0629 \u062d\u0631\u0628\u064a\u0629 \u0644\u0644\u0628\u0627\u0644\u063a\u064a\u0646",
      "description": "\u0627\u0633\u062a\u0643\u0634\u0641 \u0631\u0648\u0627\u064a\u0627\u062a \u0645\u0645\u0644\u0643\u0629 \u0641\u0648\u0647\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646 \u0628\u0642\u0644\u0645 \u0645\u0635\u0637\u0641\u0649 \u0645\u062d\u0645\u062f \u0627\u0644\u0623\u062d\u0648\u0644\u060c \u0648\u0647\u064a \u0633\u0644\u0633\u0644\u0629 \u0645\u062e\u0637\u0648\u0637\u0627\u062a \u0641\u0627\u0646\u062a\u0627\u0632\u064a\u0627 \u0633\u064a\u0627\u0633\u064a\u0629 \u062d\u0631\u0628\u064a\u0629 \u062a\u0628\u062f\u0623 \u0628\u0627\u0644\u0633\u0643\u0648\u0646 \u0648\u0627\u0644\u0627\u062d\u062a\u0631\u0627\u0642."
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "\u0627\u0644\u0631\u0648\u0627\u064a\u0627\u062a"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "\u062b\u0644\u0627\u062b\u0629 \u0643\u062a\u0628 \u0645\u0646 \u0627\u0644\u0636\u063a\u0637 \u0648\u0627\u0644\u0625\u0631\u062b \u0648\u0627\u0644\u0627\u0646\u0647\u064a\u0627\u0631 \u0627\u0644\u0645\u0624\u0633\u0633\u064a\u061b \u0641\u0627\u0646\u062a\u0627\u0632\u064a\u0627 \u0633\u064a\u0627\u0633\u064a\u0629 \u062d\u0631\u0628\u064a\u0629 \u0631\u0627\u0642\u064a\u0629 \u062a\u062a\u062d\u0631\u0643 \u0641\u064a\u0647\u0627 \u0627\u0644\u0633\u0644\u0637\u0629 \u0639\u0628\u0631 \u0627\u0644\u0645\u062c\u0627\u0644\u0633 \u0648\u0627\u0644\u062f\u0641\u0627\u062a\u0631 \u0648\u0627\u0644\u0634\u0631\u0639\u064a\u0629 \u0627\u0644\u0645\u062f\u0641\u0648\u0646\u0629 \u0642\u0628\u0644 \u0623\u0646 \u062a\u0632\u062d\u0641 \u0627\u0644\u062c\u064a\u0648\u0634 \u0628\u0632\u0645\u0646 \u0637\u0648\u064a\u0644."
      }
    ],
    "books": [
      {
        "ordinal": "\u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u0623\u0648\u0644 \u0645\u0646 \u0645\u0645\u0644\u0643\u0629 \u0641\u0648\u0647\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646",
        "title": "\u0627\u0644\u0633\u0643\u0648\u0646 \u0648\u0627\u0644\u0627\u062d\u062a\u0631\u0627\u0642",
        "paragraphs": [
          "\u0646\u062c\u062a \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0627\u0644\u062a\u062d\u0643\u0645 \u0641\u064a \u0645\u0627 \u064a\u064f\u0633\u0645\u062d \u0644\u0634\u0639\u0628\u0647\u0627 \u0628\u062a\u0630\u0643\u0631\u0647.",
          "\u0644\u0645\u062f\u0629 \u062b\u0644\u0627\u062b\u064a\u0646 \u0639\u0627\u0645\u064b\u0627\u060c \u0639\u0627\u0634\u062a \u0645\u0645\u0644\u0643\u0629 \u0623\u0648\u0631\u064a\u0644\u064a\u0627 \u0627\u0644\u0628\u0631\u0643\u0627\u0646\u064a\u0629 \u0628\u064a\u0646 \u062e\u0637\u0631\u064a\u0646: \u0627\u0644\u062c\u0628\u0644 \u0641\u0648\u0642\u0647\u0627 \u0648\u0627\u0644\u0628\u062d\u0631 \u0627\u0644\u0630\u064a \u064a\u0639\u0632\u0644\u0647\u0627 \u0639\u0646 \u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a. \u0639\u0627\u0635\u0645\u062a\u0647\u0627\u060c \u0645\u0648\u0631 \u0641\u0627\u0644\u0627\u0633\u060c \u062a\u062d\u0643\u0645 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u060c \u0648\u0627\u0644\u062a\u0633\u062c\u064a\u0644\u060c \u0648\u0627\u0644\u0637\u0642\u0648\u0633\u060c \u0648\u0627\u0644\u0646\u0633\u062e \u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629 \u0628\u0639\u0646\u0627\u064a\u0629 \u0645\u0646 \u0627\u0644\u0645\u0627\u0636\u064a. \u062a\u0645 \u062a\u0642\u0635\u064a\u0631 \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0627\u0644\u0631\u0633\u0645\u064a\u0629. \u062a\u0645 \u062f\u0641\u0646 \u0627\u0644\u0622\u064a\u0627\u062a \u0627\u0644\u0642\u062f\u064a\u0645\u0629. \u064a\u062a\u0645 \u062a\u0633\u0645\u064a\u0629 \u0627\u0644\u0645\u0648\u062a\u0649 \u0641\u0642\u0637 \u0639\u0646\u062f\u0645\u0627 \u062a\u0633\u0645\u062d \u0627\u0644\u0633\u0644\u0637\u0629 \u0628\u062a\u0633\u0645\u064a\u062a\u0647\u0645. \u062a\u0645 \u062a\u0634\u0643\u064a\u0644 \u0627\u0644\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0645\u0644\u0643\u064a \u0644\u064a\u0635\u0628\u062d \u0642\u0627\u0646\u0648\u0646\u064b\u0627\u060c \u0648\u062a\u0645 \u062d\u0645\u0627\u064a\u0629 \u0627\u0644\u0639\u0631\u0634 \u0628\u0627\u0644\u0635\u0645\u062a.",
          "\u0644\u0643\u0646 \u0627\u0644\u0628\u062d\u0631 \u0630\u0647\u0628 \u0633\u0627\u0643\u0646\u0627\u064b.",
          "\u0644\u0627 \u064a\u0648\u062c\u062f \u062a\u064a\u0627\u0631. \u0644\u0627 \u064a\u0648\u062c\u062f \u062a\u064a\u0627\u0631. \u0644\u0627 \u0631\u064a\u0627\u062d. \u062a\u063a\u0633\u0644 \u0627\u0644\u0623\u0633\u0645\u0627\u0643 \u0627\u0644\u0645\u064a\u062a\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0637\u0626. \u064a\u0628\u062f\u0623 \u0627\u0644\u062c\u0628\u0644 \u0641\u064a \u0627\u0644\u062a\u0646\u0641\u0633 \u0628\u0634\u0643\u0644 \u0645\u062e\u062a\u0644\u0641. \u0641\u064a \u0627\u0644\u0623\u0633\u0648\u0627\u0642\u060c \u062a\u062a\u0630\u0643\u0631 \u0627\u0644\u0646\u0633\u0627\u0621 \u0627\u0644\u0645\u0633\u0646\u0627\u062a \u0627\u0644\u062e\u0637\u0648\u0637 \u0627\u0644\u062a\u064a \u062a\u0648\u0642\u0641 \u0641\u064a\u0647\u0627 \u0627\u0644\u0643\u0647\u0646\u0629 \u0639\u0646 \u0627\u0644\u0643\u0644\u0627\u0645. \u0641\u064a \u0627\u0644\u0635\u062e\u0648\u0631\u060c \u0642\u0631\u0623 \u0627\u0644\u0641\u0627\u0631\u0643\u0627\u0646\u064a\u0648\u0646 \u0646\u0641\u0633 \u0639\u0644\u0627\u0645\u0627\u062a \u0627\u0644\u062f\u064a\u0646 \u0627\u0644\u0645\u0633\u062a\u062d\u0642.",
          "\u0623\u0645\u0636\u0649 \u0623\u062f\u0631\u064a\u0627\u0646\u060c \u0627\u0644\u062d\u062f\u0627\u062f \u0630\u0648 \u0627\u0644\u062f\u0645 \u0627\u0644\u0645\u0644\u0643\u064a \u0641\u064a \u0628\u0644\u062f\u0629 \u062a\u064a\u0631\u064a\u0644\u0648\u0633 \u0627\u0644\u0633\u0627\u062d\u0644\u064a\u0629\u060c \u0633\u0646\u0648\u0627\u062a \u0641\u064a \u0645\u062d\u0627\u0648\u0644\u0629 \u0627\u0644\u0639\u064a\u0634 \u062e\u0627\u0631\u062c \u0642\u0635\u0629 \u0627\u0644\u0642\u0635\u0631. \u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u062a\u0632\u0648\u064a\u0631 \u0639\u0644\u0649 \u0627\u0644\u0628\u0644\u0627\u0637\u060c \u0648\u0627\u0644\u0639\u0645\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u064a\u0631\u0627\u062b\u060c \u0648\u0627\u0644\u062d\u062f\u064a\u062f \u0639\u0644\u0649 \u0645\u0633\u0631\u062d \u0627\u0644\u0628\u0644\u0627\u0637 \u0627\u0644\u0645\u0633\u0645\u0648\u0645. \u0625\u0646\u0647 \u0644\u0627 \u064a\u0631\u064a\u062f \u0639\u0631\u0634\u064b\u0627\u060c \u0648\u0644\u0627 \u0631\u0627\u064a\u0629\u060c \u0648\u0644\u0627 \u0623\u062a\u0628\u0627\u0639\u064b\u0627. \u0641\u0642\u0637 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0634\u0631\u064a\u0641 \u0648\u0627\u0644\u062d\u0642 \u0641\u064a \u0623\u0646 \u062a\u0638\u0644 \u0645\u0641\u064a\u062f\u0629 \u062f\u0648\u0646 \u0623\u0646 \u062a\u0635\u0628\u062d \u0645\u0645\u0644\u0648\u0643\u0629.",
          "\u062b\u0645 \u062a\u063a\u064a\u0631 \u0645\u0639\u0631\u0643\u0629 \u0627\u0644\u0633\u0648\u0642 \u0643\u0644 \u0634\u064a\u0621.",
          "\u0639\u0646\u062f\u0645\u0627 \u064a\u062f\u0627\u0641\u0639 \u0623\u062f\u0631\u064a\u0627\u0646 \u0648\u063a\u0631\u064a\u063a\u0631 \u0627\u0644\u062e\u0628\u0627\u0632 \u0648\u062a\u0648\u0645\u0627\u0633 \u0627\u0644\u062c\u0632\u0627\u0631 \u0639\u0646 \u0627\u0645\u0631\u0623\u0629 \u0634\u0627\u0628\u0629 \u0645\u0646 \u0627\u0644\u0639\u0646\u0641\u060c \u0641\u0625\u0646 \u0627\u0644\u0642\u0627\u0646\u0648\u0646 \u0644\u0627 \u064a\u0643\u0627\u0641\u0626\u0647\u0645. \u0625\u0646\u0647\u0627 \u062a\u0642\u064a\u062f\u0647\u0645. \u064a\u0631\u0649 \u0627\u0644\u062d\u0634\u062f \u0627\u0644\u0634\u062c\u0627\u0639\u0629 \u061b \u064a\u0631\u0649 \u0627\u0644\u062a\u0627\u062c \u0627\u0644\u0641\u0648\u0636\u0649. \u064a\u064f\u0639\u0631\u0636 \u0639\u0644\u0649 \u0623\u062f\u0631\u064a\u0627\u0646 \u0627\u0644\u062d\u0631\u064a\u0629 \u0628\u0633\u0628\u0628 \u062f\u0645\u0647 \u0648\u064a\u0631\u0641\u0636 \u062a\u0631\u0643 \u0623\u0635\u062f\u0642\u0627\u0626\u0647 \u0648\u0631\u0627\u0621\u0647. \u0647\u0630\u0627 \u0627\u0644\u062e\u064a\u0627\u0631 \u064a\u0646\u062a\u0642\u0644 \u0623\u0633\u0631\u0639 \u0645\u0646 \u0623\u064a \u0623\u0645\u0631 \u0631\u0633\u0645\u064a. \u0628\u062d\u0644\u0648\u0644 \u0627\u0644\u0648\u0642\u062a \u0627\u0644\u0630\u064a \u064a\u0633\u0645\u0639 \u0641\u064a\u0647 \u0627\u0644\u0642\u0635\u0631 \u0628\u0630\u0644\u0643\u060c \u0644\u0645 \u064a\u0639\u062f \u0623\u062f\u0631\u064a\u0627\u0646 \u0645\u062c\u0631\u062f \u062d\u062f\u0627\u062f. \u0644\u0642\u062f \u0623\u0635\u0628\u062d \u0642\u0635\u0629 \u0644\u0627 \u064a\u0645\u0643\u0646 \u0644\u0644\u0645\u062d\u0643\u0645\u0629 \u0627\u0644\u0633\u064a\u0637\u0631\u0629 \u0639\u0644\u064a\u0647\u0627.",
          "\u0627\u0644\u0645\u0644\u0643 \u0623\u0648\u0631\u064a\u0644\u064a\u0648\u0633 \u064a\u062f\u0631\u0643 \u062e\u0637\u0631 \u0627\u0644\u0642\u0635\u0635. \u0642\u062f\u064a\u0645 \u0648\u0645\u062a\u0639\u0628 \u0648\u0645\u062d\u0627\u0637 \u0628\u0645\u0633\u062a\u0634\u0627\u0631\u064a\u0646 \u064a\u0642\u064a\u0633\u0648\u0646 \u0627\u0644\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0642\u064a\u062f \u0627\u0644\u062d\u064a\u0627\u0629 \u0628\u0634\u0643\u0644 \u0645\u062e\u062a\u0644\u0641\u060c \u0641\u0647\u0648 \u064a\u0639\u0631\u0641 \u0623\u0646 \u0623\u0648\u0631\u064a\u0644\u064a\u0627 \u062a\u0639\u062a\u0645\u062f \u0639\u0644\u0649 \u0623\u0633\u0633 \u0645\u062a\u0635\u062f\u0639\u0629 \u0628\u0627\u0644\u0641\u0639\u0644: \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0627\u0644\u0645\u062a\u063a\u064a\u0631\u0629\u060c \u0648\u063a\u0627\u0631\u0627\u062a \u0641\u0627\u0631\u0643\u0627\u0646\u060c \u0648\u0627\u0644\u0625\u0645\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u0641\u0627\u0634\u0644\u0629\u060c \u0648\u0627\u0644\u062e\u0632\u0627\u0646\u0629 \u062a\u062d\u062a \u0627\u0644\u0636\u063a\u0637\u060c \u0648\u0627\u0644\u0623\u0645\u064a\u0631 \u0627\u0644\u0630\u064a \u064a\u0639\u062a\u0642\u062f \u0623\u0646 \u0627\u0644\u0637\u0627\u0639\u0629 \u0647\u064a \u0646\u0641\u0633 \u0627\u0644\u0634\u0631\u0639\u064a\u0629. \u0645\u0627\u0631\u0643\u0648\u0633 \u0630\u0643\u064a \u0648\u062c\u0631\u064a\u062d \u0648\u062c\u0627\u0626\u0639 \u0644\u064a\u062a\u0645 \u0631\u0624\u064a\u062a\u0647\u060c \u0648\u0639\u0644\u0649 \u0627\u0633\u062a\u0639\u062f\u0627\u062f \u0645\u062a\u0632\u0627\u064a\u062f \u0644\u0644\u062e\u0644\u0637 \u0628\u064a\u0646 \u0627\u0644\u0623\u062f\u0627\u0621 \u0648\u0627\u0644\u062d\u0643\u0645. \u062a\u062d\u062a \u0627\u0644\u064a\u062f \u0627\u0644\u062d\u0630\u0631\u0629 \u0644\u0623\u0634\u0628\u0648\u0631\u0646\u060c \u064a\u062a\u0639\u0644\u0645 \u0623\u0646\u0647 \u064a\u0645\u0643\u0646 \u062a\u0646\u0638\u064a\u0645 \u0627\u0644\u0633\u0644\u0637\u0629 \u0648\u062a\u0633\u062c\u064a\u0644\u0647\u0627 \u0648\u062a\u0643\u0631\u0627\u0631\u0647\u0627 \u0648\u062c\u0639\u0644\u0647\u0627 \u062a\u0628\u062f\u0648 \u062d\u062a\u0645\u064a\u0629.",
          "\u0641\u064a \u063a\u0631\u064a \u0647\u0648\u0643\u060c \u0627\u0644\u0642\u0644\u0639\u0629 \u0627\u0644\u062c\u0646\u0648\u0628\u064a\u0629 \u0641\u0648\u0642 \u0627\u0644\u0628\u062d\u0631 \u0627\u0644\u0645\u064a\u062a\u060c \u0645\u0646 \u0627\u0644\u0645\u0641\u062a\u0631\u0636 \u0623\u0646 \u064a\u0642\u0636\u064a \u0623\u062f\u0631\u064a\u0627\u0646 \u0639\u0642\u0648\u0628\u0629. \u0628\u062f\u0644\u0627\u064b \u0645\u0646 \u0630\u0644\u0643\u060c \u064a\u062c\u062f \u062c\u062f\u0627\u0631\u064b\u0627 \u0645\u0644\u064a\u0626\u064b\u0627 \u0628\u0646\u0642\u0627\u0637 \u0627\u0644\u0636\u0639\u0641\u060c \u0648\u0627\u0644\u062c\u0646\u0648\u062f \u064a\u0639\u064a\u0634\u0648\u0646 \u0639\u0644\u0649 \u0627\u0644\u0639\u0627\u062f\u0629\u060c \u0648\u062d\u0631\u0628\u064b\u0627 \u062a\u062a\u062d\u0631\u0643 \u0628\u0627\u0644\u0641\u0639\u0644 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0627\u0644\u0645\u0641\u0635\u0644\u0627\u062a \u0648\u0627\u0644\u0623\u0642\u0641\u0627\u0644 \u0648\u062b\u063a\u0631\u0627\u062a \u0627\u0644\u062f\u0648\u0631\u064a\u0627\u062a \u0648\u062f\u0641\u0627\u062a\u0631 \u0627\u0644\u0623\u0633\u062a\u0627\u0630 \u0648\u0645\u062e\u0627\u0632\u0646 \u0627\u0644\u0645\u0648\u0627\u062f \u0627\u0644\u063a\u0630\u0627\u0626\u064a\u0629 \u0648\u0627\u0644\u0637\u0631\u0642 \u063a\u064a\u0631 \u0627\u0644\u0645\u0631\u0626\u064a\u0629 \u0627\u0644\u062a\u064a \u064a\u0633\u062a\u062e\u062f\u0645\u0647\u0627 \u0627\u0644\u0631\u062c\u0627\u0644 \u0639\u0646\u062f\u0645\u0627 \u064a\u0639\u062a\u0632\u0645\u0648\u0646 \u0643\u0633\u0631 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0628\u0647\u062f\u0648\u0621. \u0639\u0646\u062f\u0645\u0627 \u064a\u0636\u0631\u0628 \u0627\u0644\u0641\u0627\u0631\u0643\u0627\u0646\u064a\u0648\u0646\u060c \u064a\u0645\u0633\u0643 \u0623\u062f\u0631\u064a\u0627\u0646 \u0627\u0644\u062c\u062f\u0627\u0631 \u0644\u064a\u0633 \u0643\u0623\u0645\u064a\u0631\u060c \u0648\u0644\u0643\u0646 \u0643\u0631\u062c\u0644 \u064a\u0641\u0647\u0645 \u0627\u0644\u0636\u063a\u0637: \u0623\u064a\u0646 \u064a\u062a\u062c\u0645\u0639\u060c \u0648\u0623\u064a\u0646 \u064a\u0646\u0643\u0633\u0631\u060c \u0648\u0645\u0627 \u0627\u0644\u0630\u064a \u064a\u062c\u0628 \u062a\u0639\u0632\u064a\u0632\u0647 \u0642\u0628\u0644 \u0623\u0646 \u064a\u0628\u062f\u0623 \u0627\u0644\u0627\u0646\u0647\u064a\u0627\u0631.",
          "\u0627\u0644\u0641\u0627\u0631\u0643\u064a\u0648\u0646 \u0644\u064a\u0633\u0648\u0627 \u062e\u0631\u0627\u0641\u0629 \u0628\u0639\u064a\u062f\u0629. \u0625\u0646\u0647\u0645 \u0645\u0646\u0638\u0645\u0648\u0646 \u0648\u0635\u0628\u0648\u0631\u0648\u0646 \u0648\u0648\u062d\u0634\u064a\u0648\u0646 \u0639\u0646\u062f \u0627\u0644\u062d\u0627\u062c\u0629. \u0641\u064a \u0627\u0644\u0635\u062e\u0648\u0631 \u0627\u0644\u0628\u0631\u0643\u0627\u0646\u064a\u0629\u060c \u064a\u0632\u0646 \u0627\u0644\u0645\u0644\u0648\u0643 \u0627\u0644\u0642\u062f\u0627\u0645\u0649 \u0648\u0627\u0644\u0625\u062e\u0648\u0629 \u0627\u0644\u0637\u0645\u0648\u062d\u0648\u0646 \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0636\u062f \u0627\u0644\u062c\u0648\u0639\u060c \u0648\u0627\u0644\u0627\u0646\u062a\u0642\u0627\u0645 \u0636\u062f \u0627\u0644\u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a\u0629. \u0644\u0627 \u064a\u062f\u0627\u0647\u0645\u0648\u0646 \u0627\u0644\u0642\u0631\u0649 \u0641\u0642\u0637. \u064a\u0647\u0627\u062c\u0645\u0648\u0646 \u0627\u0644\u064a\u0642\u064a\u0646\u060c \u0627\u0644\u062d\u0628\u0648\u0628 \u0648\u0627\u0644\u0642\u0648\u0627\u0631\u0628 \u0648\u0627\u0644\u0633\u062c\u0644\u0627\u062a \u0648\u0623\u0646\u0645\u0627\u0637 \u0627\u0644\u062f\u0648\u0631\u064a\u0627\u062a \u0648\u0627\u0644\u062e\u0648\u0641 \u064a\u0635\u0628\u062d\u0648\u0646 \u0623\u0633\u0644\u062d\u0629. \u0625\u0646 \u0633\u064a\u0637\u0631\u062a\u0647\u0645 \u0639\u0644\u0649 \u0627\u0644\u0645\u0645\u0631 \u2014 \u0627\u0644\u062d\u0644\u0642 \u0627\u0644\u0636\u064a\u0642 \u0628\u064a\u0646 \u0627\u0644\u0623\u0631\u0627\u0636\u064a \u0627\u0644\u0645\u0646\u062e\u0641\u0636\u0629 \u0648\u0627\u0644\u062c\u0628\u0644 \u2014 \u064a\u062d\u0648\u0644 \u0627\u0644\u062c\u063a\u0631\u0627\u0641\u064a\u0627 \u0625\u0644\u0649 \u0642\u0648\u0629\u060c \u0648\u0643\u0644 \u062d\u0631\u0643\u0629 \u0639\u0628\u0631\u0647 \u062a\u062d\u0645\u0644 \u062a\u0643\u0644\u0641\u0629.",
          "\u0645\u0639 \u0627\u0646\u062a\u0634\u0627\u0631 \u0627\u0644\u063a\u0627\u0631\u0627\u062a \u0648\u062a\u0639\u0645\u0642 \u0646\u0642\u0635 \u0627\u0644\u062c\u0632\u064a\u0631\u0629\u060c \u064a\u062a\u0645 \u0633\u062d\u0628 \u0623\u062f\u0631\u064a\u0627\u0646 \u0645\u0646 \u0627\u0644\u0645\u0646\u0641\u0649 \u0625\u0644\u0649 \u0627\u0644\u0642\u064a\u0627\u062f\u0629. \u0625\u0646\u0647 \u0644\u0627 \u064a\u062f\u0639\u064a \u0627\u0644\u0633\u0644\u0637\u0629 \u061b \u064a\u0628\u062f\u0623 \u0627\u0644\u0622\u062e\u0631\u0648\u0646 \u0641\u064a \u0627\u0644\u0627\u0639\u062a\u0645\u0627\u062f \u0639\u0644\u064a\u0647 \u0644\u0623\u0646\u0647 \u064a\u0631\u0649 \u0628\u0646\u064a\u0629 \u0627\u0644\u062e\u0637\u0631 \u0642\u0628\u0644 \u0623\u0646 \u064a\u0633\u0645\u064a\u0647 \u0623\u064a \u0634\u062e\u0635 \u0622\u062e\u0631. \u064a\u062d\u0648\u0644 \u063a\u0631\u064a\u063a\u0631 \u0627\u0644\u0646\u0643\u0627\u062a \u0625\u0644\u0649 \u062d\u0631\u0643\u0629 \u0648\u0625\u0644\u0647\u0627\u0621 \u0648\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0642\u064a\u062f \u0627\u0644\u062d\u064a\u0627\u0629. \u064a\u062c\u0644\u0628 \u062a\u0648\u0645\u0627\u0633 \u0627\u0644\u0627\u0646\u0636\u0628\u0627\u0637 \u0627\u0644\u0635\u0639\u0628 \u0644\u0631\u062c\u0644 \u064a\u0639\u0631\u0641 \u0628\u0627\u0644\u0636\u0628\u0637 \u0645\u0627 \u0647\u064a \u062a\u0643\u0627\u0644\u064a\u0641 \u0627\u0644\u062d\u0645\u0627\u064a\u0629. \u0645\u0639\u064b\u0627\u060c \u064a\u0635\u0628\u062d\u0648\u0646 \u0634\u064a\u0626\u064b\u0627 \u0644\u0627 \u064a\u0645\u0643\u0646 \u0644\u0644\u0642\u0635\u0631 \u062a\u062d\u062f\u064a\u062f\u0647 \u0628\u0633\u0647\u0648\u0644\u0629: \u0644\u0627 \u0627\u0644\u0645\u062a\u0645\u0631\u062f\u064a\u0646\u060c \u0648\u0644\u0627 \u0627\u0644\u0645\u0648\u0627\u0644\u064a\u0646\u060c \u0648\u0644\u0627 \u062c\u0646\u0648\u062f \u0627\u0644\u062a\u0627\u062c \u2014 \u0648\u0644\u0643\u0646 \u0627\u0644\u0631\u062c\u0627\u0644 \u0627\u0644\u0630\u064a\u0646 \u064a\u062a\u0635\u0631\u0641\u0648\u0646 \u062d\u064a\u062b \u0641\u0634\u0644 \u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0631\u0633\u0645\u064a.",
          "\u062b\u0645 \u0642\u064f\u062a\u0644 \u0627\u0644\u0645\u0644\u0643 \u0623\u0648\u0631\u064a\u0644\u064a\u0648\u0633.",
          "\u0642\u0628\u0644 \u0623\u0646 \u064a\u0635\u0628\u062d \u0627\u0644\u062d\u0632\u0646 \u062d\u0642\u064a\u0642\u0629\u060c \u064a\u062d\u0648\u0644 \u0645\u0627\u0631\u0643\u0648\u0633 \u0627\u0644\u0644\u064a\u0644\u0629 \u0625\u0644\u0649 \u062d\u0633\u0627\u0628 \u0631\u0633\u0645\u064a. \u062a\u0635\u0628\u062d \u0627\u0644\u062c\u062b\u062b \u0623\u062f\u0644\u0629 \u0641\u0642\u0637 \u0639\u0646\u062f\u0645\u0627 \u062a\u062e\u062f\u0645 \u0627\u0644\u0645\u0644\u0643 \u0627\u0644\u062c\u062f\u064a\u062f. \u064a\u062e\u062a\u0641\u064a \u0627\u0644\u0634\u0647\u0648\u062f \u0641\u064a \u0635\u0645\u062a. \u064a\u062a\u0645 \u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0633\u062c\u0644\u0627\u062a \u0623\u0648 \u062a\u063a\u064a\u064a\u0631\u0647\u0627 \u0623\u0648 \u0625\u0639\u0627\u062f\u0629 \u062a\u0648\u062c\u064a\u0647\u0647\u0627. \u062a\u0628\u062f\u0623 \u0647\u064a\u0644\u0627\u0646\u0629\u060c \u0627\u0644\u0623\u0643\u062b\u0631 \u0628\u0631\u0648\u062f\u0629 \u0648\u0648\u0636\u0648\u062d\u064b\u0627 \u0645\u0645\u0627 \u062a\u0641\u0647\u0645\u0647 \u0627\u0644\u0645\u062d\u0643\u0645\u0629\u060c \u0641\u064a \u0641\u0635\u0644 \u0645\u0627 \u0647\u0648 \u062d\u0642\u064a\u0642\u064a \u0639\u0645\u0627 \u064a\u0645\u0643\u0646 \u0625\u062b\u0628\u0627\u062a\u0647. \u062a\u062e\u0627\u0637\u0631 \u0644\u064a\u0641\u064a\u0627 \u0628\u0643\u0644 \u0634\u064a\u0621 \u0644\u0648\u0636\u0639 \u0627\u0644\u0645\u0641\u062a\u0627\u062d \u0627\u0644\u0635\u062d\u064a\u062d \u0641\u064a \u0627\u0644\u064a\u062f \u0627\u0644\u064a\u0645\u0646\u0649. \u064a\u0642\u064a\u0633 \u0641\u0627\u0631\u064a\u0646 \u0627\u0644\u0648\u0644\u0627\u0621 \u0636\u062f \u0627\u0644\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0630\u064a \u062e\u062f\u0645\u0647 \u0630\u0627\u062a \u0645\u0631\u0629. \u0648\u064a\u062a\u0639\u0644\u0645 \u0645\u0627\u0631\u0643\u0648\u0633\u060c \u0627\u0644\u0630\u064a \u062a\u0648\u062c \u0642\u0628\u0644 \u0623\u0646 \u062a\u062a\u0645\u0643\u0646 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0645\u0646 \u0627\u0644\u062a\u0646\u0641\u0633\u060c \u0645\u062f\u0649 \u0633\u0631\u0639\u0629 \u062c\u0639\u0644 \u0627\u0644\u062e\u0648\u0641 \u0625\u062f\u0627\u0631\u064a\u064b\u0627.",
          "\u064a\u0635\u0628\u062d \u0627\u0644\u0637\u0639\u0627\u0645 \u0631\u0627\u0641\u0639\u0629 \u0645\u0627\u0644\u064a\u0629\u060c \u0648\u062a\u0635\u0628\u062d \u0627\u0644\u062d\u0631\u0643\u0629 \u0625\u0630\u0646\u064b\u0627. \u064a\u0635\u0628\u062d \u0627\u0644\u0625\u062c\u0631\u0627\u0621 \u0634\u0641\u0631\u0629.",
          "\u0628\u062d\u0644\u0648\u0644 \u0627\u0644\u0648\u0642\u062a \u0627\u0644\u0630\u064a \u062a\u0628\u062f\u0623 \u0641\u064a\u0647 \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0627\u0644\u0645\u0643\u0628\u0648\u062a\u0629 \u0641\u064a \u0627\u0644\u0627\u0646\u062a\u0634\u0627\u0631 \u062e\u0627\u0631\u062c \u0633\u064a\u0637\u0631\u0629 \u0627\u0644\u0642\u0635\u0631\u060c \u0644\u0645 \u062a\u0639\u062f \u0623\u0648\u0631\u064a\u0644\u064a\u0627 \u062a\u062c\u0627\u062f\u0644 \u062d\u0648\u0644 \u0627\u0644\u062e\u0631\u0627\u0641\u0627\u062a. \u0625\u0646\u0647\u0627 \u062a\u062a\u062c\u0627\u062f\u0644 \u062d\u0648\u0644 \u0627\u0644\u0634\u0631\u0639\u064a\u0629. \u0644\u0645 \u064a\u0639\u062f \u0627\u0644\u062c\u0628\u0644 \u0628\u0627\u0644\u0625\u0646\u0642\u0627\u0630. \u0644\u0645 \u062a\u0643\u0646 \u0627\u0644\u0643\u0644\u0645\u0627\u062a \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0622\u0645\u0646\u0629 \u0623\u0628\u062f\u064b\u0627. \u0645\u0627 \u0623\u0632\u0627\u0644\u0647 \u0627\u0644\u0642\u0635\u0631 \u0645\u0646 \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0642\u062f \u064a\u0643\u0648\u0646 \u0628\u0627\u0644\u0636\u0628\u0637 \u0645\u0627 \u062a\u062d\u062a\u0627\u062c \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0625\u0644\u0649 \u062a\u0630\u0643\u0631\u0647.",
          "\u062a\u062a\u062c\u0645\u0639 \u0627\u0644\u062d\u0631\u0628 \u062f\u0648\u0646 \u0627\u0646\u062a\u0638\u0627\u0631 \u0627\u0644\u0625\u0639\u0644\u0627\u0646: \u0627\u0644\u0642\u0635\u0631 \u0636\u062f \u0627\u0644\u0635\u062e\u0648\u0631\u060c \u0648\u0627\u0644\u062a\u0627\u062c \u0636\u062f \u0627\u0644\u0633\u062c\u0644\u060c \u0648\u0627\u0644\u062c\u0648\u0639 \u0636\u062f \u0627\u0644\u0637\u0627\u0639\u0629\u060c \u0648\u0627\u0644\u0630\u0627\u0643\u0631\u0629 \u0636\u062f \u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0645\u062e\u062a\u0648\u0645\u0629 \u0641\u064a \u0627\u0644\u0642\u0627\u0646\u0648\u0646. \u0644\u0627 \u064a\u0632\u0627\u0644 \u0645\u0627\u0631\u0643\u0648\u0633 \u064a\u062d\u0645\u0644 \u0645\u0648\u0631 \u0641\u0627\u0644\u0627\u0633\u060c \u0644\u0643\u0646 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0648\u0631\u0627\u0621 \u0628\u0648\u0627\u0628\u0627\u062a\u0647\u0627 \u0644\u0645 \u062a\u0639\u062f \u0645\u062a\u0623\u0643\u062f\u0629 \u0645\u0646 \u0623\u0646\u0647 \u064a\u062d\u0645\u0644\u0647\u0627. \u0623\u0635\u0628\u062d \u0623\u062f\u0631\u064a\u0627\u0646 \u0645\u0634\u0643\u0644\u0629 \u0644\u0627 \u064a\u0645\u0643\u0646 \u0644\u0623\u064a \u0633\u062c\u0646 \u0627\u062d\u062a\u0648\u0627\u0626\u0647\u0627 \u0628\u0627\u0644\u0643\u0627\u0645\u0644. \u0623\u0635\u0628\u062d \u0627\u0644\u0645\u0645\u0631 \u062d\u0644\u0642 \u0627\u0644\u062d\u0631\u0628 \u0627\u0644\u0642\u0627\u062f\u0645\u0629.",
          "\u0648\u0628\u0639\u064a\u062f\u064b\u0627 \u0639\u0628\u0631 \u0627\u0644\u0628\u062d\u0631\u060c \u0644\u0645 \u064a\u0644\u062a\u0626\u0645 \u0627\u0644\u062c\u0631\u062d \u0627\u0644\u0630\u064a \u062f\u0641\u0646\u062a\u0647 \u0623\u0648\u0631\u064a\u0644\u064a\u0627 \u0641\u064a \u0633\u062c\u0644\u0627\u062a\u0647\u0627. \u0628\u0639\u062f \u062b\u0644\u0627\u062b\u064a\u0646 \u0639\u0627\u0645\u064b\u0627 \u0645\u0646 \u0627\u062e\u062a\u0641\u0627\u0621 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0627\u0644\u0630\u064a \u0636\u0631\u0628 \u0627\u0644\u0634\u0627\u0637\u0626 \u0627\u0644\u0628\u0631\u0643\u0627\u0646\u064a \u0644\u0644\u062c\u0632\u064a\u0631\u0629 \u0648\u062a\u062d\u0648\u0644\u0647 \u0625\u0644\u0649 \u0643\u0627\u0631\u062b\u0629\u060c \u0628\u062f\u0623 \u0627\u0644\u0635\u0645\u062a \u0648\u0631\u0627\u0621 \u0627\u0644\u0645\u0627\u0621 \u0641\u064a \u0627\u0644\u0625\u062c\u0627\u0628\u0629.",
          "\u064a\u0638\u0647\u0631 \u0623\u0633\u0637\u0648\u0644 \u0641\u064a \u0627\u0644\u0623\u0641\u0642.",
          "\u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0644\u0627 \u062a\u0641\u0647\u0645 \u062d\u062a\u0649 \u0627\u0644\u0622\u0646 \u0645\u0627 \u0647\u0648 \u0642\u0627\u062f\u0645."
        ],
        "wordCount": "\u0639\u062f\u062f \u0627\u0644\u0643\u0644\u0645\u0627\u062a: 115,000 \u0643\u0644\u0645\u0629",
        "rights": "\u0627\u0644\u062d\u0642\u0648\u0642 \u0648\u0627\u0644\u0627\u0633\u062a\u0641\u0633\u0627\u0631\u0627\u062a",
        "mapCaption": "\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a \u2014 \u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u0623\u0648\u0644",
        "coverAlt": "\u063a\u0644\u0627\u0641 \u0627\u0644\u0633\u0643\u0648\u0646 \u0648\u0627\u0644\u0627\u062d\u062a\u0631\u0627\u0642",
        "mapAlt": "\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0633\u0643\u0648\u0646 \u0648\u0627\u0644\u0627\u062d\u062a\u0631\u0627\u0642"
      },
      {
        "ordinal": "\u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u062b\u0627\u0646\u064a \u0645\u0646 \u0645\u0645\u0644\u0643\u0629 \u0641\u0648\u0647\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646",
        "title": "\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064a\u0629 \u0627\u0644\u062f\u0641\u0627\u062a\u0631",
        "paragraphs": [
          "\u0639\u0628\u0631 \u0627\u0644\u0628\u062d\u0631\u060c \u062a\u0628\u062f\u0623 \u0627\u0644\u062d\u0631\u0628 \u0642\u0628\u0644 \u0623\u0646 \u062a\u062a\u062d\u0631\u0643 \u0627\u0644\u0633\u0641\u0646.",
          "\u0642\u0628\u0644 \u062b\u0644\u0627\u062b\u064a\u0646 \u0639\u0627\u0645\u064b\u0627\u060c \u0627\u0628\u062a\u0644\u0639 \u0627\u0644\u0628\u062d\u0631 \u0645\u0627\u0626\u062a\u064a \u0633\u0641\u064a\u0646\u0629 \u0645\u0627\u0631\u064a\u0627\u0646\u064a\u0629.",
          "\u0644\u0645 \u064a\u0628\u062a\u0644\u0639 \u0627\u0644\u062f\u064a\u0646.",
          "\u0641\u064a \u0643\u064a\u0634\u0648\u060c \u0639\u0627\u0635\u0645\u0629 \u0645\u064a\u0646\u0627\u0621 \u0645\u0627\u0631\u064a\u0627\u060c \u0623\u0635\u0628\u062d\u062a \u0627\u0644\u0623\u0631\u0635\u0641\u0629 \u0627\u0644\u0641\u0627\u0631\u063a\u0629 \u062c\u0632\u0621\u064b\u0627 \u0645\u0646 \u0627\u0644\u0647\u0646\u062f\u0633\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a\u0629 \u0644\u0644\u0645\u062f\u064a\u0646\u0629. \u062a\u0631\u062a\u0641\u0639 \u0623\u062d\u0648\u0627\u0636 \u0628\u0646\u0627\u0621 \u0627\u0644\u0633\u0641\u0646 \u062d\u064a\u062b \u0643\u0627\u0646 \u0627\u0644\u062d\u0632\u0646 \u0644\u0627 \u064a\u0632\u0627\u0644 \u0642\u0627\u0626\u0645\u0627\u064b. \u062a\u062a\u0634\u0643\u0644 \u0647\u064a\u0627\u0643\u0644 \u062c\u062f\u064a\u062f\u0629 \u062a\u062d\u062a \u0627\u0644\u0645\u0637\u0631\u0642\u0629 \u0648\u0627\u0644\u062d\u0628\u0644 \u0648\u0627\u0644\u0627\u0646\u0636\u0628\u0627\u0637 \u0627\u0644\u0637\u0642\u0648\u0633\u064a. \u0623\u0645\u0636\u0649 \u0627\u0644\u0645\u0644\u0643 \u0634\u064a\u0646 \u062b\u0644\u0627\u062b\u0629 \u0639\u0642\u0648\u062f \u0641\u064a \u0625\u0639\u0627\u062f\u0629 \u0628\u0646\u0627\u0621 \u0644\u064a\u0633 \u0641\u0642\u0637 \u0623\u0633\u0637\u0648\u0644\u060c \u0648\u0644\u0643\u0646 \u0627\u0644\u062d\u0642 \u0641\u064a \u0627\u0644\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646\u064a\u0629 \u0627\u0644\u062a\u064a \u0643\u0633\u0631\u062a \u0642\u064a\u0627\u062f\u0629 \u0645\u0627\u0631\u064a\u0627 \u0644\u0644\u0628\u062d\u0631 \u2014 \u0648\u0631\u0628\u0645\u0627 \u0623\u062e\u0630 \u0645\u0646\u0647 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0648\u062d\u064a\u062f \u0627\u0644\u0630\u064a \u0644\u0645 \u064a\u062a\u0645\u0643\u0646 \u0623\u0628\u062f\u064b\u0627 \u0645\u0646 \u062f\u0641\u0646\u0647: \u0625\u0644\u064a\u0627\u0646\u0627\u060c \u0623\u062e\u062a\u0647\u060c \u0641\u0642\u062f\u062a \u0645\u0627 \u0648\u0631\u0627\u0621 \u0627\u0644\u0645\u0627\u0621 \u0648\u062d\u0648\u0635\u0631\u062a \u062f\u0627\u062e\u0644 \u0627\u0644\u0635\u0645\u062a \u0641\u0634\u0644\u062a \u0645\u0627\u0631\u064a\u0627 \u0641\u064a \u0639\u0628\u0648\u0631\u0647.",
          "\u0627\u0644\u0622\u0646 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u062c\u0627\u0647\u0632 \u062a\u0642\u0631\u064a\u0628\u064b\u0627.",
          "\u0644\u0643\u0646 \u0627\u0644\u0633\u0641\u0646 \u0644\u0627 \u062a\u0646\u0647\u0636 \u0645\u0646 \u0627\u0644\u062d\u0632\u0646 \u0648\u062d\u062f\u0647. \u062a\u062d\u062a\u0627\u062c \u0627\u0644\u062d\u0631\u0628 \u0625\u0644\u0649 \u0627\u0644\u0623\u062e\u0634\u0627\u0628 \u0648\u0627\u0644\u062d\u062f\u064a\u062f \u0648\u0627\u0644\u062d\u0628\u0627\u0644 \u0648\u0627\u0644\u0637\u0639\u0627\u0645 \u0627\u0644\u0645\u062d\u0641\u0648\u0638 \u0648\u0627\u0644\u0639\u0645\u0627\u0644\u0629 \u0627\u0644\u0645\u0627\u0647\u0631\u0629 \u0648\u0627\u0644\u062a\u0648\u0642\u064a\u0639\u0627\u062a \u0648\u0627\u0644\u0625\u0630\u0646 \u0648\u0627\u0644\u0630\u0647\u0628 \u0627\u0644\u0630\u064a \u064a\u062a\u062d\u0631\u0643 \u0639\u0628\u0631 \u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u062f\u0648\u0646 \u0627\u0639\u062a\u0630\u0627\u0631. \u0644\u0630\u0644\u0643\u060c \u062a\u062d\u062a\u0627\u062c \u0645\u0627\u0631\u064a\u0627 \u0625\u0644\u0649 \u062f\u0627\u0631\u064a\u0627.",
          "\u062a\u062a\u062c\u0647 \u0627\u0644\u0623\u0645\u064a\u0631\u0629 \u0645\u0627\u064a \u062c\u0646\u0648\u0628\u0627\u064b \u0625\u0644\u0649 \u0645\u064a\u0647\u0631\u0627\u0643\u0627\u0646\u060c \u0639\u0627\u0635\u0645\u0629 \u062f\u0627\u0631\u064a\u0627 \u0627\u0644\u062f\u0627\u062e\u0644\u064a\u0629\u060c \u062d\u064a\u062b \u0644\u0627 \u062a\u0635\u0631\u062e \u0627\u0644\u0633\u0644\u0637\u0629 \u0645\u0646 \u0627\u0644\u0634\u0631\u0641\u0627\u062a \u0623\u0648 \u062a\u0633\u064a\u0631 \u062a\u062d\u062a \u0627\u0644\u0644\u0627\u0641\u062a\u0627\u062a. \u064a\u062a\u0645 \u062e\u062a\u0645\u0647 \u0648\u0625\u064a\u062f\u0627\u0639\u0647 \u0648\u0634\u0647\u0627\u062f\u062a\u0647 \u0648\u062a\u0648\u062c\u064a\u0647\u0647 \u0648\u062a\u0623\u062e\u064a\u0631\u0647 \u0648\u0627\u0644\u062a\u0635\u0631\u064a\u062d \u0628\u0647 \u0648\u062c\u0639\u0644\u0647 \u0642\u0627\u0628\u0644\u0627\u064b \u0644\u0644\u062a\u0646\u0641\u064a\u0630. \u0641\u064a \u062f\u0627\u0631\u064a\u0627\u060c \u0645\u0627 \u064a\u062a\u0645 \u062a\u0633\u062c\u064a\u0644\u0647 \u064a\u0635\u0628\u062d \u062d\u0642\u064a\u0642\u0629.",
          "\u0645\u0627 \u064a\u062a\u0623\u062e\u0631 \u064a\u0628\u062f\u0623 \u0641\u064a \u0627\u0644\u0627\u062e\u062a\u0641\u0627\u0621.",
          "\u0645\u0647\u0645\u0629 \u0645\u0627\u064a \u0628\u0633\u064a\u0637\u0629 \u0641\u0642\u0637 \u0641\u064a \u0627\u0644\u0645\u0638\u0647\u0631: \u062a\u0623\u0645\u064a\u0646 \u0627\u0644\u062a\u0645\u0648\u064a\u0644 \u0627\u0644\u0630\u064a \u0645\u0646 \u0634\u0623\u0646\u0647 \u062a\u0633\u0631\u064a\u0639 \u0639\u0648\u062f\u0629 \u0645\u0627\u0631\u064a\u0627 \u0625\u0644\u0649 \u0627\u0644\u0628\u062d\u0631 \u062f\u0648\u0646 \u0627\u0644\u0633\u0645\u0627\u062d \u0644\u062f\u0627\u0631\u064a\u0627 \u0628\u062a\u062d\u0648\u064a\u0644 \u0627\u0644\u0645\u0633\u0627\u0639\u062f\u0629 \u0625\u0644\u0649 \u0645\u0644\u0643\u064a\u0629. \u064a\u062c\u0628 \u0623\u0646 \u062a\u0633\u0623\u0644 \u062f\u0648\u0646 \u0623\u0646 \u062a\u0628\u062f\u0648 \u0636\u0639\u064a\u0641\u0629\u060c \u0648\u062a\u062a\u0641\u0627\u0648\u0636 \u062f\u0648\u0646 \u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0642\u064a\u0627\u062f\u0629\u060c \u0648\u062a\u0639\u0648\u062f \u0628\u0634\u0631\u0648\u0637 \u0642\u0648\u064a\u0629 \u0628\u0645\u0627 \u064a\u0643\u0641\u064a \u0644\u0644\u0646\u062c\u0627\u0629 \u0645\u0646 \u0627\u0644\u0631\u062c\u0627\u0644 \u0627\u0644\u0630\u064a\u0646 \u064a\u0646\u062a\u0638\u0631\u0648\u0646 \u0641\u064a \u0627\u0644\u0645\u0646\u0632\u0644 \u0644\u064a\u0635\u0641\u0648\u0627 \u0627\u0644\u0646\u0635\u0631 \u0628\u0627\u0644\u0625\u0630\u0644\u0627\u0644.",
          "\u0627\u0644\u062c\u0646\u0631\u0627\u0644 \u0643\u0627\u064a\u062a\u0648 \u0647\u0648 \u0648\u0627\u062d\u062f \u0645\u0646 \u0647\u0624\u0644\u0627\u0621 \u0627\u0644\u0631\u062c\u0627\u0644. \u0628\u0627\u0631\u062f \u0648\u0645\u0646\u0636\u0628\u0637 \u0648\u062e\u0637\u064a\u0631 \u0641\u064a \u0637\u0631\u064a\u0642 \u0627\u0644\u0631\u062c\u0627\u0644 \u0627\u0644\u0630\u064a\u0646 \u064a\u0641\u0636\u0644\u0648\u0646 \u0627\u0644\u0639\u0642\u064a\u062f\u0629 \u0639\u0644\u0649 \u0627\u0644\u062a\u0639\u0627\u0641\u064a\u060c \u0648\u064a\u0639\u062a\u0642\u062f \u0623\u0646 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u064a\u062c\u0628 \u0623\u0646 \u064a\u0639\u0648\u062f \u0645\u0646 \u062e\u0644\u0627\u0644 \u0627\u0644\u0642\u0648\u0629 \u0648\u0644\u064a\u0633 \u0627\u0644\u062a\u0628\u0639\u064a\u0629. \u0625\u0630\u0627 \u0646\u062c\u062d\u062a \u0645\u0627\u064a\u060c \u0641\u0633\u064a\u0642\u0648\u0645 \u0628\u062a\u0633\u0645\u064a\u0629 \u062a\u0642\u062f\u064a\u0645 \u0627\u0644\u0646\u062c\u0627\u062d. \u0625\u0630\u0627 \u0641\u0634\u0644\u062a\u060c \u0641\u0633\u0648\u0641 \u064a\u0635\u0641 \u0627\u0644\u0641\u0634\u0644 \u0628\u0623\u0646\u0647 \u0623\u0645\u0631 \u0644\u0627 \u0645\u0641\u0631 \u0645\u0646\u0647. \u0628\u062c\u0627\u0646\u0628\u0647 \u064a\u062a\u062d\u0631\u0643 \u0623\u0643\u064a\u0631\u0627\u060c \u0631\u0634\u064a\u0642\u060c \u0645\u0644\u0627\u062d\u0638\u060c \u0648\u0633\u0627\u0645 \u0628\u0647\u062f\u0648\u0621 \u2014 \u0627\u0645\u0631\u0623\u0629 \u062a\u062f\u0631\u0643 \u0623\u0646 \u0627\u0644\u0633\u0645\u0639\u0629 \u064a\u0645\u0643\u0646 \u0623\u0646 \u062a\u062c\u0631\u062d \u0642\u0628\u0644 \u0648\u0642\u062a \u0637\u0648\u064a\u0644 \u0645\u0646 \u0648\u0635\u0648\u0644 \u0627\u0644\u062d\u0642\u0627\u0626\u0642 \u0644\u0644\u062f\u0641\u0627\u0639 \u0639\u0646\u0647\u0627.",
          "\u0627\u0644\u0637\u0631\u064a\u0642 \u0625\u0644\u0649 \u0645\u0647\u0631\u0643\u0627\u0646 \u064a\u0635\u0628\u062d \u0633\u0627\u062d\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629 \u0627\u0644\u0623\u0648\u0644\u0649.",
          "\u062d\u0627\u0631\u0633 \u0645\u064a\u062a\u060c \u0648\u0631\u0642\u0629 \u0641\u064a \u063a\u064a\u0631 \u0645\u062d\u0644\u0647\u0627 \u0633\u0642\u0648\u0637 \u0635\u062e\u0631\u064a \u0641\u064a \u0627\u0644\u0648\u0627\u062f\u064a. \u0627\u0644\u0633\u062c\u0644\u0627\u062a \u0627\u0644\u0645\u0639\u062f\u0644\u0629. \u0642\u0644\u0642 \u0647\u0627\u0645\u0633 \u0645\u0646 \u0642\u0628\u0644 \u0627\u0644\u0631\u0643\u0627\u0628 \u0627\u0644\u0630\u064a\u0646 \u064a\u0639\u062a\u0642\u062f\u0648\u0646 \u0623\u0646\u0647\u0645 \u064a\u0643\u0631\u0631\u0648\u0646 \u0641\u0642\u0637 \u0645\u0627 \u0633\u0645\u0639\u0648\u0647. \u062a\u062a\u0639\u0644\u0645 \u0645\u0627\u064a \u0628\u0633\u0631\u0639\u0629 \u0623\u0646 \u0627\u0644\u0647\u062c\u0648\u0645 \u0639\u0644\u064a\u0647\u0627 \u0644\u064a\u0633 \u0645\u0635\u0645\u0645\u064b\u0627 \u0644\u0625\u064a\u0642\u0627\u0641 \u062c\u0633\u062f\u0647\u0627. \u0648\u0647\u064a \u0645\u0635\u0645\u0645\u0629 \u0644\u062c\u0639\u0644\u0647\u0627 \u062a\u0635\u0644 \u0645\u062a\u0631\u062c\u0645\u0629 \u0628\u0627\u0644\u0641\u0639\u0644.",
          "\u0641\u064a \u0645\u0647\u0631\u0627\u0643\u0627\u0646\u060c \u062a\u0631\u0649 \u0627\u0644\u0623\u0645\u064a\u0631\u0629 \u0623\u0632\u0627\u062f\u0647 \u0646\u0641\u0633 \u0627\u0644\u062d\u0631\u0628 \u0645\u0646 \u0627\u0644\u062c\u0627\u0646\u0628 \u0627\u0644\u0622\u062e\u0631 \u0645\u0646 \u062f\u0641\u062a\u0631 \u0627\u0644\u0623\u0633\u062a\u0627\u0630. \u0648\u0647\u064a \u062a\u0642\u0631\u0623 \u0627\u0644\u0645\u062e\u0627\u0644\u0641\u0627\u062a \u0641\u064a \u0627\u0644\u0623\u062e\u062a\u0627\u0645 \u0648\u0633\u0644\u0627\u0633\u0644 \u0627\u0644\u062a\u062a\u0627\u0628\u0639 \u0648\u062a\u0635\u0646\u064a\u0641\u0627\u062a \u0627\u0644\u0648\u062b\u0627\u0626\u0642 \u0642\u0628\u0644 \u0623\u0646 \u064a\u0641\u0647\u0645 \u0623\u064a \u0634\u062e\u0635 \u0622\u062e\u0631 \u0623\u0646 \u0627\u0644\u0641\u062e \u0642\u062f \u062a\u0645 \u0628\u0646\u0627\u0624\u0647 \u0628\u0627\u0644\u0641\u0639\u0644. \u0625\u0646\u0647\u0627 \u062a\u0639\u0631\u0641 \u0645\u0627 \u064a\u0645\u0643\u0646 \u0623\u0646 \u062a\u0642\u062f\u0645\u0647 \u0645\u062d\u0643\u0645\u062a\u0647\u0627 \u0644\u0645\u0627\u0631\u064a\u0627. \u0643\u0645\u0627 \u0623\u0646\u0647\u0627 \u062a\u0639\u0631\u0641 \u0645\u0627 \u0633\u064a\u062d\u0627\u0648\u0644 \u0631\u062c\u0627\u0644 \u0645\u062b\u0644 \u0623\u0631\u0641\u0627\u0646\u062f \u0625\u062e\u0641\u0627\u0621\u0647 \u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0631\u0636.",
          "\u0642\u0636\u0649 \u0623\u0631\u0641\u0627\u0646\u062f\u060c \u0632\u0648\u062c \u0632\u0648\u062c\u0629 \u0622\u0632\u0627\u062f\u064a \u0648\u0644\u0643\u0646 \u0644\u064a\u0633 \u0641\u064a \u0648\u0644\u0627\u0621\u060c \u0633\u0646\u0648\u0627\u062a \u0641\u064a \u062f\u0631\u0627\u0633\u0629 \u0622\u0644\u064a\u0629 \u0627\u0644\u0633\u0644\u0637\u0629 \u0645\u0646 \u063a\u0631\u0641 \u0644\u0645 \u062a\u0643\u0646 \u0645\u0644\u0643\u064b\u0627 \u0644\u0647 \u0623\u0628\u062f\u064b\u0627. \u0625\u0646\u0647 \u0635\u0628\u0648\u0631 \u0648\u0645\u0633\u062a\u0627\u0621 \u0648\u0623\u0646\u064a\u0642 \u0648\u0644\u0627 \u064a\u0631\u062d\u0645. \u0645\u0639 \u0628\u0627\u0628\u0627\u0643 \u2014 \u0645\u0634\u063a\u0644\u0647 \u0627\u0644\u0644\u064a\u0646 \u0644\u0644\u062f\u064a\u0648\u0646 \u0648\u0627\u0644\u0643\u062a\u0628\u0629 \u0648\u0627\u0644\u0645\u0645\u0631\u0627\u062a \u0648\u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0642\u0630\u0631\u0629 \u2014 \u064a\u062d\u0648\u0644 \u0627\u0644\u0625\u062c\u0631\u0627\u0621 \u0625\u0644\u0649 \u0633\u0644\u0627\u062d. \u0644\u0627 \u064a\u062d\u062a\u0627\u062c\u0648\u0646 \u0625\u0644\u0649 \u062c\u064a\u0648\u0634. \u0644\u062f\u064a\u0647\u0645 \u0642\u0633\u0627\u0626\u0645 \u062a\u0648\u062c\u064a\u0647\u060c \u0648\u063a\u0631\u0641 \u0641\u0642\u0645\u0629\u060c \u0648\u0634\u0647\u0648\u062f \u0645\u062a\u0639\u0628\u0648\u0646\u060c \u0648\u0645\u0647\u0631\u0628\u0648\u0646 \u0645\u062f\u0641\u0648\u0639\u0648\u0646\u060c \u0648\u0627\u062a\u0647\u0627\u0645\u0627\u062a \u0643\u0627\u0630\u0628\u0629\u060c \u0648\u0631\u062c\u0627\u0644 \u0639\u0644\u0649 \u0627\u0633\u062a\u0639\u062f\u0627\u062f \u0644\u0644\u0642\u062a\u0644 \u0642\u0628\u0644 \u0623\u0646 \u064a\u062a\u0645 \u0646\u0637\u0642 \u0627\u0644\u0627\u0633\u0645.",
          "\u062a\u0635\u0628\u062d \u0645\u0641\u0627\u0648\u0636\u0627\u062a \u0627\u0644\u0645\u0639\u0627\u0647\u062f\u0629 \u062d\u0631\u0628 \u0628\u0646\u0648\u062f.",
          "\u062d\u0642\u0648\u0642 \u0627\u0644\u0645\u0631\u0627\u0642\u0628. \u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u0644\u062d\u0642. \u0627\u0644\u0645\u062f\u0629. \u0627\u0644\u0639\u0644\u0627\u062c. \u0646\u0642\u0644 \u0627\u0644\u0625\u062f\u0627\u0631\u0629. \u0643\u0644 \u0639\u0628\u0627\u0631\u0629 \u0644\u0647\u0627 \u062d\u0627\u0641\u0629 \u062e\u0641\u064a\u0629. \u0642\u062f \u064a\u0635\u0628\u062d \u0643\u0644 \u0627\u0645\u062a\u064a\u0627\u0632 \u0633\u0644\u0633\u0644\u0629 \u0645\u0633\u062a\u0642\u0628\u0644\u064a\u0629. \u0639\u0628\u0631 \u0627\u0644\u0637\u0627\u0648\u0644\u0629\u060c \u062a\u0635\u0628\u062d \u0645\u0627\u064a \u0648\u0623\u0632\u0627\u062f\u0647 \u062d\u0644\u0641\u0627\u0621 \u063a\u064a\u0631 \u0631\u0627\u063a\u0628\u064a\u0646\u060c \u062b\u0645 \u0634\u064a\u0621 \u0623\u0643\u062b\u0631 \u062d\u062f\u0629 \u0648\u0623\u0643\u062b\u0631 \u0642\u064a\u0645\u0629: \u0627\u0645\u0631\u0623\u062a\u0627\u0646 \u062a\u0641\u0647\u0645\u0627\u0646 \u0623\u0646 \u0627\u0644\u0633\u064a\u0627\u062f\u0629 \u064a\u0645\u0643\u0646 \u0623\u0646 \u062a\u0636\u064a\u0639 \u062c\u0645\u0644\u0629 \u0648\u0627\u062d\u062f\u0629 \u0645\u0639\u0642\u0648\u0644\u0629 \u0641\u064a \u0643\u0644 \u0645\u0631\u0629.",
          "\u062a\u0641\u0648\u0632 \u0645\u0627\u064a \u0628\u0627\u0644\u0627\u062a\u0641\u0627\u0642 \u2014 \u0644\u0643\u0646 \u0627\u0644\u0641\u0648\u0632 \u0628\u0627\u0644\u0648\u062b\u064a\u0642\u0629 \u0644\u064a\u0633 \u0647\u0648 \u0646\u0641\u0633\u0647 \u0627\u0644\u0641\u0648\u0632 \u0628\u0645\u0639\u0646\u0627\u0647\u0627.",
          "\u0642\u0628\u0644 \u0623\u0646 \u062a\u063a\u0627\u062f\u0631 \u0645\u0647\u0631\u0643\u0627\u0646\u060c \u062a\u0633\u062d\u0628 \u0627\u0644\u0645\u0639\u0627\u0647\u062f\u0629 \u0627\u0644\u062f\u0645. \u0627\u0644\u062f\u062e\u0627\u0646 \u064a\u0643\u0633\u0631 \u0633\u0627\u062d\u0629 \u0627\u0644\u0645\u063a\u0627\u062f\u0631\u0629. \u062a\u0635\u0627\u0628 \u0627\u0644\u062e\u064a\u0648\u0644 \u0628\u0627\u0644\u0630\u0639\u0631. \u062a\u0632\u0631\u0639 \u0627\u0644\u0641\u0636\u0629. \u064a\u062a\u0645 \u062a\u0646\u0638\u064a\u0645 \u0627\u062a\u0647\u0627\u0645 \u0643\u0627\u0630\u0628. \u064a\u0628\u062f\u0623 \u0627\u0644\u0634\u0627\u0647\u062f \u0641\u064a \u0627\u0644\u0643\u0644\u0627\u0645 \u0648\u064a\u0642\u0637\u0639 \u0633\u0647\u0645 \u0627\u0644\u062c\u0645\u0644\u0629 \u0645\u0646 \u0635\u062f\u0631\u0647. \u0627\u0644\u0627\u062a\u0641\u0627\u0642 \u062d\u0642\u064a\u0642\u064a \u0628\u0645\u0627 \u0641\u064a\u0647 \u0627\u0644\u0643\u0641\u0627\u064a\u0629 \u0627\u0644\u0622\u0646 \u0628\u0639\u062f \u0623\u0646 \u0623\u0635\u0628\u062d \u0627\u0644\u0631\u062c\u0627\u0644 \u0639\u0644\u0649 \u0627\u0633\u062a\u0639\u062f\u0627\u062f \u0644\u0644\u0642\u062a\u0644 \u0645\u0646 \u062d\u0648\u0644\u0647.",
          "\u062a\u0639\u0648\u062f \u0645\u0627\u064a \u0625\u0644\u0649 \u0643\u0627\u064a\u0634\u0648 \u0628\u062a\u0645\u0648\u064a\u0644 \u0645\u0646 \u062f\u0627\u0631\u064a\u0627\u0646\u060c \u0648\u0634\u0631\u0648\u0637 \u0645\u062d\u062f\u062f\u0629\u060c \u0648\u0623\u062f\u0644\u0629 \u0645\u0643\u062a\u0648\u0628\u0629 \u0628\u0627\u0644\u062f\u0645. \u0648\u0645\u0639 \u0630\u0644\u0643\u060c \u062a\u0646\u062a\u0638\u0631 \u0643\u0627\u064a\u062a\u0648 \u0623\u062e\u0637\u0631 \u062d\u062c\u0629 \u0639\u0644\u0649 \u0627\u0644\u0625\u0637\u0644\u0627\u0642: \u0644\u064a\u0633 \u0623\u0646\u0647\u0627 \u0641\u0634\u0644\u062a\u060c \u0648\u0644\u0643\u0646 \u0645\u0627 \u0627\u0636\u0637\u0631\u062a \u0625\u0644\u0649 \u0645\u062d\u0627\u0631\u0628\u062a\u0647 \u064a\u062b\u0628\u062a \u0646\u064a\u0629 \u062f\u0627\u0631\u064a\u0627. \u0641\u064a \u0627\u0644\u0645\u062c\u0644\u0633\u060c \u064a\u062c\u0628 \u0639\u0644\u0649 \u0645\u0627\u064a \u0623\u0646 \u062a\u062f\u0627\u0641\u0639 \u0644\u064a\u0633 \u0641\u0642\u0637 \u0639\u0645\u0627 \u0648\u0642\u0639\u062a\u0647\u060c \u0648\u0644\u0643\u0646 \u0645\u0627 \u0633\u064a\u0639\u0646\u064a\u0647 \u062a\u0631\u0645\u064a\u0645 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0644\u0644\u0646\u0627\u0633 \u0627\u0644\u0630\u064a\u0646 \u064a\u0628\u0646\u0648\u0646\u0647.",
          "\u062a\u062a\u062d\u0631\u0643 \u0623\u062d\u0648\u0627\u0636 \u0628\u0646\u0627\u0621 \u0627\u0644\u0633\u0641\u0646\u060c \u0648\u062a\u0635\u0644 \u0627\u0644\u0623\u062e\u0634\u0627\u0628. \u062a\u062f\u0641\u0642\u0627\u062a \u0627\u0644\u0627\u0626\u062a\u0645\u0627\u0646. \u064a\u0633\u062a\u064a\u0642\u0638 \u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u062c\u0646\u0648\u0628\u064a. \u064a\u0628\u062f\u0623 \u0627\u0644\u0645\u064a\u0646\u0627\u0621 \u0641\u064a \u0627\u0644\u0631\u062f \u0639\u0644\u0649 \u0627\u0644\u062d\u0632\u0646 \u0628\u0627\u0644\u0639\u0645\u0644.",
          "\u0644\u0643\u0646 \u0623\u0631\u0641\u0627\u0646\u062f \u0648\u0628\u0627\u0628\u0627\u0643 \u0644\u0627 \u064a\u062a\u0648\u0642\u0641\u0627\u0646. \u0623\u0643\u064a\u0631\u0627 \u0644\u0627 \u064a\u062a\u0648\u0642\u0641. \u062a\u0646\u062a\u0642\u0644 \u0627\u0644\u062d\u0631\u0628 \u0645\u0646 \u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u0645\u0639\u0627\u0647\u062f\u0629 \u0625\u0644\u0649 \u0627\u0644\u062a\u0646\u0641\u064a\u0630: \u062a\u0623\u0643\u064a\u062f\u0627\u062a \u0627\u0644\u062d\u0628\u0648\u0628\u060c \u0648\u062a\u0623\u062e\u064a\u0631\u0627\u062a \u0627\u0644\u062d\u0628\u0627\u0644\u060c \u0648\u0645\u0634\u063a\u0644\u0627\u062a \u0627\u0644\u062a\u0641\u062a\u064a\u0634\u060c \u0648\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0637\u0627\u0642\u0645\u060c \u0648\u0644\u0648\u062d\u0627\u062a \u0627\u0644\u0634\u0647\u0627\u062f\u0627\u062a\u060c \u0648\u0627\u0644\u062a\u0648\u0642\u064a\u062a \u0627\u0644\u0636\u064a\u0642 \u0627\u0644\u0630\u064a \u064a\u0635\u0628\u062d \u0641\u064a\u0647 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0623\u0643\u062b\u0631 \u0645\u0646 \u0645\u062c\u0631\u062f \u0648\u0639\u062f. \u0644\u0645 \u064a\u0639\u062f \u0647\u062f\u0641\u0647\u0645 \u0641\u0642\u0637 \u0645\u0646\u0639 \u0627\u0644\u0627\u0633\u062a\u0639\u0627\u062f\u0629. \u0625\u0646\u0647 \u0644\u0625\u0636\u0639\u0627\u0641 \u0627\u0644\u062a\u0633\u0644\u0633\u0644\u060c \u0648\u062a\u062e\u0641\u064a\u0641 \u0627\u0644\u0639\u0645\u0648\u062f \u0627\u0644\u0641\u0642\u0631\u064a \u0644\u0644\u0642\u064a\u0627\u062f\u0629\u060c \u0648\u062c\u0639\u0644 \u0643\u0644 \u0646\u062c\u0627\u062d \u064a\u0635\u0644 \u064a\u062d\u0645\u0644 \u0627\u0644\u0636\u0631\u0631.",
          "\u062a\u062c\u0628\u0631 \u0645\u0627\u064a \u0639\u0644\u0649 \u0627\u0644\u0645\u063a\u0627\u062f\u0631\u0629 \u0639\u0644\u0649 \u0623\u064a \u062d\u0627\u0644.",
          "\u062d\u0645\u0644\u062a\u0647\u0627 \u0644\u064a\u0633\u062a \u063a\u0632\u0648\u064b\u0627 \u0645\u062a\u0647\u0648\u0631\u064b\u0627. \u0625\u0646\u0647 \u0627\u0644\u0636\u063a\u0637\u060c \u064a\u062c\u0628 \u0623\u0646 \u062a\u062a\u062d\u0643\u0645 \u0641\u064a \u062a\u0648\u0642\u064a\u062a \u0627\u0644\u0639\u0628\u0648\u0631\u060c \u0648\u062a\u062d\u0645\u064a \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0645\u0646 \u0627\u0644\u062a\u062e\u0631\u064a\u0628\u060c \u0648\u062a\u0633\u062a\u0639\u062f \u0644\u062e\u0646\u0642 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0642\u0628\u0644 \u0623\u0646 \u062a\u0628\u062f\u0623 \u0627\u0644\u062d\u0631\u0628 \u0627\u0644\u0645\u0641\u062a\u0648\u062d\u0629. \u0625\u0630\u0627 \u0644\u0645 \u062a\u062a\u0645\u0643\u0646 \u0645\u0627\u0631\u064a\u0627 \u0645\u0646 \u0627\u0644\u0636\u0631\u0628 \u0628\u0639\u062f\u060c \u0641\u0625\u0646 \u0645\u0627\u064a \u0633\u062a\u062c\u0639\u0644 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u062a\u0634\u0639\u0631 \u0628\u0627\u0644\u0639\u0648\u062f\u0629 \u0642\u0628\u0644 \u0623\u0646 \u064a\u0647\u0628\u0637 \u0627\u0644\u062c\u0646\u062f\u064a \u0627\u0644\u0623\u0648\u0644.",
          "\u062a\u0628\u062d\u0631 \u0623\u0631\u0628\u0639 \u0633\u0641\u0646 \u0642\u064a\u0627\u062f\u0629 \u0645\u0644\u0643\u064a\u0629 \u0645\u0639 \u0627\u0644\u062c\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u0639\u0627\u062f \u0644\u0623\u0633\u0637\u0648\u0644 \u0645\u0627\u0631\u064a\u0627\u0646. \u064a\u0639\u0648\u062f \u062c\u064a\u0627\u0646\u060c \u0627\u0644\u0645\u0644\u0627\u062d \u0627\u0644\u0648\u062d\u064a\u062f \u0627\u0644\u0628\u0627\u0642\u064a \u0639\u0644\u0649 \u0642\u064a\u062f \u0627\u0644\u062d\u064a\u0627\u0629 \u0645\u0646 \u0627\u0644\u0643\u0627\u0631\u062b\u0629 \u0642\u0628\u0644 \u062b\u0644\u0627\u062b\u064a\u0646 \u0639\u0627\u0645\u064b\u0627\u060c \u0625\u0644\u0649 \u0627\u0644\u0645\u064a\u0627\u0647 \u0627\u0644\u062a\u064a \u062c\u0639\u0644\u062a\u0647 \u0627\u0644\u0634\u0627\u0647\u062f \u0627\u0644\u0623\u062e\u064a\u0631. \u062a\u062d\u0645\u0644 \u0645\u0627\u064a \u0627\u0644\u0645\u0639\u0628\u0631 \u0625\u0644\u0649 \u0627\u0644\u0623\u0645\u0627\u0645\u060c \u0645\u0639 \u0627\u0644\u0639\u0644\u0645 \u0623\u0646 \u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u062e\u0644\u0641\u0647\u0627 \u0644\u0627 \u064a\u0632\u0627\u0644 \u064a\u0648\u0627\u062c\u0647 \u0645\u0646\u0627\u0641\u0633\u0629 \u0645\u0646 \u0642\u0628\u0644 \u0623\u0634\u062e\u0627\u0635 \u064a\u0641\u0647\u0645\u0648\u0646 \u0627\u0644\u063a\u064a\u0627\u0628 \u0643\u0641\u0631\u0635\u0629.",
          "\u0648\u0628\u064a\u0646\u0645\u0627 \u064a\u062a\u062d\u0631\u0643 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0628\u0639\u064a\u062f\u064b\u0627 \u0639\u0646 \u0645\u062a\u0646\u0627\u0648\u0644 \u0627\u0644\u0631\u0633\u0648\u0644\u060c \u064a\u0646\u062d\u0646\u064a \u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a.",
          "\u0641\u064a \u0645\u0647\u0631\u0627\u0643\u0627\u0646\u060c \u064a\u0628\u0646\u064a \u0623\u0631\u0641\u0627\u0646\u062f \u062d\u0627\u0644\u0629 \u0637\u0648\u0627\u0631\u0626 \u0628\u0635\u0628\u0631 \u0647\u0627\u062f\u0626 \u0644\u0631\u062c\u0644 \u064a\u0639\u0631\u0641 \u0623\u0646 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u060c \u0625\u0630\u0627 \u062a\u0645 \u0627\u0644\u062a\u0639\u0627\u0645\u0644 \u0645\u0639\u0647 \u0628\u0634\u0643\u0644 \u0635\u062d\u064a\u062d\u060c \u064a\u0645\u0643\u0646 \u0623\u0646 \u064a\u0628\u062f\u0648 \u0648\u0643\u0623\u0646\u0647 \u0646\u0638\u0627\u0645 \u062d\u062a\u0649 \u0628\u064a\u0646\u0645\u0627 \u064a\u062d\u0644 \u0645\u062d\u0644 \u0645\u0645\u0644\u0643\u0629 \u0645\u0646 \u0627\u0644\u062f\u0627\u062e\u0644. \u0628\u0647\u0631\u0627\u0645 \u0645\u0642\u064a\u062f \u0648\u0639\u0632\u0627\u062f\u0647 \u0645\u0642\u064a\u062f. \u0622\u0631\u0627\u0634 \u0645\u0624\u0637\u0631. \u063a\u064a\u0641 \u064a\u0633\u062a\u0645\u0639 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0627\u0644\u062c\u062f\u0631\u0627\u0646. \u062a\u0633\u062a\u0645\u0631 \u0627\u0644\u0622\u0644\u0627\u062a \u2014 \u0648\u0644\u0643\u0646 \u062a\u062d\u062a \u064a\u062f \u0623\u062e\u0631\u0649.",
          "\u0641\u064a \u0643\u0627\u064a\u0634\u0648\u060c \u064a\u0648\u0633\u0639 \u0643\u0627\u064a\u062a\u0648 \u0646\u0637\u0627\u0642 \u0648\u0635\u0648\u0644\u0647 \u0628\u064a\u0646\u0645\u0627 \u062a\u0643\u0648\u0646 \u0627\u0644\u0633\u0641\u0646 \u0641\u064a \u0627\u0644\u0628\u062d\u0631.",
          "\u0644\u0642\u062f \u0639\u0628\u0631 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0623\u062e\u064a\u0631\u064b\u0627 \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u062a\u064a \u0644\u0645 \u064a\u0633\u062a\u0637\u0639 \u0627\u0644\u062d\u0632\u0646 \u0642\u0637\u0639\u0647\u0627.",
          "\u062a\u0638\u0647\u0631 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646\u064a\u0629 \u0641\u064a \u0627\u0644\u0623\u0641\u0642: \u0645\u0638\u0644\u0645\u0629\u060c \u0646\u0634\u0637\u0629\u060c \u063a\u064a\u0631 \u0645\u0628\u0627\u0644\u064a\u0629.",
          "\u0644\u0645 \u064a\u062d\u062f\u062b \u0627\u0644\u0647\u0628\u0648\u0637 \u0628\u0639\u062f.",
          "\u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0644\u0627 \u062a\u0639\u0631\u0641 \u0623\u0646\u0647\u0645 \u0642\u0627\u062f\u0645\u0648\u0646."
        ],
        "wordCount": "\u0639\u062f\u062f \u0627\u0644\u0643\u0644\u0645\u0627\u062a: \u0646\u062d\u0648 112,000 \u0643\u0644\u0645\u0629",
        "rights": "\u0627\u0644\u062d\u0642\u0648\u0642 \u0648\u0627\u0644\u0627\u0633\u062a\u0641\u0633\u0627\u0631\u0627\u062a",
        "mapCaption": "\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u062a\u062e\u0637\u064a\u0637 \u0627\u0644\u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a \u2014 \u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u062b\u0627\u0646\u064a",
        "coverAlt": "\u063a\u0644\u0627\u0641 \u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064a\u0629 \u0627\u0644\u062f\u0641\u0627\u062a\u0631",
        "mapAlt": "\u062e\u0631\u064a\u0637\u0629 \u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064a\u0629 \u0627\u0644\u062f\u0641\u0627\u062a\u0631"
      },
      {
        "ordinal": "\u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u062b\u0627\u0644\u062b \u0645\u0646 \u0645\u0645\u0644\u0643\u0629 \u0641\u0648\u0647\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646",
        "title": "\u0645\u0627 \u0627\u062d\u062a\u0641\u0638 \u0628\u0647 \u0627\u0644\u062c\u0628\u0644",
        "paragraphs": [
          "\u0644\u0645 \u064a\u0639\u062f \u0627\u0644\u0628\u062d\u0631 \u064a\u0641\u0635\u0644 \u0645\u0627 \u062a\u0623\u062e\u0631.",
          "\u064a\u0635\u0644 \u0623\u0633\u0637\u0648\u0644 \u0645\u0627\u0631\u064a\u0627\u0646 \u0639\u0646\u062f \u0627\u0644\u0641\u062c\u0631.",
          "\u0644\u0645\u062f\u0629 \u062b\u0644\u0627\u062b\u064a\u0646 \u0639\u0627\u0645\u064b\u0627\u060c \u0627\u0639\u062a\u0642\u062f\u062a \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0627\u0644\u0628\u0631\u0643\u0627\u0646\u064a\u0629 \u0623\u0646 \u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u0643\u0627\u0646 \u0630\u0643\u0631\u0649: \u0627\u0644\u0633\u0641\u0646 \u0627\u0644\u063a\u0627\u0631\u0642\u0629\u060c \u0648\u0627\u0644\u062c\u0646\u0648\u062f \u0627\u0644\u0642\u062a\u0644\u0649\u060c \u0648\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0645\u0641\u0642\u0648\u062f\u0629\u060c \u0648\u0645\u0627\u0636\u064d \u0645\u062f\u0641\u0648\u0646 \u0628\u0623\u0645\u0627\u0646 \u062a\u062d\u062a \u0644\u063a\u0629 \u0627\u0644\u0642\u0635\u0631. \u0627\u0644\u0622\u0646 \u0627\u0644\u0623\u0641\u0642 \u0627\u0644\u062c\u0646\u0648\u0628\u064a \u0645\u0644\u064a\u0621 \u0628\u0627\u0644\u0623\u0634\u0631\u0639\u0629. \u0641\u0634\u0644\u062a \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u0642\u062f\u064a\u0645\u0629. \u0639\u0627\u062f \u0627\u0644\u062c\u0631\u062d \u062e\u0627\u0631\u062c \u0627\u0644\u0645\u0627\u0621 \u0628\u0647\u064a\u0643\u0644 \u0648\u0642\u0627\u062f\u0629 \u0648\u0634\u0647\u0648\u062f \u0648\u0648\u0632\u0646 \u0645\u0645\u0644\u0643\u0629 \u0623\u0645\u0636\u062a \u062c\u064a\u0644\u0627\u064b \u064a\u0633\u062a\u0639\u062f \u0644\u0644\u0639\u0628\u0648\u0631.",
          "\u0639\u0627\u062f\u062a \u0645\u0627\u0631\u064a\u0627.",
          "\u0644\u0643\u0646 \u0645\u0627\u064a \u0644\u0627 \u062a\u0647\u0628\u0637.",
          "\u0647\u0630\u0647 \u0647\u064a \u0627\u0644\u0635\u062f\u0645\u0629 \u0627\u0644\u0623\u0648\u0644\u0649. \u064a\u0628\u0642\u0649 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0641\u064a \u0627\u0644\u062e\u0627\u0631\u062c\u060c \u0645\u0631\u0626\u064a\u064b\u0627 \u0648\u0645\u062d\u062a\u062c\u0632\u064b\u0627\u060c \u0645\u0645\u0627 \u064a\u062d\u0648\u0644 \u0635\u0645\u062a\u0647 \u0625\u0644\u0649 \u0636\u063a\u0637. \u0643\u0644 \u0628\u0631\u062c \u0645\u0631\u0627\u0642\u0628\u0629 \u064a\u0631\u0627\u0647. \u0643\u0644 \u0642\u0627\u0626\u062f \u062d\u0627\u0645\u064a\u0629 \u064a\u062d\u0633\u0628\u0647\u0627. \u064a\u0628\u062f\u0623 \u0643\u0644 \u0641\u0635\u064a\u0644 \u0641\u064a \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0641\u064a \u0627\u0644\u062a\u062d\u0631\u0643 \u0642\u0628\u0644 \u0623\u0646 \u064a\u0644\u0645\u0633 \u0627\u0644\u062c\u0646\u062f\u064a \u0627\u0644\u0645\u0631\u064a\u0645\u064a \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0634\u0627\u0637\u0626. \u0644\u0627 \u064a\u0633\u062a\u0637\u064a\u0639 \u0646\u0638\u0627\u0645 \u0645\u0627\u0631\u0643\u0648\u0633 \u0645\u062d\u0627\u0631\u0628\u0629 \u0645\u0627 \u0644\u0645 \u064a\u0647\u0628\u0637 \u0628\u0639\u062f\u060c \u0644\u0630\u0644\u0643 \u064a\u0634\u062f\u062f \u062d\u0648\u0644 \u0645\u0627 \u0644\u0627 \u064a\u0632\u0627\u0644 \u0628\u0625\u0645\u0643\u0627\u0646\u0647 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u064a\u0647: \u0627\u0644\u0637\u0631\u0642 \u0648\u0627\u0644\u063a\u0630\u0627\u0621 \u0648\u0627\u0644\u062d\u0648\u0627\u062c\u0632 \u0648\u0627\u0644\u0633\u062c\u0644\u0627\u062a \u0648\u0627\u0644\u0623\u0633\u0631\u0649 \u0648\u0627\u0644\u0634\u0627\u0626\u0639\u0627\u062a \u0648\u0627\u0644\u062e\u0648\u0641.",
          "\u0648\u0635\u0648\u0644 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0644\u0627 \u064a\u0646\u0647\u064a \u0623\u0632\u0645\u0629 \u0627\u0644\u062c\u0632\u064a\u0631\u0629.",
          "\u0625\u0646\u0647 \u064a\u0641\u0636\u062d\u0647\u0627.",
          "\u0641\u064a \u063a\u0631\u064a \u0647\u0648\u0643\u060c \u064a\u0645\u062a\u0644\u0643 \u0623\u062f\u0631\u064a\u0627\u0646 \u0642\u0644\u0639\u0629 \u0623\u0635\u0628\u062d\u062a \u0623\u0643\u062b\u0631 \u0645\u0646 \u0645\u062c\u0631\u062f \u0645\u0644\u062c\u0623. \u0643\u0627\u0646 \u0641\u064a \u064a\u0648\u0645 \u0645\u0646 \u0627\u0644\u0623\u064a\u0627\u0645 \u062d\u062f\u0627\u062f\u064b\u0627 \u0645\u0646 \u0630\u0648\u0627\u062a \u0627\u0644\u062f\u0645 \u0627\u0644\u0645\u0644\u0643\u064a \u0644\u0627 \u064a\u0631\u064a\u062f \u0633\u0648\u0649 \u0627\u0644\u0627\u0628\u062a\u0639\u0627\u062f \u0639\u0646 \u0627\u0644\u0633\u0644\u0637\u0629\u060c \u0648\u0647\u0648 \u0627\u0644\u0622\u0646 \u064a\u062a\u062d\u0643\u0645 \u0641\u064a \u0623\u0648\u0644 \u0647\u064a\u0643\u0644 \u0647\u0634 \u0641\u064a \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0642\u0627\u062f\u0631 \u0639\u0644\u0649 \u0627\u0644\u062a\u0635\u0631\u0641 \u062e\u0627\u0631\u062c \u0645\u0648\u0631 \u0641\u0627\u0644\u0627\u0633. \u0645\u0639 \u0648\u062c\u0648\u062f \u0631\u064a\u0627 \u0648\u0644\u064a\u0641\u064a\u0627 \u0648\u0631\u0648\u0631\u064a\u0643 \u0648\u0627\u0644\u0627\u062a\u0635\u0627\u0644\u0627\u062a \u0627\u0644\u0633\u0627\u062d\u0644\u064a\u0629 \u0645\u0646 \u062d\u0648\u0644\u0647\u060c \u064a\u0635\u0628\u062d \u062c\u0631\u0627\u064a\u0647\u0648\u0643 \u0645\u0631\u0643\u0632 \u0627\u0633\u062a\u0645\u0627\u0639 \u0648\u062e\u0644\u064a\u0629 \u0645\u0642\u0627\u0648\u0645\u0629 \u0648\u0628\u062f\u0627\u064a\u0629 \u062a\u0631\u062a\u064a\u0628 \u0644\u0627 \u064a\u0645\u0643\u0646 \u0644\u0645\u0627\u0631\u0643\u0648\u0633 \u062a\u0635\u0646\u064a\u0641\u0647. \u0645\u0646 \u0647\u0646\u0627\u0643\u060c \u064a\u0642\u0631\u0623 \u0623\u062f\u0631\u064a\u0627\u0646 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0643\u0645\u0627 \u0642\u0631\u0623 \u0630\u0627\u062a \u0645\u0631\u0629 \u0627\u0644\u062d\u062f\u064a\u062f: \u0627\u0644\u0636\u063a\u0637\u060c \u0627\u0644\u0643\u0633\u0631\u060c \u0627\u0644\u062d\u0645\u0644\u060c \u0627\u0644\u0641\u0634\u0644\u060c \u0648\u0627\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u062f\u0642\u064a\u0642\u0629 \u0627\u0644\u062a\u064a \u064a\u0645\u0643\u0646 \u0641\u064a\u0647\u0627 \u062a\u062d\u0648\u064a\u0644 \u0627\u0644\u0627\u0646\u0647\u064a\u0627\u0631 \u0625\u0644\u0649 \u0631\u0627\u0641\u0639\u0629 \u0645\u0627\u0644\u064a\u0629.",
          "\u0625\u0646\u0647 \u0644\u0627 \u064a\u062c\u0644\u0633 \u0639\u0644\u0649 \u0627\u0644\u0639\u0631\u0634.",
          "\u0644\u0647\u0630\u0627 \u0627\u0644\u0633\u0628\u0628 \u064a\u0628\u062f\u0623 \u0627\u0644\u0646\u0627\u0633 \u0641\u064a \u0627\u0644\u0648\u062b\u0648\u0642 \u0628\u0647.",
          "\u0645\u0639\u0647 \u0627\u0644\u0648\u062b\u0627\u0626\u0642 \u0627\u0644\u0645\u0633\u062a\u0631\u062f\u0629 \u0645\u0646 \u062e\u0644\u0627\u064a\u0627 \u0627\u0644\u0634\u062a\u0627\u0621 \u2014 \u062f\u0644\u064a\u0644 \u0639\u0644\u0649 \u0623\u0646 \u0645\u0627\u0631\u0643\u0648\u0633 \u0627\u062e\u062a\u0644\u0642 \u0627\u0644\u0631\u0648\u0627\u064a\u0629 \u0627\u0644\u0631\u0633\u0645\u064a\u0629 \u0644\u0648\u0641\u0627\u0629 \u0627\u0644\u0645\u0644\u0643 \u0623\u0648\u0631\u064a\u0644\u064a\u0648\u0633. \u0627\u0644\u0623\u062f\u0644\u0629 \u0645\u0648\u062c\u0648\u062f\u0629. \u0644\u0643\u0646 \u0627\u0644\u0623\u062f\u0644\u0629 \u0648\u062d\u062f\u0647\u0627 \u0644\u0627 \u064a\u0645\u0643\u0646 \u0623\u0646 \u062a\u062d\u0643\u0645. \u062a\u062d\u062a\u0627\u062c \u0625\u0644\u0649 \u0634\u0647\u0648\u062f. \u062a\u062d\u062a\u0627\u062c \u0625\u0644\u0649 \u062d\u0645\u0627\u064a\u0629. \u0625\u0646\u0647\u0627 \u062a\u062d\u062a\u0627\u062c \u0625\u0644\u0649 \u0628\u0646\u064a\u0629 \u0633\u064a\u0627\u0633\u064a\u0629 \u0642\u0648\u064a\u0629 \u0628\u0645\u0627 \u064a\u0643\u0641\u064a \u0644\u0644\u0646\u062c\u0627\u0629 \u0645\u0646 \u0627\u0644\u062d\u0642\u064a\u0642\u0629 \u0627\u0644\u062a\u064a \u062a\u0643\u0634\u0641\u0647\u0627.",
          "\u062f\u0627\u062e\u0644 \u0645\u0648\u0631 \u0641\u0627\u0644\u0627\u0633\u060c \u062a\u062d\u062a\u0641\u0638 \u0647\u064a\u0644\u064a\u0646\u0627 \u0628\u0623\u0631\u0634\u064a\u0641\u0647\u0627 \u0627\u0644\u062e\u0641\u064a: \u0627\u0644\u0633\u062c\u0644\u0627\u062a \u0627\u0644\u0645\u0639\u062f\u0644\u0629\u060c \u0648\u0627\u0644\u0623\u062e\u062a\u0627\u0645 \u0627\u0644\u0645\u0632\u064a\u0641\u0629\u060c \u0648\u0627\u0644\u062e\u0644\u0627\u0641\u0629 \u0627\u0644\u062e\u0627\u0636\u0639\u0629 \u0644\u0644\u0631\u0642\u0627\u0628\u0629\u060c \u0648\u0627\u0644\u0634\u0631\u0639\u064a\u0629 \u0627\u0644\u0645\u0635\u0646\u0639\u0629 \u0627\u0644\u062a\u064a \u064a\u0639\u062a\u0645\u062f \u0639\u0644\u064a\u0647\u0627 \u062d\u0643\u0645 \u0645\u0627\u0631\u0643\u0648\u0633. \u0625\u0646\u0647\u0627 \u062a\u0641\u0647\u0645 \u0645\u0627 \u0644\u0627 \u064a\u0641\u0647\u0645\u0647 \u0645\u0627\u0631\u0643\u0648\u0633: \u0627\u0644\u0639\u0631\u0634 \u0627\u0644\u0645\u0628\u0646\u064a \u0639\u0644\u0649 \u0627\u0644\u062d\u0642\u064a\u0642\u0629 \u0627\u0644\u0645\u062d\u0631\u0631\u0629 \u0644\u0627 \u064a\u0646\u0647\u0627\u0631 \u0641\u0642\u0637 \u0639\u0646\u062f\u0645\u0627 \u064a\u0647\u0627\u062c\u0645\u0647 \u0627\u0644\u0623\u0639\u062f\u0627\u0621. \u064a\u0646\u0647\u0627\u0631 \u0639\u0646\u062f\u0645\u0627 \u0644\u0627 \u064a\u0639\u0648\u062f \u0627\u0644\u0633\u062c\u0644 \u0642\u0627\u062f\u0631\u0627\u064b \u0639\u0644\u0649 \u062a\u062d\u0645\u0644 \u0627\u0644\u0643\u0630\u0628\u0629.",
          "\u064a\u062c\u064a\u0628 \u0645\u0627\u0631\u0643\u0648\u0633 \u0639\u0644\u0649 \u0643\u0644 \u062a\u0647\u062f\u064a\u062f \u0628\u0645\u0632\u064a\u062f \u0645\u0646 \u0627\u0644\u0633\u064a\u0637\u0631\u0629.",
          "\u062a\u062a\u0636\u0627\u0639\u0641 \u0646\u0642\u0627\u0637 \u0627\u0644\u062a\u0641\u062a\u064a\u0634\u060c \u0648\u064a\u0635\u0628\u062d \u0627\u0644\u063a\u0630\u0627\u0621 \u0625\u0630\u0646\u064b\u0627. \u062a\u0635\u0628\u062d \u0627\u0644\u062d\u0631\u0643\u0629 \u0634\u0628\u0647\u0629\u060c \u0648\u062a\u0628\u062a\u0644\u0639 \u0633\u0644\u0627\u0633\u0644 \u0627\u0644\u0648\u0635\u0627\u064a\u0629 \u0623\u064a \u0634\u062e\u0635 \u064a\u062a\u062d\u0631\u0643 \u0641\u064a \u0627\u0644\u0637\u0631\u064a\u0642 \u0627\u0644\u062e\u0637\u0623 \u0641\u064a \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062e\u0637\u0623. \u064a\u0635\u0628\u062d \u0627\u0644\u0642\u0635\u0631 \u063a\u0631\u0641\u0629 \u0644\u0644\u062e\u0648\u0641 \u0648\u0627\u0644\u062a\u0646\u0627\u0641\u0633 \u0648\u0627\u0644\u062d\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0630\u0627\u062a\u060c \u062d\u064a\u062b \u064a\u062d\u0633\u0628 \u0643\u0644 \u0641\u0635\u064a\u0644 \u0645\u0646 \u0633\u064a\u0646\u062c\u0648 \u0645\u0646 \u0627\u0644\u0633\u0642\u0648\u0637 \u0648\u0645\u0646 \u064a\u0645\u0643\u0646\u0647 \u0627\u0644\u0627\u0633\u062a\u0641\u0627\u062f\u0629 \u0645\u0646\u0647 \u0642\u0628\u0644 \u0623\u0646 \u064a\u0623\u062a\u064a. \u064a\u0639\u062a\u0642\u062f \u0645\u0627\u0631\u0643\u0648\u0633 \u0623\u0646\u0647 \u064a\u062f\u0627\u0641\u0639 \u0639\u0646 \u0627\u0644\u0639\u0631\u0634. \u0641\u064a \u0627\u0644\u062d\u0642\u064a\u0642\u0629\u060c \u0625\u0646\u0647 \u064a\u062b\u0628\u062a \u0623\u0646 \u0627\u0644\u0639\u0631\u0634 \u0623\u0635\u0628\u062d \u0623\u0636\u0639\u0641 \u0645\u0646 \u0623\u0646 \u064a\u0645\u0633\u0643 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u062a\u064a \u064a\u062f\u0639\u064a\u0647\u0627.",
          "\u062b\u0645 \u064a\u062a\u0645 \u0623\u062e\u0630 \u0625\u0644\u064a\u0627\u0646\u0627.",
          "\u0644\u0645\u062f\u0629 \u062b\u0644\u0627\u062b\u064a\u0646 \u0639\u0627\u0645\u064b\u0627\u060c \u0639\u0627\u0634\u062a \u0639\u0644\u0649 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u062d\u064a\u062b \u0644\u0645 \u062a\u0639\u062f \u0627\u0644\u062d\u064a\u0627\u0629 \u0627\u0644\u0645\u0631\u064a\u0645\u064a\u0629 \u0627\u0644\u0642\u062f\u064a\u0645\u0629. \u0623\u062e\u062a \u0634\u064a\u0646 \u0627\u0644\u0645\u0641\u0642\u0648\u062f\u0629. \u0639\u0645\u0629 \u0645\u0627\u064a. \u0627\u0645\u0631\u0623\u0629 \u0646\u062c\u062a \u0645\u0646 \u0627\u0644\u0623\u0633\u0631 \u0648\u0627\u0644\u0635\u0645\u062a \u0648\u062e\u0637\u0631 \u0627\u0644\u0642\u0635\u0631 \u0648\u0627\u0644\u0645\u0646\u0641\u0649 \u0627\u0644\u0637\u0648\u064a\u0644 \u0644\u0643\u0648\u0646\u0647\u0627 \u0639\u0644\u0649 \u0642\u064a\u062f \u0627\u0644\u062d\u064a\u0627\u0629 \u062f\u0627\u062e\u0644 \u062a\u0627\u0631\u064a\u062e \u0643\u062a\u0628\u0647\u0627 \u0639\u0644\u0649 \u0623\u0646\u0647\u0627 \u0630\u0647\u0628\u062a. \u0639\u0646\u062f\u0645\u0627 \u062a\u0633\u062d\u0628\u0647\u0627 \u0622\u0644\u0629 \u0645\u0627\u0631\u0643\u0648\u0633 \u0625\u0644\u0649 \u0633\u0644\u0633\u0644\u0629 \u0627\u0644\u0648\u0635\u0627\u064a\u0629 \u0627\u0644\u062e\u0627\u0635\u0629 \u0628\u0647\u0627\u060c \u0641\u0625\u0646 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0644\u0627 \u062a\u0641\u0647\u0645 \u0628\u0639\u062f \u0645\u0627 \u0623\u062e\u0630\u062a\u0647. \u0623\u062f\u0631\u064a\u0627\u0646 \u064a\u0641\u0639\u0644. \u0648\u0643\u0630\u0644\u0643 \u0622\u0634\u0628\u0648\u0631\u0646. \u0648\u0628\u0645\u062c\u0631\u062f \u0623\u0646 \u064a\u062f\u0631\u0643 \u0627\u0644\u0646\u0638\u0627\u0645 \u0642\u064a\u0645\u0629 \u0627\u0644\u0634\u062e\u0635 \u0627\u0644\u0630\u064a \u0627\u0628\u062a\u0644\u0639\u0647\u060c \u064a\u0635\u0628\u062d \u0627\u0644\u0625\u0646\u0642\u0627\u0630 \u0623\u0643\u062b\u0631 \u0645\u0646 \u0634\u062e\u0635\u064a. \u062a\u0635\u0628\u062d \u062d\u0631\u0628\u0627 \u0633\u064a\u0627\u0633\u064a\u0629.",
          "\u062a\u0646\u062a\u0634\u0631 \u0627\u0644\u062d\u0631\u0628 \u0641\u064a \u0637\u0628\u0642\u0627\u062a.",
          "\u0627\u0644\u062d\u0635\u0646 \u0636\u062f \u0627\u0644\u0642\u0635\u0631. \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0636\u062f \u0627\u0644\u0635\u0645\u062a. \u0627\u0644\u062c\u0648\u0639 \u0636\u062f \u0627\u0644\u0637\u0627\u0639\u0629. \u0623\u062f\u0644\u0629 \u0636\u062f \u0627\u0644\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0631\u0633\u0645\u064a. \u0645\u0637\u0627\u0644\u0628\u0629 \u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u0636\u062f \u0639\u0632\u0644 \u0627\u0644\u062c\u0632\u064a\u0631\u0629. \u0646\u0628\u0648\u0621\u0629 \u0636\u062f \u0627\u0644\u0646\u0627\u0633 \u0627\u0644\u0630\u064a\u0646 \u062d\u0627\u0648\u0644\u0648\u0627 \u0627\u0645\u062a\u0644\u0627\u0643\u0647\u0627.",
          "\u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0644\u0644\u0628\u0639\u0636\u060c \u064a\u062c\u0644\u0628 \u0623\u0633\u0637\u0648\u0644 \u0645\u0627\u0631\u064a\u0627\u0646 \u0627\u0644\u0625\u0646\u0642\u0627\u0630. \u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0644\u0644\u0622\u062e\u0631\u064a\u0646\u060c \u0627\u0644\u063a\u0632\u0648. \u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0644\u0644\u0622\u062e\u0631\u064a\u0646\u060c \u0644\u0627 \u064a\u0632\u0627\u0644 \u0647\u0646\u0627\u0643 \u062f\u0644\u064a\u0644 \u0639\u0644\u0649 \u0623\u0646 \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0628\u062f\u0623\u062a \u062a\u062a\u062c\u0627\u0648\u0632 \u0627\u0644\u0633\u064a\u0637\u0631\u0629 \u0627\u0644\u0628\u0634\u0631\u064a\u0629. \u062a\u062c\u0644\u0628 \u0645\u0627\u064a \u0627\u0644\u0633\u0641\u0646\u060c \u0648\u0644\u0643\u0646 \u0644\u064a\u0633 \u0627\u0644\u0633\u0641\u0646 \u0648\u062d\u062f\u0647\u0627. \u0625\u0646\u0647\u0627 \u062a\u062c\u0644\u0628 \u0645\u0637\u0627\u0644\u0628\u0629 \u0645\u0627\u0631\u064a\u0627\u060c \u0648\u0630\u0627\u0643\u0631\u0629 \u062c\u064a\u0627\u0646 \u0644\u0644\u0623\u0633\u0637\u0648\u0644 \u0627\u0644\u063a\u0627\u0631\u0642\u060c \u0648\u062a\u0627\u0631\u064a\u062e \u0625\u0644\u064a\u0627\u0646\u0627 \u0627\u0644\u0630\u064a \u0644\u0645 \u064a\u062a\u0645 \u062d\u0644\u0647\u060c \u0648\u0627\u0644\u0627\u0646\u0636\u0628\u0627\u0637 \u0627\u0644\u0635\u0627\u0631\u0645 \u0644\u0642\u0627\u0626\u062f \u064a\u0639\u0631\u0641 \u0623\u0646 \u0627\u0644\u0647\u0628\u0648\u0637 \u0641\u064a \u0648\u0642\u062a \u0642\u0631\u064a\u0628 \u062c\u062f\u064b\u0627 \u0642\u062f \u064a\u0648\u062d\u062f \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0636\u062f\u0647\u0627. \u062d\u0645\u0644\u062a\u0647\u0627 \u0627\u0644\u0623\u0648\u0644\u0649 \u0647\u064a \u0636\u0628\u0637 \u0627\u0644\u0646\u0641\u0633. \u0633\u0644\u0627\u062d\u0647\u0627 \u0647\u0648 \u0627\u0644\u0636\u063a\u0637. \u0633\u0627\u062d\u0629 \u0645\u0639\u0631\u0643\u062a\u0647\u0627 \u0647\u064a \u062e\u0648\u0641 \u0627\u0644\u062c\u0632\u064a\u0631\u0629.",
          "\u0628\u064a\u0646\u0645\u0627 \u064a\u0646\u062a\u0638\u0631 \u0627\u0644\u0623\u0633\u0637\u0648\u0644\u060c \u062a\u0646\u0642\u0644\u0628 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0639\u0644\u0649 \u0646\u0641\u0633\u0647\u0627.",
          "\u064a\u062a\u0642\u062f\u0645 \u0641\u0627\u0631\u064a\u0643 \u0646\u062d\u0648 \u0627\u0644\u063a\u0631\u0641\u0629 \u0627\u0644\u0645\u063a\u0644\u0642\u0629 \u062f\u0627\u062e\u0644 \u0627\u0644\u062c\u0628\u0644 \u2014 \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0645\u0631\u062a\u0628\u0637 \u0628\u063a\u0637\u0627\u0621 \u0627\u0644\u062a\u0643\u0644\u0641\u0629 \u0627\u0644\u0630\u064a \u062a\u0645\u062a \u0625\u0632\u0627\u0644\u062a\u0647 \u0645\u0646 \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0627\u0644\u0639\u0627\u0645\u0629. \u0644\u0645 \u062a\u0643\u0646 \u0627\u0644\u0622\u064a\u0629 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0645\u062c\u0631\u062f \u0648\u0639\u062f. \u0643\u0627\u0646\u062a \u0645\u062d\u0627\u0633\u0628\u0629. \u0645\u0627 \u0627\u062d\u062a\u0641\u0638 \u0628\u0647 \u0627\u0644\u062c\u0628\u0644 \u0644\u0645 \u064a\u0646\u0633\u0649. \u062a\u0645 \u0627\u0644\u0627\u062d\u062a\u0641\u0627\u0638 \u0628\u0647\u0627. \u0648\u0627\u0644\u0622\u0646 \u0628\u062f\u0623\u062a \u0627\u0644\u0638\u0631\u0648\u0641 \u0627\u0644\u062a\u064a \u0623\u0628\u0642\u062a\u0647\u0627 \u0645\u062f\u0641\u0648\u0646\u0629 \u0641\u064a \u0627\u0644\u0641\u0634\u0644.",
          "\u0644\u0627 \u064a\u0632\u0627\u0644 \u0627\u0644\u0628\u062d\u0631 \u0645\u0633\u062a\u0644\u0642\u064a\u0627\u064b.",
          "\u0627\u0644\u0642\u0645\u0631 \u064a\u0646\u0632\u0641 \u0627\u0644\u0641\u0636\u0629.",
          "\u0627\u0644\u062c\u0628\u0644 \u064a\u0634\u0631\u0628 \u0627\u0644\u0623\u062d\u0645\u0631.",
          "\u064a\u0628\u062f\u0623 \u0627\u0644\u0642\u0644\u0628 \u0641\u064a \u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639.",
          "\u064a\u0635\u0628\u062d \u0623\u062f\u0631\u064a\u0627\u0646 \u0623\u0643\u062b\u0631 \u062e\u0637\u0648\u0631\u0629 \u0644\u0623\u0646\u0647 \u064a\u0635\u0628\u062d \u0623\u0643\u062b\u0631 \u0636\u0631\u0648\u0631\u0629. \u0625\u0646\u0647 \u0644\u0627 \u064a\u062f\u0639\u064a \u0627\u0644\u062d\u0643\u0645\u060c \u0644\u0643\u0646 \u0643\u0644 \u0623\u0632\u0645\u0629 \u062a\u0646\u062d\u0646\u064a \u0646\u062d\u0648\u0647: \u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0645\u0639\u0646\u0648\u064a\u0627\u062a \u0648\u0627\u0644\u062c\u063a\u0631\u0627\u0641\u064a\u0627 \u0648\u0627\u0644\u0623\u062f\u0644\u0629 \u0648\u0627\u0644\u0648\u0644\u0627\u0621 \u0648\u0627\u0644\u062a\u0648\u0642\u064a\u062a \u0648\u0627\u0644\u0646\u062a\u064a\u062c\u0629. \u0645\u0627\u0631\u0643\u0648\u0633 \u0644\u062f\u064a\u0647 \u0627\u0644\u0642\u064a\u0627\u062f\u0629\u060c \u0644\u0643\u0646 \u0623\u062f\u0631\u064a\u0627\u0646 \u0644\u062f\u064a\u0647 \u0627\u0644\u0647\u064a\u0643\u0644. \u0645\u0627\u0631\u0643\u0648\u0633 \u0644\u062f\u064a\u0647 \u062e\u0648\u0641\u060c \u0644\u0643\u0646 \u0623\u062f\u0631\u064a\u0627\u0646 \u0644\u062f\u064a\u0647 \u0623\u0634\u062e\u0627\u0635 \u0645\u0627 \u0632\u0627\u0644\u0648\u0627 \u064a\u062e\u062a\u0627\u0631\u0648\u0646. \u0645\u0627\u0631\u0643\u0648\u0633 \u0644\u062f\u064a\u0647 \u0627\u0644\u0645\u062f\u064a\u0646\u0629\u060c \u0648\u0644\u0643\u0646 \u0644\u064a\u0633 \u062b\u0642\u0629 \u0627\u0644\u062c\u0632\u064a\u0631\u0629.",
          "\u0639\u0646\u062f\u0645\u0627 \u064a\u0647\u0628\u0637 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0623\u062e\u064a\u0631\u064b\u0627\u060c \u064a\u0635\u0628\u062d \u0643\u0644 \u062a\u062d\u0627\u0644\u0641 \u0645\u0624\u0642\u062a\u064b\u0627.",
          "\u0644\u0645 \u062a\u0639\u062f \u0627\u0644\u0633\u0644\u0637\u0629 \u0645\u0648\u0631\u0648\u062b\u0629 \u0628\u0634\u0643\u0644 \u0646\u0638\u064a\u0641 \u0623\u0648 \u0645\u0633\u062c\u0644\u0629 \u0628\u0623\u0645\u0627\u0646 \u0623\u0648 \u064a\u062a\u0645 \u0641\u0631\u0636\u0647\u0627 \u0639\u0646 \u0637\u0631\u064a\u0642 \u0627\u0644\u062c\u062f\u0631\u0627\u0646 \u0648\u062d\u062f\u0647\u0627. \u062a\u0631\u064a\u062f (\u0645\u0627\u0631\u064a\u0627) \u0627\u0644\u062a\u0642\u062f\u064a\u0631\u060c \u064a\u0631\u064a\u062f (\u062c\u0631\u0627\u064a\u0647\u0648\u0643) \u062f\u0644\u064a\u0644\u0627\u064b \u0642\u0648\u064a\u0627\u064b \u0628\u0645\u0627 \u064a\u0643\u0641\u064a \u0644\u0643\u0633\u0631 \u0627\u0644\u0643\u0630\u0628\u0629. \u062a\u0631\u064a\u062f \u0647\u064a\u0644\u0627\u0646\u0629 \u062d\u0645\u0627\u064a\u0629 \u0627\u0644\u062d\u0642\u064a\u0642\u0629 \u0645\u0646 \u0627\u0644\u0631\u062c\u0627\u0644 \u0627\u0644\u0630\u064a\u0646 \u0633\u064a\u062f\u0641\u0646\u0648\u0646\u0647\u0627 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649. \u0641\u0627\u0631\u064a\u0643 \u064a\u0631\u064a\u062f \u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u062c\u0628\u0644. \u064a\u0631\u064a\u062f \u0645\u0627\u0631\u0643\u0648\u0633 \u0627\u0644\u0637\u0627\u0639\u0629 \u0645\u0646 \u0645\u0645\u0644\u0643\u0629 \u062a\u0646\u0632\u0644\u0642 \u0628\u0627\u0644\u0641\u0639\u0644 \u0645\u0646 \u064a\u062f\u064a\u0647.",
          "\u0644\u0645 \u062a\u0639\u062f \u0627\u0644\u062d\u0631\u0628 \u0645\u0646 \u0623\u062c\u0644 \u0627\u0644\u0623\u0631\u0636 \u0641\u0642\u0637.",
          "\u0625\u0646\u0647 \u0645\u0646 \u0623\u062c\u0644 \u0627\u0644\u062d\u0642 \u0641\u064a \u062a\u062d\u062f\u064a\u062f \u0645\u0627 \u062d\u062f\u062b\u060c \u0648\u0645\u0646 \u0642\u062f \u064a\u062d\u0643\u0645 \u0628\u0639\u062f \u0645\u0627\u0631\u0643\u0648\u0633\u060c \u0648\u0645\u0627 \u0625\u0630\u0627 \u0643\u0627\u0646\u062a \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u064a\u0645\u0643\u0646 \u0623\u0646 \u062a\u0646\u062c\u0648 \u0645\u0646 \u0627\u0644\u062d\u0642\u064a\u0642\u0629 \u0627\u0644\u062a\u064a \u0628\u0646\u064a\u062a \u0644\u062a\u062c\u0646\u0628\u0647\u0627.",
          "\u0646\u0638\u0627\u0645 \u0645\u0627\u0631\u0643\u0648\u0633 \u0644\u0627 \u064a\u0633\u0642\u0637 \u0644\u0623\u0646 \u062c\u064a\u0634\u064b\u0627 \u0648\u0627\u062d\u062f\u064b\u0627 \u064a\u0643\u0633\u0631\u0647 \u0645\u0646 \u0627\u0644\u062e\u0627\u0631\u062c. \u064a\u0633\u0642\u0637 \u0644\u0623\u0646 \u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062a\u064a \u062a\u0645\u0633\u0643\u0647 \u0645\u0639\u064b\u0627 \u062a\u0628\u062f\u0623 \u0641\u064a \u062e\u064a\u0627\u0646\u062a\u0647 \u0645\u0646 \u0627\u0644\u062f\u0627\u062e\u0644. \u0644\u0645 \u064a\u0639\u062f \u0627\u0644\u062d\u0634\u062f \u062e\u0627\u0631\u062c \u0645\u0648\u0631 \u0641\u0627\u0644\u0627\u0633 \u064a\u062a\u0635\u0631\u0641 \u0645\u062b\u0644 \u0627\u0644\u062d\u0634\u062f \u0627\u0644\u0630\u064a \u064a\u0646\u062a\u0638\u0631 \u0627\u0644\u0623\u0648\u0627\u0645\u0631. \u0644\u0642\u062f \u0623\u0635\u0628\u062d \u0627\u062a\u062c\u0627\u0647\u0627\u064b.",
          "\u062b\u0645 \u064a\u062a\u062d\u0631\u0643 \u0627\u0644\u062c\u0628\u0644.",
          "\u0645\u0627 \u062a\u0645 \u0625\u062f\u0627\u0631\u062a\u0647 \u0628\u062f\u0644\u0627\u064b \u0645\u0646 \u0627\u0644\u0639\u0648\u0627\u0626\u062f \u0627\u0644\u062a\u064a \u062a\u0645 \u062d\u0644\u0647\u0627 \u0646\u062a\u064a\u062c\u0629 \u0644\u0630\u0644\u0643. \u0627\u0644\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0645\u062f\u0641\u0648\u0646 \u0644\u0627 \u064a\u0623\u062a\u064a \u0643\u0631\u062d\u0645\u0629. \u064a\u0635\u0644 \u0643\u062f\u064a\u0646 \u0645\u0642\u062f\u0645 \u0644\u0644\u062f\u0641\u0639. \u0644\u0645 \u062a\u0639\u062f \u0627\u0644\u0646\u0628\u0648\u0621\u0629 \u0622\u064a\u0629 \u062a\u0633\u064a\u0637\u0631 \u0639\u0644\u064a\u0647\u0627 \u0644\u063a\u0629 \u0627\u0644\u0642\u0635\u0631 \u0623\u0648 \u0630\u0627\u0643\u0631\u0629 \u0641\u0627\u0631\u0643\u0627\u0646 \u0623\u0648 \u062a\u0641\u0633\u064a\u0631 \u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a. \u0644\u0642\u062f \u0623\u0635\u0628\u062d\u062a \u0642\u0648\u0629 \u062a\u0639\u0645\u0644 \u0639\u0644\u0649 \u0643\u0644 \u0645\u0646 \u062d\u0627\u0648\u0644 \u0627\u0633\u062a\u062e\u062f\u0627\u0645\u0647\u0627 \u0623\u0648 \u0642\u0645\u0639\u0647\u0627 \u0623\u0648 \u0627\u0644\u0646\u062c\u0627\u0629 \u0645\u0646\u0647\u0627.",
          "\u0641\u064a \u0627\u0644\u0646\u0647\u0627\u064a\u0629\u060c \u062a\u0646\u0647\u0627\u0631 \u0642\u0627\u0639\u062f\u0629 \u0645\u0627\u0631\u0643\u0648\u0633. \u062a\u0646\u062a\u0647\u064a \u0639\u0632\u0644\u0629 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0628\u0634\u0643\u0644 \u062f\u0627\u0626\u0645. \u064a\u0635\u0628\u062d \u0645\u0646 \u0627\u0644\u0645\u0633\u062a\u062d\u064a\u0644 \u0625\u0646\u0643\u0627\u0631 \u0645\u0648\u0642\u0641 \u0623\u062f\u0631\u064a\u0627\u0646. \u0644\u0642\u062f \u063a\u064a\u0631 \u0648\u0635\u0648\u0644 \u0645\u0627\u064a \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0625\u0644\u0649 \u0627\u0644\u0623\u0628\u062f. \u0644\u0645 \u064a\u0639\u062f \u0628\u0642\u0627\u0621 \u0625\u0644\u064a\u0627\u0646\u0627 \u062c\u0631\u062d\u064b\u0627 \u062e\u0627\u0635\u064b\u0627\u060c \u0628\u0644 \u062d\u0642\u064a\u0642\u0629 \u0633\u064a\u0627\u0633\u064a\u0629 \u062a\u0631\u0628\u0637 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0627\u0644\u063a\u0627\u0631\u0642 \u0648\u0627\u0644\u0628\u0631 \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u0648\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0639\u0631\u0634 \u0627\u0644\u0645\u0643\u0633\u0648\u0631.",
          "\u0644\u0643\u0646 \u0627\u0644\u0627\u0646\u0647\u064a\u0627\u0631 \u0644\u064a\u0633 \u062a\u0633\u0648\u064a\u0629.",
          "\u0644\u0645 \u064a\u062a\u0645 \u062d\u0643\u0645 \u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0628\u0639\u062f. \u0644\u0642\u062f \u0638\u0647\u0631\u062a \u0627\u0644\u062d\u0642\u064a\u0642\u0629\u060c \u0644\u0643\u0646 \u0627\u0644\u0633\u0644\u0637\u0629 \u0644\u0645 \u062a\u062c\u062f \u0634\u0643\u0644\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0626\u064a. \u0644\u0642\u062f \u062a\u062d\u0637\u0645 \u0627\u0644\u0639\u0627\u0644\u0645 \u0627\u0644\u0642\u062f\u064a\u0645. \u0627\u0644\u062c\u062f\u064a\u062f \u0644\u0645 \u064a\u062a\u0639\u0644\u0645 \u0628\u0639\u062f \u0643\u064a\u0641\u064a\u0629 \u0627\u0644\u0648\u0642\u0648\u0641.",
          "\u0644\u0642\u062f \u0628\u062f\u0623 \u0627\u0644\u062d\u0633\u0627\u0628.",
          "\u0644\u0645 \u064a\u0643\u062a\u0645\u0644 \u0628\u0639\u062f."
        ],
        "wordCount": "\u0639\u062f\u062f \u0627\u0644\u0643\u0644\u0645\u0627\u062a: 120,000 \u0643\u0644\u0645\u0629",
        "rights": "\u0627\u0644\u062d\u0642\u0648\u0642 \u0648\u0627\u0644\u0627\u0633\u062a\u0641\u0633\u0627\u0631\u0627\u062a",
        "mapCaption": "\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u062d\u0645\u0644\u0629 \u0627\u0644\u0646\u0634\u0637\u0629 \u2014 \u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u062b\u0627\u0644\u062b",
        "coverAlt": "\u063a\u0644\u0627\u0641 \u0645\u0627 \u0627\u062d\u062a\u0641\u0638 \u0628\u0647 \u0627\u0644\u062c\u0628\u0644",
        "mapAlt": "\u062e\u0631\u064a\u0637\u0629 \u0645\u0627 \u0627\u062d\u062a\u0641\u0638 \u0628\u0647 \u0627\u0644\u062c\u0628\u0644"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "\u0627\u0644\u0633\u0643\u0648\u0646 \u0648\u0627\u0644\u0627\u062d\u062a\u0631\u0627\u0642",
      "The Empire of Ledgers": "\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064a\u0629 \u0627\u0644\u062f\u0641\u0627\u062a\u0631",
      "What the Mountain Kept": "\u0645\u0627 \u0627\u062d\u062a\u0641\u0638 \u0628\u0647 \u0627\u0644\u062c\u0628\u0644",
      "The Imperial Capital": "\u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064a\u0629"
    }
  },
  "fr": {
    "meta": {
      "title": "Les romans du Tr\u00f4ne de la Caldeira | Fantasy politique et guerri\u00e8re",
      "description": "D\u00e9couvrez les romans du Tr\u00f4ne de la Caldeira de Mustafa EL Ahwal, une s\u00e9rie manuscrite de fantasy politique et guerri\u00e8re qui commence avec Le Silence et l\u2019Incendie."
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "Les romans"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "Trois livres de pression, d\u2019h\u00e9ritage et d\u2019effondrement institutionnel : une fantasy politique et guerri\u00e8re haut de gamme o\u00f9 le pouvoir circule par les conseils, les registres et les l\u00e9gitimit\u00e9s enterr\u00e9es bien avant la marche des arm\u00e9es."
      }
    ],
    "books": [
      {
        "ordinal": "Livre un du Tr\u00f4ne de la Caldeira",
        "title": "Le Silence et l\u2019Incendie",
        "paragraphs": [
          "L'\u00eele a surv\u00e9cu en contr\u00f4lant ce dont ses habitants sont autoris\u00e9s \u00e0 se souvenir.",
          "Depuis trente ans, le royaume volcanique d'Aurelia vit entre deux dangers: la montagne qui le surplombe et la mer qui le coupe du continent. Sa capitale, Mor Vallas, r\u00e8gne par la loi, les archives, les rituels et des versions soigneusement pr\u00e9serv\u00e9es du pass\u00e9. La proph\u00e9tie officielle a \u00e9t\u00e9 raccourcie. Les versets les plus anciens ont \u00e9t\u00e9 enterr\u00e9s. Les morts ne sont nomm\u00e9s que lorsque le pouvoir leur permet d'\u00eatre nomm\u00e9s. Une histoire royale a \u00e9t\u00e9 fa\u00e7onn\u00e9e en loi, et un tr\u00f4ne a \u00e9t\u00e9 prot\u00e9g\u00e9 par le silence.",
          "Mais la mer s'est arr\u00eat\u00e9e.",
          "Pas de mar\u00e9e. Pas de courant. Pas de vent. Les poissons morts \u00e9chouent \u00e0 terre. La montagne commence \u00e0 respirer diff\u00e9remment. Sur les march\u00e9s, les vieilles femmes se souviennent des lignes que les pr\u00eatres ont cess\u00e9 de parler. Dans les rochers escarp\u00e9s, les Varkans lisent les m\u00eames signes qu'une dette arrivant \u00e0 \u00e9ch\u00e9ance.",
          "Adrian, un forgeron de sang royal dans la ville c\u00f4ti\u00e8re de Tyrellos, a pass\u00e9 des ann\u00e9es \u00e0 essayer de vivre en dehors de l'histoire du palais. Il a choisi la forge plut\u00f4t que la cour, le travail plut\u00f4t que l'h\u00e9ritage, le fer plut\u00f4t que le th\u00e9\u00e2tre empoisonn\u00e9 de la cour. Il ne veut pas de tr\u00f4ne, pas de banni\u00e8re, pas de disciples. Seulement un travail honn\u00eate et le droit de rester utile sans devenir poss\u00e9d\u00e9.",
          "Puis une bataille de march\u00e9 change tout.",
          "Quand Adrian, Greger le boulanger et Tomas le boucher d\u00e9fendent une jeune femme contre la violence, la loi ne les r\u00e9compense pas. \u00c7a les encha\u00eene. La foule voit le courage; la couronne voit le d\u00e9sordre. Adrian se voit offrir la libert\u00e9 \u00e0 cause de son sang et refuse de laisser ses amis derri\u00e8re lui. Ce choix voyage plus vite que n'importe quelle commande officielle. Au moment o\u00f9 le palais en entend parler, Adrian n'est plus simplement un forgeron. Il est devenu une histoire que la cour ne peut pas contr\u00f4ler.",
          "Le roi Aurelius comprend le danger des histoires. Vieux, fatigu\u00e9 et entour\u00e9 de conseillers qui mesurent diff\u00e9remment la survie, il sait qu'Aurelia repose sur des fondations d\u00e9j\u00e0 fissur\u00e9es: proph\u00e9tie alt\u00e9r\u00e9e, raids de Varkan, approvisionnements d\u00e9faillants, tr\u00e9sor sous tension et prince qui croit que l'ob\u00e9issance est la m\u00eame chose que la l\u00e9gitimit\u00e9. Marcus est intelligent, bless\u00e9, avide d'\u00eatre vu et de plus en plus dispos\u00e9 \u00e0 prendre la performance pour la r\u00e8gle. Sous la main attentive d'Ashbourne, il apprend que le pouvoir peut \u00eatre mis en sc\u00e8ne, enregistr\u00e9, r\u00e9p\u00e9t\u00e9 et rendu in\u00e9vitable.",
          "\u00c0 Greyhook, la forteresse du sud au-dessus d'une mer morte, Adrian est cens\u00e9 purger une punition. Au lieu de cela, il trouve un mur plein de faiblesses, des soldats survivant par habitude, et une guerre qui traverse d\u00e9j\u00e0 les charni\u00e8res, les serrures, les lacunes des patrouilles, les registres, les magasins d'alimentation et les routes invisibles que les hommes empruntent lorsqu'ils ont l'intention de briser tranquillement un royaume. Lorsque les Varkans frappent, Adrian tient le mur non pas comme un prince, mais comme un homme qui comprend la pression: o\u00f9 elle se rassemble, o\u00f9 elle se brise et ce qui doit \u00eatre renforc\u00e9 avant que l'effondrement ne commence.",
          "Les Varkans ne sont pas une superstition lointaine. Ils sont organis\u00e9s, patients et brutaux en cas de besoin. Dans les rochers volcaniques, les vieux rois et les fr\u00e8res ambitieux p\u00e8sent la proph\u00e9tie contre la faim, la vengeance contre la strat\u00e9gie. Ils ne font pas que piller des villages. Ils attaquent la certitude. Le grain, les bateaux, les dossiers, les sch\u00e9mas de patrouille et la peur deviennent des armes. Leur contr\u00f4le du Couloir-la gorge \u00e9troite entre plaine et montagne - transforme la g\u00e9ographie en pouvoir, et chaque mouvement \u00e0 travers elle a un co\u00fbt.",
          "Alors que les raids se propagent et que les p\u00e9nuries de l'\u00eele s'aggravent, Adrian est attir\u00e9 de l'exil vers le commandement. Il ne revendique pas l'autorit\u00e9; d'autres commencent \u00e0 compter sur lui parce qu'il voit la structure du danger avant que quiconque ne la nomme. Greger transforme les blagues en mouvement, en distraction et en survie. Tomas apporte la discipline dure d'un homme qui sait exactement ce que co\u00fbte la protection. Ensemble, ils deviennent quelque chose que le palais ne peut pas facilement d\u00e9finir: pas des rebelles, pas des loyalistes, pas des soldats d'une couronne \u2014 mais des hommes agissant l\u00e0 o\u00f9 le syst\u00e8me officiel a \u00e9chou\u00e9.",
          "Puis le roi Aurelius est assassin\u00e9.",
          "Avant que le chagrin ne devienne v\u00e9rit\u00e9, Marcus transforme la nuit en r\u00e9cit officiel. Les corps ne deviennent des preuves que lorsqu'ils servent le nouveau roi. Les t\u00e9moins disparaissent dans le silence. Les enregistrements sont scell\u00e9s, modifi\u00e9s ou redirig\u00e9s. Helena, plus froide et plus tranchante que la cour ne le comprend, commence \u00e0 s\u00e9parer ce qui est r\u00e9el de ce qui peut \u00eatre prouv\u00e9. Livia risque tout pour placer la bonne cl\u00e9 dans la main droite. Varyn mesure la loyaut\u00e9 par rapport \u00e0 la loi qu'elle servait autrefois. Et Marcus, couronn\u00e9 avant que le royaume puisse respirer, apprend \u00e0 quelle vitesse la peur peut \u00eatre rendue administrative.",
          "La nourriture devient un levier. Le mouvement devient permission. La proc\u00e9dure devient une lame.",
          "Au moment o\u00f9 la proph\u00e9tie supprim\u00e9e commence \u00e0 s'\u00e9tendre au-del\u00e0 du contr\u00f4le du palais, Aurelia ne se dispute plus sur la superstition. Il se dispute sur la l\u00e9gitimit\u00e9. La montagne ne promettait pas de sauvetage. Les vieux mots n'\u00e9taient jamais s\u00fbrs. Ce que le palais a retir\u00e9 de la proph\u00e9tie est peut-\u00eatre exactement ce dont l'\u00eele avait le plus besoin de se souvenir.",
          "La guerre se rassemble sans attendre la d\u00e9claration: palais contre falaise, couronne contre record, faim contre ob\u00e9issance, m\u00e9moire contre la version estampill\u00e9e dans la loi. Marcus tient toujours Mor Vallas, mais le royaume au-del\u00e0 de ses portes n'est plus certain qu'il les tienne. Adrian est devenu un probl\u00e8me qu'aucune prison ne peut contenir compl\u00e8tement. Le Couloir est devenu la gorge de la guerre \u00e0 venir.",
          "Et de l'autre c\u00f4t\u00e9 de la mer, la blessure qu'Aurelia avait enfouie dans ses archives n'a pas gu\u00e9ri. Trente ans apr\u00e8s que la flotte qui a frapp\u00e9 le rivage volcanique de l'\u00eele a disparu en catastrophe, le silence au-del\u00e0 de l'eau commence \u00e0 r\u00e9pondre.",
          "Une flotte appara\u00eet \u00e0 l'horizon.",
          "L'\u00eele ne comprend pas encore ce qui s'en vient."
        ],
        "wordCount": "Nombre de mots : 115 000 mots",
        "rights": "Droits et demandes",
        "mapCaption": "Carte op\u00e9rationnelle \u2014 Livre I",
        "coverAlt": "Couverture de Le Silence et l\u2019Incendie",
        "mapAlt": "Carte de Le Silence et l\u2019Incendie"
      },
      {
        "ordinal": "Livre deux du Tr\u00f4ne de la Caldeira",
        "title": "L\u2019Empire des registres",
        "paragraphs": [
          "De l'autre c\u00f4t\u00e9 de la mer, la guerre commence avant que les navires ne bougent.",
          "Il y a trente ans, la mer a aval\u00e9 deux cents navires Maryens.",
          "Il n'a pas aval\u00e9 la dette.",
          "\u00c0 Kaish\u014d, la capitale portuaire de Marya, les postes d'amarrage vides font d\u00e9sormais partie de l'architecture de la ville. Les chantiers navals se l\u00e8vent l\u00e0 o\u00f9 le chagrin s'arr\u00eatait autrefois. De nouvelles coques prennent forme sous le marteau, la corde et la discipline rituelle. Le roi Shen a pass\u00e9 trois d\u00e9cennies \u00e0 reconstruire non seulement une flotte, mais aussi le droit de retourner sur l'\u00eele volcanique qui a bris\u00e9 le commandement de la mer de Marya \u2014 et lui a peut-\u00eatre pris le seul nom qu'il n'a jamais pu enterrer: Elyanna, sa s\u0153ur, perdue au-del\u00e0 de l'eau et pi\u00e9g\u00e9e dans le silence que Marya n'a pas r\u00e9ussi \u00e0 traverser.",
          "Maintenant, la flotte est presque pr\u00eate.",
          "Mais les navires ne se l\u00e8vent pas seuls du chagrin. La guerre a besoin de bois, de fer, de cordage, de conserves, de main-d'\u0153uvre qualifi\u00e9e, de signatures, d'autorisations et d'or qui se d\u00e9place \u00e0 travers le continent sans excuses. Pour cela, Marya a besoin de Darya.",
          "La princesse Mai se dirige vers le sud jusqu'\u00e0 Mehrakan, la capitale int\u00e9rieure de Darya, o\u00f9 le pouvoir ne crie pas depuis les balcons ni ne marche sous des banni\u00e8res. Il est tamponn\u00e9, class\u00e9, attest\u00e9, achemin\u00e9, retard\u00e9, autoris\u00e9 et rendu ex\u00e9cutoire. Dans Darya, ce qui est enregistr\u00e9 devient la v\u00e9rit\u00e9.",
          "Ce qui est retard\u00e9 commence \u00e0 dispara\u00eetre.",
          "La mission de Mai n'est simple qu'en apparence: obtenir le financement qui acc\u00e9l\u00e9rera le retour de Marya \u00e0 la mer sans permettre \u00e0 Darya de transformer l'assistance en propri\u00e9t\u00e9. Elle doit demander sans para\u00eetre faible, n\u00e9gocier sans abandonner le commandement et revenir avec des termes suffisamment forts pour survivre aux hommes qui attendent \u00e0 la maison pour appeler la victoire \u00e0 l'humiliation.",
          "Le g\u00e9n\u00e9ral Kaito est l'un de ces hommes. Froid, disciplin\u00e9 et dangereux \u00e0 la mani\u00e8re des hommes qui pr\u00e9f\u00e8rent la doctrine au r\u00e9tablissement, il croit que la flotte devrait revenir par la force et non par la d\u00e9pendance. Si Mai r\u00e9ussit, il nommera la soumission de succ\u00e8s. Si elle \u00e9choue, il qualifiera l'\u00e9chec d'in\u00e9vitable. \u00c0 c\u00f4t\u00e9 de lui se d\u00e9place Akira, gracieuse, observatrice et tranquillement toxique - une femme qui comprend que les r\u00e9putations peuvent \u00eatre bless\u00e9es bien avant que les faits n'arrivent pour les d\u00e9fendre.",
          "La route de Mehrakan devient le premier champ de bataille.",
          "Un garde mort. Un folio \u00e9gar\u00e9. Un \u00e9boulement dans un canyon. Enregistrements modifi\u00e9s. Inqui\u00e9tude chuchot\u00e9e port\u00e9e par des coureurs qui croient qu'ils ne font que r\u00e9p\u00e9ter ce qu'ils ont entendu. Mai apprend rapidement que l'attaque contre elle n'est pas con\u00e7ue pour arr\u00eater son corps. Il est con\u00e7u pour la faire arriver d\u00e9j\u00e0 interpr\u00e9t\u00e9e.",
          "\u00c0 Mehrakan, la princesse Azadeh voit la m\u00eame guerre de l'autre c\u00f4t\u00e9 du grand livre. Pr\u00e9cise, s\u00e9v\u00e8re et politiquement en cage, elle lit les irr\u00e9gularit\u00e9s dans les scell\u00e9s, les cha\u00eenes de relais et les classifications des documents avant que quiconque ne comprenne que le pi\u00e8ge a d\u00e9j\u00e0 \u00e9t\u00e9 construit. Elle sait ce que sa cour peut offrir \u00e0 Marya. Elle sait aussi ce que des hommes comme Arvand essaieront de cacher \u00e0 l'int\u00e9rieur de l'offre.",
          "Arvand, le beau-mari d'Azadeh mais pas loyal, a pass\u00e9 des ann\u00e9es \u00e0 \u00e9tudier les rouages du pouvoir dans des pi\u00e8ces qui ne lui ont jamais tout \u00e0 fait appartenu. Il est patient, plein de ressentiment, \u00e9l\u00e9gant et impitoyable. Avec Babak-son op\u00e9rateur aux mains douces de dettes, de commis, de couloirs et de courses sales \u2014 il transforme la proc\u00e9dure en arme. Ils n'ont pas besoin d'arm\u00e9es. Ils ont des bordereaux d'acheminement, des salles de scell\u00e9s, des t\u00e9moins fatigu\u00e9s, des coureurs pay\u00e9s, de fausses accusations et des hommes pr\u00eats \u00e0 tuer avant qu'un nom puisse \u00eatre prononc\u00e9.",
          "Les n\u00e9gociations de trait\u00e9s deviennent une guerre de clauses.",
          "Droits d'observateur. Annexe champ d'application. Dur\u00e9e. Rem\u00e8de. Transfert de gestion. Chaque phrase a un bord cach\u00e9. Chaque concession peut devenir une future cha\u00eene. De l'autre c\u00f4t\u00e9 de la table, Mai et Azadeh deviennent des alli\u00e9es r\u00e9ticentes, puis quelque chose de plus net et de plus pr\u00e9cieux: deux femmes qui comprennent que la souverainet\u00e9 peut \u00eatre perdue une phrase raisonnable \u00e0 la fois.",
          "Mai gagne l'accord-mais gagner le document n'est pas la m\u00eame chose que gagner sa signification.",
          "Avant qu'elle ne quitte Mehrakan, le trait\u00e9 fait couler du sang. La fum\u00e9e brise une cour de d\u00e9part. Les chevaux paniquent. L'argent est plant\u00e9. Une fausse accusation est mise en sc\u00e8ne. Un t\u00e9moin commence \u00e0 parler et une fl\u00e8che coupe la phrase de sa poitrine. L'accord est assez r\u00e9el maintenant que les hommes sont pr\u00eats \u00e0 tuer autour de lui.",
          "Mai retourne \u00e0 Kaish\u014d avec le financement de Daryan, des conditions limit\u00e9es et des preuves \u00e9crites dans le sang. Pourtant, Kaito attend avec l'argument le plus dangereux de tous: non pas qu'elle ait \u00e9chou\u00e9, mais que ce qu'elle a d\u00fb combattre prouve l'intention de Darya. Au conseil, Mai doit d\u00e9fendre non seulement ce qu'elle a sign\u00e9, mais aussi ce que la restauration de la flotte signifiera pour les personnes qui la construisent.",
          "Les chantiers navals bougent. Timber arrive. Flux de cr\u00e9dit. Le cadre sud se r\u00e9veille. Le port commence \u00e0 r\u00e9pondre au chagrin par le travail.",
          "Mais Arvand et Babak ne s'arr\u00eatent pas. Akira ne s'arr\u00eate pas. La guerre passe de la table des trait\u00e9s \u00e0 la mise en \u0153uvre: confirmations du grain, retards du cordage, d\u00e9clencheurs d'inspection, listes d'\u00e9quipage, comit\u00e9s de certification et le d\u00e9lai \u00e9troit par lequel une flotte devient plus qu'une promesse. Leur but n'est plus seulement d'emp\u00eacher la restauration. Il s'agit d'affaiblir la s\u00e9quence, d'amincir la colonne vert\u00e9brale du commandement et de faire en sorte que chaque succ\u00e8s arrive avec des d\u00e9g\u00e2ts.",
          "Mai force le d\u00e9part de toute fa\u00e7on.",
          "Sa campagne n'est pas une invasion imprudente. C'est la pression. Elle doit contr\u00f4ler le moment de la travers\u00e9e, prot\u00e9ger la flotte du sabotage et se pr\u00e9parer \u00e0 \u00e9touffer l'\u00eele avant le d\u00e9but d'une guerre ouverte. Si Marya ne peut pas encore frapper, Mai fera ressentir \u00e0 l'\u00eele le retour avant que le premier soldat n'atterrisse.",
          "Quatre navires du commandement royal naviguent avec le corps restaur\u00e9 de la flotte Maryan. Jian, le seul navigateur survivant de la catastrophe trente ans auparavant, retourne dans les eaux qui ont fait de lui le dernier t\u00e9moin. Mai poursuit la travers\u00e9e, sachant que le continent derri\u00e8re elle est toujours contest\u00e9 par des personnes qui comprennent l'absence comme une opportunit\u00e9.",
          "Et tandis que la flotte se d\u00e9place au-del\u00e0 de la port\u00e9e des messagers, le continent se plie.",
          "Dans Mehrakan, Arvand construit une situation d'urgence avec la patience calme d'un homme qui sait que la loi, si elle est manipul\u00e9e correctement, peut ressembler \u00e0 de l'ordre m\u00eame si elle remplace un royaume de l'int\u00e9rieur. Bahram est contraint. Azadeh est confin\u00e9e. Arash est encadr\u00e9. Giv \u00e9coute \u00e0 travers les murs. La machinerie continue \u2014 mais sous une autre main.",
          "Dans Kaish\u014d, Kaito \u00e9tend sa port\u00e9e pendant que les navires sont en mer.",
          "La flotte a enfin franchi la distance que le chagrin ne pouvait pas.",
          "L'\u00eele volcanique appara\u00eet \u00e0 l'horizon: sombre, active, indiff\u00e9rente.",
          "L'atterrissage n'a pas encore eu lieu.",
          "L'\u00eele ne sait pas qu'ils arrivent."
        ],
        "wordCount": "Nombre de mots : environ 112 000 mots",
        "rights": "Droits et demandes",
        "mapCaption": "Carte de planification strat\u00e9gique \u2014 Livre II",
        "coverAlt": "Couverture de L\u2019Empire des registres",
        "mapAlt": "Carte de L\u2019Empire des registres"
      },
      {
        "ordinal": "Livre trois du Tr\u00f4ne de la Caldeira",
        "title": "Ce que la montagne a gard\u00e9",
        "paragraphs": [
          "La mer ne s\u00e9pare plus ce qui a \u00e9t\u00e9 retard\u00e9.",
          "La flotte Maryan arrive \u00e0 l'aube.",
          "Pendant trente ans, l'\u00eele volcanique a cru que le continent \u00e9tait un souvenir: des navires noy\u00e9s, des soldats morts, des noms perdus et un pass\u00e9 enterr\u00e9 en toute s\u00e9curit\u00e9 sous la langue du palais. Maintenant, l'horizon sud est plein de voiles. L'ancienne distance a \u00e9chou\u00e9. La blessure au-del\u00e0 de l'eau est revenue avec des coques, des commandants, des t\u00e9moins et le poids d'un royaume qui a pass\u00e9 une g\u00e9n\u00e9ration \u00e0 se pr\u00e9parer \u00e0 revenir.",
          "Marya est revenue.",
          "Mais Mai n'atterrit pas.",
          "C'est le premier choc. La flotte tient au large, visible et retenue, transformant son silence en pression. Chaque watchtower le voit. Chaque commandant de garnison le compte. Chaque faction de l'\u00eele commence \u00e0 bouger avant que le premier soldat Maryan ne touche le rivage. Le r\u00e9gime de Marcus ne peut pas combattre ce qui n'a pas encore atterri, alors il se resserre autour de ce qu'il peut encore atteindre: routes, nourriture, points de contr\u00f4le, registres, prisonniers, rumeurs et peur.",
          "L'arriv\u00e9e de la flotte ne met pas fin \u00e0 la crise de l'\u00eele.",
          "\u00c7a l'expose.",
          "\u00c0 Greyhook, Adrian tient une forteresse qui est devenue plus qu'un refuge. Autrefois forgeron de sang royal qui ne voulait que s'\u00e9loigner du pouvoir, il contr\u00f4le d\u00e9sormais la premi\u00e8re structure fragile de l'\u00eele capable d'agir en dehors de Mor Vallas. Avec Rhia, Livia, Rorik et les contacts c\u00f4tiers autour de lui, Greyhook devient un poste d'\u00e9coute, une cellule de r\u00e9sistance et le d\u00e9but d'un ordre que Marcus ne peut classer. De l\u00e0, Adrian lit l'\u00eele comme il lisait autrefois le fer: pression, fracture, charge, d\u00e9faillance et le point exact o\u00f9 l'effondrement peut \u00eatre transform\u00e9 en levier.",
          "Il ne s'assoit pas sur un tr\u00f4ne.",
          "C'est pourquoi les gens commencent \u00e0 lui faire confiance.",
          "Avec lui sont les documents r\u00e9cup\u00e9r\u00e9s dans les cellules d'hiver-la preuve que Marcus a fabriqu\u00e9 le r\u00e9cit officiel de la mort du roi Aurelius. Les preuves existent. Mais les preuves seules ne peuvent pas gouverner. Il a besoin de t\u00e9moins. Il a besoin de protection. Il a besoin d'une structure politique suffisamment forte pour survivre \u00e0 la v\u00e9rit\u00e9 qu'il r\u00e9v\u00e8le.",
          "\u00c0 l'int\u00e9rieur de Mor Vallas, Helena conserve ses propres archives cach\u00e9es: enregistrements modifi\u00e9s, faux sceaux, succession contr\u00f4l\u00e9e et l\u00e9gitimit\u00e9 fabriqu\u00e9e dont d\u00e9pend le r\u00e8gne de Marcus. Elle comprend ce que Marcus ne comprend pas: un tr\u00f4ne construit sur la v\u00e9rit\u00e9 \u00e9dit\u00e9e ne s'effondre pas seulement lorsque des ennemis l'attaquent. Il s'effondre lorsque le disque ne peut plus porter le mensonge.",
          "Marcus r\u00e9pond \u00e0 chaque menace avec plus de contr\u00f4le.",
          "Les points de contr\u00f4le se multiplient. La nourriture devient permission. Le mouvement devient suspicion. Les cha\u00eenes de garde avalent quiconque emprunte la mauvaise route au mauvais moment. Le palais devient une chambre de peur, de rivalit\u00e9 et d'auto-pr\u00e9servation, o\u00f9 chaque faction calcule qui survivra \u00e0 la chute et qui pourra en profiter avant qu'elle ne survienne. Marcus croit qu'il d\u00e9fend le tr\u00f4ne. En v\u00e9rit\u00e9, il prouve que le tr\u00f4ne est devenu trop faible pour d\u00e9tenir le royaume qu'il revendique.",
          "Puis Elyanna est emmen\u00e9e.",
          "Pendant trente ans, elle a v\u00e9cu sur l'\u00eele comme la seule vie maryenne l'ancien d\u00e9sastre n'est pas revenu. La s\u0153ur perdue de Shen. La tante de Mai. Une femme qui a surv\u00e9cu \u00e0 la captivit\u00e9, au silence, au danger du palais et au long exil d'\u00eatre en vie dans une histoire qui l'a \u00e9crite comme partie. Lorsque la machinerie de Marcus l'entra\u00eene dans sa cha\u00eene de garde, l'\u00eele ne comprend pas encore ce qu'elle a pris. Adrian oui. Tout comme Ashbourne. Et une fois qu'un syst\u00e8me r\u00e9alise la valeur de la personne qu'il a aval\u00e9e, le sauvetage devient plus que personnel. Cela devient une guerre politique.",
          "La guerre se propage par couches.",
          "Fort contre palais. Flotte contre le silence. La faim contre l'ob\u00e9issance. Preuves contre l'histoire officielle. Revendication continentale contre l'isolement des \u00eeles. Proph\u00e9tie contre les gens qui ont essay\u00e9 de la poss\u00e9der.",
          "Pour certains, la flotte Maryan apporte des secours. Pour les autres, invasion. Pour d'autres encore, la preuve que l'ancienne proph\u00e9tie a commenc\u00e9 \u00e0 \u00e9chapper au contr\u00f4le humain. Mai apporte des navires, mais pas des navires seuls. Elle apporte la revendication de Marya, le souvenir de Jian de la flotte noy\u00e9e, l'histoire non r\u00e9solue d'Elyanna et la dure discipline d'un commandant qui sait qu'atterrir trop t\u00f4t pourrait unir l'\u00eele contre elle. Sa premi\u00e8re campagne est la retenue. Son arme est la pression. Son champ de bataille est la peur de l'\u00eele.",
          "Pendant que la flotte attend, l'\u00eele tourne sur elle-m\u00eame.",
          "Varric avance vers la chambre scell\u00e9e \u00e0 l'int\u00e9rieur de la montagne \u2014 l'endroit li\u00e9 \u00e0 la clause de co\u00fbt retir\u00e9e de la proph\u00e9tie publique. L'ancien verset n'a jamais \u00e9t\u00e9 seulement une promesse. C'\u00e9tait une comptabilit\u00e9. Ce que la montagne a gard\u00e9 n'a pas \u00e9t\u00e9 oubli\u00e9. Elle a eu lieu. Et maintenant, les conditions qui l'ont gard\u00e9 enterr\u00e9 commencent \u00e0 \u00e9chouer.",
          "La mer est immobile.",
          "La lune saigne de l'argent.",
          "La montagne boit du rouge.",
          "Le C\u0153ur commence \u00e0 monter.",
          "Adrian devient plus dangereux parce qu'il devient plus n\u00e9cessaire. Il ne pr\u00e9tend pas r\u00e9gner, mais chaque crise se penche vers lui: approvisionnement, moral, g\u00e9ographie, preuves, loyaut\u00e9, calendrier et cons\u00e9quences. Marcus a le commandement, mais Adrian a la structure. Marcus a peur, mais Adrian a des gens qui choisissent encore. Marcus a la ville, mais pas la confiance de l'\u00eele.",
          "Lorsque la flotte atterrit enfin, chaque alliance devient provisoire.",
          "L'autorit\u00e9 n'est plus h\u00e9rit\u00e9e proprement, enregistr\u00e9e en toute s\u00e9curit\u00e9 ou appliqu\u00e9e uniquement par les murs. Marya veut de la reconnaissance. Greyhook veut des preuves assez solides pour briser le mensonge. Helena veut que la v\u00e9rit\u00e9 soit prot\u00e9g\u00e9e des hommes qui l'enterreraient \u00e0 nouveau. Varric veut la r\u00e9ponse de la montagne. Marcus veut l'ob\u00e9issance d'un royaume qui lui \u00e9chappe d\u00e9j\u00e0.",
          "La guerre n'est plus seulement pour le territoire.",
          "C'est pour le droit de d\u00e9finir ce qui s'est pass\u00e9, qui peut r\u00e9gner apr\u00e8s Marcus, et si l'\u00eele peut survivre \u00e0 la v\u00e9rit\u00e9 qu'elle a \u00e9t\u00e9 construite pour \u00e9viter.",
          "Le r\u00e9gime de Marcus ne tombe pas parce qu'une arm\u00e9e le brise de l'ext\u00e9rieur. Il tombe parce que les syst\u00e8mes qui le maintiennent ensemble commencent \u00e0 le trahir de l'int\u00e9rieur. La foule \u00e0 l'ext\u00e9rieur de Mor Vallas ne se comporte plus comme une foule en attente de commandement. C'est devenu une direction.",
          "Puis la montagne se d\u00e9place.",
          "Ce qui a \u00e9t\u00e9 g\u00e9r\u00e9 au lieu de r\u00e9solu revient en cons\u00e9quence. L'histoire enfouie n'arrive pas comme mis\u00e9ricorde. Il arrive sous forme de dette pr\u00e9sent\u00e9e pour paiement. La proph\u00e9tie n'est plus un verset contr\u00f4l\u00e9 par la langue du palais, la m\u00e9moire Varkan ou l'interpr\u00e9tation continentale. Il est devenu une force agissant sur tous ceux qui ont essay\u00e9 de l'utiliser, de le supprimer ou d'y survivre.",
          "\u00c0 la fin, le r\u00e8gne de Marcus s'effondre. L'isolement de l'\u00eele prend fin d\u00e9finitivement. La position d'Adrian devient impossible \u00e0 nier. L'arriv\u00e9e de Mai a chang\u00e9 l'\u00eele pour toujours. La survie d'Elyanna n'est plus une blessure priv\u00e9e, mais un fait politique qui relie la flotte noy\u00e9e, le continent et l'histoire bris\u00e9e du tr\u00f4ne.",
          "Mais l'effondrement n'est pas la colonisation.",
          "L'\u00eele n'est pas encore gouvern\u00e9e. La v\u00e9rit\u00e9 a fait surface, mais l'autorit\u00e9 n'a pas trouv\u00e9 sa forme d\u00e9finitive. Le vieux monde s'est bris\u00e9. Le nouveau n'a pas encore appris \u00e0 se tenir debout.",
          "Le calcul a commenc\u00e9.",
          "Ce n'est pas encore termin\u00e9."
        ],
        "wordCount": "Nombre de mots : 120 000 mots",
        "rights": "Droits et demandes",
        "mapCaption": "Carte de campagne active \u2014 Livre III",
        "coverAlt": "Couverture de Ce que la montagne a gard\u00e9",
        "mapAlt": "Carte de Ce que la montagne a gard\u00e9"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "Le Silence et l\u2019Incendie",
      "The Empire of Ledgers": "L\u2019Empire des registres",
      "What the Mountain Kept": "Ce que la montagne a gard\u00e9",
      "The Imperial Capital": "La capitale imp\u00e9riale"
    }
  },
  "es": {
    "meta": {
      "title": "Las novelas de El Trono de la Caldera | Fantas\u00eda pol\u00edtica b\u00e9lica",
      "description": "Explora las novelas de El Trono de la Caldera de Mustafa EL Ahwal, una serie manuscrita de fantas\u00eda pol\u00edtica b\u00e9lica que comienza con La Quietud y el Ardor."
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "Las novelas"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "Tres libros de presi\u00f3n, herencia y colapso institucional: una fantas\u00eda pol\u00edtica b\u00e9lica de tono premium donde el poder se mueve por consejos, registros y legitimidades enterradas mucho antes de que marchen los ej\u00e9rcitos."
      }
    ],
    "books": [
      {
        "ordinal": "Libro uno de la serie El Trono de la Caldera",
        "title": "La Quietud y el Ardor",
        "paragraphs": [
          "La isla ha sobrevivido controlando lo que su gente puede recordar.",
          "Durante treinta a\u00f1os, el reino volc\u00e1nico de Aurelia ha vivido entre dos peligros: la monta\u00f1a que lo rodea y el mar que lo separa del continente. Su capital, Mor Vallas, gobierna a trav\u00e9s de la ley, los registros, los rituales y las versiones cuidadosamente conservadas del pasado. La profec\u00eda oficial se ha acortado. Los versos m\u00e1s antiguos han sido enterrados. Los muertos son nombrados solo cuando el poder les permite ser nombrados. Una historia real se ha convertido en ley, y un trono ha sido protegido por el silencio.",
          "Pero el mar se ha detenido.",
          "Sin marea. Sin corriente. Sin viento. Los peces muertos llegan a tierra. La monta\u00f1a comienza a respirar de manera diferente. En los mercados, las ancianas recuerdan las l\u00edneas que los sacerdotes dejaron de decir. En los riscos, los varkanos leen las mismas se\u00f1ales que una deuda que vence.",
          "Adrian, un herrero de sangre real en la ciudad costera de Tyrellos, ha pasado a\u00f1os tratando de vivir fuera de la historia del palacio. Eligi\u00f3 la fragua por encima de la corte, el trabajo por encima de la herencia, el hierro por encima del teatro envenenado de la corte. \u00c9l no quiere trono, ni estandarte, ni seguidores. Solo trabajo honesto y el derecho a seguir siendo \u00fatil sin ser pose\u00eddo.",
          "Entonces, una pelea de mercado lo cambia todo.",
          "Cuando Adri\u00e1n, Greger el panadero y Tom\u00e1s el carnicero defienden a una joven de la violencia, la ley no los recompensa. Los encadena. La multitud ve coraje; la corona ve desorden. A Adrian se le ofrece la libertad debido a su sangre y se niega a dejar atr\u00e1s a sus amigos. Esa elecci\u00f3n viaja m\u00e1s r\u00e1pido que cualquier orden oficial. Para cuando el palacio se entera, Adrian ya no es simplemente un herrero. Se ha convertido en una historia que la corte no puede controlar.",
          "El rey Aurelio entiende el peligro de las historias. Viejo, cansado y rodeado de asesores que miden la supervivencia de manera diferente, sabe que Aurelia descansa sobre cimientos que ya se est\u00e1n resquebrajando: profec\u00eda alterada, incursiones Varkan, suministros fallidos, un tesoro bajo presi\u00f3n y un pr\u00edncipe que cree que la obediencia es lo mismo que legitimidad. Marcus es inteligente, herido, hambriento de ser visto y cada vez m\u00e1s dispuesto a confundir el desempe\u00f1o con la regla. Bajo la cuidadosa mano de Ashbourne, aprende que el poder puede escenificarse, grabarse, repetirse y hacerse parecer inevitable.",
          "En Greyhook, la fortaleza del sur sobre el mar muerto, Adrian est\u00e1 destinado a cumplir un castigo. En cambio, encuentra un muro lleno de debilidades, soldados que sobreviven con el h\u00e1bito y una guerra que ya se mueve a trav\u00e9s de bisagras, cerraduras, brechas de patrulla, libros de contabilidad, almacenes de alimentos y las rutas invisibles que los hombres usan cuando tienen la intenci\u00f3n de romper un reino en silencio. Cuando los Varkans atacan, Adrian sostiene el muro no como un pr\u00edncipe, sino como un hombre que entiende la presi\u00f3n: d\u00f3nde se acumula, d\u00f3nde se rompe y qu\u00e9 debe reforzarse antes de que comience el colapso.",
          "Los varkanos no son una superstici\u00f3n distante. Son organizados, pacientes y brutales cuando es necesario. En los riscos volc\u00e1nicos, viejos reyes y hermanos ambiciosos sopesan profec\u00eda contra hambre, venganza contra estrategia. No solo asaltan aldeas. Atacan la certeza. Granos, botes, registros, patrones de patrulla y miedo se convierten en armas. Su control del Corredor, la garganta estrecha entre las tierras bajas y las monta\u00f1as, convierte la geograf\u00eda en poder, y cada movimiento a trav\u00e9s de \u00e9l conlleva un costo.",
          "A medida que se extienden las incursiones y se profundiza la escasez de la isla, Adrian pasa del exilio al mando. \u00c9l no reclama autoridad; otros comienzan a confiar en \u00e9l porque ve la estructura del peligro antes de que nadie m\u00e1s la nombre. Greger convierte las bromas en movimiento, distracci\u00f3n y supervivencia. Tomas trae la dura disciplina de un hombre que sabe exactamente cu\u00e1nto cuesta la protecci\u00f3n. Juntos, se convierten en algo que el palacio no puede definir f\u00e1cilmente: no rebeldes, no leales, no soldados de la corona, sino hombres que act\u00faan donde el sistema oficial ha fallado.",
          "Entonces el rey Aurelio es asesinado.",
          "Antes de que el dolor pueda convertirse en verdad, Marcus convierte la noche en un relato oficial. Los cuerpos se convierten en evidencia solo cuando sirven al nuevo rey. Los testigos desaparecen en el silencio. Los registros se sellan, alteran o redirigen. Helena, m\u00e1s fr\u00eda y aguda de lo que la corte entiende, comienza a separar lo que es real de lo que puede probarse. Livia arriesga todo para colocar la llave correcta en la mano derecha. Varyn mide la lealtad contra la ley que alguna vez sirvi\u00f3. Y Marcus, coronado antes de que el reino pueda respirar, aprende cu\u00e1n r\u00e1pido se puede hacer administrativo el miedo.",
          "La comida se convierte en apalancamiento. El movimiento se convierte en permiso. El procedimiento se convierte en una cuchilla.",
          "Para cuando la profec\u00eda suprimida comienza a extenderse m\u00e1s all\u00e1 del control del palacio, Aurelia ya no discute sobre la superstici\u00f3n. Est\u00e1 discutiendo sobre la legitimidad. La monta\u00f1a no prometi\u00f3 rescate. Las viejas palabras nunca estuvieron a salvo. Lo que el palacio elimin\u00f3 de la profec\u00eda puede ser exactamente lo que la isla m\u00e1s necesitaba recordar.",
          "La guerra se re\u00fane sin esperar declaraci\u00f3n: palacio contra pe\u00f1asco, corona contra registro, hambre contra obediencia, memoria contra la versi\u00f3n estampada en ley. Marcus todav\u00eda tiene Mor Vallas, pero el reino m\u00e1s all\u00e1 de sus puertas ya no est\u00e1 seguro de que las tenga. Adrian se ha convertido en un problema que ninguna prisi\u00f3n puede contener por completo. El Corredor se ha convertido en la garganta de la guerra que se avecina.",
          "Y al otro lado del mar, la herida que Aurelia enterr\u00f3 en sus registros no ha cicatrizado. Treinta a\u00f1os despu\u00e9s de que la flota que golpe\u00f3 la costa volc\u00e1nica de la isla desapareciera en desastre, el silencio m\u00e1s all\u00e1 del agua comienza a responder.",
          "Una flota aparece en el horizonte.",
          "La isla a\u00fan no entiende lo que viene."
        ],
        "wordCount": "Recuento de palabras: 115.000 palabras",
        "rights": "Derechos y consultas",
        "mapCaption": "Mapa operativo \u2014 Libro I",
        "coverAlt": "Portada de La Quietud y el Ardor",
        "mapAlt": "Mapa de La Quietud y el Ardor"
      },
      {
        "ordinal": "Libro dos de la serie El Trono de la Caldera",
        "title": "El Imperio de los Registros",
        "paragraphs": [
          "Al otro lado del mar, la guerra comienza antes de que los barcos se muevan.",
          "Hace treinta a\u00f1os, el mar se trag\u00f3 doscientos barcos maryan.",
          "No se trag\u00f3 la deuda.",
          "En Kaish\u014d, la capital portuaria de Marya, los amarres vac\u00edos se han convertido en parte de la arquitectura de la ciudad. Los astilleros se levantan donde el dolor alguna vez se detuvo. Los nuevos cascos toman forma bajo el martillo, la cuerda y la disciplina ritual. El rey Shen ha pasado tres d\u00e9cadas reconstruyendo no solo una flota, sino el derecho a regresar a la isla volc\u00e1nica que rompi\u00f3 el dominio del mar de Marya, y tal vez le quit\u00f3 el \u00fanico nombre que nunca ha podido enterrar: Elyanna, su hermana, perdida m\u00e1s all\u00e1 del agua y atrapada dentro del silencio que Marya no logr\u00f3 cruzar.",
          "Ahora la flota est\u00e1 casi lista.",
          "Pero los barcos no se levantan solos del dolor. La guerra necesita madera, hierro, cuerdas, alimentos en conserva, mano de obra calificada, firmas, permisos y oro que se mueva por el continente sin disculpas. Para eso, Marya necesita a Darya.",
          "La princesa Mai viaja hacia el sur hasta Mehrakan, la capital del interior de Darya, donde el poder no grita desde los balcones ni marcha bajo pancartas. Se estampa, archiva, atestigua, encamina, retrasa, autoriza y se hace exigible. En Darya, lo que se registra se convierte en verdad.",
          "Lo que se retrasa comienza a desaparecer.",
          "La misi\u00f3n de Mai es simple solo en apariencia: asegurar la financiaci\u00f3n que acelerar\u00e1 el regreso de Marya al mar sin permitir que Darya convierta la asistencia en propiedad. Ella debe pedir sin parecer d\u00e9bil, negociar sin ceder el mando y regresar con t\u00e9rminos lo suficientemente fuertes como para sobrevivir a los hombres que esperan en casa para llamar humillaci\u00f3n a la victoria.",
          "El general Kaito es uno de esos hombres. Fr\u00edo, disciplinado y peligroso en el camino de los hombres que prefieren la doctrina a la recuperaci\u00f3n, \u00e9l cree que la flota deber\u00eda regresar a trav\u00e9s de la fuerza, no de la dependencia. Si Mai tiene \u00e9xito, nombrar\u00e1 la presentaci\u00f3n exitosa. Si ella falla, \u00e9l dir\u00e1 que el fracaso es inevitable. A su lado se mueve Akira, graciosa, observadora y silenciosamente venenosa, una mujer que entiende que la reputaci\u00f3n puede ser herida mucho antes de que lleguen los hechos para defenderla.",
          "El camino a Mehrakan se convierte en el primer campo de batalla.",
          "Un guardia muerto. Un folio fuera de lugar. Ca\u00edda de rocas en un ca\u00f1\u00f3n. Registros alterados. Preocupaci\u00f3n susurrada llevada adelante por ciclistas que creen que solo est\u00e1n repitiendo lo que escucharon. Mai aprende r\u00e1pidamente que el ataque en su contra no est\u00e1 dise\u00f1ado para detener su cuerpo. Est\u00e1 pensada para hacerla llegar ya interpretada.",
          "En Mehrakan, la princesa Azadeh ve la misma guerra desde el otro lado del libro mayor. Precisa, severa y pol\u00edticamente enjaulada, lee irregularidades en sellos, cadenas de relevo y clasificaciones de documentos antes de que nadie m\u00e1s entienda que la trampa ya ha sido construida. Ella sabe lo que su corte puede ofrecerle a Marya. Ella tambi\u00e9n sabe lo que hombres como Arvand tratar\u00e1n de ocultar dentro de la oferta.",
          "Arvand, suegro de Azadeh pero no leal, ha pasado a\u00f1os estudiando la maquinaria del poder desde habitaciones que nunca le pertenecieron del todo. Es paciente, resentido, elegante y despiadado. Con Babak, su operador de deudas, empleados, pasillos y recados sucios, convierte el procedimiento en un arma. No necesitan ej\u00e9rcitos. Tienen hojas de ruta, salas de sellos, testigos cansados, corredores pagados, acusaciones falsas y hombres dispuestos a matar antes de que se pueda pronunciar un nombre.",
          "Las negociaciones del tratado se convierten en una guerra de cl\u00e1usulas.",
          "Derechos de observador. Alcance del anexo. Duraci\u00f3n. Remedio. Traspaso de gesti\u00f3n. Cada frase tiene un borde oculto. Cada concesi\u00f3n puede convertirse en una cadena futura. Al otro lado de la mesa, Mai y Azadeh se convierten en aliadas involuntarias, luego en algo m\u00e1s agudo y valioso: dos mujeres que entienden que la soberan\u00eda se puede perder una oraci\u00f3n razonable a la vez.",
          "Mai gana el acuerdo, pero ganar el documento no es lo mismo que ganar su significado \u2014",
          "Antes de que ella abandone Mehrakan, el tratado extrae sangre. El humo rompe un patio de embarque. Los caballos entran en p\u00e1nico. La plata est\u00e1 plantada. Se escenifica una acusaci\u00f3n falsa. Un testigo comienza a hablar y una flecha corta la frase de su pecho. El acuerdo es lo suficientemente real ahora que los hombres est\u00e1n dispuestos a matar a su alrededor.",
          "Mai regresa a Kaish\u014d con fondos de Daryan, t\u00e9rminos limitados y evidencia escrita con sangre. Sin embargo, Kaito espera con el argumento m\u00e1s peligroso de todos: no es que ella fracas\u00f3, sino que lo que tuvo que luchar demuestra la intenci\u00f3n de Darya. En el consejo, Mai debe defender no solo lo que firm\u00f3, sino lo que significar\u00e1 la restauraci\u00f3n de la flota para las personas que la construyen.",
          "Los astilleros se mueven. Llega la madera. Flujos de cr\u00e9dito. El marco sur se despierta. El puerto comienza a responder al dolor con trabajo.",
          "Pero Arvand y Babak no se detienen. Akira no se detiene. La guerra pasa de la mesa de tratados a la implementaci\u00f3n: confirmaciones de granos, retrasos en el encordado, activadores de inspecciones, listas de tripulaciones, juntas de certificaci\u00f3n y el estrecho plazo en el que una flota se convierte en m\u00e1s que una promesa. Su objetivo ya no es solo prevenir la restauraci\u00f3n. Es debilitar la secuencia, adelgazar la columna vertebral del comando y hacer que cada \u00e9xito llegue con da\u00f1o.",
          "Mai fuerza la partida de todos modos.",
          "Su campa\u00f1a no es una invasi\u00f3n temeraria. Es presi\u00f3n. Ella debe controlar el momento de la traves\u00eda, proteger a la flota del sabotaje y prepararse para sofocar la isla antes de que comience la guerra abierta. Si Marya a\u00fan no puede atacar, Mai har\u00e1 que la isla sienta el regreso antes de que aterrice el primer soldado.",
          "Cuatro barcos de mando reales navegan con el cuerpo restaurado de la flota Maryan. Jian, el \u00fanico navegante sobreviviente de la cat\u00e1strofe treinta a\u00f1os antes, regresa a las aguas que lo convirtieron en el \u00faltimo testigo. Mai lleva adelante el cruce, sabiendo que el continente detr\u00e1s de ella todav\u00eda est\u00e1 siendo disputado por personas que entienden la ausencia como una oportunidad.",
          "Y mientras la flota se mueve m\u00e1s all\u00e1 del alcance de Messenger, el continente se dobla.",
          "En Mehrakan, Arvand construye una emergencia con la paciencia tranquila de un hombre que sabe que la ley, si se maneja correctamente, puede parecer orden incluso cuando reemplaza a un reino desde adentro. Bahram est\u00e1 constre\u00f1ido. Azadeh est\u00e1 confinado. Arash est\u00e1 incriminado. Giv escucha a trav\u00e9s de las paredes. La maquinaria contin\u00faa, pero bajo otra mano.",
          "En Kaish\u014d, Kaito expande su alcance mientras los barcos est\u00e1n en el mar.",
          "La flota finalmente ha cruzado la distancia que grief no pudo.",
          "La isla volc\u00e1nica aparece en el horizonte: oscura, activa, indiferente.",
          "El aterrizaje a\u00fan no ha sucedido.",
          "La isla no sabe que vienen."
        ],
        "wordCount": "Recuento de palabras: aproximadamente 112.000 palabras",
        "rights": "Derechos y consultas",
        "mapCaption": "Mapa de planificaci\u00f3n estrat\u00e9gica \u2014 Libro II",
        "coverAlt": "Portada de El Imperio de los Registros",
        "mapAlt": "Mapa de El Imperio de los Registros"
      },
      {
        "ordinal": "Libro tres de la serie El Trono de la Caldera",
        "title": "Lo que guard\u00f3 la monta\u00f1a",
        "paragraphs": [
          "El mar ya no separa lo que se ha retrasado.",
          "La flota Maryan llega al amanecer.",
          "Durante treinta a\u00f1os, la isla volc\u00e1nica crey\u00f3 que el continente era memoria: barcos ahogados, soldados muertos, nombres perdidos y un pasado enterrado a salvo bajo el lenguaje palaciego. Ahora el horizonte sur est\u00e1 lleno de velas. La vieja distancia ha fallado. La herida m\u00e1s all\u00e1 del agua ha regresado con cascos, comandantes, testigos y el peso de un reino que ha pasado una generaci\u00f3n prepar\u00e1ndose para cruzar de regreso.",
          "Marya ha vuelto.",
          "Pero Mai no aterriza.",
          "Ese es el primer shock. La flota se mantiene en alta mar, visible y retenida, convirtiendo su silencio en presi\u00f3n. Cada atalaya lo ve. Cada comandante de guarnici\u00f3n lo cuenta. Todas las facciones de la isla comienzan a moverse antes de que el primer soldado maryan toque tierra. El r\u00e9gimen de Marcus no puede luchar contra lo que a\u00fan no ha aterrizado, por lo que se aprieta en torno a lo que a\u00fan puede alcanzar: carreteras, comida, puestos de control, registros, prisioneros, rumores y miedo.",
          "La llegada de la flota no pone fin a la crisis de la isla.",
          "Lo expone.",
          "En Greyhook, Adrian tiene una fortaleza que se ha convertido en algo m\u00e1s que un refugio. Alguna vez fue un herrero de sangre real que solo quer\u00eda distanciarse del poder, ahora controla la primera estructura fr\u00e1gil de la isla capaz de actuar fuera de Mor Vallas. Con Rhia, Livia, Rorik y los contactos costeros a su alrededor, Greyhook se convierte en un puesto de escucha, una c\u00e9lula de resistencia y el comienzo de una orden que Marcus no puede clasificar. A partir de ah\u00ed, Adrian lee la isla como una vez ley\u00f3 el hierro: presi\u00f3n, fractura, carga, falla y el punto exacto donde el colapso puede convertirse en apalancamiento.",
          "\u00c9l no se sienta en un trono.",
          "Es por eso que la gente comienza a confiar en \u00e9l.",
          "Con \u00e9l est\u00e1n los documentos recuperados de las Celdas de Invierno, prueba de que Marcus fabric\u00f3 el relato oficial de la muerte del rey Aurelio. La evidencia existe. Pero la evidencia por s\u00ed sola no puede gobernar. Necesita testigos. Necesita protecci\u00f3n. Necesita una estructura pol\u00edtica lo suficientemente fuerte como para sobrevivir a la verdad que revela.",
          "Dentro de Mor Vallas, Helena conserva su propio archivo oculto: registros alterados, sellos falsos, sucesi\u00f3n controlada y la legitimidad fabricada de la que depende el gobierno de Marcus. Ella entiende lo que Marcus no entiende: un trono construido sobre la verdad editada no se derrumba solo cuando los enemigos lo atacan. Se derrumba cuando el registro ya no puede soportar la mentira.",
          "Marcus responde a cada amenaza con m\u00e1s control.",
          "Los puestos de control se multiplican. La comida se convierte en permiso. El movimiento se convierte en sospecha. Las cadenas de custodia se tragan a cualquiera que se mueva por el camino equivocado a la hora equivocada. El palacio se convierte en una c\u00e1mara de miedo, rivalidad y autoconservaci\u00f3n, donde cada facci\u00f3n calcula qui\u00e9n sobrevivir\u00e1 a la ca\u00edda y qui\u00e9n puede beneficiarse de ella antes de que llegue. Marcus cree que est\u00e1 defendiendo el trono. En verdad, \u00e9l est\u00e1 demostrando que el trono se ha vuelto demasiado d\u00e9bil para mantener el reino que reclama.",
          "Entonces se lleva a Elyanna.",
          "Durante treinta a\u00f1os, ella ha vivido en la isla como la \u00fanica vida de Mar\u00eda que el viejo desastre no devolvi\u00f3. La hermana perdida de Shen. T\u00eda de Mai. Una mujer que ha sobrevivido al cautiverio, el silencio, el peligro palaciego y el largo exilio de estar viva dentro de una historia que la escribi\u00f3 desaparecida. Cuando la maquinaria de Marcus la arrastra a su cadena de custodia, la isla a\u00fan no comprende lo que se ha llevado. Adrian s\u00ed. Tambi\u00e9n Ashbourne. Y una vez que un sistema se da cuenta del valor de la persona que se ha tragado, el rescate se vuelve m\u00e1s que personal. Se convierte en guerra pol\u00edtica.",
          "La guerra se extiende en capas.",
          "Fuerte contra palacio. Flota contra el silencio. Hambre contra obediencia. Evidencia contra la historia oficial. Reclamo continental contra el aislamiento de la isla. Profec\u00eda contra las personas que intentaron poseerla.",
          "Para algunos, la flota Maryan trae rescate. Para otros, invasi\u00f3n. Para otros a\u00fan, prueba de que la vieja profec\u00eda ha comenzado a moverse m\u00e1s all\u00e1 del control humano. Mai trae barcos, pero no barcos solos. Ella trae el reclamo de Marya, el recuerdo de Jian de la flota ahogada, la historia sin resolver de Elyanna y la dura disciplina de un comandante que sabe que desembarcar demasiado pronto puede unir a la isla en su contra. Su primera campa\u00f1a es la moderaci\u00f3n. Su arma es la presi\u00f3n. Su campo de batalla es el propio miedo de la isla.",
          "Mientras la flota espera, la isla gira sobre s\u00ed misma.",
          "Varric avanza hacia la c\u00e1mara sellada dentro de la monta\u00f1a, el lugar vinculado a la cl\u00e1usula de costo eliminada de la profec\u00eda p\u00fablica. El viejo vers\u00edculo nunca fue solo una promesa. Era una contabilidad. Lo que guardaba la monta\u00f1a no se olvid\u00f3. Se llev\u00f3 a cabo. Y ahora las condiciones que lo mantuvieron enterrado est\u00e1n empezando a fallar.",
          "El mar yace quieto.",
          "La luna sangra plata.",
          "La monta\u00f1a bebe tinto.",
          "El Coraz\u00f3n comienza a elevarse.",
          "Adrian se vuelve m\u00e1s peligroso porque se vuelve m\u00e1s necesario. \u00c9l no reclama el gobierno, pero cada crisis se inclina hacia \u00e9l: suministro, moral, geograf\u00eda, evidencia, lealtad, oportunidad y consecuencia. Marcus tiene mando, pero Adrian tiene estructura. Marcus tiene miedo, pero Adrian tiene gente que todav\u00eda elige. Marcus tiene la ciudad, pero no la confianza de la isla.",
          "Cuando la flota finalmente aterriza, cada alianza se vuelve provisional.",
          "La autoridad ya no se hereda limpiamente, se registra de manera segura o se hace cumplir solo con muros. Marya quiere reconocimiento. Greyhook quiere pruebas lo suficientemente fuertes como para romper la mentira. Helena quiere que la verdad est\u00e9 protegida de los hombres que la enterrar\u00edan de nuevo. Varric quiere la respuesta de la monta\u00f1a. Marcus quiere obediencia de un reino que ya se le escapa de las manos.",
          "La guerra ya no es solo por territorio.",
          "Corresponde a la derecha definir qu\u00e9 sucedi\u00f3, qui\u00e9n puede gobernar despu\u00e9s de Marcus y si la isla puede sobrevivir a la verdad que fue construida para evitar.",
          "El r\u00e9gimen de Marcus no cae porque un ej\u00e9rcito lo rompa desde afuera. Cae porque los sistemas que lo mantienen unido comienzan a traicionarlo desde adentro. La multitud fuera de Mor Vallas ya no se comporta como una multitud esperando una orden. Se ha convertido en una direcci\u00f3n.",
          "Entonces la monta\u00f1a se mueve.",
          "Lo que se gestion\u00f3 en lugar de resolverse devuelve como consecuencia. La historia enterrada no llega como misericordia. Llega como deuda presentada para su pago. La profec\u00eda ya no es un verso controlado por el lenguaje palaciego, la memoria Varkan o la interpretaci\u00f3n continental. Se ha convertido en una fuerza que act\u00faa sobre todos los que intentaron usarla, suprimirla o sobrevivir a ella.",
          "Al final, el gobierno de Marcus colapsa. El aislamiento de la isla termina permanentemente. La posici\u00f3n de Adrian se vuelve imposible de negar. La llegada de Mai ha cambiado la isla para siempre. La supervivencia de Elyanna ya no es una herida privada, sino un hecho pol\u00edtico que conecta la flota ahogada, el continente y la historia rota del trono.",
          "Pero el colapso no es asentamiento.",
          "La isla a\u00fan no est\u00e1 gobernada. La verdad ha salido a la superficie, pero la autoridad no ha encontrado su forma definitiva. El viejo mundo se ha roto. El nuevo a\u00fan no ha aprendido a pararse.",
          "El ajuste de cuentas ha comenzado.",
          "A\u00fan no est\u00e1 completo."
        ],
        "wordCount": "Recuento de palabras: 120.000 palabras",
        "rights": "Derechos y consultas",
        "mapCaption": "Mapa de campa\u00f1a activa \u2014 Libro III",
        "coverAlt": "Portada de Lo que guard\u00f3 la monta\u00f1a",
        "mapAlt": "Mapa de Lo que guard\u00f3 la monta\u00f1a"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "La Quietud y el Ardor",
      "The Empire of Ledgers": "El Imperio de los Registros",
      "What the Mountain Kept": "Lo que guard\u00f3 la monta\u00f1a",
      "The Imperial Capital": "La capital imperial"
    }
  },
  "de": {
    "meta": {
      "title": "Die Romane von Der Caldera-Thron | Politische Kriegsfantasy",
      "description": "Entdecken Sie die Romane von Der Caldera-Thron von Mustafa EL Ahwal, eine Manuskriptserie politischer Kriegsfantasy, die mit Die Stille und das Brennen beginnt."
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "Die Romane"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "Drei B\u00fccher \u00fcber Druck, Erbe und institutionellen Zusammenbruch: gehobene politische Kriegsfantasy, in der Macht durch R\u00e4te, Register und begrabene Legitimit\u00e4t wandert, lange bevor Armeen marschieren."
      }
    ],
    "books": [
      {
        "ordinal": "Buch eins der Reihe Der Caldera-Thron",
        "title": "Die Stille und das Brennen",
        "paragraphs": [
          "Die Insel hat \u00fcberlebt, indem sie kontrolliert hat, woran sich ihre Bewohner erinnern d\u00fcrfen.",
          "Seit drei\u00dfig Jahren lebt das Vulkank\u00f6nigreich Aurelia zwischen zwei Gefahren: dem Berg dar\u00fcber und dem Meer, das es vom Festland abschneidet. Seine Hauptstadt, Mor Vallas, regiert durch Gesetze, Aufzeichnungen, Rituale und sorgf\u00e4ltig erhaltene Versionen der Vergangenheit. Die offizielle Prophezeiung wurde gek\u00fcrzt. Die \u00e4lteren Verse wurden begraben. Die Toten werden nur benannt, wenn die Macht es zul\u00e4sst, dass sie benannt werden. Eine k\u00f6nigliche Geschichte wurde zu einem Gesetz geformt, und ein Thron wurde durch Schweigen gesch\u00fctzt.",
          "Aber das Meer ist still geworden.",
          "Keine Flut. Kein Strom. Kein Wind. Tote Fische werden an Land gesp\u00fclt. Der Berg beginnt anders zu atmen. Auf den M\u00e4rkten erinnern sich alte Frauen an Zeilen, in denen die Priester aufgeh\u00f6rt haben zu sprechen. In den Felsen lesen die Varkaner die gleichen Zeichen wie eine f\u00e4llige Schuld.",
          "Adrian, ein k\u00f6niglichbl\u00fctiger Schmied in der K\u00fcstenstadt Tyrellos, hat jahrelang versucht, au\u00dferhalb der Palastgeschichte zu leben. Er w\u00e4hlte die Schmiede \u00fcber den Hof, die Arbeit \u00fcber das Erbe, das Eisen \u00fcber das vergiftete Hoftheater. Er will keinen Thron, kein Banner, keine Anh\u00e4nger. Nur ehrliche Arbeit und das Recht, n\u00fctzlich zu bleiben, ohne Eigentum zu werden.",
          "Dann \u00e4ndert ein Marktkampf alles.",
          "Als Adrian, der B\u00e4cker Greger und der Metzger Tomas eine junge Frau vor Gewalt verteidigen, belohnt das Gesetz sie nicht. Es kettet sie an. Die Menge sieht Mut; Die Krone sieht Unordnung. Adrian wird wegen seines Blutes die Freiheit angeboten und weigert sich, seine Freunde zur\u00fcckzulassen. Diese Entscheidung geht schneller als jede offizielle Anordnung. Als der Palast davon erf\u00e4hrt, ist Adrian nicht mehr nur ein Schmied. Er ist zu einer Geschichte geworden, die das Gericht nicht kontrollieren kann.",
          "K\u00f6nig Aurelius versteht die Gefahr von Geschichten. Alt, m\u00fcde und umgeben von Beratern, die das \u00dcberleben anders messen, wei\u00df er, dass Aurelia auf Fundamenten ruht, die bereits brechen: ver\u00e4nderte Prophezeiungen, Varkan-\u00dcberf\u00e4lle, mangelhafte Vorr\u00e4te, eine angespannte Schatzkammer und ein Prinz, der glaubt, Gehorsam sei dasselbe wie Legitimit\u00e4t. Marcus ist klug, verwundet, hungrig darauf, gesehen zu werden, und zunehmend bereit, Leistung mit Herrschaft zu verwechseln. Unter der sorgf\u00e4ltigen Hand von Ashbourne lernt er, dass Macht inszeniert, aufgezeichnet, wiederholt und unvermeidlich erscheinen kann.",
          "Am Windhaken, der s\u00fcdlichen Festung \u00fcber einem toten Meer, soll Adrian eine Strafe absitzen. Stattdessen findet er eine Mauer voller Schw\u00e4chen, Soldaten, die aus Gewohnheit \u00fcberleben, und einen Krieg, der sich bereits durch Scharniere, Schl\u00f6sser, Patrouillenl\u00fccken, Hauptb\u00fccher, Lebensmittelgesch\u00e4fte und die unsichtbaren Wege bewegt, die M\u00e4nner benutzen, wenn sie beabsichtigen, ein K\u00f6nigreich leise zu brechen. Als die Varkaner zuschlagen, h\u00e4lt Adrian die Mauer nicht als Prinz, sondern als Mann, der Druck versteht: wo er sich sammelt, wo er bricht und was verst\u00e4rkt werden muss, bevor der Zusammenbruch beginnt.",
          "Die Varkaner sind kein entfernter Aberglaube. Sie sind organisiert, geduldig und brutal, wenn es n\u00f6tig ist. In den Vulkanfelsen w\u00e4gen alte K\u00f6nige und ehrgeizige Br\u00fcder Prophezeiung gegen Hunger, Rache gegen Strategie ab. Sie \u00fcberfallen nicht nur D\u00f6rfer. Sie greifen die Gewissheit an. Getreide, Boote, Schallplatten, Patrouillenmuster und Angst werden zu Waffen. Ihre Kontrolle \u00fcber den Korridor \u2014 die enge Kehle zwischen Tiefland und Berg \u2014 macht Geografie zu Macht, und jede Bewegung durch sie ist mit Kosten verbunden.",
          "Als sich die \u00dcberf\u00e4lle ausbreiten und sich die Knappheit der Insel vertieft, wird Adrian aus dem Exil ins Kommando gezogen. Er beansprucht keine Autorit\u00e4t; andere beginnen sich auf ihn zu verlassen, weil er die Struktur der Gefahr sieht, bevor sie jemand anderes nennt. Greger verwandelt Witze in Bewegung, Ablenkung und \u00dcberleben. Tomas bringt die harte Disziplin eines Mannes mit, der genau wei\u00df, was Schutz kostet. Zusammen werden sie zu etwas, das der Palast nicht leicht definieren kann: keine Rebellen, keine Loyalisten, keine Soldaten einer Krone \u2014 sondern M\u00e4nner, die dort handeln, wo das offizielle System versagt hat.",
          "K\u00f6nig Aurelius wird ermordet.",
          "Bevor Trauer zur Wahrheit werden kann, verwandelt Marcus die Nacht in einen offiziellen Bericht. Leichen werden nur dann zu Beweismitteln, wenn sie dem neuen K\u00f6nig dienen. Zeugen verschwinden in der Stille. Datens\u00e4tze werden versiegelt, ge\u00e4ndert oder umgeleitet. Helena, k\u00e4lter und sch\u00e4rfer als das Gericht versteht, beginnt zu trennen, was real ist und was bewiesen werden kann. Livia riskiert alles, um den richtigen Schl\u00fcssel in die rechte Hand zu geben. Varyn misst Loyalit\u00e4t gegen das Gesetz, dem es einst diente. Und Marcus, gekr\u00f6nt, bevor das K\u00f6nigreich atmen kann, lernt, wie schnell Angst administrativ gemacht werden kann.",
          "Essen wird zum Hebel. Bewegung wird zur Erlaubnis. Verfahren wird zu einer Klinge.",
          "Zu der Zeit, als sich die unterdr\u00fcckte Prophezeiung \u00fcber die Kontrolle des Palastes hinaus verbreitet, streitet Aurelia nicht mehr \u00fcber Aberglauben. Es wird \u00fcber Legitimit\u00e4t gestritten. Der Berg versprach keine Rettung. Die alten Worte waren nie sicher. Was der Palast aus der Prophezeiung entfernt hat, k\u00f6nnte genau das sein, woran sich die Insel am dringendsten erinnern musste.",
          "Der Krieg versammelt sich, ohne auf eine Erkl\u00e4rung zu warten: Palast gegen Felsen, Krone gegen Rekord, Hunger gegen Gehorsam, Erinnerung gegen die ins Gesetz gestempelte Version. Marcus h\u00e4lt immer noch Mor Vallas, aber das K\u00f6nigreich hinter seinen Toren ist nicht mehr sicher, ob er sie h\u00e4lt. Adrian ist zu einem Problem geworden, das kein Gef\u00e4ngnis vollst\u00e4ndig eind\u00e4mmen kann. Der Korridor ist zur Kehle des kommenden Krieges geworden.",
          "Und weit \u00fcber dem Meer ist die Wunde, die Aurelia in ihren Aufzeichnungen vergraben hat, nicht verheilt. Drei\u00dfig Jahre nachdem die Flotte, die die vulkanische K\u00fcste der Insel traf, in einer Katastrophe verschwand, beginnt die Stille jenseits des Wassers zu antworten.",
          "Eine Flotte erscheint am Horizont.",
          "Die Insel versteht noch nicht, was kommt."
        ],
        "wordCount": "Umfang: 115.000 W\u00f6rter",
        "rights": "Rechte & Anfragen",
        "mapCaption": "Operationskarte \u2014 Buch I",
        "coverAlt": "Cover von Die Stille und das Brennen",
        "mapAlt": "Karte zu Die Stille und das Brennen"
      },
      {
        "ordinal": "Buch zwei der Reihe Der Caldera-Thron",
        "title": "Das Reich der Register",
        "paragraphs": [
          "Auf der anderen Seite des Meeres beginnt der Krieg, bevor sich Schiffe bewegen.",
          "Vor drei\u00dfig Jahren verschlang das Meer zweihundert Maryan-Schiffe.",
          "Es hat die Schulden nicht geschluckt.",
          "In Kaish\u014d, der Hafenhauptstadt von Marya, sind leere Liegepl\u00e4tze Teil der Architektur der Stadt geworden. Werften erheben sich dort, wo einst die Trauer stillstand. Neue R\u00fcmpfe nehmen unter Hammer, Seil und ritueller Disziplin Gestalt an. K\u00f6nig Shen hat drei Jahrzehnte damit verbracht, nicht nur eine Flotte wieder aufzubauen, sondern auch das Recht, auf die Vulkaninsel zur\u00fcckzukehren, die Maryas Befehl \u00fcber das Meer gebrochen hat \u2014 und ihm vielleicht den einen Namen genommen hat, den er nie begraben konnte: Elyanna, seine Schwester, verloren jenseits des Wassers und gefangen in der Stille, die Marya nicht \u00fcberqueren konnte.",
          "Jetzt ist die Flotte fast fertig.",
          "Aber Schiffe erheben sich nicht allein aus Trauer. Krieg braucht Holz, Eisen, Tauwerk, konservierte Lebensmittel, qualifizierte Arbeitskr\u00e4fte, Unterschriften, Erlaubnis und Gold, das sich ohne Entschuldigung durch das Festland bewegt. Daf\u00fcr braucht Marya Darya.",
          "Prinzessin Mai reitet nach S\u00fcden nach Mehrakan, der Hauptstadt von Darya im Landesinneren, wo die Macht nicht von Balkonen schreit oder unter Fahnen marschiert. Es wird abgestempelt, abgelegt, bezeugt, weitergeleitet, verz\u00f6gert, autorisiert und vollstreckbar gemacht. In Darya wird das Aufgezeichnete zur Wahrheit.",
          "Was sich verz\u00f6gert, beginnt zu verschwinden.",
          "Mais Mission ist nur scheinbar einfach: Sichern Sie die Finanzierung, die Maryas R\u00fcckkehr zum Meer beschleunigt, ohne dass Darya die Hilfe in Eigentum umwandeln kann. Sie muss fragen, ohne schwach zu wirken, verhandeln, ohne das Kommando aufzugeben, und mit Bedingungen zur\u00fcckkehren, die stark genug sind, um die M\u00e4nner zu \u00fcberleben, die zu Hause darauf warten, den Sieg zu dem\u00fctigen.",
          "General Kaito ist einer dieser M\u00e4nner. Kalt, diszipliniert und gef\u00e4hrlich im Sinne von M\u00e4nnern, die die Lehre der Genesung vorziehen, glaubt er, dass die Flotte durch St\u00e4rke und nicht durch Abh\u00e4ngigkeit zur\u00fcckkehren sollte. Wenn Mai erfolgreich ist, wird er die Erfolgseinreichung benennen. Wenn sie versagt, wird er das Scheitern als unvermeidlich bezeichnen. Neben ihm bewegt sich Akira, anmutig, aufmerksam und leise giftig \u2014 eine Frau, die versteht, dass Reputationen verletzt werden k\u00f6nnen, lange bevor Fakten eintreffen, um sie zu verteidigen.",
          "Die Stra\u00dfe nach Mehrakan wird zum ersten Schlachtfeld.",
          "Eine tote Wache. Ein verlegtes Folio. Ein Steinschlag in einer Schlucht. Ver\u00e4nderte Aufzeichnungen. Gefl\u00fcsterte Besorgnis, die von Fahrern vorangetrieben wird, die glauben, nur das zu wiederholen, was sie geh\u00f6rt haben. Mai lernt schnell, dass der Angriff auf sie nicht dazu gedacht ist, ihren K\u00f6rper aufzuhalten. Es ist so konzipiert, dass sie bereits interpretiert ankommt.",
          "In Mehrakan sieht Prinzessin Azadeh denselben Krieg von der anderen Seite des Hauptbuchs. Pr\u00e4zise, streng und politisch eingesperrt liest sie Unregelm\u00e4\u00dfigkeiten in Siegeln, Relaisketten und Dokumentenklassifizierungen, bevor jemand anderes versteht, dass die Falle bereits gebaut wurde. Sie wei\u00df, was ihr Hof Marya bieten kann. Sie wei\u00df auch, was M\u00e4nner wie Arvand versuchen werden, sich in dem Angebot zu verstecken.",
          "Arvand, Azadehs Schwiegervater, aber nicht loyal, hat jahrelang die Maschinerie der Macht aus R\u00e4umen studiert, die ihm nie ganz geh\u00f6rten. Er ist geduldig, nachtragend, elegant und gnadenlos. Mit Babak \u2014 seinem sanften Betreiber von Schulden, Angestellten, Korridoren und schmutzigen Besorgungen - macht er Verfahren zu einer Waffe. Sie brauchen keine Armeen. Sie haben Routing-Zettel, Siegelr\u00e4ume, m\u00fcde Zeugen, bezahlte L\u00e4ufer, falsche Anschuldigungen und M\u00e4nner, die bereit sind zu t\u00f6ten, bevor ein Name ausgesprochen werden kann.",
          "Die Vertragsverhandlungen werden zu einem Klauselkrieg.",
          "Beobachterrechte. Geltungsbereich des Anhangs. Dauer. Heilmittel. \u00dcbertragung der Gesch\u00e4ftsf\u00fchrung. Jede Phrase hat eine versteckte Kante. Jede Konzession kann zu einer zuk\u00fcnftigen Kette werden. Auf der anderen Seite des Tisches werden Mai und Azadeh zu unwilligen Verb\u00fcndeten, dann zu etwas Sch\u00e4rferem und Wertvollerem: zwei Frauen, die verstehen, dass Souver\u00e4nit\u00e4t mit einem vern\u00fcnftigen Satz nach dem anderen verloren gehen kann.",
          "Mai gewinnt die Vereinbarung - aber das Dokument zu gewinnen ist nicht dasselbe wie seine Bedeutung zu gewinnen.",
          "Bevor sie Mehrakan verl\u00e4sst, zieht der Vertrag Blut. Rauch bricht einen Abflughafen. Pferde geraten in Panik. Silber ist gepflanzt. Eine falsche Anschuldigung wird inszeniert. Ein Zeuge beginnt zu sprechen und ein Pfeil schneidet den Satz aus seiner Brust. Die Vereinbarung ist jetzt real genug, dass M\u00e4nner bereit sind, um sie herum zu t\u00f6ten.",
          "Mai kehrt mit Daryan-Mitteln, begrenzten Bedingungen und mit Blut geschriebenen Beweisen nach Kaish\u014d zur\u00fcck. Doch Kaito wartet mit dem gef\u00e4hrlichsten Argument von allen auf: Nicht dass sie versagt hat, sondern dass das, was sie zu bek\u00e4mpfen hatte, Daryas Absicht beweist. Im Rat muss Mai nicht nur verteidigen, was sie unterschrieben hat, sondern auch, was die Wiederherstellung der Flotte f\u00fcr die Menschen bedeutet, die sie bauen.",
          "Die Werften ziehen um. Holz kommt an. Kreditfl\u00fcsse. Der s\u00fcdliche Rahmen erwacht. Der Hafen beginnt, Trauer mit Arbeit zu beantworten.",
          "Aber Arvand und Babak h\u00f6ren nicht auf. Akira h\u00f6rt nicht auf. Der Krieg verlagert sich vom Vertragstisch zur Umsetzung: Getreidebest\u00e4tigungen, Tauwerksverz\u00f6gerungen, Inspektionsausl\u00f6ser, Besatzungslisten, Zertifizierungsaussch\u00fcsse und der enge Zeitplan, zu dem eine Flotte mehr als ein Versprechen wird. Ihr Ziel ist nicht mehr nur die Verhinderung der Restaurierung. Es geht darum, die Sequenz zu schw\u00e4chen, den Befehlsr\u00fccken zu verd\u00fcnnen und jeden Erfolg mit Schaden ankommen zu lassen.",
          "Mai erzwingt die Abreise trotzdem.",
          "Ihre Kampagne ist keine r\u00fccksichtslose Invasion. Es ist Druck. Sie muss den Zeitpunkt der \u00dcberfahrt kontrollieren, die Flotte vor Sabotage sch\u00fctzen und sich darauf vorbereiten, die Insel zu ersticken, bevor der offene Krieg beginnt. Wenn Marya noch nicht zuschlagen kann, wird Mai die Insel die R\u00fcckkehr sp\u00fcren lassen, bevor der erste Soldat landet.",
          "Vier k\u00f6nigliche Kommandoschiffe segeln mit dem restaurierten K\u00f6rper der Maryan-Flotte. Jian, der einzige \u00fcberlebende Navigator der Katastrophe vor drei\u00dfig Jahren, kehrt in die Gew\u00e4sser zur\u00fcck, die ihn zum letzten Zeugen gemacht haben. Mai tr\u00e4gt die \u00dcberfahrt voran, wissend, dass das Festland hinter ihr immer noch von Menschen bestritten wird, die Abwesenheit als Chance verstehen.",
          "Und w\u00e4hrend sich die Flotte jenseits der Reichweite von Boten bewegt, biegt sich das Festland.",
          "In Mehrakan konstruiert Arvand einen Notfall mit der ruhigen Geduld eines Mannes, der wei\u00df, dass Gesetz, wenn es richtig gehandhabt wird, wie Ordnung aussehen kann, selbst wenn es ein K\u00f6nigreich von innen ersetzt. Bahram ist eingeschr\u00e4nkt. Azade ist eingesperrt. Arash ist eingerahmt. Giv h\u00f6rt durch W\u00e4nde. Die Maschinerie l\u00e4uft weiter - aber unter einer anderen Hand.",
          "In Kaish\u014d erweitert Kaito seine Reichweite, w\u00e4hrend die Schiffe auf See sind.",
          "Die Flotte hat endlich die Distanz \u00fcberschritten, die Trauer nicht \u00fcberwinden konnte.",
          "Die Vulkaninsel erscheint am Horizont: dunkel, aktiv, gleichg\u00fcltig.",
          "Die Landung hat noch nicht stattgefunden.",
          "Die Insel wei\u00df nicht, dass sie kommen."
        ],
        "wordCount": "Umfang: etwa 112.000 W\u00f6rter",
        "rights": "Rechte & Anfragen",
        "mapCaption": "Karte der strategischen Planung \u2014 Buch II",
        "coverAlt": "Cover von Das Reich der Register",
        "mapAlt": "Karte zu Das Reich der Register"
      },
      {
        "ordinal": "Buch drei der Reihe Der Caldera-Thron",
        "title": "Was der Berg bewahrte",
        "paragraphs": [
          "Das Meer trennt nicht mehr, was verz\u00f6gert wurde.",
          "Die Maryan-Flotte kommt im Morgengrauen an.",
          "Drei\u00dfig Jahre lang glaubte die Vulkaninsel, das Festland sei Erinnerung: ertrunkene Schiffe, tote Soldaten, verlorene Namen und eine Vergangenheit, die sicher unter der Palastsprache begraben liegt. Jetzt ist der s\u00fcdliche Horizont voller Segel. Die alte Distanz ist gescheitert. Die Wunde jenseits des Wassers ist mit R\u00fcmpfen, Kommandanten, Zeugen und dem Gewicht eines K\u00f6nigreichs zur\u00fcckgekehrt, das eine Generation damit verbracht hat, sich auf die R\u00fcckkehr vorzubereiten.",
          "Marya ist zur\u00fcckgekehrt.",
          "Aber Mai landet nicht.",
          "Das ist der erste Schock. Die Flotte h\u00e4lt vor der K\u00fcste, sichtbar und zur\u00fcckgehalten, und verwandelt ihr Schweigen in Druck. Jeder Wachturm sieht es. Jeder Garnisonskommandant z\u00e4hlt es. Jede Fraktion auf der Insel beginnt sich zu bewegen, bevor der erste Maryan-Soldat die K\u00fcste ber\u00fchrt. Marcus 'Regime kann nicht bek\u00e4mpfen, was noch nicht gelandet ist, also strafft es sich um das, was es noch erreichen kann: Stra\u00dfen, Essen, Kontrollpunkte, Aufzeichnungen, Gefangene, Ger\u00fcchte und Angst.",
          "Die Ankunft der Flotte beendet die Krise der Insel nicht.",
          "Es entlarvt es.",
          "In Greyhook h\u00e4lt Adrian eine Festung, die mehr als nur ein Zufluchtsort geworden ist. Einst ein k\u00f6niglichbl\u00fctiger Schmied, der nur Abstand von der Macht wollte, kontrolliert er jetzt die erste fragile Struktur der Insel, die au\u00dferhalb von Mor Vallas agieren kann. Mit Rhia, Livia, Rorik und den K\u00fcstenkontakten um ihn herum wird Greyhook zu einem Horchposten, einer Widerstandszelle und dem Beginn eines Ordens, den Marcus nicht klassifizieren kann. Von dort aus liest Adrian die Insel, wie er einst Eisen gelesen hat: Druck, Bruch, Belastung, Versagen und der genaue Punkt, an dem der Zusammenbruch in Hebelwirkung umgewandelt werden kann.",
          "Er sitzt nicht auf einem Thron.",
          "Deshalb beginnen die Leute ihm zu vertrauen.",
          "Bei ihm sind die Dokumente, die aus den Winterzellen geborgen wurden - ein Beweis daf\u00fcr, dass Marcus den offiziellen Bericht \u00fcber den Tod von K\u00f6nig Aurelius erfunden hat. Die Beweise existieren. Aber Beweise allein k\u00f6nnen nicht entscheiden. Es braucht Zeugen. Es braucht Schutz. Es braucht eine politische Struktur, die stark genug ist, um die Wahrheit zu \u00fcberleben, die es offenbart.",
          "In Mor Vallas bewahrt Helena ihr eigenes verstecktes Archiv auf: ver\u00e4nderte Aufzeichnungen, falsche Siegel, kontrollierte Nachfolge und die hergestellte Legitimit\u00e4t, von der Marcus Herrschaft abh\u00e4ngt. Sie versteht, was Marcus nicht versteht: Ein Thron, der auf bearbeiteter Wahrheit aufgebaut ist, bricht nicht nur zusammen, wenn Feinde ihn angreifen. Es bricht zusammen, wenn die Aufzeichnung die L\u00fcge nicht mehr tragen kann.",
          "Marcus antwortet auf jede Bedrohung mit mehr Kontrolle.",
          "Kontrollpunkte multiplizieren sich. Essen wird zur Erlaubnis. Bewegung wird verd\u00e4chtig. Sorgerechtsketten schlucken jeden, der zur falschen Zeit die falsche Stra\u00dfe passiert. Der Palast wird zu einer Kammer der Angst, Rivalit\u00e4t und Selbsterhaltung, in der jede Fraktion berechnet, wer den Fall \u00fcberleben wird und wer davon profitieren kann, bevor er kommt. Marcus glaubt, dass er den Thron verteidigt. In Wahrheit beweist er, dass der Thron zu schwach geworden ist, um das K\u00f6nigreich zu halten, das er beansprucht.",
          "Dann wird Elyanna genommen.",
          "Seit drei\u00dfig Jahren lebt sie auf der Insel als die einzige Maryan Life, von der die alte Katastrophe nicht zur\u00fcckgekehrt ist. Shens verlorene Schwester. Tante von Mai. Eine Frau, die Gefangenschaft, Stille, Palastgefahr und das lange Exil \u00fcberlebt hat, in einer Geschichte zu leben, die sie als verschwunden schrieb. Als Marcus 'Maschinerie sie in ihre Verwahrungskette zieht, versteht die Insel noch nicht, was sie genommen hat. Adrian tut es. Ashbourne auch. Und sobald ein System den Wert der Person erkennt, die es verschluckt hat, wird die Rettung mehr als pers\u00f6nlich. Es wird politischer Krieg.",
          "Krieg breitet sich in Schichten aus.",
          "Festung gegen Palast. Flotte gegen Stille. Hunger gegen Gehorsam. Beweise gegen die offizielle Geschichte. Anspruch auf Festland gegen Inselisolation. Prophezeiung gegen die Leute, die versuchten, es zu besitzen.",
          "F\u00fcr einige bringt die Maryan-Flotte Rettung. F\u00fcr andere eine Invasion. F\u00fcr andere noch ein Beweis daf\u00fcr, dass die alte Prophezeiung begonnen hat, sich der menschlichen Kontrolle zu entziehen. Mai bringt Schiffe, aber nicht nur Schiffe. Sie bringt Maryas Anspruch, Jians Erinnerung an die ertrunkene Flotte, Elyannas ungel\u00f6ste Geschichte und die harte Disziplin eines Kommandanten mit, der wei\u00df, dass eine zu fr\u00fche Landung die Insel gegen sie vereinen k\u00f6nnte. Ihre erste Kampagne ist Zur\u00fcckhaltung. Ihre Waffe ist Druck. Ihr Schlachtfeld ist die Angst der Insel.",
          "W\u00e4hrend die Flotte wartet, dreht sich die Insel gegen sich selbst.",
          "Varric n\u00e4hert sich der versiegelten Kammer im Inneren des Berges \u2014 dem Ort, der an die Kostenklausel gebunden ist, die aus der \u00f6ffentlichen Prophezeiung entfernt wurde. Der alte Vers war nie nur ein Versprechen. Es war eine Buchhaltung. Was der Berg aufbewahrte, wurde nicht vergessen. Es wurde gehalten. Und jetzt beginnen die Bedingungen, die es begraben lie\u00dfen, zu versagen.",
          "Das Meer liegt still.",
          "Der Mond blutet Silber.",
          "Der Berg trinkt rot.",
          "Das Herz beginnt sich zu erheben.",
          "Adrian wird gef\u00e4hrlicher, weil er notwendiger wird. Er beansprucht keine Herrschaft, aber jede Krise beugt sich ihm zu: Versorgung, Moral, Geografie, Beweise, Loyalit\u00e4t, Timing und Konsequenz. Marcus hat das Kommando, aber Adrian hat Struktur. Marcus hat Angst, aber Adrian hat Leute, die immer noch w\u00e4hlen. Marcus hat die Stadt, aber nicht das Vertrauen der Insel.",
          "Wenn die Flotte endlich landet, wird jede Allianz provisorisch.",
          "Autorit\u00e4t wird nicht mehr sauber vererbt, sicher aufgezeichnet oder allein durch Mauern erzwungen. Maria will Anerkennung. Greyhook will Beweise, die stark genug sind, um die L\u00fcge zu brechen. Helena will, dass die Wahrheit vor den M\u00e4nnern gesch\u00fctzt wird, die sie wieder begraben w\u00fcrden. Varric will die Antwort des Berges. Marcus will Gehorsam von einem K\u00f6nigreich, das ihm bereits aus den H\u00e4nden gerutscht ist.",
          "Der Krieg ist nicht mehr nur f\u00fcr Territorium.",
          "Es ist f\u00fcr das Recht zu definieren, was passiert ist, wer nach Marcus regieren darf und ob die Insel die Wahrheit \u00fcberleben kann, f\u00fcr die sie gebaut wurde.",
          "Marcus Regime f\u00e4llt nicht, weil eine Armee es von au\u00dfen bricht. Es f\u00e4llt, weil die Systeme, die es zusammenhalten, beginnen, ihn von innen heraus zu verraten. Die Menge vor Mor Vallas verh\u00e4lt sich nicht mehr wie eine Menge, die auf Befehl wartet. Es ist eine Richtung geworden.",
          "Dann bewegt sich der Berg.",
          "Was verwaltet wurde, anstatt gel\u00f6st zu werden, kehrt als Konsequenz zur\u00fcck. Die begrabene Geschichte kommt nicht als Gnade an. Es kommt als Schuld zur Zahlung vorgelegt. Die Prophezeiung ist kein Vers mehr, der von der Palastsprache, dem Varkan-Ged\u00e4chtnis oder der Interpretation des Festlandes kontrolliert wird. Es ist zu einer Kraft geworden, die auf jeden einwirkt, der versucht hat, es zu benutzen, es zu unterdr\u00fccken oder es zu \u00fcberleben.",
          "Am Ende bricht Marcus Herrschaft zusammen. Die Isolation der Insel endet dauerhaft. Adrians Position wird unm\u00f6glich zu leugnen. Die Ankunft von Mai hat die Insel f\u00fcr immer ver\u00e4ndert. Elyannas \u00dcberleben ist keine private Wunde mehr, sondern eine politische Tatsache, die die ertrunkene Flotte, das Festland und die zerbrochene Geschichte des Throns verbindet.",
          "Aber Zusammenbruch ist keine Siedlung.",
          "Die Insel ist noch nicht regiert. Die Wahrheit ist aufgetaucht, aber die Autorit\u00e4t hat ihre endg\u00fcltige Form nicht gefunden. Die alte Welt ist zerbrochen. Der Neue hat noch nicht gelernt zu stehen.",
          "Die Abrechnung hat begonnen.",
          "Es ist noch nicht vollst\u00e4ndig."
        ],
        "wordCount": "Umfang: 120.000 W\u00f6rter",
        "rights": "Rechte & Anfragen",
        "mapCaption": "Aktive Feldzugskarte \u2014 Buch III",
        "coverAlt": "Cover von Was der Berg bewahrte",
        "mapAlt": "Karte zu Was der Berg bewahrte"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "Die Stille und das Brennen",
      "The Empire of Ledgers": "Das Reich der Register",
      "What the Mountain Kept": "Was der Berg bewahrte",
      "The Imperial Capital": "Die imperiale Hauptstadt"
    }
  },
  "it": {
    "meta": {
      "title": "I romanzi del Trono della Caldera | Fantasy politica e bellica",
      "description": "Esplora i romanzi del Trono della Caldera di Mustafa EL Ahwal, una serie manoscritta di fantasy politica e bellica che inizia con La quiete e l\u2019incendio."
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "I romanzi"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "Tre libri di pressione, eredit\u00e0 e collasso istituzionale: una fantasy politica e bellica di tono premium in cui il potere si muove attraverso consigli, registri e legittimit\u00e0 sepolte molto prima che gli eserciti marcino."
      }
    ],
    "books": [
      {
        "ordinal": "Libro uno della serie Il Trono della Caldera",
        "title": "La quiete e l\u2019incendio",
        "paragraphs": [
          "L'isola \u00e8 sopravvissuta controllando ci\u00f2 che la sua gente \u00e8 autorizzata a ricordare.",
          "Da trent'anni il regno vulcanico di Aurelia vive tra due pericoli: la montagna che lo sovrasta e il mare che lo separa dalla terraferma. La sua capitale, Mor Vallas, governa attraverso la legge, i registri, i rituali e le versioni accuratamente conservate del passato. La profezia ufficiale \u00e8 stata accorciata. I versi pi\u00f9 vecchi sono stati sepolti. I morti sono nominati solo quando il potere permette loro di essere nominati. Una storia reale \u00e8 stata trasformata in legge e un trono \u00e8 stato protetto dal silenzio.",
          "Ma il mare si \u00e8 fermato.",
          "Nessuna marea. Nessuna corrente. Niente vento. I pesci morti si lavano a terra. La montagna inizia a respirare in modo diverso. Nei mercati, le donne anziane ricordano le battute che i sacerdoti smisero di pronunciare. Nelle falesie, i Varkan leggono gli stessi segni di un debito in scadenza.",
          "Adrian, un fabbro di sangue reale nella citt\u00e0 costiera di Tyrellos, ha passato anni a cercare di vivere al di fuori della storia del palazzo. Scelse la fucina al posto della corte, il lavoro al posto dell'eredit\u00e0, il ferro al posto del teatro avvelenato della corte. Non vuole alcun trono, nessuna bandiera, nessun seguace. Solo il lavoro onesto e il diritto di rimanere utili senza diventare di propriet\u00e0.",
          "Poi una lotta di mercato cambia tutto.",
          "Quando Adrian, Greger il panettiere e Tomas il macellaio difendono una giovane donna dalla violenza, la legge non li premia. Li incatena, la folla vede il coraggio, la corona vede il disordine. Adrian viene offerto libero a causa del suo sangue e si rifiuta di lasciare indietro i suoi amici. Questa scelta viaggia pi\u00f9 veloce di qualsiasi ordine ufficiale. Quando il palazzo ne viene a conoscenza, Adrian non \u00e8 pi\u00f9 solo un fabbro. \u00c8 diventato una storia che la corte non pu\u00f2 controllare.",
          "Re Aurelio comprende il pericolo delle storie. Vecchio, stanco e circondato da consiglieri che misurano la sopravvivenza in modo diverso, sa che Aurelia poggia su fondamenta gi\u00e0 incrinate: profezie alterate, incursioni Varkan, rifornimenti insufficienti, un tesoro sotto pressione e un principe che crede che l'obbedienza sia la stessa cosa della legittimit\u00e0. Marcus \u00e8 intelligente, ferito, affamato di essere visto e sempre pi\u00f9 disposto a scambiare le prestazioni per regole. Sotto l'attenta mano di Ashbourne, impara che il potere pu\u00f2 essere messo in scena, registrato, ripetuto e fatto sembrare inevitabile.",
          "A Greyhook, la fortezza meridionale sopra un mare morto, Adrian \u00e8 destinato a scontare una punizione. Invece, trova un muro pieno di debolezze, soldati che sopravvivono per abitudine e una guerra che si muove gi\u00e0 attraverso cerniere, serrature, lacune di pattuglia, registri, scorte di cibo e le rotte invisibili che gli uomini usano quando intendono rompere silenziosamente un regno. Quando i Varkan colpiscono, Adrian sostiene il muro non come un principe, ma come un uomo che comprende la pressione: dove si raccoglie, dove si rompe e cosa deve essere rinforzato prima che inizi il collasso.",
          "I Varkan non sono una superstizione lontana. Sono organizzati, pazienti e brutali quando necessario. Nelle falesie vulcaniche, vecchi re e ambiziosi fratelli soppesano la profezia contro la fame, la vendetta contro la strategia. Non si limitano a razziare i villaggi. Attaccano la certezza. Grano, barche, registri, schemi di pattugliamento e paura diventano armi. Il loro controllo del Corridoio \u2014 la stretta gola tra pianura e montagna \u2014 trasforma la geografia in potere e ogni movimento attraverso di essa ha un costo.",
          "Man mano che le incursioni si diffondono e le carenze dell'isola si approfondiscono, Adrian viene trascinato dall'esilio al comando. Non rivendica l'autorit\u00e0; altri iniziano a fare affidamento su di lui perch\u00e9 vede la struttura del pericolo prima che qualcun altro lo nomini. Greger trasforma le battute in movimento, distrazione e sopravvivenza. Tomas porta la dura disciplina di un uomo che sa esattamente quanto costa la protezione. Insieme, diventano qualcosa che il palazzo non pu\u00f2 facilmente definire: non ribelli, non lealisti, non soldati di una corona, ma uomini che agiscono dove il sistema ufficiale ha fallito.",
          "Poi il re Aurelio viene assassinato.",
          "Prima che il dolore possa diventare verit\u00e0, Marcus trasforma la notte in un resoconto ufficiale. I corpi diventano prove solo quando servono il nuovo re. I testimoni scompaiono nel silenzio. Le registrazioni sono sigillate, alterate o reindirizzate. Helena, pi\u00f9 fredda e acuta di quanto la corte comprenda, inizia a separare ci\u00f2 che \u00e8 reale da ci\u00f2 che pu\u00f2 essere dimostrato. Livia rischia tutto per mettere la chiave giusta nella mano destra. Varyn misura la lealt\u00e0 contro la legge che una volta serviva. E Marcus, incoronato prima che il regno possa respirare, impara quanto velocemente la paura possa essere resa amministrativa.",
          "Il cibo diventa leva, il movimento diventa permesso. La procedura diventa una lama.",
          "Quando la profezia soppressa inizia a diffondersi oltre il controllo del palazzo, Aurelia non sta pi\u00f9 discutendo sulla superstizione. Sta discutendo sulla legittimit\u00e0. La montagna non prometteva soccorso. Le vecchie parole non erano mai sicure. Ci\u00f2 che il palazzo ha rimosso dalla profezia potrebbe essere esattamente ci\u00f2 che l'isola aveva pi\u00f9 bisogno di ricordare.",
          "La guerra si raduna senza aspettare la dichiarazione: palazzo contro rupe, corona contro record, fame contro obbedienza, memoria contro la versione impressa nella legge. Marcus detiene ancora Mor Vallas, ma il regno oltre le sue porte non \u00e8 pi\u00f9 certo che li detenga. Adrian \u00e8 diventato un problema che nessuna prigione pu\u00f2 contenere completamente. Il Corridoio \u00e8 diventato la gola della guerra in arrivo.",
          "E dall'altra parte del mare, la ferita di Aurelia sepolta nei suoi registri non \u00e8 guarita. Trent'anni dopo che la flotta che ha colpito la costa vulcanica dell'isola \u00e8 svanita nel disastro, il silenzio oltre l'acqua inizia a rispondere.",
          "Una flotta appare all'orizzonte.",
          "L'isola non capisce ancora cosa sta arrivando."
        ],
        "wordCount": "Conteggio parole: 115.000 parole",
        "rights": "Diritti e richieste",
        "mapCaption": "Mappa operativa \u2014 Libro I",
        "coverAlt": "Copertina di La quiete e l\u2019incendio",
        "mapAlt": "Mappa di La quiete e l\u2019incendio"
      },
      {
        "ordinal": "Libro due della serie Il Trono della Caldera",
        "title": "L\u2019impero dei registri",
        "paragraphs": [
          "Dall'altra parte del mare, la guerra inizia prima che le navi si muovano.",
          "Trent'anni fa, il mare inghiott\u00ec duecento navi Maryan.",
          "Non ha inghiottito il debito.",
          "A Kaish\u014d, la capitale portuale di Marya, gli ormeggi vuoti sono diventati parte dell'architettura della citt\u00e0. I cantieri navali sorgono dove un tempo si fermava il dolore. Nuovi scafi prendono forma sotto martello, corda e disciplina rituale. Re Shen ha trascorso tre decenni a ricostruire non solo una flotta, ma il diritto di tornare sull'isola vulcanica che ha rotto il dominio del mare di Marya \u2014 e forse gli ha tolto l'unico nome che non \u00e8 mai stato in grado di seppellire: Elyanna, sua sorella, persa oltre l'acqua e intrappolata nel silenzio che Marya non \u00e8 riuscita ad attraversare.",
          "Ora la flotta \u00e8 quasi pronta.",
          "Ma le navi non sorgono solo dal dolore. La guerra ha bisogno di legname, ferro, corde, cibo conservato, manodopera qualificata, firme, permessi e oro che si muova attraverso la terraferma senza scuse. Per questo, Marya ha bisogno di Darya.",
          "La principessa Mai cavalca verso sud fino a Mehrakan, la capitale dell'entroterra di Darya, dove il potere non grida dai balconi o marcia sotto le bandiere. \u00c8 timbrato, archiviato, testimoniato, instradato, ritardato, autorizzato e reso esecutivo. In Darya, ci\u00f2 che viene registrato diventa verit\u00e0.",
          "Ci\u00f2 che \u00e8 ritardato comincia a scomparire.",
          "La missione di mai \u00e8 semplice solo in apparenza: garantire i finanziamenti che accelereranno il ritorno di Marya in mare senza consentire a Darya di trasformare l'assistenza in propriet\u00e0. Deve chiedere senza sembrare debole, negoziare senza arrendersi al comando e tornare con termini abbastanza forti da sopravvivere agli uomini che aspettano a casa di chiamare la vittoria umiliazione.",
          "Il generale Kaito \u00e8 uno di quegli uomini. Freddo, disciplinato e pericoloso nel modo degli uomini che preferiscono la dottrina al recupero, crede che la flotta dovrebbe tornare attraverso la forza, non la dipendenza. Se Mai avr\u00e0 successo, nominer\u00e0 la presentazione di successo. Se fallisce, chiamer\u00e0 il fallimento inevitabile. Accanto a lui si muove Akira, aggraziata, attenta e tranquillamente velenosa, una donna che capisce che le reputazioni possono essere ferite molto prima che i fatti arrivino a difenderle.",
          "La strada per Mehrakan diventa il primo campo di battaglia.",
          "Una guardia morta. Un foglio fuori posto. Una frana in un canyon. Record alterati. Preoccupazione sussurrata portata avanti da piloti che credono di ripetere solo ci\u00f2 che hanno sentito. Mai impara rapidamente che l'attacco contro di lei non \u00e8 progettato per fermare il suo corpo. \u00c8 pensata per farla arrivare gi\u00e0 interpretata.",
          "In Mehrakan, la principessa Azadeh vede la stessa guerra dall'altra parte del libro mastro. Precisa, severa e politicamente ingabbiata, legge le irregolarit\u00e0 nei sigilli, nelle catene di trasmissione e nelle classificazioni dei documenti prima che chiunque altro capisca che la trappola \u00e8 gi\u00e0 stata costruita. Sa cosa pu\u00f2 offrire la sua corte a Marya. Sa anche cosa uomini come Arvand cercheranno di nascondere all'interno dell'offerta.",
          "Arvand, suocero di Azadeh ma non per lealt\u00e0, ha passato anni a studiare la macchina del potere da stanze che non gli sono mai appartenute del tutto. \u00c8 paziente, risentito, elegante e spietato. Con Babak \u2014 il suo addetto ai debiti, agli impiegati, ai corridoi e alle commissioni sporche \u2014 trasforma la procedura in un'arma. Non hanno bisogno di eserciti. Hanno liste di marcia, stanze dei sigilli, testimoni stanchi, corridori pagati, false accuse e uomini disposti a uccidere prima che un nome possa essere pronunciato.",
          "I negoziati del trattato diventano una guerra di clausole.",
          "Diritti dell'osservatore. Campo di applicazione dell'allegato. Durata. Rimedio. Trasferimento della gestione. Ogni frase ha un bordo nascosto. Ogni concessione pu\u00f2 diventare una filiera futura. Dall'altra parte del tavolo, Mai e Azadeh diventano alleati riluttanti, poi qualcosa di pi\u00f9 nitido e prezioso: due donne che capiscono che la sovranit\u00e0 pu\u00f2 essere persa una frase ragionevole alla volta.",
          "Mai vince l'accordo \u2014 ma vincere il documento non \u00e8 la stessa cosa che vincere il suo significato.",
          "Prima di lasciare Mehrakan, il trattato sparge sangue. Il fumo rompe un piazzale di partenza. I cavalli si fanno prendere dal panico. L'argento \u00e8 piantato. Viene inscenata una falsa accusa. Un testimone inizia a parlare e una freccia gli taglia la frase dal petto. L'accordo \u00e8 abbastanza reale ora che gli uomini sono disposti a uccidere intorno ad esso.",
          "Mai torna a Kaish\u014d con finanziamenti Daryan, termini vincolati e prove scritte con il sangue. Eppure Kaito sta aspettando con l'argomento pi\u00f9 pericoloso di tutti: non che abbia fallito, ma che ci\u00f2 che ha dovuto combattere dimostra l'intenzione di Darya. In consiglio, Mai deve difendere non solo ci\u00f2 che ha firmato, ma ci\u00f2 che il restauro della flotta significher\u00e0 per le persone che la costruiranno.",
          "I cantieri navali si muovono. Arriva il legname. Flussi di credito. La cornice meridionale si risveglia. Il porto inizia a rispondere al dolore con il lavoro.",
          "Ma Arvand e Babak non si fermano. Akira non si ferma. La guerra passa dalla tabella dei trattati all'attuazione: conferme del grano, ritardi del cordage, trigger di ispezione, turni dell'equipaggio, schede di certificazione e la tempistica ristretta con cui una flotta diventa pi\u00f9 di una promessa. Il loro scopo non \u00e8 pi\u00f9 solo quello di impedire il restauro. Serve a indebolire la sequenza, assottigliare la colonna vertebrale del comando e far arrivare ogni successo portando danni.",
          "Mai forza comunque la partenza.",
          "La sua campagna non \u00e8 un'invasione spericolata. \u00c8 una pressione. Deve controllare i tempi della traversata, proteggere la flotta dal sabotaggio e prepararsi a soffocare l'isola prima che inizi la guerra aperta. Se Marya non pu\u00f2 ancora colpire, Mai far\u00e0 sentire all'isola il ritorno prima che il primo soldato atterri.",
          "Quattro navi del comando reale salpano con il corpo restaurato della flotta Maryan. Jian, l'unico navigatore sopravvissuto alla catastrofe di trent'anni prima, torna nelle acque che lo hanno reso l'ultimo testimone. Mai porta avanti la traversata, sapendo che la terraferma dietro di lei \u00e8 ancora contestata da persone che considerano l'assenza come un'opportunit\u00e0.",
          "E mentre la flotta si muove oltre la portata del messaggero, la terraferma si piega.",
          "In Mehrakan, Arvand costruisce un'emergenza con la calma pazienza di un uomo che sa che la legge, se gestita correttamente, pu\u00f2 sembrare ordine anche se sostituisce un regno dall'interno. Bahram \u00e8 vincolato. Azadeh \u00e8 confinato. Arash \u00e8 incorniciato. Giv ascolta attraverso i muri. Il macchinario continua \u2014 ma sotto un'altra mano.",
          "A Kaish\u014d, Kaito espande la sua portata mentre le navi sono in mare.",
          "La flotta ha finalmente attraversato la distanza che il dolore non poteva.",
          "L'isola vulcanica appare all'orizzonte: scura, attiva, indifferente.",
          "L'atterraggio non \u00e8 ancora avvenuto.",
          "L'isola non sa che stanno arrivando."
        ],
        "wordCount": "Conteggio parole: circa 112.000 parole",
        "rights": "Diritti e richieste",
        "mapCaption": "Mappa di pianificazione strategica \u2014 Libro II",
        "coverAlt": "Copertina di L\u2019impero dei registri",
        "mapAlt": "Mappa di L\u2019impero dei registri"
      },
      {
        "ordinal": "Libro tre della serie Il Trono della Caldera",
        "title": "Ci\u00f2 che la montagna custodiva",
        "paragraphs": [
          "Il mare non separa pi\u00f9 ci\u00f2 che \u00e8 stato ritardato.",
          "La flotta Maryan arriva all'alba.",
          "Per trent'anni, l'isola vulcanica ha creduto che la terraferma fosse memoria: navi annegate, soldati morti, nomi perduti e un passato sepolto al sicuro sotto il linguaggio del palazzo. Ora l'orizzonte meridionale \u00e8 pieno di vele. La vecchia distanza \u00e8 fallita. La ferita oltre l'acqua \u00e8 tornata con scafi, comandanti, testimoni e il peso di un regno che ha trascorso una generazione a prepararsi a tornare indietro.",
          "Marya \u00e8 tornata.",
          "Ma Mai non atterra.",
          "Questo \u00e8 il primo shock. La flotta tiene il largo, visibile e trattenuto, trasformando il suo silenzio in pressione. Ogni torre di guardia lo vede. Ogni comandante di guarnigione lo conta. Ogni fazione dell'isola inizia a muoversi prima che il primo soldato Maryan tocchi terra. Il regime di Marcus non pu\u00f2 combattere ci\u00f2 che non \u00e8 ancora atterrato, quindi si stringe intorno a ci\u00f2 che pu\u00f2 ancora raggiungere: strade, cibo, posti di blocco, registri, prigionieri, voci e paura.",
          "L'arrivo della flotta non pone fine alla crisi dell'isola.",
          "Lo espone.",
          "A Greyhook, Adrian detiene una fortezza che \u00e8 diventata pi\u00f9 che un rifugio. Un tempo fabbro di sangue reale che voleva solo allontanarsi dal potere, ora controlla la prima fragile struttura dell'isola in grado di agire al di fuori di Mor Vallas. Con Rhia, Livia, Rorik e i contatti costieri intorno a lui, Greyhook diventa un posto di ascolto, una cellula di resistenza e l'inizio di un ordine che Marcus non pu\u00f2 classificare. Da l\u00ec, Adrian legge l'isola come una volta leggeva il ferro: pressione, frattura, carico, cedimento e il punto esatto in cui il collasso pu\u00f2 essere trasformato in leva.",
          "Non si siede su un trono.",
          "Ecco perch\u00e9 la gente inizia a fidarsi di lui.",
          "Con lui ci sono i documenti recuperati dalle Celle d'Inverno, la prova che Marco ha inventato il resoconto ufficiale della morte di re Aurelio. Le prove esistono. Ma le prove da sole non possono governare. Ha bisogno di testimoni. Ha bisogno di protezione. Ha bisogno di una struttura politica abbastanza forte da sopravvivere alla verit\u00e0 che rivela.",
          "All'interno di Mor Vallas, Helena conserva il proprio archivio nascosto: documenti alterati, falsi sigilli, successione controllata e la legittimit\u00e0 fabbricata da cui dipende il dominio di Marcus. Capisce ci\u00f2 che Marcus non capisce: un trono costruito sulla verit\u00e0 modificata non crolla solo quando i nemici lo attaccano. Crolla quando il disco non pu\u00f2 pi\u00f9 reggere la menzogna.",
          "Marcus risponde a ogni minaccia con pi\u00f9 controllo.",
          "I checkpoint si moltiplicano. Il cibo diventa permesso. Il movimento diventa sospetto, le catene di custodia inghiottono chiunque si muova sulla strada sbagliata all'ora sbagliata. Il palazzo diventa una camera di paura, rivalit\u00e0 e autoconservazione, dove ogni fazione calcola chi sopravviver\u00e0 alla caduta e chi pu\u00f2 trarne profitto prima che arrivi. Marcus crede di difendere il trono. In verit\u00e0, sta dimostrando che il trono \u00e8 diventato troppo debole per detenere il regno che rivendica.",
          "Poi Elyanna viene presa.",
          "Per trent'anni, ha vissuto sull'isola come l'unica vita Maryan che il vecchio disastro non ha restituito. La sorella perduta di Shen. La zia di Mai. Una donna che \u00e8 sopravvissuta alla prigionia, al silenzio, al pericolo del palazzo e al lungo esilio di essere viva all'interno di una storia che l'ha scritta come scomparsa. Quando il macchinario di Marcus la trascina nella sua catena di custodia, l'isola non capisce ancora cosa ha preso. Adrian s\u00ec, cos\u00ec come Ashbourne. E una volta che un sistema si rende conto del valore della persona che ha inghiottito, il salvataggio diventa pi\u00f9 che personale. Diventa guerra politica.",
          "La guerra si diffonde a strati.",
          "Forte contro palazzo. Flotta contro il silenzio. Fame contro l'obbedienza. Prove contro la storia ufficiale. Rivendicazione continentale contro l'isolamento dell'isola. Profezia contro le persone che hanno cercato di possederlo.",
          "Per alcuni, la flotta Maryan porta soccorso. Per gli altri, invasione. Per altri ancora, la prova che la vecchia profezia ha iniziato ad andare oltre il controllo umano. Mai porta navi, ma non solo navi. Porta la rivendicazione di Marya, il ricordo di Jian della flotta annegata, la storia irrisolta di Elyanna e la dura disciplina di un comandante che sa che sbarcare troppo presto potrebbe unire l'isola contro di lei. La sua prima campagna \u00e8 la moderazione. La sua arma \u00e8 la pressione. Il suo campo di battaglia \u00e8 la paura dell'isola stessa.",
          "Mentre la flotta aspetta, l'isola gira su se stessa.",
          "Varric avanza verso la camera sigillata all'interno della montagna, il luogo legato alla clausola dei costi rimossa dalla profezia pubblica. Il vecchio versetto non \u00e8 mai stato solo una promessa. Era una contabilit\u00e0. Ci\u00f2 che la montagna custodiva non \u00e8 stato dimenticato. \u00c8 stato tenuto. E ora le condizioni che lo hanno tenuto sepolto stanno cominciando a fallire.",
          "Il mare giace immobile.",
          "La luna sanguina d'argento.",
          "La montagna beve rosso.",
          "Il Cuore comincia a salire.",
          "Adrian diventa pi\u00f9 pericoloso perch\u00e9 diventa pi\u00f9 necessario. Non rivendica la regola, ma ogni crisi si piega verso di lui: offerta, morale, geografia, prove, lealt\u00e0, tempismo e conseguenze. Marcus ha il comando, ma Adrian ha una struttura. Marcus ha paura, ma Adrian ha persone che scelgono ancora. Marcus ha la citt\u00e0, ma non la fiducia dell'isola.",
          "Quando la flotta finalmente atterra, ogni alleanza diventa provvisoria.",
          "L'autorit\u00e0 non viene pi\u00f9 ereditata in modo pulito, registrata in modo sicuro o applicata solo dai muri. Marya vuole il riconoscimento. Greyhook vuole una prova abbastanza forte da rompere la bugia. Helena vuole che la verit\u00e0 sia protetta dagli uomini che la seppellirebbero di nuovo. Varric vuole la risposta della montagna. Marcus vuole obbedienza da un regno che gli sta gi\u00e0 sfuggendo di mano.",
          "La guerra non \u00e8 pi\u00f9 solo per il territorio.",
          "\u00c8 per il diritto di definire cosa \u00e8 successo, chi pu\u00f2 governare dopo Marcus e se l'isola pu\u00f2 sopravvivere alla verit\u00e0 per cui \u00e8 stata costruita.",
          "Il regime di Marcus non cade perch\u00e9 un esercito lo rompe dall'esterno. Cade perch\u00e9 i sistemi che la tengono insieme iniziano a tradirlo dall'interno. La folla fuori da Mor Vallas non si comporta pi\u00f9 come una folla in attesa di comando. \u00c8 diventata una direzione.",
          "Poi la montagna si muove.",
          "Cosa \u00e8 stato gestito invece di resi risolti di conseguenza. La storia sepolta non arriva come misericordia. Arriva come debito presentato per il pagamento. La profezia non \u00e8 pi\u00f9 un versetto controllato dal linguaggio del palazzo, dalla memoria Varkan o dall'interpretazione della terraferma. \u00c8 diventata una forza che agisce su tutti coloro che hanno cercato di usarla, sopprimerla o sopravvivervi.",
          "Alla fine, la regola di Marcus crolla. L'isolamento dell'isola termina definitivamente. La posizione di Adrian diventa impossibile da negare. L'arrivo di Mai ha cambiato l'isola per sempre. La sopravvivenza di Elyanna non \u00e8 pi\u00f9 una ferita privata, ma un fatto politico che collega la flotta annegata, la terraferma e la storia spezzata del trono.",
          "Ma il collasso non \u00e8 un accordo.",
          "L'isola non \u00e8 ancora governata. La verit\u00e0 \u00e8 emersa, ma l'autorit\u00e0 non ha trovato la sua forma finale. Il vecchio mondo si \u00e8 rotto. Il nuovo non ha ancora imparato a stare in piedi.",
          "La resa dei conti \u00e8 iniziata.",
          "Non \u00e8 ancora completo."
        ],
        "wordCount": "Conteggio parole: 120.000 parole",
        "rights": "Diritti e richieste",
        "mapCaption": "Mappa della campagna attiva \u2014 Libro III",
        "coverAlt": "Copertina di Ci\u00f2 che la montagna custodiva",
        "mapAlt": "Mappa di Ci\u00f2 che la montagna custodiva"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "La quiete e l\u2019incendio",
      "The Empire of Ledgers": "L\u2019impero dei registri",
      "What the Mountain Kept": "Ci\u00f2 che la montagna custodiva",
      "The Imperial Capital": "La capitale imperiale"
    }
  },
  "pt": {
    "meta": {
      "title": "Os romances de O Trono da Caldeira | Fantasia pol\u00edtica de guerra",
      "description": "Explore os romances de O Trono da Caldeira, de Mustafa EL Ahwal, uma s\u00e9rie manuscrita de fantasia pol\u00edtica de guerra iniciada com A Quietude e o Ardor."
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "Os romances"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "Tr\u00eas livros de press\u00e3o, heran\u00e7a e colapso institucional: uma fantasia pol\u00edtica de guerra de tom premium em que o poder se move por conselhos, registros e legitimidades enterradas muito antes da marcha dos ex\u00e9rcitos."
      }
    ],
    "books": [
      {
        "ordinal": "Livro um da s\u00e9rie O Trono da Caldeira",
        "title": "A Quietude e o Ardor",
        "paragraphs": [
          "A ilha sobreviveu controlando o que o seu povo pode recordar.",
          "Durante trinta anos, o Reino vulc\u00e2nico de Aurelia viveu entre dois perigos: a montanha acima e o mar que a separa do continente. Sua capital, Mor Vallas, governa atrav\u00e9s da lei, registro, ritual e vers\u00f5es cuidadosamente preservadas do passado. A profecia oficial foi encurtada. Os versos mais antigos foram enterrados. Os mortos s\u00e3o nomeados apenas quando o poder permite que sejam nomeados. Uma hist\u00f3ria real foi transformada em lei e um trono foi protegido pelo sil\u00eancio.",
          "Mas o mar parou.",
          "Sem mar\u00e9. Sem corrente. Sem vento. Os peixes mortos desembarcam. A montanha come\u00e7a a respirar de forma diferente. Nos mercados, as mulheres idosas lembram-se das falas que os padres deixaram de falar. Nos penhascos, os Varkans l\u00eaem os mesmos sinais que uma d\u00edvida vencida.",
          "Adrian, um Ferreiro de sangue real na cidade costeira de Tyrellos, passou anos tentando viver fora da hist\u00f3ria do Pal\u00e1cio. Ele escolheu a forja em vez da corte, o trabalho em vez da heran\u00e7a, o ferro em vez do Teatro envenenado da corte. Ele n\u00e3o quer trono, nem bandeira, nem seguidores. Apenas trabalho honesto e o direito de permanecer \u00fatil sem se tornar propriedade.",
          "Ent\u00e3o, uma luta de mercado muda tudo.",
          "Quando Adrian, Greger, o padeiro, e Tomas, o a\u00e7ougueiro, defendem uma jovem da viol\u00eancia, a lei n\u00e3o os recompensa. Acorrenta-os. A multid\u00e3o v\u00ea coragem; a coroa v\u00ea desordem. Adrian \u00e9 oferecido liberdade por causa de seu sangue e se recusa a deixar seus amigos para tr\u00e1s. Essa escolha \u00e9 mais r\u00e1pida do que qualquer ordem oficial. Quando o Pal\u00e1cio ouve falar, Adrian j\u00e1 n\u00e3o \u00e9 apenas um ferreiro. Tornou-se uma hist\u00f3ria que o tribunal n\u00e3o pode controlar.",
          "O rei Aur\u00e9lio compreende o perigo das hist\u00f3rias. Velho, cansado e cercado por conselheiros que medem a sobreviv\u00eancia de forma diferente, ele sabe que Aurelia repousa sobre funda\u00e7\u00f5es j\u00e1 rachadas: profecia alterada, invas\u00f5es de Varkan, falta de suprimentos, um tesouro sob press\u00e3o e um pr\u00edncipe que acredita que obedi\u00eancia \u00e9 o mesmo que legitimidade. Marcus \u00e9 inteligente, ferido, com fome de ser visto e cada vez mais disposto a confundir desempenho com Regra. Sob a m\u00e3o cuidadosa de Ashbourne, ele descobre que o poder pode ser encenado, gravado, repetido e feito parecer inevit\u00e1vel.",
          "Em Greyhook, a fortaleza do Sul acima de um mar morto, Adrian deve cumprir uma puni\u00e7\u00e3o. Em vez disso, ele encontra um muro cheio de fraquezas, soldados sobrevivendo de h\u00e1bitos e uma guerra que j\u00e1 se move atrav\u00e9s de dobradi\u00e7as, fechaduras, lacunas de patrulha, livros, lojas de alimentos e as rotas invis\u00edveis que os homens usam quando pretendem quebrar um reino silenciosamente. Quando os Varkans atacam, Adrian segura o muro n\u00e3o como um pr\u00edncipe, mas como um homem que entende a press\u00e3o: onde se re\u00fane, onde se rompe e o que deve ser refor\u00e7ado antes que o colapso comece.",
          "Os Varkans n\u00e3o s\u00e3o uma supersti\u00e7\u00e3o distante. Eles s\u00e3o organizados, pacientes e brutais quando necess\u00e1rio. Nos penhascos vulc\u00e2nicos, velhos reis e irm\u00e3os ambiciosos pesam a profecia contra a fome, a vingan\u00e7a contra a estrat\u00e9gia. Eles n\u00e3o atacam apenas aldeias. Atacam a certeza. Gr\u00e3os, barcos, registros, padr\u00f5es de patrulha e medo tornam-se armas. Seu controle do corredor \u2014 a garganta estreita entre a plan\u00edcie e a montanha \u2014 transforma a geografia em poder, e todo movimento atrav\u00e9s dela acarreta um custo.",
          "\u00c0 medida que os ataques se espalham e a escassez da ilha se aprofunda, Adrian \u00e9 retirado do ex\u00edlio para o comando. Ele n\u00e3o reivindica Autoridade; outros come\u00e7am a confiar nele porque ele v\u00ea a estrutura do perigo antes que algu\u00e9m o nomeie. Greger transforma piadas em movimento, distra\u00e7\u00e3o e sobreviv\u00eancia. Tomas traz a dura disciplina de um homem que sabe exactamente quanto custa a protec\u00e7\u00e3o. Juntos, eles se tornam algo que o pal\u00e1cio n\u00e3o pode definir facilmente: n\u00e3o rebeldes, n\u00e3o legalistas, n\u00e3o soldados de uma coroa \u2014 mas homens agindo onde o sistema oficial falhou.",
          "Ent\u00e3o o rei Aur\u00e9lio \u00e9 assassinado.",
          "Antes que a dor possa se tornar verdade, Marcus transforma a noite em uma conta oficial. Os corpos s\u00f3 se tornam provas quando servem ao novo rei. As testemunhas desaparecem em sil\u00eancio. Os registos s\u00e3o selados, alterados ou reencaminhados. Helena, mais fria e mais afiada do que o tribunal entende, come\u00e7a a separar o que \u00e9 real do que pode ser provado. Livia arrisca tudo para colocar a chave certa na m\u00e3o direita. Varyn mede a lealdade contra a lei que serviu uma vez. E Marcus, coroado antes que o reino possa respirar, aprende a rapidez com que o medo pode se tornar administrativo.",
          "A comida torna-se alavanca. O movimento torna-se Permiss\u00e3o. O procedimento torna-se uma l\u00e2mina.",
          "No momento em que a profecia suprimida come\u00e7a a se espalhar al\u00e9m do controle do Pal\u00e1cio, Aurelia n\u00e3o est\u00e1 mais discutindo sobre supersti\u00e7\u00e3o. Est\u00e1 a discutir a legitimidade. A montanha n\u00e3o prometeu resgate. As velhas palavras nunca foram seguras. O que o Pal\u00e1cio removeu da profecia pode ser exatamente o que a ilha mais precisava lembrar.",
          "A guerra se re\u00fane sem esperar pela declara\u00e7\u00e3o: Pal\u00e1cio contra penhasco, coroa contra registro, fome contra obedi\u00eancia, mem\u00f3ria contra a vers\u00e3o estampada em lei. Marcus ainda det\u00e9m Mor Vallas, mas o reino al\u00e9m de seus port\u00f5es n\u00e3o tem mais certeza de que ele os det\u00e9m. Adrian tornou-se um problema que nenhuma pris\u00e3o pode conter totalmente. O Corredor tornou-se a garganta da pr\u00f3xima guerra.",
          "E do outro lado do mar, a ferida que Aurelia enterrou nos seus registos n\u00e3o cicatrizou. Trinta anos depois que a frota que atingiu a costa vulc\u00e2nica da ilha desapareceu em desastre, o sil\u00eancio al\u00e9m da \u00e1gua come\u00e7a a responder.",
          "Uma frota aparece no horizonte.",
          "A ilha ainda n\u00e3o entende o que est\u00e1 por vir."
        ],
        "wordCount": "Contagem de palavras: 115.000 palavras",
        "rights": "Direitos e consultas",
        "mapCaption": "Mapa operacional \u2014 Livro I",
        "coverAlt": "Capa de A Quietude e o Ardor",
        "mapAlt": "Mapa de A Quietude e o Ardor"
      },
      {
        "ordinal": "Livro dois da s\u00e9rie O Trono da Caldeira",
        "title": "O Imp\u00e9rio dos Registros",
        "paragraphs": [
          "Do outro lado do mar, a guerra come\u00e7a antes que os navios se movam.",
          "H\u00e1 trinta anos, o mar engoliu duzentos Navios Marianos.",
          "N\u00e3o engoliu a d\u00edvida.",
          "Em Kaish, a capital portu\u00e1ria de Marya, os ber\u00e7os vazios tornaram-se parte da arquitetura da cidade. Os estaleiros erguem-se onde a dor parou. Novos cascos tomam forma sob martelo, corda e disciplina ritual. O rei Shen passou tr\u00eas d\u00e9cadas reconstruindo n\u00e3o apenas uma frota, mas o direito de retornar \u00e0 ilha vulc\u00e2nica que quebrou o comando mar\u00edtimo de Marya \u2014 e talvez tenha tirado dele o \u00fanico nome que ele nunca foi capaz de enterrar: Elyanna, sua irm\u00e3, perdida al\u00e9m da \u00e1gua e presa dentro do sil\u00eancio que Marya n\u00e3o conseguiu atravessar.",
          "Agora a frota est\u00e1 quase pronta.",
          "Mas os navios n\u00e3o se levantam sozinhos da dor. A guerra precisa de madeira, ferro, cordame, conservas de alimentos, m\u00e3o-de-obra qualificada, assinaturas, autoriza\u00e7\u00f5es e ouro que se desloque pelo continente sem desculpas. Para isso, Marya precisa de Darya.",
          "A princesa Mai viaja para o sul at\u00e9 Mehrakan, a capital do interior de Darya, onde o poder n\u00e3o grita das varandas ou marcha sob bandeiras. \u00c9 carimbado, arquivado, testemunhado, encaminhado, atrasado, autorizado e tornado execut\u00f3rio. Em Darya, o que est\u00e1 registado torna-se verdade.",
          "O que est\u00e1 atrasado come\u00e7a a desaparecer.",
          "A miss\u00e3o do Mai \u00e9 simples apenas na apar\u00eancia: garantir o financiamento que ir\u00e1 acelerar o regresso de Marya ao mar sem permitir que Darya transforme a assist\u00eancia em propriedade. Ela deve perguntar sem parecer fraca, negociar sem entregar o comando e retornar com termos fortes o suficiente para sobreviver aos homens que esperam em casa para chamar a humilha\u00e7\u00e3o da vit\u00f3ria.",
          "O General Kaito \u00e9 um desses homens. Frio, disciplinado e perigoso no caminho dos homens que preferem a doutrina \u00e0 recupera\u00e7\u00e3o, ele acredita que a frota deve retornar atrav\u00e9s da for\u00e7a, n\u00e3o da depend\u00eancia. Se o Mai for bem-sucedido, ele nomear\u00e1 a submiss\u00e3o de sucesso. Se ela falhar, ele chamar\u00e1 o fracasso inevit\u00e1vel. Ao lado dele move Akira, graciosa, observadora e silenciosamente venenosa \u2014 uma mulher que entende que as reputa\u00e7\u00f5es podem ser feridas muito antes de os fatos chegarem para defend\u00ea-las.",
          "O caminho para Mehrakan torna-se o primeiro campo de batalha.",
          "Um guarda morto. Um f\u00f3lio extraviado. Uma queda de rochas num desfiladeiro. Registos alterados. Sussurrou preocupa\u00e7\u00e3o levada adiante por pilotos que acreditam que est\u00e3o apenas repetindo o que ouviram. Mai descobre rapidamente que o ataque contra ela n\u00e3o foi concebido para deter o seu corpo. Destina-se a faz\u00ea-la chegar j\u00e1 interpretada.",
          "Em Mehrakan, a Princesa Azadeh v\u00ea a mesma guerra do outro lado do livro. Precisa, severa e politicamente enjaulada, ela l\u00ea irregularidades em selos, cadeias de retransmiss\u00e3o e classifica\u00e7\u00f5es de documentos antes que qualquer outra pessoa entenda que a armadilha j\u00e1 foi constru\u00edda. Ela sabe o que a sua corte pode oferecer \u00e0 Marya. Ela tamb\u00e9m sabe o que homens como Arvand tentar\u00e3o esconder dentro da oferta.",
          "Arvand, esposo de Azadeh em Direito, mas n\u00e3o em lealdade, passou anos estudando a m\u00e1quina do poder a partir de salas que nunca lhe pertenciam. Ele \u00e9 paciente, ressentido, elegante e impiedoso. Com Babak-seu manso operador de d\u00edvidas, funcion\u00e1rios, corredores e tarefas sujas \u2014 ele transforma o procedimento em uma arma. N\u00e3o precisam de ex\u00e9rcitos. Eles t\u00eam guias, salas de focas, testemunhas cansadas, corredores pagos, falsas acusa\u00e7\u00f5es e homens dispostos a matar antes que um nome possa ser falado.",
          "As negocia\u00e7\u00f5es do Tratado tornam-se uma guerra de cl\u00e1usulas.",
          "Direitos dos observadores. \u00c2mbito do anexo. Dura\u00e7\u00e3o. Rem\u00e9dio. Transfer\u00eancia de gest\u00e3o. Cada frase tem uma vantagem oculta. Cada concess\u00e3o pode tornar-se uma cadeia futura. Do outro lado da mesa, Mai e Azadeh tornam-se aliados relutantes, ent\u00e3o algo mais n\u00edtido e mais valioso: duas mulheres que entendem que a soberania pode ser perdida uma senten\u00e7a razo\u00e1vel de cada vez.",
          "O Mai ganha o Acordo \u2014 mas ganhar o documento n\u00e3o \u00e9 o mesmo que ganhar o seu significado.",
          "Antes de deixar Mehrakan, o Tratado extrai sangue. A fuma\u00e7a quebra um p\u00e1tio de embarque. Os cavalos entram em p\u00e2nico. A prata \u00e9 plantada. Uma falsa acusa\u00e7\u00e3o \u00e9 encenada. Uma testemunha come\u00e7a a falar e uma flecha corta a senten\u00e7a de seu peito. O acordo \u00e9 real o suficiente agora que os homens est\u00e3o dispostos a matar em torno dele.",
          "O Mai regressa ao Kaish7 com financiamento Dariano, prazos limitados e provas escritas a sangue. No entanto, Kaito est\u00e1 esperando com o argumento mais perigoso de todos: n\u00e3o que ela falhou, mas que o que ela teve que lutar prova a inten\u00e7\u00e3o de Darya. No conselho, Mai deve defender n\u00e3o s\u00f3 o que assinou, mas o que a restaura\u00e7\u00e3o da frota significar\u00e1 para as pessoas que a constroem.",
          "Os estaleiros movem-se. A madeira chega. Fluxos de cr\u00e9dito. O quadro Sul acorda. O porto come\u00e7a a responder \u00e0 dor com o trabalho.",
          "Mas Arvand e Babak n\u00e3o param. Akira n\u00e3o p\u00e1ra. A guerra muda da tabela do tratado para a implementa\u00e7\u00e3o: confirma\u00e7\u00f5es de gr\u00e3os, atrasos de cordame, gatilhos de inspe\u00e7\u00e3o, listas de tripulantes, conselhos de certifica\u00e7\u00e3o e o momento estreito pelo qual uma frota se torna mais do que uma promessa. O seu objectivo j\u00e1 n\u00e3o \u00e9 apenas impedir o restabelecimento. \u00c9 para enfraquecer a sequ\u00eancia, afinar a coluna de comando e fazer com que todo sucesso chegue Carregando danos.",
          "O Mai for\u00e7a a partida de qualquer maneira.",
          "A sua campanha n\u00e3o \u00e9 uma invas\u00e3o imprudente. \u00c9 press\u00e3o. Ela deve controlar o momento da travessia, proteger a frota da sabotagem e se preparar para sufocar a ilha antes que a guerra aberta comece. Se Marya ainda n\u00e3o puder atacar, Mai far\u00e1 a ilha sentir o retorno antes que o primeiro soldado aterrisse.",
          "Quatro navios do comando real navegam com o corpo restaurado da frota Mariana. JIAN, o \u00fanico navegador sobrevivente da cat\u00e1strofe trinta anos antes, retorna \u00e0s \u00e1guas que o tornaram a \u00faltima testemunha. Mai leva a travessia adiante, sabendo que o continente atr\u00e1s dela ainda est\u00e1 sendo contestado por pessoas que entendem a aus\u00eancia como oportunidade.",
          "E enquanto a frota se move al\u00e9m do alcance do mensageiro, o continente se curva.",
          "Em Mehrakan, Arvand constr\u00f3i uma emerg\u00eancia com a calma paci\u00eancia de um homem que sabe que a lei, se tratada corretamente, pode parecer uma ordem, mesmo que substitua um reino por dentro. Bahram \u00e9 limitado. Azadeh est\u00e1 confinada. Arash est\u00e1 enquadrado. O Giv ouve atrav\u00e9s das paredes. A maquinaria continua \u2014 mas por outro lado.",
          "Em Kaish, o Kaito amplia o seu alcance enquanto os navios est\u00e3o no mar.",
          "A frota finalmente cruzou a dist\u00e2ncia que o luto n\u00e3o conseguiu.",
          "A ilha vulc\u00e2nica aparece no horizonte: escura, ativa, indiferente.",
          "O desembarque ainda n\u00e3o aconteceu.",
          "A ilha n\u00e3o sabe que est\u00e3o a chegar."
        ],
        "wordCount": "Contagem de palavras: aproximadamente 112.000 palavras",
        "rights": "Direitos e consultas",
        "mapCaption": "Mapa de planejamento estrat\u00e9gico \u2014 Livro II",
        "coverAlt": "Capa de O Imp\u00e9rio dos Registros",
        "mapAlt": "Mapa de O Imp\u00e9rio dos Registros"
      },
      {
        "ordinal": "Livro tr\u00eas da s\u00e9rie O Trono da Caldeira",
        "title": "O que a montanha guardou",
        "paragraphs": [
          "O mar j\u00e1 n\u00e3o separa o que foi atrasado.",
          "A frota Mariana chega ao amanhecer.",
          "Durante trinta anos, a ilha vulc\u00e2nica acreditou que o continente era mem\u00f3ria: Navios Afogados, soldados mortos, nomes perdidos e um passado enterrado em seguran\u00e7a sob a linguagem do Pal\u00e1cio. Agora o horizonte Sul est\u00e1 cheio de velas. A dist\u00e2ncia antiga falhou. A ferida al\u00e9m da \u00e1gua voltou com cascos, comandantes, testemunhas e o peso de um reino que passou uma gera\u00e7\u00e3o se preparando para voltar.",
          "A Marya voltou.",
          "Mas o Mai n\u00e3o aterrissa.",
          "Esse \u00e9 o primeiro choque. A frota mant\u00e9m-se no mar, vis\u00edvel e retida, transformando o seu sil\u00eancio em press\u00e3o. Toda torre de vigia v\u00ea isso. Todos os comandantes da guarni\u00e7\u00e3o contam. Cada fac\u00e7\u00e3o na ilha come\u00e7a a se mover antes que o primeiro soldado Mariano toque a costa. O regime de Marcus n\u00e3o pode lutar contra o que ainda n\u00e3o desembarcou, por isso aperta em torno do que ainda pode alcan\u00e7ar: estradas, alimentos, postos de controle, registros, prisioneiros, rumores e medo.",
          "A chegada da frota n\u00e3o p\u00f5e fim \u00e0 crise da ilha.",
          "Exp\u00f5e-no.",
          "Em Greyhook, Adrian mant\u00e9m uma fortaleza que se tornou mais do que ref\u00fagio. Outrora um Ferreiro de sangue real que queria apenas dist\u00e2ncia do poder, ele agora controla a primeira estrutura fr\u00e1gil da ilha capaz de agir fora de Mor Vallas. Com Rhia, Livia, Rorik e os contatos costeiros ao seu redor, Greyhook se torna um posto de escuta, uma c\u00e9lula de resist\u00eancia e o in\u00edcio de uma ordem que Marcus n\u00e3o pode classificar. A partir da\u00ed, Adrian l\u00ea a ilha como uma vez leu Ferro: Press\u00e3o, fratura, carga, falha e o ponto exato em que o colapso pode ser transformado em Alavanca.",
          "Ele n\u00e3o se senta em um trono.",
          "\u00c9 por isso que as pessoas come\u00e7am a confiar nele.",
          "Com ele est\u00e3o os documentos recuperados das celas de Inverno \u2014 prova de que Marco fabricou o relato oficial da morte do Rei Aur\u00e9lio. As provas existem. Mas a evid\u00eancia por si s\u00f3 n\u00e3o pode governar. Precisa de testemunhas. Precisa de protec\u00e7\u00e3o. Necessita de uma estrutura pol\u00edtica suficientemente forte para sobreviver \u00e0 verdade que revela.",
          "Dentro de Mor Vallas, Helena preserva o seu pr\u00f3prio arquivo oculto: registos alterados, selos falsos, sucess\u00e3o controlada e a legitimidade fabricada da qual depende o governo de Marco. Ela entende o que Marcus n\u00e3o entende: um trono constru\u00eddo sobre a verdade editada n\u00e3o colapsa apenas quando os inimigos o atacam. Ele entra em colapso quando o registro n\u00e3o pode mais carregar a mentira.",
          "Marcus responde a todas as amea\u00e7as com mais controle.",
          "Os postos de controlo multiplicam-se. A comida torna-se Permiss\u00e3o. O movimento torna-se suspeita. As cadeias de Cust\u00f3dia engolem qualquer um que se mova pela estrada errada na hora errada. O pal\u00e1cio se torna uma c\u00e2mara de medo, rivalidade e autopreserva\u00e7\u00e3o, onde cada fac\u00e7\u00e3o calcula quem sobreviver\u00e1 \u00e0 queda e quem poder\u00e1 lucrar com ela antes que ela chegue. Marcus acredita que est\u00e1 defendendo o trono. Na verdade, ele est\u00e1 provando que o trono se tornou fraco demais para manter o reino que reivindica.",
          "Ent\u00e3o Elyanna \u00e9 levada.",
          "Por trinta anos, ela viveu na ilha como a \u00fanica vida Mariana que o antigo desastre n\u00e3o retornou. A irm\u00e3 perdida do Shen. Tia da Mai. Uma mulher que sobreviveu ao cativeiro, ao sil\u00eancio, ao perigo palaciano e ao longo ex\u00edlio de estar viva dentro de uma hist\u00f3ria que a escreveu como se foi. Quando o maquin\u00e1rio de Marcus a puxa para a cadeia de Cust\u00f3dia, a ilha ainda n\u00e3o entende o que levou. O Adrian sabe. O Ashbourne tamb\u00e9m. E uma vez que um sistema percebe o valor da pessoa que engoliu, o resgate torna-se mais do que Pessoal. Torna-se guerra pol\u00edtica.",
          "A guerra se espalha em camadas.",
          "Forte contra Pal\u00e1cio. Frota contra o sil\u00eancio. Fome contra a obedi\u00eancia. Provas contra a hist\u00f3ria oficial. Reivindica\u00e7\u00e3o continental contra o isolamento insular. Profecia contra as pessoas que tentaram possu\u00ed-la.",
          "Para alguns, a frota Mariana traz resgate. Para outros, invas\u00e3o. Para outros ainda, a prova de que a antiga profecia come\u00e7ou a ir al\u00e9m do controle humano. O Mai traz Navios, mas n\u00e3o Navios sozinhos. Ela traz a reivindica\u00e7\u00e3o de Marya, a mem\u00f3ria de Jian da frota afogada, a hist\u00f3ria n\u00e3o resolvida de Elyanna e a dura disciplina de um comandante que sabe que o desembarque muito cedo pode unir a ilha contra ela. A sua primeira campanha \u00e9 a conten\u00e7\u00e3o. A arma dela \u00e9 a press\u00e3o. O seu campo de batalha \u00e9 o pr\u00f3prio medo da ilha.",
          "Enquanto a frota espera, a ilha vira-se contra si mesma.",
          "Varric avan\u00e7a em dire\u00e7\u00e3o \u00e0 c\u00e2mara selada dentro da montanha \u2014 o lugar ligado \u00e0 cl\u00e1usula de custo removida da profecia p\u00fablica. O velho verso nunca foi apenas uma promessa. Era uma contabilidade. O que a montanha guardava n\u00e3o foi esquecido. Foi realizada. E agora as condi\u00e7\u00f5es que o mantiveram enterrado come\u00e7am a falhar.",
          "O mar est\u00e1 parado.",
          "A lua sangra prata.",
          "A montanha bebe vermelho.",
          "O cora\u00e7\u00e3o come\u00e7a a subir.",
          "Adrian torna-se mais perigoso porque se torna mais necess\u00e1rio. Ele n\u00e3o reivindica a regra, mas toda crise se inclina para ele: oferta, moral, Geografia, evid\u00eancia, lealdade, tempo e consequ\u00eancia. Marcus tem comando, mas Adrian tem estrutura. Marcus tem medo, mas Adrian tem pessoas que ainda escolhem. Marcus tem a cidade, mas n\u00e3o a confian\u00e7a da ilha.",
          "Quando a frota finalmente aterrissa, todas as alian\u00e7as tornam-se provis\u00f3rias.",
          "A autoridade n\u00e3o \u00e9 mais herdada de forma limpa, registrada com seguran\u00e7a ou imposta apenas por muros. Marya quer reconhecimento. Greyhook quer provas FORTES o suficiente para quebrar a mentira. Helena quer a verdade protegida dos homens que a enterrariam novamente. Varric quer a resposta da montanha. Marcus quer obedi\u00eancia de um reino que j\u00e1 est\u00e1 escapando de suas m\u00e3os.",
          "A guerra j\u00e1 n\u00e3o \u00e9 apenas para territ\u00f3rio.",
          "\u00c9 pelo direito de definir o que aconteceu, quem pode governar depois de Marcus, e se a ilha pode sobreviver \u00e0 verdade que foi constru\u00edda para evitar.",
          "O regime de Marcus n\u00e3o cai porque um ex\u00e9rcito o quebra de fora. Cai porque os sistemas que o mant\u00eam Unido come\u00e7am a tra\u00ed-lo por dentro. A multid\u00e3o do lado de fora de Mor Vallas j\u00e1 n\u00e3o se comporta como uma multid\u00e3o \u00e0 espera de comando. Tornou-se uma direc\u00e7\u00e3o.",
          "Ent\u00e3o a montanha se move.",
          "O que foi gerido em vez de Resolvido regressa como consequ\u00eancia. A hist\u00f3ria enterrada n\u00e3o chega como miseric\u00f3rdia. Chega como d\u00edvida apresentada para pagamento. A profecia n\u00e3o \u00e9 mais um verso controlado pela linguagem palaciana, mem\u00f3ria Varkan ou interpreta\u00e7\u00e3o continental. Tornou-se uma for\u00e7a que age sobre todos os que tentaram us\u00e1-la, suprimi-la ou sobreviv\u00ea-la.",
          "No final, o governo de Marcus entra em colapso. O isolamento da Ilha termina permanentemente. A posi\u00e7\u00e3o de Adrian torna-se imposs\u00edvel de negar. A chegada de Mai mudou a ilha para sempre. A sobreviv\u00eancia de Elyanna n\u00e3o \u00e9 mais uma ferida privada, mas um fato pol\u00edtico que liga a frota afogada, o continente e a hist\u00f3ria quebrada do trono.",
          "Mas o colapso n\u00e3o \u00e9 solu\u00e7\u00e3o.",
          "A ilha ainda n\u00e3o \u00e9 governada. A verdade veio \u00e0 tona, mas a autoridade n\u00e3o encontrou a sua forma final. O velho mundo quebrou. O novo ainda n\u00e3o aprendeu a ficar de p\u00e9.",
          "O acerto de contas j\u00e1 come\u00e7ou.",
          "Ainda n\u00e3o est\u00e1 completo."
        ],
        "wordCount": "Contagem de palavras: 120.000 palavras",
        "rights": "Direitos e consultas",
        "mapCaption": "Mapa da campanha ativa \u2014 Livro III",
        "coverAlt": "Capa de O que a montanha guardou",
        "mapAlt": "Mapa de O que a montanha guardou"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "A Quietude e o Ardor",
      "The Empire of Ledgers": "O Imp\u00e9rio dos Registros",
      "What the Mountain Kept": "O que a montanha guardou",
      "The Imperial Capital": "A capital imperial"
    }
  },
  "tr": {
    "meta": {
      "title": "Kaldera Taht\u0131 romanlar\u0131 | Politik sava\u015f fantazisi",
      "description": "Mustafa EL Ahwal\u2019\u0131n Kaldera Taht\u0131 romanlar\u0131n\u0131 ke\u015ffedin; seri, Sessizlik ve Yan\u0131\u015f ile ba\u015flayan politik sava\u015f fantazisi el yazmalar\u0131d\u0131r."
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "Romanlar"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "Bask\u0131, miras ve kurumsal \u00e7\u00f6k\u00fc\u015f \u00fczerine \u00fc\u00e7 kitap: ordular y\u00fcr\u00fcmeden \u00e7ok \u00f6nce g\u00fcc\u00fcn konseyler, defterler ve g\u00f6m\u00fcl\u00fc me\u015fruiyet \u00fczerinden ilerledi\u011fi se\u00e7kin bir politik sava\u015f fantazisi."
      }
    ],
    "books": [
      {
        "ordinal": "Kaldera Taht\u0131 birinci kitap",
        "title": "Sessizlik ve Yan\u0131\u015f",
        "paragraphs": [
          "Ada, halk\u0131n\u0131n hat\u0131rlamas\u0131na izin verilen \u015feyleri kontrol ederek hayatta kald\u0131.",
          "Otuz y\u0131l boyunca, volkanik Aurelia krall\u0131\u011f\u0131 iki tehlike aras\u0131nda ya\u015fad\u0131: \u00fcst\u00fcndeki da\u011f ve onu anakaradan ay\u0131ran deniz. Ba\u015fkenti Mor Vallas, hukuk, kay\u0131t, rit\u00fcel ve ge\u00e7mi\u015fin \u00f6zenle korunmu\u015f versiyonlar\u0131 arac\u0131l\u0131\u011f\u0131yla y\u00f6netir. Resmi kehanet k\u0131salt\u0131ld\u0131. Eski ayetler g\u00f6m\u00fcld\u00fc. \u00d6l\u00fcler, yaln\u0131zca g\u00fc\u00e7 onlar\u0131n isimlendirilmesine izin verdi\u011finde isimlendirilir. Bir kraliyet tarihi kanun haline getirildi ve bir taht sessizlikle korundu.",
          "Ama deniz durgunla\u015ft\u0131.",
          "Gelgit yok. Ak\u0131nt\u0131 yok. R\u00fczgar yok. \u00d6l\u00fc bal\u0131klar k\u0131y\u0131ya vuruyor. Da\u011f farkl\u0131 nefes almaya ba\u015flar. Pazarlarda, ya\u015fl\u0131 kad\u0131nlar rahiplerin konu\u015fmay\u0131 b\u0131rakt\u0131\u011f\u0131 sat\u0131rlar\u0131 hat\u0131rlar. Kayal\u0131klarda, Varkanlar vadesi gelen bir bor\u00e7la ayn\u0131 i\u015faretleri okurlar.",
          "K\u0131y\u0131 kasabas\u0131 Tyrellos'ta kraliyet kan\u0131ndan bir demirci olan Adrian, saray hikayesinin d\u0131\u015f\u0131nda ya\u015famaya \u00e7al\u0131\u015farak y\u0131llar\u0131n\u0131 harcad\u0131. Demirhaneyi avluya, \u00e7al\u0131\u015fmay\u0131 mirasa, \u00fct\u00fcy\u00fc zehirlenmi\u015f avlu tiyatrosuna tercih etti. Taht, sancak, takip\u00e7i istemiyor. Sadece d\u00fcr\u00fcst emek ve sahiplenilmeden faydal\u0131 kalma hakk\u0131.",
          "Sonra bir pazar kavgas\u0131 her \u015feyi de\u011fi\u015ftirir.",
          "Adrian, f\u0131r\u0131nc\u0131 Greger ve kasap Tomas gen\u00e7 bir kad\u0131n\u0131 \u015fiddetten korudu\u011funda, yasa onlar\u0131 \u00f6d\u00fcllendirmez. Onlar\u0131 zincire vurur. Kalabal\u0131k cesareti g\u00f6r\u00fcr; ta\u00e7 d\u00fczensizli\u011fi g\u00f6r\u00fcr. Adrian'a kan\u0131 y\u00fcz\u00fcnden \u00f6zg\u00fcrl\u00fck teklif edilir ve arkada\u015flar\u0131n\u0131 geride b\u0131rakmay\u0131 reddeder. Bu se\u00e7im herhangi bir resmi emirden daha h\u0131zl\u0131 hareket eder. Saray bunu duydu\u011funda, Adrian art\u0131k sadece bir demirci de\u011fil. Mahkemenin kontrol edemeyece\u011fi bir hikaye haline geldi.",
          "Kral Aurelius hikayelerin tehlikesini anlar. Ya\u015fl\u0131, yorgun ve hayatta kalmay\u0131 farkl\u0131 \u015fekilde \u00f6l\u00e7en dan\u0131\u015fmanlarla \u00e7evrili olarak, Aurelia'n\u0131n zaten \u00e7atlayan temellere dayand\u0131\u011f\u0131n\u0131 biliyor: de\u011fi\u015ftirilmi\u015f kehanet, Varkan bask\u0131nlar\u0131, ba\u015far\u0131s\u0131z malzemeler, bask\u0131 alt\u0131nda bir hazine ve itaatin me\u015fruiyetle ayn\u0131 oldu\u011funa inanan bir prens. Marcus zeki, yaral\u0131, g\u00f6r\u00fclmeye a\u00e7 ve performans\u0131 kuralla kar\u0131\u015ft\u0131rmaya giderek daha istekli. Ashbourne'un dikkatli eli alt\u0131nda, g\u00fcc\u00fcn sahnelenebilece\u011fini, kaydedilebilece\u011fini, tekrarlanabilece\u011fini ve ka\u00e7\u0131n\u0131lmaz g\u00f6r\u00fcnmesini sa\u011flayabilece\u011fini \u00f6\u011frenir.",
          "\u00d6l\u00fc bir denizin \u00fczerindeki g\u00fcney kalesi Greyhook'ta Adrian'\u0131n bir ceza vermesi gerekiyor. Bunun yerine, zay\u0131fl\u0131klarla dolu bir duvar, al\u0131\u015fkanl\u0131kla hayatta kalan askerler ve zaten mente\u015felerden, kilitlerden, devriye bo\u015fluklar\u0131ndan, defterlerden, yiyecek depolar\u0131ndan ve erkeklerin bir krall\u0131\u011f\u0131 sessizce k\u0131rmak istediklerinde kulland\u0131klar\u0131 g\u00f6r\u00fcnmeyen yollardan ge\u00e7en bir sava\u015f bulur. Varkanlar sald\u0131rd\u0131\u011f\u0131nda, Adrian duvar\u0131 bir prens olarak de\u011fil, bask\u0131y\u0131 anlayan bir adam olarak tutar: nerede topland\u0131\u011f\u0131, nerede k\u0131r\u0131ld\u0131\u011f\u0131 ve \u00e7\u00f6k\u00fc\u015f ba\u015flamadan \u00f6nce neyin g\u00fc\u00e7lendirilmesi gerekti\u011fi.",
          "Varkanlar uzak bir bat\u0131l inan\u00e7 de\u011fil. Gerekti\u011finde organize, sab\u0131rl\u0131 ve ac\u0131mas\u0131zd\u0131rlar. Volkanik kayal\u0131klarda ya\u015fl\u0131 krallar ve h\u0131rsl\u0131 karde\u015fler a\u00e7l\u0131\u011fa kar\u015f\u0131 kehaneti, stratejiye kar\u015f\u0131 intikam\u0131 tartarlar. Sadece k\u00f6ylere bask\u0131n yapm\u0131yorlar. Kesinli\u011fe sald\u0131r\u0131rlar. Tah\u0131l, tekneler, kay\u0131tlar, devriye d\u00fczenleri ve korku silah haline gelir. Koridor \u00fczerindeki kontrolleri \u2014 ova ve da\u011f aras\u0131ndaki dar bo\u011faz \u2014 co\u011frafyay\u0131 g\u00fcce d\u00f6n\u00fc\u015ft\u00fcr\u00fcr ve buradan ge\u00e7en her hareketin bir maliyeti vard\u0131r.",
          "Bask\u0131nlar yay\u0131l\u0131rken ve adan\u0131n k\u0131tl\u0131\u011f\u0131 derinle\u015firken, Adrian s\u00fcrg\u00fcnden komutaya \u00e7ekilir. Otorite iddias\u0131nda bulunmaz; ba\u015fkalar\u0131 ona g\u00fcvenmeye ba\u015flar \u00e7\u00fcnk\u00fc o, tehlikenin yap\u0131s\u0131n\u0131 ba\u015fkas\u0131 ona isim vermeden \u00f6nce g\u00f6r\u00fcr. Greger \u015fakalar\u0131 harekete, dikkat da\u011f\u0131tmaya ve hayatta kalmaya d\u00f6n\u00fc\u015ft\u00fcr\u00fcr. Tomas, koruman\u0131n maliyetini tam olarak bilen bir adam\u0131n sert disiplinini getiriyor. Birlikte, saray\u0131n kolayca tan\u0131mlayamayaca\u011f\u0131 bir \u015fey haline gelirler: isyanc\u0131lar, sad\u0131klar, bir tac\u0131n askerleri de\u011fil, resmi sistemin ba\u015far\u0131s\u0131z oldu\u011fu yerlerde hareket eden insanlar.",
          "Sonra Kral Aurelius \u00f6ld\u00fcr\u00fcl\u00fcr.",
          "Keder ger\u00e7e\u011fe d\u00f6n\u00fc\u015fmeden \u00f6nce Marcus geceyi resmi bir hesaba d\u00f6n\u00fc\u015ft\u00fcr\u00fcr. Bedenler ancak yeni krala hizmet ettiklerinde kan\u0131t haline gelirler. G\u00f6rg\u00fc tan\u0131klar\u0131 sessizli\u011fe g\u00f6m\u00fcl\u00fcr. Kay\u0131tlar m\u00fch\u00fcrlenir, de\u011fi\u015ftirilir veya yeniden y\u00f6nlendirilir. Mahkemenin anlad\u0131\u011f\u0131ndan daha so\u011fuk ve keskin olan Helena, ger\u00e7ek olan\u0131 kan\u0131tlanabilecek olandan ay\u0131rmaya ba\u015flar. Livia, do\u011fru anahtar\u0131 sa\u011f eline koymak i\u00e7in her \u015feyi riske atar. Varyn, bir zamanlar hizmet etti\u011fi yasalara kar\u015f\u0131 sadakati \u00f6l\u00e7er. Ve krall\u0131k nefes alamadan ta\u00e7land\u0131r\u0131lan Marcus, korkunun ne kadar \u00e7abuk y\u00f6netsel hale getirilebilece\u011fini \u00f6\u011frenir.",
          "Yemek kald\u0131ra\u00e7 olur. Hareket izin olur. Prosed\u00fcr bir b\u0131\u00e7ak haline gelir.",
          "Bast\u0131r\u0131lm\u0131\u015f kehanet saray kontrol\u00fcn\u00fcn \u00f6tesine yay\u0131lmaya ba\u015flad\u0131\u011f\u0131nda, Aurelia art\u0131k bat\u0131l inan\u00e7 \u00fczerine tart\u0131\u015fm\u0131yor. Me\u015fruiyet \u00fczerine tart\u0131\u015f\u0131yor. Da\u011f kurtarma s\u00f6z\u00fc vermedi. Eski kelimeler asla g\u00fcvende de\u011fildi. Saray\u0131n kehanetten \u00e7\u0131kard\u0131\u011f\u0131 \u015fey, adan\u0131n hat\u0131rlamaya en \u00e7ok ihtiya\u00e7 duydu\u011fu \u015fey olabilir.",
          "Sava\u015f ilan edilmeyi beklemeden toplan\u0131r: kayal\u0131klara kar\u015f\u0131 saray, sicile kar\u015f\u0131 ta\u00e7, itaate kar\u015f\u0131 a\u00e7l\u0131k, kanuna damgalanm\u0131\u015f versiyona kar\u015f\u0131 haf\u0131za. Marcus hala Mor Vallas'\u0131 elinde tutuyor, ancak kap\u0131lar\u0131n\u0131n \u00f6tesindeki krall\u0131k art\u0131k onlar\u0131 elinde tuttu\u011fundan emin de\u011fil. Adrian, hi\u00e7bir hapishanenin tam olarak kontrol edemeyece\u011fi bir sorun haline geldi. Koridor yakla\u015fan sava\u015f\u0131n bo\u011faz\u0131 oldu.",
          "Ve denizin \u00e7ok \u00f6tesinde, Aurelia'n\u0131n kay\u0131tlar\u0131na g\u00f6md\u00fc\u011f\u00fc yara iyile\u015fmedi. Adan\u0131n volkanik k\u0131y\u0131lar\u0131na \u00e7arpan filonun felakete d\u00f6n\u00fc\u015fmesinden otuz y\u0131l sonra, suyun \u00f6tesindeki sessizlik cevap vermeye ba\u015fl\u0131yor.",
          "Ufukta bir filo belirir.",
          "Ada hen\u00fcz neyin geldi\u011fini anlam\u0131yor."
        ],
        "wordCount": "Kelime say\u0131s\u0131: 115.000 kelime",
        "rights": "Haklar ve ba\u015fvurular",
        "mapCaption": "Operasyon haritas\u0131 \u2014 Kitap I",
        "coverAlt": "Kapak: Sessizlik ve Yan\u0131\u015f",
        "mapAlt": "Harita: Sessizlik ve Yan\u0131\u015f"
      },
      {
        "ordinal": "Kaldera Taht\u0131 ikinci kitap",
        "title": "Defterlerin \u0130mparatorlu\u011fu",
        "paragraphs": [
          "Denizin kar\u015f\u0131s\u0131nda, sava\u015f gemiler hareket etmeden \u00f6nce ba\u015flar.",
          "Otuz y\u0131l \u00f6nce, deniz iki y\u00fcz Maryan gemisini yuttu.",
          "Borcu yutmad\u0131.",
          "Marya'n\u0131n liman ba\u015fkenti Kaish\u014d'da bo\u015f r\u0131ht\u0131mlar \u015fehrin mimarisinin bir par\u00e7as\u0131 haline geldi. Kederin bir zamanlar durdu\u011fu yerde tersaneler y\u00fckselir. Yeni g\u00f6vdeler \u00e7eki\u00e7, ip ve rit\u00fcel disiplini alt\u0131nda \u015fekillenir. Kral Shen, sadece bir filoyu de\u011fil, ayn\u0131 zamanda Marya'n\u0131n deniz \u00fczerindeki hakimiyetini bozan volkanik adaya geri d\u00f6nme hakk\u0131n\u0131 yeniden in\u015fa etmek i\u00e7in otuz y\u0131l harcad\u0131 ve belki de ondan asla g\u00f6memedi\u011fi tek ismi ald\u0131: Elyanna, k\u0131z karde\u015fi, suyun \u00f6tesinde kayboldu ve Marya'n\u0131n ge\u00e7emedi\u011fi sessizli\u011fin i\u00e7inde hapsoldu.",
          "\u015eimdi filo neredeyse haz\u0131r.",
          "Ancak gemiler sadece kederden do\u011fmaz. Sava\u015f, anakarada \u00f6z\u00fcr dilemeden hareket eden kereste, demir, ip, korunmu\u015f g\u0131da, vas\u0131fl\u0131 i\u015fg\u00fcc\u00fc, imzalar, izin ve alt\u0131na ihtiya\u00e7 duyar. Bunun i\u00e7in Marya'n\u0131n Darya'ya ihtiyac\u0131 var.",
          "Prenses Mai g\u00fcneye, g\u00fcc\u00fcn balkonlardan ba\u011f\u0131rmad\u0131\u011f\u0131 veya pankartlar\u0131n alt\u0131nda y\u00fcr\u00fcmedi\u011fi Darya'n\u0131n i\u00e7 ba\u015fkenti Mehrakan'a gidiyor. M\u00fch\u00fcrlenir, dosyalan\u0131r, tan\u0131k olunur, y\u00f6nlendirilir, geciktirilir, yetkilendirilir ve uygulanabilir hale getirilir. Darya'da kaydedilenler hakikate d\u00f6n\u00fc\u015f\u00fcr.",
          "Geciken \u015fey kaybolmaya ba\u015flar.",
          "Mai'nin misyonu sadece g\u00f6r\u00fcn\u00fc\u015fte basittir: Darya'n\u0131n yard\u0131m\u0131 m\u00fclkiyete d\u00f6n\u00fc\u015ft\u00fcrmesine izin vermeden Marya'n\u0131n denize d\u00f6n\u00fc\u015f\u00fcn\u00fc h\u0131zland\u0131racak finansman\u0131 sa\u011flamak. Zay\u0131f g\u00f6r\u00fcnmeden sormal\u0131, komutadan vazge\u00e7meden m\u00fczakere etmeli ve zafer a\u015fa\u011f\u0131lanmas\u0131 olarak adland\u0131rmak i\u00e7in evde bekleyen adamlardan kurtulacak kadar g\u00fc\u00e7l\u00fc \u015fartlarla geri d\u00f6nmelidir.",
          "General Kaito da o adamlardan biri. Doktrini iyile\u015fmeye tercih eden adamlar\u0131n yolunda so\u011fuk, disiplinli ve tehlikeli, filonun ba\u011f\u0131ml\u0131l\u0131kla de\u011fil, g\u00fc\u00e7le geri d\u00f6nmesi gerekti\u011fine inan\u0131yor. Mai ba\u015far\u0131l\u0131 olursa, ba\u015far\u0131 sunumunu adland\u0131racakt\u0131r. Ba\u015far\u0131s\u0131z olursa, ba\u015far\u0131s\u0131zl\u0131\u011fa ka\u00e7\u0131n\u0131lmaz diyecektir. Yan\u0131nda zarif, g\u00f6zlemci ve sessizce zehirli olan Akira'y\u0131 hareket ettirir \u2014 itibarlar\u0131n onlar\u0131 savunmak i\u00e7in ger\u00e7ekler gelmeden \u00e7ok \u00f6nce yaralanabilece\u011fini anlayan bir kad\u0131n.",
          "Mehrakan'a giden yol ilk sava\u015f alan\u0131 olur.",
          "\u00d6l\u00fc bir muhaf\u0131z. Kaybolmu\u015f bir folyo. Kanyonda bir kaya d\u00fc\u015fmesi. Kay\u0131tlar de\u011fi\u015ftirildi. Yaln\u0131zca duyduklar\u0131n\u0131 tekrarlad\u0131klar\u0131na inanan yolcular endi\u015felerini f\u0131s\u0131ldad\u0131. Mai, kendisine yap\u0131lan sald\u0131r\u0131n\u0131n v\u00fccudunu durdurmak i\u00e7in tasarlanmad\u0131\u011f\u0131n\u0131 \u00e7abucak \u00f6\u011frenir. Zaten yorumlanm\u0131\u015f olarak gelmesini sa\u011flamak i\u00e7in tasarlanm\u0131\u015ft\u0131r.",
          "Mehrakan'da Prenses Azade ayn\u0131 sava\u015f\u0131 defterin di\u011fer taraf\u0131ndan g\u00f6r\u00fcr. Kesin, \u015fiddetli ve politik olarak kafese kapat\u0131lm\u0131\u015f olarak, tuza\u011f\u0131n zaten in\u015fa edildi\u011fini kimse anlamadan \u00f6nce m\u00fch\u00fcrler, r\u00f6le zincirleri ve belge s\u0131n\u0131fland\u0131rmalar\u0131ndaki usuls\u00fczl\u00fckleri okur. Mahkemesinin Marya'ya ne sunabilece\u011fini biliyor. Ayr\u0131ca Arvand gibi adamlar\u0131n teklifin i\u00e7inde ne saklamaya \u00e7al\u0131\u015facaklar\u0131n\u0131 da biliyor.",
          "Azadeh'in kay\u0131npederi olan ancak sadakatle de\u011fil, Arvand, hi\u00e7bir zaman kendisine ait olmayan odalardan g\u00fc\u00e7 mekanizmas\u0131n\u0131 incelemek i\u00e7in y\u0131llar\u0131n\u0131 harcad\u0131. Sab\u0131rl\u0131, k\u00fcsk\u00fcn, zarif ve ac\u0131mas\u0131zd\u0131r. Babak ile \u2014 yumu\u015fak elli bor\u00e7lar, katipler, koridorlar ve kirli i\u015fler operat\u00f6r\u00fc \u2014 prosed\u00fcr\u00fc bir silaha d\u00f6n\u00fc\u015ft\u00fcr\u00fcr. Ordulara ihtiya\u00e7lar\u0131 yok. Y\u00f6nlendirme fi\u015fleri, m\u00fch\u00fcr odalar\u0131, yorgun tan\u0131klar, \u00fccretli ko\u015fucular, yanl\u0131\u015f su\u00e7lamalar ve bir isim s\u00f6ylenmeden \u00f6nce \u00f6ld\u00fcrmeye istekli adamlar var.",
          "Antla\u015fma m\u00fczakereleri bir maddeler sava\u015f\u0131na d\u00f6n\u00fc\u015f\u00fcr.",
          "G\u00f6zlemci haklar\u0131. Ek kapsam. S\u00fcre. \u00c7\u00f6z\u00fcm. Y\u00f6netim devri. Her ifadenin gizli bir kenar\u0131 vard\u0131r. Her taviz gelecekteki bir zincir haline gelebilir. Masan\u0131n kar\u015f\u0131s\u0131nda, Mai ve Azadeh isteksiz m\u00fcttefikler haline gelir, daha sonra daha keskin ve daha de\u011ferli bir \u015fey olur: egemenli\u011fin her seferinde makul bir c\u00fcmle kaybedilebilece\u011fini anlayan iki kad\u0131n.",
          "Mai anla\u015fmay\u0131 kazand\u0131 ama belgeyi kazanmak, anlam\u0131n\u0131 kazanmakla ayn\u0131 \u015fey de\u011fil.",
          "Mehrakan'dan ayr\u0131lmadan \u00f6nce antla\u015fma kan ak\u0131t\u0131r. Duman bir kalk\u0131\u015f alan\u0131n\u0131 k\u0131rar. Atlar pani\u011fe kap\u0131l\u0131r. G\u00fcm\u00fc\u015f ekilir. Sahte bir su\u00e7lama yap\u0131l\u0131r. Bir tan\u0131k konu\u015fmaya ba\u015flar ve bir ok g\u00f6\u011fs\u00fcndeki c\u00fcmleyi keser. Anla\u015fma art\u0131k yeterince ger\u00e7ek, insanlar etraf\u0131ndakileri \u00f6ld\u00fcrmeye istekli.",
          "Mai, Daryan'\u0131n finansman\u0131, s\u0131n\u0131rl\u0131 \u015fartlar\u0131 ve kanla yaz\u0131lm\u0131\u015f kan\u0131tlarla Kaish\u014d'ya d\u00f6ner. Yine de Kaito en tehlikeli arg\u00fcmanla bekliyor: ba\u015far\u0131s\u0131z oldu\u011fundan de\u011fil, sava\u015fmak zorunda oldu\u011fu \u015feyin Darya'n\u0131n niyetini kan\u0131tlad\u0131\u011f\u0131ndan. Konseyde, Mai sadece imzalad\u0131\u011f\u0131 \u015feyi de\u011fil, ayn\u0131 zamanda filonun restorasyonunun onu in\u015fa eden insanlar i\u00e7in ne anlama gelece\u011fini de savunmal\u0131d\u0131r.",
          "Tersaneler hareket eder. Kereste gelir. Kredi ak\u0131yor. G\u00fcney \u00e7er\u00e7evesi uyan\u0131yor. Liman, kedere i\u015fle cevap vermeye ba\u015flar.",
          "Ama Arvand ve Babak durmaz. Akira durmaz. Sava\u015f, anla\u015fma tablosundan uygulamaya ge\u00e7er: tah\u0131l onaylar\u0131, ip gecikmeleri, tefti\u015f tetikleyicileri, m\u00fcrettebat kadrolar\u0131, sertifikasyon kurullar\u0131 ve bir filonun bir s\u00f6zden daha fazlas\u0131 haline geldi\u011fi dar zamanlama. Ama\u00e7lar\u0131 art\u0131k sadece restorasyonu engellemek de\u011fil. S\u0131ralamay\u0131 zay\u0131flatmak, komuta omurgas\u0131n\u0131 inceltmek ve her ba\u015far\u0131n\u0131n hasar ta\u015f\u0131mas\u0131n\u0131 sa\u011flamakt\u0131r.",
          "Mai yine de ayr\u0131lmaya zorlar.",
          "Kampanyas\u0131 pervas\u0131z bir istila de\u011fil. Bu bask\u0131d\u0131r. Ge\u00e7i\u015fin zamanlamas\u0131n\u0131 kontrol etmeli, filoyu sabotajdan korumal\u0131 ve a\u00e7\u0131k sava\u015f ba\u015flamadan \u00f6nce aday\u0131 bo\u011fmaya haz\u0131rlanmal\u0131d\u0131r. Marya hen\u00fcz sald\u0131ramazsa, Mai ilk asker inmeden \u00f6nce adaya geri d\u00f6n\u00fc\u015f\u00fc hissettirecektir.",
          "Maryan filosunun restore edilmi\u015f bedeniyle d\u00f6rt kraliyet komuta gemisi yelken a\u00e7\u0131yor. Otuz y\u0131l \u00f6nce felaketten kurtulan tek denizci olan Jian, onu son tan\u0131k yapan sulara geri d\u00f6ner. Mai, arkas\u0131ndaki anakaran\u0131n, yoklu\u011fu f\u0131rsat olarak anlayan insanlar taraf\u0131ndan hala itiraz edildi\u011fini bilerek, ge\u00e7i\u015fi ileriye ta\u015f\u0131r.",
          "Ve filo haberci eri\u015fiminin \u00f6tesine ge\u00e7erken, anakara e\u011filir.",
          "Mehrakan'da Arvand, yasan\u0131n do\u011fru bir \u015fekilde ele al\u0131nd\u0131\u011f\u0131nda, i\u00e7eriden bir krall\u0131\u011f\u0131n yerini alsa bile d\u00fczen gibi g\u00f6r\u00fcnebilece\u011fini bilen bir adam\u0131n sakin sabr\u0131yla bir acil durum in\u015fa eder. Bahram k\u0131s\u0131tl\u0131, Azade hapsolmu\u015f. Arash'a komplo kuruldu. Giv, duvarlar\u0131n arkas\u0131ndan dinler. Makine devam ediyor \u2014 ama ba\u015fka bir elin alt\u0131nda.",
          "Kaish\u014d'da, gemiler denizdeyken Kaito menzilini geni\u015fletir.",
          "Filo nihayet kederin ge\u00e7emeyece\u011fi mesafeyi ge\u00e7ti.",
          "Volkanik ada ufukta belirir: karanl\u0131k, aktif, kay\u0131ts\u0131z.",
          "\u0130ni\u015f hen\u00fcz ger\u00e7ekle\u015fmedi.",
          "Ada geldiklerini bilmiyor."
        ],
        "wordCount": "Kelime say\u0131s\u0131: yakla\u015f\u0131k 112.000 kelime",
        "rights": "Haklar ve ba\u015fvurular",
        "mapCaption": "Stratejik planlama haritas\u0131 \u2014 Kitap II",
        "coverAlt": "Kapak: Defterlerin \u0130mparatorlu\u011fu",
        "mapAlt": "Harita: Defterlerin \u0130mparatorlu\u011fu"
      },
      {
        "ordinal": "Kaldera Taht\u0131 \u00fc\u00e7\u00fcnc\u00fc kitap",
        "title": "Da\u011f\u0131n Saklad\u0131\u011f\u0131",
        "paragraphs": [
          "Deniz art\u0131k geciken \u015feyi ay\u0131rm\u0131yor.",
          "Maryan filosu \u015fafakta gelir.",
          "Otuz y\u0131l boyunca, volkanik ada anakaran\u0131n hat\u0131ra oldu\u011funa inan\u0131yordu: bo\u011fulmu\u015f gemiler, \u00f6l\u00fc askerler, kay\u0131p isimler ve saray dilinin alt\u0131na g\u00fcvenli bir \u015fekilde g\u00f6m\u00fclm\u00fc\u015f bir ge\u00e7mi\u015f. \u015eimdi g\u00fcney ufku yelkenlerle dolu. Eski mesafe ba\u015far\u0131s\u0131z oldu. Suyun \u00f6tesindeki yara; g\u00f6vdeler, komutanlar, tan\u0131klar ve geri d\u00f6nmeye haz\u0131rlanan bir nesli harcayan bir krall\u0131\u011f\u0131n a\u011f\u0131rl\u0131\u011f\u0131yla geri d\u00f6nd\u00fc.",
          "Marya geri d\u00f6nd\u00fc.",
          "Ama Mai inmez.",
          "Bu ilk \u015foktur. Filo, sessizli\u011fini bask\u0131ya d\u00f6n\u00fc\u015ft\u00fcrerek a\u00e7\u0131k denizde g\u00f6r\u00fcn\u00fcr ve tevkif edilir. Her g\u00f6zetleme kulesi onu g\u00f6r\u00fcr. Her garnizon komutan\u0131 bunu sayar. Adadaki her grup, ilk Maryan askeri k\u0131y\u0131ya dokunmadan \u00f6nce hareket etmeye ba\u015flar. Marcus'un rejimi hen\u00fcz inmemi\u015f olanla sava\u015famaz, bu y\u00fczden hala ula\u015fabilece\u011fi \u015feyleri s\u0131k\u0131la\u015ft\u0131r\u0131r: yollar, yiyecek, kontrol noktalar\u0131, kay\u0131tlar, mahkumlar, s\u00f6ylentiler ve korku.",
          "Filonun geli\u015fi adan\u0131n krizini bitirmiyor.",
          "Ortaya \u00e7\u0131kar\u0131r.",
          "Greyhook'ta Adrian, s\u0131\u011f\u0131naktan daha fazlas\u0131 haline gelen bir kale tutar. Bir zamanlar g\u00fc\u00e7ten sadece uzak durmak isteyen kraliyet kan\u0131ndan bir demirci, \u015fimdi adan\u0131n Mor Vallas'\u0131n d\u0131\u015f\u0131nda hareket edebilen ilk k\u0131r\u0131lgan yap\u0131s\u0131n\u0131 kontrol ediyor. Rhia, Livia, Rorik ve \u00e7evresindeki k\u0131y\u0131 temaslar\u0131yla Greyhook bir dinleme noktas\u0131, bir direni\u015f h\u00fccresi ve Marcus'un s\u0131n\u0131fland\u0131ramayaca\u011f\u0131 bir d\u00fczenin ba\u015flang\u0131c\u0131 olur. Oradan, Adrian bir zamanlar demir okudu\u011fu gibi aday\u0131 okur: bas\u0131n\u00e7, k\u0131r\u0131lma, y\u00fck, ba\u015far\u0131s\u0131zl\u0131k ve \u00e7\u00f6k\u00fc\u015f\u00fcn kald\u0131raca d\u00f6n\u00fc\u015ft\u00fcr\u00fclebilece\u011fi tam nokta.",
          "Tahta oturmaz.",
          "Bu y\u00fczden insanlar ona g\u00fcvenmeye ba\u015flar.",
          "Yan\u0131nda K\u0131\u015f H\u00fccreleri'nden ele ge\u00e7irilen belgeler var \u2014 Marcus'un Kral Aurelius'un \u00f6l\u00fcm\u00fcn\u00fcn resmi hesab\u0131n\u0131 uydurdu\u011funun kan\u0131t\u0131. Kan\u0131t var. Ancak kan\u0131t tek ba\u015f\u0131na h\u00fck\u00fcm veremez. Tan\u0131klara ihtiyac\u0131 var. Korunmaya ihtiyac\u0131 var. Ortaya koydu\u011fu ger\u00e7ekle ba\u015f edebilecek kadar g\u00fc\u00e7l\u00fc bir siyasi yap\u0131ya ihtiyac\u0131 var.",
          "Mor Vallas'\u0131n i\u00e7inde Helena kendi gizli ar\u015fivini korur: de\u011fi\u015ftirilmi\u015f kay\u0131tlar, sahte m\u00fch\u00fcrler, kontroll\u00fc ard\u0131ll\u0131k ve Marcus'un y\u00f6netiminin dayand\u0131\u011f\u0131 \u00fcretilmi\u015f me\u015fruiyet. Marcus'un ne yapmad\u0131\u011f\u0131n\u0131 anlar: d\u00fczenlenmi\u015f ger\u00e7ek \u00fczerine in\u015fa edilmi\u015f bir taht, yaln\u0131zca d\u00fc\u015fmanlar ona sald\u0131rd\u0131\u011f\u0131nda \u00e7\u00f6kmez. Kay\u0131t art\u0131k yalan\u0131 ta\u015f\u0131yamad\u0131\u011f\u0131nda \u00e7\u00f6ker.",
          "Marcus her tehdide daha fazla kontrolle cevap verir.",
          "Kontrol noktalar\u0131 \u00e7o\u011fal\u0131r. Yemek izin haline gelir. Hareket \u015f\u00fcpheye d\u00f6n\u00fc\u015f\u00fcr. G\u00f6zalt\u0131 zincirleri yanl\u0131\u015f saatte yanl\u0131\u015f yoldan ge\u00e7en herkesi yutar. Saray, her fraksiyonun d\u00fc\u015f\u00fc\u015ften kimin hayatta kalaca\u011f\u0131n\u0131 ve gelmeden \u00f6nce bundan kimin kazan\u00e7 sa\u011flayabilece\u011fini hesaplad\u0131\u011f\u0131 bir korku, rekabet ve kendini koruma odas\u0131 haline gelir. Marcus taht\u0131 savundu\u011funa inan\u0131yor. Ger\u00e7ekte, taht\u0131n iddia etti\u011fi krall\u0131\u011f\u0131 elinde tutamayacak kadar zay\u0131flad\u0131\u011f\u0131n\u0131 kan\u0131tl\u0131yor.",
          "Sonra Elyanna al\u0131n\u0131r.",
          "Otuz y\u0131l boyunca, eski felaketin geri d\u00f6nmedi\u011fi Maryan hayat\u0131 olarak adada ya\u015fad\u0131. Shen'in kay\u0131p k\u0131z karde\u015fi. Mai'nin teyzesi. Esaretten, sessizlikten, saray tehlikesinden ve onu gitmi\u015f olarak yazan bir tarihin i\u00e7inde hayatta olman\u0131n uzun s\u00fcrg\u00fcn\u00fcnden kurtulan bir kad\u0131n. Marcus'un makinesi onu g\u00f6zalt\u0131 zincirine \u00e7ekti\u011finde, ada hen\u00fcz ne ald\u0131\u011f\u0131n\u0131 anlam\u0131yor. Adrian biliyor. Ashbourne da biliyor. Ve bir sistem yuttu\u011fu ki\u015finin de\u011ferini fark etti\u011finde, kurtarma ki\u015fisel olmaktan \u00e7ok daha fazlas\u0131 haline gelir. Siyasi sava\u015fa d\u00f6n\u00fc\u015f\u00fcr.",
          "Sava\u015f katman katman yay\u0131l\u0131yor.",
          "Saraya kar\u015f\u0131 kale. Sessizli\u011fe kar\u015f\u0131 donanma. \u0130taate kar\u015f\u0131 a\u00e7l\u0131k. Resmi tarihe kar\u015f\u0131 kan\u0131tlar. Ada izolasyonuna kar\u015f\u0131 anakara talebi. Ona sahip olmaya \u00e7al\u0131\u015fan insanlara kar\u015f\u0131 kehanet.",
          "Maryan filosu baz\u0131lar\u0131na kurtarma getirir. Di\u011ferleri i\u00e7in, istila. Yine de di\u011ferleri i\u00e7in, eski kehanetin insan kontrol\u00fcn\u00fcn \u00f6tesine ge\u00e7meye ba\u015flad\u0131\u011f\u0131n\u0131n kan\u0131t\u0131. Mai gemileri getirir, ancak gemileri tek ba\u015f\u0131na getirmez. Marya'n\u0131n iddias\u0131n\u0131, Jian'\u0131n bo\u011fulan filoyu, Elyanna'n\u0131n \u00e7\u00f6z\u00fclmemi\u015f tarihini ve \u00e7ok erken ini\u015fin aday\u0131 ona kar\u015f\u0131 birle\u015ftirebilece\u011fini bilen bir komutan\u0131n sert disiplinini getiriyor. \u0130lk kampanyas\u0131 k\u0131s\u0131tlamad\u0131r. Silah\u0131 bask\u0131d\u0131r. Sava\u015f alan\u0131 adan\u0131n kendi korkusudur.",
          "Filo beklerken ada kendi kendine d\u00f6ner.",
          "Varric, da\u011f\u0131n i\u00e7indeki m\u00fch\u00fcrl\u00fc odaya do\u011fru ilerler \u2014 kamu kehanetinden \u00e7\u0131kar\u0131lan maliyet maddesine ba\u011fl\u0131 yer. Eski ayet asla sadece bir s\u00f6z de\u011fildi. Bu bir muhasebeydi. Da\u011f\u0131n saklad\u0131\u011f\u0131 \u015fey unutulmad\u0131. Tutuldu. Ve \u015fimdi onu g\u00f6m\u00fcl\u00fc tutan ko\u015fullar ba\u015far\u0131s\u0131z olmaya ba\u015fl\u0131yor.",
          "Deniz durgun.",
          "Ay g\u00fcm\u00fc\u015f kan\u0131yor.",
          "Da\u011f k\u0131rm\u0131z\u0131 i\u00e7er.",
          "Kalp y\u00fckselmeye ba\u015flar.",
          "Adrian daha gerekli hale geldi\u011fi i\u00e7in daha tehlikeli hale gelir. Kural iddia etmez, ancak her kriz ona do\u011fru e\u011filir: arz, moral, co\u011frafya, kan\u0131t, sadakat, zamanlama ve sonu\u00e7. Marcus komutaya sahip, ama Adrian'\u0131n bir yap\u0131s\u0131 var. Marcus'un korkusu var ama Adrian'\u0131n hala se\u00e7im yapan insanlar\u0131 var. \u015eehir Marcus'ta ama adan\u0131n g\u00fcveni de\u011fil.",
          "Filo nihayet karaya \u00e7\u0131kt\u0131\u011f\u0131nda, her ittifak ge\u00e7ici hale gelir.",
          "Otorite art\u0131k temiz bir \u015fekilde miras al\u0131nmaz, g\u00fcvenli bir \u015fekilde kaydedilmez veya yaln\u0131zca duvarlar taraf\u0131ndan uygulanmaz. Marya tan\u0131nmak istiyor. Greyhook, yalan\u0131 k\u0131racak kadar g\u00fc\u00e7l\u00fc kan\u0131tlar istiyor. Helena, ger\u00e7e\u011fin onu tekrar g\u00f6mecek adamlardan korunmas\u0131n\u0131 istiyor. Varric da\u011f\u0131n cevab\u0131n\u0131 istiyor. Marcus, zaten elinden kay\u0131p giden bir krall\u0131ktan itaat istiyor.",
          "Sava\u015f art\u0131k sadece b\u00f6lge i\u00e7in de\u011fil.",
          "Ne oldu\u011funu, Marcus'tan sonra kimin h\u00fck\u00fcm s\u00fcrebilece\u011fini ve adan\u0131n ka\u00e7\u0131nmak i\u00e7in in\u015fa edildi\u011fi ger\u00e7e\u011finden kurtulup kurtulamayaca\u011f\u0131n\u0131 tan\u0131mlama hakk\u0131d\u0131r.",
          "Marcus'un rejimi, bir ordu onu d\u0131\u015far\u0131dan k\u0131rd\u0131 diye d\u00fc\u015fmez. D\u00fc\u015fer \u00e7\u00fcnk\u00fc onu bir arada tutan sistemler ona i\u00e7eriden ihanet etmeye ba\u015flar. Mor Vallas'\u0131n d\u0131\u015f\u0131ndaki kalabal\u0131k art\u0131k emir bekleyen bir kalabal\u0131k gibi davranm\u0131yor. Bir y\u00f6n oldu.",
          "Sonra da\u011f hareketlenir.",
          "\u00c7\u00f6z\u00fcmlenmek yerine y\u00f6netilenler sonu\u00e7 olarak geri d\u00f6ner. G\u00f6m\u00fcl\u00fc tarih merhamet olarak gelmez. \u00d6demeye sunulan bor\u00e7 olarak gelir. Kehanet art\u0131k saray dili, Varkan belle\u011fi veya anakara yorumu taraf\u0131ndan kontrol edilen bir ayet de\u011fildir. Onu kullanmaya, bast\u0131rmaya veya hayatta kalmaya \u00e7al\u0131\u015fan herkese etki eden bir g\u00fc\u00e7 haline geldi.",
          "Sonunda Marcus'un kural\u0131 \u00e7\u00f6ker. Adan\u0131n izolasyonu kal\u0131c\u0131 olarak sona erer. Adrian'\u0131n pozisyonunu inkar etmek imkans\u0131z hale gelir. Mai'nin geli\u015fi aday\u0131 sonsuza dek de\u011fi\u015ftirdi. Elyanna'n\u0131n hayatta kalmas\u0131 art\u0131k \u00f6zel bir yara de\u011fil, bo\u011fulan filoyu, anakaray\u0131 ve taht\u0131n par\u00e7alanm\u0131\u015f tarihini birbirine ba\u011flayan siyasi bir ger\u00e7ektir.",
          "Ancak \u00e7\u00f6k\u00fc\u015f bir uzla\u015fma de\u011fildir.",
          "Ada hen\u00fcz y\u00f6netilmiyor. Ger\u00e7ek su y\u00fcz\u00fcne \u00e7\u0131kt\u0131, ancak otorite son \u015feklini bulamad\u0131. Eski d\u00fcnya y\u0131k\u0131ld\u0131. Yenisi hen\u00fcz nas\u0131l ayakta durulaca\u011f\u0131n\u0131 \u00f6\u011frenmedi.",
          "Hesapla\u015fma ba\u015flad\u0131.",
          "Hen\u00fcz tamamlanmad\u0131."
        ],
        "wordCount": "Kelime say\u0131s\u0131: 120.000 kelime",
        "rights": "Haklar ve ba\u015fvurular",
        "mapCaption": "Aktif sefer haritas\u0131 \u2014 Kitap III",
        "coverAlt": "Kapak: Da\u011f\u0131n Saklad\u0131\u011f\u0131",
        "mapAlt": "Harita: Da\u011f\u0131n Saklad\u0131\u011f\u0131"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "Sessizlik ve Yan\u0131\u015f",
      "The Empire of Ledgers": "Defterlerin \u0130mparatorlu\u011fu",
      "What the Mountain Kept": "Da\u011f\u0131n Saklad\u0131\u011f\u0131",
      "The Imperial Capital": "\u0130mparatorluk Ba\u015fkenti"
    }
  },
  "ja": {
    "meta": {
      "title": "\u30ab\u30eb\u30c7\u30e9\u306e\u738b\u5ea7\u306e\u5c0f\u8aac | \u653f\u6cbb\u6226\u4e89\u30d5\u30a1\u30f3\u30bf\u30b8\u30fc",
      "description": "Mustafa EL Ahwal \u306b\u3088\u308b\u30ab\u30eb\u30c7\u30e9\u306e\u738b\u5ea7\u306e\u5c0f\u8aac\u7fa4\u3002\u9759\u5bc2\u3068\u71c3\u713c\u304b\u3089\u59cb\u307e\u308b\u653f\u6cbb\u6226\u4e89\u30d5\u30a1\u30f3\u30bf\u30b8\u30fc\u306e\u672a\u520a\u884c\u30b7\u30ea\u30fc\u30ba\u3067\u3059\u3002"
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "\u5c0f\u8aac"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "\u5727\u529b\u3001\u7d99\u627f\u3001\u5236\u5ea6\u5d29\u58ca\u3092\u63cf\u304f\u4e09\u518a\u3002\u8ecd\u52e2\u304c\u9032\u8ecd\u3059\u308b\u306f\u308b\u304b\u524d\u304b\u3089\u3001\u6a29\u529b\u304c\u8a55\u8b70\u4f1a\u3001\u53f0\u5e33\u3001\u57cb\u3082\u308c\u305f\u6b63\u7d71\u6027\u3092\u901a\u3063\u3066\u52d5\u304f\u3001\u91cd\u539a\u306a\u653f\u6cbb\u6226\u4e89\u30d5\u30a1\u30f3\u30bf\u30b8\u30fc\u3067\u3059\u3002"
      }
    ],
    "books": [
      {
        "ordinal": "\u30ab\u30eb\u30c7\u30e9\u306e\u738b\u5ea7 \u7b2c1\u5dfb",
        "title": "\u9759\u5bc2\u3068\u71c3\u713c",
        "paragraphs": [
          "\u5cf6\u306f\u4eba\u3005\u304c\u899a\u3048\u3066\u3044\u308b\u3053\u3068\u3092\u30b3\u30f3\u30c8\u30ed\u30fc\u30eb\u3059\u308b\u3053\u3068\u3067\u751f\u304d\u6b8b\u3063\u3066\u304d\u307e\u3057\u305f\u3002",
          "30\u5e74\u9593\u3001\u30a2\u30a6\u30ec\u30ea\u30a2\u306e\u706b\u5c71\u738b\u56fd\u306f\u3001\u305d\u306e\u4e0a\u306e\u5c71\u3068\u672c\u571f\u304b\u3089\u5207\u308a\u96e2\u3055\u308c\u305f\u6d77\u3068\u3044\u30462\u3064\u306e\u5371\u967a\u306e\u9593\u3067\u66ae\u3089\u3057\u3066\u304d\u307e\u3057\u305f\u3002 \u305d\u306e\u9996\u90fd\u3001Mor Vallas\u306f\u3001\u6cd5\u5f8b\u3001\u8a18\u9332\u3001\u5100\u5f0f\u3001\u305d\u3057\u3066\u614e\u91cd\u306b\u4fdd\u5b58\u3055\u308c\u305f\u904e\u53bb\u306e\u30d0\u30fc\u30b8\u30e7\u30f3\u3092\u901a\u3057\u3066\u652f\u914d\u3057\u3066\u3044\u307e\u3059\u3002 \u516c\u5f0f\u306e\u9810\u8a00\u306f\u77ed\u7e2e\u3055\u308c\u3066\u3044\u307e\u3059\u3002 \u53e4\u3044\u8056\u53e5\u306f\u57cb\u846c\u3055\u308c\u3066\u3044\u307e\u3059\u3002 \u6b7b\u8005\u306f\u3001\u6a29\u529b\u304c\u547d\u540d\u3092\u8a31\u3059\u5834\u5408\u306b\u306e\u307f\u547d\u540d\u3055\u308c\u307e\u3059\u3002 \u738b\u5ba4\u306e\u6b74\u53f2\u306f\u6cd5\u5f8b\u306b\u5f62\u4f5c\u3089\u308c\u3001\u738b\u4f4d\u306f\u6c88\u9ed9\u306b\u3088\u3063\u3066\u5b88\u3089\u308c\u3066\u304d\u307e\u3057\u305f\u3002",
          "\u3057\u304b\u3057\u3001\u6d77\u306f\u9759\u307e\u308a\u8fd4\u3063\u3066\u3044\u307e\u3059\u3002",
          "\u6f6e\u6c50\u3082\u6d41\u308c\u3082\u3042\u308a\u307e\u305b\u3093\u3002 \u98a8\u306f\u3042\u308a\u307e\u305b\u3093\u3002\u6b7b\u3093\u3060\u9b5a\u306f\u9678\u306b\u6d17\u3044\u6d41\u3055\u308c\u307e\u3059\u3002 \u5c71\u306e\u547c\u5438\u304c\u5909\u308f\u308a\u59cb\u3081\u307e\u3059\u3002 \u5e02\u5834\u3067\u306f\u3001\u5e74\u8001\u3044\u305f\u5973\u6027\u306f\u53f8\u796d\u304c\u8a71\u3059\u306e\u3092\u3084\u3081\u305f\u53f0\u8a5e\u3092\u899a\u3048\u3066\u3044\u307e\u3059\u3002 \u5d16\u3063\u3077\u3061\u3067\u306f\u3001\u30f4\u30a1\u30fc\u30ab\u30f3\u306f\u501f\u91d1\u306e\u8fd4\u6e08\u671f\u9650\u3068\u540c\u3058\u5146\u5019\u3092\u8aad\u307f\u53d6\u3063\u3066\u3044\u307e\u3059\u3002",
          "\u6cbf\u5cb8\u306e\u753a\u30c6\u30a3\u30ec\u30ed\u30b9\u306b\u4f4f\u3080\u738b\u65cf\u306e\u935b\u51b6\u5c4b\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u3001\u5bae\u6bbf\u306e\u5916\u3067\u4f55\u5e74\u3082\u751f\u304d\u3088\u3046\u3068\u3057\u3066\u304d\u307e\u3057\u305f\u3002 \u5f7c\u306f\u5bae\u5ef7\u3092\u8d8a\u3048\u3066\u935b\u51b6\u5834\u3092\u9078\u3073\u3001\u76f8\u7d9a\u3092\u8d8a\u3048\u3066\u4ed5\u4e8b\u3092\u3057\u3001\u6bd2\u3055\u308c\u305f\u5bae\u5ef7\u5287\u5834\u3092\u8986\u3044\u96a0\u3057\u307e\u3057\u305f\u3002 \u738b\u5ea7\u3082\u3001\u65d7\u3082\u3001\u8ffd\u968f\u8005\u3082\u3044\u3089\u306a\u3044\u3002 \u6b63\u76f4\u306a\u52b4\u50cd\u3068\u6240\u6709\u3055\u308c\u308b\u3053\u3068\u306a\u304f\u6709\u7528\u3067\u3042\u308a\u7d9a\u3051\u308b\u6a29\u5229\u306e\u307f\u3002",
          "\u305d\u306e\u5f8c\u3001\u5e02\u5834\u95d8\u4e89\u304c\u3059\u3079\u3066\u3092\u5909\u3048\u307e\u3059\u3002",
          "\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u3001\u30d1\u30f3\u5c4b\u306e\u30b0\u30ec\u30fc\u30ac\u30fc\u3001\u8089\u5c4b\u306e\u30c8\u30fc\u30de\u30b9\u304c\u82e5\u3044\u5973\u6027\u3092\u66b4\u529b\u304b\u3089\u5b88\u308b\u3068\u304d\u3001\u6cd5\u5f8b\u306f\u5f7c\u3089\u306b\u5831\u916c\u3092\u4e0e\u3048\u307e\u305b\u3093\u3002 \u305d\u308c\u306f\u5f7c\u3089\u3092\u9396\u3067\u3064\u306a\u304e\u307e\u3059\u3002\u7fa4\u8846\u306f\u52c7\u6c17\u3092\u898b\u307e\u3059\u3002\u738b\u51a0\u306f\u7121\u79e9\u5e8f\u3092\u898b\u307e\u3059\u3002 \u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u8840\u306e\u305f\u3081\u306b\u81ea\u7531\u3092\u4e0e\u3048\u3089\u308c\u3001\u53cb\u4eba\u305f\u3061\u3092\u7f6e\u304d\u53bb\u308a\u306b\u3059\u308b\u3053\u3068\u3092\u62d2\u5426\u3059\u308b\u3002 \u305d\u306e\u9078\u629e\u306f\u3001\u3069\u306e\u516c\u5f0f\u6ce8\u6587\u3088\u308a\u3082\u901f\u304f\u79fb\u52d5\u3057\u307e\u3059\u3002 \u5bae\u6bbf\u304c\u305d\u308c\u3092\u805e\u304f\u9803\u306b\u306f\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u3082\u306f\u3084\u5358\u306a\u308b\u935b\u51b6\u5c4b\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u5f7c\u306f\u88c1\u5224\u6240\u304c\u30b3\u30f3\u30c8\u30ed\u30fc\u30eb\u3067\u304d\u306a\u3044\u7269\u8a9e\u306b\u306a\u3063\u3066\u3044\u307e\u3059\u3002",
          "\u30a2\u30a6\u30ec\u30ea\u30a6\u30b9\u738b\u306f\u7269\u8a9e\u306e\u5371\u967a\u6027\u3092\u7406\u89e3\u3057\u3066\u3044\u307e\u3059\u3002 \u5e74\u8001\u3044\u3001\u75b2\u308c\u3066\u3001\u751f\u5b58\u3092\u5225\u306e\u65b9\u6cd5\u3067\u6e2c\u5b9a\u3059\u308b\u30a2\u30c9\u30d0\u30a4\u30b6\u30fc\u306b\u56f2\u307e\u308c\u3066\u3044\u308b\u5f7c\u306f\u3001\u30aa\u30fc\u30ec\u30ea\u30a2\u304c\u3059\u3067\u306b\u58ca\u308c\u3066\u3044\u308b\u57fa\u76e4\u306e\u4e0a\u306b\u7acb\u3063\u3066\u3044\u308b\u3053\u3068\u3092\u77e5\u3063\u3066\u3044\u307e\u3059\u3002\u305d\u308c\u306f\u3001\u4e88\u8a00\u306e\u5909\u66f4\u3001\u30f4\u30a1\u30fc\u30ab\u30f3\u306e\u8972\u6483\u3001\u7269\u8cc7\u306e\u4e0d\u8db3\u3001\u7dca\u5f35\u4e0b\u306b\u3042\u308b\u5b9d\u5eab\u3001\u305d\u3057\u3066\u670d\u5f93\u306f\u6b63\u5f53\u6027\u3068\u540c\u3058\u3060\u3068\u4fe1\u3058\u308b\u738b\u5b50\u3067\u3059\u3002 \u30de\u30fc\u30ab\u30b9\u306f\u8ce2\u304f\u3001\u8ca0\u50b7\u3057\u3001\u898b\u3089\u308c\u308b\u3053\u3068\u306b\u98e2\u3048\u3066\u304a\u308a\u3001\u307e\u3059\u307e\u3059\u30d1\u30d5\u30a9\u30fc\u30de\u30f3\u30b9\u3092\u30eb\u30fc\u30eb\u3068\u9593\u9055\u3048\u3088\u3046\u3068\u3057\u3066\u3044\u307e\u3059\u3002 \u30a2\u30b7\u30e5\u30dc\u30fc\u30f3\u306e\u6ce8\u610f\u6df1\u3044\u624b\u306e\u4e0b\u3067\u3001\u5f7c\u306f\u529b\u306f\u6f14\u51fa\u3055\u308c\u3001\u8a18\u9332\u3055\u308c\u3001\u7e70\u308a\u8fd4\u3055\u308c\u3001\u907f\u3051\u3089\u308c\u306a\u3044\u3088\u3046\u306b\u898b\u305b\u308b\u3053\u3068\u304c\u3067\u304d\u308b\u3053\u3068\u3092\u5b66\u3073\u307e\u3059\u3002",
          "\u6b7b\u6d77\u306e\u4e0a\u306b\u3042\u308b\u5357\u90e8\u306e\u8981\u585e\u3067\u3042\u308b\u30b0\u30ec\u30a4\u30d5\u30c3\u30af\u3067\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u7f70\u3092\u4e0e\u3048\u308b\u3053\u3068\u3092\u610f\u56f3\u3057\u3066\u3044\u307e\u3059\u3002 \u4ee3\u308f\u308a\u306b\u3001\u5f7c\u306f\u5f31\u70b9\u306b\u6e80\u3061\u305f\u58c1\u3001\u7fd2\u6163\u3067\u751f\u304d\u6b8b\u3063\u305f\u5175\u58eb\u3001\u305d\u3057\u3066\u3059\u3067\u306b\u30d2\u30f3\u30b8\u3001\u30ed\u30c3\u30af\u3001\u30d1\u30c8\u30ed\u30fc\u30eb\u30ae\u30e3\u30c3\u30d7\u3001\u53f0\u5e33\u3001\u98df\u6599\u54c1\u5e97\u3001\u305d\u3057\u3066\u4eba\u3005\u304c\u9759\u304b\u306b\u738b\u56fd\u3092\u7834\u58ca\u3057\u3088\u3046\u3068\u3059\u308b\u3068\u304d\u306b\u4f7f\u7528\u3059\u308b\u76ee\u306b\u898b\u3048\u306a\u3044\u30eb\u30fc\u30c8\u3092\u901a\u3063\u3066\u52d5\u3044\u3066\u3044\u308b\u6226\u4e89\u3092\u898b\u3064\u3051\u307e\u3059\u3002 \u30f4\u30a1\u30fc\u30ab\u30f3\u306e\u653b\u6483\u3067\u306f\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u738b\u5b50\u3068\u3057\u3066\u3067\u306f\u306a\u304f\u3001\u30d7\u30ec\u30c3\u30b7\u30e3\u30fc\u3092\u7406\u89e3\u3059\u308b\u7537\u3068\u3057\u3066\u58c1\u3092\u5b88\u3063\u3066\u3044\u308b\u3002\u30d7\u30ec\u30c3\u30b7\u30e3\u30fc\u306f\u3069\u3053\u306b\u96c6\u307e\u308b\u306e\u304b\u3001\u3069\u3053\u3067\u58ca\u308c\u308b\u306e\u304b\u3001\u305d\u3057\u3066\u5d29\u58ca\u304c\u59cb\u307e\u308b\u524d\u306b\u88dc\u5f37\u3057\u306a\u3051\u308c\u3070\u306a\u3089\u306a\u3044\u3082\u306e\u3060\u3002",
          "\u30d0\u30eb\u30ab\u30f3\u4eba\u306f\u9060\u304f\u96e2\u308c\u305f\u8ff7\u4fe1\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u5f7c\u3089\u306f\u7d44\u7e54\u5316\u3055\u308c\u3001\u5fcd\u8010\u5f37\u304f\u3001\u5fc5\u8981\u306b\u5fdc\u3058\u3066\u6b8b\u5fcd\u3067\u3059\u3002 \u706b\u5c71\u306e\u5d16\u3067\u306f\u3001\u8001\u3044\u305f\u738b\u3068\u91ce\u5fc3\u7684\u306a\u5144\u5f1f\u305f\u3061\u304c\u3001\u98e2\u9913\u306b\u5bfe\u3059\u308b\u4e88\u8a00\u3001\u6226\u7565\u306b\u5bfe\u3059\u308b\u5fa9\u8b90\u3092\u91cd\u8996\u3057\u3066\u3044\u307e\u3059\u3002 \u5f7c\u3089\u306f\u6751\u3092\u8972\u6483\u3059\u308b\u3060\u3051\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u5f7c\u3089\u306f\u78ba\u5b9f\u6027\u3092\u653b\u6483\u3057\u307e\u3059\u3002\u7a40\u7269\u3001\u30dc\u30fc\u30c8\u3001\u8a18\u9332\u3001\u30d1\u30c8\u30ed\u30fc\u30eb\u30d1\u30bf\u30fc\u30f3\u3001\u6050\u6016\u304c\u6b66\u5668\u306b\u306a\u308a\u307e\u3059\u3002 \u30b3\u30ea\u30c9\u30fc\uff08\u4f4e\u5730\u3068\u5c71\u306e\u9593\u306e\u72ed\u3044\u5589\uff09\u306e\u652f\u914d\u306f\u3001\u5730\u7406\u3092\u529b\u306b\u5909\u3048\u3001\u305d\u3053\u3092\u901a\u308b\u3059\u3079\u3066\u306e\u52d5\u304d\u306b\u306f\u30b3\u30b9\u30c8\u304c\u304b\u304b\u308a\u307e\u3059\u3002",
          "\u8972\u6483\u304c\u5e83\u304c\u308a\u3001\u5cf6\u306e\u4e0d\u8db3\u304c\u6df1\u307e\u308b\u306b\u3064\u308c\u3066\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u4ea1\u547d\u304b\u3089\u6307\u63ee\u5b98\u306b\u306a\u308a\u307e\u3059\u3002 \u5f7c\u306f\u6a29\u5a01\u3092\u4e3b\u5f35\u3057\u307e\u305b\u3093\u3002\u4ed6\u306e\u4eba\u304c\u305d\u308c\u306b\u540d\u524d\u3092\u4ed8\u3051\u308b\u524d\u306b\u5371\u967a\u306e\u69cb\u9020\u3092\u898b\u3066\u3044\u308b\u306e\u3067\u3001\u4ed6\u306e\u4eba\u306f\u5f7c\u306b\u983c\u308a\u59cb\u3081\u307e\u3059\u3002 \u30b0\u30ec\u30fc\u30ac\u30fc\u306f\u30b8\u30e7\u30fc\u30af\u3092\u52d5\u304d\u3001\u6ce8\u610f\u6563\u6f2b\u3001\u305d\u3057\u3066\u751f\u304d\u6b8b\u308a\u306b\u5909\u3048\u307e\u3059\u3002 \u30c8\u30fc\u30de\u30b9\u306f\u3001\u4fdd\u8b77\u306e\u30b3\u30b9\u30c8\u3092\u6b63\u78ba\u306b\u77e5\u3063\u3066\u3044\u308b\u7537\u306e\u53b3\u3057\u3044\u898f\u5f8b\u3092\u3082\u305f\u3089\u3057\u307e\u3059\u3002 \u4e00\u7dd2\u306b\u306a\u3063\u3066\u3001\u5f7c\u3089\u306f\u5bae\u6bbf\u304c\u7c21\u5358\u306b\u5b9a\u7fa9\u3059\u308b\u3053\u3068\u304c\u3067\u304d\u306a\u3044\u3082\u306e\u306b\u306a\u308a\u307e\u3059\u3002\u53cd\u4e71\u8ecd\u3067\u3082\u3001\u653f\u5e9c\u652f\u6301\u8005\u3067\u3082\u3001\u738b\u51a0\u306e\u5175\u58eb\u3067\u3082\u306a\u304f\u3001\u516c\u5f0f\u30b7\u30b9\u30c6\u30e0\u304c\u5931\u6557\u3057\u305f\u5834\u6240\u3067\u884c\u52d5\u3059\u308b\u7537\u6027\u3067\u3059\u3002",
          "\u305d\u308c\u304b\u3089\u30a2\u30a6\u30ec\u30ea\u30a6\u30b9\u738b\u306f\u6bba\u3055\u308c\u305f\u3002",
          "\u60b2\u3057\u307f\u304c\u771f\u5b9f\u306b\u306a\u308b\u524d\u306b\u3001\u30de\u30fc\u30ab\u30b9\u306f\u591c\u3092\u516c\u5f0f\u30a2\u30ab\u30a6\u30f3\u30c8\u306b\u5909\u3048\u307e\u3059\u3002 \u6b7b\u4f53\u306f\u65b0\u3057\u3044\u738b\u306b\u4ed5\u3048\u308b\u3068\u304d\u306b\u306e\u307f\u8a3c\u62e0\u306b\u306a\u308a\u307e\u3059\u3002 \u76ee\u6483\u8005\u306f\u6c88\u9ed9\u306e\u4e2d\u306b\u6d88\u3048\u308b\u3002 \u8a18\u9332\u306f\u5bc6\u5c01\u3001\u5909\u66f4\u3001\u307e\u305f\u306f\u30ea\u30c0\u30a4\u30ec\u30af\u30c8\u3055\u308c\u307e\u3059\u3002 \u88c1\u5224\u6240\u304c\u7406\u89e3\u3057\u3066\u3044\u308b\u3088\u308a\u3082\u51b7\u305f\u304f\u3001\u92ed\u3044\u30d8\u30ec\u30ca\u306f\u3001\u5b9f\u5728\u3059\u308b\u3082\u306e\u3068\u8a3c\u660e\u3067\u304d\u308b\u3082\u306e\u3092\u5206\u96e2\u3057\u59cb\u3081\u307e\u3059\u3002 Livia\u3055\u3093\u306f\u3001\u53f3\u624b\u306b\u6b63\u3057\u3044\u9375\u3092\u7f6e\u304f\u305f\u3081\u306b\u3042\u3089\u3086\u308b\u30ea\u30b9\u30af\u3092\u5192\u3057\u3066\u3044\u307e\u3059\u3002 \u30f4\u30a1\u30ea\u30f3\u306f\u3001\u304b\u3064\u3066\u5949\u4ed5\u3057\u305f\u6cd5\u5f8b\u306b\u53cd\u3057\u3066\u5fe0\u8aa0\u5fc3\u3092\u6e2c\u5b9a\u3057\u307e\u3059\u3002 \u305d\u3057\u3066\u3001\u738b\u56fd\u304c\u547c\u5438\u3059\u308b\u524d\u306b\u6234\u51a0\u3057\u305f\u30de\u30fc\u30ab\u30b9\u306f\u3001\u6050\u6016\u304c\u3069\u308c\u307b\u3069\u8fc5\u901f\u306b\u7ba1\u7406\u3055\u308c\u308b\u3053\u3068\u304c\u3067\u304d\u308b\u304b\u3092\u5b66\u3073\u307e\u3059\u3002",
          "\u98df\u3079\u7269\u304c\u30ec\u30d0\u30ec\u30c3\u30b8\u306b\u306a\u308a\u3001\u52d5\u304d\u304c\u8a31\u53ef\u306b\u306a\u308a\u307e\u3059\u3002 \u624b\u9806\u304c\u30d6\u30ec\u30fc\u30c9\u306b\u306a\u308a\u307e\u3059\u3002",
          "\u6291\u5727\u3055\u308c\u305f\u4e88\u8a00\u304c\u5bae\u6bbf\u306e\u652f\u914d\u3092\u8d85\u3048\u3066\u5e83\u304c\u308a\u59cb\u3081\u308b\u9803\u306b\u306f\u3001\u30a2\u30a6\u30ec\u30ea\u30a2\u306f\u3082\u306f\u3084\u8ff7\u4fe1\u306b\u3064\u3044\u3066\u8b70\u8ad6\u3057\u3066\u3044\u307e\u305b\u3093\u3002 \u305d\u308c\u306f\u6b63\u5f53\u6027\u3092\u3081\u3050\u308b\u8b70\u8ad6\u3067\u3059\u3002 \u5c71\u306f\u6551\u51fa\u3092\u7d04\u675f\u3057\u307e\u305b\u3093\u3067\u3057\u305f\u3002 \u53e4\u3044\u8a00\u8449\u306f\u6c7a\u3057\u3066\u5b89\u5168\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3067\u3057\u305f\u3002 \u5bae\u6bbf\u304c\u4e88\u8a00\u304b\u3089\u53d6\u308a\u9664\u3044\u305f\u3082\u306e\u306f\u3001\u5cf6\u304c\u6700\u3082\u899a\u3048\u3066\u304a\u304f\u5fc5\u8981\u304c\u3042\u3063\u305f\u3082\u306e\u304b\u3082\u3057\u308c\u307e\u305b\u3093\u3002",
          "\u5ba3\u6226\u5e03\u544a\u3092\u5f85\u305f\u305a\u306b\u6226\u4e89\u304c\u96c6\u307e\u308b\uff1a\u30af\u30e9\u30c3\u30b0\u306b\u5bfe\u3059\u308b\u5bae\u6bbf\u3001\u8a18\u9332\u306b\u5bfe\u3059\u308b\u738b\u51a0\u3001\u670d\u5f93\u306b\u5bfe\u3059\u308b\u98e2\u3048\u3001\u6cd5\u5f8b\u306b\u523b\u5370\u3055\u308c\u305f\u30d0\u30fc\u30b8\u30e7\u30f3\u306b\u5bfe\u3059\u308b\u8a18\u61b6\u3002 \u30de\u30fc\u30ab\u30b9\u306f\u307e\u3060\u30e2\u30fc\u30fb\u30f4\u30a1\u30e9\u30b9\u3092\u63e1\u3063\u3066\u3044\u307e\u3059\u304c\u3001\u305d\u306e\u9580\u306e\u5411\u3053\u3046\u306e\u738b\u56fd\u306f\u3082\u306f\u3084\u5f7c\u304c\u30e2\u30fc\u30fb\u30f4\u30a1\u30e9\u30b9\u3092\u63e1\u3063\u3066\u3044\u308b\u3068\u306f\u78ba\u4fe1\u3057\u3066\u3044\u307e\u305b\u3093\u3002 \u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u3001\u5211\u52d9\u6240\u304c\u5b8c\u5168\u306b\u5c01\u3058\u8fbc\u3081\u308b\u3053\u3068\u306e\u3067\u304d\u306a\u3044\u554f\u984c\u306b\u306a\u3063\u3066\u3044\u307e\u3059\u3002 \u56de\u5eca\u306f\u6765\u308b\u3079\u304d\u6226\u4e89\u306e\u5589\u306b\u306a\u3063\u3066\u3057\u307e\u3063\u305f\u3002",
          "\u305d\u3057\u3066\u3001\u6d77\u306e\u306f\u308b\u304b\u5411\u3053\u3046\u306b\u3001\u305d\u306e\u8a18\u9332\u306b\u57cb\u3082\u308c\u3066\u3044\u308b\u50b7\u306e\u30aa\u30fc\u30ec\u30ea\u30a2\u306f\u307e\u3060\u6cbb\u7652\u3057\u3066\u3044\u307e\u305b\u3093\u3002 \u5cf6\u306e\u706b\u5c71\u6027\u306e\u6d77\u5cb8\u3092\u8972\u3063\u305f\u8266\u968a\u304c\u5927\u60e8\u4e8b\u306b\u9665\u3063\u3066\u304b\u308930\u5e74\u5f8c\u3001\u6c34\u306e\u5411\u3053\u3046\u306e\u6c88\u9ed9\u304c\u7b54\u3048\u3092\u51fa\u3057\u59cb\u3081\u307e\u3059\u3002",
          "\u8266\u968a\u304c\u5730\u5e73\u7dda\u306b\u73fe\u308c\u307e\u3059\u3002",
          "\u5cf6\u306f\u307e\u3060\u4f55\u304c\u8d77\u3053\u3063\u3066\u3044\u308b\u306e\u304b\u7406\u89e3\u3057\u3066\u3044\u307e\u305b\u3093\u3002"
        ],
        "wordCount": "\u8a9e\u6570\uff1a115,000\u8a9e",
        "rights": "\u6a29\u5229\u30fb\u304a\u554f\u3044\u5408\u308f\u305b",
        "mapCaption": "\u4f5c\u6226\u5730\u56f3 \u2014 \u7b2c1\u5dfb",
        "coverAlt": "\u8868\u7d19\uff1a \u9759\u5bc2\u3068\u71c3\u713c",
        "mapAlt": "\u5730\u56f3\uff1a \u9759\u5bc2\u3068\u71c3\u713c"
      },
      {
        "ordinal": "\u30ab\u30eb\u30c7\u30e9\u306e\u738b\u5ea7 \u7b2c2\u5dfb",
        "title": "\u53f0\u5e33\u306e\u5e1d\u56fd",
        "paragraphs": [
          "\u6d77\u306e\u5411\u3053\u3046\u5074\u3067\u306f\u3001\u8239\u304c\u52d5\u304f\u524d\u306b\u6226\u4e89\u304c\u59cb\u307e\u308b\u3002",
          "30\u5e74\u524d\u3001\u6d77\u306f200\u96bb\u306e\u30de\u30ea\u30a2\u30f3\u8239\u3092\u98f2\u307f\u8fbc\u3093\u3060\u3002",
          "\u8ca0\u50b5\u3092\u5451\u307f\u8fbc\u3080\u3053\u3068\u306f\u3067\u304d\u307e\u305b\u3093\u3067\u3057\u305f\u3002",
          "\u30de\u30ea\u30a2\u306e\u6e2f\u6e7e\u90fd\u5e02\u3067\u3042\u308b\u4f1a\u6240\u3067\u306f\u3001\u7a7a\u306e\u5bdd\u53f0\u304c\u8857\u306e\u5efa\u7bc9\u306e\u4e00\u90e8\u3068\u306a\u3063\u3066\u3044\u307e\u3059\u3002 \u9020\u8239\u6240\u306f\u3001\u304b\u3064\u3066\u60b2\u3057\u307f\u304c\u6b62\u307e\u3063\u3066\u3044\u305f\u5834\u6240\u306b\u7acb\u3061\u4e0a\u304c\u308b\u3002 \u65b0\u3057\u3044\u8239\u4f53\u306f\u3001\u30cf\u30f3\u30de\u30fc\u3001\u30ed\u30fc\u30d7\u3001\u305d\u3057\u3066\u5100\u5f0f\u306e\u898f\u5f8b\u306e\u4e0b\u3067\u5f62\u4f5c\u3089\u308c\u307e\u3059\u3002 \u30b7\u30a7\u30f3\u738b\u306f30\u5e74\u3092\u8cbb\u3084\u3057\u3066\u8266\u968a\u3092\u518d\u5efa\u3057\u305f\u3060\u3051\u3067\u306a\u304f\u3001\u30de\u30ea\u30a2\u306e\u6d77\u306e\u652f\u914d\u3092\u7834\u3063\u305f\u706b\u5c71\u5cf6\u306b\u623b\u308b\u6a29\u5229\u3092\u5f97\u307e\u3057\u305f\u3002\u305d\u3057\u3066\u3001\u304a\u305d\u3089\u304f\u5f7c\u304b\u3089\u5f7c\u304c\u846c\u308b\u3053\u3068\u304c\u3067\u304d\u306a\u304b\u3063\u305f1\u3064\u306e\u540d\u524d\u3092\u596a\u3044\u307e\u3057\u305f\u3002\u59b9\u306e\u30a8\u30ea\u30a2\u30f3\u30ca\u306f\u6c34\u306e\u5411\u3053\u3046\u306b\u8ff7\u3044\u3001\u30de\u30ea\u30a2\u304c\u6e21\u308b\u3053\u3068\u304c\u3067\u304d\u306a\u304b\u3063\u305f\u6c88\u9ed9\u306e\u4e2d\u306b\u9589\u3058\u8fbc\u3081\u3089\u308c\u307e\u3057\u305f\u3002",
          "\u8266\u968a\u306e\u6e96\u5099\u304c\u307b\u307c\u6574\u3044\u307e\u3057\u305f\u3002",
          "\u3057\u304b\u3057\u3001\u8239\u306f\u60b2\u3057\u307f\u3060\u3051\u3067\u7acb\u3061\u4e0a\u304c\u308b\u308f\u3051\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u6226\u4e89\u306b\u306f\u3001\u6728\u6750\u3001\u9244\u3001\u7db1\u3001\u4fdd\u5b58\u98df\u3001\u719f\u7df4\u52b4\u50cd\u8005\u3001\u7f72\u540d\u3001\u8a31\u53ef\u3001\u305d\u3057\u3066\u8b1d\u7f6a\u3059\u308b\u3053\u3068\u306a\u304f\u672c\u571f\u3092\u79fb\u52d5\u3059\u308b\u91d1\u304c\u5fc5\u8981\u3067\u3059\u3002 \u305d\u306e\u305f\u3081\u306b\u306f\u3001\u30de\u30ea\u30a2\u306f\u30c0\u30ea\u30e4\u3092\u5fc5\u8981\u3068\u3057\u3066\u3044\u307e\u3059\u3002",
          "\u30de\u30a4\u738b\u5973\u306f\u5357\u306b\u5411\u304b\u3044\u3001\u30c0\u30fc\u30ea\u30e4\u306e\u5185\u9678\u306e\u9996\u90fd\u30e1\u30d5\u30e9\u30ab\u30f3\u306b\u5411\u304b\u3044\u307e\u3059\u3002\u305d\u3053\u3067\u306f\u30d0\u30eb\u30b3\u30cb\u30fc\u304b\u3089\u6a29\u529b\u304c\u53eb\u3093\u3060\u308a\u3001\u65d7\u306e\u4e0b\u3067\u884c\u9032\u3057\u305f\u308a\u3059\u308b\u3053\u3068\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u30b9\u30bf\u30f3\u30d7\u304c\u62bc\u3055\u308c\u3001\u63d0\u51fa\u3055\u308c\u3001\u8a3c\u8a00\u3055\u308c\u3001\u30eb\u30fc\u30c6\u30a3\u30f3\u30b0\u3055\u308c\u3001\u9045\u5ef6\u3055\u308c\u3001\u627f\u8a8d\u3055\u308c\u3001\u6cd5\u7684\u5f37\u5236\u529b\u304c\u3042\u308a\u307e\u3059\u3002 \u30c0\u30ea\u30e4\u3067\u306f\u3001\u8a18\u9332\u3055\u308c\u305f\u3082\u306e\u304c\u771f\u5b9f\u306b\u306a\u308a\u307e\u3059\u3002",
          "\u9045\u308c\u3066\u3044\u308b\u3082\u306e\u306f\u6d88\u3048\u59cb\u3081\u307e\u3059\u3002",
          "\u30de\u30a4\u306e\u4f7f\u547d\u306f\u5358\u7d14\u3067\u3059\u3002\u30c0\u30ea\u30e4\u304c\u63f4\u52a9\u3092\u6240\u6709\u6a29\u306b\u5909\u3048\u308b\u3053\u3068\u3092\u8a31\u3055\u305a\u306b\u3001\u30de\u30ea\u30a2\u306e\u6d77\u3078\u306e\u5fa9\u5e30\u3092\u52a0\u901f\u3059\u308b\u8cc7\u91d1\u3092\u78ba\u4fdd\u3059\u308b\u3053\u3068\u3067\u3059\u3002 \u5f7c\u5973\u306f\u5f31\u305d\u3046\u306b\u898b\u3048\u305a\u306b\u5c0b\u306d\u3001\u547d\u4ee4\u3092\u964d\u4f0f\u305b\u305a\u306b\u4ea4\u6e09\u3057\u3001\u52dd\u5229\u306e\u5c48\u8fb1\u3092\u547c\u3076\u305f\u3081\u306b\u5bb6\u3067\u5f85\u3063\u3066\u3044\u308b\u7537\u305f\u3061\u3092\u751f\u304d\u6b8b\u308b\u306e\u306b\u5341\u5206\u306a\u5f37\u3055\u3092\u6301\u3063\u3066\u623b\u3089\u306a\u3051\u308c\u3070\u306a\u308a\u307e\u305b\u3093\u3002",
          "\u6d77\u4eba\u5c06\u8ecd\u3082\u305d\u306e\u4e00\u4eba\u3067\u3059\u3002 \u56de\u5fa9\u3088\u308a\u3082\u6559\u7fa9\u3092\u597d\u3080\u7537\u6027\u306e\u9053\u3067\u306f\u3001\u51b7\u305f\u304f\u3001\u898f\u5f8b\u304c\u3042\u308a\u3001\u5371\u967a\u3067\u3042\u308b\u305f\u3081\u3001\u5f7c\u306f\u8266\u968a\u306f\u4f9d\u5b58\u3067\u306f\u306a\u304f\u5f37\u3055\u3092\u901a\u3057\u3066\u623b\u308b\u3079\u304d\u3060\u3068\u4fe1\u3058\u3066\u3044\u307e\u3059\u3002 Mai\u3055\u3093\u304c\u6210\u529f\u3057\u305f\u5834\u5408\u3001\u5f7c\u306f\u6210\u529f\u306e\u63d0\u51fa\u7269\u306b\u540d\u524d\u3092\u4ed8\u3051\u307e\u3059\u3002 \u5f7c\u5973\u304c\u5931\u6557\u3057\u305f\u5834\u5408\u3001\u5f7c\u306f\u305d\u306e\u5931\u6557\u3092\u907f\u3051\u3089\u308c\u306a\u3044\u3068\u547c\u3076\u3067\u3057\u3087\u3046\u3002 \u5f7c\u306e\u96a3\u306b\u306f\u3001\u512a\u96c5\u3067\u3001\u89b3\u5bdf\u529b\u304c\u3042\u308a\u3001\u9759\u304b\u306b\u6709\u6bd2\u306a\u30a2\u30ad\u30e9\u304c\u52d5\u3044\u3066\u3044\u307e\u3059\u3002\u5f7c\u5973\u306f\u3001\u4e8b\u5b9f\u304c\u5f7c\u3089\u3092\u5b88\u308b\u305f\u3081\u306b\u5230\u7740\u3059\u308b\u305a\u3063\u3068\u524d\u306b\u8a55\u5224\u304c\u50b7\u3064\u304f\u53ef\u80fd\u6027\u304c\u3042\u308b\u3053\u3068\u3092\u7406\u89e3\u3057\u3066\u3044\u307e\u3059\u3002",
          "\u30e1\u30d5\u30e9\u30ab\u30f3\u3078\u306e\u9053\u304c\u6700\u521d\u306e\u6226\u5834\u3068\u306a\u308b\u3002",
          "\u6b7b\u3093\u3060\u30ac\u30fc\u30c9\u3002\u7f6e\u304d\u5fd8\u308c\u305f\u30d5\u30a9\u30ea\u30aa\u3002 \u5ce1\u8c37\u306e\u843d\u77f3\u3002 \u5909\u66f4\u3055\u308c\u305f\u8a18\u9332\u3002\u805e\u3044\u305f\u3053\u3068\u3092\u7e70\u308a\u8fd4\u3057\u3066\u3044\u308b\u3060\u3051\u3060\u3068\u601d\u308f\u308c\u308b\u4e57\u5ba2\u304c\u3001\u3055\u3055\u3084\u304b\u306a\u61f8\u5ff5\u3092\u62b1\u3044\u3066\u3044\u307e\u3059\u3002 \u30de\u30a4\u306f\u3001\u81ea\u5206\u3078\u306e\u653b\u6483\u306f\u81ea\u5206\u306e\u4f53\u3092\u6b62\u3081\u308b\u305f\u3081\u306e\u3082\u306e\u3067\u306f\u306a\u3044\u3053\u3068\u3092\u3059\u3050\u306b\u77e5\u308a\u307e\u3059\u3002 \u5f7c\u5973\u304c\u3059\u3067\u306b\u89e3\u91c8\u3055\u308c\u3066\u5230\u7740\u3059\u308b\u3088\u3046\u306b\u8a2d\u8a08\u3055\u308c\u3066\u3044\u307e\u3059\u3002",
          "\u30e1\u30d5\u30e9\u30ab\u30f3\u3067\u306f\u3001\u30a2\u30b6\u30c7\u30fc\u738b\u5973\u306f\u53f0\u5e33\u306e\u53cd\u5bfe\u5074\u304b\u3089\u540c\u3058\u6226\u4e89\u3092\u898b\u3066\u3044\u307e\u3059\u3002 \u6b63\u78ba\u3067\u53b3\u3057\u304f\u3001\u653f\u6cbb\u7684\u306b\u30b1\u30fc\u30b8\u306b\u9589\u3058\u8fbc\u3081\u3089\u308c\u305f\u5f7c\u5973\u306f\u3001\u7f60\u304c\u3059\u3067\u306b\u69cb\u7bc9\u3055\u308c\u3066\u3044\u308b\u3053\u3068\u3092\u4ed6\u306e\u8ab0\u3082\u304c\u7406\u89e3\u3059\u308b\u524d\u306b\u3001\u30b7\u30fc\u30eb\u3001\u30ea\u30ec\u30fc\u30c1\u30a7\u30fc\u30f3\u3001\u304a\u3088\u3073\u6587\u66f8\u5206\u985e\u306e\u4e0d\u898f\u5247\u6027\u3092\u8aad\u307f\u53d6\u308a\u307e\u3059\u3002 \u5f7c\u5973\u306f\u81ea\u5206\u306e\u5bae\u5ef7\u304c\u30de\u30ea\u30a2\u306b\u4f55\u3092\u63d0\u4f9b\u3067\u304d\u308b\u304b\u3092\u77e5\u3063\u3066\u3044\u307e\u3059\u3002 \u5f7c\u5973\u306f\u307e\u305f\u3001\u30a2\u30fc\u30f4\u30a1\u30f3\u30c9\u306e\u3088\u3046\u306a\u7537\u6027\u304c\u30aa\u30d5\u30a1\u30fc\u306e\u4e2d\u306b\u4f55\u3092\u96a0\u305d\u3046\u3068\u3059\u308b\u304b\u3092\u77e5\u3063\u3066\u3044\u307e\u3059\u3002",
          "\u30a2\u30b6\u30c7\u30fc\u306e\u7fa9\u7406\u306e\u592b\u3067\u3042\u308b\u30a2\u30eb\u30f4\u30a1\u30f3\u30c9\u306f\u3001\u5fe0\u8aa0\u5fc3\u3092\u6301\u3063\u3066\u3067\u306f\u306a\u304f\u3001\u6c7a\u3057\u3066\u5f7c\u306e\u3082\u306e\u3067\u306f\u306a\u304b\u3063\u305f\u90e8\u5c4b\u304b\u3089\u4f55\u5e74\u3082\u304b\u3051\u3066\u6a29\u529b\u306e\u6a5f\u69cb\u3092\u7814\u7a76\u3057\u3066\u304d\u307e\u3057\u305f\u3002 \u5f7c\u306f\u5fcd\u8010\u5f37\u304f\u3001\u61a4\u6168\u3057\u3001\u30a8\u30ec\u30ac\u30f3\u30c8\u3067\u3001\u7121\u6148\u60b2\u3067\u3059\u3002 \u501f\u91d1\u3001\u4e8b\u52d9\u54e1\u3001\u5eca\u4e0b\u3001\u6c5a\u308c\u305f\u7528\u4e8b\u306e\u30bd\u30d5\u30c8\u30cf\u30f3\u30c9\u30aa\u30da\u30ec\u30fc\u30bf\u30fc\u3067\u3042\u308b\u30d0\u30d0\u30af\u3068\u5171\u306b\u3001\u5f7c\u306f\u624b\u9806\u3092\u6b66\u5668\u306b\u5909\u3048\u307e\u3059\u3002 \u5f7c\u3089\u306b\u8ecd\u968a\u306f\u5fc5\u8981\u3042\u308a\u307e\u305b\u3093\u3002 \u5f7c\u3089\u306b\u306f\u3001\u30eb\u30fc\u30c6\u30a3\u30f3\u30b0\u30b9\u30ea\u30c3\u30d7\u3001\u30b7\u30fc\u30eb\u30eb\u30fc\u30e0\u3001\u75b2\u308c\u305f\u76ee\u6483\u8005\u3001\u6709\u7d66\u306e\u30e9\u30f3\u30ca\u30fc\u3001\u865a\u507d\u306e\u544a\u767a\u3001\u540d\u524d\u3092\u53e3\u306b\u3059\u308b\u524d\u306b\u6bba\u3059\u3053\u3068\u3092\u3044\u3068\u308f\u306a\u3044\u7537\u305f\u3061\u304c\u3044\u307e\u3059\u3002",
          "\u6761\u7d04\u4ea4\u6e09\u306f\u6761\u9805\u306e\u6226\u4e89\u306b\u306a\u308b\u3002",
          "\u89b3\u5bdf\u8005\u306e\u6a29\u5229\u3002\u4ed8\u5c5e\u7bc4\u56f2\u3002 \u671f\u9593\u3002\u5bfe\u51e6\u3002\u7ba1\u7406\u306e\u79fb\u8ee2\u3002 \u3059\u3079\u3066\u306e\u30d5\u30ec\u30fc\u30ba\u306b\u306f\u96a0\u3055\u308c\u305f\u30a8\u30c3\u30b8\u304c\u3042\u308a\u307e\u3059\u3002 \u3059\u3079\u3066\u306e\u8b72\u6b69\u306f\u3001\u5c06\u6765\u306e\u30c1\u30a7\u30fc\u30f3\u306b\u306a\u308b\u53ef\u80fd\u6027\u304c\u3042\u308a\u307e\u3059\u3002 \u30c6\u30fc\u30d6\u30eb\u306e\u5411\u3053\u3046\u5074\u3067\u306f\u3001\u30de\u30a4\u3068\u30a2\u30b6\u30c7\u306f\u4e0d\u672c\u610f\u306a\u4ef2\u9593\u306b\u306a\u308a\u3001\u3055\u3089\u306b\u92ed\u304f\u4fa1\u5024\u306e\u3042\u308b\u3082\u306e\u306b\u306a\u308a\u307e\u3059\u3002\u4e3b\u6a29\u304c\u4e00\u5ea6\u306b1\u3064\u305a\u3064\u5931\u308f\u308c\u308b\u53ef\u80fd\u6027\u304c\u3042\u308b\u3053\u3068\u3092\u7406\u89e3\u3057\u3066\u3044\u308b2\u4eba\u306e\u5973\u6027\u3067\u3059\u3002",
          "\u30de\u30a4\u306f\u5408\u610f\u3092\u52dd\u3061\u53d6\u308a\u307e\u3059\u304c\u3001\u6587\u66f8\u3092\u52dd\u3061\u53d6\u308b\u3053\u3068\u306f\u305d\u306e\u610f\u5473\u3092\u52dd\u3061\u53d6\u308b\u3053\u3068\u3068\u540c\u3058\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002",
          "\u5f7c\u5973\u304c\u30e1\u30d5\u30e9\u30ab\u30f3\u3092\u96e2\u308c\u308b\u524d\u306b\u3001\u6761\u7d04\u306f\u8840\u3092\u6d41\u3057\u307e\u3059\u3002 \u7159\u304c\u51fa\u767a\u30e4\u30fc\u30c9\u3092\u58ca\u3057\u307e\u3059\u3002 \u99ac\u304c\u30d1\u30cb\u30c3\u30af\u306b\u306a\u308a\u3001\u30b7\u30eb\u30d0\u30fc\u304c\u690d\u3048\u4ed8\u3051\u3089\u308c\u307e\u3059\u3002 \u865a\u507d\u306e\u544a\u767a\u304c\u884c\u308f\u308c\u307e\u3059\u3002 \u76ee\u6483\u8005\u304c\u8a71\u3057\u59cb\u3081\u3001\u77e2\u5370\u304c\u80f8\u304b\u3089\u6587\u7ae0\u3092\u5207\u308a\u53d6\u308a\u307e\u3059\u3002 \u5408\u610f\u306f\u73fe\u5b9f\u306e\u3082\u306e\u3067\u3042\u308a\u3001\u7537\u305f\u3061\u306f\u305d\u306e\u5468\u308a\u3092\u6bba\u305d\u3046\u3068\u3057\u3066\u3044\u308b\u3002",
          "\u30de\u30a4\u306f\u30c0\u30ea\u30a2\u30f3\u306e\u8cc7\u91d1\u3001\u9650\u5b9a\u3055\u308c\u305f\u6761\u4ef6\u3001\u305d\u3057\u3066\u8840\u3067\u66f8\u304b\u308c\u305f\u8a3c\u62e0\u3092\u6301\u3063\u3066\u4f1a\u6240\u306b\u623b\u308a\u307e\u3059\u3002 \u3057\u304b\u3057\u3001\u30ab\u30a4\u30c8\u306f\u6700\u3082\u5371\u967a\u306a\u8b70\u8ad6\u3092\u5f85\u3063\u3066\u3044\u307e\u3059\u3002\u5f7c\u5973\u304c\u5931\u6557\u3057\u305f\u306e\u3067\u306f\u306a\u304f\u3001\u5f7c\u5973\u304c\u6226\u308f\u306a\u3051\u308c\u3070\u306a\u3089\u306a\u304b\u3063\u305f\u3053\u3068\u304c\u30c0\u30ea\u30e4\u306e\u610f\u56f3\u3092\u8a3c\u660e\u3057\u3066\u3044\u308b\u306e\u3067\u3059\u3002 \u8a55\u8b70\u4f1a\u3067\u306f\u3001\u30de\u30a4\u306f\u5f7c\u5973\u304c\u7f72\u540d\u3057\u305f\u3082\u306e\u3060\u3051\u3067\u306a\u304f\u3001\u8266\u968a\u306e\u5fa9\u8208\u304c\u305d\u308c\u3092\u5efa\u8a2d\u3059\u308b\u4eba\u3005\u306b\u3068\u3063\u3066\u4f55\u3092\u610f\u5473\u3059\u308b\u306e\u304b\u3092\u5b88\u3089\u306a\u3051\u308c\u3070\u306a\u308a\u307e\u305b\u3093\u3002",
          "\u9020\u8239\u6240\u304c\u52d5\u304d\u307e\u3059\u3002\u6728\u6750\u304c\u5230\u7740\u3057\u307e\u3059\u3002 \u4fe1\u7528\u306e\u6d41\u308c\u3002\u5357\u90e8\u306e\u67a0\u7d44\u307f\u304c\u76ee\u899a\u3081\u308b\u3002 \u6e2f\u306f\u4ed5\u4e8b\u3067\u60b2\u3057\u307f\u306b\u7b54\u3048\u59cb\u3081\u307e\u3059\u3002",
          "\u3060\u304c\u3001\u30a2\u30fc\u30f4\u30a1\u30f3\u30c9\u3068\u30d0\u30d0\u30af\u306f\u6b62\u307e\u3089\u306a\u3044\u3002 \u30a2\u30ad\u30e9\u306f\u6b62\u307e\u3089\u306a\u3044\u3002 \u6226\u4e89\u306f\u6761\u7d04\u30c6\u30fc\u30d6\u30eb\u304b\u3089\u5b9f\u65bd\u306b\u79fb\u884c\u3057\u307e\u3059\u3002\u7a40\u7269\u306e\u78ba\u8a8d\u3001\u30b3\u30fc\u30c9\u306e\u9045\u5ef6\u3001\u691c\u67fb\u306e\u30c8\u30ea\u30ac\u30fc\u3001\u4e57\u7d44\u54e1\u540d\u7c3f\u3001\u8a8d\u8a3c\u59d4\u54e1\u4f1a\u3001\u305d\u3057\u3066\u8266\u968a\u304c\u7d04\u675f\u4ee5\u4e0a\u306e\u3082\u306e\u306b\u306a\u308b\u305f\u3081\u306e\u72ed\u3044\u30bf\u30a4\u30df\u30f3\u30b0\u3067\u3059\u3002 \u5f7c\u3089\u306e\u76ee\u7684\u306f\u3001\u3082\u306f\u3084\u4fee\u5fa9\u3092\u9632\u3050\u3053\u3068\u3060\u3051\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u305d\u308c\u306f\u30b7\u30fc\u30b1\u30f3\u30b9\u3092\u5f31\u3081\u3001\u53f8\u4ee4\u90e8\u306e\u80cc\u9aa8\u3092\u8584\u304f\u3057\u3001\u3059\u3079\u3066\u306e\u6210\u529f\u304c\u30c0\u30e1\u30fc\u30b8\u3092\u53d7\u3051\u3066\u5230\u7740\u3059\u308b\u3088\u3046\u306b\u3059\u308b\u3053\u3068\u3067\u3059\u3002",
          "\u30de\u30a4\u306f\u3068\u306b\u304b\u304f\u51fa\u767a\u3092\u5f37\u5236\u3059\u308b\u3002",
          "\u5f7c\u5973\u306e\u4f5c\u6226\u306f\u7121\u8b00\u306a\u4fb5\u7565\u3067\u306f\u306a\u3044\u3002 \u30d7\u30ec\u30c3\u30b7\u30e3\u30fc\u3067\u3059\u3002\u5f7c\u5973\u306f\u6a2a\u65ad\u306e\u30bf\u30a4\u30df\u30f3\u30b0\u3092\u30b3\u30f3\u30c8\u30ed\u30fc\u30eb\u3057\u3001\u7834\u58ca\u5de5\u4f5c\u304b\u3089\u8266\u968a\u3092\u5b88\u308a\u3001\u958b\u6226\u524d\u306b\u5cf6\u3092\u7a92\u606f\u3055\u305b\u308b\u6e96\u5099\u3092\u3057\u306a\u3051\u308c\u3070\u306a\u308a\u307e\u305b\u3093\u3002 \u30de\u30ea\u30a2\u304c\u307e\u3060\u653b\u6483\u3067\u304d\u306a\u3044\u5834\u5408\u3001\u30de\u30a4\u306f\u6700\u521d\u306e\u5175\u58eb\u304c\u7740\u9678\u3059\u308b\u524d\u306b\u5cf6\u306b\u5e30\u9084\u3092\u611f\u3058\u3055\u305b\u308b\u3067\u3057\u3087\u3046\u3002",
          "4\u96bb\u306e\u738b\u5ba4\u6307\u63ee\u8266\u304c\u3001\u5fa9\u5143\u3055\u308c\u305f\u30de\u30eb\u30e4\u30f3\u8266\u968a\u306e\u907a\u4f53\u3068\u5171\u306b\u822a\u6d77\u3057\u3066\u3044\u307e\u3059\u3002 30\u5e74\u524d\u306e\u5927\u60e8\u4e8b\u304b\u3089\u751f\u304d\u6b8b\u3063\u305f\u552f\u4e00\u306e\u822a\u6d77\u58eb\u3067\u3042\u308b\u30b8\u30a2\u30f3\u306f\u3001\u5f7c\u3092\u6700\u5f8c\u306e\u76ee\u6483\u8005\u3068\u3057\u305f\u6c34\u57df\u306b\u623b\u308a\u307e\u3059\u3002 \u30de\u30a4\u306f\u3001\u5f7c\u5973\u306e\u80cc\u5f8c\u306b\u3042\u308b\u672c\u571f\u304c\u307e\u3060\u6a5f\u4f1a\u3068\u3057\u3066\u6b20\u5e2d\u3092\u7406\u89e3\u3057\u3066\u3044\u308b\u4eba\u3005\u306b\u3088\u3063\u3066\u4e89\u308f\u308c\u3066\u3044\u308b\u3053\u3068\u3092\u77e5\u3063\u3066\u3001\u4ea4\u5dee\u70b9\u3092\u524d\u9032\u3055\u305b\u307e\u3059\u3002",
          "\u305d\u3057\u3066\u3001\u8266\u968a\u304c\u30e1\u30c3\u30bb\u30f3\u30b8\u30e3\u30fc\u306e\u5230\u9054\u7bc4\u56f2\u3092\u8d85\u3048\u3066\u79fb\u52d5\u3059\u308b\u4e00\u65b9\u3067\u3001\u672c\u571f\u306f\u66f2\u304c\u3063\u3066\u3044\u304d\u307e\u3059\u3002",
          "Mehrakan\u3067\u306f\u3001Arvand\u306f\u3001\u6cd5\u5f8b\u304c\u6b63\u3057\u304f\u6271\u308f\u308c\u308c\u3070\u3001\u5185\u5074\u304b\u3089\u738b\u56fd\u306b\u53d6\u3063\u3066\u4ee3\u308f\u3063\u3066\u3082\u79e9\u5e8f\u306e\u3088\u3046\u306b\u898b\u3048\u308b\u3053\u3068\u3092\u77e5\u3063\u3066\u3044\u308b\u4eba\u306e\u51b7\u9759\u306a\u5fcd\u8010\u529b\u3067\u7dca\u6025\u4e8b\u614b\u3092\u69cb\u7bc9\u3057\u307e\u3059\u3002 \u30d0\u30cf\u30e9\u30e0\u306f\u62d8\u675f\u3055\u308c\u3066\u3044\u307e\u3059\u3002\u30a2\u30b6\u30c7\u30fc\u306f\u9589\u3058\u8fbc\u3081\u3089\u308c\u3066\u3044\u307e\u3059\u3002 \u30a2\u30e9\u30b7\u30e5\u306f\u7f60\u306b\u306f\u3081\u3089\u308c\u3066\u3044\u307e\u3059\u3002\u30ae\u30d6\u306f\u58c1\u3092\u901a\u3057\u3066\u8033\u3092\u50be\u3051\u307e\u3059\u3002 \u6a5f\u68b0\u306f\u7d9a\u304d\u307e\u3059\u304c\u3001\u5225\u306e\u624b\u306e\u4e0b\u306b\u3042\u308a\u307e\u3059\u3002",
          "\u4f1a\u6240\u3067\u306f\u3001\u8239\u304c\u6d77\u4e0a\u306b\u3044\u308b\u9593\u3001\u6d77\u4eba\u306f\u5f7c\u306e\u7bc4\u56f2\u3092\u5e83\u3052\u307e\u3059\u3002",
          "\u8266\u968a\u306f\u3064\u3044\u306b\u60b2\u3057\u307f\u306b\u8010\u3048\u3089\u308c\u306a\u304b\u3063\u305f\u8ddd\u96e2\u3092\u8d8a\u3048\u307e\u3057\u305f\u3002",
          "\u706b\u5c71\u306e\u5cf6\u304c\u5730\u5e73\u7dda\u306b\u73fe\u308c\u307e\u3059\u3002\u6697\u304f\u3001\u6d3b\u767a\u3067\u3001\u7121\u95a2\u5fc3\u3067\u3059\u3002",
          "\u7740\u9678\u306f\u307e\u3060\u884c\u308f\u308c\u3066\u3044\u307e\u305b\u3093\u3002",
          "\u5cf6\u306f\u5f7c\u3089\u304c\u6765\u308b\u3053\u3068\u306b\u6c17\u3065\u3044\u3066\u3044\u307e\u305b\u3093\u3002"
        ],
        "wordCount": "\u8a9e\u6570\uff1a\u7d04112,000\u8a9e",
        "rights": "\u6a29\u5229\u30fb\u304a\u554f\u3044\u5408\u308f\u305b",
        "mapCaption": "\u6226\u7565\u8a08\u753b\u5730\u56f3 \u2014 \u7b2c2\u5dfb",
        "coverAlt": "\u8868\u7d19\uff1a \u53f0\u5e33\u306e\u5e1d\u56fd",
        "mapAlt": "\u5730\u56f3\uff1a \u53f0\u5e33\u306e\u5e1d\u56fd"
      },
      {
        "ordinal": "\u30ab\u30eb\u30c7\u30e9\u306e\u738b\u5ea7 \u7b2c3\u5dfb",
        "title": "\u5c71\u304c\u79d8\u3081\u3066\u3044\u305f\u3082\u306e",
        "paragraphs": [
          "\u6d77\u306f\u3082\u306f\u3084\u9045\u308c\u3066\u3044\u308b\u3082\u306e\u3092\u5206\u96e2\u3057\u307e\u305b\u3093\u3002",
          "\u30de\u30eb\u30e4\u30f3\u8266\u968a\u306f\u591c\u660e\u3051\u306b\u5230\u7740\u3057\u307e\u3059\u3002",
          "30\u5e74\u9593\u3001\u706b\u5c71\u306e\u5cf6\u306f\u672c\u571f\u304c\u8a18\u61b6\u3067\u3042\u308b\u3068\u4fe1\u3058\u3066\u3044\u307e\u3057\u305f\u3002\u6eba\u308c\u305f\u8239\u3001\u6b7b\u3093\u3060\u5175\u58eb\u3001\u5931\u308f\u308c\u305f\u540d\u524d\u3001\u305d\u3057\u3066\u5bae\u6bbf\u306e\u8a00\u8449\u306e\u4e0b\u306b\u5b89\u5168\u306b\u57cb\u3081\u3089\u308c\u305f\u904e\u53bb\u3002 \u4eca\u3001\u5357\u306e\u5730\u5e73\u7dda\u306f\u5e06\u3067\u3044\u3063\u3071\u3044\u3067\u3059\u3002 \u6614\u306e\u8ddd\u96e2\u306f\u3046\u307e\u304f\u3044\u304d\u307e\u305b\u3093\u3067\u3057\u305f\u3002 \u6c34\u306e\u5411\u3053\u3046\u5074\u306e\u50b7\u306f\u3001\u8239\u4f53\u3001\u6307\u63ee\u5b98\u3001\u76ee\u6483\u8005\u3001\u305d\u3057\u3066\u4e00\u4e16\u4ee3\u306b\u6e21\u3063\u3066\u623b\u3063\u3066\u304f\u308b\u6e96\u5099\u3092\u3057\u3066\u304d\u305f\u738b\u56fd\u306e\u91cd\u3055\u3092\u4f34\u3063\u3066\u623b\u3063\u3066\u304d\u307e\u3057\u305f\u3002",
          "\u30de\u30ea\u30a2\u304c\u623b\u3063\u3066\u304d\u307e\u3057\u305f\u3002",
          "\u3057\u304b\u3057\u3001\u30de\u30a4\u306f\u7740\u9678\u3057\u307e\u305b\u3093\u3002",
          "\u305d\u308c\u304c\u6700\u521d\u306e\u30b7\u30e7\u30c3\u30af\u3067\u3059\u3002 \u8266\u968a\u306f\u6c96\u5408\u306b\u7559\u307e\u308a\u3001\u76ee\u306b\u898b\u3048\u305a\u96a0\u308c\u3066\u3044\u3066\u3001\u6c88\u9ed9\u3092\u5727\u529b\u306b\u5909\u3048\u3066\u3044\u307e\u3059\u3002 \u3059\u3079\u3066\u306e\u76e3\u8996\u5854\u304c\u305d\u308c\u3092\u898b\u3066\u3044\u307e\u3059\u3002 \u3059\u3079\u3066\u306e\u99d0\u5c6f\u5730\u6307\u63ee\u5b98\u304c\u305d\u308c\u3092\u6570\u3048\u3066\u3044\u307e\u3059\u3002 \u5cf6\u306e\u3059\u3079\u3066\u306e\u52e2\u529b\u306f\u3001\u6700\u521d\u306e\u30de\u30ea\u30a2\u30f3\u5175\u58eb\u304c\u5cb8\u306b\u7740\u304f\u524d\u306b\u52d5\u304d\u59cb\u3081\u307e\u3059\u3002 \u30de\u30fc\u30ab\u30b9\u653f\u6a29\u306f\u307e\u3060\u4e0a\u9678\u3057\u3066\u3044\u306a\u3044\u3082\u306e\u3068\u6226\u3046\u3053\u3068\u304c\u3067\u304d\u306a\u3044\u305f\u3081\u3001\u9053\u8def\u3001\u98df\u6599\u3001\u691c\u554f\u6240\u3001\u8a18\u9332\u3001\u56da\u4eba\u3001\u5642\u3001\u6050\u6016\u306a\u3069\u3001\u307e\u3060\u5230\u9054\u53ef\u80fd\u306a\u3082\u306e\u306e\u5468\u8fba\u3092\u53b3\u3057\u304f\u3057\u3066\u3044\u307e\u3059\u3002",
          "\u8266\u968a\u306e\u5230\u7740\u3067\u5cf6\u306e\u5371\u6a5f\u304c\u7d42\u308f\u308b\u308f\u3051\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002",
          "\u305d\u308c\u304c\u66b4\u9732\u3055\u308c\u308b\u3002",
          "\u30b0\u30ec\u30a4\u30d5\u30c3\u30af\u3067\u306f\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u907f\u96e3\u6240\u4ee5\u4e0a\u306e\u3082\u306e\u306b\u306a\u3063\u305f\u8981\u585e\u3092\u6240\u6709\u3057\u3066\u3044\u307e\u3059\u3002 \u304b\u3064\u3066\u306f\u6a29\u529b\u304b\u3089\u306e\u8ddd\u96e2\u3060\u3051\u3092\u671b\u3093\u3067\u3044\u305f\u738b\u65cf\u306e\u935b\u51b6\u5c4b\u3067\u3042\u3063\u305f\u5f7c\u306f\u3001\u4eca\u3084\u30e2\u30fc\u30fb\u30d0\u30e9\u30b9\u306e\u5916\u3067\u6d3b\u52d5\u3059\u308b\u3053\u3068\u304c\u3067\u304d\u308b\u5cf6\u306e\u6700\u521d\u306e\u58ca\u308c\u3084\u3059\u3044\u69cb\u9020\u7269\u3092\u652f\u914d\u3057\u3066\u3044\u307e\u3059\u3002 \u30ea\u30a2\u3001\u30ea\u30d3\u30a2\u3001\u30ed\u30ea\u30c3\u30af\u3001\u305d\u3057\u3066\u5f7c\u306e\u5468\u308a\u306e\u6cbf\u5cb8\u306e\u9023\u7d61\u5148\u3067\u3001\u30b0\u30ec\u30a4\u30d5\u30c3\u30af\u306f\u30ea\u30b9\u30cb\u30f3\u30b0\u30dd\u30b9\u30c8\u3001\u30ec\u30b8\u30b9\u30bf\u30f3\u30b9\u30bb\u30eb\u3001\u305d\u3057\u3066\u30de\u30fc\u30ab\u30b9\u304c\u5206\u985e\u3067\u304d\u306a\u3044\u79e9\u5e8f\u306e\u59cb\u307e\u308a\u306b\u306a\u308a\u307e\u3059\u3002 \u305d\u3053\u304b\u3089\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u304b\u3064\u3066\u9244\u3092\u8aad\u3093\u3060\u3088\u3046\u306b\u5cf6\u3092\u8aad\u307f\u307e\u3059\uff1a\u5727\u529b\u3001\u7834\u58ca\u3001\u8ca0\u8377\u3001\u5931\u6557\u3001\u305d\u3057\u3066\u5d29\u58ca\u304c\u30ec\u30d0\u30ec\u30c3\u30b8\u306b\u5909\u3048\u308b\u3053\u3068\u304c\u3067\u304d\u308b\u6b63\u78ba\u306a\u30dd\u30a4\u30f3\u30c8\u3002",
          "\u5f7c\u306f\u7389\u5ea7\u306b\u5ea7\u3063\u3066\u3044\u307e\u305b\u3093\u3002",
          "\u3060\u304b\u3089\u3053\u305d\u3001\u4eba\u3005\u306f\u5f7c\u3092\u4fe1\u983c\u3057\u59cb\u3081\u307e\u3059\u3002",
          "\u5f7c\u3068\u4e00\u7dd2\u306b\u3044\u308b\u306e\u306f\u3001\u51ac\u306e\u72ec\u623f\u304b\u3089\u56de\u53ce\u3055\u308c\u305f\u6587\u66f8\u3067\u3042\u308a\u3001\u30de\u30fc\u30ab\u30b9\u304c\u30a2\u30a6\u30ec\u30ea\u30a6\u30b9\u738b\u306e\u6b7b\u306e\u516c\u5f0f\u8aac\u660e\u3092\u634f\u9020\u3057\u305f\u3053\u3068\u3092\u8a3c\u660e\u3057\u3066\u3044\u307e\u3059\u3002 \u8a3c\u62e0\u306f\u5b58\u5728\u3057\u307e\u3059\u3002\u3057\u304b\u3057\u3001\u8a3c\u62e0\u3060\u3051\u3067\u306f\u5224\u65ad\u3067\u304d\u307e\u305b\u3093\u3002 \u76ee\u6483\u8005\u304c\u5fc5\u8981\u3060\u3002\u4fdd\u8b77\u304c\u5fc5\u8981\u3060\u3002 \u66b4\u9732\u3055\u308c\u305f\u771f\u5b9f\u3092\u751f\u304d\u5ef6\u3073\u308b\u306e\u306b\u5341\u5206\u306a\u5f37\u529b\u306a\u653f\u6cbb\u69cb\u9020\u304c\u5fc5\u8981\u3060\u3002",
          "Mor Vallas\u306e\u4e2d\u3067\u3001\u30d8\u30ec\u30ca\u306f\u5f7c\u5973\u81ea\u8eab\u306e\u96a0\u3055\u308c\u305f\u30a2\u30fc\u30ab\u30a4\u30d6\u3092\u4fdd\u5b58\u3057\u3066\u3044\u307e\u3059\uff1a\u6539\u3056\u3093\u3055\u308c\u305f\u8a18\u9332\u3001\u507d\u306e\u5c01\u5370\u3001\u7ba1\u7406\u3055\u308c\u305f\u7d99\u627f\u3001\u305d\u3057\u3066\u30de\u30fc\u30ab\u30b9\u306e\u652f\u914d\u304c\u4f9d\u5b58\u3059\u308b\u88fd\u9020\u3055\u308c\u305f\u6b63\u5f53\u6027\u3002 \u5f7c\u5973\u306f\u30de\u30fc\u30ab\u30b9\u304c\u3057\u3066\u3044\u306a\u3044\u3053\u3068\u3092\u7406\u89e3\u3057\u3066\u3044\u307e\u3059\u3002\u7de8\u96c6\u3055\u308c\u305f\u771f\u5b9f\u306e\u4e0a\u306b\u7bc9\u304b\u308c\u305f\u7389\u5ea7\u306f\u3001\u6575\u304c\u305d\u308c\u3092\u653b\u6483\u3057\u305f\u3068\u304d\u306b\u306e\u307f\u5d29\u58ca\u3059\u308b\u308f\u3051\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u30ec\u30b3\u30fc\u30c9\u304c\u3082\u306f\u3084\u5618\u3092\u904b\u3076\u3053\u3068\u304c\u3067\u304d\u306a\u304f\u306a\u308b\u3068\u3001\u305d\u308c\u306f\u5d29\u58ca\u3057\u307e\u3059\u3002",
          "\u30de\u30fc\u30ab\u30b9\u306f\u3042\u3089\u3086\u308b\u8105\u5a01\u306b\u3055\u3089\u306a\u308b\u30b3\u30f3\u30c8\u30ed\u30fc\u30eb\u3067\u5bfe\u5fdc\u3057\u307e\u3059\u3002",
          "\u30c1\u30a7\u30c3\u30af\u30dd\u30a4\u30f3\u30c8\u306f\u5897\u3048\u307e\u3059\u3002\u98df\u3079\u7269\u306f\u8a31\u53ef\u306b\u306a\u308a\u307e\u3059\u3002 \u52d5\u304d\u304c\u7591\u308f\u308c\u307e\u3059\u3002\u30ab\u30b9\u30c8\u30c7\u30a3\u30c1\u30a7\u30fc\u30f3\u306f\u3001\u9593\u9055\u3063\u305f\u6642\u9593\u306b\u9593\u9055\u3063\u305f\u9053\u3092\u79fb\u52d5\u3059\u308b\u4eba\u3092\u98f2\u307f\u8fbc\u307f\u307e\u3059\u3002 \u5bae\u6bbf\u306f\u6050\u6016\u3001\u7af6\u4e89\u3001\u81ea\u5df1\u4fdd\u5b58\u306e\u90e8\u5c4b\u306b\u306a\u308a\u3001\u3059\u3079\u3066\u306e\u6d3e\u95a5\u304c\u8ab0\u304c\u9665\u843d\u304b\u3089\u751f\u304d\u6b8b\u308a\u3001\u8ab0\u304c\u305d\u308c\u304b\u3089\u5229\u76ca\u3092\u5f97\u308b\u3053\u3068\u304c\u3067\u304d\u308b\u304b\u3092\u8a08\u7b97\u3057\u307e\u3059\u3002 \u30de\u30fc\u30ab\u30b9\u306f\u81ea\u5206\u304c\u738b\u4f4d\u3092\u5b88\u3063\u3066\u3044\u308b\u3068\u4fe1\u3058\u3066\u3044\u307e\u3059\u3002 \u5b9f\u969b\u3001\u5f7c\u306f\u738b\u5ea7\u304c\u5f31\u3059\u304e\u3066\u3001\u305d\u308c\u304c\u4e3b\u5f35\u3059\u308b\u738b\u56fd\u3092\u4fdd\u6301\u3059\u308b\u3053\u3068\u304c\u3067\u304d\u306a\u3044\u3053\u3068\u3092\u8a3c\u660e\u3057\u3066\u3044\u307e\u3059\u3002",
          "\u305d\u308c\u304b\u3089\u30a8\u30ea\u30a2\u30f3\u30ca\u306f\u9023\u308c\u53bb\u3089\u308c\u308b\u3002",
          "30\u5e74\u9593\u3001\u5f7c\u5973\u306f\u53e4\u3044\u707d\u5bb3\u304c\u623b\u3063\u3066\u3053\u306a\u304b\u3063\u305f\u552f\u4e00\u306e\u30de\u30ea\u30a2\u30f3\u306e\u4eba\u751f\u3068\u3057\u3066\u5cf6\u306b\u4f4f\u3093\u3067\u304d\u307e\u3057\u305f\u3002 \u30b7\u30a7\u30f3\u306e\u4ea1\u304f\u306a\u3063\u305f\u59b9\u3002\u30de\u30a4\u306e\u53d4\u6bcd\u3055\u3093\u3002 \u56da\u308f\u308c\u3001\u6c88\u9ed9\u3001\u5bae\u6bbf\u306e\u5371\u967a\u3001\u305d\u3057\u3066\u5f7c\u5973\u304c\u4ea1\u304f\u306a\u3063\u305f\u3068\u66f8\u304b\u308c\u305f\u6b74\u53f2\u306e\u4e2d\u3067\u751f\u304d\u3066\u3044\u308b\u3068\u3044\u3046\u9577\u3044\u8ffd\u653e\u304b\u3089\u751f\u304d\u6b8b\u3063\u305f\u5973\u6027\u3002 \u30de\u30fc\u30ab\u30b9\u306e\u6a5f\u68b0\u304c\u5f7c\u5973\u3092\u62d8\u675f\u30c1\u30a7\u30fc\u30f3\u306b\u5f15\u304d\u8fbc\u3080\u3068\u3001\u5cf6\u306f\u307e\u3060\u4f55\u3092\u596a\u3063\u305f\u306e\u304b\u7406\u89e3\u3057\u3066\u3044\u307e\u305b\u3093\u3002 \u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u77e5\u3063\u3066\u3044\u307e\u3059\u3002\u30a2\u30b7\u30e5\u30dc\u30fc\u30f3\u3082\u77e5\u3063\u3066\u3044\u307e\u3059\u3002 \u305d\u3057\u3066\u3001\u30b7\u30b9\u30c6\u30e0\u304c\u98f2\u307f\u8fbc\u3093\u3060\u4eba\u306e\u4fa1\u5024\u3092\u8a8d\u8b58\u3059\u308b\u3068\u3001\u6551\u52a9\u306f\u500b\u4eba\u7684\u306a\u3082\u306e\u4ee5\u4e0a\u306e\u3082\u306e\u306b\u306a\u308a\u307e\u3059\u3002 \u305d\u308c\u306f\u653f\u6cbb\u6226\u4e89\u306b\u306a\u308b\u3002",
          "\u6226\u4e89\u306f\u968e\u5c64\u7684\u306b\u5e83\u304c\u3063\u3066\u3044\u304d\u307e\u3059\u3002",
          "\u5bae\u6bbf\u306b\u5bfe\u3059\u308b\u7826\u3002\u6c88\u9ed9\u306b\u5bfe\u3059\u308b\u8266\u968a\u3002 \u5f93\u9806\u306b\u5bfe\u3059\u308b\u98e2\u3048\u3002\u516c\u5f0f\u306e\u6b74\u53f2\u306b\u5bfe\u3059\u308b\u8a3c\u62e0\u3002 \u5cf6\u306e\u5b64\u7acb\u306b\u5bfe\u3059\u308b\u672c\u571f\u306e\u4e3b\u5f35\u3002 \u305d\u308c\u3092\u6240\u6709\u3057\u3088\u3046\u3068\u3057\u305f\u4eba\u3005\u306b\u5bfe\u3059\u308b\u4e88\u8a00\u3002",
          "\u4e00\u90e8\u306e\u4eba\u306b\u3068\u3063\u3066\u306f\u3001\u30de\u30eb\u30e4\u30f3\u8266\u968a\u304c\u6551\u52a9\u3092\u3082\u305f\u3089\u3057\u3066\u304f\u308c\u307e\u3059\u3002 \u4ed6\u306e\u8005\u306b\u3068\u3063\u3066\u306f\u4fb5\u7565\u3002\u4ed6\u306e\u8005\u306b\u3068\u3063\u3066\u306f\u307e\u3060\u3001\u53e4\u3044\u4e88\u8a00\u304c\u4eba\u9593\u306e\u30b3\u30f3\u30c8\u30ed\u30fc\u30eb\u3092\u8d85\u3048\u3066\u52d5\u304d\u59cb\u3081\u305f\u3068\u3044\u3046\u8a3c\u62e0\u3060\u3002 \u30de\u30a4\u306f\u8239\u3092\u9023\u308c\u3066\u304d\u307e\u3057\u305f\u304c\u3001\u8239\u3060\u3051\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u5f7c\u5973\u306f\u30de\u30ea\u30a2\u306e\u4e3b\u5f35\u3001\u6eba\u6b7b\u3057\u305f\u8266\u968a\u306e\u30b8\u30e3\u30f3\u306e\u8a18\u61b6\u3001\u30a8\u30ea\u30a2\u30f3\u30ca\u306e\u672a\u89e3\u6c7a\u306e\u6b74\u53f2\u3001\u305d\u3057\u3066\u65e9\u3059\u304e\u308b\u4e0a\u9678\u304c\u5cf6\u3092\u5f7c\u5973\u306b\u5bfe\u3057\u3066\u56e3\u7d50\u3055\u305b\u308b\u304b\u3082\u3057\u308c\u306a\u3044\u3053\u3068\u3092\u77e5\u3063\u3066\u3044\u308b\u6307\u63ee\u5b98\u306e\u53b3\u3057\u3044\u898f\u5f8b\u3092\u3082\u305f\u3089\u3057\u307e\u3059\u3002 \u5f7c\u5973\u306e\u6700\u521d\u306e\u30ad\u30e3\u30f3\u30da\u30fc\u30f3\u306f\u81ea\u5236\u3067\u3059\u3002 \u5f7c\u5973\u306e\u6b66\u5668\u306f\u5727\u529b\u3067\u3059\u3002 \u5f7c\u5973\u306e\u6226\u5834\u306f\u5cf6\u81ea\u8eab\u306e\u6050\u6016\u3060\u3002",
          "\u8266\u968a\u304c\u5f85\u6a5f\u3057\u3066\u3044\u308b\u9593\u3001\u5cf6\u306f\u81ea\u3089\u653b\u6483\u3092\u4ed5\u639b\u3051\u307e\u3059\u3002",
          "\u30d0\u30ea\u30c3\u30af\u306f\u5c71\u306e\u4e2d\u306e\u5bc6\u9589\u3055\u308c\u305f\u90e8\u5c4b\u306b\u5411\u304b\u3063\u3066\u9032\u307f\u307e\u3059\u3002\u3053\u306e\u5834\u6240\u306f\u3001\u516c\u306e\u4e88\u8a00\u304b\u3089\u53d6\u308a\u9664\u304b\u308c\u305f\u30b3\u30b9\u30c8\u6761\u9805\u306b\u7d50\u3073\u3064\u3044\u3066\u3044\u307e\u3059\u3002 \u53e4\u3044\u8056\u53e5\u306f\u6c7a\u3057\u3066\u5358\u306a\u308b\u7d04\u675f\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3067\u3057\u305f\u3002 \u305d\u308c\u306f\u4f1a\u8a08\u3067\u3057\u305f\u3002 \u5c71\u304c\u6301\u3063\u3066\u3044\u305f\u3082\u306e\u306f\u5fd8\u308c\u3089\u308c\u307e\u305b\u3093\u3067\u3057\u305f\u3002 \u4fdd\u6301\u3055\u308c\u3066\u3044\u305f\u3002\u305d\u3057\u3066\u4eca\u3001\u305d\u308c\u3092\u57cb\u3081\u7d9a\u3051\u3066\u3044\u305f\u6761\u4ef6\u304c\u5d29\u308c\u59cb\u3081\u3066\u3044\u308b\u3002",
          "\u6d77\u306f\u307e\u3060\u6a2a\u305f\u308f\u3063\u3066\u3044\u307e\u3059\u3002",
          "\u6708\u306f\u9280\u306b\u8840\u3092\u6d41\u3059\u3002",
          "\u5c71\u306f\u8d64\u3092\u98f2\u307f\u307e\u3059\u3002",
          "\u30cf\u30fc\u30c8\u304c\u4e0a\u6607\u3057\u59cb\u3081\u307e\u3059\u3002",
          "\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306f\u3001\u5f7c\u304c\u3088\u308a\u5fc5\u8981\u3068\u3055\u308c\u308b\u3088\u3046\u306b\u306a\u308b\u306e\u3067\u3001\u3088\u308a\u5371\u967a\u306b\u306a\u308a\u307e\u3059\u3002 \u5f7c\u306f\u30eb\u30fc\u30eb\u3092\u4e3b\u5f35\u3057\u307e\u305b\u3093\u304c\u3001\u3059\u3079\u3066\u306e\u5371\u6a5f\u306f\u5f7c\u306b\u5411\u304b\u3063\u3066\u3044\u307e\u3059\u3002\u4f9b\u7d66\u3001\u58eb\u6c17\u3001\u5730\u7406\u3001\u8a3c\u62e0\u3001\u5fe0\u8aa0\u5fc3\u3001\u30bf\u30a4\u30df\u30f3\u30b0\u3001\u305d\u3057\u3066\u7d50\u679c\u3067\u3059\u3002 \u30de\u30fc\u30ab\u30b9\u306b\u306f\u6307\u63ee\u6a29\u304c\u3042\u308a\u307e\u3059\u304c\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306b\u306f\u69cb\u9020\u304c\u3042\u308a\u307e\u3059\u3002 \u30de\u30fc\u30ab\u30b9\u306f\u6050\u308c\u3066\u3044\u307e\u3059\u304c\u3001\u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306b\u306f\u307e\u3060\u9078\u3076\u4eba\u304c\u3044\u307e\u3059\u3002 \u30de\u30fc\u30ab\u30b9\u306f\u8857\u3092\u624b\u306b\u5165\u308c\u305f\u304c\u3001\u5cf6\u306e\u4fe1\u983c\u306f\u5f97\u3089\u308c\u306a\u304b\u3063\u305f\u3002",
          "\u8266\u968a\u304c\u3064\u3044\u306b\u4e0a\u9678\u3059\u308b\u3068\u3001\u3059\u3079\u3066\u306e\u540c\u76df\u306f\u66ab\u5b9a\u7684\u306a\u3082\u306e\u306b\u306a\u308a\u307e\u3059\u3002",
          "\u6a29\u9650\u306f\u3082\u306f\u3084\u6e05\u6f54\u306b\u7d99\u627f\u3055\u308c\u305f\u308a\u3001\u5b89\u5168\u306b\u8a18\u9332\u3055\u308c\u305f\u308a\u3001\u58c1\u3060\u3051\u3067\u5f37\u5236\u3055\u308c\u305f\u308a\u3059\u308b\u3053\u3068\u306f\u3042\u308a\u307e\u305b\u3093\u3002 Marya\u3055\u3093\u306f\u8a8d\u77e5\u3092\u6c42\u3081\u3066\u3044\u307e\u3059\u3002Greyhook\u3055\u3093\u306f\u5618\u3092\u7834\u308b\u306e\u306b\u5341\u5206\u306a\u5f37\u3055\u306e\u8a3c\u62e0\u3092\u6c42\u3081\u3066\u3044\u307e\u3059\u3002 \u30d8\u30ec\u30ca\u306f\u3001\u518d\u3073\u305d\u308c\u3092\u57cb\u3081\u3088\u3046\u3068\u3059\u308b\u4eba\u3005\u304b\u3089\u771f\u5b9f\u3092\u5b88\u308b\u3053\u3068\u3092\u671b\u3093\u3067\u3044\u307e\u3059\u3002 \u30f4\u30a1\u30ea\u30c3\u30af\u306f\u5c71\u306e\u7b54\u3048\u3092\u6c42\u3081\u3066\u3044\u308b\u3002 \u30de\u30fc\u30ab\u30b9\u306f\u3001\u3059\u3067\u306b\u5f7c\u306e\u624b\u304b\u3089\u6ed1\u308a\u843d\u3061\u3066\u3044\u308b\u738b\u56fd\u304b\u3089\u306e\u670d\u5f93\u3092\u671b\u3093\u3067\u3044\u307e\u3059\u3002",
          "\u6226\u4e89\u306f\u3082\u306f\u3084\u9818\u571f\u3060\u3051\u306e\u3082\u306e\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002",
          "\u4f55\u304c\u8d77\u3053\u3063\u305f\u306e\u304b\u3001\u8ab0\u304c\u30de\u30fc\u30ab\u30b9\u306e\u5f8c\u3092\u652f\u914d\u3059\u308b\u306e\u304b\u3001\u305d\u3057\u3066\u5cf6\u304c\u907f\u3051\u308b\u305f\u3081\u306b\u5efa\u3066\u3089\u308c\u305f\u771f\u5b9f\u3092\u751f\u304d\u5ef6\u3073\u308b\u3053\u3068\u304c\u3067\u304d\u308b\u304b\u3069\u3046\u304b\u3092\u5b9a\u7fa9\u3059\u308b\u6a29\u5229\u304c\u3042\u308a\u307e\u3059\u3002",
          "\u30de\u30fc\u30ab\u30b9\u306e\u653f\u6a29\u304c\u5d29\u58ca\u3059\u308b\u306e\u306f\u30011\u3064\u306e\u8ecd\u968a\u304c\u305d\u308c\u3092\u5916\u90e8\u304b\u3089\u7834\u58ca\u3057\u305f\u304b\u3089\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u305d\u308c\u3092\u7d50\u3073\u3064\u3051\u3066\u3044\u308b\u661f\u7cfb\u304c\u5f7c\u3092\u5185\u5074\u304b\u3089\u88cf\u5207\u308a\u59cb\u3081\u3066\u3044\u308b\u305f\u3081\u3001\u843d\u3061\u3066\u3057\u307e\u3044\u307e\u3059\u3002 Mor Vallas\u306e\u5916\u306e\u7fa4\u8846\u306f\u3001\u3082\u306f\u3084\u547d\u4ee4\u3092\u5f85\u3064\u7fa4\u8846\u306e\u3088\u3046\u306b\u632f\u308b\u821e\u3046\u3053\u3068\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u65b9\u5411\u306b\u306a\u3063\u3066\u3044\u307e\u3059\u3002",
          "\u305d\u308c\u304b\u3089\u5c71\u304c\u52d5\u304d\u307e\u3059\u3002",
          "\u7d50\u679c\u3068\u3057\u3066\u89e3\u6c7a\u3055\u308c\u305f\u3082\u306e\u3067\u306f\u306a\u304f\u3001\u7ba1\u7406\u3055\u308c\u305f\u3082\u306e\u304c\u8fd4\u3055\u308c\u307e\u3059\u3002 \u57cb\u3082\u308c\u305f\u6b74\u53f2\u306f\u3001\u6148\u60b2\u3068\u3057\u3066\u3084\u3063\u3066\u304f\u308b\u308f\u3051\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u652f\u6255\u3044\u306e\u305f\u3081\u306b\u63d0\u793a\u3055\u308c\u305f\u50b5\u52d9\u3068\u3057\u3066\u5230\u7740\u3057\u307e\u3059\u3002 \u9810\u8a00\u306f\u3082\u306f\u3084\u5bae\u6bbf\u306e\u8a00\u8449\u3001\u30f4\u30a1\u30eb\u30ab\u30f3\u306e\u8a18\u61b6\u3001\u307e\u305f\u306f\u672c\u571f\u306e\u89e3\u91c8\u306b\u3088\u3063\u3066\u652f\u914d\u3055\u308c\u3066\u3044\u308b\u8a69\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002 \u305d\u308c\u306f\u3001\u305d\u308c\u3092\u4f7f\u7528\u3057\u3088\u3046\u3068\u3057\u305f\u308a\u3001\u6291\u5727\u3057\u3088\u3046\u3068\u3057\u305f\u308a\u3001\u751f\u304d\u6b8b\u308d\u3046\u3068\u3057\u305f\u308a\u3059\u308b\u3059\u3079\u3066\u306e\u4eba\u306b\u4f5c\u7528\u3059\u308b\u529b\u306b\u306a\u308a\u307e\u3057\u305f\u3002",
          "\u7d50\u5c40\u3001\u30de\u30fc\u30ab\u30b9\u306e\u652f\u914d\u306f\u5d29\u58ca\u3059\u308b\u3002 \u5cf6\u306e\u5b64\u7acb\u306f\u6c38\u9060\u306b\u7d42\u308f\u308b\u3002 \u30a8\u30a4\u30c9\u30ea\u30a2\u30f3\u306e\u7acb\u5834\u306f\u5426\u5b9a\u3067\u304d\u306a\u304f\u306a\u308b\u3002 \u30de\u30a4\u306e\u5230\u7740\u306f\u5cf6\u3092\u6c38\u9060\u306b\u5909\u3048\u307e\u3057\u305f\u3002 \u30a8\u30ea\u30a2\u30ca\u306e\u751f\u5b58\u306f\u3082\u306f\u3084\u79c1\u7684\u306a\u50b7\u3067\u306f\u306a\u304f\u3001\u6eba\u308c\u305f\u8266\u968a\u3001\u672c\u571f\u3001\u305d\u3057\u3066\u7389\u5ea7\u306e\u58ca\u308c\u305f\u6b74\u53f2\u3092\u7d50\u3076\u653f\u6cbb\u7684\u4e8b\u5b9f\u3067\u3059\u3002",
          "\u3057\u304b\u3057\u3001\u5d29\u58ca\u306f\u548c\u89e3\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002",
          "\u5cf6\u306f\u307e\u3060\u7d71\u6cbb\u3055\u308c\u3066\u3044\u307e\u305b\u3093\u3002 \u771f\u5b9f\u306f\u8868\u9762\u5316\u3057\u307e\u3057\u305f\u304c\u3001\u6a29\u5a01\u306f\u6700\u7d42\u7684\u306a\u5f62\u3092\u898b\u3064\u3051\u3066\u3044\u307e\u305b\u3093\u3002 \u65e7\u4e16\u754c\u306f\u5d29\u58ca\u3057\u305f\u3002 \u65b0\u3057\u3044\u4eba\u306f\u307e\u3060\u7acb\u3064\u65b9\u6cd5\u3092\u5b66\u3093\u3067\u3044\u307e\u305b\u3093\u3002",
          "\u6e05\u7b97\u304c\u59cb\u307e\u308a\u307e\u3057\u305f\u3002",
          "\u307e\u3060\u5b8c\u6210\u3057\u3066\u3044\u307e\u305b\u3093\u3002"
        ],
        "wordCount": "\u8a9e\u6570\uff1a120,000\u8a9e",
        "rights": "\u6a29\u5229\u30fb\u304a\u554f\u3044\u5408\u308f\u305b",
        "mapCaption": "\u9032\u884c\u4e2d\u306e\u4f5c\u6226\u5730\u56f3 \u2014 \u7b2c3\u5dfb",
        "coverAlt": "\u8868\u7d19\uff1a \u5c71\u304c\u79d8\u3081\u3066\u3044\u305f\u3082\u306e",
        "mapAlt": "\u5730\u56f3\uff1a \u5c71\u304c\u79d8\u3081\u3066\u3044\u305f\u3082\u306e"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "\u9759\u5bc2\u3068\u71c3\u713c",
      "The Empire of Ledgers": "\u53f0\u5e33\u306e\u5e1d\u56fd",
      "What the Mountain Kept": "\u5c71\u304c\u79d8\u3081\u3066\u3044\u305f\u3082\u306e",
      "The Imperial Capital": "\u5e1d\u90fd"
    }
  },
  "zh-cn": {
    "meta": {
      "title": "\u706b\u5c71\u53e3\u738b\u5ea7\u5c0f\u8bf4 | \u653f\u6cbb\u6218\u4e89\u5e7b\u60f3",
      "description": "\u63a2\u7d22 Mustafa EL Ahwal \u521b\u4f5c\u7684\u706b\u5c71\u53e3\u738b\u5ea7\u5c0f\u8bf4\u7cfb\u5217\uff0c\u8fd9\u662f\u4e00\u5957\u4ece\u9759\u6b62\u4e0e\u71c3\u70e7\u5f00\u59cb\u7684\u653f\u6cbb\u6218\u4e89\u5e7b\u60f3\u624b\u7a3f\u3002"
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "\u5c0f\u8bf4"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "\u4e09\u90e8\u5173\u4e8e\u538b\u529b\u3001\u7ee7\u627f\u4e0e\u5236\u5ea6\u5d29\u584c\u7684\u4f5c\u54c1\uff1a\u4e00\u5957\u9ad8\u7ea7\u653f\u6cbb\u6218\u4e89\u5e7b\u60f3\uff0c\u6743\u529b\u5728\u519b\u961f\u884c\u8fdb\u4e4b\u524d\u5f88\u4e45\uff0c\u5c31\u5df2\u901a\u8fc7\u8bae\u4f1a\u3001\u8d26\u7c3f\u548c\u88ab\u63a9\u57cb\u7684\u5408\u6cd5\u6027\u6d41\u52a8\u3002"
      }
    ],
    "books": [
      {
        "ordinal": "\u706b\u5c71\u53e3\u738b\u5ea7 \u7b2c\u4e00\u90e8",
        "title": "\u9759\u6b62\u4e0e\u71c3\u70e7",
        "paragraphs": [
          "\u8be5\u5c9b\u901a\u8fc7\u63a7\u5236\u5176\u4eba\u6c11\u88ab\u5141\u8bb8\u8bb0\u4f4f\u7684\u4e1c\u897f\u800c\u5e78\u5b58\u4e0b\u6765\u3002",
          "\u4e09\u5341\u5e74\u6765\uff0c\u5965\u96f7\u5229\u4e9a\u706b\u5c71\u738b\u56fd\u4e00\u76f4\u751f\u6d3b\u5728\u4e24\u79cd\u5371\u9669\u4e4b\u95f4\uff1a\u4e0a\u9762\u7684\u5c71\u8109\u548c\u4e0e\u5927\u9646\u9694\u7edd\u7684\u6d77\u6d0b\u3002 \u5b83\u7684\u9996\u90fd\u83ab\u5c14\u74e6\u62c9\u65af\uff08 Mor Vallas \uff09\u901a\u8fc7\u6cd5\u5f8b\u3001\u8bb0\u5f55\u3001\u4eea\u5f0f\u548c\u7cbe\u5fc3\u4fdd\u5b58\u7684\u8fc7\u53bb\u7248\u672c\u6765\u7ba1\u7406\u3002 \u5b98\u65b9\u7684\u9884\u8a00\u5df2\u7ecf\u7f29\u77ed\u3002 \u65e7\u7684\u8bd7\u53e5\u5df2\u7ecf\u88ab\u57cb\u846c\u4e86\u3002 \u6b7b\u8005\u53ea\u6709\u5728\u6743\u529b\u5141\u8bb8\u4ed6\u4eec\u88ab\u547d\u540d\u65f6\u624d\u4f1a\u88ab\u547d\u540d\u3002 \u738b\u5ba4\u5386\u53f2\u5df2\u6210\u4e3a\u6cd5\u5f8b\uff0c\u738b\u4f4d\u53d7\u5230\u6c89\u9ed8\u7684\u4fdd\u62a4\u3002",
          "\u4f46\u662f\u5927\u6d77\u5df2\u7ecf\u6d88\u5931\u4e86\u3002",
          "\u6ca1\u6709\u6f6e\u6c50\uff0c\u6ca1\u6709\u6c34\u6d41\u3002 \u6ca1\u6709\u98ce\u3002\u6b7b\u9c7c\u88ab\u51b2\u4e0a\u5cb8\u3002 \u8fd9\u5ea7\u5c71\u5f00\u59cb\u4ee5\u4e0d\u540c\u7684\u65b9\u5f0f\u547c\u5438\u3002 \u5728\u5e02\u573a\u4e0a\uff0c\u8001\u5987\u4eba\u8bb0\u5f97\u7267\u5e08\u505c\u6b62\u8bf4\u8bdd\u7684\u53f0\u8bcd\u3002 \u5728\u5ced\u58c1\u4e2d\uff0c\u74e6\u5c14\u574e\u4eba\u770b\u5230\u7684\u8ff9\u8c61\u4e0e\u5373\u5c06\u5230\u671f\u7684\u503a\u52a1\u76f8\u540c\u3002",
          "\u963f\u5fb7\u91cc\u5b89\uff08 Adrian \uff09\u662f\u6cbf\u6d77\u57ce\u9547\u63d0\u5229\u6d1b\u65af\uff08 Tyrellos \uff09\u7684\u7687\u5ba4\u94c1\u5320\uff0c\u591a\u5e74\u6765\u4e00\u76f4\u8bd5\u56fe\u751f\u6d3b\u5728\u5bab\u6bbf\u6545\u4e8b\u4e4b\u5916\u3002 \u4ed6\u9009\u62e9\u953b\u9020\u800c\u4e0d\u662f\u5bab\u5ef7\uff0c\u5de5\u4f5c\u800c\u4e0d\u662f\u7ee7\u627f\uff0c\u71a8\u70eb\u6709\u6bd2\u7684\u5bab\u5ef7\u5267\u9662\u3002 \u4ed6\u4e0d\u60f3\u8981\u738b\u4f4d\uff0c\u4e0d\u60f3\u8981\u65d7\u5e1c\uff0c\u4e0d\u60f3\u8981\u8ffd\u968f\u8005\u3002 \u53ea\u6709\u8bda\u5b9e\u7684\u52b3\u52a8\u548c\u4fdd\u6301\u6709\u7528\u800c\u4e0d\u88ab\u62e5\u6709\u7684\u6743\u5229\u3002",
          "\u7136\u540e\uff0c\u5e02\u573a\u6597\u4e89\u6539\u53d8\u4e86\u4e00\u5207\u3002",
          "\u5f53\u963f\u5fb7\u91cc\u5b89\u3001\u9762\u5305\u5e08\u683c\u96f7\u683c\u548c\u5c60\u592b\u6258\u9a6c\u65af\u4fdd\u62a4\u4e00\u540d\u5e74\u8f7b\u5973\u5b50\u514d\u53d7\u66b4\u529b\u4fb5\u5bb3\u65f6\uff0c\u6cd5\u5f8b\u5e76\u4e0d\u5956\u52b1\u5979\u4eec\u3002 \u5b83\u5c06\u4ed6\u4eec\u675f\u7f1a\u8d77\u6765\u3002\u7fa4\u4f17\u770b\u5230\u4e86\u52c7\u6c14\uff1b\u738b\u51a0\u770b\u5230\u4e86\u6df7\u4e71\u3002 \u827e\u5fb7\u91cc\u5b89\u56e0\u4e3a\u81ea\u5df1\u7684\u9c9c\u8840\u800c\u83b7\u5f97\u4e86\u81ea\u7531\uff0c\u5e76\u62d2\u7edd\u79bb\u5f00\u4ed6\u7684\u670b\u53cb\u3002 \u8fd9\u4e00\u9009\u62e9\u6bd4\u4efb\u4f55\u5b98\u65b9\u8ba2\u5355\u90fd\u8981\u5feb\u3002 \u5f53\u5bab\u6bbf\u542c\u5230\u5b83\u65f6\uff0c\u963f\u5fb7\u91cc\u5b89\u4e0d\u518d\u4ec5\u4ec5\u662f\u4e00\u4e2a\u94c1\u5320\u3002 \u4ed6\u5df2\u7ecf\u6210\u4e3a\u4e00\u4e2a\u6cd5\u5ead\u65e0\u6cd5\u63a7\u5236\u7684\u6545\u4e8b\u3002",
          "\u5965\u52d2\u7559\u56fd\u738b\u4e86\u89e3\u6545\u4e8b\u7684\u5371\u9669\u3002 \u4ed6\u8001\u4e86\uff0c\u7d2f\u4e86\uff0c\u5468\u56f4\u90fd\u662f\u4ee5\u4e0d\u540c\u65b9\u5f0f\u8861\u91cf\u751f\u5b58\u7684\u987e\u95ee\uff0c\u4ed6\u77e5\u9053\u5965\u857e\u8389\u4e9a\u5efa\u7acb\u5728\u5df2\u7ecf\u7834\u88c2\u7684\u57fa\u7840\u4e4b\u4e0a\uff1a\u6539\u53d8\u9884\u8a00\uff0c\u74e6\u5c14\u574e\u7a81\u88ad\uff0c\u4f9b\u5e94\u4e0d\u8db3\uff0c\u8d22\u653f\u7d27\u5f20\uff0c\u4ee5\u53ca\u4e00\u4e2a\u76f8\u4fe1\u670d\u4ece\u4e0e\u5408\u6cd5\u6027\u76f8\u540c\u7684\u738b\u5b50\u3002 \u9a6c\u5e93\u65af\u806a\u660e\u3001\u53d7\u4f24\u3001\u6e34\u671b\u88ab\u770b\u5230\uff0c\u5e76\u4e14\u8d8a\u6765\u8d8a\u613f\u610f\u5c06\u8868\u73b0\u8bef\u8ba4\u4e3a\u662f\u89c4\u5219\u3002 \u5728\u963f\u4ec0\u672c\u7684\u5c0f\u5fc3\u7ffc\u7ffc\u4e0b\uff0c\u4ed6\u4e86\u89e3\u5230\u6743\u529b\u53ef\u4ee5\u88ab\u4e0a\u6f14\u3001\u8bb0\u5f55\u3001\u91cd\u590d\uff0c\u5e76\u4e14\u770b\u8d77\u6765\u662f\u4e0d\u53ef\u907f\u514d\u7684\u3002",
          "\u5728\u6b7b\u6d77\u4e0a\u65b9\u7684\u5357\u90e8\u5821\u5792\u683c\u96f7\u80e1\u514b\uff0c\u963f\u5fb7\u91cc\u5b89\u6ce8\u5b9a\u8981\u53d7\u5230\u60e9\u7f5a\u3002 \u76f8\u53cd\uff0c\u4ed6\u53d1\u73b0\u4e86\u4e00\u5835\u5145\u6ee1\u5f31\u70b9\u7684\u5899\uff0c\u4f9d\u9760\u4e60\u60ef\u751f\u5b58\u7684\u58eb\u5175\uff0c\u4ee5\u53ca\u4e00\u573a\u5df2\u7ecf\u901a\u8fc7\u94f0\u94fe\u3001\u9501\u3001\u5de1\u903b\u95f4\u9699\u3001\u8d26\u7c3f\u3001\u98df\u54c1\u5e97\u548c\u4eba\u4eec\u6253\u7b97\u6084\u6084\u6253\u7834\u738b\u56fd\u65f6\u4f7f\u7528\u7684\u770b\u4e0d\u89c1\u7684\u8def\u7ebf\u7684\u6218\u4e89\u3002 \u5f53\u74e6\u5c14\u574e\u4eba\u7f62\u5de5\u65f6\uff0c\u963f\u5fb7\u91cc\u5b89\u4e0d\u662f\u4f5c\u4e3a\u4e00\u4e2a\u738b\u5b50\uff0c\u800c\u662f\u4f5c\u4e3a\u4e00\u4e2a\u7406\u89e3\u538b\u529b\u7684\u4eba\uff1a\u5b83\u5728\u54ea\u91cc\u805a\u96c6\uff0c\u5b83\u5728\u54ea\u91cc\u7834\u88c2\uff0c\u4ee5\u53ca\u5728\u5d29\u6e83\u5f00\u59cb\u4e4b\u524d\u5fc5\u987b\u52a0\u5f3a\u4ec0\u4e48\u3002",
          "\u74e6\u5c14\u574e\u4eba\u5e76\u4e0d\u662f\u4e00\u4e2a\u9065\u8fdc\u7684\u8ff7\u4fe1\u3002 \u4ed6\u4eec\u6709\u7ec4\u7ec7\uff0c\u6709\u8010\u5fc3\uff0c\u5728\u9700\u8981\u65f6\u5f88\u6b8b\u5fcd\u3002 \u5728\u706b\u5c71\u5ca9\u4e2d\uff0c\u8001\u56fd\u738b\u548c\u96c4\u5fc3\u52c3\u52c3\u7684\u5144\u5f1f\u4eec\u6743\u8861\u5bf9\u9965\u997f\u7684\u9884\u8a00\uff0c\u5bf9\u6218\u7565\u7684\u62a5\u590d\u3002 \u4ed6\u4eec\u4e0d\u4ec5\u7a81\u88ad\u6751\u5e84\u3002 \u4ed6\u4eec\u653b\u51fb\u786e\u5b9a\u6027\u3002\u8c37\u7269\u3001\u8239\u53ea\u3001\u8bb0\u5f55\u3001\u5de1\u903b\u6a21\u5f0f\u548c\u6050\u60e7\u6210\u4e3a\u6b66\u5668\u3002 \u4ed6\u4eec\u5bf9\u8d70\u5eca\u7684\u63a7\u5236\u2014\u4f4e\u5730\u548c\u5c71\u8109\u4e4b\u95f4\u7684\u72ed\u7a84\u5589\u5499\u2014\u5c06\u5730\u7406\u8f6c\u5316\u4e3a\u6743\u529b\uff0c\u901a\u8fc7\u5b83\u7684\u6bcf\u4e00\u4e2a\u52a8\u4f5c\u90fd\u8981\u4ed8\u51fa\u4ee3\u4ef7\u3002",
          "\u968f\u7740\u88ad\u51fb\u7684\u8513\u5ef6\u548c\u5c9b\u5c7f\u77ed\u7f3a\u7684\u52a0\u5267\uff0c\u963f\u5fb7\u91cc\u5b89\u88ab\u6d41\u653e\u5230\u6307\u6325\u90e8\u3002 \u4ed6\u4e0d\u58f0\u79f0\u6709\u6743\u5a01\uff1b\u5176\u4ed6\u4eba\u5f00\u59cb\u4f9d\u8d56\u4ed6\uff0c\u56e0\u4e3a\u4ed6\u5728\u522b\u4eba\u547d\u540d\u4e4b\u524d\u5c31\u770b\u5230\u4e86\u5371\u9669\u7684\u7ed3\u6784\u3002 \u683c\u96f7\u683c\u5c06\u7b11\u8bdd\u8f6c\u5316\u4e3a\u8fd0\u52a8\u3001\u5206\u6563\u6ce8\u610f\u529b\u548c\u751f\u5b58\u3002 \u6258\u9a6c\u65af\u5e26\u6765\u4e86\u4e00\u4e2a\u786e\u5207\u77e5\u9053\u4fdd\u62a4\u6210\u672c\u7684\u4eba\u7684\u4e25\u5389\u7eaa\u5f8b\u3002 \u5b83\u4eec\u4e00\u8d77\u6210\u4e3a\u5bab\u6bbf\u65e0\u6cd5\u8f7b\u6613\u5b9a\u4e49\u7684\u4e1c\u897f\uff1a\u4e0d\u662f\u53db\u4e71\u5206\u5b50\uff0c\u4e0d\u662f\u6548\u5fe0\u8005\uff0c\u4e5f\u4e0d\u662f\u738b\u51a0\u4e0a\u7684\u58eb\u5175\u2014\u800c\u662f\u5728\u5b98\u65b9\u5236\u5ea6\u5931\u8d25\u7684\u5730\u65b9\u884c\u4e8b\u7684\u4eba\u3002",
          "\u7136\u540e\u5965\u52d2\u7559\u56fd\u738b\u88ab\u8c0b\u6740\u4e86\u3002",
          "\u5728\u60b2\u4f24\u53d8\u6210\u4e8b\u5b9e\u4e4b\u524d\uff0c\u9a6c\u5e93\u65af\u5c06\u591c\u665a\u53d8\u6210\u4e86\u4e00\u4e2a\u5b98\u65b9\u8d26\u53f7\u3002 \u5c38\u4f53\u53ea\u6709\u5728\u4e3a\u65b0\u56fd\u738b\u670d\u52a1\u65f6\u624d\u6210\u4e3a\u8bc1\u636e\u3002 \u76ee\u51fb\u8005\u6d88\u5931\u5728\u6c89\u9ed8\u4e2d\u3002 \u8bb0\u5f55\u88ab\u5bc6\u5c01\u3001\u7be1\u6539\u6216\u91cd\u5b9a\u5411\u3002 \u6d77\u4f26\u5a1c\u6bd4\u6cd5\u5ead\u6240\u7406\u89e3\u7684\u66f4\u51b7\u66f4\u950b\u5229\uff0c\u5f00\u59cb\u5c06\u771f\u5b9e\u548c\u53ef\u4ee5\u8bc1\u660e\u7684\u4e1c\u897f\u5206\u5f00\u3002 Livia\u5192\u7740\u4e00\u5207\u98ce\u9669\u5c06\u6b63\u786e\u7684\u94a5\u5319\u653e\u5728\u53f3\u624b\u4e0a\u3002 Varyn\u6839\u636e\u66fe\u7ecf\u670d\u52a1\u8fc7\u7684\u6cd5\u5f8b\u8861\u91cf\u5fe0\u8bda\u5ea6\u3002 \u9a6c\u5e93\u65af\u5728\u738b\u56fd\u8fd8\u6ca1\u6765\u5f97\u53ca\u547c\u5438\u4e4b\u524d\u5c31\u52a0\u5195\u4e86\uff0c\u4ed6\u77e5\u9053\u6050\u60e7\u53ef\u4ee5\u591a\u5feb\u5730\u88ab\u884c\u653f\u7ba1\u7406\u8d77\u6765\u3002",
          "\u98df\u7269\u53d8\u6210\u6760\u6746\uff0c\u8fd0\u52a8\u53d8\u6210\u8bb8\u53ef\u3002 \u7a0b\u5e8f\u53d8\u6210\u4e86\u5200\u7247\u3002",
          "\u5f53\u88ab\u538b\u6291\u7684\u9884\u8a00\u5f00\u59cb\u8513\u5ef6\u5230\u5bab\u6bbf\u63a7\u5236\u4e4b\u5916\u65f6\uff0c\u5965\u857e\u8389\u4e9a\u4e0d\u518d\u4e3a\u8ff7\u4fe1\u800c\u4e89\u8bba\u3002 \u5b83\u6b63\u5728\u4e89\u8bba\u5408\u6cd5\u6027\u3002 \u5927\u5c71\u6ca1\u6709\u7b54\u5e94\u6551\u4eba\u3002 \u8fd9\u53e5\u8001\u8bdd\u4ece\u6765\u90fd\u4e0d\u5b89\u5168\u3002 \u5bab\u6bbf\u4ece\u9884\u8a00\u4e2d\u79fb\u9664\u7684\u5185\u5bb9\u53ef\u80fd\u6b63\u662f\u5c9b\u4e0a\u6700\u9700\u8981\u8bb0\u4f4f\u7684\u5185\u5bb9\u3002",
          "\u6218\u4e89\u65e0\u9700\u7b49\u5f85\u5ba3\u5e03\u5c31\u805a\u96c6\u5728\u4e00\u8d77\uff1a\u5bab\u6bbf\u5bf9\u6297\u5ced\u58c1\uff0c\u738b\u51a0\u5bf9\u6297\u8bb0\u5f55\uff0c\u9965\u997f\u5bf9\u6297\u670d\u4ece\uff0c\u8bb0\u5fc6\u5bf9\u6297\u5370\u4e3a\u6cd5\u5f8b\u7684\u7248\u672c\u3002 \u9a6c\u5e93\u65af\u4ecd\u7136\u63a7\u5236\u7740\u83ab\u5c14\u00b7\u74e6\u62c9\u65af\uff0c\u4f46\u5927\u95e8\u5916\u7684\u738b\u56fd\u4e0d\u518d\u786e\u5b9a\u4ed6\u63a7\u5236\u7740\u4ed6\u4eec\u3002 \u963f\u5fb7\u91cc\u5b89\u5df2\u7ecf\u6210\u4e3a\u4e00\u4e2a\u6ca1\u6709\u76d1\u72f1\u53ef\u4ee5\u5b8c\u5168\u63a7\u5236\u7684\u95ee\u9898\u3002 \u8d70\u5eca\u5df2\u7ecf\u6210\u4e3a\u5373\u5c06\u5230\u6765\u7684\u6218\u4e89\u7684\u5589\u5499\u3002",
          "\u5728\u6d77\u7684\u53e6\u4e00\u8fb9\uff0c\u57cb\u85cf\u5728\u5176\u8bb0\u5f55\u4e2d\u7684\u4f24\u53e3\u5965\u96f7\u5229\u4e9a\u8fd8\u6ca1\u6709\u75ca\u6108\u3002 \u88ad\u51fb\u5c9b\u4e0a\u706b\u5c71\u6d77\u5cb8\u7684\u8230\u961f\u6d88\u5931\u5728\u707e\u96be\u4e2d\u4e09\u5341\u5e74\u540e\uff0c\u6c34\u9762\u4e4b\u5916\u7684\u5bc2\u9759\u5f00\u59cb\u56de\u5e94\u3002",
          "\u4e00\u652f\u8230\u961f\u51fa\u73b0\u5728\u5730\u5e73\u7ebf\u4e0a\u3002",
          "\u5c9b\u4e0a\u8fd8\u4e0d\u77e5\u9053\u63a5\u4e0b\u6765\u4f1a\u53d1\u751f\u4ec0\u4e48\u3002"
        ],
        "wordCount": "\u8bcd\u6570\uff1a115,000\u8bcd",
        "rights": "\u7248\u6743\u4e0e\u54a8\u8be2",
        "mapCaption": "\u884c\u52a8\u5730\u56fe \u2014 \u7b2c\u4e00\u90e8",
        "coverAlt": "\u5c01\u9762\uff1a \u9759\u6b62\u4e0e\u71c3\u70e7",
        "mapAlt": "\u5730\u56fe\uff1a \u9759\u6b62\u4e0e\u71c3\u70e7"
      },
      {
        "ordinal": "\u706b\u5c71\u53e3\u738b\u5ea7 \u7b2c\u4e8c\u90e8",
        "title": "\u8d26\u7c3f\u5e1d\u56fd",
        "paragraphs": [
          "\u5728\u6d77\u5bf9\u9762\uff0c\u6218\u4e89\u5728\u8239\u53ea\u79fb\u52a8\u4e4b\u524d\u5c31\u5f00\u59cb\u4e86\u3002",
          "\u4e09\u5341\u5e74\u524d\uff0c\u5927\u6d77\u541e\u566c\u4e86200\u8258\u739b\u4e3d\u5b89\u7684\u8239\u53ea\u3002",
          "\u5b83\u6ca1\u6709\u541e\u4e0b\u503a\u52a1\u3002",
          "\u5728\u6d77\u6e2f\u9996\u5e9c\u739b\u4e3d\u4e9a\uff08 Marya \uff09\u7684\u6d77\u7fd4\uff08 Kaish\u014d \uff09 \uff0c\u7a7a\u8361\u8361\u7684\u6cca\u4f4d\u5df2\u6210\u4e3a\u8be5\u5e02\u5efa\u7b51\u7684\u4e00\u90e8\u5206\u3002 \u9020\u8239\u5382\u5d1b\u8d77\uff0c\u60b2\u4f24\u4e00\u5ea6\u505c\u6ede\u4e0d\u524d\u3002 \u65b0\u7684\u8239\u4f53\u5728\u9524\u5b50\u3001\u7ef3\u7d22\u548c\u4eea\u5f0f\u7eaa\u5f8b\u4e0b\u6210\u5f62\u3002 \u6c88\u56fd\u738b\u82b1\u4e86\u4e09\u5341\u5e74\u7684\u65f6\u95f4\u4e0d\u4ec5\u91cd\u5efa\u4e86\u4e00\u652f\u8230\u961f\uff0c\u800c\u4e14\u8fd8\u91cd\u5efa\u4e86\u8fd4\u56de\u706b\u5c71\u5c9b\u7684\u6743\u5229\uff0c\u8fd9\u5ea7\u706b\u5c71\u5c9b\u6253\u7834\u4e86\u739b\u4e3d\u4e9a\u5bf9\u6d77\u6d0b\u7684\u63a7\u5236\u2014\u4e5f\u8bb8\u4ed6\u4ece\u4ed6\u90a3\u91cc\u5f97\u5230\u4e86\u4e00\u4e2a\u4ed6\u4ece\u672a\u57cb\u846c\u8fc7\u7684\u540d\u5b57\uff1a\u4ed6\u7684\u59b9\u59b9\u4f0a\u8389\u5b89\u5a1c\uff0c\u8ff7\u5931\u5728\u6c34\u9762\u4e4b\u5916\uff0c\u88ab\u56f0\u5728\u739b\u4e3d\u4e9a\u672a\u80fd\u7a7f\u8d8a\u7684\u5bc2\u9759\u4e2d\u3002",
          "\u73b0\u5728\u8230\u961f\u51e0\u4e4e\u51c6\u5907\u597d\u4e86\u3002",
          "\u4f46\u8239\u53ea\u4e0d\u4ec5\u4ec5\u662f\u4ece\u60b2\u4f24\u4e2d\u5d1b\u8d77\u3002 \u6218\u4e89\u9700\u8981\u6728\u6750\u3001\u94c1\u3001\u7ef3\u7d22\u3001\u4fdd\u5b58\u7684\u98df\u7269\u3001\u719f\u7ec3\u7684\u52b3\u52a8\u529b\u3001\u7b7e\u540d\u3001\u8bb8\u53ef\u548c\u9ec4\u91d1\uff0c\u8fd9\u4e9b\u9ec4\u91d1\u65e0\u9700\u9053\u6b49\u5c31\u80fd\u7a7f\u8d8a\u5927\u9646\u3002 \u4e3a\u6b64\uff0c Marya\u9700\u8981Darya\u3002",
          "Mai\u516c\u4e3b\u5411\u5357\u9a91\u884c\u5230\u8fbe\u91cc\u4e9a\u5185\u9646\u9996\u5e9cMehrakan \uff0c\u90a3\u91cc\u7684\u6743\u529b\u4e0d\u4f1a\u5728\u9633\u53f0\u4e0a\u5927\u558a\u5927\u53eb\uff0c\u4e5f\u4e0d\u4f1a\u5728\u65d7\u5e1c\u4e0b\u6e38\u884c\u3002 \u5b83\u88ab\u76d6\u7ae0\u3001\u5f52\u6863\u3001\u89c1\u8bc1\u3001\u8def\u7531\u3001\u5ef6\u8fdf\u3001\u6388\u6743\u548c\u5f3a\u5236\u6267\u884c\u3002 \u5728Darya\u4e2d\uff0c\u8bb0\u5f55\u7684\u5185\u5bb9\u6210\u4e3a\u771f\u7406\u3002",
          "\u88ab\u62d6\u5ef6\u7684\u4e1c\u897f\u5f00\u59cb\u6d88\u5931\u3002",
          "Mai\u7684\u4f7f\u547d\u5f88\u7b80\u5355\uff1a\u83b7\u5f97\u8d44\u91d1\uff0c\u52a0\u901fMarya\u91cd\u8fd4\u5927\u6d77\uff0c\u800c\u4e0d\u5141\u8bb8Darya\u5c06\u63f4\u52a9\u8f6c\u5316\u4e3a\u6240\u6709\u6743\u3002 \u5979\u5fc5\u987b\u4e0d\u663e\u5f97\u8f6f\u5f31\u5730\u63d0\u51fa\u8981\u6c42\uff0c\u4e0d\u5c48\u670d\u4e8e\u547d\u4ee4\u5730\u8fdb\u884c\u8c08\u5224\uff0c\u5e76\u5e26\u7740\u8db3\u591f\u5f3a\u5927\u7684\u6761\u4ef6\u8fd4\u56de\uff0c\u4ee5\u4fbf\u5728\u5bb6\u91cc\u7b49\u5f85\u80dc\u5229\u7f9e\u8fb1\u7684\u7537\u4eba\u4e2d\u5e78\u5b58\u4e0b\u6765\u3002",
          "\u6d77\u85e4\u5c06\u519b\u5c31\u662f\u5176\u4e2d\u4e4b\u4e00\u3002 \u5bf9\u4e8e\u90a3\u4e9b\u66f4\u559c\u6b22\u6559\u4e49\u800c\u4e0d\u662f\u5eb7\u590d\u7684\u4eba\u6765\u8bf4\uff0c\u4ed6\u8ba4\u4e3a\u8230\u961f\u5e94\u8be5\u901a\u8fc7\u529b\u91cf\u800c\u4e0d\u662f\u4f9d\u8d56\u6765\u56de\u5f52\uff0c\u8fd9\u662f\u51b7\u9177\u3001\u7eaa\u5f8b\u4e25\u660e\u548c\u5371\u9669\u7684\u3002 \u5982\u679cMai\u6210\u529f\u4e86\uff0c\u4ed6\u5c06\u547d\u540d\u6210\u529f\u63d0\u4ea4\u3002 \u5982\u679c\u5979\u5931\u8d25\u4e86\uff0c\u4ed6\u4f1a\u8ba4\u4e3a\u5931\u8d25\u662f\u4e0d\u53ef\u907f\u514d\u7684\u3002 \u5728\u4ed6\u8eab\u8fb9\u79fb\u52a8\u7684\u963f\u57fa\u62c9\u4f18\u96c5\u3001\u654f\u9510\u3001\u6084\u6084\u5730\u6709\u6bd2--\u5979\u660e\u767d\uff0c\u58f0\u8a89\u53ef\u80fd\u4f1a\u5728\u4e8b\u5b9e\u5230\u6765\u4e4b\u524d\u5f88\u4e45\u5c31\u53d7\u5230\u4f24\u5bb3\u3002",
          "\u901a\u5f80Mehrakan\u7684\u9053\u8def\u6210\u4e3a\u7b2c\u4e00\u4e2a\u6218\u573a\u3002",
          "\u4e00\u4e2a\u6b7b\u53bb\u7684\u5b88\u536b\u3002\u4e00\u4e2a\u9519\u4f4d\u7684\u5bf9\u5f00\u672c\u3002 \u5ce1\u8c37\u4e2d\u7684\u5ca9\u77f3\u5760\u843d\u3002 \u66f4\u6539\u8bb0\u5f55\u3002\u4e58\u5ba2\u4f4e\u58f0\u8868\u793a\u62c5\u5fc3\uff0c\u8ba4\u4e3a\u81ea\u5df1\u53ea\u662f\u5728\u91cd\u590d\u542c\u5230\u7684\u5185\u5bb9\u3002 Mai\u5f88\u5feb\u5f97\u77e5\uff0c\u5bf9\u5979\u7684\u653b\u51fb\u5e76\u4e0d\u662f\u4e3a\u4e86\u963b\u6b62\u5979\u7684\u8eab\u4f53\u3002 \u5b83\u7684\u76ee\u7684\u662f\u8ba9\u5979\u5230\u8fbe\u5df2\u7ecf\u89e3\u91ca\u3002",
          "\u5728Mehrakan \uff0c Azadeh\u516c\u4e3b\u4ece\u8d26\u672c\u7684\u53e6\u4e00\u8fb9\u770b\u5230\u4e86\u540c\u6837\u7684\u6218\u4e89\u3002 \u5979\u7cbe\u786e\u3001\u4e25\u5389\uff0c\u5728\u653f\u6cbb\u4e0a\u88ab\u5173\u5728\u7b3c\u5b50\u91cc\uff0c\u5728\u5176\u4ed6\u4eba\u4e0d\u4e86\u89e3\u9677\u9631\u5df2\u7ecf\u5efa\u6210\u4e4b\u524d\uff0c\u5979\u4f1a\u9605\u8bfb\u6d77\u8c79\u3001\u7ee7\u7535\u5668\u94fe\u548c\u6587\u4ef6\u5206\u7c7b\u4e2d\u7684\u8fdd\u89c4\u884c\u4e3a\u3002 \u5979\u77e5\u9053\u5979\u7684\u5bab\u5ef7\u53ef\u4ee5\u4e3a\u739b\u4e3d\u4e9a\u63d0\u4f9b\u4ec0\u4e48\u3002 \u5979\u4e5f\u77e5\u9053\u50cfArvand\u8fd9\u6837\u7684\u7537\u4eba\u4f1a\u8bd5\u56fe\u5728\u62a5\u4ef7\u4e2d\u9690\u85cf\u4ec0\u4e48\u3002",
          "Arvand\u662fAzadeh\u7684\u5cb3\u7236\uff0c\u4f46\u5e76\u4e0d\u5fe0\u8bda\uff0c\u4ed6\u82b1\u4e86\u6570\u5e74\u65f6\u95f4\u5728\u4ece\u4e0d\u5c5e\u4e8e\u4ed6\u7684\u623f\u95f4\u91cc\u7814\u7a76\u6743\u529b\u673a\u5236\u3002 \u4ed6\u8010\u5fc3\u3001\u6028\u6068\u3001\u4f18\u96c5\u3001\u65e0\u60c5\u3002 \u501f\u52a9Babak--\u4ed6\u5bf9\u503a\u52a1\u3001\u804c\u5458\u3001\u8d70\u5eca\u548c\u80ae\u810f\u5dee\u4e8b\u7684\u8f6f\u624b\u64cd\u4f5c\u5458--\u4ed6\u5c06\u7a0b\u5e8f\u53d8\u6210\u4e86\u6b66\u5668\u3002 \u4ed6\u4eec\u4e0d\u9700\u8981\u519b\u961f\u3002 \u4ed6\u4eec\u6709\u8def\u7531\u5355\uff0c\u5bc6\u5c01\u5ba4\uff0c\u75b2\u60eb\u7684\u76ee\u51fb\u8005\uff0c\u6709\u507f\u8dd1\u6b65\u8005\uff0c\u865a\u5047\u6307\u63a7\uff0c\u4ee5\u53ca\u613f\u610f\u5728\u8bf4\u51fa\u540d\u5b57\u4e4b\u524d\u6740\u4eba\u7684\u4eba\u3002",
          "\u6761\u7ea6\u8c08\u5224\u53d8\u6210\u4e86\u4e00\u573a\u6761\u6b3e\u6218\u4e89\u3002",
          "\u89c2\u5bdf\u5458\u6743\u5229\u3002\u9644\u4ef6\u8303\u56f4\u3002 \u6301\u7eed\u65f6\u95f4\u3002\u8865\u6551\u63aa\u65bd\u3002\u7ba1\u7406\u8f6c\u79fb\u3002 \u6bcf\u4e2a\u77ed\u8bed\u90fd\u6709\u4e00\u4e2a\u9690\u85cf\u7684\u8fb9\u7f18\u3002 \u6bcf\u4e00\u4e2a\u8ba9\u6b65\u90fd\u53ef\u80fd\u6210\u4e3a\u672a\u6765\u7684\u94fe\u6761\u3002 \u5728\u684c\u5b50\u5bf9\u9762\uff0c Mai\u548cAzadeh\u6210\u4e3a\u4e0d\u60c5\u613f\u7684\u76df\u53cb\uff0c\u7136\u540e\u662f\u66f4\u5c16\u9510\u548c\u66f4\u6709\u4ef7\u503c\u7684\u4e1c\u897f\uff1a\u4e24\u4e2a\u5973\u4eba\uff0c\u5979\u4eec\u660e\u767d\u4e3b\u6743\u53ef\u4ee5\u4e00\u6b21\u5931\u53bb\u4e00\u4e2a\u5408\u7406\u7684\u53e5\u5b50\u3002",
          "Mai\u8d62\u5f97\u4e86\u534f\u8bae\u2014\u4f46\u8d62\u5f97\u8be5\u6587\u4ef6\u5e76\u4e0d\u7b49\u4e8e\u8d62\u5f97\u5176\u610f\u4e49\u3002",
          "\u5728\u5979\u79bb\u5f00Mehrakan\u4e4b\u524d\uff0c\u6761\u7ea6\u4f1a\u6d41\u8840\u3002 \u70df\u96fe\u6253\u7834\u4e86\u51fa\u53d1\u7801\u5934\u3002 \u9a6c\u614c\u4e86\uff0c\u683d\u4e86\u94f6\u5b50\u3002 \u8fdb\u884c\u865a\u5047\u6307\u63a7\u3002 \u4e00\u540d\u76ee\u51fb\u8005\u5f00\u59cb\u8bf4\u8bdd\uff0c\u4e00\u652f\u7bad\u5212\u7834\u4e86\u4ed6\u7684\u80f8\u819b\u3002 \u73b0\u5728\u8fd9\u4e2a\u534f\u8bae\u5df2\u7ecf\u8db3\u591f\u771f\u5b9e\u4e86\uff0c\u7537\u4eba\u4eec\u613f\u610f\u5728\u5b83\u5468\u56f4\u6740\u4eba\u3002",
          "Mai\u5e26\u7740Daryan\u7684\u8d44\u91d1\u3001\u6709\u754c\u7684\u6761\u6b3e\u548c\u8840\u5199\u7684\u8bc1\u636e\u56de\u5230\u4e86Kaish\u014d\u3002 \u7136\u800c\uff0c Kaito\u6b63\u5728\u7b49\u5f85\u6700\u5371\u9669\u7684\u8bba\u70b9\uff1a\u4e0d\u662f\u5979\u5931\u8d25\u4e86\uff0c\u800c\u662f\u5979\u4e0d\u5f97\u4e0d\u6218\u6597\u8bc1\u660e\u4e86Darya\u7684\u610f\u56fe\u3002 \u5728\u8bae\u4f1a\u4e2d\uff0c Mai\u4e0d\u4ec5\u5fc5\u987b\u634d\u536b\u5979\u7b7e\u7f72\u7684\u5185\u5bb9\uff0c\u8fd8\u5fc5\u987b\u634d\u536b\u8230\u961f\u7684\u6062\u590d\u5bf9\u5efa\u9020\u5b83\u7684\u4eba\u6765\u8bf4\u610f\u5473\u7740\u4ec0\u4e48\u3002",
          "\u9020\u8239\u5382\u79fb\u52a8\uff0c\u6728\u6750\u5230\u8fbe\u3002 \u4fe1\u8d37\u6d41\u52a8\u3002\u5357\u65b9\u6846\u67b6\u9192\u6765\u3002 \u6e2f\u53e3\u5f00\u59cb\u7528\u5de5\u4f5c\u6765\u56de\u7b54\u60b2\u4f24\u3002",
          "\u4f46Arvand\u548cBabak\u4e0d\u4f1a\u505c\u4e0b\u6765\u3002 \u963f\u57fa\u62c9\u6ca1\u6709\u505c\u4e0b\u6765\u3002 \u6218\u4e89\u4ece\u6761\u7ea6\u8868\u683c\u8f6c\u5411\u5b9e\u65bd\uff1a\u7cae\u98df\u786e\u8ba4\u3001\u7ef3\u7d22\u5ef6\u8fdf\u3001\u68c0\u67e5\u89e6\u53d1\u5668\u3001\u8239\u5458\u540d\u518c\u3001\u8ba4\u8bc1\u59d4\u5458\u4f1a\u4ee5\u53ca\u8239\u961f\u4e0d\u4ec5\u4ec5\u662f\u627f\u8bfa\u7684\u72ed\u7a84\u65f6\u95f4\u3002 \u4ed6\u4eec\u7684\u76ee\u6807\u4e0d\u518d\u4ec5\u4ec5\u662f\u963b\u6b62\u6062\u590d\u3002 \u5b83\u524a\u5f31\u4e86\u987a\u5e8f\uff0c\u524a\u5f31\u4e86\u6307\u6325\u810a\u690e\uff0c\u5e76\u4f7f\u6bcf\u4e00\u6b21\u6210\u529f\u90fd\u5e26\u7740\u4f24\u5bb3\u5230\u8fbe\u3002",
          "Mai\u65e0\u8bba\u5982\u4f55\u90fd\u4f1a\u5f3a\u884c\u79bb\u5f00\u3002",
          "\u5979\u7684\u7ade\u9009\u6d3b\u52a8\u4e0d\u662f\u9c81\u83bd\u7684\u5165\u4fb5\u3002 \u8fd9\u662f\u538b\u529b\uff0c\u5979\u5fc5\u987b\u63a7\u5236\u7a7f\u8d8a\u7684\u65f6\u95f4\uff0c\u4fdd\u62a4\u8230\u961f\u514d\u53d7\u7834\u574f\uff0c\u5e76\u51c6\u5907\u5728\u516c\u5f00\u6218\u4e89\u5f00\u59cb\u524d\u7a92\u606f\u5c9b\u5c7f\u3002 \u5982\u679c\u739b\u4e3d\u4e9a\u8fd8\u4e0d\u80fd\u7f62\u5de5\uff0c Mai\u5c06\u5728\u7b2c\u4e00\u4e2a\u58eb\u5175\u964d\u843d\u4e4b\u524d\u8ba9\u5c9b\u4e0a\u611f\u53d7\u5230\u56de\u5f52\u3002",
          "\u56db\u8258\u7687\u5bb6\u6307\u6325\u8239\u968f\u739b\u4e3d\u5b89\u8230\u961f\u4fee\u590d\u540e\u7684\u8239\u4f53\u4e00\u8d77\u822a\u884c\u3002 \u4e09\u5341\u5e74\u524d\u90a3\u573a\u707e\u96be\u4e2d\u552f\u4e00\u5e78\u5b58\u7684\u822a\u6d77\u5bb6\u7b80\uff0c\u56de\u5230\u4e86\u6700\u540e\u4e00\u4e2a\u89c1\u8bc1\u4eba\u7684\u6c34\u57df\u3002 Mai\u628a\u5341\u5b57\u8def\u53e3\u5411\u524d\u63a8\u8fdb\uff0c\u77e5\u9053\u5979\u8eab\u540e\u7684\u5927\u9646\u4ecd\u7136\u53d7\u5230\u90a3\u4e9b\u8ba4\u4e3a\u7f3a\u5e2d\u662f\u673a\u4f1a\u7684\u4eba\u7684\u4e89\u593a\u3002",
          "\u867d\u7136\u8239\u961f\u8d85\u51fa\u4e86\u4fe1\u4f7f\u7684\u8303\u56f4\uff0c\u4f46\u5927\u9646\u5374\u5728\u5f2f\u66f2\u3002",
          "\u5728Mehrakan \uff0c Arvand\u4ee5\u4e00\u4e2a\u4eba\u7684\u51b7\u9759\u8010\u5fc3\u6784\u5efa\u4e86\u4e00\u4e2a\u7d27\u6025\u60c5\u51b5\uff0c\u4ed6\u77e5\u9053\u6cd5\u5f8b\u5982\u679c\u5904\u7406\u5f97\u5f53\uff0c\u5373\u4f7f\u5b83\u53d6\u4ee3\u4e86\u6765\u81ea\u5185\u90e8\u7684\u738b\u56fd\uff0c\u4e5f\u53ef\u80fd\u770b\u8d77\u6765\u50cf\u79e9\u5e8f\u3002 Bahram\u53d7\u5230\u9650\u5236\u3002Azadeh\u53d7\u5230\u9650\u5236\u3002 \u963f\u62c9\u4ec0\u88ab\u9677\u5bb3\u4e86\u3002\u5409\u592b\u900f\u8fc7\u5899\u58c1\u503e\u542c\u3002 \u673a\u5668\u4ecd\u5728\u7ee7\u7eed\u2014\u4f46\u5728\u53e6\u4e00\u53ea\u624b\u4e0b\u3002",
          "\u5728Kaish\u014d \uff0c\u5f53\u8239\u53ea\u5728\u6d77\u4e0a\u65f6\uff0c Kaito\u6269\u5c55\u4e86\u4ed6\u7684\u8303\u56f4\u3002",
          "\u8230\u961f\u7ec8\u4e8e\u8de8\u8fc7\u4e86\u60b2\u4f24\u65e0\u6cd5\u8de8\u8d8a\u7684\u8ddd\u79bb\u3002",
          "\u706b\u5c71\u5c9b\u51fa\u73b0\u5728\u5730\u5e73\u7ebf\u4e0a\uff1a\u9ed1\u6697\u3001\u6d3b\u8dc3\u3001\u51b7\u6f20\u3002",
          "\u7740\u9646\u8fd8\u6ca1\u6709\u53d1\u751f\u3002",
          "\u5c9b\u4e0a\u4e0d\u77e5\u9053\u4ed6\u4eec\u8981\u6765\u3002"
        ],
        "wordCount": "\u8bcd\u6570\uff1a\u7ea6112,000\u8bcd",
        "rights": "\u7248\u6743\u4e0e\u54a8\u8be2",
        "mapCaption": "\u6218\u7565\u89c4\u5212\u5730\u56fe \u2014 \u7b2c\u4e8c\u90e8",
        "coverAlt": "\u5c01\u9762\uff1a \u8d26\u7c3f\u5e1d\u56fd",
        "mapAlt": "\u5730\u56fe\uff1a \u8d26\u7c3f\u5e1d\u56fd"
      },
      {
        "ordinal": "\u706b\u5c71\u53e3\u738b\u5ea7 \u7b2c\u4e09\u90e8",
        "title": "\u7fa4\u5c71\u6240\u5b88\u4e4b\u7269",
        "paragraphs": [
          "\u5927\u6d77\u4e0d\u518d\u5c06\u88ab\u803d\u6401\u7684\u4e1c\u897f\u5206\u5f00\u3002",
          "\u739b\u4e3d\u5b89\u8230\u961f\u9ece\u660e\u5230\u8fbe\u3002",
          "\u4e09\u5341\u5e74\u6765\uff0c\u8fd9\u4e2a\u706b\u5c71\u5c9b\u8ba4\u4e3a\u5927\u9646\u662f\u8bb0\u5fc6\uff1a\u6eba\u6c34\u7684\u8239\u53ea\uff0c\u6b7b\u53bb\u7684\u58eb\u5175\uff0c\u4e22\u5931\u7684\u540d\u5b57\uff0c\u4ee5\u53ca\u5b89\u5168\u57cb\u846c\u5728\u5bab\u6bbf\u8bed\u8a00\u4e4b\u4e0b\u7684\u8fc7\u53bb\u3002 \u73b0\u5728\u5357\u65b9\u7684\u5730\u5e73\u7ebf\u4e0a\u6ee1\u662f\u98ce\u5e06\u3002 \u65e7\u7684\u8ddd\u79bb\u5df2\u7ecf\u5931\u6548\u3002 \u6c34\u9762\u4ee5\u5916\u7684\u4f24\u53e3\u5df2\u7ecf\u5377\u571f\u91cd\u6765\uff0c\u8239\u4f53\u3001\u6307\u6325\u5b98\u3001\u76ee\u51fb\u8005\u548c\u4e00\u4e2a\u82b1\u4e86\u4e00\u4ee3\u4eba\u51c6\u5907\u8de8\u8d8a\u7684\u738b\u56fd\u7684\u91cd\u91cf\u5df2\u7ecf\u5377\u571f\u91cd\u6765\u3002",
          "\u739b\u4e3d\u4e9a\u56de\u6765\u4e86\u3002",
          "\u4f46Mai\u6ca1\u6709\u964d\u843d\u3002",
          "\u8fd9\u662f\u7b2c\u4e00\u6b21\u9707\u60ca\u3002 \u8230\u961f\u5728\u6d77\u4e0a\u505c\u7559\uff0c\u53ef\u89c1\u548c\u9690\u7792\uff0c\u5c06\u5176\u6c89\u9ed8\u8f6c\u5316\u4e3a\u538b\u529b\u3002 \u6bcf\u4e2a\u77ad\u671b\u5854\u90fd\u80fd\u770b\u5230\u5b83\u3002 \u6bcf\u4e2a\u9a7b\u519b\u6307\u6325\u5b98\u90fd\u7b97\u6570\u3002 \u5728\u7b2c\u4e00\u4e2a\u739b\u4e3d\u5b89\u58eb\u5175\u5230\u8fbe\u5cb8\u8fb9\u4e4b\u524d\uff0c\u5c9b\u4e0a\u7684\u6bcf\u4e2a\u6d3e\u522b\u90fd\u5f00\u59cb\u884c\u52a8\u3002 \u9a6c\u5e93\u65af\u7684\u653f\u6743\u65e0\u6cd5\u5bf9\u6297\u5c1a\u672a\u767b\u9646\u7684\u4e1c\u897f\uff0c\u56e0\u6b64\u5b83\u6536\u7d27\u4e86\u4ecd\u7136\u53ef\u4ee5\u5230\u8fbe\u7684\u4e1c\u897f\uff1a\u9053\u8def\u3001\u98df\u7269\u3001\u68c0\u67e5\u7ad9\u3001\u8bb0\u5f55\u3001\u56da\u72af\u3001\u8c23\u8a00\u548c\u6050\u60e7\u3002",
          "\u8230\u961f\u7684\u5230\u6765\u5e76\u4e0d\u80fd\u7ed3\u675f\u5c9b\u4e0a\u7684\u5371\u673a\u3002",
          "\u5b83\u66b4\u9732\u4e86\u5b83\u3002",
          "\u5728\u683c\u96f7\u80e1\u514b\uff0c\u963f\u5fb7\u91cc\u5b89\u62e5\u6709\u4e00\u5ea7\u5821\u5792\uff0c\u8fd9\u5ea7\u5821\u5792\u5df2\u7ecf\u4e0d\u4ec5\u4ec5\u662f\u907f\u96be\u6240\u3002 \u4ed6\u66fe\u7ecf\u662f\u4e00\u540d\u53ea\u60f3\u4e0e\u6743\u529b\u4fdd\u6301\u8ddd\u79bb\u7684\u7687\u5ba4\u94c1\u5320\uff0c\u73b0\u5728\u63a7\u5236\u7740\u5c9b\u4e0a\u7b2c\u4e00\u4e2a\u80fd\u591f\u5728\u83ab\u5c14\u74e6\u62c9\u65af\u4e4b\u5916\u53d1\u6325\u4f5c\u7528\u7684\u8106\u5f31\u5efa\u7b51\u3002 \u968f\u7740Rhia\u3001Livia\u3001Rorik\u548c\u4ed6\u5468\u56f4\u7684\u6d77\u5cb8\u63a5\u89e6\u8005\uff0c Greyhook\u53d8\u6210\u4e86\u4e00\u4e2a\u76d1\u542c\u7ad9\uff0c\u4e00\u4e2a\u62b5\u6297\u7ec6\u80de\uff0c\u4e5f\u662fMarcus\u65e0\u6cd5\u5206\u7c7b\u7684\u8ba2\u5355\u7684\u5f00\u59cb\u3002 \u4ece\u90a3\u91cc\uff0c\u963f\u5fb7\u91cc\u5b89\u8bfb\u53d6\u5c9b\u5c7f\uff0c\u5c31\u50cf\u4ed6\u66fe\u7ecf\u8bfb\u53d6\u94c1\u4e00\u6837\uff1a\u538b\u529b\uff0c\u65ad\u88c2\uff0c\u8d1f\u8377\uff0c\u5931\u8d25\uff0c\u4ee5\u53ca\u5d29\u6e83\u53ef\u4ee5\u8f6c\u5316\u4e3a\u6760\u6746\u7684\u786e\u5207\u70b9\u3002",
          "\u4ed6\u4e0d\u5750\u5728\u738b\u4f4d\u4e0a\u3002",
          "\u8fd9\u5c31\u662f\u4e3a\u4ec0\u4e48\u4eba\u4eec\u5f00\u59cb\u4fe1\u4efb\u4ed6\u3002",
          "\u4e0e\u4ed6\u4e00\u8d77\u7684\u662f\u4ece\u51ac\u5b63\u7262\u623f\u4e2d\u627e\u5230\u7684\u6587\u4ef6\u2014\u8bc1\u660e\u9a6c\u5e93\u65af\u634f\u9020\u4e86\u5965\u52d2\u7559\u56fd\u738b\u6b7b\u4ea1\u7684\u5b98\u65b9\u8bb0\u5f55\u3002 \u8bc1\u636e\u662f\u5b58\u5728\u7684\uff0c\u4f46\u8bc1\u636e\u672c\u8eab\u5e76\u4e0d\u80fd\u88c1\u5b9a\u3002 \u5b83\u9700\u8981\u8bc1\u4eba\u3002\u5b83\u9700\u8981\u4fdd\u62a4\u3002 \u5b83\u9700\u8981\u4e00\u4e2a\u8db3\u591f\u5f3a\u5927\u7684\u653f\u6cbb\u7ed3\u6784\u6765\u627f\u53d7\u5b83\u6240\u63ed\u793a\u7684\u771f\u76f8\u3002",
          "\u5728\u83ab\u5c14\u00b7\u74e6\u62c9\u65af\uff08 Mor Vallas \uff09\u5185\u90e8\uff0c\u6d77\u4f26\u5a1c\u4fdd\u7559\u4e86\u5979\u81ea\u5df1\u9690\u85cf\u7684\u6863\u6848\uff1a\u7be1\u6539\u7684\u8bb0\u5f55\u3001\u5047\u5370\u7ae0\u3001\u53d7\u63a7\u7684\u7ee7\u627f\u4ee5\u53ca\u9a6c\u5e93\u65af\u7edf\u6cbb\u6240\u4f9d\u8d56\u7684\u5236\u9020\u5408\u6cd5\u6027\u3002 \u5979\u660e\u767d\u9a6c\u5e93\u65af\u6240\u4e0d\u4e86\u89e3\u7684\uff1a\u4e00\u4e2a\u5efa\u7acb\u5728\u7f16\u8f91\u771f\u7406\u4e4b\u4e0a\u7684\u738b\u4f4d\u4e0d\u4f1a\u5728\u654c\u4eba\u653b\u51fb\u5b83\u65f6\u5d29\u6e83\u3002 \u5f53\u8bb0\u5f55\u65e0\u6cd5\u518d\u627f\u8f7d\u8c0e\u8a00\u65f6\uff0c\u5b83\u4f1a\u5d29\u6e83\u3002",
          "Marcus\u4ee5\u66f4\u5927\u7684\u63a7\u5236\u529b\u5e94\u5bf9\u6bcf\u4e00\u4e2a\u5a01\u80c1\u3002",
          "\u68c0\u67e5\u70b9\u4f1a\u589e\u591a\u3002\u98df\u7269\u4f1a\u53d8\u6210\u8bb8\u53ef\u3002 \u8fd0\u52a8\u6210\u4e3a\u6000\u7591\u3002\u4efb\u4f55\u5728\u9519\u8bef\u7684\u65f6\u95f4\u901a\u8fc7\u9519\u8bef\u7684\u9053\u8def\u7684\u4eba\u90fd\u4f1a\u88ab\u76d1\u7ba1\u94fe\u541e\u6ca1\u3002 \u5bab\u6bbf\u53d8\u6210\u4e86\u4e00\u4e2a\u5145\u6ee1\u6050\u60e7\uff0c\u7ade\u4e89\u548c\u81ea\u6211\u4fdd\u62a4\u7684\u623f\u95f4\uff0c\u6bcf\u4e2a\u6d3e\u7cfb\u90fd\u4f1a\u8ba1\u7b97\u8c01\u5c06\u5728\u79cb\u5929\u4e2d\u5e78\u5b58\u4e0b\u6765\uff0c\u8c01\u53ef\u4ee5\u5728\u79cb\u5929\u5230\u6765\u4e4b\u524d\u4ece\u4e2d\u83b7\u5229\u3002 \u9a6c\u5e93\u65af\u8ba4\u4e3a\u4ed6\u662f\u5728\u4fdd\u536b\u738b\u4f4d\u3002 \u4e8b\u5b9e\u4e0a\uff0c\u4ed6\u6b63\u5728\u8bc1\u660e\u738b\u4f4d\u5df2\u7ecf\u53d8\u5f97\u592a\u8f6f\u5f31\uff0c\u65e0\u6cd5\u638c\u63a7\u5b83\u6240\u5ba3\u79f0\u7684\u738b\u56fd\u3002",
          "\u7136\u540eElyanna\u88ab\u5e26\u8d70\u4e86\u3002",
          "\u4e09\u5341\u5e74\u6765\uff0c\u5979\u4e00\u76f4\u751f\u6d3b\u5728\u5c9b\u4e0a\uff0c\u4f5c\u4e3a\u4e00\u4e2a\u739b\u4e3d\u5b89\u7684\u751f\u6d3b\uff0c\u65e7\u7684\u707e\u96be\u6ca1\u6709\u56de\u6765\u3002 \u6c88\u5931\u6563\u7684\u59b9\u59b9\u3002Mai\u7684\u59d1\u59d1\u3002 \u4e00\u4e2a\u5728\u56da\u7981\u3001\u6c89\u9ed8\u3001\u5bab\u6bbf\u5371\u9669\u548c\u957f\u671f\u6d41\u4ea1\u4e2d\u5e78\u5b58\u4e0b\u6765\u7684\u5973\u4eba\uff0c\u5728\u5199\u4e0b\u5979\u6d88\u5931\u7684\u5386\u53f2\u4e2d\u6d3b\u7740\u3002 \u5f53\u9a6c\u5e93\u65af\u7684\u673a\u5668\u5c06\u5979\u62c9\u5165\u5176\u76d1\u7ba1\u94fe\u65f6\uff0c\u5c9b\u4e0a\u8fd8\u4e0d\u660e\u767d\u5b83\u62ff\u8d70\u4e86\u4ec0\u4e48\u3002 \u827e\u5fb7\u91cc\u5b89\u6709\uff0c\u963f\u4ec0\u4f2f\u6069\u4e5f\u6709 \u4e00\u65e6\u7cfb\u7edf\u610f\u8bc6\u5230\u5b83\u6240\u541e\u566c\u7684\u4eba\u7684\u4ef7\u503c\uff0c\u6551\u63f4\u5c31\u53d8\u5f97\u4e0d\u4ec5\u4ec5\u662f\u4e2a\u4eba\u7684\u3002 \u5b83\u53d8\u6210\u4e86\u653f\u6cbb\u6218\u4e89\u3002",
          "\u6218\u4e89\u5206\u5c42\u8513\u5ef6\u3002",
          "\u62b5\u5fa1\u5bab\u6bbf\u7684\u5821\u5792\u3002\u62b5\u5fa1\u6c89\u9ed8\u7684\u8230\u961f\u3002 \u5bf9\u670d\u4ece\u7684\u9965\u997f\u3002\u4e0e\u5b98\u65b9\u5386\u53f2\u80cc\u9053\u800c\u9a70\u7684\u8bc1\u636e\u3002 \u5927\u9646\u5bf9\u5c9b\u5c7f\u9694\u79bb\u7684\u4e3b\u5f20\u3002 \u9884\u8a00\u53cd\u5bf9\u90a3\u4e9b\u8bd5\u56fe\u62e5\u6709\u5b83\u7684\u4eba\u3002",
          "\u5bf9\u4e00\u4e9b\u4eba\u6765\u8bf4\uff0c\u739b\u4e3d\u5b89\u8230\u961f\u5e26\u6765\u4e86\u6551\u63f4\u3002 \u5bf9\u4e8e\u5176\u4ed6\u4eba\u6765\u8bf4\uff0c\u5165\u4fb5\u3002\u5bf9\u4e8e\u5176\u4ed6\u4eba\u6765\u8bf4\uff0c\u4ecd\u7136\u8bc1\u660e\u65e7\u7684\u9884\u8a00\u5df2\u7ecf\u5f00\u59cb\u8d85\u51fa\u4eba\u7c7b\u7684\u63a7\u5236\u3002 Mai\u5e26\u6765\u4e86\u8239\u53ea\uff0c\u4f46\u4e0d\u662f\u5355\u72ec\u7684\u8239\u53ea\u3002 \u5979\u5e26\u6765\u4e86\u739b\u4e3d\u4e9a\u7684\u4e3b\u5f20\uff0c\u7b80\u5bf9\u6eba\u6c34\u8230\u961f\u7684\u8bb0\u5fc6\uff0c\u4f0a\u8389\u5b89\u5a1c\u672a\u89e3\u51b3\u7684\u5386\u53f2\uff0c\u4ee5\u53ca\u6307\u6325\u5b98\u7684\u4e25\u5389\u7eaa\u5f8b\uff0c\u4ed6\u77e5\u9053\u8fc7\u65e9\u767b\u9646\u53ef\u80fd\u4f1a\u4f7f\u5c9b\u5c7f\u8054\u5408\u8d77\u6765\u5bf9\u6297\u5979\u3002 \u5979\u7684\u7b2c\u4e00\u4e2a\u6218\u5f79\u662f\u514b\u5236\u3002 \u5979\u7684\u6b66\u5668\u662f\u538b\u529b\u3002 \u5979\u7684\u6218\u573a\u662f\u5c9b\u5c7f\u81ea\u8eab\u7684\u6050\u60e7\u3002",
          "\u5728\u8230\u961f\u7b49\u5f85\u7684\u540c\u65f6\uff0c\u5c9b\u5c7f\u81ea\u884c\u5f00\u542f\u3002",
          "Varric\u5411\u5c71\u5185\u7684\u5bc6\u5c01\u623f\u95f4\u524d\u8fdb\u2014\u8fd9\u4e2a\u5730\u65b9\u4e0e\u516c\u5171\u9884\u8a00\u4e2d\u5220\u9664\u7684\u6210\u672c\u6761\u6b3e\u6709\u5173\u3002 \u8fd9\u53e5\u8001\u8bdd\u4ece\u6765\u5c31\u4e0d\u4ec5\u4ec5\u662f\u4e00\u4e2a\u5e94\u8bb8\u3002 \u8fd9\u662f\u4e00\u4e2a\u4f1a\u8ba1\u95ee\u9898\u3002 \u5c71\u4e0a\u7559\u4e0b\u7684\uff0c\u6ca1\u6709\u5fd8\u8bb0\u3002 \u5b83\u88ab\u6293\u4f4f\u4e86\uff0c\u73b0\u5728\u57cb\u846c\u5b83\u7684\u6761\u4ef6\u5f00\u59cb\u5931\u8d25\u4e86\u3002",
          "\u5927\u6d77\u9759\u6b62\u4e0d\u52a8\u3002",
          "\u6708\u4eae\u6d41\u7740\u94f6\u5b50\u3002",
          "\u5c71\u4e0a\u559d\u7ea2\u9152\u3002",
          "\u5fc3\u810f\u5f00\u59cb\u4e0a\u5347\u3002",
          "Adrian\u53d8\u5f97\u66f4\u52a0\u5371\u9669\uff0c\u56e0\u4e3a\u4ed6\u53d8\u5f97\u66f4\u52a0\u5fc5\u8981\u3002 \u4ed6\u4e0d\u4e3b\u5f20\u7edf\u6cbb\uff0c\u4f46\u6bcf\u4e00\u573a\u5371\u673a\u90fd\u5411\u4ed6\u503e\u659c\uff1a\u4f9b\u5e94\u3001\u58eb\u6c14\u3001\u5730\u7406\u4f4d\u7f6e\u3001\u8bc1\u636e\u3001\u5fe0\u8bda\u5ea6\u3001\u65f6\u673a\u548c\u540e\u679c\u3002 \u9a6c\u5e93\u65af\u6709\u6307\u6325\u6743\uff0c\u4f46\u827e\u5fb7\u91cc\u5b89\u6709\u7ed3\u6784\u3002 \u9a6c\u5e93\u65af\u5bb3\u6015\uff0c\u4f46\u963f\u5fb7\u91cc\u5b89\u4ecd\u7136\u6709\u4eba\u9009\u62e9\u3002 \u9a6c\u5e93\u65af\u62e5\u6709\u8fd9\u5ea7\u57ce\u5e02\uff0c\u4f46\u4e0d\u662f\u5c9b\u4e0a\u7684\u4fe1\u4efb\u3002",
          "\u5f53\u8230\u961f\u6700\u7ec8\u767b\u9646\u65f6\uff0c\u6bcf\u4e2a\u8054\u76df\u90fd\u5c06\u6210\u4e3a\u4e34\u65f6\u8054\u76df\u3002",
          "\u6743\u5a01\u4e0d\u518d\u662f\u5e72\u51c0\u5730\u7ee7\u627f\u3001\u5b89\u5168\u5730\u8bb0\u5f55\u6216\u4ec5\u7531\u5899\u58c1\u5f3a\u5236\u6267\u884c\u3002 \u739b\u4e3d\u4e9a\u60f3\u8981\u5f97\u5230\u8ba4\u53ef\u3002\u7070\u94a9\u60f3\u8981\u8db3\u591f\u5f3a\u5927\u7684\u8bc1\u636e\u6765\u6253\u7834\u8c0e\u8a00\u3002 \u6d77\u4f26\u5a1c\u5e0c\u671b\u771f\u76f8\u5f97\u5230\u4fdd\u62a4\uff0c\u514d\u53d7\u90a3\u4e9b\u4f1a\u518d\u6b21\u57cb\u846c\u771f\u76f8\u7684\u4eba\u7684\u4f24\u5bb3\u3002 \u74e6\u91cc\u514b\u60f3\u8981\u5c71\u4e0a\u7684\u7b54\u6848\u3002 \u9a6c\u5e93\u65af\u5e0c\u671b\u4ece\u4e00\u4e2a\u5df2\u7ecf\u4ece\u4ed6\u624b\u4e2d\u6e9c\u8d70\u7684\u738b\u56fd\u4e2d\u670d\u4ece\u3002",
          "\u8fd9\u573a\u6218\u4e89\u4e0d\u518d\u4ec5\u4ec5\u662f\u4e3a\u4e86\u9886\u571f\u3002",
          "\u8fd9\u662f\u786e\u5b9a\u53d1\u751f\u4e86\u4ec0\u4e48\u7684\u6743\u5229\uff0c\u8c01\u53ef\u4ee5\u5728\u9a6c\u5e93\u65af\u4e4b\u540e\u7edf\u6cbb\uff0c\u4ee5\u53ca\u8be5\u5c9b\u662f\u5426\u80fd\u591f\u5728\u5b83\u4e3a\u907f\u514d\u800c\u5efa\u9020\u7684\u771f\u76f8\u4e2d\u5e78\u5b58\u4e0b\u6765\u3002",
          "\u9a6c\u5e93\u65af\u7684\u653f\u6743\u4e0d\u4f1a\u56e0\u4e3a\u4e00\u652f\u519b\u961f\u4ece\u5916\u90e8\u5c06\u5176\u6253\u7834\u800c\u57ae\u53f0\u3002 \u5b83\u4e4b\u6240\u4ee5\u4f1a\u6389\u4e0b\u6765\uff0c\u662f\u56e0\u4e3a\u5c06\u5b83\u7ef4\u7cfb\u5728\u4e00\u8d77\u7684\u7cfb\u7edf\u5f00\u59cb\u4ece\u5185\u90e8\u80cc\u53db\u4ed6\u3002 \u83ab\u5c14\u00b7\u74e6\u62c9\u65af\uff08 Mor Vallas \uff09\u5916\u9762\u7684\u4eba\u7fa4\u4e0d\u518d\u50cf\u7b49\u5f85\u6307\u6325\u7684\u4eba\u7fa4\u4e00\u6837\u3002 \u5b83\u5df2\u7ecf\u6210\u4e3a\u4e00\u4e2a\u65b9\u5411\u3002",
          "\u7136\u540e\u5c71\u79fb\u52a8\u3002",
          "\u7ed3\u679c\u662f\u4ec0\u4e48\u88ab\u7ba1\u7406\u800c\u4e0d\u662f\u89e3\u51b3\u4e86\u3002 \u88ab\u57cb\u846c\u7684\u5386\u53f2\u5e76\u4e0d\u662f\u4f5c\u4e3a\u601c\u60af\u800c\u6765\u7684\u3002 \u5b83\u4f5c\u4e3a\u7528\u4e8e\u4ed8\u6b3e\u7684\u503a\u52a1\u5230\u8fbe\u3002 \u9884\u8a00\u4e0d\u518d\u662f\u7531\u5bab\u5ef7\u8bed\u8a00\u3001\u74e6\u5c14\u574e\u8bb0\u5fc6\u6216\u5927\u9646\u89e3\u91ca\u63a7\u5236\u7684\u8bd7\u53e5\u3002 \u5b83\u5df2\u7ecf\u6210\u4e3a\u4e00\u79cd\u4f5c\u7528\u4e8e\u6240\u6709\u8bd5\u56fe\u4f7f\u7528\u5b83\u3001\u538b\u5236\u5b83\u6216\u751f\u5b58\u4e0b\u6765\u7684\u4eba\u7684\u529b\u91cf\u3002",
          "\u6700\u540e\uff0c\u9a6c\u5e93\u65af\u7684\u7edf\u6cbb\u5d29\u6e83\u4e86\u3002 \u5c9b\u4e0a\u7684\u5b64\u7acb\u72b6\u6001\u5c06\u6c38\u4e45\u7ed3\u675f\u3002 \u963f\u5fb7\u91cc\u5b89\u7684\u7acb\u573a\u53d8\u5f97\u4e0d\u53ef\u5426\u8ba4\u3002 Mai\u7684\u5230\u6765\u6c38\u8fdc\u6539\u53d8\u4e86\u8fd9\u5ea7\u5c9b\u5c7f\u3002 Elyanna\u7684\u751f\u5b58\u4e0d\u518d\u662f\u79c1\u4eba\u4f24\u53e3\uff0c\u800c\u662f\u8fde\u63a5\u6eba\u6c34\u8230\u961f\u3001\u5927\u9646\u548c\u738b\u4f4d\u7834\u788e\u5386\u53f2\u7684\u653f\u6cbb\u4e8b\u5b9e\u3002",
          "\u4f46\u5d29\u6e83\u4e0d\u662f\u5b89\u987f\u4e0b\u6765\u3002",
          "\u8be5\u5c9b\u5c1a\u672a\u88ab\u7edf\u6cbb\u3002 \u771f\u76f8\u5df2\u7ecf\u6d6e\u51fa\u6c34\u9762\uff0c\u4f46\u6743\u5a01\u8fd8\u6ca1\u6709\u627e\u5230\u5b83\u7684\u6700\u7ec8\u5f62\u72b6\u3002 \u65e7\u4e16\u754c\u5df2\u7ecf\u5d29\u6e83\u3002 \u65b0\u4eba\u8fd8\u6ca1\u6709\u5b66\u4f1a\u5982\u4f55\u7ad9\u8d77\u6765\u3002",
          "\u6e05\u7b97\u5df2\u7ecf\u5f00\u59cb\u3002",
          "\u5b83\u5c1a\u672a\u5b8c\u6210\u3002"
        ],
        "wordCount": "\u8bcd\u6570\uff1a120,000\u8bcd",
        "rights": "\u7248\u6743\u4e0e\u54a8\u8be2",
        "mapCaption": "\u5f53\u524d\u6218\u5f79\u5730\u56fe \u2014 \u7b2c\u4e09\u90e8",
        "coverAlt": "\u5c01\u9762\uff1a \u7fa4\u5c71\u6240\u5b88\u4e4b\u7269",
        "mapAlt": "\u5730\u56fe\uff1a \u7fa4\u5c71\u6240\u5b88\u4e4b\u7269"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "\u9759\u6b62\u4e0e\u71c3\u70e7",
      "The Empire of Ledgers": "\u8d26\u7c3f\u5e1d\u56fd",
      "What the Mountain Kept": "\u7fa4\u5c71\u6240\u5b88\u4e4b\u7269",
      "The Imperial Capital": "\u5e1d\u90fd"
    }
  },
  "hi": {
    "meta": {
      "title": "\u0915\u093e\u0932\u094d\u0921\u0947\u0930\u093e \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0909\u092a\u0928\u094d\u092f\u093e\u0938 | \u0930\u093e\u091c\u0928\u0940\u0924\u093f\u0915 \u092f\u0941\u0926\u094d\u0927 \u092b\u0948\u0902\u091f\u0947\u0938\u0940",
      "description": "Mustafa EL Ahwal \u0915\u0940 \u0915\u093e\u0932\u094d\u0921\u0947\u0930\u093e \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0909\u092a\u0928\u094d\u092f\u093e\u0938 \u0936\u094d\u0930\u0943\u0902\u0916\u0932\u093e \u0926\u0947\u0916\u0947\u0902, \u090f\u0915 \u0930\u093e\u091c\u0928\u0940\u0924\u093f\u0915 \u092f\u0941\u0926\u094d\u0927 \u092b\u0948\u0902\u091f\u0947\u0938\u0940 \u092a\u093e\u0902\u0921\u0941\u0932\u093f\u092a\u093f \u0936\u094d\u0930\u0943\u0902\u0916\u0932\u093e \u091c\u093f\u0938\u0915\u0940 \u0936\u0941\u0930\u0941\u0906\u0924 \u0928\u093f\u0938\u094d\u0924\u092c\u094d\u0927\u0924\u093e \u0914\u0930 \u0926\u0939\u0928 \u0938\u0947 \u0939\u094b\u0924\u0940 \u0939\u0948\u0964"
    },
    "selectors": [
      {
        "selector": ".page-title",
        "text": "\u0909\u092a\u0928\u094d\u092f\u093e\u0938"
      },
      {
        "selector": ".shared-page-header h2",
        "text": "\u0926\u092c\u093e\u0935, \u0935\u093f\u0930\u093e\u0938\u0924 \u0914\u0930 \u0938\u0902\u0938\u094d\u0925\u093e\u0917\u0924 \u092a\u0924\u0928 \u0915\u0940 \u0924\u0940\u0928 \u092a\u0941\u0938\u094d\u0924\u0915\u0947\u0902: \u090f\u0915 \u092a\u0930\u093f\u092a\u0915\u094d\u0935 \u0930\u093e\u091c\u0928\u0940\u0924\u093f\u0915 \u092f\u0941\u0926\u094d\u0927 \u092b\u0948\u0902\u091f\u0947\u0938\u0940, \u091c\u093f\u0938\u092e\u0947\u0902 \u0938\u0947\u0928\u093e\u0913\u0902 \u0915\u0947 \u092e\u093e\u0930\u094d\u091a \u0915\u0930\u0928\u0947 \u0938\u0947 \u092c\u0939\u0941\u0924 \u092a\u0939\u0932\u0947 \u0936\u0915\u094d\u0924\u093f \u092a\u0930\u093f\u0937\u0926\u094b\u0902, \u092c\u0939\u0940-\u0916\u093e\u0924\u094b\u0902 \u0914\u0930 \u0926\u092c\u0940 \u0939\u0941\u0908 \u0935\u0948\u0927\u0924\u093e \u0915\u0947 \u0930\u093e\u0938\u094d\u0924\u0947 \u091a\u0932\u0924\u0940 \u0939\u0948\u0964"
      }
    ],
    "books": [
      {
        "ordinal": "\u0915\u093e\u0932\u094d\u0921\u0947\u0930\u093e \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0915\u0940 \u092a\u0939\u0932\u0940 \u092a\u0941\u0938\u094d\u0924\u0915",
        "title": "\u0928\u093f\u0938\u094d\u0924\u092c\u094d\u0927\u0924\u093e \u0914\u0930 \u0926\u0939\u0928",
        "paragraphs": [
          "\u0926\u094d\u0935\u0940\u092a \u0905\u092a\u0928\u0947 \u0932\u094b\u0917\u094b\u0902 \u0915\u094b \u0915\u094d\u092f\u093e \u092f\u093e\u0926 \u0930\u0916\u0928\u0947 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0939\u0948, \u0907\u0938 \u092a\u0930 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923 \u0915\u0930\u0915\u0947 \u092c\u091a \u0917\u092f\u093e \u0939\u0948\u0964",
          "\u0924\u0940\u0938 \u0935\u0930\u094d\u0937\u094b\u0902 \u0938\u0947, \u0911\u0930\u0947\u0932\u093f\u092f\u093e \u0915\u093e \u091c\u094d\u0935\u093e\u0932\u093e\u092e\u0941\u0916\u0940\u092f \u0930\u093e\u091c\u094d\u092f \u0926\u094b \u0916\u0924\u0930\u094b\u0902 \u0915\u0947 \u092c\u0940\u091a \u0930\u0939\u093e \u0939\u0948: \u0907\u0938\u0915\u0947 \u090a\u092a\u0930 \u0915\u093e \u092a\u0939\u093e\u0921\u093c \u0914\u0930 \u0938\u092e\u0941\u0926\u094d\u0930 \u091c\u094b \u0907\u0938\u0947 \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u0938\u0947 \u0915\u093e\u091f \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u0907\u0938\u0915\u0940 \u0930\u093e\u091c\u0927\u093e\u0928\u0940, \u092e\u094b\u0930 \u0935\u0932\u094d\u0932\u093e\u0938, \u0905\u0924\u0940\u0924 \u0915\u0947 \u0915\u093e\u0928\u0942\u0928, \u0930\u093f\u0915\u0949\u0930\u094d\u0921, \u0905\u0928\u0941\u0937\u094d\u0920\u093e\u0928 \u0914\u0930 \u0938\u093e\u0935\u0927\u093e\u0928\u0940\u092a\u0942\u0930\u094d\u0935\u0915 \u0938\u0902\u0930\u0915\u094d\u0937\u093f\u0924 \u0938\u0902\u0938\u094d\u0915\u0930\u0923\u094b\u0902 \u0915\u0947 \u092e\u093e\u0927\u094d\u092f\u092e \u0938\u0947 \u0928\u093f\u092f\u092e \u092c\u0928\u093e\u0924\u0940 \u0939\u0948\u0964 \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940 \u0915\u094b \u091b\u094b\u091f\u093e \u0915\u0930 \u0926\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964 \u092a\u0941\u0930\u093e\u0928\u0947 \u092a\u0926\u094b\u0902 \u0915\u094b \u0926\u092b\u0928\u093e\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964 \u092e\u0943\u0924\u0915\u094b\u0902 \u0915\u093e \u0928\u093e\u092e \u0915\u0947\u0935\u0932 \u0924\u092d\u0940 \u0930\u0916\u093e \u091c\u093e\u0924\u093e \u0939\u0948 \u091c\u092c \u0936\u0915\u094d\u0924\u093f \u0909\u0928\u094d\u0939\u0947\u0902 \u0928\u093e\u092e\u0915\u0930\u0923 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0926\u0947\u0924\u0940 \u0939\u0948\u0964 \u090f\u0915 \u0936\u093e\u0939\u0940 \u0907\u0924\u093f\u0939\u093e\u0938 \u0915\u094b \u0915\u093e\u0928\u0942\u0928 \u092e\u0947\u0902 \u0906\u0915\u093e\u0930 \u0926\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948, \u0914\u0930 \u090f\u0915 \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0915\u094b \u091a\u0941\u092a\u094d\u092a\u0940 \u0938\u0947 \u0938\u0902\u0930\u0915\u094d\u0937\u093f\u0924 \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964",
          "\u0932\u0947\u0915\u093f\u0928 \u0938\u092e\u0941\u0926\u094d\u0930 \u0936\u093e\u0902\u0924 \u0939\u094b \u0917\u092f\u093e \u0939\u0948\u0964",
          "\u0915\u094b\u0908 \u091c\u094d\u0935\u093e\u0930 \u0928\u0939\u0940\u0902\u0964 \u0915\u094b\u0908 \u0927\u093e\u0930\u093e \u0928\u0939\u0940\u0902\u0964 \u0915\u094b\u0908 \u0939\u0935\u093e \u0928\u0939\u0940\u0902\u0964 \u092e\u0943\u0924 \u092e\u091b\u0932\u093f\u092f\u093e\u0901 \u0915\u093f\u0928\u093e\u0930\u0947 \u0915\u094b \u0927\u094b\u0924\u0940 \u0939\u0948\u0902\u0964 \u092a\u0939\u093e\u0921\u093c \u0905\u0932\u0917 \u0924\u0930\u0939 \u0938\u0947 \u0938\u093e\u0901\u0938 \u0932\u0947\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930 \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u092c\u093e\u091c\u093e\u0930\u094b\u0902 \u092e\u0947\u0902, \u092c\u0942\u0922\u093c\u0940 \u092e\u0939\u093f\u0932\u093e\u0913\u0902 \u0915\u094b \u0909\u0928 \u092a\u0902\u0915\u094d\u0924\u093f\u092f\u094b\u0902 \u0915\u0940 \u092f\u093e\u0926 \u0906\u0924\u0940 \u0939\u0948 \u091c\u094b \u092a\u0941\u091c\u093e\u0930\u093f\u092f\u094b\u0902 \u0928\u0947 \u092c\u094b\u0932\u0928\u093e \u092c\u0902\u0926 \u0915\u0930 \u0926\u093f\u092f\u093e \u0925\u093e\u0964 \u0915\u094d\u0930\u0948\u0917\u094d\u0938 \u092e\u0947\u0902, \u0935\u0930\u0915\u0928 \u0915\u0930\u094d\u091c \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0906\u0928\u0947 \u0935\u093e\u0932\u0947 \u0938\u0902\u0915\u0947\u0924\u094b\u0902 \u0915\u094b \u092a\u0922\u093c\u0924\u0947 \u0939\u0948\u0902\u0964",
          "\u091f\u093e\u092f\u0930\u0947\u0932\u094b\u0938 \u0915\u0947 \u0924\u091f\u0940\u092f \u0936\u0939\u0930 \u092e\u0947\u0902 \u090f\u0915 \u0936\u093e\u0939\u0940 \u0916\u0942\u0928 \u0938\u0947 \u0932\u0925\u092a\u0925 \u0932\u094b\u0939\u093e\u0930 \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0928\u0947 \u092e\u0939\u0932 \u0915\u0940 \u0915\u0939\u093e\u0928\u0940 \u0915\u0947 \u092c\u093e\u0939\u0930 \u0930\u0939\u0928\u0947 \u0915\u0940 \u0915\u094b\u0936\u093f\u0936 \u092e\u0947\u0902 \u0935\u0930\u094d\u0937\u094b\u0902 \u092c\u093f\u0924\u093e\u090f \u0939\u0948\u0902\u0964 \u0909\u0938\u0928\u0947 \u0926\u0930\u092c\u093e\u0930 \u092a\u0930 \u092b\u094b\u0930\u094d\u091c, \u0935\u093f\u0930\u093e\u0938\u0924 \u092a\u0930 \u0915\u093e\u092e, \u0926\u0930\u092c\u093e\u0930 \u0915\u0947 \u091c\u0939\u0930\u0940\u0932\u0947 \u0930\u0902\u0917\u092e\u0902\u091a \u092a\u0930 \u0932\u094b\u0939\u093e \u091a\u0941\u0928\u093e\u0964 \u0909\u0938\u0947 \u0915\u094b\u0908 \u0938\u093f\u0902\u0939\u093e\u0938\u0928, \u0915\u094b\u0908 \u092c\u0948\u0928\u0930, \u0915\u094b\u0908 \u0905\u0928\u0941\u092f\u093e\u092f\u0940 \u0928\u0939\u0940\u0902 \u091a\u093e\u0939\u093f\u090f\u0964 \u0915\u0947\u0935\u0932 \u0908\u092e\u093e\u0928\u0926\u093e\u0930 \u0936\u094d\u0930\u092e \u0914\u0930 \u0938\u094d\u0935\u093e\u092e\u093f\u0924\u094d\u0935 \u0915\u0947 \u092c\u093f\u0928\u093e \u0909\u092a\u092f\u094b\u0917\u0940 \u092c\u0928\u0947 \u0930\u0939\u0928\u0947 \u0915\u093e \u0905\u0927\u093f\u0915\u093e\u0930\u0964",
          "\u092b\u093f\u0930 \u092c\u093e\u091c\u093e\u0930 \u0915\u0940 \u0932\u0921\u093c\u093e\u0908 \u0938\u092c \u0915\u0941\u091b \u092c\u0926\u0932 \u0926\u0947\u0924\u0940 \u0939\u0948\u0964",
          "\u091c\u092c \u090f\u0921\u094d\u0930\u093f\u092f\u0928, \u0917\u094d\u0930\u0947\u0917\u0930 \u092c\u0947\u0915\u0930, \u0914\u0930 \u091f\u0949\u092e\u0938 \u0915\u0938\u093e\u0908 \u090f\u0915 \u092f\u0941\u0935\u093e \u092e\u0939\u093f\u0932\u093e \u0915\u094b \u0939\u093f\u0902\u0938\u093e \u0938\u0947 \u092c\u091a\u093e\u0924\u0947 \u0939\u0948\u0902, \u0924\u094b \u0915\u093e\u0928\u0942\u0928 \u0909\u0928\u094d\u0939\u0947\u0902 \u092a\u0941\u0930\u0938\u094d\u0915\u0943\u0924 \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093e \u0939\u0948\u0964 \u092f\u0939 \u0909\u0928\u094d\u0939\u0947\u0902 \u091c\u0902\u091c\u0940\u0930\u094b\u0902 \u092e\u0947\u0902 \u091c\u0915\u0921\u093c \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u092d\u0940\u0921\u093c \u0938\u093e\u0939\u0938 \u0926\u0947\u0916\u0924\u0940 \u0939\u0948; \u092e\u0941\u0915\u0941\u091f \u0905\u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093e \u0926\u0947\u0916\u0924\u0940 \u0939\u0948\u0964 \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0915\u094b \u0909\u0938\u0915\u0947 \u0916\u0942\u0928 \u0915\u0947 \u0915\u093e\u0930\u0923 \u0938\u094d\u0935\u0924\u0902\u0924\u094d\u0930\u0924\u093e \u0915\u0940 \u092a\u0947\u0936\u0915\u0936 \u0915\u0940 \u091c\u093e\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0935\u0939 \u0905\u092a\u0928\u0947 \u0926\u094b\u0938\u094d\u0924\u094b\u0902 \u0915\u094b \u092a\u0940\u091b\u0947 \u091b\u094b\u0921\u093c\u0928\u0947 \u0938\u0947 \u0907\u0928\u0915\u093e\u0930 \u0915\u0930 \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u092f\u0939 \u0935\u093f\u0915\u0932\u094d\u092a \u0915\u093f\u0938\u0940 \u092d\u0940 \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0911\u0930\u094d\u0921\u0930 \u0915\u0940 \u0924\u0941\u0932\u0928\u093e \u092e\u0947\u0902 \u0924\u0947\u091c\u093c\u0940 \u0938\u0947 \u092f\u093e\u0924\u094d\u0930\u093e \u0915\u0930\u0924\u093e \u0939\u0948\u0964 \u091c\u092c \u0924\u0915 \u092e\u0939\u0932 \u0907\u0938\u0947 \u0938\u0941\u0928\u0924\u093e \u0939\u0948, \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0905\u092c \u0915\u0947\u0935\u0932 \u090f\u0915 \u0938\u094d\u092e\u093f\u0925 \u0928\u0939\u0940\u0902 \u0930\u0939 \u0917\u092f\u093e \u0939\u0948\u0964 \u0935\u0939 \u090f\u0915 \u0910\u0938\u0940 \u0915\u0939\u093e\u0928\u0940 \u092c\u0928 \u0917\u092f\u093e \u0939\u0948 \u091c\u093f\u0938\u0947 \u0905\u0926\u093e\u0932\u0924 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u093f\u0924 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u0940\u0964",
          "\u0930\u093e\u091c\u093e \u0911\u0930\u0947\u0932\u093f\u092f\u0938 \u0915\u0939\u093e\u0928\u093f\u092f\u094b\u0902 \u0915\u0947 \u0916\u0924\u0930\u0947 \u0915\u094b \u0938\u092e\u091d\u0924\u093e \u0939\u0948\u0964 \u092a\u0941\u0930\u093e\u0928\u0947, \u0925\u0915\u0947 \u0939\u0941\u090f, \u0914\u0930 \u0909\u0928 \u0938\u0932\u093e\u0939\u0915\u093e\u0930\u094b\u0902 \u0938\u0947 \u0918\u093f\u0930\u0947 \u0939\u0941\u090f \u0939\u0948\u0902 \u091c\u094b \u0905\u0938\u094d\u0924\u093f\u0924\u094d\u0935 \u0915\u094b \u0905\u0932\u0917 \u0924\u0930\u0940\u0915\u0947 \u0938\u0947 \u092e\u093e\u092a\u0924\u0947 \u0939\u0948\u0902, \u0935\u0939 \u091c\u093e\u0928\u0924\u0947 \u0939\u0948\u0902 \u0915\u093f \u0911\u0930\u0947\u0932\u093f\u092f\u093e \u092a\u0939\u0932\u0947 \u0938\u0947 \u0939\u0940 \u091f\u0942\u091f\u0928\u0947 \u0935\u093e\u0932\u0940 \u0928\u0940\u0902\u0935 \u092a\u0930 \u091f\u093f\u0915\u0940 \u0939\u0941\u0908 \u0939\u0948: \u092c\u0926\u0932\u0940 \u0939\u0941\u0908 \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940, \u0935\u0930\u0915\u0928 \u091b\u093e\u092a\u0947, \u0906\u092a\u0942\u0930\u094d\u0924\u093f \u092e\u0947\u0902 \u0935\u093f\u092b\u0932\u0924\u093e, \u0924\u0928\u093e\u0935 \u092e\u0947\u0902 \u0916\u091c\u093e\u0928\u093e, \u0914\u0930 \u090f\u0915 \u0930\u093e\u091c\u0915\u0941\u092e\u093e\u0930 \u091c\u094b \u092e\u093e\u0928\u0924\u0947 \u0939\u0948\u0902 \u0915\u093f \u0906\u091c\u094d\u091e\u093e\u0915\u093e\u0930\u093f\u0924\u093e \u0935\u0948\u0927\u0924\u093e \u0915\u0947 \u0938\u092e\u093e\u0928 \u0939\u0948\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u091a\u0924\u0941\u0930 \u0939\u0948, \u0918\u093e\u092f\u0932 \u0939\u0948, \u0926\u0947\u0916\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092d\u0942\u0916\u093e \u0939\u0948, \u0914\u0930 \u0928\u093f\u092f\u092e \u0915\u0947 \u0932\u093f\u090f \u092a\u094d\u0930\u0926\u0930\u094d\u0936\u0928 \u092e\u0947\u0902 \u0917\u0932\u0924\u0940 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0924\u0947\u091c\u0940 \u0938\u0947 \u0924\u0948\u092f\u093e\u0930 \u0939\u0948\u0964 \u090f\u0936\u092c\u0930\u094d\u0928 \u0915\u0947 \u0938\u093e\u0935\u0927\u093e\u0928 \u0939\u093e\u0925 \u0915\u0947 \u0924\u0939\u0924, \u0935\u0939 \u0938\u0940\u0916\u0924\u093e \u0939\u0948 \u0915\u093f \u0936\u0915\u094d\u0924\u093f \u0915\u093e \u092e\u0902\u091a\u0928 \u0915\u093f\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948, \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u0915\u093f\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948, \u0926\u094b\u0939\u0930\u093e\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948, \u0914\u0930 \u0905\u092a\u0930\u093f\u0939\u093e\u0930\u094d\u092f \u0926\u093f\u0916\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092c\u0928\u093e\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948\u0964",
          "\u090f\u0915 \u092e\u0943\u0924 \u0938\u093e\u0917\u0930 \u0915\u0947 \u090a\u092a\u0930 \u0926\u0915\u094d\u0937\u093f\u0923\u0940 \u0915\u093f\u0932\u0947, \u0917\u094d\u0930\u0947\u0939\u0941\u0915 \u092e\u0947\u0902, \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0915\u094b \u0938\u091c\u093e \u092d\u0941\u0917\u0924\u0928\u0940 \u0939\u094b\u0924\u0940 \u0939\u0948\u0964 \u0907\u0938\u0915\u0947 \u092c\u091c\u093e\u092f, \u0935\u0939 \u0915\u092e\u091c\u094b\u0930\u093f\u092f\u094b\u0902 \u0938\u0947 \u092d\u0930\u0940 \u090f\u0915 \u0926\u0940\u0935\u093e\u0930, \u0906\u0926\u0924 \u092a\u0930 \u091c\u0940\u0935\u093f\u0924 \u0930\u0939\u0928\u0947 \u0935\u093e\u0932\u0947 \u0938\u0948\u0928\u093f\u0915\u094b\u0902, \u0914\u0930 \u092a\u0939\u0932\u0947 \u0938\u0947 \u0939\u0940 \u090f\u0915 \u092f\u0941\u0926\u094d\u0927 \u0915\u094b \u091f\u093f\u0915\u093e, \u0924\u093e\u0932\u0947, \u0917\u0936\u094d\u0924\u0940 \u0905\u0902\u0924\u0930\u093e\u0932, \u0916\u093e\u0924\u093e \u092c\u0939\u0940, \u0916\u093e\u0926\u094d\u092f \u092d\u0902\u0921\u093e\u0930, \u0914\u0930 \u0905\u0926\u0943\u0936\u094d\u092f \u092e\u093e\u0930\u094d\u0917\u094b\u0902 \u0938\u0947 \u0917\u0941\u091c\u0930\u0924\u0947 \u0939\u0941\u090f \u092a\u093e\u0924\u093e \u0939\u0948, \u091c\u092c \u0935\u0947 \u091a\u0941\u092a\u091a\u093e\u092a \u090f\u0915 \u0930\u093e\u091c\u094d\u092f \u0915\u094b \u0924\u094b\u0921\u093c\u0928\u0947 \u0915\u093e \u0907\u0930\u093e\u0926\u093e \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964 \u091c\u092c \u0935\u0930\u0915\u0902\u0938 \u0939\u0921\u093c\u0924\u093e\u0932 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902, \u0924\u094b \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0926\u0940\u0935\u093e\u0930 \u0915\u094b \u090f\u0915 \u0930\u093e\u091c\u0915\u0941\u092e\u093e\u0930 \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0928\u0939\u0940\u0902, \u092c\u0932\u094d\u0915\u093f \u090f\u0915 \u0910\u0938\u0947 \u0935\u094d\u092f\u0915\u094d\u0924\u093f \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u092a\u0915\u0921\u093c\u0924\u093e \u0939\u0948 \u091c\u094b \u0926\u092c\u093e\u0935 \u0915\u094b \u0938\u092e\u091d\u0924\u093e \u0939\u0948: \u092f\u0939 \u0915\u0939\u093e\u0901 \u0907\u0915\u091f\u094d\u0920\u093e \u0939\u094b\u0924\u093e \u0939\u0948, \u092f\u0939 \u0915\u0939\u093e\u0901 \u091f\u0942\u091f\u0924\u093e \u0939\u0948, \u0914\u0930 \u092a\u0924\u0928 \u0936\u0941\u0930\u0942 \u0939\u094b\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0915\u094d\u092f\u093e \u092e\u091c\u092c\u0942\u0924 \u0939\u094b\u0928\u093e \u091a\u093e\u0939\u093f\u090f\u0964",
          "\u0935\u0930\u0915\u0928 \u0926\u0942\u0930 \u0915\u093e \u0905\u0902\u0927\u0935\u093f\u0936\u094d\u0935\u093e\u0938 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u091c\u0930\u0942\u0930\u0924 \u092a\u0921\u093c\u0928\u0947 \u092a\u0930 \u0935\u0947 \u0938\u0902\u0917\u0920\u093f\u0924, \u0927\u0948\u0930\u094d\u092f\u0935\u093e\u0928 \u0914\u0930 \u0915\u094d\u0930\u0942\u0930 \u0939\u094b\u0924\u0947 \u0939\u0948\u0902\u0964 \u091c\u094d\u0935\u093e\u0932\u093e\u092e\u0941\u0916\u0940\u092f \u0936\u093f\u0916\u0930\u094b\u0902 \u092e\u0947\u0902, \u092a\u0941\u0930\u093e\u0928\u0947 \u0930\u093e\u091c\u093e \u0914\u0930 \u092e\u0939\u0924\u094d\u0935\u093e\u0915\u093e\u0902\u0915\u094d\u0937\u0940 \u092d\u093e\u0908 \u092d\u0942\u0916 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940, \u0930\u0923\u0928\u0940\u0924\u093f \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092a\u094d\u0930\u0924\u093f\u0936\u094b\u0927 \u0915\u094b \u0924\u094c\u0932\u0924\u0947 \u0939\u0948\u0902\u0964 \u0935\u0947 \u0928 \u0915\u0947\u0935\u0932 \u0917\u093e\u0902\u0935\u094b\u0902 \u092a\u0930 \u091b\u093e\u092a\u0947 \u092e\u093e\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u0935\u0947 \u0928\u093f\u0936\u094d\u091a\u093f\u0924\u0924\u093e \u092a\u0930 \u0939\u092e\u0932\u093e \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u0905\u0928\u093e\u091c, \u0928\u094c\u0915\u093e\u090f\u0902, \u0930\u093f\u0915\u0949\u0930\u094d\u0921, \u0917\u0936\u094d\u0924\u0940 \u092a\u0948\u091f\u0930\u094d\u0928, \u0914\u0930 \u0921\u0930 \u0939\u0925\u093f\u092f\u093e\u0930 \u092c\u0928 \u091c\u093e\u0924\u0947 \u0939\u0948\u0902\u0964 \u0915\u0949\u0930\u093f\u0921\u094b\u0930 \u092a\u0930 \u0909\u0928\u0915\u093e \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923 \u2014 \u0924\u0930\u093e\u0908 \u0914\u0930 \u092a\u0939\u093e\u0921\u093c \u0915\u0947 \u092c\u0940\u091a \u0938\u0902\u0915\u0940\u0930\u094d\u0923 \u0917\u0932\u093e \u2014 \u092d\u0942\u0917\u094b\u0932 \u0915\u094b \u0936\u0915\u094d\u0924\u093f \u092e\u0947\u0902 \u092c\u0926\u0932 \u0926\u0947\u0924\u093e \u0939\u0948, \u0914\u0930 \u0907\u0938\u0915\u0947 \u092e\u093e\u0927\u094d\u092f\u092e \u0938\u0947 \u0939\u0930 \u0906\u0902\u0926\u094b\u0932\u0928 \u0915\u0940 \u0932\u093e\u0917\u0924 \u0939\u094b\u0924\u0940 \u0939\u0948\u0964",
          "\u091c\u0948\u0938\u0947 - \u091c\u0948\u0938\u0947 \u091b\u093e\u092a\u0947\u092e\u093e\u0930\u0940 \u092b\u0948\u0932\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0926\u094d\u0935\u0940\u092a \u0915\u0940 \u0915\u092e\u0940 \u0917\u0939\u0930\u0940 \u0939\u094b\u0924\u0940 \u091c\u093e\u0924\u0940 \u0939\u0948, \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0928\u093f\u0930\u094d\u0935\u093e\u0938\u0928 \u0938\u0947 \u0915\u092e\u093e\u0902\u0921 \u092e\u0947\u0902 \u0916\u0940\u0902\u091a\u093e \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u0935\u0939 \u0905\u0927\u093f\u0915\u093e\u0930 \u0915\u093e \u0926\u093e\u0935\u093e \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093e \u0939\u0948; \u0905\u0928\u094d\u092f \u0932\u094b\u0917 \u0909\u0938 \u092a\u0930 \u092d\u0930\u094b\u0938\u093e \u0915\u0930\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930 \u0926\u0947\u0924\u0947 \u0939\u0948\u0902 \u0915\u094d\u092f\u094b\u0902\u0915\u093f \u0935\u0939 \u0915\u093f\u0938\u0940 \u0914\u0930 \u0915\u0947 \u0928\u093e\u092e \u0938\u0947 \u092a\u0939\u0932\u0947 \u0916\u0924\u0930\u0947 \u0915\u0940 \u0938\u0902\u0930\u091a\u0928\u093e \u0915\u094b \u0926\u0947\u0916\u0924\u093e \u0939\u0948\u0964 \u0917\u094d\u0930\u0947\u0917\u0930 \u091a\u0941\u091f\u0915\u0941\u0932\u0947 \u0915\u094b \u0906\u0902\u0926\u094b\u0932\u0928, \u0935\u094d\u092f\u093e\u0915\u0941\u0932\u0924\u093e \u0914\u0930 \u0905\u0938\u094d\u0924\u093f\u0924\u094d\u0935 \u092e\u0947\u0902 \u092c\u0926\u0932 \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u091f\u0949\u092e\u0938 \u090f\u0915 \u0910\u0938\u0947 \u0935\u094d\u092f\u0915\u094d\u0924\u093f \u0915\u093e \u0915\u0920\u094b\u0930 \u0905\u0928\u0941\u0936\u093e\u0938\u0928 \u0932\u093e\u0924\u093e \u0939\u0948 \u091c\u094b \u091c\u093e\u0928\u0924\u093e \u0939\u0948 \u0915\u093f \u0935\u093e\u0938\u094d\u0924\u0935 \u092e\u0947\u0902 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0915\u0940 \u0932\u093e\u0917\u0924 \u0915\u094d\u092f\u093e \u0939\u0948\u0964 \u0938\u093e\u0925 \u092e\u0947\u0902, \u0935\u0947 \u0915\u0941\u091b \u0910\u0938\u093e \u092c\u0928 \u091c\u093e\u0924\u0947 \u0939\u0948\u0902 \u091c\u093f\u0938\u0947 \u092e\u0939\u0932 \u0906\u0938\u093e\u0928\u0940 \u0938\u0947 \u092a\u0930\u093f\u092d\u093e\u0937\u093f\u0924 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0948: \u0935\u093f\u0926\u094d\u0930\u094b\u0939\u0940 \u0928\u0939\u0940\u0902, \u0935\u092b\u093e\u0926\u093e\u0930 \u0928\u0939\u0940\u0902, \u0924\u093e\u091c \u0915\u0947 \u0938\u0948\u0928\u093f\u0915 \u0928\u0939\u0940\u0902 \u2014 \u0932\u0947\u0915\u093f\u0928 \u0910\u0938\u0947 \u092a\u0941\u0930\u0941\u0937 \u091c\u0939\u093e\u0902 \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u092a\u094d\u0930\u0923\u093e\u0932\u0940 \u0935\u093f\u092b\u0932 \u0939\u094b \u0917\u0908 \u0939\u0948\u0964",
          "\u0924\u092c \u0930\u093e\u091c\u093e \u0911\u0930\u0947\u0932\u093f\u092f\u0938 \u0915\u0940 \u0939\u0924\u094d\u092f\u093e \u0915\u0930 \u0926\u0940 \u091c\u093e\u0924\u0940 \u0939\u0948\u0964",
          "\u0907\u0938\u0938\u0947 \u092a\u0939\u0932\u0947 \u0915\u093f \u0926\u0941\u0903\u0916 \u0938\u0924\u094d\u092f \u092c\u0928 \u091c\u093e\u090f, \u092e\u093e\u0930\u094d\u0915\u0938 \u0930\u093e\u0924 \u0915\u094b \u090f\u0915 \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0935\u093f\u0935\u0930\u0923 \u092e\u0947\u0902 \u092c\u0926\u0932 \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u0936\u0930\u0940\u0930 \u0915\u0947\u0935\u0932 \u0924\u092d\u0940 \u092a\u094d\u0930\u092e\u093e\u0923 \u092c\u0928\u0924\u0947 \u0939\u0948\u0902 \u091c\u092c \u0935\u0947 \u0928\u090f \u0930\u093e\u091c\u093e \u0915\u0940 \u0938\u0947\u0935\u093e \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u0917\u0935\u093e\u0939 \u091a\u0941\u092a\u094d\u092a\u0940 \u092e\u0947\u0902 \u0917\u093e\u092f\u092c \u0939\u094b \u091c\u093e\u0924\u0947 \u0939\u0948\u0902\u0964 \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u0915\u094b \u0938\u0940\u0932 \u0915\u0930 \u0926\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948, \u092c\u0926\u0932 \u0926\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948 \u092f\u093e \u0930\u0940\u0921\u093e\u092f\u0930\u0947\u0915\u094d\u091f \u0915\u0930 \u0926\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u0939\u0947\u0932\u0947\u0928\u093e, \u0905\u0926\u093e\u0932\u0924 \u0915\u0940 \u0938\u092e\u091d \u0938\u0947 \u0905\u0927\u093f\u0915 \u0920\u0902\u0921\u0940 \u0914\u0930 \u0924\u0947\u091c \u0939\u0948, \u091c\u094b \u0938\u093e\u092c\u093f\u0924 \u0939\u094b \u0938\u0915\u0924\u093e \u0939\u0948 \u0909\u0938\u0938\u0947 \u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u0915\u094b \u0905\u0932\u0917 \u0915\u0930\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930 \u0926\u0947\u0924\u0940 \u0939\u0948\u0964 \u0932\u093f\u0935\u093f\u092f\u093e \u0926\u093e\u0939\u093f\u0928\u0947 \u0939\u093e\u0925 \u092e\u0947\u0902 \u0938\u0939\u0940 \u091a\u093e\u092c\u0940 \u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0938\u092c \u0915\u0941\u091b \u091c\u094b\u0916\u093f\u092e \u092e\u0947\u0902 \u0921\u093e\u0932\u0924\u0940 \u0939\u0948\u0964 \u0935\u0947\u0930\u093f\u0928 \u0909\u0938 \u0915\u093e\u0928\u0942\u0928 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u0935\u092b\u093e\u0926\u093e\u0930\u0940 \u0915\u094b \u092e\u093e\u092a\u0924\u093e \u0939\u0948 \u091c\u093f\u0938\u0947 \u0909\u0938\u0928\u0947 \u090f\u0915 \u092c\u093e\u0930 \u092a\u0930\u094b\u0938\u093e \u0925\u093e\u0964 \u0914\u0930 \u0930\u093e\u091c\u094d\u092f \u0915\u0947 \u0938\u093e\u0902\u0938 \u0932\u0947\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0924\u093e\u091c \u092a\u0939\u0928\u0947 \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u094b \u092a\u0924\u093e \u091a\u0932\u0924\u093e \u0939\u0948 \u0915\u093f \u0921\u0930 \u0915\u094b \u0915\u093f\u0924\u0928\u0940 \u091c\u0932\u094d\u0926\u0940 \u092a\u094d\u0930\u0936\u093e\u0938\u0928\u093f\u0915 \u092c\u0928\u093e\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948\u0964",
          "\u092d\u094b\u091c\u0928 \u0909\u0924\u094d\u0924\u094b\u0932\u0928 \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u0906\u0902\u0926\u094b\u0932\u0928 \u0905\u0928\u0941\u092e\u0924\u093f \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u092a\u094d\u0930\u0915\u094d\u0930\u093f\u092f\u093e \u090f\u0915 \u092c\u094d\u0932\u0947\u0921 \u092c\u0928 \u091c\u093e\u0924\u0940 \u0939\u0948\u0964",
          "\u091c\u092c \u0924\u0915 \u0926\u092c\u0940 \u0939\u0941\u0908 \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940 \u092e\u0939\u0932 \u0915\u0947 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923 \u0938\u0947 \u092a\u0930\u0947 \u092b\u0948\u0932\u0928\u0947 \u0932\u0917\u0924\u0940 \u0939\u0948, \u0924\u092c \u0924\u0915 \u0911\u0930\u0947\u0932\u093f\u092f\u093e \u0905\u092c \u0905\u0902\u0927\u0935\u093f\u0936\u094d\u0935\u093e\u0938 \u092a\u0930 \u092c\u0939\u0938 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0930\u0939\u0940 \u0939\u0948\u0964 \u092f\u0939 \u0935\u0948\u0927\u0924\u093e \u092a\u0930 \u092c\u0939\u0938 \u0915\u0930 \u0930\u0939\u093e \u0939\u0948\u0964 \u092a\u0939\u093e\u0921\u093c \u0928\u0947 \u092c\u091a\u093e\u0935 \u0915\u093e \u0935\u093e\u0926\u093e \u0928\u0939\u0940\u0902 \u0915\u093f\u092f\u093e \u0925\u093e\u0964 \u092a\u0941\u0930\u093e\u0928\u0947 \u0936\u092c\u094d\u0926 \u0915\u092d\u0940 \u092d\u0940 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0928\u0939\u0940\u0902 \u0925\u0947\u0964 \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940 \u0938\u0947 \u091c\u094b \u092e\u0939\u0932 \u0939\u091f\u093e\u092f\u093e \u0917\u092f\u093e \u0935\u0939 \u0920\u0940\u0915 \u0935\u0939\u0940 \u0939\u094b \u0938\u0915\u0924\u093e \u0939\u0948 \u091c\u093f\u0938\u0947 \u0926\u094d\u0935\u0940\u092a \u0915\u094b \u092f\u093e\u0926 \u0930\u0916\u0928\u0947 \u0915\u0940 \u0938\u092c\u0938\u0947 \u0905\u0927\u093f\u0915 \u0906\u0935\u0936\u094d\u092f\u0915\u0924\u093e \u0925\u0940\u0964",
          "\u0918\u094b\u0937\u0923\u093e \u0915\u0940 \u092a\u094d\u0930\u0924\u0940\u0915\u094d\u0937\u093e \u0915\u093f\u090f \u092c\u093f\u0928\u093e \u092f\u0941\u0926\u094d\u0927 \u0907\u0915\u091f\u094d\u0920\u093e \u0939\u094b\u0924\u093e \u0939\u0948: \u0915\u094d\u0930\u0948\u0917 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092e\u0939\u0932, \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092e\u0941\u0915\u0941\u091f, \u0906\u091c\u094d\u091e\u093e\u0915\u093e\u0930\u093f\u0924\u093e \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092d\u0942\u0916, \u0915\u093e\u0928\u0942\u0928 \u092e\u0947\u0902 \u092e\u0941\u0926\u094d\u0930\u093e\u0902\u0915\u093f\u0924 \u0938\u0902\u0938\u094d\u0915\u0930\u0923 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u0938\u094d\u092e\u0943\u0924\u093f\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u0905\u092d\u0940 \u092d\u0940 \u092e\u094b\u0930 \u0935\u0932\u094d\u0932\u0938 \u0915\u094b \u092a\u0915\u0921\u093c\u0924\u093e \u0939\u0948, \u0932\u0947\u0915\u093f\u0928 \u0909\u0938\u0915\u0947 \u092b\u093e\u091f\u0915\u094b\u0902 \u0938\u0947 \u092a\u0930\u0947 \u0930\u093e\u091c\u094d\u092f \u0905\u092c \u0928\u093f\u0936\u094d\u091a\u093f\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948 \u0915\u093f \u0935\u0939 \u0909\u0928\u094d\u0939\u0947\u0902 \u092a\u0915\u0921\u093c\u0924\u093e \u0939\u0948\u0964 \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u090f\u0915 \u0938\u092e\u0938\u094d\u092f\u093e \u092c\u0928 \u0917\u092f\u093e \u0939\u0948 \u091c\u093f\u0938\u0947 \u0915\u094b\u0908 \u092d\u0940 \u091c\u0947\u0932 \u092a\u0942\u0930\u0940 \u0924\u0930\u0939 \u0938\u0947 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u093f\u0924 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0948\u0964 \u0917\u0932\u093f\u092f\u093e\u0930\u093e \u0906\u0928\u0947 \u0935\u093e\u0932\u0947 \u092f\u0941\u0926\u094d\u0927 \u0915\u093e \u0917\u0932\u093e \u092c\u0928 \u0917\u092f\u093e \u0939\u0948\u0964",
          "\u0914\u0930 \u0938\u092e\u0941\u0926\u094d\u0930 \u0915\u0947 \u0909\u0938 \u092a\u093e\u0930, \u0914\u0930\u0947\u0932\u093f\u092f\u093e \u0915\u0947 \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u092e\u0947\u0902 \u0926\u092b\u0928\u093e\u092f\u093e \u0917\u092f\u093e \u0918\u093e\u0935 \u0920\u0940\u0915 \u0928\u0939\u0940\u0902 \u0939\u0941\u0906 \u0939\u0948\u0964 \u0926\u094d\u0935\u0940\u092a \u0915\u0947 \u091c\u094d\u0935\u093e\u0932\u093e\u092e\u0941\u0916\u0940\u092f \u0924\u091f \u0938\u0947 \u091f\u0915\u0930\u093e\u0928\u0947 \u0935\u093e\u0932\u0947 \u092c\u0947\u0921\u093c\u0947 \u0915\u0947 \u0924\u0940\u0938 \u0938\u093e\u0932 \u092c\u093e\u0926 \u0906\u092a\u0926\u093e \u092e\u0947\u0902 \u0917\u093e\u092f\u092c \u0939\u094b \u091c\u093e\u0928\u0947 \u0915\u0947 \u092c\u093e\u0926, \u092a\u093e\u0928\u0940 \u0938\u0947 \u092a\u0930\u0947 \u0915\u0940 \u091a\u0941\u092a\u094d\u092a\u0940 \u0915\u093e \u091c\u0935\u093e\u092c \u0926\u0947\u0928\u093e \u0936\u0941\u0930\u0942 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u0915\u094d\u0937\u093f\u0924\u093f\u091c \u092a\u0930 \u090f\u0915 \u092c\u0947\u0921\u093c\u093e \u0926\u093f\u0916\u093e\u0908 \u0926\u0947\u0924\u093e \u0939\u0948\u0964",
          "\u0926\u094d\u0935\u0940\u092a \u0915\u094b \u0905\u092d\u0940 \u0924\u0915 \u0938\u092e\u091d \u0928\u0939\u0940\u0902 \u0906\u092f\u093e \u0939\u0948 \u0915\u093f \u0915\u094d\u092f\u093e \u0906 \u0930\u0939\u093e \u0939\u0948\u0964"
        ],
        "wordCount": "\u0936\u092c\u094d\u0926 \u0938\u0902\u0916\u094d\u092f\u093e: 115,000 \u0936\u092c\u094d\u0926",
        "rights": "\u0905\u0927\u093f\u0915\u093e\u0930 \u0935 \u092a\u0942\u091b\u0924\u093e\u091b",
        "mapCaption": "\u0938\u0902\u091a\u093e\u0932\u0928 \u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930 \u2014 \u092a\u0941\u0938\u094d\u0924\u0915 I",
        "coverAlt": "\u0906\u0935\u0930\u0923: \u0928\u093f\u0938\u094d\u0924\u092c\u094d\u0927\u0924\u093e \u0914\u0930 \u0926\u0939\u0928",
        "mapAlt": "\u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930: \u0928\u093f\u0938\u094d\u0924\u092c\u094d\u0927\u0924\u093e \u0914\u0930 \u0926\u0939\u0928"
      },
      {
        "ordinal": "\u0915\u093e\u0932\u094d\u0921\u0947\u0930\u093e \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0915\u0940 \u0926\u0942\u0938\u0930\u0940 \u092a\u0941\u0938\u094d\u0924\u0915",
        "title": "\u092c\u0939\u0940-\u0916\u093e\u0924\u094b\u0902 \u0915\u093e \u0938\u093e\u092e\u094d\u0930\u093e\u091c\u094d\u092f",
        "paragraphs": [
          "\u0938\u092e\u0941\u0926\u094d\u0930 \u0915\u0947 \u0909\u0938 \u092a\u093e\u0930, \u091c\u0939\u093e\u091c\u094b\u0902 \u0915\u0947 \u0906\u0917\u0947 \u092c\u0922\u093c\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u092f\u0941\u0926\u094d\u0927 \u0936\u0941\u0930\u0942 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u0924\u0940\u0938 \u0938\u093e\u0932 \u092a\u0939\u0932\u0947, \u0938\u092e\u0941\u0926\u094d\u0930 \u0928\u0947 \u0926\u094b \u0938\u094c \u092e\u0930\u093f\u092f\u092e \u0915\u0947 \u091c\u0939\u093e\u091c\u094b\u0902 \u0915\u094b \u0928\u093f\u0917\u0932 \u0932\u093f\u092f\u093e \u0925\u093e\u0964",
          "\u092f\u0939 \u0915\u0930\u094d\u091c \u0915\u094b \u0928\u093f\u0917\u0932 \u0928\u0939\u0940\u0902 \u092a\u093e\u092f\u093e\u0964",
          "\u092e\u093e\u0930\u093f\u092f\u093e \u0915\u0940 \u092c\u0902\u0926\u0930\u0917\u093e\u0939 \u0930\u093e\u091c\u0927\u093e\u0928\u0940 \u0915\u0948\u0936\u094b \u092e\u0947\u0902, \u0916\u093e\u0932\u0940 \u092c\u0930\u094d\u0925 \u0936\u0939\u0930 \u0915\u0940 \u0935\u093e\u0938\u094d\u0924\u0941\u0915\u0932\u093e \u0915\u093e \u0939\u093f\u0938\u094d\u0938\u093e \u092c\u0928 \u0917\u090f \u0939\u0948\u0902\u0964 \u091c\u0939\u093e\u091c\u093c \u0915\u0947 \u0906\u0901\u0917\u0928 \u0935\u0939\u093e\u0901 \u0916\u0921\u093c\u0947 \u0939\u094b \u091c\u093e\u0924\u0947 \u0939\u0948\u0902 \u091c\u0939\u093e\u0901 \u0915\u092d\u0940 \u0926\u0941\u0903\u0916 \u0925\u092e \u091c\u093e\u0924\u093e \u0925\u093e\u0964 \u0939\u0925\u094c\u0921\u093c\u093e, \u0930\u0938\u094d\u0938\u0940 \u0914\u0930 \u0905\u0928\u0941\u0937\u094d\u0920\u093e\u0928 \u0905\u0928\u0941\u0936\u093e\u0938\u0928 \u0915\u0947 \u0924\u0939\u0924 \u0928\u090f \u092a\u0924\u0935\u093e\u0930 \u0906\u0915\u093e\u0930 \u0932\u0947\u0924\u0947 \u0939\u0948\u0902\u0964 \u0915\u093f\u0902\u0917 \u0936\u0947\u0928 \u0928\u0947 \u0928 \u0915\u0947\u0935\u0932 \u090f\u0915 \u092c\u0947\u0921\u093c\u0947 \u0915\u0947 \u092a\u0941\u0928\u0930\u094d\u0928\u093f\u0930\u094d\u092e\u093e\u0923 \u092e\u0947\u0902 \u0924\u0940\u0928 \u0926\u0936\u0915 \u092c\u093f\u0924\u093e\u090f \u0939\u0948\u0902, \u092c\u0932\u094d\u0915\u093f \u091c\u094d\u0935\u093e\u0932\u093e\u092e\u0941\u0916\u0940\u092f \u0926\u094d\u0935\u0940\u092a \u092a\u0930 \u0932\u094c\u091f\u0928\u0947 \u0915\u093e \u0905\u0927\u093f\u0915\u093e\u0930 \u0939\u0948 \u091c\u093f\u0938\u0928\u0947 \u0938\u092e\u0941\u0926\u094d\u0930 \u0915\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902 \u092e\u093e\u0930\u093f\u092f\u093e \u0915\u0940 \u0906\u091c\u094d\u091e\u093e \u0915\u094b \u0924\u094b\u0921\u093c \u0926\u093f\u092f\u093e \u2014 \u0914\u0930 \u0936\u093e\u092f\u0926 \u0909\u0938\u0938\u0947 \u090f\u0915 \u0928\u093e\u092e \u0932\u093f\u092f\u093e \u091c\u093f\u0938\u0947 \u0935\u0939 \u0915\u092d\u0940 \u0926\u092b\u0928\u093e\u0928\u0947 \u092e\u0947\u0902 \u0938\u0915\u094d\u0937\u092e \u0928\u0939\u0940\u0902 \u0925\u093e: \u090f\u0932\u093f\u092f\u093e\u0928\u093e, \u0909\u0938\u0915\u0940 \u092c\u0939\u0928, \u092a\u093e\u0928\u0940 \u0938\u0947 \u092a\u0930\u0947 \u0916\u094b \u0917\u0908 \u0914\u0930 \u091a\u0941\u092a\u094d\u092a\u0940 \u0915\u0947 \u0905\u0902\u0926\u0930 \u092b\u0902\u0938 \u0917\u0908\u0964 \u092e\u093e\u0930\u093f\u092f\u093e \u092a\u093e\u0930 \u0915\u0930\u0928\u0947 \u092e\u0947\u0902 \u0935\u093f\u092b\u0932 \u0930\u0939\u0940\u0964",
          "\u0905\u092c \u092c\u0947\u0921\u093c\u093e \u0932\u0917\u092d\u0917 \u0924\u0948\u092f\u093e\u0930 \u0939\u0948\u0964",
          "\u0932\u0947\u0915\u093f\u0928 \u091c\u0939\u093e\u091c \u0905\u0915\u0947\u0932\u0947 \u0926\u0941\u0903\u0916 \u0938\u0947 \u0928\u0939\u0940\u0902 \u0909\u0920\u0924\u0947 \u0939\u0948\u0902\u0964 \u092f\u0941\u0926\u094d\u0927 \u0915\u0947 \u0932\u093f\u090f \u0932\u0915\u0921\u093c\u0940, \u0932\u094b\u0939\u093e, \u0915\u0949\u0930\u094d\u0921\u0947\u091c, \u0938\u0902\u0930\u0915\u094d\u0937\u093f\u0924 \u092d\u094b\u091c\u0928, \u0915\u0941\u0936\u0932 \u0936\u094d\u0930\u092e, \u0939\u0938\u094d\u0924\u093e\u0915\u094d\u0937\u0930, \u0905\u0928\u0941\u092e\u0924\u093f \u0914\u0930 \u0938\u094b\u0928\u0947 \u0915\u0940 \u0906\u0935\u0936\u094d\u092f\u0915\u0924\u093e \u0939\u094b\u0924\u0940 \u0939\u0948 \u091c\u094b \u092c\u093f\u0928\u093e \u092e\u093e\u092b\u0940 \u0915\u0947 \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u0938\u0947 \u0917\u0941\u091c\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u0907\u0938\u0915\u0947 \u0932\u093f\u090f, \u092e\u093e\u0930\u093f\u092f\u093e \u0915\u094b \u0926\u0930\u093f\u092f\u093e \u0915\u0940 \u091c\u093c\u0930\u0942\u0930\u0924 \u0939\u0948\u0964",
          "\u0930\u093e\u091c\u0915\u0941\u092e\u093e\u0930\u0940 \u092e\u093e\u0908 \u0926\u0930\u093f\u092f\u093e \u0915\u0940 \u0905\u0902\u0924\u0930\u094d\u0926\u0947\u0936\u0940\u092f \u0930\u093e\u091c\u0927\u093e\u0928\u0940, \u0926\u0915\u094d\u0937\u093f\u0923 \u092e\u0947\u0902 \u092e\u0947\u0939\u0930\u093e\u0915\u0928 \u0915\u0940 \u0938\u0935\u093e\u0930\u0940 \u0915\u0930\u0924\u0940 \u0939\u0948, \u091c\u0939\u093e\u0902 \u092c\u093f\u091c\u0932\u0940 \u092c\u093e\u0932\u0915\u0928\u0940 \u0938\u0947 \u091a\u093f\u0932\u094d\u0932\u093e\u0924\u0940 \u0928\u0939\u0940\u0902 \u0939\u0948 \u092f\u093e \u092c\u0948\u0928\u0930 \u0915\u0947 \u0928\u0940\u091a\u0947 \u092e\u093e\u0930\u094d\u091a \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u0940 \u0939\u0948\u0964 \u0907\u0938\u0947 \u0938\u094d\u091f\u093e\u0902\u092a \u0915\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948, \u0926\u093e\u092f\u0930 \u0915\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948, \u0926\u0947\u0916\u093e \u091c\u093e\u0924\u093e \u0939\u0948, \u0930\u0942\u091f \u0915\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948, \u0935\u093f\u0932\u0902\u092c\u093f\u0924 \u0915\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948, \u0905\u0927\u093f\u0915\u0943\u0924 \u0915\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948, \u0914\u0930 \u0907\u0938\u0947 \u0932\u093e\u0917\u0942 \u0915\u0930\u0928\u0947 \u092f\u094b\u0917\u094d\u092f \u092c\u0928\u093e\u092f\u093e \u091c\u093e\u0924\u093e \u0926\u0930\u093f\u092f\u093e \u092e\u0947\u0902, \u091c\u094b \u0926\u0930\u094d\u091c \u0939\u0948 \u0935\u0939 \u0938\u0924\u094d\u092f \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u091c\u094b \u0926\u0947\u0930 \u0938\u0947 \u0939\u094b\u0924\u093e \u0939\u0948 \u0935\u0939 \u0917\u093e\u092f\u092c \u0939\u094b\u0928\u0947 \u0932\u0917\u0924\u093e \u0939\u0948\u0964",
          "\u092e\u093e\u0908 \u0915\u093e \u092e\u093f\u0936\u0928 \u0915\u0947\u0935\u0932 \u0926\u093f\u0916\u0928\u0947 \u092e\u0947\u0902 \u0938\u0930\u0932 \u0939\u0948: \u0926\u0930\u093f\u092f\u093e \u0915\u094b \u0938\u0939\u093e\u092f\u0924\u093e \u0915\u094b \u0938\u094d\u0935\u093e\u092e\u093f\u0924\u094d\u0935 \u092e\u0947\u0902 \u092c\u0926\u0932\u0928\u0947 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0926\u093f\u090f \u092c\u093f\u0928\u093e \u0909\u0938 \u0927\u0928 \u0915\u094b \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0915\u0930\u0947\u0902 \u091c\u094b \u092e\u093e\u0930\u093f\u092f\u093e \u0915\u0940 \u0938\u092e\u0941\u0926\u094d\u0930 \u092e\u0947\u0902 \u0935\u093e\u092a\u0938\u0940 \u092e\u0947\u0902 \u0924\u0947\u091c\u0940 \u0932\u093e\u090f\u0917\u093e\u0964 \u0909\u0938\u0947 \u0915\u092e\u091c\u094b\u0930 \u0926\u093f\u0916\u0947 \u092c\u093f\u0928\u093e \u092a\u0942\u091b\u0928\u093e \u091a\u093e\u0939\u093f\u090f, \u0906\u0924\u094d\u092e\u0938\u092e\u0930\u094d\u092a\u0923 \u0906\u0926\u0947\u0936 \u0915\u0947 \u092c\u093f\u0928\u093e \u092c\u093e\u0924\u091a\u0940\u0924 \u0915\u0930\u0928\u0940 \u091a\u093e\u0939\u093f\u090f, \u0914\u0930 \u091c\u0940\u0924 \u0915\u094b \u0905\u092a\u092e\u093e\u0928 \u0915\u0939\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0918\u0930 \u092a\u0930 \u0907\u0902\u0924\u091c\u093e\u0930 \u0915\u0930 \u0930\u0939\u0947 \u092a\u0941\u0930\u0941\u0937\u094b\u0902 \u0938\u0947 \u092c\u091a\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092a\u0930\u094d\u092f\u093e\u092a\u094d\u0924 \u092e\u091c\u092c\u0942\u0924 \u0936\u0930\u094d\u0924\u094b\u0902 \u0915\u0947 \u0938\u093e\u0925 \u0932\u094c\u091f\u0928\u093e \u091a\u093e\u0939\u093f\u090f\u0964",
          "\u091c\u0928\u0930\u0932 \u0915\u093e\u0907\u091f\u094b \u0909\u0928 \u092a\u0941\u0930\u0941\u0937\u094b\u0902 \u092e\u0947\u0902 \u0938\u0947 \u090f\u0915 \u0939\u0948\u0964 \u0909\u0928 \u092a\u0941\u0930\u0941\u0937\u094b\u0902 \u0915\u0947 \u0930\u093e\u0938\u094d\u0924\u0947 \u092e\u0947\u0902 \u0920\u0902\u0921\u093e, \u0905\u0928\u0941\u0936\u093e\u0938\u093f\u0924 \u0914\u0930 \u0916\u0924\u0930\u0928\u093e\u0915 \u091c\u094b \u092a\u0941\u0928\u0930\u094d\u092a\u094d\u0930\u093e\u092a\u094d\u0924\u093f \u0915\u0947 \u092c\u091c\u093e\u092f \u0938\u093f\u0926\u094d\u0927\u093e\u0902\u0924 \u092a\u0938\u0902\u0926 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902, \u0909\u0928\u0915\u093e \u092e\u093e\u0928\u0928\u093e \u0939\u0948 \u0915\u093f \u092c\u0947\u0921\u093c\u0947 \u0915\u094b \u0924\u093e\u0915\u0924 \u0915\u0947 \u092e\u093e\u0927\u094d\u092f\u092e \u0938\u0947 \u0935\u093e\u092a\u0938 \u0932\u094c\u091f\u0928\u093e \u091a\u093e\u0939\u093f\u090f, \u0928 \u0915\u093f \u0928\u093f\u0930\u094d\u092d\u0930\u0924\u093e\u0964 \u092f\u0926\u093f \u092e\u093e\u0908 \u0938\u092b\u0932 \u0939\u094b\u0924\u093e \u0939\u0948, \u0924\u094b \u0935\u0939 \u0938\u092b\u0932\u0924\u093e \u0938\u092c\u092e\u093f\u0936\u0928 \u0915\u093e \u0928\u093e\u092e \u0926\u0947\u0917\u093e\u0964 \u092f\u0926\u093f \u0935\u0939 \u0935\u093f\u092b\u0932 \u0939\u094b \u091c\u093e\u0924\u0940 \u0939\u0948, \u0924\u094b \u0935\u0939 \u0935\u093f\u092b\u0932\u0924\u093e \u0915\u094b \u0905\u092a\u0930\u093f\u0939\u093e\u0930\u094d\u092f \u0915\u0939\u0947\u0917\u093e\u0964 \u0909\u0938\u0915\u0947 \u092c\u0917\u0932 \u092e\u0947\u0902 \u0905\u0915\u0940\u0930\u093e, \u0938\u0941\u0902\u0926\u0930, \u091a\u094c\u0915\u0938 \u0914\u0930 \u091a\u0941\u092a\u091a\u093e\u092a \u091c\u0939\u0930\u0940\u0932\u0940 \u2014 \u090f\u0915 \u092e\u0939\u093f\u0932\u093e \u091a\u0932\u0924\u0940 \u0939\u0948 \u091c\u094b \u0938\u092e\u091d\u0924\u0940 \u0939\u0948 \u0915\u093f \u0924\u0925\u094d\u092f\u094b\u0902 \u0915\u0947 \u0906\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0909\u0928\u0915\u0940 \u0930\u0915\u094d\u0937\u093e \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092a\u094d\u0930\u0924\u093f\u0937\u094d\u0920\u093e \u0915\u094b \u0918\u093e\u092f\u0932 \u0915\u093f\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948\u0964",
          "\u092e\u0947\u0939\u0930\u093e\u0915\u0928 \u0915\u093e \u092e\u093e\u0930\u094d\u0917 \u092a\u0939\u0932\u093e \u092f\u0941\u0926\u094d\u0927\u0915\u094d\u0937\u0947\u0924\u094d\u0930 \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u090f\u0915 \u092e\u0943\u0924 \u0917\u093e\u0930\u094d\u0921\u0964 \u090f\u0915 \u0917\u0941\u092e\u0936\u0941\u0926\u093e \u092b\u094b\u0932\u093f\u092f\u094b\u0964 \u090f\u0915 \u0918\u093e\u091f\u0940 \u092e\u0947\u0902 \u090f\u0915 \u091a\u091f\u094d\u091f\u093e\u0928 \u0917\u093f\u0930\u0928\u093e\u0964 \u092c\u0926\u0932\u0947 \u0939\u0941\u090f \u0930\u093f\u0915\u0949\u0930\u094d\u0921\u0964 \u0909\u0928 \u0930\u093e\u0907\u0921\u0930 \u0915\u0940 \u0915\u093e\u0928\u093e\u092b\u0942\u0938\u0940 \u0915\u0940 \u0935\u091c\u0939 \u0938\u0947, \u091c\u093f\u0928\u094d\u0939\u0947\u0902 \u0932\u0917\u0924\u093e \u0939\u0948 \u0915\u093f \u0935\u0947 \u0938\u093f\u0930\u094d\u092b\u093c \u0935\u0939\u0940 \u0926\u094b\u0939\u0930\u093e \u0930\u0939\u0947 \u0939\u0948\u0902, \u091c\u094b \u0909\u0928\u094d\u0939\u094b\u0902\u0928\u0947 \u0938\u0941\u0928\u093e \u0925\u093e\u0964 \u092e\u093e\u0908 \u0915\u094b \u091c\u0932\u094d\u0926\u0940 \u0938\u0947 \u092a\u0924\u093e \u091a\u0932\u0924\u093e \u0939\u0948 \u0915\u093f \u0909\u0938\u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u0939\u092e\u0932\u093e \u0909\u0938\u0915\u0947 \u0936\u0930\u0940\u0930 \u0915\u094b \u0930\u094b\u0915\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0928\u0939\u0940\u0902 \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964 \u092f\u0939 \u0909\u0938\u0947 \u092a\u0939\u0932\u0947 \u0938\u0947 \u0939\u0940 \u0935\u094d\u092f\u093e\u0916\u094d\u092f\u093e \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0921\u093f\u091c\u093c\u093e\u0907\u0928 \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964",
          "\u092e\u0947\u0939\u0930\u093e\u0915\u0928 \u092e\u0947\u0902, \u0930\u093e\u091c\u0915\u0941\u092e\u093e\u0930\u0940 \u0905\u091c\u093c\u093e\u0926\u0947\u0939 \u0909\u0938\u0940 \u092f\u0941\u0926\u094d\u0927 \u0915\u094b \u092c\u0939\u0940\u0916\u093e\u0924\u0947 \u0915\u0947 \u0926\u0942\u0938\u0930\u0940 \u0924\u0930\u092b \u0938\u0947 \u0926\u0947\u0916\u0924\u0940 \u0939\u0948\u0964 \u0938\u091f\u0940\u0915, \u0917\u0902\u092d\u0940\u0930 \u0914\u0930 \u0930\u093e\u091c\u0928\u0940\u0924\u093f\u0915 \u0930\u0942\u092a \u0938\u0947 \u092c\u0902\u0926\u0940, \u0935\u0939 \u0938\u0940\u0932, \u0930\u093f\u0932\u0947 \u091a\u0947\u0928 \u0914\u0930 \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u0935\u0930\u094d\u0917\u0940\u0915\u0930\u0923 \u092e\u0947\u0902 \u0905\u0928\u093f\u092f\u092e\u093f\u0924\u0924\u093e\u0913\u0902 \u0915\u094b \u092a\u0922\u093c\u0924\u0940 \u0939\u0948 \u0907\u0938\u0938\u0947 \u092a\u0939\u0932\u0947 \u0915\u093f \u0915\u094b\u0908 \u0914\u0930 \u092f\u0939 \u0938\u092e\u091d\u0947 \u0915\u093f \u091c\u093e\u0932 \u092a\u0939\u0932\u0947 \u0939\u0940 \u092c\u0928\u093e\u092f\u093e \u091c\u093e \u091a\u0941\u0915\u093e \u0939\u0948\u0964 \u0935\u0939 \u091c\u093e\u0928\u0924\u0940 \u0939\u0948 \u0915\u093f \u0909\u0938\u0915\u0940 \u0905\u0926\u093e\u0932\u0924 \u092e\u093e\u0930\u093f\u092f\u093e \u0915\u094b \u0915\u094d\u092f\u093e \u092a\u0947\u0936\u0915\u0936 \u0915\u0930 \u0938\u0915\u0924\u0940 \u0939\u0948\u0964 \u0935\u0939 \u092f\u0939 \u092d\u0940 \u091c\u093e\u0928\u0924\u0940 \u0939\u0948 \u0915\u093f \u0905\u0930\u0935\u0902\u0926 \u091c\u0948\u0938\u0947 \u092a\u0941\u0930\u0941\u0937 \u092a\u094d\u0930\u0938\u094d\u0924\u093e\u0935 \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u094d\u092f\u093e \u091b\u093f\u092a\u093e\u0928\u0947 \u0915\u0940 \u0915\u094b\u0936\u093f\u0936 \u0915\u0930\u0947\u0902\u0917\u0947\u0964",
          "\u0906\u091c\u093e\u0926 \u0915\u0947 \u092a\u0924\u093f \u0905\u0930\u0935\u0902\u0926, \u0932\u0947\u0915\u093f\u0928 \u0935\u092b\u093e\u0926\u093e\u0930\u0940 \u092e\u0947\u0902 \u0928\u0939\u0940\u0902, \u0928\u0947 \u0909\u0928 \u0915\u092e\u0930\u094b\u0902 \u0938\u0947 \u092c\u093f\u091c\u0932\u0940 \u0915\u0940 \u092e\u0936\u0940\u0928\u0930\u0940 \u0915\u093e \u0905\u0927\u094d\u092f\u092f\u0928 \u0915\u0930\u0928\u0947 \u092e\u0947\u0902 \u0935\u0930\u094d\u0937\u094b\u0902 \u092c\u093f\u0924\u093e\u090f \u0939\u0948\u0902 \u091c\u094b \u0915\u092d\u0940 \u0909\u0928\u0915\u0947 \u0928\u0939\u0940\u0902 \u0925\u0947\u0964 \u0935\u0939 \u0927\u0948\u0930\u094d\u092f\u0935\u093e\u0928, \u0915\u094d\u0930\u094b\u0927\u0940, \u0938\u0941\u0930\u0941\u091a\u093f\u092a\u0942\u0930\u094d\u0923 \u0914\u0930 \u0928\u093f\u0930\u094d\u0926\u092f\u0940 \u0939\u0948\u0964 \u0915\u0930\u094d\u091c, \u0915\u094d\u0932\u0930\u094d\u0915\u094b\u0902, \u0917\u0932\u093f\u092f\u093e\u0930\u094b\u0902 \u0914\u0930 \u0917\u0902\u0926\u0947 \u0915\u093e\u092e\u094b\u0902 \u0915\u0947 \u0905\u092a\u0928\u0947 \u0938\u0949\u092b\u094d\u091f \u2014 \u0939\u0948\u0902\u0921 \u0911\u092a\u0930\u0947\u091f\u0930 \u092c\u093e\u092c\u0915 \u0915\u0947 \u0938\u093e\u0925 \u2014 \u0935\u0939 \u092a\u094d\u0930\u0915\u094d\u0930\u093f\u092f\u093e \u0915\u094b \u090f\u0915 \u0939\u0925\u093f\u092f\u093e\u0930 \u092e\u0947\u0902 \u092c\u0926\u0932 \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u0909\u0928\u094d\u0939\u0947\u0902 \u0938\u0947\u0928\u093e\u0913\u0902 \u0915\u0940 \u0906\u0935\u0936\u094d\u092f\u0915\u0924\u093e \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0909\u0928\u0915\u0947 \u092a\u093e\u0938 \u0930\u0942\u091f\u093f\u0902\u0917 \u0938\u094d\u0932\u093f\u092a, \u0938\u0940\u0932 \u0930\u0942\u092e, \u0925\u0915\u0947 \u0939\u0941\u090f \u0917\u0935\u093e\u0939, \u092d\u0941\u0917\u0924\u093e\u0928 \u0915\u093f\u090f \u0917\u090f \u0927\u093e\u0935\u0915, \u091d\u0942\u0920\u0947 \u0906\u0930\u094b\u092a \u0939\u0948\u0902, \u0914\u0930 \u0928\u093e\u092e \u092c\u094b\u0932\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u092e\u093e\u0930\u0928\u0947 \u0915\u0947 \u0907\u091a\u094d\u091b\u0941\u0915 \u092a\u0941\u0930\u0941\u0937 \u0939\u0948\u0902\u0964",
          "\u0938\u0902\u0927\u093f \u0935\u093e\u0930\u094d\u0924\u093e \u0916\u0902\u0921\u094b\u0902 \u0915\u093e \u092f\u0941\u0926\u094d\u0927 \u092c\u0928 \u091c\u093e\u0924\u0940 \u0939\u0948\u0964",
          "\u092a\u0930\u094d\u092f\u0935\u0947\u0915\u094d\u0937\u0915 \u0905\u0927\u093f\u0915\u093e\u0930\u0964 \u0905\u0928\u0941\u0932\u0917\u094d\u0928\u0915 \u0917\u0941\u0902\u091c\u093e\u0907\u0936\u0964 \u0905\u0935\u0927\u093f\u0964 \u0909\u092a\u093e\u092f\u0964 \u092a\u094d\u0930\u092c\u0902\u0927\u0928 \u0939\u0938\u094d\u0924\u093e\u0902\u0924\u0930\u0923\u0964 \u0939\u0930 \u0935\u093e\u0915\u094d\u092f\u093e\u0902\u0936 \u0915\u093e \u090f\u0915 \u091b\u093f\u092a\u093e \u0939\u0941\u0906 \u0915\u093f\u0928\u093e\u0930\u093e \u0939\u094b\u0924\u093e \u0939\u0948\u0964 \u0939\u0930 \u0930\u093f\u092f\u093e\u092f\u0924 \u092d\u0935\u093f\u0937\u094d\u092f \u0915\u0940 \u0936\u094d\u0930\u0943\u0902\u0916\u0932\u093e \u092c\u0928 \u0938\u0915\u0924\u0940 \u0939\u0948\u0964 \u092e\u0947\u091c \u0915\u0947 \u092a\u093e\u0930, \u092e\u093e\u0908 \u0914\u0930 \u0905\u091c\u093c\u093e\u0926\u0947\u0939 \u0905\u0928\u093f\u091a\u094d\u091b\u0941\u0915 \u0938\u0939\u092f\u094b\u0917\u0940 \u092c\u0928 \u091c\u093e\u0924\u0947 \u0939\u0948\u0902, \u092b\u093f\u0930 \u0915\u0941\u091b \u0924\u0947\u091c \u0914\u0930 \u0905\u0927\u093f\u0915 \u092e\u0942\u0932\u094d\u092f\u0935\u093e\u0928: \u0926\u094b \u092e\u0939\u093f\u0932\u093e\u090f\u0902 \u091c\u094b \u0938\u092e\u091d\u0924\u0940 \u0939\u0948\u0902 \u0915\u093f \u0938\u0902\u092a\u094d\u0930\u092d\u0941\u0924\u093e \u0915\u094b \u090f\u0915 \u0938\u092e\u092f \u092e\u0947\u0902 \u090f\u0915 \u0909\u091a\u093f\u0924 \u0935\u093e\u0915\u094d\u092f \u0916\u094b \u0926\u093f\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948\u0964",
          "\u090f\u092e\u090f\u0906\u0908 \u0938\u092e\u091d\u094c\u0924\u093e \u091c\u0940\u0924\u0924\u093e \u0939\u0948 \u2014 \u0932\u0947\u0915\u093f\u0928 \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u091c\u0940\u0924\u0928\u093e \u0907\u0938\u0915\u093e \u0905\u0930\u094d\u0925 \u091c\u0940\u0924\u0928\u0947 \u091c\u0948\u0938\u093e \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
          "\u092e\u0947\u0939\u0930\u093e\u0915\u0928 \u091b\u094b\u0921\u093c\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947, \u0938\u0902\u0927\u093f \u0916\u0942\u0928 \u0916\u0940\u0902\u091a\u0924\u0940 \u0939\u0948\u0964 \u0927\u0941\u0906\u0902 \u090f\u0915 \u092a\u094d\u0930\u0938\u094d\u0925\u093e\u0928 \u092f\u093e\u0930\u094d\u0921 \u0915\u094b \u0924\u094b\u0921\u093c \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u0918\u094b\u0921\u093c\u0947 \u0918\u092c\u0930\u093e\u0924\u0947 \u0939\u0948\u0902\u0964 \u091a\u093e\u0902\u0926\u0940 \u0932\u0917\u093e\u0908 \u091c\u093e\u0924\u0940 \u0939\u0948\u0964 \u090f\u0915 \u091d\u0942\u0920\u093e \u0906\u0930\u094b\u092a \u0932\u0917\u093e\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u090f\u0915 \u0917\u0935\u093e\u0939 \u092c\u094b\u0932\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930\u0924\u093e \u0939\u0948 \u0914\u0930 \u090f\u0915 \u0924\u0940\u0930 \u0909\u0938\u0915\u0940 \u091b\u093e\u0924\u0940 \u0938\u0947 \u0935\u093e\u0915\u094d\u092f \u0915\u093e\u091f \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u0938\u092e\u091d\u094c\u0924\u093e \u0905\u092c \u0915\u093e\u092b\u0940 \u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u0939\u0948 \u0915\u093f \u092a\u0941\u0930\u0941\u0937 \u0907\u0938\u0915\u0947 \u091a\u093e\u0930\u094b\u0902 \u0913\u0930 \u092e\u093e\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0924\u0948\u092f\u093e\u0930 \u0939\u0948\u0902\u0964",
          "\u092e\u093e\u0908 \u0926\u093e\u0930\u093f\u092f\u0928 \u092b\u0902\u0921\u093f\u0902\u0917, \u0938\u0940\u092e\u093f\u0924 \u0936\u0930\u094d\u0924\u094b\u0902 \u0914\u0930 \u0916\u0942\u0928 \u0938\u0947 \u0932\u093f\u0916\u0947 \u0938\u092c\u0942\u0924\u094b\u0902 \u0915\u0947 \u0938\u093e\u0925 \u0915\u0948\u0936\u094b \u0932\u094c\u091f\u0924\u0940 \u0939\u0948\u0964 \u092b\u093f\u0930 \u092d\u0940 \u0915\u093e\u0907\u0924\u094b \u0938\u092c\u0938\u0947 \u0916\u0924\u0930\u0928\u093e\u0915 \u0924\u0930\u094d\u0915 \u0915\u0947 \u0938\u093e\u0925 \u0907\u0902\u0924\u091c\u093e\u0930 \u0915\u0930 \u0930\u0939\u0940 \u0939\u0948: \u0910\u0938\u093e \u0928\u0939\u0940\u0902 \u0939\u0948 \u0915\u093f \u0935\u0939 \u0935\u093f\u092b\u0932 \u0939\u094b \u0917\u0908, \u092c\u0932\u094d\u0915\u093f \u092f\u0939 \u0915\u093f \u0909\u0938\u0947 \u091c\u094b \u0932\u0921\u093c\u0928\u093e \u0925\u093e \u0935\u0939 \u0926\u0930\u093f\u092f\u093e \u0915\u0947 \u0907\u0930\u093e\u0926\u0947 \u0915\u094b \u0938\u093e\u092c\u093f\u0924 \u0915\u0930\u0924\u093e \u0939\u0948\u0964 \u0915\u093e\u0909\u0902\u0938\u093f\u0932 \u092e\u0947\u0902, \u092e\u093e\u0908 \u0915\u094b \u0928 \u0915\u0947\u0935\u0932 \u0905\u092a\u0928\u0947 \u0939\u0938\u094d\u0924\u093e\u0915\u094d\u0937\u0930 \u0915\u0940 \u0930\u0915\u094d\u0937\u093e \u0915\u0930\u0928\u0940 \u091a\u093e\u0939\u093f\u090f, \u092c\u0932\u094d\u0915\u093f \u092c\u0947\u0921\u093c\u0947 \u0915\u0940 \u092c\u0939\u093e\u0932\u0940 \u0915\u093e \u0928\u093f\u0930\u094d\u092e\u093e\u0923 \u0915\u0930\u0928\u0947 \u0935\u093e\u0932\u0947 \u0932\u094b\u0917\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0915\u094d\u092f\u093e \u092e\u0924\u0932\u092c \u0939\u094b\u0917\u093e\u0964",
          "\u0936\u093f\u092a\u092f\u093e\u0930\u094d\u0921 \u091a\u0932\u0924\u0947 \u0939\u0948\u0902\u0964 \u0932\u0915\u0921\u093c\u0940 \u0906 \u0930\u0939\u0940 \u0939\u0948\u0964 \u0915\u094d\u0930\u0947\u0921\u093f\u091f \u092a\u094d\u0930\u0935\u093e\u0939\u0964 \u0926\u0915\u094d\u0937\u093f\u0923\u0940 \u092b\u094d\u0930\u0947\u092e \u091c\u093e\u0917\u0924\u093e \u0939\u0948\u0964 \u092c\u0902\u0926\u0930\u0917\u093e\u0939 \u0915\u093e\u092e \u0915\u0947 \u0938\u093e\u0925 \u0926\u0941\u0903\u0916 \u0915\u093e \u091c\u0935\u093e\u092c \u0926\u0947\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930 \u0926\u0947\u0924\u093e \u0939\u0948\u0964",
          "\u0932\u0947\u0915\u093f\u0928 \u0905\u0930\u0935\u0902\u0926 \u0914\u0930 \u092c\u093e\u092c\u0915 \u0930\u0941\u0915\u0924\u0947 \u0928\u0939\u0940\u0902\u0964 \u0905\u0915\u0940\u0930\u093e \u0930\u0941\u0915\u0924\u0940 \u0928\u0939\u0940\u0902 \u0939\u0948. \u092f\u0941\u0926\u094d\u0927 \u0938\u0902\u0927\u093f \u0924\u093e\u0932\u093f\u0915\u093e \u0938\u0947 \u0915\u093e\u0930\u094d\u092f\u093e\u0928\u094d\u0935\u092f\u0928 \u092e\u0947\u0902 \u092c\u0926\u0932\u0924\u093e \u0939\u0948: \u0905\u0928\u093e\u091c \u0915\u0940 \u092a\u0941\u0937\u094d\u091f\u093f, \u0915\u0949\u0930\u094d\u0921\u0947\u091c \u092e\u0947\u0902 \u0926\u0947\u0930\u0940, \u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923 \u091f\u094d\u0930\u093f\u0917\u0930\u094d\u0938, \u0915\u094d\u0930\u0942 \u0930\u094b\u0938\u094d\u091f\u0930, \u092a\u094d\u0930\u092e\u093e\u0923\u0928 \u092c\u094b\u0930\u094d\u0921 \u0914\u0930 \u0938\u0902\u0915\u0940\u0930\u094d\u0923 \u0938\u092e\u092f \u091c\u093f\u0938\u0915\u0947 \u0926\u094d\u0935\u093e\u0930\u093e \u090f\u0915 \u092c\u0947\u0921\u093c\u093e \u090f\u0915 \u0935\u093e\u0926\u0947 \u0938\u0947 \u0905\u0927\u093f\u0915 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u0909\u0928\u0915\u093e \u0909\u0926\u094d\u0926\u0947\u0936\u094d\u092f \u0905\u092c \u0915\u0947\u0935\u0932 \u092c\u0939\u093e\u0932\u0940 \u0915\u094b \u0930\u094b\u0915\u0928\u093e \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u092f\u0939 \u0905\u0928\u0941\u0915\u094d\u0930\u092e \u0915\u094b \u0915\u092e\u091c\u094b\u0930 \u0915\u0930\u0928\u093e \u0939\u0948, \u0915\u092e\u093e\u0902\u0921 \u0930\u0940\u0922\u093c \u0915\u094b \u092a\u0924\u0932\u093e \u0915\u0930\u0928\u093e \u0939\u0948, \u0914\u0930 \u0939\u0930 \u0938\u092b\u0932\u0924\u093e \u0915\u094b \u0928\u0941\u0915\u0938\u093e\u0928 \u092a\u0939\u0941\u0902\u091a\u093e\u0928\u093e \u0939\u0948\u0964",
          "\u092e\u093e\u0908 \u0935\u0948\u0938\u0947 \u092d\u0940 \u092a\u094d\u0930\u0938\u094d\u0925\u093e\u0928 \u0915\u0947 \u0932\u093f\u090f \u092e\u091c\u092c\u0942\u0930 \u0915\u0930\u0924\u0940 \u0939\u0948\u0964",
          "\u0909\u0938\u0915\u093e \u0905\u092d\u093f\u092f\u093e\u0928 \u0932\u093e\u092a\u0930\u0935\u093e\u0939 \u0906\u0915\u094d\u0930\u092e\u0923 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u092f\u0939 \u0926\u092c\u093e\u0935 \u0939\u0948\u0964 \u0909\u0938\u0947 \u0915\u094d\u0930\u0949\u0938\u093f\u0902\u0917 \u0915\u0947 \u0938\u092e\u092f \u0915\u094b \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u093f\u0924 \u0915\u0930\u0928\u093e \u091a\u093e\u0939\u093f\u090f, \u092c\u0947\u0921\u093c\u0947 \u0915\u094b \u0924\u094b\u0921\u093c\u092b\u094b\u0921\u093c \u0938\u0947 \u092c\u091a\u093e\u0928\u093e \u091a\u093e\u0939\u093f\u090f, \u0914\u0930 \u0916\u0941\u0932\u0947 \u092f\u0941\u0926\u094d\u0927 \u0936\u0941\u0930\u0942 \u0939\u094b\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0926\u094d\u0935\u0940\u092a \u0915\u094b \u0926\u092e \u0918\u0941\u091f\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0924\u0948\u092f\u093e\u0930 \u0915\u0930\u0928\u093e \u091a\u093e\u0939\u093f\u090f\u0964 \u092f\u0926\u093f \u092e\u093e\u0930\u093f\u092f\u093e \u0905\u092d\u0940 \u0924\u0915 \u0939\u0921\u093c\u0924\u093e\u0932 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u0940 \u0939\u0948, \u0924\u094b \u092e\u093e\u0908 \u092a\u0939\u0932\u0947 \u0938\u0948\u0928\u093f\u0915 \u0915\u0947 \u0909\u0924\u0930\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0926\u094d\u0935\u0940\u092a \u0915\u094b \u0935\u093e\u092a\u0938\u0940 \u0915\u093e \u090f\u0939\u0938\u093e\u0938 \u0915\u0930\u093e\u090f\u0917\u0940\u0964",
          "\u091a\u093e\u0930 \u0936\u093e\u0939\u0940 \u0915\u092e\u093e\u0902\u0921 \u091c\u0939\u093e\u091c \u092e\u0930\u093f\u092f\u0928 \u092c\u0947\u0921\u093c\u0947 \u0915\u0947 \u092a\u0941\u0928\u0930\u094d\u0938\u094d\u0925\u093e\u092a\u093f\u0924 \u0936\u0930\u0940\u0930 \u0915\u0947 \u0938\u093e\u0925 \u091a\u0932\u0924\u0947 \u0939\u0948\u0902\u0964 \u091c\u093f\u092f\u093e\u0928, \u0924\u0940\u0938 \u0938\u093e\u0932 \u092a\u0939\u0932\u0947 \u0924\u092c\u093e\u0939\u0940 \u0938\u0947 \u092c\u091a\u0928\u0947 \u0935\u093e\u0932\u093e \u090f\u0915\u092e\u093e\u0924\u094d\u0930 \u0928\u093e\u0935\u093f\u0915, \u092a\u093e\u0928\u0940 \u092e\u0947\u0902 \u0932\u094c\u091f\u0924\u093e \u0939\u0948 \u091c\u093f\u0938\u0928\u0947 \u0909\u0938\u0947 \u0906\u0916\u093f\u0930\u0940 \u0917\u0935\u093e\u0939 \u092c\u0928\u093e \u0926\u093f\u092f\u093e\u0964 \u092e\u093e\u0908 \u0915\u094d\u0930\u0949\u0938\u093f\u0902\u0917 \u0915\u094b \u0906\u0917\u0947 \u0932\u0947 \u091c\u093e\u0924\u0940 \u0939\u0948, \u092f\u0939 \u091c\u093e\u0928\u0915\u0930 \u0915\u093f \u0909\u0938\u0915\u0947 \u092a\u0940\u091b\u0947 \u0915\u0940 \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u0905\u092d\u0940 \u092d\u0940 \u0909\u0928 \u0932\u094b\u0917\u094b\u0902 \u0926\u094d\u0935\u093e\u0930\u093e \u0932\u0921\u093c\u0940 \u091c\u093e \u0930\u0939\u0940 \u0939\u0948 \u091c\u094b \u0905\u0928\u0941\u092a\u0938\u094d\u0925\u093f\u0924\u093f \u0915\u094b \u0905\u0935\u0938\u0930 \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0938\u092e\u091d\u0924\u0947 \u0939\u0948\u0902\u0964",
          "\u0914\u0930 \u091c\u092c \u092c\u0947\u0921\u093c\u093e \u0938\u0902\u0926\u0947\u0936\u0935\u093e\u0939\u0915 \u0915\u0940 \u092a\u0939\u0941\u0902\u091a \u0938\u0947 \u092a\u0930\u0947 \u091c\u093e\u0924\u093e \u0939\u0948, \u0924\u094b \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u091d\u0941\u0915 \u091c\u093e\u0924\u0940 \u0939\u0948\u0964",
          "\u092e\u0947\u0939\u0930\u093e\u0915\u0928 \u092e\u0947\u0902, \u0905\u0930\u0935\u0902\u0926 \u090f\u0915 \u0910\u0938\u0947 \u0935\u094d\u092f\u0915\u094d\u0924\u093f \u0915\u0947 \u0936\u093e\u0902\u0924 \u0927\u0948\u0930\u094d\u092f \u0915\u0947 \u0938\u093e\u0925 \u090f\u0915 \u0906\u092a\u093e\u0924\u0915\u093e\u0932 \u0915\u093e \u0928\u093f\u0930\u094d\u092e\u093e\u0923 \u0915\u0930\u0924\u093e \u0939\u0948 \u091c\u094b \u0909\u0938 \u0915\u093e\u0928\u0942\u0928 \u0915\u094b \u091c\u093e\u0928\u0924\u093e \u0939\u0948, \u0905\u0917\u0930 \u0938\u0939\u0940 \u0924\u0930\u0940\u0915\u0947 \u0938\u0947 \u0938\u0902\u092d\u093e\u0932\u093e \u091c\u093e\u090f, \u0924\u094b \u092f\u0939 \u090f\u0915 \u0930\u093e\u091c\u094d\u092f \u0915\u0940 \u091c\u0917\u0939 \u0932\u0947\u0924\u0947 \u0939\u0941\u090f \u092d\u0940 \u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093e \u0915\u0940 \u0924\u0930\u0939 \u0932\u0917 \u0938\u0915\u0924\u093e \u0939\u0948\u0964 \u092c\u0939\u0930\u093e\u092e \u0935\u093f\u0935\u0936 \u0939\u0948\u0964 \u0906\u091c\u093c\u093e\u0926\u0947\u0939 \u0935\u093f\u0935\u0936 \u0939\u0948\u0964 \u0905\u0930\u0936 \u0915\u094b \u092b\u093c\u094d\u0930\u0947\u092e \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964 \u0926\u0940\u0935\u093e\u0930\u094b\u0902 \u0915\u0947 \u092e\u093e\u0927\u094d\u092f\u092e \u0938\u0947 \u0917\u093f\u0935 \u0938\u0941\u0928\u0924\u093e \u0939\u0948\u0964 \u092e\u0936\u0940\u0928\u0930\u0940 \u091c\u093e\u0930\u0940 \u0939\u0948 \u2014 \u0932\u0947\u0915\u093f\u0928 \u0926\u0942\u0938\u0930\u0947 \u0939\u093e\u0925 \u0915\u0947 \u0928\u0940\u091a\u0947\u0964",
          "\u0915\u0948\u0936\u094b \u092e\u0947\u0902, \u091c\u092c \u091c\u0939\u093e\u091c\u093c \u0938\u092e\u0941\u0926\u094d\u0930 \u092e\u0947\u0902 \u0939\u094b\u0924\u0947 \u0939\u0948\u0902, \u0924\u094b \u0915\u093e\u0907\u091f\u094b \u0905\u092a\u0928\u0940 \u092a\u0939\u0941\u0901\u091a \u092c\u0922\u093c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u092c\u0947\u0921\u093c\u0947 \u0928\u0947 \u0906\u0916\u093f\u0930\u0915\u093e\u0930 \u0909\u0938 \u0926\u0942\u0930\u0940 \u0915\u094b \u092a\u093e\u0930 \u0915\u0930 \u0932\u093f\u092f\u093e \u0939\u0948 \u091c\u094b \u0926\u0941: \u0916 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u093e \u0925\u093e\u0964",
          "\u091c\u094d\u0935\u093e\u0932\u093e\u092e\u0941\u0916\u0940\u092f \u0926\u094d\u0935\u0940\u092a \u0915\u094d\u0937\u093f\u0924\u093f\u091c \u092a\u0930 \u0926\u093f\u0916\u093e\u0908 \u0926\u0947\u0924\u093e \u0939\u0948: \u0905\u0902\u0927\u0947\u0930\u093e, \u0938\u0915\u094d\u0930\u093f\u092f, \u0909\u0926\u093e\u0938\u0940\u0928\u0964",
          "\u0932\u0948\u0902\u0921\u093f\u0902\u0917 \u0905\u092d\u0940 \u0924\u0915 \u0928\u0939\u0940\u0902 \u0939\u0941\u0908 \u0939\u0948\u0964",
          "\u0926\u094d\u0935\u0940\u092a \u0915\u094b \u0928\u0939\u0940\u0902 \u092a\u0924\u093e \u0915\u093f \u0935\u0947 \u0906 \u0930\u0939\u0947 \u0939\u0948\u0902\u0964"
        ],
        "wordCount": "\u0936\u092c\u094d\u0926 \u0938\u0902\u0916\u094d\u092f\u093e: \u0932\u0917\u092d\u0917 112,000 \u0936\u092c\u094d\u0926",
        "rights": "\u0905\u0927\u093f\u0915\u093e\u0930 \u0935 \u092a\u0942\u091b\u0924\u093e\u091b",
        "mapCaption": "\u0930\u0923\u0928\u0940\u0924\u093f\u0915 \u092f\u094b\u091c\u0928\u093e \u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930 \u2014 \u092a\u0941\u0938\u094d\u0924\u0915 II",
        "coverAlt": "\u0906\u0935\u0930\u0923: \u092c\u0939\u0940-\u0916\u093e\u0924\u094b\u0902 \u0915\u093e \u0938\u093e\u092e\u094d\u0930\u093e\u091c\u094d\u092f",
        "mapAlt": "\u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930: \u092c\u0939\u0940-\u0916\u093e\u0924\u094b\u0902 \u0915\u093e \u0938\u093e\u092e\u094d\u0930\u093e\u091c\u094d\u092f"
      },
      {
        "ordinal": "\u0915\u093e\u0932\u094d\u0921\u0947\u0930\u093e \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0915\u0940 \u0924\u0940\u0938\u0930\u0940 \u092a\u0941\u0938\u094d\u0924\u0915",
        "title": "\u092a\u0939\u093e\u0921\u093c \u0928\u0947 \u091c\u094b \u0938\u0902\u092d\u093e\u0932\u093e",
        "paragraphs": [
          "\u0938\u092e\u0941\u0926\u094d\u0930 \u0905\u092c \u0935\u093f\u0932\u0902\u092c\u093f\u0924 \u091a\u0940\u091c\u093c\u094b\u0902 \u0915\u094b \u0905\u0932\u0917 \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093e \u0939\u0948\u0964",
          "\u092e\u0930\u093f\u092f\u092e \u0915\u093e \u092c\u0947\u0921\u093c\u093e \u092d\u094b\u0930 \u092e\u0947\u0902 \u0906\u0924\u093e \u0939\u0948\u0964",
          "\u0924\u0940\u0938 \u0935\u0930\u094d\u0937\u094b\u0902 \u0924\u0915, \u091c\u094d\u0935\u093e\u0932\u093e\u092e\u0941\u0916\u0940\u092f \u0926\u094d\u0935\u0940\u092a \u0915\u093e \u092e\u093e\u0928\u0928\u093e \u0925\u093e \u0915\u093f \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u0938\u094d\u092e\u0943\u0924\u093f \u0925\u0940: \u0921\u0942\u092c\u0947 \u0939\u0941\u090f \u091c\u0939\u093e\u091c, \u092e\u0943\u0924 \u0938\u0948\u0928\u093f\u0915, \u0916\u094b\u090f \u0939\u0941\u090f \u0928\u093e\u092e, \u0914\u0930 \u092e\u0939\u0932 \u0915\u0940 \u092d\u093e\u0937\u093e \u0915\u0947 \u0928\u0940\u091a\u0947 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0930\u0942\u092a \u0938\u0947 \u0926\u092b\u0928\u093e\u092f\u093e \u0917\u092f\u093e \u0905\u0924\u0940\u0924\u0964 \u0905\u092c \u0926\u0915\u094d\u0937\u093f\u0923\u0940 \u0915\u094d\u0937\u093f\u0924\u093f\u091c \u092a\u093e\u0932 \u0938\u0947 \u092d\u0930\u093e \u0939\u0941\u0906 \u0939\u0948\u0964 \u092a\u0941\u0930\u093e\u0928\u0940 \u0926\u0942\u0930\u0940 \u0928\u093e\u0915\u093e\u092e \u0930\u0939\u0940 \u0939\u0948\u0964 \u092a\u093e\u0928\u0940 \u0938\u0947 \u092a\u0930\u0947 \u0915\u093e \u0918\u093e\u0935 \u092a\u0924\u0935\u093e\u0930\u094b\u0902, \u0938\u0947\u0928\u093e\u092a\u0924\u093f\u092f\u094b\u0902, \u0917\u0935\u093e\u0939\u094b\u0902, \u0914\u0930 \u090f\u0915 \u0930\u093e\u091c\u094d\u092f \u0915\u0947 \u0935\u091c\u0928 \u0915\u0947 \u0938\u093e\u0925 \u0935\u093e\u092a\u0938 \u0906 \u0917\u092f\u093e \u0939\u0948 \u091c\u093f\u0938\u0928\u0947 \u090f\u0915 \u092a\u0940\u0922\u093c\u0940 \u0915\u094b \u0935\u093e\u092a\u0938 \u092a\u093e\u0930 \u0915\u0930\u0928\u0947 \u0915\u0940 \u0924\u0948\u092f\u093e\u0930\u0940 \u092e\u0947\u0902 \u092c\u093f\u0924\u093e\u092f\u093e \u0939\u0948\u0964",
          "\u092e\u093e\u0930\u093f\u092f\u093e \u0935\u093e\u092a\u0938 \u0906 \u0917\u0908 \u0939\u0948\u0964",
          "\u0932\u0947\u0915\u093f\u0928 \u092e\u093e\u0908 \u0928\u0939\u0940\u0902 \u0909\u0924\u0930\u0947\u0917\u0940\u0964",
          "\u092f\u0939 \u092a\u0939\u0932\u093e \u091d\u091f\u0915\u093e \u0939\u0948\u0964 \u092c\u0947\u0921\u093c\u093e \u0905\u092a\u0924\u091f\u0940\u092f, \u0926\u0943\u0936\u094d\u092f\u092e\u093e\u0928 \u0914\u0930 \u0930\u094b\u0915\u0915\u0930 \u0930\u0916\u0924\u093e \u0939\u0948, \u091c\u093f\u0938\u0938\u0947 \u0909\u0938\u0915\u0940 \u091a\u0941\u092a\u094d\u092a\u0940 \u0926\u092c\u093e\u0935 \u092e\u0947\u0902 \u092c\u0926\u0932 \u091c\u093e\u0924\u0940 \u0939\u0948\u0964 \u0939\u0930 \u092a\u094d\u0930\u0939\u0930\u0940\u0926\u0941\u0930\u094d\u0917 \u0907\u0938\u0947 \u0926\u0947\u0916\u0924\u093e \u0939\u0948\u0964 \u0939\u0930 \u0917\u0948\u0930\u0940\u0938\u0928 \u0915\u092e\u093e\u0902\u0921\u0930 \u0907\u0938\u0947 \u0917\u093f\u0928\u0924\u093e \u0939\u0948\u0964 \u092a\u0939\u0932\u0947 \u092e\u0930\u094d\u092f\u0928 \u0938\u0948\u0928\u093f\u0915 \u0915\u0947 \u0915\u093f\u0928\u093e\u0930\u0947 \u091b\u0942\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0926\u094d\u0935\u0940\u092a \u092a\u0930 \u0939\u0930 \u0917\u0941\u091f \u0906\u0917\u0947 \u092c\u0922\u093c\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930 \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u093e \u0936\u093e\u0938\u0928 \u0909\u0938 \u091a\u0940\u091c \u0938\u0947 \u0928\u0939\u0940\u0902 \u0932\u0921\u093c \u0938\u0915\u0924\u093e \u0939\u0948 \u091c\u094b \u0905\u092d\u0940 \u0924\u0915 \u0928\u0939\u0940\u0902 \u0909\u0924\u0930\u093e \u0939\u0948, \u0907\u0938\u0932\u093f\u090f \u092f\u0939 \u0909\u0938 \u091a\u0940\u091c \u0915\u0947 \u0906\u0938\u092a\u093e\u0938 \u0915\u0938 \u091c\u093e\u0924\u093e \u0939\u0948 \u091c\u094b \u0905\u092d\u0940 \u092d\u0940 \u092a\u0939\u0941\u0902\u091a \u0938\u0915\u0924\u0940 \u0939\u0948: \u0938\u0921\u093c\u0915\u0947\u0902, \u092d\u094b\u091c\u0928, \u091a\u094c\u0915\u093f\u092f\u093e\u0902, \u0930\u093f\u0915\u0949\u0930\u094d\u0921, \u0915\u0948\u0926\u0940, \u0905\u092b\u0935\u093e\u0939\u0947\u0902 \u0914\u0930 \u0921\u0930\u0964",
          "\u092b\u093c\u094d\u0932\u0940\u091f \u0915\u0947 \u0906\u0928\u0947 \u0938\u0947 \u0926\u094d\u0935\u0940\u092a \u0915\u093e \u0938\u0902\u0915\u091f \u0916\u0924\u094d\u092e \u0928\u0939\u0940\u0902 \u0939\u094b\u0924\u093e\u0964",
          "\u092f\u0939 \u0907\u0938\u0947 \u0909\u091c\u093e\u0917\u0930 \u0915\u0930\u0924\u093e \u0939\u0948\u0964",
          "\u0917\u094d\u0930\u0947\u0939\u0941\u0915 \u092e\u0947\u0902, \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0915\u0947 \u092a\u093e\u0938 \u090f\u0915 \u0915\u093f\u0932\u093e \u0939\u0948 \u091c\u094b \u0936\u0930\u0923 \u0938\u0947 \u0905\u0927\u093f\u0915 \u0939\u094b \u0917\u092f\u093e \u0939\u0948\u0964 \u090f\u0915 \u092c\u093e\u0930 \u090f\u0915 \u0936\u093e\u0939\u0940 \u0916\u0942\u0928 \u0938\u0947 \u0932\u0925\u092a\u0925 \u0932\u094b\u0939\u093e\u0930 \u091c\u094b \u0938\u0924\u094d\u0924\u093e \u0938\u0947 \u0915\u0947\u0935\u0932 \u0926\u0942\u0930\u0940 \u091a\u093e\u0939\u0924\u093e \u0925\u093e, \u0905\u092c \u0935\u0939 \u092e\u094b\u0930 \u0935\u0932\u094d\u0932\u093e\u0938 \u0915\u0947 \u092c\u093e\u0939\u0930 \u0905\u092d\u093f\u0928\u092f \u0915\u0930\u0928\u0947 \u092e\u0947\u0902 \u0938\u0915\u094d\u0937\u092e \u0926\u094d\u0935\u0940\u092a \u0915\u0940 \u092a\u0939\u0932\u0940 \u0928\u093e\u091c\u0941\u0915 \u0938\u0902\u0930\u091a\u0928\u093e \u0915\u094b \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u093f\u0924 \u0915\u0930\u0924\u093e \u0939\u0948\u0964 Rhia, Livia, Rorik \u0914\u0930 \u0909\u0928\u0915\u0947 \u0906\u0938 - \u092a\u093e\u0938 \u0915\u0947 \u0924\u091f\u0940\u092f \u0938\u0902\u092a\u0930\u094d\u0915\u094b\u0902 \u0915\u0947 \u0938\u093e\u0925, Greyhook \u090f\u0915 \u0936\u094d\u0930\u0935\u0923 \u0938\u094d\u0925\u093e\u0928, \u090f\u0915 \u092a\u094d\u0930\u0924\u093f\u0930\u094b\u0927 \u0915\u0915\u094d\u0937 \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948, \u0914\u0930 \u090f\u0915 \u0906\u0926\u0947\u0936 \u0915\u0940 \u0936\u0941\u0930\u0941\u0906\u0924 \u092e\u093e\u0930\u094d\u0915\u0938 \u0935\u0930\u094d\u0917\u0940\u0915\u0943\u0924 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0948\u0964 \u0935\u0939\u093e\u0902 \u0938\u0947, \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0926\u094d\u0935\u0940\u092a \u0915\u094b \u092a\u0922\u093c\u0924\u093e \u0939\u0948 \u0915\u094d\u092f\u094b\u0902\u0915\u093f \u0935\u0939 \u090f\u0915 \u092c\u093e\u0930 \u0932\u094b\u0939\u093e \u092a\u0922\u093c\u0924\u093e \u0939\u0948: \u0926\u092c\u093e\u0935, \u092b\u094d\u0930\u0948\u0915\u094d\u091a\u0930, \u0932\u094b\u0921, \u0935\u093f\u092b\u0932\u0924\u093e, \u0914\u0930 \u0938\u091f\u0940\u0915 \u092c\u093f\u0902\u0926\u0941 \u091c\u0939\u093e\u0902 \u092a\u0924\u0928 \u0915\u094b \u0909\u0924\u094d\u0924\u094b\u0932\u0928 \u092e\u0947\u0902 \u092c\u0926\u0932 \u0926\u093f\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948\u0964",
          "\u0935\u0939 \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u092a\u0930 \u0928\u0939\u0940\u0902 \u092c\u0948\u0920\u0924\u093e \u0939\u0948\u0964",
          "\u092f\u0939\u0940 \u0915\u093e\u0930\u0923 \u0939\u0948 \u0915\u093f \u0932\u094b\u0917 \u0909\u0938 \u092a\u0930 \u092d\u0930\u094b\u0938\u093e \u0915\u0930\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930 \u0926\u0947\u0924\u0947 \u0939\u0948\u0902\u0964",
          "\u0909\u0938\u0915\u0947 \u092a\u093e\u0938 \u0936\u0940\u0924\u0915\u093e\u0932\u0940\u0928 \u0915\u094b\u0936\u093f\u0915\u093e\u0913\u0902 \u0938\u0947 \u092c\u0930\u093e\u092e\u0926 \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c \u0939\u0948\u0902 \u2014 \u0938\u092c\u0942\u0924 \u0939\u0948 \u0915\u093f \u092e\u093e\u0930\u094d\u0915\u0938 \u0928\u0947 \u0930\u093e\u091c\u093e \u0911\u0930\u0947\u0932\u093f\u092f\u0938 \u0915\u0940 \u092e\u0943\u0924\u094d\u092f\u0941 \u0915\u093e \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0935\u093f\u0935\u0930\u0923 \u0917\u0922\u093c\u093e \u0925\u093e\u0964 \u0938\u092c\u0942\u0924 \u092e\u094c\u091c\u0942\u0926 \u0939\u0948\u0902\u0964 \u0932\u0947\u0915\u093f\u0928 \u0905\u0915\u0947\u0932\u0947 \u0938\u092c\u0942\u0924 \u0936\u093e\u0938\u0928 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u0947\u0964 \u0907\u0938\u0947 \u0917\u0935\u093e\u0939\u094b\u0902 \u0915\u0940 \u091c\u0930\u0942\u0930\u0924 \u0939\u0948\u0964 \u0907\u0938\u0947 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0915\u0940 \u091c\u0930\u0942\u0930\u0924 \u0939\u0948\u0964 \u0907\u0938\u0947 \u0909\u0938 \u0938\u091a\u094d\u091a\u093e\u0908 \u0938\u0947 \u092c\u091a\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u090f\u0915 \u092e\u091c\u092c\u0942\u0924 \u0930\u093e\u091c\u0928\u0940\u0924\u093f\u0915 \u0922\u093e\u0902\u091a\u0947 \u0915\u0940 \u0906\u0935\u0936\u094d\u092f\u0915\u0924\u093e \u0939\u0948 \u091c\u094b \u092f\u0939 \u092a\u094d\u0930\u0915\u091f \u0915\u0930\u0924\u093e \u0939\u0948\u0964",
          "\u092e\u094b\u0930 \u0935\u0932\u094d\u0932\u093e\u0938 \u0915\u0947 \u0905\u0902\u0926\u0930, \u0939\u0947\u0932\u0947\u0928\u093e \u0905\u092a\u0928\u0947 \u091b\u093f\u092a\u0947 \u0939\u0941\u090f \u0938\u0902\u0917\u094d\u0930\u0939 \u0915\u094b \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0930\u0916\u0924\u0940 \u0939\u0948: \u092a\u0930\u093f\u0935\u0930\u094d\u0924\u093f\u0924 \u0930\u093f\u0915\u0949\u0930\u094d\u0921, \u091d\u0942\u0920\u0940 \u092e\u0941\u0939\u0930\u0947\u0902, \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u093f\u0924 \u0909\u0924\u094d\u0924\u0930\u093e\u0927\u093f\u0915\u093e\u0930, \u0914\u0930 \u0928\u093f\u0930\u094d\u092e\u093f\u0924 \u0935\u0948\u0927\u0924\u093e \u091c\u093f\u0938 \u092a\u0930 \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u093e \u0936\u093e\u0938\u0928 \u0928\u093f\u0930\u094d\u092d\u0930 \u0915\u0930\u0924\u093e \u0939\u0948\u0964 \u0935\u0939 \u0938\u092e\u091d\u0924\u0940 \u0939\u0948 \u0915\u093f \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u094d\u092f\u093e \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093e \u0939\u0948: \u0938\u0902\u092a\u093e\u0926\u093f\u0924 \u0938\u0924\u094d\u092f \u092a\u0930 \u0928\u093f\u0930\u094d\u092e\u093f\u0924 \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0915\u0947\u0935\u0932 \u0924\u092d\u0940 \u0917\u093f\u0930\u0924\u093e \u0939\u0948 \u091c\u092c \u0926\u0941\u0936\u094d\u092e\u0928 \u0909\u0938 \u092a\u0930 \u0939\u092e\u0932\u093e \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u092f\u0939 \u0924\u092c \u0922\u0939 \u091c\u093e\u0924\u093e \u0939\u0948 \u091c\u092c \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u091d\u0942\u0920 \u0915\u094b \u0906\u0917\u0947 \u0928\u0939\u0940\u0902 \u0932\u0947 \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948\u0964",
          "\u092e\u093e\u0930\u094d\u0915\u0938 \u0939\u0930 \u0916\u0924\u0930\u0947 \u0915\u093e \u091c\u0935\u093e\u092c \u0905\u0927\u093f\u0915 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923 \u0915\u0947 \u0938\u093e\u0925 \u0926\u0947\u0924\u093e \u0939\u0948\u0964",
          "\u091a\u0947\u0915\u092a\u0949\u0907\u0902\u091f \u0915\u0908 \u0917\u0941\u0928\u093e \u092c\u0922\u093c \u091c\u093e\u0924\u0947 \u0939\u0948\u0902\u0964 \u092d\u094b\u091c\u0928 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u092c\u0928 \u091c\u093e\u0924\u0940 \u0939\u0948\u0964 \u0906\u0902\u0926\u094b\u0932\u0928 \u0938\u0902\u0926\u0947\u0939 \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u0939\u093f\u0930\u093e\u0938\u0924 \u0915\u0940 \u091c\u0902\u091c\u0940\u0930\u0947\u0902 \u0917\u0932\u0924 \u0938\u092e\u092f \u092a\u0930 \u0917\u0932\u0924 \u0930\u093e\u0938\u094d\u0924\u0947 \u0938\u0947 \u0917\u0941\u091c\u0930\u0928\u0947 \u0935\u093e\u0932\u0947 \u0915\u093f\u0938\u0940 \u092d\u0940 \u0935\u094d\u092f\u0915\u094d\u0924\u093f \u0915\u094b \u0928\u093f\u0917\u0932 \u0932\u0947\u0924\u0940 \u0939\u0948\u0902\u0964 \u092e\u0939\u0932 \u092d\u092f, \u092a\u094d\u0930\u0924\u093f\u0926\u094d\u0935\u0902\u0926\u094d\u0935\u093f\u0924\u093e \u0914\u0930 \u0906\u0924\u094d\u092e - \u0938\u0902\u0930\u0915\u094d\u0937\u0923 \u0915\u093e \u090f\u0915 \u0915\u0915\u094d\u0937 \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948, \u091c\u0939\u093e\u0902 \u0939\u0930 \u0917\u0941\u091f \u0917\u0923\u0928\u093e \u0915\u0930\u0924\u093e \u0939\u0948 \u0915\u093f \u0917\u093f\u0930\u093e\u0935\u091f \u0938\u0947 \u0915\u094c\u0928 \u092c\u091a\u0947\u0917\u093e \u0914\u0930 \u0907\u0938\u0938\u0947 \u092a\u0939\u0932\u0947 \u0915\u093f \u092f\u0939 \u0906\u090f, \u0915\u094c\u0928 \u0907\u0938\u0938\u0947 \u0932\u093e\u092d \u0909\u0920\u093e \u0938\u0915\u0924\u093e \u0939\u0948\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u093e \u092e\u093e\u0928\u0928\u093e \u0939\u0948 \u0915\u093f \u0935\u0939 \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0915\u093e \u092c\u091a\u093e\u0935 \u0915\u0930 \u0930\u0939\u093e \u0939\u0948\u0964 \u0938\u091a \u092e\u0947\u0902, \u0935\u0939 \u0938\u093e\u092c\u093f\u0924 \u0915\u0930 \u0930\u0939\u093e \u0939\u0948 \u0915\u093f \u0930\u093e\u091c\u094d\u092f \u0915\u093e \u0926\u093e\u0935\u093e \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u092c\u0939\u0941\u0924 \u0915\u092e\u091c\u094b\u0930 \u0939\u094b \u0917\u092f\u093e \u0939\u0948\u0964",
          "\u092b\u093f\u0930 \u090f\u0932\u093f\u092f\u093e\u0928\u093e \u0915\u094b \u0932\u0947 \u091c\u093e\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948.",
          "\u0924\u0940\u0938 \u0935\u0930\u094d\u0937\u094b\u0902 \u0938\u0947, \u0935\u0939 \u0926\u094d\u0935\u0940\u092a \u092a\u0930 \u090f\u0915 \u092e\u0930\u093f\u092f\u092e \u0915\u0947 \u091c\u0940\u0935\u0928 \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0930\u0939 \u0930\u0939\u0940 \u0939\u0948, \u092a\u0941\u0930\u093e\u0928\u0940 \u0906\u092a\u0926\u093e \u0935\u093e\u092a\u0938 \u0928\u0939\u0940\u0902 \u0906\u0908\u0964 \u0936\u0947\u0928 \u0915\u0940 \u0916\u094b\u0908 \u0939\u0941\u0908 \u092c\u0939\u0928. \u092e\u093e\u0908 \u0915\u0940 \u091a\u093e\u091a\u0940. \u090f\u0915 \u092e\u0939\u093f\u0932\u093e \u091c\u094b \u0915\u0948\u0926, \u091a\u0941\u092a\u094d\u092a\u0940, \u092e\u0939\u0932 \u0915\u0947 \u0916\u0924\u0930\u0947, \u0914\u0930 \u090f\u0915 \u0907\u0924\u093f\u0939\u093e\u0938 \u0915\u0947 \u0905\u0902\u0926\u0930 \u091c\u0940\u0935\u093f\u0924 \u0930\u0939\u0928\u0947 \u0915\u0947 \u0932\u0902\u092c\u0947 \u0928\u093f\u0930\u094d\u0935\u093e\u0938\u0928 \u0938\u0947 \u092c\u091a \u0917\u0908 \u0939\u0948 \u091c\u093f\u0938\u0928\u0947 \u0909\u0938\u0947 \u091a\u0932\u093e \u0917\u092f\u093e \u0932\u093f\u0916\u093e \u0925\u093e\u0964 \u091c\u092c \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u0940 \u092e\u0936\u0940\u0928\u0930\u0940 \u0909\u0938\u0947 \u0905\u092a\u0928\u0940 \u0939\u093f\u0930\u093e\u0938\u0924 \u0936\u094d\u0930\u0943\u0902\u0916\u0932\u093e \u092e\u0947\u0902 \u0916\u0940\u0902\u091a\u0924\u0940 \u0939\u0948, \u0924\u094b \u0926\u094d\u0935\u0940\u092a \u0905\u092d\u0940 \u0924\u0915 \u0938\u092e\u091d \u0928\u0939\u0940\u0902 \u092a\u093e\u0924\u093e \u0939\u0948 \u0915\u093f \u0909\u0938\u0928\u0947 \u0915\u094d\u092f\u093e \u0932\u093f\u092f\u093e \u0939\u0948\u0964 \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0915\u0930\u0924\u093e \u0939\u0948. \u0924\u094b \u090f\u0936\u092c\u094b\u0930\u094d\u0928 \u092d\u0940 \u0915\u0930\u0924\u093e \u0939\u0948. \u0914\u0930 \u090f\u0915 \u092c\u093e\u0930 \u091c\u092c \u090f\u0915 \u092a\u094d\u0930\u0923\u093e\u0932\u0940 \u0915\u094b \u0909\u0938 \u0935\u094d\u092f\u0915\u094d\u0924\u093f \u0915\u0947 \u092e\u0942\u0932\u094d\u092f \u0915\u093e \u090f\u0939\u0938\u093e\u0938 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948 \u091c\u093f\u0938\u0947 \u0909\u0938\u0928\u0947 \u0928\u093f\u0917\u0932 \u0932\u093f\u092f\u093e \u0939\u0948, \u0924\u094b \u092c\u091a\u093e\u0935 \u0935\u094d\u092f\u0915\u094d\u0924\u093f\u0917\u0924 \u0938\u0947 \u0905\u0927\u093f\u0915 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u092f\u0939 \u0930\u093e\u091c\u0928\u0940\u0924\u093f\u0915 \u092f\u0941\u0926\u094d\u0927 \u092c\u0928 \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u092f\u0941\u0926\u094d\u0927 \u092a\u0930\u0924\u094b\u0902 \u092e\u0947\u0902 \u092b\u0948\u0932\u0924\u093e \u0939\u0948\u0964",
          "\u092e\u0939\u0932 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u0915\u093f\u0932\u093e\u0964 \u091a\u0941\u092a\u094d\u092a\u0940 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092c\u0947\u0921\u093c\u093e\u0964 \u0906\u091c\u094d\u091e\u093e\u0915\u093e\u0930\u093f\u0924\u093e \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092d\u0942\u0916\u0964 \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0907\u0924\u093f\u0939\u093e\u0938 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u0938\u092c\u0942\u0924\u0964 \u0926\u094d\u0935\u0940\u092a \u0905\u0932\u0917\u093e\u0935 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u0915\u093e \u0926\u093e\u0935\u093e\u0964 \u0909\u0928 \u0932\u094b\u0917\u094b\u0902 \u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940 \u091c\u093f\u0928\u094d\u0939\u094b\u0902\u0928\u0947 \u0907\u0938\u0915\u093e \u0938\u094d\u0935\u093e\u092e\u093f\u0924\u094d\u0935 \u0915\u0930\u0928\u0947 \u0915\u0940 \u0915\u094b\u0936\u093f\u0936 \u0915\u0940\u0964",
          "\u0915\u0941\u091b \u0932\u094b\u0917\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f, \u092e\u0930\u093f\u092f\u0928 \u092c\u0947\u0921\u093c\u093e \u092c\u091a\u093e\u0935 \u0932\u093e\u0924\u093e \u0939\u0948\u0964 \u0926\u0942\u0938\u0930\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f, \u0906\u0915\u094d\u0930\u092e\u0923\u0964 \u0926\u0942\u0938\u0930\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0905\u092d\u0940 \u092d\u0940, \u0938\u092c\u0942\u0924 \u0939\u0948 \u0915\u093f \u092a\u0941\u0930\u093e\u0928\u0940 \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940 \u092e\u093e\u0928\u0935 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923 \u0938\u0947 \u092a\u0930\u0947 \u091c\u093e\u0928\u0947 \u0932\u0917\u0940 \u0939\u0948\u0964 \u092e\u093e\u0908 \u091c\u0939\u093e\u091c\u094b\u0902 \u0915\u094b \u0932\u093e\u0924\u093e \u0939\u0948, \u0932\u0947\u0915\u093f\u0928 \u0905\u0915\u0947\u0932\u0947 \u091c\u0939\u093e\u091c\u094b\u0902 \u0915\u094b \u0928\u0939\u0940\u0902\u0964 \u0935\u0939 \u092e\u093e\u0930\u093f\u092f\u093e \u0915\u0947 \u0926\u093e\u0935\u0947, \u0921\u0942\u092c\u0947 \u0939\u0941\u090f \u092c\u0947\u0921\u093c\u0947 \u0915\u0940 \u091c\u093f\u092f\u093e\u0928 \u0915\u0940 \u092f\u093e\u0926, \u090f\u0932\u093f\u092f\u093e\u0928\u093e \u0915\u0947 \u0905\u0928\u0938\u0941\u0932\u091d\u0947 \u0907\u0924\u093f\u0939\u093e\u0938, \u0914\u0930 \u090f\u0915 \u0915\u092e\u093e\u0902\u0921\u0930 \u0915\u0947 \u0915\u0920\u094b\u0930 \u0905\u0928\u0941\u0936\u093e\u0938\u0928 \u0915\u094b \u0932\u093e\u0924\u0940 \u0939\u0948 \u091c\u094b \u091c\u093e\u0928\u0924\u093e \u0939\u0948 \u0915\u093f \u0932\u0948\u0902\u0921\u093f\u0902\u0917 \u092c\u0939\u0941\u0924 \u091c\u0932\u094d\u0926 \u0909\u0938\u0915\u0947 \u0916\u093f\u0932\u093e\u092b \u0926\u094d\u0935\u0940\u092a \u0915\u094b \u090f\u0915\u091c\u0941\u091f \u0915\u0930 \u0938\u0915\u0924\u0940 \u0939\u0948\u0964 \u0909\u0938\u0915\u093e \u092a\u0939\u0932\u093e \u0905\u092d\u093f\u092f\u093e\u0928 \u0938\u0902\u092f\u092e \u0939\u0948\u0964 \u0909\u0938\u0915\u093e \u0939\u0925\u093f\u092f\u093e\u0930 \u0926\u092c\u093e\u0935 \u0939\u0948\u0964 \u0909\u0938\u0915\u093e \u092f\u0941\u0926\u094d\u0927 \u0915\u093e \u092e\u0948\u0926\u093e\u0928 \u0926\u094d\u0935\u0940\u092a \u0915\u093e \u0905\u092a\u0928\u093e \u0921\u0930 \u0939\u0948\u0964",
          "\u091c\u092c \u092b\u093c\u094d\u0932\u0940\u091f \u0907\u0902\u0924\u091c\u093c\u093e\u0930 \u0915\u0930 \u0930\u0939\u093e \u0939\u094b\u0924\u093e \u0939\u0948, \u0924\u092c \u0926\u094d\u0935\u0940\u092a \u0905\u092a\u0928\u0947 \u0906\u092a \u091a\u093e\u0932\u0942 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u0935\u0948\u0930\u093f\u0915 \u092a\u0939\u093e\u0921\u093c \u0915\u0947 \u0905\u0902\u0926\u0930 \u0938\u0940\u0932\u092c\u0902\u0926 \u0915\u0915\u094d\u0937 \u0915\u0940 \u0913\u0930 \u092c\u0922\u093c\u0924\u093e \u0939\u0948 \u2014 \u0935\u0939 \u0938\u094d\u0925\u093e\u0928 \u091c\u094b \u0938\u093e\u0930\u094d\u0935\u091c\u0928\u093f\u0915 \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940 \u0938\u0947 \u0939\u091f\u093e\u090f \u0917\u090f \u0932\u093e\u0917\u0924 - \u0916\u0902\u0921 \u0938\u0947 \u091c\u0941\u0921\u093c\u093e \u0939\u0941\u0906 \u0939\u0948\u0964 \u092a\u0941\u0930\u093e\u0928\u0940 \u0906\u092f\u0924 \u0915\u092d\u0940 \u092d\u0940 \u0915\u0947\u0935\u0932 \u090f\u0915 \u092a\u094d\u0930\u0924\u093f\u091c\u094d\u091e\u093e \u0928\u0939\u0940\u0902 \u0925\u0940\u0964 \u092f\u0939 \u090f\u0915 \u0932\u0947\u0916\u093e\u0902\u0915\u0928 \u0925\u093e\u0964 \u092a\u0939\u093e\u0921\u093c \u0928\u0947 \u091c\u094b \u0930\u0916\u093e \u0925\u093e \u0909\u0938\u0947 \u092d\u0941\u0932\u093e\u092f\u093e \u0928\u0939\u0940\u0902 \u0917\u092f\u093e \u0925\u093e\u0964 \u092f\u0939 \u0906\u092f\u094b\u091c\u093f\u0924 \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0925\u093e\u0964 \u0914\u0930 \u0905\u092c \u0907\u0938\u0947 \u0926\u092b\u0928\u093e\u0928\u0947 \u0935\u093e\u0932\u0940 \u0938\u094d\u0925\u093f\u0924\u093f\u092f\u093e\u0902 \u0935\u093f\u092b\u0932 \u0939\u094b\u0928\u0947 \u0932\u0917\u0940 \u0939\u0948\u0902\u0964",
          "\u0938\u092e\u0941\u0926\u094d\u0930 \u0938\u094d\u0925\u093f\u0930 \u0939\u0948\u0964",
          "\u091a\u093e\u0901\u0926 \u0938\u0947 \u091a\u093e\u0902\u0926\u0940 \u092c\u0939\u0924\u0940 \u0939\u0948\u0964",
          "\u092a\u0939\u093e\u0921\u093c \u0932\u093e\u0932 \u0930\u0902\u0917 \u092a\u0940\u0924\u093e \u0939\u0948\u0964",
          "\u0926\u093f\u0932 \u0909\u0920\u0928\u093e \u0936\u0941\u0930\u0942 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0905\u0927\u093f\u0915 \u0916\u0924\u0930\u0928\u093e\u0915 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948 \u0915\u094d\u092f\u094b\u0902\u0915\u093f \u0935\u0939 \u0905\u0927\u093f\u0915 \u0906\u0935\u0936\u094d\u092f\u0915 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u0935\u0939 \u0928\u093f\u092f\u092e \u0915\u093e \u0926\u093e\u0935\u093e \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093e \u0939\u0948, \u0932\u0947\u0915\u093f\u0928 \u0939\u0930 \u0938\u0902\u0915\u091f \u0909\u0938\u0915\u0940 \u0913\u0930 \u091d\u0941\u0915\u0924\u093e \u0939\u0948: \u0906\u092a\u0942\u0930\u094d\u0924\u093f, \u092e\u0928\u094b\u092c\u0932, \u092d\u0942\u0917\u094b\u0932, \u0938\u092c\u0942\u0924, \u0935\u092b\u093e\u0926\u093e\u0930\u0940, \u0938\u092e\u092f \u0914\u0930 \u092a\u0930\u093f\u0923\u093e\u092e\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u0947 \u092a\u093e\u0938 \u0915\u092e\u093e\u0902\u0921 \u0939\u0948, \u0932\u0947\u0915\u093f\u0928 \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0915\u0947 \u092a\u093e\u0938 \u0938\u094d\u091f\u094d\u0930\u0915\u094d\u091a\u0930 \u0939\u0948\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u094b \u0921\u0930 \u0932\u0917\u0924\u093e \u0939\u0948, \u0932\u0947\u0915\u093f\u0928 \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0915\u0947 \u092a\u093e\u0938 \u0910\u0938\u0947 \u0932\u094b\u0917 \u0939\u0948\u0902 \u091c\u094b \u0905\u092d\u0940 \u092d\u0940 \u091a\u0941\u0928\u0924\u0947 \u0939\u0948\u0902\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u0947 \u092a\u093e\u0938 \u0936\u0939\u0930 \u0939\u0948, \u0932\u0947\u0915\u093f\u0928 \u0926\u094d\u0935\u0940\u092a \u0915\u093e \u092d\u0930\u094b\u0938\u093e \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
          "\u091c\u092c \u092c\u0947\u0921\u093c\u093e \u0905\u0902\u0924\u0924\u0903 \u0909\u0924\u0930\u0924\u093e \u0939\u0948, \u0924\u094b \u0939\u0930 \u0917\u0920\u092c\u0902\u0927\u0928 \u0905\u0938\u094d\u0925\u093e\u092f\u0940 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964",
          "\u0905\u0927\u093f\u0915\u093e\u0930 \u0905\u092c \u0936\u0941\u0926\u094d\u0927 \u0930\u0942\u092a \u0938\u0947 \u0935\u093f\u0930\u093e\u0938\u0924 \u092e\u0947\u0902 \u0928\u0939\u0940\u0902 \u092e\u093f\u0932\u093e \u0939\u0948, \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0930\u0942\u092a \u0938\u0947 \u0926\u0930\u094d\u091c \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948, \u092f\u093e \u0915\u0947\u0935\u0932 \u0926\u0940\u0935\u093e\u0930\u094b\u0902 \u0926\u094d\u0935\u093e\u0930\u093e \u0932\u093e\u0917\u0942 \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964 \u092e\u0930\u093f\u092f\u093e \u092a\u0939\u091a\u093e\u0928 \u091a\u093e\u0939\u0924\u0940 \u0939\u0948\u0964 \u0917\u094d\u0930\u0947\u0939\u0941\u0915 \u091d\u0942\u0920 \u0915\u094b \u0924\u094b\u0921\u093c\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092a\u0930\u094d\u092f\u093e\u092a\u094d\u0924 \u0938\u092c\u0942\u0924 \u091a\u093e\u0939\u0924\u093e \u0939\u0948\u0964 \u0939\u0947\u0932\u0947\u0928\u093e \u091a\u093e\u0939\u0924\u0940 \u0939\u0948 \u0915\u093f \u0938\u091a\u094d\u091a\u093e\u0908 \u0909\u0928 \u092a\u0941\u0930\u0941\u0937\u094b\u0902 \u0938\u0947 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0930\u0939\u0947 \u091c\u094b \u0907\u0938\u0947 \u092b\u093f\u0930 \u0938\u0947 \u0926\u092b\u0928\u093e\u090f\u0902\u0917\u0947\u0964 \u0935\u0948\u0930\u093f\u0915 \u092a\u0939\u093e\u0921\u093c \u0915\u093e \u091c\u0935\u093e\u092c \u091a\u093e\u0939\u0924\u093e \u0939\u0948\u0964 \u092e\u093e\u0930\u094d\u0915\u0938 \u090f\u0915 \u0930\u093e\u091c\u094d\u092f \u0938\u0947 \u0906\u091c\u094d\u091e\u093e\u0915\u093e\u0930\u093f\u0924\u093e \u091a\u093e\u0939\u0924\u093e \u0939\u0948 \u091c\u094b \u092a\u0939\u0932\u0947 \u0938\u0947 \u0939\u0940 \u0909\u0938\u0915\u0947 \u0939\u093e\u0925\u094b\u0902 \u0938\u0947 \u092b\u093f\u0938\u0932 \u0930\u0939\u093e \u0939\u0948\u0964",
          "\u092f\u0941\u0926\u094d\u0927 \u0905\u092c \u0915\u0947\u0935\u0932 \u0915\u094d\u0937\u0947\u0924\u094d\u0930 \u0915\u0947 \u0932\u093f\u090f \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
          "\u092f\u0939 \u092a\u0930\u093f\u092d\u093e\u0937\u093f\u0924 \u0915\u0930\u0928\u0947 \u0915\u093e \u0905\u0927\u093f\u0915\u093e\u0930 \u0939\u0948 \u0915\u093f \u0915\u094d\u092f\u093e \u0939\u0941\u0906, \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u0947 \u092c\u093e\u0926 \u0915\u094c\u0928 \u0936\u093e\u0938\u0928 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0948, \u0914\u0930 \u0915\u094d\u092f\u093e \u0926\u094d\u0935\u0940\u092a \u0909\u0938 \u0938\u091a\u094d\u091a\u093e\u0908 \u0938\u0947 \u092c\u091a \u0938\u0915\u0924\u093e \u0939\u0948 \u091c\u093f\u0938\u0938\u0947 \u092c\u091a\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0907\u0938\u0947 \u092c\u0928\u093e\u092f\u093e \u0917\u092f\u093e \u0925\u093e\u0964",
          "\u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u093e \u0936\u093e\u0938\u0928 \u0917\u093f\u0930\u0924\u093e \u0928\u0939\u0940\u0902 \u0939\u0948 \u0915\u094d\u092f\u094b\u0902\u0915\u093f \u090f\u0915 \u0938\u0947\u0928\u093e \u0907\u0938\u0947 \u092c\u093e\u0939\u0930 \u0938\u0947 \u0924\u094b\u0921\u093c\u0924\u0940 \u0939\u0948\u0964 \u0910\u0938\u093e \u0907\u0938\u0932\u093f\u090f \u0939\u094b\u0924\u093e \u0939\u0948 \u0915\u094d\u092f\u094b\u0902\u0915\u093f \u0907\u0938\u0947 \u090f\u0915 \u0938\u093e\u0925 \u0930\u0916\u0928\u0947 \u0935\u093e\u0932\u0940 \u092a\u094d\u0930\u0923\u093e\u0932\u093f\u092f\u093e\u0902 \u0909\u0938\u0947 \u092d\u0940\u0924\u0930 \u0938\u0947 \u0927\u094b\u0916\u093e \u0926\u0947\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930 \u0926\u0947\u0924\u0940 \u0939\u0948\u0902\u0964 \u092e\u094b\u0930 \u0935\u093e\u0932\u0947\u0938 \u0915\u0947 \u092c\u093e\u0939\u0930 \u0915\u0940 \u092d\u0940\u0921\u093c \u0905\u092c \u0909\u0938 \u092d\u0940\u0921\u093c \u0915\u0940 \u0924\u0930\u0939 \u092c\u0930\u094d\u0924\u093e\u0935 \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u0940 \u091c\u094b \u0915\u092e\u093e\u0902\u0921 \u0915\u0940 \u092a\u094d\u0930\u0924\u0940\u0915\u094d\u0937\u093e \u0915\u0930 \u0930\u0939\u0940 \u0939\u0948\u0964 \u092f\u0939 \u090f\u0915 \u0926\u093f\u0936\u093e \u092c\u0928 \u0917\u0908 \u0939\u0948\u0964",
          "\u092b\u093f\u0930 \u092a\u0939\u093e\u0921\u093c \u0939\u093f\u0932\u0928\u0947 \u0932\u0917\u0924\u093e \u0939\u0948\u0964",
          "\u092a\u0930\u093f\u0923\u093e\u092e \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0939\u0932 \u0915\u093f\u090f \u0917\u090f \u0930\u093f\u091f\u0930\u094d\u0928 \u0915\u0947 \u092c\u091c\u093e\u092f \u0915\u094d\u092f\u093e \u092a\u094d\u0930\u092c\u0902\u0927\u093f\u0924 \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0925\u093e\u0964 \u0926\u092b\u0928 \u0907\u0924\u093f\u0939\u093e\u0938 \u0926\u092f\u093e \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0928\u0939\u0940\u0902 \u0906\u0924\u093e \u0939\u0948\u0964 \u092f\u0939 \u092d\u0941\u0917\u0924\u093e\u0928 \u0915\u0947 \u0932\u093f\u090f \u092a\u094d\u0930\u0938\u094d\u0924\u0941\u0924 \u090b\u0923 \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0906\u0924\u093e \u0939\u0948\u0964 \u092d\u0935\u093f\u0937\u094d\u092f\u0935\u093e\u0923\u0940 \u0905\u092c \u092e\u0939\u0932 \u0915\u0940 \u092d\u093e\u0937\u093e, \u0935\u0930\u0915\u0928 \u0938\u094d\u092e\u0943\u0924\u093f, \u092f\u093e \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u0915\u0940 \u0935\u094d\u092f\u093e\u0916\u094d\u092f\u093e \u0926\u094d\u0935\u093e\u0930\u093e \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u093f\u0924 \u090f\u0915 \u092a\u0926 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u092f\u0939 \u0909\u0928 \u0938\u092d\u0940 \u092a\u0930 \u0915\u093e\u0930\u094d\u092f \u0915\u0930\u0928\u0947 \u0935\u093e\u0932\u0940 \u090f\u0915 \u0936\u0915\u094d\u0924\u093f \u092c\u0928 \u0917\u0908 \u0939\u0948 \u091c\u093f\u0928\u094d\u0939\u094b\u0902\u0928\u0947 \u0907\u0938\u0915\u093e \u0909\u092a\u092f\u094b\u0917 \u0915\u0930\u0928\u0947, \u0907\u0938\u0947 \u0926\u092c\u093e\u0928\u0947 \u092f\u093e \u091c\u0940\u0935\u093f\u0924 \u0930\u0939\u0928\u0947 \u0915\u0940 \u0915\u094b\u0936\u093f\u0936 \u0915\u0940\u0964",
          "\u0905\u0902\u0924 \u0924\u0915, \u092e\u093e\u0930\u094d\u0915\u0938 \u0915\u093e \u0936\u093e\u0938\u0928 \u0922\u0939 \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u0926\u094d\u0935\u0940\u092a \u0915\u093e \u0905\u0932\u0917\u093e\u0935 \u0938\u094d\u0925\u093e\u092f\u0940 \u0930\u0942\u092a \u0938\u0947 \u0938\u092e\u093e\u092a\u094d\u0924 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u090f\u0921\u094d\u0930\u093f\u092f\u0928 \u0915\u0940 \u0938\u094d\u0925\u093f\u0924\u093f \u0915\u094b \u0928\u0915\u093e\u0930\u0928\u093e \u0905\u0938\u0902\u092d\u0935 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u092e\u093e\u0908 \u0915\u0947 \u0906\u0917\u092e\u0928 \u0928\u0947 \u0926\u094d\u0935\u0940\u092a \u0915\u094b \u0939\u092e\u0947\u0936\u093e \u0915\u0947 \u0932\u093f\u090f \u092c\u0926\u0932 \u0926\u093f\u092f\u093e \u0939\u0948\u0964 \u090f\u0932\u093f\u092f\u093e\u0928\u093e \u0915\u093e \u091c\u0940\u0935\u093f\u0924 \u0930\u0939\u0928\u093e \u0905\u092c \u090f\u0915 \u0928\u093f\u091c\u0940 \u0918\u093e\u0935 \u0928\u0939\u0940\u0902 \u0939\u0948, \u092c\u0932\u094d\u0915\u093f \u090f\u0915 \u0930\u093e\u091c\u0928\u0940\u0924\u093f\u0915 \u0924\u0925\u094d\u092f \u0939\u0948 \u091c\u094b \u0921\u0942\u092c\u0947 \u0939\u0941\u090f \u092c\u0947\u0921\u093c\u0947, \u092e\u0941\u0916\u094d\u092f \u092d\u0942\u092e\u093f \u0914\u0930 \u0938\u093f\u0902\u0939\u093e\u0938\u0928 \u0915\u0947 \u091f\u0942\u091f\u0947 \u0939\u0941\u090f \u0907\u0924\u093f\u0939\u093e\u0938 \u0915\u094b \u091c\u094b\u0921\u093c\u0924\u093e \u0939\u0948\u0964",
          "\u0932\u0947\u0915\u093f\u0928 \u092a\u0924\u0928 \u0938\u092e\u091d\u094c\u0924\u093e \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
          "\u0926\u094d\u0935\u0940\u092a \u0905\u092d\u0940 \u0924\u0915 \u0936\u093e\u0938\u093f\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0938\u091a\u094d\u091a\u093e\u0908 \u0938\u093e\u092e\u0928\u0947 \u0906 \u0917\u0908 \u0939\u0948, \u0932\u0947\u0915\u093f\u0928 \u0905\u0927\u093f\u0915\u093e\u0930 \u0928\u0947 \u0905\u092a\u0928\u093e \u0905\u0902\u0924\u093f\u092e \u0906\u0915\u093e\u0930 \u0928\u0939\u0940\u0902 \u092a\u093e\u092f\u093e \u0939\u0948\u0964 \u092a\u0941\u0930\u093e\u0928\u0940 \u0926\u0941\u0928\u093f\u092f\u093e \u091f\u0942\u091f \u0917\u0908 \u0939\u0948\u0964 \u0928\u090f \u0928\u0947 \u0905\u092d\u0940 \u0924\u0915 \u0916\u0921\u093c\u093e \u0939\u094b\u0928\u093e \u0928\u0939\u0940\u0902 \u0938\u0940\u0916\u093e \u0939\u0948\u0964",
          "\u0939\u093f\u0938\u093e\u092c \u0932\u0917\u093e\u0928\u093e \u0936\u0941\u0930\u0942 \u0939\u094b \u0917\u092f\u093e \u0939\u0948\u0964",
          "\u092f\u0939 \u0905\u092d\u0940 \u0924\u0915 \u092a\u0942\u0930\u093e \u0928\u0939\u0940\u0902 \u0939\u0941\u0906 \u0939\u0948\u0964"
        ],
        "wordCount": "\u0936\u092c\u094d\u0926 \u0938\u0902\u0916\u094d\u092f\u093e: 120,000 \u0936\u092c\u094d\u0926",
        "rights": "\u0905\u0927\u093f\u0915\u093e\u0930 \u0935 \u092a\u0942\u091b\u0924\u093e\u091b",
        "mapCaption": "\u0938\u0915\u094d\u0930\u093f\u092f \u0905\u092d\u093f\u092f\u093e\u0928 \u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930 \u2014 \u092a\u0941\u0938\u094d\u0924\u0915 III",
        "coverAlt": "\u0906\u0935\u0930\u0923: \u092a\u0939\u093e\u0921\u093c \u0928\u0947 \u091c\u094b \u0938\u0902\u092d\u093e\u0932\u093e",
        "mapAlt": "\u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930: \u092a\u0939\u093e\u0921\u093c \u0928\u0947 \u091c\u094b \u0938\u0902\u092d\u093e\u0932\u093e"
      }
    ],
    "readerBookTitles": {
      "The Still and the Burning": "\u0928\u093f\u0938\u094d\u0924\u092c\u094d\u0927\u0924\u093e \u0914\u0930 \u0926\u0939\u0928",
      "The Empire of Ledgers": "\u092c\u0939\u0940-\u0916\u093e\u0924\u094b\u0902 \u0915\u093e \u0938\u093e\u092e\u094d\u0930\u093e\u091c\u094d\u092f",
      "What the Mountain Kept": "\u092a\u0939\u093e\u0921\u093c \u0928\u0947 \u091c\u094b \u0938\u0902\u092d\u093e\u0932\u093e",
      "The Imperial Capital": "\u0936\u093e\u0939\u0940 \u0930\u093e\u091c\u0927\u093e\u0928\u0940"
    }
  }
};

  Object.entries(novelsParityByLanguage).forEach(([code, pageData]) => {
    const language = translations.languages[code];

    if (!language || !language.pages) {
      return;
    }

    language.pages.novels = {
      meta: pageData.meta,
      selectors: pageData.selectors,
      books: pageData.books
    };

    language.reader = language.reader || {};
    language.reader.bookTitles = pageData.readerBookTitles;
  });

  translations.version = "2026-06-09-novels-translation-parity-enforcement";

  // Keep the screen proposal and the public biography in the native selector catalog.
  const visitorCopy = {
    "ar": {
      ".home-copy-frame > p:not(.hero-hook)": "على جزيرة بركانية أُعيدت كتابة تاريخها وقام عرشها على أسرار دفينة، لا يريد أدريان، الحدّاد الذي يجري في عروقه دم الملوك، من السلطة شيئًا. لكن حين يُقتل ملك، تبدأ مملكته بالتصدّع وتستعد مملكة من البرّ الرئيسي للعودة. وعلى أدريان أن يقرّر إلى أيّ حدّ سيمضي في سبيل حماية شعب خانه حكّامه.",
      ".home-copy-frame .hero-hook": "ثلاث روايات مكتملة. خمسة مواسم مخطّط لها. ملحمة عن السلطة والوفاء وثمن البقاء.",
      ".author-final-bio p:nth-child(1)": "مصطفى محمد الأحول كاتب بريطاني من أصل فلسطيني، يتخذ من قطر وطنًا له. يكنّ لقطر، بكثبانها الذهبية وصحرائها المترامية الأطراف وبحرها الهادئ، محبة عميقة. ويعتزّ اعتزازًا كبيرًا بتراثه الفلسطيني، بما يحمله من تاريخ وتقاليد، وبالمطبخ الفلسطيني وثقافة فلسطين الغنيّة.",
      ".author-final-bio p:nth-child(2)": "صاغت مسيرته الطويلة في مجالَي المال وقيادة الشركات فهمه للسلطة والمؤسسات والقرارات البشرية.",
      ".author-final-bio p:nth-child(3)": "بعيدًا عن الكتابة، يصنع مصطفى عوالم معمارية مصغّرة ويهوى التخييم في الصحراء. ويضفي شغفه بالتاريخ والحِرَف والحضارات المختلفة عمقًا على عالمه الروائي.",
      ".adaptation-hero h2": "«مملكة فوهة البركان» ملحمة فانتازيا سياسية أصيلة للكبار، صيغت لتُروى في خمسة مواسم من الدراما التلفزيونية الرفيعة.",
      ".adaptation-hero p:nth-of-type(1)": "تتتبّع الثلاثية المكتملة مصير حدّاد ينجرف على مضض في خضمّ انهيار مملكة، وأميرة تفاوض على مستقبل إمبراطورية بحرية، وبلاط داريا المستوحى من بلاد فارس، حيث قد يحسم بند واحد مصير أمم. وبين حضارات أبدع الخيال رسم تفاصيلها، تجمع الحكاية صراعات الأسر الحاكمة ومكائد السياسة وخيارات البشر في أخصّ شؤونهم، على امتداد ملحمة درامية عالمية.",
      ".pitch-actions a:first-child": "مناقشة حقوق الاقتباس للشاشة",
      ".pitch-actions a[download]": "تنزيل عرض المسلسل (PDF بالإنجليزية)",
      ".season-format:nth-of-type(1)": "التصوّر المقترح: ٥ مواسم، لكلّ موسم ٨ حلقات، مدّة الحلقة من ٥٠ إلى ٦٠ دقيقة",
      ".season-summary": "يُختتم الموسم الأول بعد ثلاثين عامًا على غرق أسطول ماريا. تلوح في الأفق أشرعة جديدة، ولم ينزل أحد إلى الشاطئ بعد. ويعود الموسم الثاني بالزمن ليروي كيف أعادت ماريا بناء أسطولها وموّلت تجهيزه وسط مفاوضات المعاهدة ودسائس البرّ الرئيسي. وفي الموسم الثالث يصل الأسطول إلى الجزيرة، ويسقط النظام القديم في المواجهة التي تعقب وصوله. أما الموسمان الرابع والخامس، فلا يزالان في طور التخطيط، ويستمدّان الإلهام من الأناضول القديمة وتركيا الحديثة.",
      ".shared-page-header h2": "حقوق النشر والاقتباس للشاشة متاحة للنقاش، رهناً بموافقة صاحب الحقوق.",
      "#cast-0": "غريهوك والمقاومة",
      "#cast-1": "مور فالاس والبلاط الأوريلي",
      "#cast-2": "مرتفعات الفاركان",
      "#cast-3": "ماريا والأسطول",
      "#cast-4": "داريا والبلاط الملكي",
      "#cast-5": "التوأمان",
      "#realm-0": "مور فالاس، عاصمة الأوريليين",
      "#realm-1": "قلعة الفاركان في أعالي الجروف",
      "#realm-2": "كايشو، عاصمة ماريا وميناؤها",
      "#realm-3": "مهركان، مدينة القنوات في داريا",
      "#realm-4": "ساركاثار، العاصمة الإمبراطورية لساركاث"
    },
    "fr": {
      ".home-copy-frame > p:not(.hero-hook)": "Sur une île volcanique où l’on a réécrit l’histoire et où le trône repose sur des secrets enfouis, Adrian, forgeron de sang royal, ne veut rien savoir du pouvoir. Mais le meurtre d’un roi ébranle le royaume, tandis que sur le continent, un autre royaume prépare son retour. Jusqu’où Adrian ira-t-il pour protéger un peuple trahi par ses souverains ?",
      ".home-copy-frame .hero-hook": "Trois romans achevés. Cinq saisons envisagées. Une épopée sur le pouvoir, la loyauté et le prix de la survie.",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal est un écrivain britannique d’origine palestinienne qui se sent chez lui au Qatar. Il est profondément attaché à ce pays, à ses dunes dorées, à ses vastes étendues désertiques et à sa mer paisible. Il tire aussi une grande fierté de son héritage palestinien, de l’histoire, des traditions, de la cuisine et de la richesse culturelle de la Palestine.",
      ".author-final-bio p:nth-child(2)": "Sa longue carrière dans la finance et à la tête d’entreprises a façonné sa manière de comprendre le pouvoir, les institutions et les décisions humaines.",
      ".author-final-bio p:nth-child(3)": "Quand il n’écrit pas, Mustafa crée des mondes architecturaux en miniature et aime camper dans le désert. Sa fascination pour l’histoire, les savoir-faire artisanaux et les différentes civilisations donne de la profondeur à son univers romanesque.",
      ".adaptation-hero h2": "The Caldera Throne est une œuvre originale de fantasy politique pour adultes, conçue pour une série télévisée de prestige en cinq saisons.",
      ".adaptation-hero p:nth-of-type(1)": "La trilogie achevée suit un forgeron entraîné malgré lui dans la chute d’un royaume, une princesse qui négocie l’avenir d’un empire maritime et la cour de Darya, d’inspiration persane, où une seule clause peut sceller le sort des nations. Au sein de civilisations imaginées dans leurs moindres détails, les luttes dynastiques, les intrigues politiques et les choix les plus intimes se déploient à l’échelle d’une grande fresque internationale.",
      ".pitch-actions a:first-child": "Discuter des droits d’adaptation",
      ".pitch-actions a[download]": "Télécharger le dossier TV (PDF en anglais)",
      ".season-format:nth-of-type(1)": "Format envisagé : 5 saisons de 8 épisodes de 50 à 60 minutes",
      ".season-summary": "La première saison s’achève trente ans après la perte de la flotte de Marya. De nouvelles voiles se dessinent à l’horizon. Personne n’a encore débarqué. La deuxième saison remonte le temps pour montrer comment Marya reconstitue et finance sa flotte, entre négociations d’un traité et intrigues sur le continent. Dans la troisième saison, la flotte atteint l’île. L’affrontement qui s’ensuit précipite la chute de l’ancien régime. Les quatrième et cinquième saisons, encore à l’état de projet, puisent leur inspiration dans l’Anatolie antique et la Turquie moderne.",
      ".shared-page-header h2": "Les droits d’édition et d’adaptation à l’écran peuvent faire l’objet de discussions, sous réserve de l’accord de leur titulaire.",
      "#cast-0": "Greyhook et la résistance",
      "#cast-1": "Mor Vallas et la cour aurélienne",
      "#cast-2": "Les escarpements varkans",
      "#cast-3": "Marya et la flotte",
      "#cast-4": "Darya et la cour royale",
      "#cast-5": "Les jumeaux",
      "#realm-0": "Mor Vallas, capitale aurélienne",
      "#realm-1": "La citadelle varkane sur les hauteurs",
      "#realm-2": "Kaishō, capitale portuaire de Marya",
      "#realm-3": "Mehrakan, cité des canaux de Darya",
      "#realm-4": "Sarkathar, capitale impériale de Sarkath"
    },
    "es": {
      ".home-copy-frame > p:not(.hero-hook)": "En una isla volcánica donde se ha reescrito la historia y el trono se asienta sobre secretos enterrados, Adrian, un herrero de sangre real, no quiere saber nada del poder. Pero asesinan a un rey, su reino empieza a resquebrajarse y otro reino, en el continente, prepara su regreso. Adrian debe decidir hasta dónde está dispuesto a llegar para proteger a un pueblo traicionado por sus gobernantes.",
      ".home-copy-frame .hero-hook": "Tres novelas terminadas. Cinco temporadas previstas. Una historia épica sobre el poder, la lealtad y el precio de sobrevivir.",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal es un escritor británico de origen palestino que ha hecho de Catar su hogar. Siente un profundo cariño por Catar, por sus dunas doradas, sus vastos paisajes desérticos y su mar en calma. También se enorgullece de su herencia palestina, de su historia, sus tradiciones, su gastronomía y su rica cultura.",
      ".author-final-bio p:nth-child(2)": "Su larga trayectoria en las finanzas y la dirección de empresas ha moldeado su manera de entender el poder, las instituciones y las decisiones humanas.",
      ".author-final-bio p:nth-child(3)": "Cuando no escribe, Mustafa crea mundos arquitectónicos en miniatura y disfruta de acampar en el desierto. Su fascinación por la historia, la artesanía y las distintas civilizaciones aporta profundidad a su universo narrativo.",
      ".adaptation-hero h2": "The Caldera Throne es una obra original de fantasía política para adultos concebida para una serie de televisión de prestigio de cinco temporadas.",
      ".adaptation-hero p:nth-of-type(1)": "La trilogía, ya concluida, sigue a un herrero arrastrado a su pesar al derrumbe de un reino, a una princesa que negocia el futuro de un imperio marítimo y a la corte de Darya, de inspiración persa, donde una sola cláusula puede decidir el destino de naciones enteras. En un mundo de civilizaciones imaginadas con gran riqueza de detalle, las luchas dinásticas, las intrigas políticas y las decisiones más íntimas cobran la dimensión de una epopeya internacional.",
      ".pitch-actions a:first-child": "Hablar de los derechos audiovisuales",
      ".pitch-actions a[download]": "Descargar la propuesta de serie (PDF en inglés)",
      ".season-format:nth-of-type(1)": "Formato propuesto: 5 temporadas de 8 episodios de 50 a 60 minutos",
      ".season-summary": "La primera temporada termina treinta años después de que Marya perdiera su flota. En el horizonte asoman nuevas velas, pero nadie ha desembarcado aún. La segunda temporada retrocede en el tiempo para mostrar cómo Marya reconstruye y financia su flota entre las negociaciones de un tratado y las intrigas del continente. En la tercera, la flota llega a la isla y el enfrentamiento que sigue provoca la caída del antiguo régimen. La cuarta y la quinta temporada, aún en proyecto, se inspiran en la antigua Anatolia y la Turquía moderna.",
      ".shared-page-header h2": "Los derechos de publicación y adaptación audiovisual están abiertos a negociación, sujeta a la aprobación de su titular.",
      "#cast-0": "Greyhook y la resistencia",
      "#cast-1": "Mor Vallas y la corte aureliana",
      "#cast-2": "Los riscos varkanos",
      "#cast-3": "Marya y la flota",
      "#cast-4": "Darya y la corte real",
      "#cast-5": "Los gemelos",
      "#realm-0": "Mor Vallas, capital aureliana",
      "#realm-1": "La ciudadela varkana en los riscos",
      "#realm-2": "Kaishō, capital portuaria de Marya",
      "#realm-3": "Mehrakan, ciudad de los canales de Darya",
      "#realm-4": "Sarkathar, capital imperial de Sarkath"
    },
    "de": {
      ".home-copy-frame > p:not(.hero-hook)": "Auf einer Vulkaninsel, deren Geschichte umgeschrieben wurde und deren Thron auf verschütteten Geheimnissen ruht, will Adrian, ein Schmied von königlichem Blut, nichts von der Macht wissen. Doch nach dem Mord an einem König beginnt dessen Reich zu zerfallen. Auf dem Festland bereitet ein anderes Königreich seine Rückkehr vor. Adrian muss entscheiden, wie weit er gehen wird, um ein Volk zu schützen, das seine Herrscher verraten haben.",
      ".home-copy-frame .hero-hook": "Drei abgeschlossene Romane. Fünf geplante Staffeln. Ein Epos über Macht, Loyalität und den Preis des Überlebens.",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal ist ein britischer Schriftsteller palästinensischer Herkunft, der in Katar zu Hause ist. Er fühlt sich Katar mit seinen goldenen Dünen, seinen weiten Wüstenlandschaften und seinem stillen Meer tief verbunden. Zugleich ist er sehr stolz auf sein palästinensisches Erbe, auf die Geschichte, die Traditionen, die Küche und die reiche Kultur Palästinas.",
      ".author-final-bio p:nth-child(2)": "Seine langjährige Tätigkeit im Finanzwesen und in der Unternehmensführung hat sein Verständnis von Macht, Institutionen und menschlichen Entscheidungen geprägt.",
      ".author-final-bio p:nth-child(3)": "Wenn er nicht schreibt, erschafft Mustafa architektonische Miniaturwelten und zeltet gern in der Wüste. Seine Begeisterung für Geschichte, Handwerkskunst und unterschiedliche Zivilisationen verleiht seiner Romanwelt Tiefe.",
      ".adaptation-hero h2": "The Caldera Throne ist ein eigenständiges politisches Fantasyepos für Erwachsene, angelegt auf fünf Staffeln einer hochwertigen Fernsehserie.",
      ".adaptation-hero p:nth-of-type(1)": "Die abgeschlossene Trilogie erzählt von einem Schmied, der wider Willen in den Untergang eines Königreichs gerät, einer Prinzessin, die über die Zukunft eines Seereiches verhandelt, und dem persisch inspirierten Hof von Darya, an dem eine einzige Klausel das Schicksal ganzer Nationen besiegeln kann. Vor dem Hintergrund detailreich erdachter Zivilisationen verbinden sich dynastische Konflikte, politische Intrigen und höchst persönliche Entscheidungen zu einem Drama von internationaler Tragweite.",
      ".pitch-actions a:first-child": "Verfilmungsrechte besprechen",
      ".pitch-actions a[download]": "Serienexposé herunterladen (PDF, Englisch)",
      ".season-format:nth-of-type(1)": "Geplant: 5 Staffeln mit je 8 Folgen à 50 bis 60 Minuten",
      ".season-summary": "Die erste Staffel endet dreißig Jahre nach dem Untergang der Flotte von Marya. Neue Segel tauchen am Horizont auf, doch noch ist niemand an Land gegangen. Die zweite Staffel erzählt im Rückblick, wie Marya inmitten von Vertragsverhandlungen und Intrigen auf dem Festland seine Flotte wiederaufbaut und finanziert. In der dritten Staffel erreicht die Flotte die Insel. In der darauffolgenden Auseinandersetzung stürzt das alte Regime. Die geplante vierte und fünfte Staffel greifen Motive aus dem antiken Anatolien und der modernen Türkei auf.",
      ".shared-page-header h2": "Gespräche über Verlags- und Verfilmungsrechte sind vorbehaltlich der Zustimmung des Rechteinhabers möglich.",
      "#cast-0": "Greyhook und der Widerstand",
      "#cast-1": "Mor Vallas und der aurelische Hof",
      "#cast-2": "Die varkanischen Klippen",
      "#cast-3": "Marya und die Flotte",
      "#cast-4": "Darya und der Königshof",
      "#cast-5": "Die Zwillinge",
      "#realm-0": "Mor Vallas, die aurelische Hauptstadt",
      "#realm-1": "Die varkanische Zitadelle hoch in den Felsen",
      "#realm-2": "Kaishō, Maryas Hafenhauptstadt",
      "#realm-3": "Mehrakan, die Kanalstadt von Darya",
      "#realm-4": "Sarkathar, die Reichshauptstadt von Sarkath"
    },
    "it": {
      ".home-copy-frame > p:not(.hero-hook)": "Su un’isola vulcanica dove la storia è stata riscritta e il trono poggia su segreti sepolti, Adrian, un fabbro di sangue reale, vuole tenersi lontano dal potere. Ma un re viene assassinato, il suo regno comincia a sgretolarsi e un regno del continente prepara il proprio ritorno. Adrian deve decidere fin dove spingersi per proteggere un popolo tradito da chi lo governa.",
      ".home-copy-frame .hero-hook": "Tre romanzi compiuti. Cinque stagioni in progetto. Un’epopea sul potere, la lealtà e il prezzo della sopravvivenza.",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal è uno scrittore britannico di origine palestinese che ha fatto del Qatar la sua casa. È profondamente legato al Qatar, alle sue dune dorate, ai vasti paesaggi del deserto e al suo mare tranquillo. È anche molto orgoglioso delle sue radici palestinesi, della storia, delle tradizioni, della cucina e della ricca cultura della Palestina.",
      ".author-final-bio p:nth-child(2)": "La sua lunga carriera nella finanza e alla guida di aziende ha plasmato il suo modo di comprendere il potere, le istituzioni e le decisioni umane.",
      ".author-final-bio p:nth-child(3)": "Quando non scrive, Mustafa crea mondi architettonici in miniatura e ama campeggiare nel deserto. La sua passione per la storia, l’artigianato e le diverse civiltà conferisce profondità al suo universo narrativo.",
      ".adaptation-hero h2": "The Caldera Throne è un’opera originale di fantasy politico per adulti, concepita per una serie televisiva di prestigio in cinque stagioni.",
      ".adaptation-hero p:nth-of-type(1)": "La trilogia, ormai compiuta, segue un fabbro trascinato suo malgrado nel crollo di un regno, una principessa che negozia il futuro di un impero marittimo e la corte di Darya, di ispirazione persiana, dove una sola clausola può decidere la sorte di intere nazioni. Sullo sfondo di civiltà immaginate fin nei minimi dettagli, conflitti dinastici, intrighi politici e scelte intime acquistano il respiro di un grande dramma internazionale.",
      ".pitch-actions a:first-child": "Discutere i diritti di adattamento",
      ".pitch-actions a[download]": "Scarica la proposta TV (PDF in inglese)",
      ".season-format:nth-of-type(1)": "Formato proposto: 5 stagioni di 8 episodi da 50 a 60 minuti",
      ".season-summary": "La prima stagione si chiude trent’anni dopo la perdita della flotta di Marya. Nuove vele si profilano all’orizzonte, ma nessuno è ancora sbarcato. La seconda stagione torna indietro nel tempo per raccontare come Marya ricostruisce e finanzia la flotta tra le trattative per un trattato e gli intrighi sulla terraferma. Nella terza stagione la flotta raggiunge l’isola. Lo scontro che ne segue segna la caduta del vecchio regime. La quarta e la quinta stagione, ancora in fase di progettazione, traggono ispirazione dall’Anatolia antica e dalla Turchia moderna.",
      ".shared-page-header h2": "I diritti di pubblicazione e di adattamento audiovisivo sono aperti alla trattativa, previa approvazione del titolare.",
      "#cast-0": "Greyhook e la resistenza",
      "#cast-1": "Mor Vallas e la corte aureliana",
      "#cast-2": "Le rupi varkane",
      "#cast-3": "Marya e la flotta",
      "#cast-4": "Darya e la corte reale",
      "#cast-5": "I gemelli",
      "#realm-0": "Mor Vallas, capitale aureliana",
      "#realm-1": "La cittadella varkana sulle alture",
      "#realm-2": "Kaishō, capitale portuale di Marya",
      "#realm-3": "Mehrakan, città dei canali di Darya",
      "#realm-4": "Sarkathar, capitale imperiale di Sarkath"
    },
    "pt": {
      ".home-copy-frame > p:not(.hero-hook)": "Numa ilha vulcânica onde a história foi reescrita e o trono assenta sobre segredos enterrados, Adrian, um ferreiro de sangue real, nada quer com o poder. Mas um rei é assassinado, o seu reino começa a ruir e outro reino, no continente, prepara o regresso. Adrian tem de decidir até onde irá para proteger um povo traído pelos seus governantes.",
      ".home-copy-frame .hero-hook": "Três romances concluídos. Cinco temporadas previstas. Uma história épica sobre poder, lealdade e o preço de sobreviver.",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal é um escritor britânico de origem palestiniana que fez do Catar a sua casa. Sente um profundo carinho pelo Catar, pelas suas dunas douradas, pelas vastas paisagens desérticas e pelo seu mar tranquilo. Tem também muito orgulho nas suas raízes palestinianas, na história, nas tradições, na gastronomia e na rica cultura da Palestina.",
      ".author-final-bio p:nth-child(2)": "A sua longa carreira nas finanças e na direção de empresas moldou a sua forma de compreender o poder, as instituições e as decisões humanas.",
      ".author-final-bio p:nth-child(3)": "Quando não escreve, Mustafa cria mundos arquitetónicos em miniatura e gosta de acampar no deserto. O fascínio pela história, pelo artesanato e pelas diferentes civilizações dá profundidade ao seu universo de ficção.",
      ".adaptation-hero h2": "The Caldera Throne é uma obra original de fantasia política para adultos, concebida para uma série televisiva de prestígio com cinco temporadas.",
      ".adaptation-hero p:nth-of-type(1)": "A trilogia concluída acompanha um ferreiro arrastado contra a vontade para a queda de um reino, uma princesa que negoceia o futuro de um império marítimo e a corte de Darya, de inspiração persa, onde uma só cláusula pode decidir o destino de nações inteiras. Entre civilizações imaginadas ao pormenor, os conflitos dinásticos, as intrigas políticas e as escolhas mais íntimas ganham a dimensão de um drama épico internacional.",
      ".pitch-actions a:first-child": "Discutir os direitos de adaptação",
      ".pitch-actions a[download]": "Descarregar a proposta de série (PDF em inglês)",
      ".season-format:nth-of-type(1)": "Formato proposto: 5 temporadas com 8 episódios de 50 a 60 minutos cada",
      ".season-summary": "A primeira temporada termina trinta anos depois de Marya ter perdido a sua frota. Surgem novas velas no horizonte, mas ainda ninguém desembarcou. A segunda temporada recua no tempo para mostrar como Marya reconstrói e financia a frota entre as negociações de um tratado e as intrigas no continente. Na terceira temporada, a frota chega à ilha. O confronto que se segue leva à queda do antigo regime. A quarta e a quinta temporadas, ainda em fase de planeamento, inspiram-se na Anatólia antiga e na Turquia moderna.",
      ".shared-page-header h2": "Os direitos de publicação e de adaptação audiovisual podem ser discutidos, mediante aprovação do seu titular.",
      "#cast-0": "Greyhook e a resistência",
      "#cast-1": "Mor Vallas e a corte aureliana",
      "#cast-2": "As escarpas varkanas",
      "#cast-3": "Marya e a frota",
      "#cast-4": "Darya e a corte real",
      "#cast-5": "Os gémeos",
      "#realm-0": "Mor Vallas, capital aureliana",
      "#realm-1": "A cidadela varkana nas alturas",
      "#realm-2": "Kaishō, capital portuária de Marya",
      "#realm-3": "Mehrakan, cidade dos canais de Darya",
      "#realm-4": "Sarkathar, capital imperial de Sarkath"
    },
    "tr": {
      ".home-copy-frame > p:not(.hero-hook)": "Tarihin yeniden yazıldığı, tahtın gömülü sırlar üzerine kurulduğu volkanik bir adada, kraliyet soyundan gelen demirci Adrian iktidardan uzak durmak ister. Ne var ki bir kral öldürülür, ülkesi parçalanmaya başlar ve ana karadaki bir krallık geri dönmeye hazırlanır. Adrian, yöneticilerinin ihanetine uğramış bir halkı korumak için ne kadar ileri gideceğine karar vermek zorundadır.",
      ".home-copy-frame .hero-hook": "Tamamlanmış üç roman. Planlanan beş sezon. İktidar, sadakat ve hayatta kalmanın bedeli üzerine destansı bir hikâye.",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal, Katar’ı yuvası bilen Filistin kökenli Britanyalı bir yazardır. Altın renkli kum tepeleri, uçsuz bucaksız çöl manzaraları ve dingin deniziyle Katar’a derin bir sevgi besler. Filistin’den devraldığı mirasla, Filistin’in tarihi, gelenekleri, mutfağı ve zengin kültürüyle de büyük gurur duyar.",
      ".author-final-bio p:nth-child(2)": "Finans ve şirket yönetimi alanlarındaki uzun kariyeri, iktidara, kurumlara ve insanların aldığı kararlara bakışını şekillendirdi.",
      ".author-final-bio p:nth-child(3)": "Mustafa yazmadığı zamanlarda minyatür mimari dünyalar kurar ve çölde kamp yapmaktan hoşlanır. Tarihe, zanaata ve farklı uygarlıklara duyduğu hayranlık, eserlerinde yarattığı dünyaya derinlik katar.",
      ".adaptation-hero h2": "The Caldera Throne, beş sezonluk nitelikli bir televizyon dizisi olarak tasarlanan, yetişkinlere yönelik özgün bir siyasi fantastik eserdir.",
      ".adaptation-hero p:nth-of-type(1)": "Tamamlanan üçleme, bir krallığın çöküşüne istemeden sürüklenen bir demirciyi, bir deniz imparatorluğunun geleceğini müzakere eden bir prensesi ve tek bir maddenin ulusların kaderini belirleyebildiği, Pers kültüründen esinlenerek tasarlanan Darya sarayını konu alır. Ayrıntılarıyla tasarlanmış uygarlıklarda geçen hikâye, hanedan çatışmalarını, siyasi entrikaları ve en kişisel tercihleri uluslararası bir destanın ölçeğinde buluşturur.",
      ".pitch-actions a:first-child": "Uyarlama haklarını görüşün",
      ".pitch-actions a[download]": "Dizi sunumunu indirin (İngilizce PDF)",
      ".season-format:nth-of-type(1)": "Önerilen format: 5 sezon, her sezonda 50–60 dakikalık 8 bölüm",
      ".season-summary": "İlk sezon, Marya’nın filosunu kaybetmesinden otuz yıl sonra sona erer. Ufukta yeni yelkenler belirir, ancak henüz kimse karaya çıkmamıştır. İkinci sezon geçmişe dönerek antlaşma görüşmeleri ve anakaradaki entrikalar arasında Marya’nın filosunu nasıl yeniden kurup finanse ettiğini anlatır. Üçüncü sezonda filo adaya ulaşır. Ardından patlak veren çatışmada eski rejim yıkılır. Planlanan dördüncü ve beşinci sezonlar, antik Anadolu’dan ve modern Türkiye’den ilham alıyor.",
      ".shared-page-header h2": "Yayın ve ekran uyarlama hakları, hak sahibinin onayına bağlı olarak görüşmeye açıktır.",
      "#cast-0": "Greyhook ve direniş",
      "#cast-1": "Mor Vallas ve Aurelia sarayı",
      "#cast-2": "Varkan kayalıkları",
      "#cast-3": "Marya ve donanma",
      "#cast-4": "Darya ve kraliyet sarayı",
      "#cast-5": "İkizler",
      "#realm-0": "Aurelia’nın başkenti Mor Vallas",
      "#realm-1": "Sarp kayalıkların tepesinde Varkan Hisarı",
      "#realm-2": "Marya’nın liman başkenti Kaishō",
      "#realm-3": "Darya’nın kanallar şehri Mehrakan",
      "#realm-4": "Sarkath’ın imparatorluk başkenti Sarkathar"
    },
    "ja": {
      ".home-copy-frame > p:not(.hero-hook)": "歴史が書き換えられ、幾重もの秘密の上に王座が築かれた火山島。王家の血を引く鍛冶職人Adrianは、権力とは無縁に生きたいと願っていた。だが王が暗殺され、王国が崩れ始めると、大陸のある王国が再び島を目指す支度を整える。為政者に裏切られた民を守るため、自分はどこまで踏み込む覚悟があるのか。Adrianは決断を迫られる。",
      ".home-copy-frame .hero-hook": "完結した三部作。全5シーズンの構想。権力と忠誠、そして生き延びるための代償を描く大河物語。",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwalは、カタールをわが家とするパレスチナ系の英国人作家。黄金色の砂丘、どこまでも広がる砂漠の風景、穏やかな海。そうしたカタールの風土に深い愛着を抱いている。また、自らのルーツであるパレスチナから受け継いだ歴史や伝統、料理、豊かな文化を大いに誇りに思っている。",
      ".author-final-bio p:nth-child(2)": "金融と企業経営に長年携わった経験が、権力や制度、人間の意思決定に対する彼の理解を形づくってきた。",
      ".author-final-bio p:nth-child(3)": "執筆を離れると、Mustafaはミニチュア建築の世界を作り、砂漠でのキャンプを楽しむ。歴史や職人の技、さまざまな文明への強い関心が、彼の描く物語の世界に奥行きを与えている。",
      ".adaptation-hero h2": "『The Caldera Throne』は、全5シーズンの本格テレビドラマを構想して生まれた、大人のためのオリジナル政治ファンタジー。",
      ".adaptation-hero p:nth-of-type(1)": "完結した三部作は、望まずして王国の崩壊に巻き込まれる鍛冶職人、海洋帝国の未来をめぐって交渉に臨む王女、そして一つの条項が国々の命運を左右するペルシャに着想を得たDaryaの宮廷を描く。緻密に描き出された数々の文明を舞台に、王朝の争いと政治の陰謀、一人ひとりの切実な選択が、国境を越える壮大なドラマの中で交錯する。",
      ".pitch-actions a:first-child": "映像化権について相談する",
      ".pitch-actions a[download]": "企画書をダウンロード（英語版PDF）",
      ".season-format:nth-of-type(1)": "構想：全5シーズン、各8話、1話50～60分",
      ".season-summary": "第1シーズンの幕切れは、Maryaの艦隊が海に沈んでから30年後。水平線に新たな帆が姿を現す。まだ誰も上陸していない。第2シーズンでは時をさかのぼり、条約交渉と大陸での陰謀が絡み合う中、Maryaがいかに資金を調達し、艦隊を再建したかを描く。第3シーズンで艦隊は島に到着し、続く衝突で旧体制が崩壊する。構想中の第4、第5シーズンは、古代アナトリアと現代のトルコから着想を得ている。",
      ".shared-page-header h2": "出版権と映像化権については、権利者の承認を条件にご相談を承ります。",
      "#cast-0": "Greyhookと抵抗勢力",
      "#cast-1": "Mor Vallasとアウレリアの宮廷",
      "#cast-2": "ヴァルカンの岩峰",
      "#cast-3": "Maryaと艦隊",
      "#cast-4": "Daryaの王宮とその人々",
      "#cast-5": "双子",
      "#realm-0": "アウレリアの王都Mor Vallas",
      "#realm-1": "断崖の上のヴァルカンの城塞",
      "#realm-2": "Maryaの港湾王都Kaishō",
      "#realm-3": "Daryaの運河の都Mehrakan",
      "#realm-4": "Sarkathの帝都Sarkathar"
    },
    "zh-cn": {
      ".home-copy-frame > p:not(.hero-hook)": "在一座火山岛上，历史被人改写，王座之下深埋着无数秘密。铁匠Adrian虽有王室血统，却只想远离权力。然而，国王遭人暗杀，王国开始分崩离析，大陆上的另一个王国正准备重返这座岛屿。为了保护被统治者背叛的百姓，Adrian必须决定自己愿意走多远。",
      ".home-copy-frame .hero-hook": "三部小说已完稿，剧集计划共五季。一部关于权力、忠诚与生存代价的史诗。",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal 是一位以卡塔尔为家的巴勒斯坦裔英国作家。他深爱着卡塔尔，爱这里金色的沙丘、浩瀚的沙漠风光和宁静的大海。他也为自己传承的巴勒斯坦历史、传统、美食和丰富的文化深感自豪。",
      ".author-final-bio p:nth-child(2)": "他长期从事金融和企业管理工作，这段职业经历塑造了他对权力、制度以及人们如何作出决定的理解。",
      ".author-final-bio p:nth-child(3)": "写作之余，Mustafa 喜欢用微缩建筑营造一个个小世界，也爱在沙漠中露营。他对历史、手工技艺和不同文明的浓厚兴趣，赋予了笔下的世界更深的内涵。",
      ".adaptation-hero h2": "《The Caldera Throne》是一部面向成年读者的原创政治奇幻作品，从构思之初便着眼于五季精品电视剧的篇幅。",
      ".adaptation-hero p:nth-of-type(1)": "已经完稿的三部曲讲述了一个身不由己卷入王国覆灭的铁匠、一位为海上帝国的未来走上谈判桌的公主，以及以波斯为灵感的Darya宫廷，在那里，一条契约就能决定诸国的命运。故事横跨多个构思细腻的文明，将王朝纷争、政治阴谋与个人内心深处的抉择，交织成一部气势恢宏的跨国史诗。",
      ".pitch-actions a:first-child": "洽谈影视改编权",
      ".pitch-actions a[download]": "下载剧集企划书（英文 PDF）",
      ".season-format:nth-of-type(1)": "拟定规格：共5季，每季8集，每集50至60分钟",
      ".season-summary": "第一季收尾时，距Marya的舰队沉没已过了三十年。海平线上浮现出新的帆影，还没有人登岸。第二季回溯往事，讲述Marya如何在条约谈判和大陆上的种种阴谋中筹措资金，重建舰队。第三季，舰队抵达海岛，旧政权在随之而来的冲突中覆灭。规划中的第四季和第五季从古代安纳托利亚和现代土耳其汲取灵感。",
      ".shared-page-header h2": "出版及影视改编权均可洽谈，须经权利人批准。",
      "#cast-0": "Greyhook与抵抗力量",
      "#cast-1": "Mor Vallas与奥雷利亚宫廷",
      "#cast-2": "瓦尔坎峭壁",
      "#cast-3": "Marya与舰队",
      "#cast-4": "Darya与王室宫廷",
      "#cast-5": "双胞胎",
      "#realm-0": "奥雷利亚王都Mor Vallas",
      "#realm-1": "高踞峭壁的瓦尔坎要塞",
      "#realm-2": "Marya的海港王都Kaishō",
      "#realm-3": "Darya的运河之城Mehrakan",
      "#realm-4": "Sarkath帝都Sarkathar"
    },
    "hi": {
      ".home-copy-frame > p:not(.hero-hook)": "एक ज्वालामुखी द्वीप पर, जहाँ इतिहास फिर से लिखा गया है और सिंहासन दफ़न रहस्यों पर टिका है, राजवंश का रक्त लिए एक लोहार Adrian सत्ता से दूर रहना चाहता है। मगर एक राजा की हत्या होते ही उसका राज्य बिखरने लगता है और मुख्य भूभाग का एक राजघराना वापसी की तैयारी करता है। अपने ही शासकों से धोखा खाई प्रजा को बचाने के लिए Adrian को तय करना है कि वह किस हद तक जाएगा।",
      ".home-copy-frame .hero-hook": "तीन उपन्यास पूरे हो चुके हैं। पाँच सीज़न की योजना है। सत्ता, निष्ठा और जीवित रहने की क़ीमत की एक महागाथा।",
      ".author-final-bio p:nth-child(1)": "Mustafa EL Ahwal फ़िलिस्तीनी मूल के ब्रिटिश लेखक हैं और क़तर को अपना घर मानते हैं। उन्हें क़तर से, उसके सुनहरे रेत के टीलों, दूर-दूर तक फैले रेगिस्तानी नज़ारों और शांत समंदर से गहरा लगाव है। उन्हें अपनी फ़िलिस्तीनी विरासत, वहाँ के इतिहास, परंपराओं, खानपान और समृद्ध संस्कृति पर भी बहुत गर्व है।",
      ".author-final-bio p:nth-child(2)": "वित्त और कॉरपोरेट नेतृत्व के क्षेत्र में उनके लंबे अनुभव ने सत्ता, संस्थाओं और इंसानी फ़ैसलों के बारे में उनकी समझ को आकार दिया है।",
      ".author-final-bio p:nth-child(3)": "लेखन से फ़ुर्सत मिलने पर Mustafa वास्तुकला की लघु दुनिया रचते हैं और रेगिस्तान में डेरा डालना पसंद करते हैं। इतिहास, शिल्पकला और अलग-अलग सभ्यताओं के प्रति उनका आकर्षण उनके कथा-संसार को गहराई देता है।",
      ".adaptation-hero h2": "The Caldera Throne वयस्कों के लिए एक मौलिक राजनीतिक फ़ैंटेसी है, जिसकी परिकल्पना पाँच सीज़न की एक भव्य टेलीविज़न शृंखला के रूप में की गई है।",
      ".adaptation-hero p:nth-of-type(1)": "इस पूरी हो चुकी त्रयी में एक लोहार अनचाहे ही एक राज्य के पतन में उलझ जाता है, एक राजकुमारी समुद्री साम्राज्य के भविष्य पर बातचीत करती है और फ़ारस से प्रेरित Darya के दरबार में संधि की एक धारा कई राष्ट्रों का भाग्य तय कर सकती है। बारीकी से कल्पित अनेक सभ्यताओं में फैली इस गाथा में राजवंशों के संघर्ष, राजनीतिक षड्यंत्र और बेहद निजी फ़ैसले एक अंतरराष्ट्रीय महाकाव्य का विस्तार पाते हैं।",
      ".pitch-actions a:first-child": "स्क्रीन रूपांतरण के अधिकारों पर चर्चा करें",
      ".pitch-actions a[download]": "टीवी प्रस्ताव डाउनलोड करें (अंग्रेज़ी PDF)",
      ".season-format:nth-of-type(1)": "प्रस्तावित प्रारूप: 5 सीज़न, प्रति सीज़न 8 एपिसोड, प्रत्येक 50 से 60 मिनट",
      ".season-summary": "पहले सीज़न के अंत में Marya का बेड़ा डूबे तीस साल बीत चुके हैं। क्षितिज पर नए जहाज़ों के पाल दिखाई देते हैं, पर अभी कोई तट पर नहीं उतरा है। दूसरा सीज़न अतीत में लौटकर दिखाता है कि संधि की बातचीत और मुख्यभूमि पर चल रही साज़िशों के बीच Marya ने कैसे धन जुटाकर अपना बेड़ा फिर से खड़ा किया। तीसरे सीज़न में बेड़ा द्वीप पर पहुँचता है। इसके बाद होने वाले टकराव में पुरानी सत्ता का पतन हो जाता है। प्रस्तावित चौथे और पाँचवें सीज़न की प्रेरणा प्राचीन अनातोलिया और आधुनिक तुर्की से आती है।",
      ".shared-page-header h2": "प्रकाशन और स्क्रीन रूपांतरण के अधिकारों पर चर्चा की जा सकती है। ये अधिकार स्वामी की मंज़ूरी के अधीन हैं।",
      "#cast-0": "Greyhook और प्रतिरोध",
      "#cast-1": "Mor Vallas और ऑरेलिया का दरबार",
      "#cast-2": "वार्कन की चट्टानें",
      "#cast-3": "Marya और उसका बेड़ा",
      "#cast-4": "Darya और राजदरबार",
      "#cast-5": "जुड़वाँ भाई",
      "#realm-0": "ऑरेलिया की राजधानी Mor Vallas",
      "#realm-1": "ऊँची चट्टानों पर वार्कन का गढ़",
      "#realm-2": "Marya की बंदरगाह राजधानी Kaishō",
      "#realm-3": "Darya की नहरों का नगर Mehrakan",
      "#realm-4": "Sarkath की शाही राजधानी Sarkathar"
    }
  };

  for (const [code, copy] of Object.entries(visitorCopy)) {
    const { pages } = translations.languages[code];
    for (const [selector, text] of Object.entries(copy)) {
      const page = selector.startsWith(".home-") ? pages.index
        : selector.startsWith(".author-") ? pages.author
        : selector.startsWith("#cast-") ? pages.characters
        : selector === ".shared-page-header h2" ? pages.rights
        : pages.adaptation;
      const index = page.selectors.findIndex(entry => entry.selector === selector);
      const entry = { selector, text };
      if (index < 0) page.selectors.push(entry);
      else page.selectors[index] = entry;
    }
    pages.adaptation.selectors = pages.adaptation.selectors.filter(entry =>
      !/^(?:\.saga-overview|\.rights-positioning|\.season-format:nth-of-type\(2\))/.test(entry.selector)
    );
  }

  window.CALDERA_SITE_TRANSLATIONS = translations;
})();
