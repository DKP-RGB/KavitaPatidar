/* Kavita Patidar — Vedic Numerology data dictionaries
   Everything shown in the cell meanings, Prediction Search and predictive insights lives here,
   so new numbers, combinations and translations can be added without touching the logic.
   Each entry carries English (en) and Hindi (hi) text. */
(function (root) {
  var KP_DATA = {
    /* Chaldean letter values used for the Name Total */
    chaldean: { A:1, I:1, J:1, Q:1, Y:1, B:2, K:2, R:2, C:3, G:3, L:3, S:3, D:4, M:4, T:4, E:5, H:5, N:5, X:5, U:6, V:6, W:6, O:7, Z:7, F:8, P:8 },

    /* Planet that rules each number */
    planets: {
      1: { en: "Sun", hi: "सूर्य" }, 2: { en: "Moon", hi: "चंद्र" }, 3: { en: "Jupiter", hi: "बृहस्पति" },
      4: { en: "Rahu", hi: "राहु" }, 5: { en: "Mercury", hi: "बुध" }, 6: { en: "Venus", hi: "शुक्र" },
      7: { en: "Ketu", hi: "केतु" }, 8: { en: "Saturn", hi: "शनि" }, 9: { en: "Mars", hi: "मंगल" }
    },

    /* Grid types offered in the New User form. Behaviour flags live in numerology-core.js
       (GRID_TYPES); this is only the wording. Add a future type here + its flags there. */
    gridTypes: {
      vedic: {
        en: { label: "Vedic Grid", short: "Birth digits + Basic & Destiny placements", desc: "Birth-date digits (zeroes ignored) plus your Basic (Mulank) and Destiny (Bhagyank) numbers placed in their cells — added digits are circled." },
        hi: { label: "वैदिक ग्रिड", short: "जन्म अंक + मूलांक व भाग्यांक", desc: "जन्म तिथि के अंक (शून्य छोड़कर) और आपके मूलांक व भाग्यांक अंक — जोड़े गए अंक घेरे में दिखते हैं।" }
      },
      loshu: {
        en: { label: "Lo Shu Grid", short: "Birth-date digits only", desc: "Only the digits of the birth date (zeroes ignored) in the 3 × 3 square. Basic and Destiny highlight when those digits appear." },
        hi: { label: "लो शू ग्रिड", short: "केवल जन्म तिथि के अंक", desc: "केवल जन्म तिथि के अंक (शून्य छोड़कर)। मूलांक और भाग्यांक अंक उपस्थित होने पर हाईलाइट होते हैं।" }
      }
    },
    gridTypeOrder: ["vedic", "loshu"],

    /* Number meanings for the grid cells. base = single number, double = two repeats, triple = three or more */
    digits: {
      1: {
        en: {
          keywords: "Leadership · Sun · Confidence",
          base: [
            "Sun rules leadership, confidence and authority — you are meant to be seen and trusted to lead.",
            "Strong willpower: once you decide, you move with focus and courage.",
            "Loyal and straightforward, you say what you mean and expect the same honesty back.",
            "You enjoy recognition and rise when given responsibility.",
            "Warm and generous with the people you consider your own.",
            "Karma: authority must be used fairly; ego and one-upmanship invite friction.",
            "Career: leadership, administration, government, medicine, entrepreneurship or any front-facing role.",
            "You work best with independence — micro-management drains you.",
            "Emotional nature: proud and protective, slow to show hurt, quick to defend your dignity.",
            "Watch for impatience, stubbornness and wanting credit for everything.",
            "Health note: care for the heart, head and eyes, and protect your sleep.",
            "Luck opens when you trust your own judgment and act early."
          ],
          double: [
            "Double Sun doubles ambition and presence — people notice you quickly.",
            "Self-belief is strong, but pride and control can create friction with equals.",
            "You may take on more than needed; delegate and let others lead sometimes.",
            "Two careers, two responsibilities or two homes can run side by side.",
            "Balance the drive for recognition with quiet patience."
          ],
          triple: [
            "Triple 1 is intense solar energy: born to lead, lead with humility or burn out.",
            "Ego clashes are the main lesson; choose causes bigger than yourself.",
            "Health, rest and trusted advisers keep the power steady."
          ]
        },
        hi: {
          keywords: "नेतृत्व · सूर्य · आत्मविश्वास",
          base: [
            "सूर्य नेतृत्व, आत्मविश्वास और अधिकार का स्वामी है — आप आगे बढ़कर नेतृत्व करने के लिए बने हैं।",
            "दृढ़ इच्छाशक्ति: निर्णय लेने के बाद आप पूरे फोकस और साहस से आगे बढ़ते हैं।",
            "निष्ठावान और स्पष्टवादी — आप वही कहते हैं जो मन में है और दूसरों से भी वही ईमानदारी चाहते हैं।",
            "आपको पहचान और सम्मान पसंद है; ज़िम्मेदारी मिलने पर आप और निखरते हैं।",
            "अपने लोगों के प्रति उदार और गर्मजोशी भरे होते हैं।",
            "कर्म: अधिकार का सही उपयोग करें; अहंकार और श्रेष्ठता का भाव टकराव लाता है।",
            "करियर: नेतृत्व, प्रशासन, सरकारी सेवा, चिकित्सा, उद्यमिता या जन-सम्पर्क वाली भूमिकाएँ।",
            "स्वतंत्रता के साथ आप सबसे अच्छा काम करते हैं — अत्यधिक निगरानी आपको थका देती है।",
            "भावनात्मक स्वभाव: गर्वीले और रक्षात्मक; चोट जल्दी नहीं दिखाते, आत्मसम्मान बचाने में तेज़।",
            "अधीरता, हठ और हर श्रेय अपने नाम करने की चाह से बचें।",
            "स्वास्थ्य: हृदय, सिर और आँखों का ध्यान रखें तथा नींद पूरी करें।",
            "जब आप अपने निर्णय पर भरोसा करके समय पर कदम उठाते हैं, तो भाग्य साथ देता है।"
          ],
          double: [
            "दोहरा सूर्य (11) महत्वाकांक्षा और उपस्थिति को दोगुना करता है — लोग आपको जल्दी नोटिस करते हैं।",
            "आत्मविश्वास प्रबल होता है, पर अहंकार और नियंत्रण बराबरी वालों से टकराव पैदा कर सकता है।",
            "ज़रूरत से ज़्यादा ज़िम्मेदारी ले लेते हैं; कभी-कभी काम बाँटें और दूसरों को आगे बढ़ने दें।",
            "दो करियर, दो ज़िम्मेदारियाँ या दो घर साथ-साथ चल सकते हैं।",
            "पहचान की चाह और धैर्य के बीच संतुलन बनाए रखें।"
          ],
          triple: [
            "तीन या अधिक 1 तीव्र सौर ऊर्जा है — नेतृत्व के लिए जन्मे हैं, विनम्रता से नेतृत्व करें वरना थकान होगी।",
            "अहंकार का टकराव मुख्य सीख है; अपने से बड़े उद्देश्य चुनें।",
            "स्वास्थ्य, विश्राम और भरोसेमंद सलाहकार आपकी शक्ति बनाए रखते हैं।"
          ]
        }
      },
      2: {
        en: {
          keywords: "Sensitivity · Moon · Cooperation",
          base: [
            "Moon governs emotion, intuition and cooperation — you read people and rooms quickly.",
            "Gentle and caring, you prefer harmony over confrontation.",
            "Imagination and mood shape your decisions; your gut feeling is usually right.",
            "You thrive in partnership and feel unsettled when working completely alone.",
            "Karma: learn to hold boundaries; over-giving drains your energy.",
            "Career: counselling, care, food, water, travel, media, design or public-facing service.",
            "Emotional nature: sensitive and loyal, you notice moods before words.",
            "You may swing between high motivation and self-doubt; routine keeps you steady.",
            "Money comes steadily through people and trust rather than aggressive risk.",
            "Watch for moodiness, indecision and taking criticism too personally.",
            "Health note: hydration, sleep and a calm evening routine matter for you.",
            "Luck rises when you trust intuition but still check the facts."
          ],
          double: [
            "Double Moon makes sensitivity and imagination very strong.",
            "Relationships and family pull at your heart; avoid depending on approval.",
            "You can become the emotional anchor for a group — protect your energy.",
            "Moods pass quickly; step back before replying on a low day."
          ],
          triple: [
            "Triple 2 is deep lunar sensitivity — intuitive, caring and highly imaginative.",
            "You feel everything; grounding routines and boundaries are essential.",
            "Turn emotion into art, service or counselling, not overthinking."
          ]
        },
        hi: {
          keywords: "संवेदनशीलता · चंद्र · सहयोग",
          base: [
            "चंद्र भावनाओं, अंतर्ज्ञान और सहयोग का स्वामी है — आप लोगों और माहौल को जल्दी भाँप लेते हैं।",
            "कोमल और देखभाल करने वाले; आप टकराव से ज़्यादा सामंजस्य पसंद करते हैं।",
            "कल्पना और मनोदशा आपके निर्णयों को दिशा देती है; आपका अंतर्ज्ञान प्रायः सही होता है।",
            "साझेदारी में आप फलते-फूलते हैं; बिल्कुल अकेले काम करने में असहज महसूस करते हैं।",
            "कर्म: सीमाएँ तय करना सीखें; ज़रूरत से ज़्यादा देने से ऊर्जा क्षीण होती है।",
            "करियर: परामर्श, देखभाल, भोजन, जल, यात्रा, मीडिया, डिज़ाइन या जनसेवा।",
            "भावनात्मक स्वभाव: संवेदनशील और वफ़ादार; शब्दों से पहले मूड पहचान लेते हैं।",
            "उत्साह और आत्म-संशय के बीच उतार-चढ़ाव हो सकता है; दिनचर्या आपको स्थिर रखती है।",
            "धन लोगों और भरोसे के रास्ते स्थिर रूप से आता है, जोखिम भरे दाँव से नहीं।",
            "मनमौजीपन, निर्णय में झिझक और आलोचना को दिल से लगाने से बचें।",
            "स्वास्थ्य: पर्याप्त पानी, नींद और शांत शाम की दिनचर्या आपके लिए ज़रूरी है।",
            "अंतर्ज्ञान पर भरोसा करें पर तथ्य भी जाँचें — तभी भाग्य चमकता है।"
          ],
          double: [
            "दोहरा चंद्र (22) संवेदनशीलता और कल्पना को बहुत प्रबल बनाता है।",
            "रिश्ते और परिवार दिल के करीब रहते हैं; दूसरों की स्वीकृति पर निर्भरता से बचें।",
            "आप समूह के भावनात्मक सहारे बन सकते हैं — अपनी ऊर्जा की रक्षा करें।",
            "मूड जल्दी बदलते हैं; कम मूड वाले दिन जवाब देने से पहले रुकें।"
          ],
          triple: [
            "तीन या अधिक 2 गहरी चंद्र संवेदनशीलता है — कल्पनाशील, देखभाल करने वाले और संवेदनशील।",
            "आप सब कुछ महसूस करते हैं; ज़मीनी दिनचर्या और सीमाएँ अनिवार्य हैं।",
            "भावनाओं को कला, सेवा या परामर्श में बदलें, अति-सोच में नहीं।"
          ]
        }
      },
      3: {
        en: {
          keywords: "Wisdom · Jupiter · Growth",
          base: [
            "Jupiter rules wisdom, teaching and growth — you are a natural guide and adviser.",
            "Optimistic and broad-minded, you see the big picture where others see details.",
            "Knowledge and discipline sit at the heart of your luck.",
            "Karma: your advice must match your own actions; hypocrisy weakens your standing.",
            "Career: teaching, law, finance, consulting, management, publishing or advisory roles.",
            "You learn best by explaining ideas to other people.",
            "Emotional nature: generous and composed, you prefer respect to drama.",
            "Money grows through knowledge, mentors and long-term investing.",
            "Watch for over-optimism, stretched commitments and late-night eating.",
            "Luck opens through teachers, seniors and study."
          ],
          double: [
            "Double Jupiter amplifies wisdom and authority — you are heard when you speak.",
            "The risk is knowing a lot but doing little; act on what you teach.",
            "Wealth and respect come late but solidly if you stay disciplined.",
            "Avoid lecturing; let your example persuade people."
          ],
          triple: [
            "Triple 3 is strong Jupiter energy: an adviser and teacher by nature.",
            "Guard against self-righteousness and overpromising.",
            "Your word becomes your wealth — say only what you will do."
          ]
        },
        hi: {
          keywords: "ज्ञान · बृहस्पति · विकास",
          base: [
            "बृहस्पति ज्ञान, शिक्षा और विकास के स्वामी हैं — आप स्वाभाविक मार्गदर्शक और सलाहकार हैं।",
            "आशावादी और व्यापक सोच वाले; जहाँ दूसरे विवरण देखते हैं, आप बड़ा चित्र देखते हैं।",
            "ज्ञान और अनुशासन आपके भाग्य के केंद्र में हैं।",
            "कर्म: आपकी सलाह और आपके कर्म एक जैसे हों; दोगुना व्यवहार आपकी साख घटाता है।",
            "करियर: शिक्षण, विधि, वित्त, परामर्श, प्रबंधन, प्रकाशन या सलाहकारी भूमिकाएँ।",
            "दूसरों को समझाकर आप स्वयं सबसे अच्छा सीखते हैं।",
            "भावनात्मक स्वभाव: उदार और संयमित; आप नाटक से ज़्यादा सम्मान पसंद करते हैं।",
            "धन ज्ञान, गुरुजनों और दीर्घकालिक निवेश से बढ़ता है।",
            "अति-आशावाद, ज़्यादा वादे और देर रात के खान-पान से बचें।",
            "भाग्य शिक्षकों, वरिष्ठों और अध्ययन के रास्ते खुलता है।"
          ],
          double: [
            "दोहरा बृहस्पति (33) ज्ञान और प्रभाव को बढ़ाता है — जब आप बोलते हैं, लोग सुनते हैं।",
            "जोखिम यह है कि आप बहुत जानते हैं पर करते कम हैं; जो सिखाते हैं उसे जिएँ।",
            "धन और सम्मान देर से आते हैं पर अनुशासन के साथ मज़बूती से टिकते हैं।",
            "उपदेश देने से बचें; अपने उदाहरण से लोगों को प्रभावित करें।"
          ],
          triple: [
            "तीन या अधिक 3 प्रबल गुरु ऊर्जा है — आप स्वभाव से शिक्षक और सलाहकार हैं।",
            "अहंकार और खोखले वादों से बचें।",
            "आपका वचन ही आपका धन है — वही कहें जो निभा सकें।"
          ]
        }
      },
      4: {
        en: {
          keywords: "Change · Rahu · Innovation",
          base: [
            "Rahu brings sudden change, unconventional thinking and hard work.",
            "You question old rules and often find smarter, faster routes.",
            "Karma: shortcuts can backfire; keep your ethics clear.",
            "Career: technology, research, media, foreign trade, aviation, politics or startups.",
            "You are at your best in uncertain, fast-moving situations.",
            "Emotional nature: restless and intense, you need mental stimulation to feel alive.",
            "Money can come in sudden jumps — keep reserves for equally sudden dips.",
            "You may feel misunderstood; explain your unusual ideas simply.",
            "Watch for anxiety, obsession, overthinking and changing plans too often.",
            "Health note: the nervous system and sleep need regular downtime.",
            "Luck arrives when you combine bold ideas with solid follow-through."
          ],
          double: [
            "Double Rahu multiplies restlessness and ambition — big swings are likely.",
            "You can master technology or foreign systems faster than others.",
            "Grounding routines and one trusted critic keep you from false steps.",
            "Avoid shortcuts; verify facts before betting on a sudden idea."
          ],
          triple: [
            "Triple 4 is intense Rahu energy: a reformer and disruptor.",
            "Anxiety and obsession are the main hurdles; meditation helps.",
            "Use innovation for service and results follow."
          ]
        },
        hi: {
          keywords: "बदलाव · राहु · नवाचार",
          base: [
            "राहु अचानक बदलाव, अपरंपरागत सोच और कठिन परिश्रम देता है।",
            "आप पुराने नियमों पर सवाल उठाते हैं और अक्सर तेज़ व स्मार्ट रास्ते खोज लेते हैं।",
            "कर्म: शॉर्टकट भारी पड़ सकते हैं; अपनी नैतिकता साफ़ रखें।",
            "करियर: तकनीक, शोध, मीडिया, विदेशी व्यापार, विमानन, राजनीति या स्टार्टअप।",
            "अनिश्चित और तेज़ी से बदलती परिस्थितियों में आप सबसे बेहतर काम करते हैं।",
            "भावनात्मक स्वभाव: बेचैन और तीव्र; मानसिक उत्तेजना के बिना आप ऊब जाते हैं।",
            "धन अचानक छलांग लगाकर आ सकता है — उतनी ही तेज़ गिरावट के लिए बचत रखें।",
            "आपको गलत समझा जा सकता है; अपने अनोखे विचार सरल शब्दों में समझाएँ।",
            "चिंता, जुनून, अति-सोच और बार-बार योजना बदलने से बचें।",
            "स्वास्थ्य: तंत्रिका तंत्र और नींद के लिए नियमित विश्राम ज़रूरी है।",
            "जब साहसी विचारों के साथ ठोस क्रियान्वयन जुड़ता है, तब भाग्य साथ देता है।"
          ],
          double: [
            "दोहरा राहु (44) बेचैनी और महत्वाकांक्षा को कई गुना करता है — बड़े उतार-चढ़ाव संभव हैं।",
            "आप तकनीक या विदेशी व्यवस्थाओं को दूसरों से जल्दी सीख लेते हैं।",
            "जीवनशैली में स्थिरता और एक भरोसेमंद आलोचक आपको गलत कदम से बचाते हैं।",
            "शॉर्टकट से बचें; अचानक आए विचार पर दाँव लगाने से पहले तथ्य जाँचें।"
          ],
          triple: [
            "तीन या अधिक 4 तीव्र राहु ऊर्जा है — आप सुधारक और बदलाव लाने वाले हैं।",
            "चिंता और जुनून मुख्य बाधाएँ हैं; ध्यान और साधना मदद करती है।",
            "नवाचार को सेवा से जोड़ें, परिणाम अपने आप आएँगे।"
          ]
        }
      },
      5: {
        en: {
          keywords: "Communication · Mercury · Business",
          base: [
            "Mercury rules communication, business and quick thinking.",
            "You talk, write and negotiate well; ideas come faster than most can follow.",
            "Adaptable and curious, you enjoy variety and dislike long routines.",
            "Karma: keep promises and contracts clear; clever talk must be backed by delivery.",
            "Career: business, sales, marketing, media, trading, teaching, accounts or tech.",
            "You earn through networks and information.",
            "Emotional nature: cheerful and social, though you can rationalise feelings.",
            "You handle change better than others; travel and variety energise you.",
            "Watch for restlessness, overcommitting and starting more than you finish.",
            "Health note: nerves, digestion and screen breaks need attention.",
            "Luck arrives through communication and timely decisions."
          ],
          double: [
            "Double Mercury sharpens intellect and speech — a strong trader and communicator.",
            "The risk is saying too much or changing decisions too fast.",
            "Multiple incomes or projects suit you; keep a simple system to finish them.",
            "Slow down on contracts and listen fully before replying."
          ],
          triple: [
            "Triple 5 is brilliant, rapid Mercury energy — versatile and persuasive.",
            "Scattered focus is the main challenge; finish one thing before the next.",
            "Use words to build trust, not just to win arguments."
          ]
        },
        hi: {
          keywords: "संवाद · बुध · व्यापार",
          base: [
            "बुध संवाद, व्यापार और तेज़ सोच का स्वामी है।",
            "आप अच्छा बोलते, लिखते और मोल-भाव करते हैं; विचार दूसरों की समझ से पहले दौड़ते हैं।",
            "अनुकूलनशील और जिज्ञासु — आप विविधता पसंद करते हैं और लंबी एकरसता नहीं सुहाती।",
            "कर्म: वचन और अनुबंध स्पष्ट रखें; चतुर बातों के पीछे ठोस काम होना चाहिए।",
            "करियर: व्यापार, बिक्री, विपणन, मीडिया, ट्रेडिंग, शिक्षण, लेखा या तकनीक।",
            "आपका धन नेटवर्क और सूचना से आता है।",
            "भावनात्मक स्वभाव: प्रसन्नचित्त और मिलनसार, पर भावनाओं को तर्क से समझाने लगते हैं।",
            "बदलाव आप दूसरों से बेहतर संभालते हैं; यात्रा और विविधता आपको ऊर्जा देती है।",
            "बेचैनी, ज़्यादा वादे और शुरू करके अधूरा छोड़ने से बचें।",
            "स्वास्थ्य: तंत्रिका, पाचन और स्क्रीन से ब्रेक ज़रूरी है।",
            "भाग्य संवाद और सही समय पर लिए निर्णयों से खुलता है।"
          ],
          double: [
            "दोहरा बुध (55) बुद्धि और वाणी को तेज़ करता है — आप मज़बूत व्यापारी और वक्ता बनते हैं।",
            "जोखिम है ज़्यादा बोलना या निर्णय बहुत जल्दी बदल देना।",
            "कई आय-स्रोत या परियोजनाएँ आपके अनुकूल हैं; उन्हें पूरा करने की सरल व्यवस्था बनाएँ।",
            "अनुबंधों में जल्दबाज़ी न करें और जवाब देने से पहले पूरा सुनें।"
          ],
          triple: [
            "तीन या अधिक 5 तीव्र बुध ऊर्जा है — बहुमुखी और प्रभावशाली।",
            "बिखरा हुआ ध्यान मुख्य चुनौती है; अगला काम शुरू करने से पहले पिछला पूरा करें।",
            "शब्दों का उपयोग बहस जीतने के लिए नहीं, भरोसा बनाने के लिए करें।"
          ]
        }
      },
      6: {
        en: {
          keywords: "Love · Venus · Comfort",
          base: [
            "Venus rules love, beauty, comfort and the arts.",
            "You have an eye for style, harmony and good living.",
            "People feel at ease around you; diplomacy is second nature.",
            "Karma: keep relationships honest; indulgence and avoiding hard talks cause pain.",
            "Career: design, arts, hospitality, beauty, luxury, entertainment, teaching or family business.",
            "You work best in a pleasant environment and value appreciation.",
            "Emotional nature: warm and romantic, you need affection and security.",
            "Money flows to you through creativity, taste and relationships.",
            "Watch for over-indulgence, procrastination and spending on comfort.",
            "Health note: sugar, rich food and late nights affect you quickly.",
            "Luck rises when you commit to your craft and to your promises."
          ],
          double: [
            "Double Venus strengthens charm, creativity and attraction.",
            "Indulgence and luxury spending can rise; set a budget and keep to it.",
            "You may carry family responsibilities; balance giving with self-care.",
            "Art, design or performance can become a serious source of income."
          ],
          triple: [
            "Triple 6 is abundant Venus energy — artistic, loving and refined.",
            "Comfort can turn into complacency; keep your goals in front of you.",
            "Use your charm for commitment and service."
          ]
        },
        hi: {
          keywords: "प्रेम · शुक्र · सुख",
          base: [
            "शुक्र प्रेम, सौंदर्य, सुख-सुविधा और कलाओं का स्वामी है।",
            "आपमें शैली, सामंजस्य और सुंदर जीवनशैली की समझ है।",
            "लोग आपके आसपास सहज महसूस करते हैं; कूटनीति आपके स्वभाव में है।",
            "कर्म: रिश्तों में ईमानदारी रखें; भोग-विलास और कठिन बातों से बचना दुख देता है।",
            "करियर: डिज़ाइन, कला, आतिथ्य, सौंदर्य, विलासिता, मनोरंजन, शिक्षण या पारिवारिक व्यवसाय।",
            "सुखद माहौल में आप सबसे अच्छा काम करते हैं और सराहना को महत्व देते हैं।",
            "भावनात्मक स्वभाव: गर्मजोशी भरे और रोमांटिक; आपको स्नेह और सुरक्षा चाहिए।",
            "धन रचनात्मकता, रुचि और संबंधों के रास्ते आता है।",
            "अति-भोग, टालमटोल और सुख-सुविधाओं पर खर्च से सावधान रहें।",
            "स्वास्थ्य: चीनी, भारी भोजन और देर रात जल्दी असर करते हैं।",
            "जब आप अपने हुनर और वचन के प्रति प्रतिबद्ध होते हैं, भाग्य ऊपर उठता है।"
          ],
          double: [
            "दोहरा शुक्र (66) आकर्षण, रचनात्मकता और लोकप्रियता को बढ़ाता है।",
            "भोग-विलास और फ़िज़ूलखर्ची बढ़ सकती है; बजट तय करें और उस पर टिके रहें।",
            "परिवार की ज़िम्मेदारियाँ आप पर आ सकती हैं; देने के साथ अपनी देखभाल भी करें।",
            "कला, डिज़ाइन या प्रस्तुति आय का गंभीर स्रोत बन सकते हैं।"
          ],
          triple: [
            "तीन या अधिक 6 विपुल शुक्र ऊर्जा है — कलात्मक, प्रेममय और परिष्कृत।",
            "सुख-सुविधा आलस्य बन सकती है; लक्ष्यों को सामने रखें।",
            "अपने आकर्षण को प्रतिबद्धता और सेवा में लगाएँ।"
          ]
        }
      },
      7: {
        en: {
          keywords: "Insight · Ketu · Research",
          base: [
            "Ketu brings spirituality, research and inner insight.",
            "You think deeply and often know things without being able to explain how.",
            "Detached and private, you need quiet time to recharge.",
            "Karma: trust your intuition but stay connected to the people who matter.",
            "Career: research, spirituality, healing, analytics, philosophy, writing or niche expertise.",
            "You excel when you go deep into one subject instead of many.",
            "Emotional nature: calm on the surface, intense within; you process feelings privately.",
            "Money is steady rather than flashy; you value freedom over display.",
            "Watch for isolation, self-doubt and sudden loss of interest.",
            "Health note: sleep, anxiety and unusual symptoms deserve proper checks.",
            "Luck opens through mentors, intuition and specialised knowledge."
          ],
          double: [
            "Double Ketu deepens intuition and research ability.",
            "Detachment can become distance from family; make time to connect.",
            "You may feel like an outsider until you find your niche.",
            "Ground spiritual insight in daily routines and practical work."
          ],
          triple: [
            "Triple 7 is intense Ketu energy — a mystic, researcher or specialist.",
            "Isolation is the biggest risk; share what you discover.",
            "Keep one foot in the world while exploring the unseen."
          ]
        },
        hi: {
          keywords: "अंतर्दृष्टि · केतु · शोध",
          base: [
            "केतु आध्यात्मिकता, शोध और आंतरिक अंतर्दृष्टि देता है।",
            "आप गहराई से सोचते हैं और अक्सर बिना कारण बताए सही जान लेते हैं।",
            "विरक्त और एकांतप्रिय — ऊर्जा भरने के लिए आपको शांत समय चाहिए।",
            "कर्म: अंतर्ज्ञान पर भरोसा करें पर अपनों से जुड़े भी रहें।",
            "करियर: शोध, आध्यात्मिकता, चिकित्सा, विश्लेषण, दर्शन, लेखन या विशेषज्ञता वाला क्षेत्र।",
            "कई विषयों के बजाय एक विषय में गहराई तक जाने पर आप चमकते हैं।",
            "भावनात्मक स्वभाव: ऊपर से शांत, भीतर से तीव्र; भावनाएँ भीतर ही सुलझाते हैं।",
            "धन स्थिर रहता है, दिखावटी नहीं; आप दिखावे से ज़्यादा स्वतंत्रता को महत्व देते हैं।",
            "एकांत, आत्म-संशय और अचानक रुचि खोने से बचें।",
            "स्वास्थ्य: नींद, चिंता और असामान्य लक्षणों की समय पर जाँच कराएँ।",
            "भाग्य गुरुजनों, अंतर्ज्ञान और विशेष ज्ञान से खुलता है।"
          ],
          double: [
            "दोहरा केतु (77) अंतर्ज्ञान और शोध क्षमता को गहरा करता है।",
            "विरक्ति परिवार से दूरी बन सकती है; मिलने-जुलने के लिए समय निकालें।",
            "जब तक अपना क्षेत्र नहीं मिलता, आप स्वयं को बाहरी महसूस कर सकते हैं।",
            "आध्यात्मिक समझ को दैनिक दिनचर्या और व्यावहारिक काम से जोड़ें।"
          ],
          triple: [
            "तीन या अधिक 7 तीव्र केतु ऊर्जा है — आप रहस्यवादी, शोधकर्ता या विशेषज्ञ हैं।",
            "एकांत सबसे बड़ा जोखिम है; अपनी खोजें दूसरों से साझा करें।",
            "अदृश्य को खोजते हुए भी दुनिया से जुड़े रहें।"
          ]
        }
      },
      8: {
        en: {
          keywords: "Karma · Saturn · Discipline",
          base: [
            "Shani governs money, hard work and the results of karma — success is delayed but not denied.",
            "You are practical, disciplined and built for long games.",
            "Karma: shortcuts and unfair means cost you more than they give.",
            "Career: administration, law, real estate, mining, engineering, finance, industry or public service.",
            "Delay is a teacher — every setback sharpens your strategy.",
            "Emotional nature: reserved and self-reliant; you carry responsibility quietly.",
            "You may feel alone or misunderstood because few match your work ethic.",
            "Deeply just: you cannot tolerate unfairness, especially to the weak.",
            "Devoted and sincere in relationships, though slow to open up.",
            "Watch for overwork, pessimism and holding on to regret.",
            "Health note: joints, teeth, nerves and exhaustion need regular care.",
            "Luck matures with age; your best decades come through consistency."
          ],
          double: [
            "Double Saturn intensifies duty and endurance — a heavy load carried well.",
            "Financial discipline and delayed rewards become central themes.",
            "Avoid stubbornness and carrying other people's burdens.",
            "Consistency in one field turns delays into lasting authority."
          ],
          triple: [
            "Triple 8 is powerful Saturn energy: a builder of institutions.",
            "Watch for pessimism, isolation and overwork.",
            "Service to others lightens the weight."
          ]
        },
        hi: {
          keywords: "कर्म · शनि · अनुशासन",
          base: [
            "शनि धन, कठिन परिश्रम और कर्म के फल के स्वामी हैं — सफलता विलंब से मिलती है, नकारी नहीं जाती।",
            "आप व्यावहारिक, अनुशासित और लंबी लड़ाई के लिए बने हैं।",
            "कर्म: शॉर्टकट और अनुचित रास्ते जितना देते हैं उससे ज़्यादा छीन लेते हैं।",
            "करियर: प्रशासन, विधि, रियल एस्टेट, खनन, इंजीनियरिंग, वित्त, उद्योग या लोक सेवा।",
            "देरी आपकी शिक्षिका है — हर झटका आपकी रणनीति को और पैना करता है।",
            "भावनात्मक स्वभाव: संयमित और आत्मनिर्भर; आप ज़िम्मेदारी चुपचाप उठाते हैं।",
            "कम लोग आपके जैसा परिश्रम करते हैं, इसलिए कभी अकेला या न समझा हुआ महसूस होता है।",
            "गहरी न्यायप्रियता: अन्याय सहन नहीं होता, विशेषकर कमज़ोर के प्रति।",
            "रिश्तों में समर्पित और सच्चे, पर मन खोलने में समय लेते हैं।",
            "अति-परिश्रम, निराशा और पुराने पछतावे से चिपके रहने से बचें।",
            "स्वास्थ्य: जोड़, दाँत, तंत्रिका और थकान का नियमित ध्यान रखें।",
            "भाग्य उम्र के साथ निखरता है; निरंतरता से आपके सबसे अच्छे दशक बनते हैं।"
          ],
          double: [
            "दोहरा शनि (88) कर्तव्य और सहनशीलता को तीव्र करता है — भारी ज़िम्मेदारी अच्छे से उठाते हैं।",
            "आर्थिक अनुशासन और विलंबित फल मुख्य विषय बनते हैं।",
            "हठ और दूसरों का बोझ उठाने से बचें।",
            "एक क्षेत्र में निरंतरता देरी को स्थायी प्रतिष्ठा में बदल देती है।"
          ],
          triple: [
            "तीन या अधिक 8 प्रबल शनि ऊर्जा है — आप संस्थान बनाने वाले हैं।",
            "निराशा, एकांत और अति-परिश्रम से सावधान रहें।",
            "दूसरों की सेवा आपका बोझ हल्का करती है।"
          ]
        }
      },
      9: {
        en: {
          keywords: "Energy · Mars · Courage",
          base: [
            "Mars rules energy, courage and action.",
            "You act decisively and are at your best when the stakes are high.",
            "Bold and competitive, you protect your people fiercely.",
            "Karma: control anger and force; aggression destroys what patience could win.",
            "Career: defence, sports, engineering, surgery, real estate, construction, sales or entrepreneurship.",
            "You are a finisher — you like projects you can push over the line.",
            "Emotional nature: warm and passionate, quick to react and quick to forgive.",
            "Money comes through action, initiative and courage.",
            "Watch for impatience, conflict and burnout from pushing too hard.",
            "Health note: heat, inflammation, injuries and blood pressure need minding.",
            "Luck favours you when you start early and keep moving."
          ],
          double: [
            "Double Mars doubles drive and courage — a natural fighter and finisher.",
            "Conflict can escalate fast; pause before firing back.",
            "Sports, startups or uniformed services suit your energy.",
            "Channel extra energy into training and building, not arguments."
          ],
          triple: [
            "Triple 9 is fierce Mars energy — fearless, ambitious and protective.",
            "Anger is the fire that can build or burn; choose wisely.",
            "Serve a cause larger than yourself and your energy becomes unstoppable."
          ]
        },
        hi: {
          keywords: "ऊर्जा · मंगल · साहस",
          base: [
            "मंगल ऊर्जा, साहस और कर्म का स्वामी है।",
            "आप निर्णायक रूप से कार्य करते हैं और दाँव ऊँचा होने पर सबसे बेहतर प्रदर्शन करते हैं।",
            "साहसी और प्रतिस्पर्धी — आप अपनों की रक्षा दृढ़ता से करते हैं।",
            "कर्म: क्रोध और बल का संयम रखें; आवेश उसे नष्ट कर देता है जिसे धैर्य जीत सकता था।",
            "करियर: रक्षा, खेल, इंजीनियरिंग, सर्जरी, रियल एस्टेट, निर्माण, बिक्री या उद्यमिता।",
            "आप काम पूरा करने वाले हैं — जिस परियोजना को अंत तक पहुँचाया जा सके, वही आपको भाती है।",
            "भावनात्मक स्वभाव: उत्साही और जुनूनी; जल्दी भड़कते हैं और जल्दी क्षमा भी कर देते हैं।",
            "धन कर्म, पहल और साहस से आता है।",
            "अधीरता, टकराव और अत्यधिक दबाव से थकान से बचें।",
            "स्वास्थ्य: गर्मी, सूजन, चोट और रक्तचाप पर ध्यान दें।",
            "जब आप जल्दी शुरुआत करके लगातार आगे बढ़ते हैं, भाग्य आपके साथ होता है।"
          ],
          double: [
            "दोहरा मंगल (99) ऊर्जा और साहस को दोगुना करता है — आप स्वाभाविक योद्धा और काम पूरा करने वाले हैं।",
            "टकराव जल्दी बढ़ सकता है; पलटकर जवाब देने से पहले रुकें।",
            "खेल, स्टार्टअप या सुरक्षा सेवाएँ आपकी ऊर्जा के अनुकूल हैं।",
            "अतिरिक्त ऊर्जा को बहस में नहीं, प्रशिक्षण और निर्माण में लगाएँ।"
          ],
          triple: [
            "तीन या अधिक 9 प्रचंड मंगल ऊर्जा है — निडर, महत्वाकांक्षी और रक्षक।",
            "क्रोध वह आग है जो बना भी सकती है और जला भी सकती है; सोच-समझकर चुनें।",
            "अपने से बड़े उद्देश्य की सेवा करें, आपकी ऊर्जा अजेय हो जाएगी।"
          ]
        }
      }
    },
    predictions: [
      {
        digits: "6 7 5",
        en: { title: "6 7 5 Emotional Plane", bullets: [
          "Numbers of luxury, comfort and refined taste.",
          "Number of luck and money — Venus (6), Ketu (7) and Mercury (5) together attract gains.",
          "The next level of luxury opens when these numbers are pure and repeated.",
          "Good social status and a pleasant, attractive personality.",
          "Brings luxury and a positive effect on life — self-earned or through family support.",
          "Good confidence in artistic and creative expression.",
          "Success in business through contacts, communication and good taste.",
          "Emotional balance improves when you avoid show-off and impulse spending."
        ] },
        hi: { title: "6 7 5 भावनात्मक तल (Emotional Plane)", bullets: [
          "विलासिता, सुख-सुविधा और परिष्कृत रुचि के अंक।",
          "भाग्य और धन के अंक — शुक्र (6), केतु (7) और बुध (5) का संयोग लाभ आकर्षित करता है।",
          "जब ये अंक शुद्ध और दोहराए हुए हों, तो सुख-सुविधा अगले स्तर पर पहुँचती है।",
          "अच्छा सामाजिक स्तर और आकर्षक, सुखद व्यक्तित्व।",
          "जीवन पर सुखद और सकारात्मक प्रभाव — स्वयं अर्जित या परिवार के सहयोग से।",
          "कला और रचनात्मक अभिव्यक्ति में अच्छा आत्मविश्वास।",
          "संपर्क, संवाद और अच्छी रुचि से व्यापार में सफलता।",
          "दिखावे और आवेगी खर्च से बचें, तो भावनात्मक संतुलन बेहतर रहता है।"
        ] }
      },
      {
        digits: "4 9 2",
        en: { title: "4 9 2 Thought Plane", bullets: [
          "4 (Rahu), 9 (Mars) and 2 (Moon) together form the plane of thought and planning.",
          "Strong analytical mind that likes to understand a problem before acting.",
          "Ideas arrive fast; writing plans down turns them into results.",
          "Moon's intuition softens Mars's force, giving thoughtful courage.",
          "Can overthink or postpone decisions when the plan is not perfect.",
          "Good for research, strategy, design, law and advisory work.",
          "Sleep and mental rest are important — a busy mind needs a switch-off routine."
        ] },
        hi: { title: "4 9 2 विचार तल (Thought Plane)", bullets: [
          "4 (राहु), 9 (मंगल) और 2 (चंद्र) मिलकर विचार और योजना का तल बनाते हैं।",
          "मज़बूत विश्लेषणात्मक बुद्धि — काम शुरू करने से पहले समस्या को समझना पसंद।",
          "विचार तेज़ी से आते हैं; योजना लिख लेने पर वे परिणाम बनते हैं।",
          "चंद्र की अंतर्ज्ञान मंगल के बल को सौम्य बनाती है — विचारपूर्ण साहस।",
          "योजना पूर्ण न होने तक अति-सोच या निर्णय टालने की प्रवृत्ति।",
          "शोध, रणनीति, डिज़ाइन, विधि और सलाहकारी कार्य के लिए उपयुक्त।",
          "नींद और मानसिक विश्राम ज़रूरी — व्यस्त मन को बंद करने की आदत बनाएँ।"
        ] }
      },
      {
        digits: "3 5 7",
        en: { title: "3 5 7 Will Plane", bullets: [
          "3 (Jupiter), 5 (Mercury) and 7 (Ketu) form the plane of will and determination.",
          "You combine wisdom, smart communication and inner conviction to stay on course.",
          "Strong self-belief — once convinced, you rarely give up.",
          "Ketu adds detachment, so you can walk away when a goal loses meaning.",
          "Good for teaching, advising, writing and knowledge-based business.",
          "Watch for stubbornness and defending an idea just because it is yours.",
          "Balance willpower with rest; mental fatigue is the main enemy."
        ] },
        hi: { title: "3 5 7 संकल्प तल (Will Plane)", bullets: [
          "3 (बृहस्पति), 5 (बुध) और 7 (केतु) संकल्प और दृढ़ता का तल बनाते हैं।",
          "ज्ञान, चतुर संवाद और आंतरिक विश्वास के सहारे आप अपने रास्ते पर टिके रहते हैं।",
          "दृढ़ आत्मविश्वास — एक बार निश्चय हो जाए तो आप हार मानकर पीछे नहीं हटते।",
          "केतु की विरक्ति उद्देश्य खोने पर आपको सहज ही आगे बढ़ने देती है।",
          "शिक्षण, परामर्श, लेखन और ज्ञान आधारित व्यापार के लिए उपयुक्त।",
          "हठ और अपने विचार को हर हाल में सही साबित करने से बचें।",
          "इच्छाशक्ति के साथ विश्राम भी रखें; मानसिक थकान मुख्य शत्रु है।"
        ] }
      },
      {
        digits: "8 1 6",
        en: { title: "8 1 6 Action Plane", bullets: [
          "8 (Saturn), 1 (Sun) and 6 (Venus) form the plane of action and execution.",
          "You turn plans into reality through discipline, authority and charm.",
          "Strong work ethic — results come after steady effort, not overnight.",
          "You lead from the front and attract cooperation naturally.",
          "Good for business, management, property, design and public-facing work.",
          "Watch for ego clashes with seniors and taking on every burden yourself.",
          "Rewards grow with age and consistency."
        ] },
        hi: { title: "8 1 6 कर्म तल (Action Plane)", bullets: [
          "8 (शनि), 1 (सूर्य) और 6 (शुक्र) कर्म और क्रियान्वयन का तल बनाते हैं।",
          "अनुशासन, अधिकार और आकर्षण से आप योजनाओं को वास्तविकता बनाते हैं।",
          "मज़बूत कार्यनिष्ठा — परिणाम रातों-रात नहीं, निरंतर परिश्रम से मिलते हैं।",
          "आप स्वयं आगे बढ़कर नेतृत्व करते हैं और लोग स्वाभाविक रूप से साथ देते हैं।",
          "व्यापार, प्रबंधन, संपत्ति, डिज़ाइन और जन-सम्पर्क वाले काम के लिए उपयुक्त।",
          "वरिष्ठों से अहंकार का टकराव और हर बोझ खुद उठाने से बचें।",
          "उम्र और निरंतरता के साथ फल बढ़ते जाते हैं।"
        ] }
      },
      {
        digits: "2 5 8",
        en: { title: "2 5 8 Golden Plane", bullets: [
          "2 (Moon), 5 (Mercury) and 8 (Saturn) together form the Golden Plane of wealth and balance.",
          "Intuition (2), smart communication (5) and discipline (8) combine to build steady money.",
          "Good sense of timing — you sense when to speak, wait and act.",
          "Relationships and networks become a source of income.",
          "Suitable for trade, finance, advisory work, media and any people-facing business.",
          "Emotional decisions can disturb money matters; check numbers before investing.",
          "Long-term wealth builds through patience and reinvestment."
        ] },
        hi: { title: "2 5 8 स्वर्ण तल (Golden Plane)", bullets: [
          "2 (चंद्र), 5 (बुध) और 8 (शनि) मिलकर धन और संतुलन का स्वर्ण तल बनाते हैं।",
          "अंतर्ज्ञान (2), चतुर संवाद (5) और अनुशासन (8) मिलकर स्थिर धन खड़ा करते हैं।",
          "सही समय की समझ — कब बोलना, कब रुकना और कब कार्य करना है, आप जल्दी समझते हैं।",
          "रिश्ते और नेटवर्क आय का स्रोत बनते हैं।",
          "व्यापार, वित्त, परामर्श, मीडिया और जन-सम्पर्क वाले व्यवसाय के लिए उपयुक्त।",
          "भावनाओं में लिए निर्णय धन के मामलों को बिगाड़ सकते हैं; निवेश से पहले आँकड़े जाँचें।",
          "धैर्य और पुनर्निवेश से दीर्घकालिक संपत्ति बनती है।"
        ] }
      },
      {
        digits: "4 3 8",
        en: { title: "4 3 8 Success Plane", bullets: [
          "4 (Rahu), 3 (Jupiter) and 8 (Saturn) form the Success Plane: thought, wisdom and action in a line.",
          "Unconventional ideas (4) guided by sound knowledge (3) reach solid execution (8).",
          "You are a strategic builder — success comes later than others but lasts longer.",
          "Good for entrepreneurship, technology, consulting, law and large projects.",
          "Setbacks work as course correction; do not abandon a sound plan too early.",
          "Maintain ethics — shortcuts break this plane's momentum.",
          "Choose mentors and partners who respect your long-term vision."
        ] },
        hi: { title: "4 3 8 सफलता तल (Success Plane)", bullets: [
          "4 (राहु), 3 (बृहस्पति) और 8 (शनि) सफलता तल बनाते हैं: विचार, ज्ञान और कर्म एक सीध में।",
          "अपरंपरागत विचार (4) सही ज्ञान (3) के मार्गदर्शन में ठोस क्रियान्वयन (8) तक पहुँचते हैं।",
          "आप रणनीतिक निर्माता हैं — सफलता दूसरों से देर से आती है पर लंबे समय तक टिकती है।",
          "उद्यमिता, तकनीक, परामर्श, विधि और बड़ी परियोजनाओं के लिए उपयुक्त।",
          "झटके दिशा-सुधार का काम करते हैं; सही योजना को बहुत जल्दी न छोड़ें।",
          "नैतिकता बनाए रखें — शॉर्टकट इस तल की गति तोड़ देते हैं।",
          "ऐसे गुरु और साथी चुनें जो आपकी दूरदर्शी सोच का सम्मान करें।"
        ] }
      },
      {
        digits: "4 5 6",
        en: { title: "4 5 6 Prosperity Plane", bullets: [
          "4 (Rahu), 5 (Mercury) and 6 (Venus) form the Prosperity Plane of comfort and material gain.",
          "Creative business sense: you spot trends early and know how to present them.",
          "Attracts income from trade, media, design, luxury goods and entertainment.",
          "Good negotiation skills and a wide network of useful contacts.",
          "Watch for overspending and chasing quick profits.",
          "Family and home become sources of stability as income grows.",
          "Balance ambition with gratitude; contentment keeps prosperity steady."
        ] },
        hi: { title: "4 5 6 समृद्धि तल (Prosperity Plane)", bullets: [
          "4 (राहु), 5 (बुध) और 6 (शुक्र) सुख और भौतिक लाभ का समृद्धि तल बनाते हैं।",
          "रचनात्मक व्यावसायिक समझ — आप रुझान जल्दी पहचानते हैं और उन्हें प्रस्तुत करना जानते हैं।",
          "व्यापार, मीडिया, डिज़ाइन, विलासिता वस्तुओं और मनोरंजन से आय आकर्षित होती है।",
          "अच्छी वार्ता-कुशलता और उपयोगी संपर्कों का व्यापक नेटवर्क।",
          "फ़िज़ूलखर्ची और जल्दी लाभ के लालच से बचें।",
          "आय बढ़ने के साथ परिवार और घर स्थिरता का आधार बनते हैं।",
          "महत्वाकांक्षा के साथ कृतज्ञता रखें; संतोष समृद्धि को टिकाऊ बनाता है।"
        ] }
      },
      {
        digits: "2 7 6",
        en: { title: "2 7 6 Wealth Plane", bullets: [
          "2 (Moon), 7 (Ketu) and 6 (Venus) form the Wealth Plane of intuition and attraction.",
          "Strong gut feeling about people and opportunities — back it with facts.",
          "Money comes through creative, niche or specialised pursuits.",
          "Attractive personality and refined taste help open doors.",
          "Watch for emotional spending and lending money to please people.",
          "A calm mind makes better financial choices for you than urgency does.",
          "Build a habit of saving a fixed share of every gain."
        ] },
        hi: { title: "2 7 6 धन तल (Wealth Plane)", bullets: [
          "2 (चंद्र), 7 (केतु) और 6 (शुक्र) अंतर्ज्ञान और आकर्षण का धन तल बनाते हैं।",
          "लोगों और अवसरों के बारे में आपकी अंदरूनी समझ प्रबल है — उसे तथ्यों से पुष्ट करें।",
          "रचनात्मक, विशिष्ट या विशेषज्ञता वाले कार्यों से धन आता है।",
          "आकर्षक व्यक्तित्व और परिष्कृत रुचि नए द्वार खोलती है।",
          "भावनाओं में खर्च और दूसरों को खुश करने के लिए उधार देने से बचें।",
          "जल्दबाज़ी से ज़्यादा शांत मन आपके लिए बेहतर वित्तीय निर्णय लेता है।",
          "हर लाभ का एक निश्चित हिस्सा बचाने की आदत डालें।"
        ] }
      }
    ],
    insights: {
      missing: {
        1: { title: "1 · Sun is missing", text: "Confidence has to be built deliberately. Speak up in meetings, take visible roles and avoid waiting for permission." },
        2: { title: "2 · Moon is missing", text: "You may overlook feelings — yours and other people's. Slow down, listen and make room for rest and sensitivity." },
        3: { title: "3 · Jupiter is missing", text: "Discipline and long-term learning need conscious effort. Choose mentors and finish the courses you start." },
        4: { title: "4 · Rahu is missing", text: "Unconventional routes may not come naturally; embrace new tools and technology one step at a time." },
        5: { title: "5 · Mercury is missing", text: "Communication and networking need attention. Practise clear writing and keep promises in writing." },
        6: { title: "6 · Venus is missing", text: "Comfort and creativity are easily neglected. Make time for art, beauty and family relationships." },
        7: { title: "7 · Ketu is missing", text: "Intuition and quiet reflection can take a back seat. Meditation and journaling open inner clarity." },
        8: { title: "8 · Saturn is missing", text: "Patience and structure have to be practised. Fixed routines and long-term goals strengthen you." },
        9: { title: "9 · Mars is missing", text: "Initiation may lag — energy needs a spark. Regular exercise and short deadlines keep you moving." }
      },
      repeated: {
        1: { title: "1 appears twice", text: "Double Sun: strong presence and ambition. Keep pride in check and share credit." },
        2: { title: "2 appears twice", text: "Double Moon: deep sensitivity and imagination. Moods need grounding routines." },
        3: { title: "3 appears twice", text: "Double Jupiter: a natural adviser. Avoid lecturing and overpromising." },
        4: { title: "4 appears twice", text: "Double Rahu: a restless, inventive mind. Verify facts before you leap." },
        5: { title: "5 appears twice", text: "Double Mercury: a quick, persuasive communicator. Finish what you start." },
        6: { title: "6 appears twice", text: "Double Venus: charm and artistic taste. Watch indulgence and impulse spending." },
        7: { title: "7 appears twice", text: "Double Ketu: deep intuition and research power. Stay connected to family." },
        8: { title: "8 appears twice", text: "Double Saturn: strong endurance and duty. Do not carry every burden alone." },
        9: { title: "9 appears twice", text: "Double Mars: double drive and courage. Pause before conflict." }
      },
      many: {
        1: { title: "1 appears three or more times", text: "Intense solar energy. Lead with humility to avoid burnout and ego clashes." },
        2: { title: "2 appears three or more times", text: "Overwhelming sensitivity. Clear boundaries and grounding habits are essential." },
        3: { title: "3 appears three or more times", text: "Powerful teaching energy. Keep your actions aligned with your advice." },
        4: { title: "4 appears three or more times", text: "Intense Rahu energy. Turn restless innovation into patient, useful service." },
        5: { title: "5 appears three or more times", text: "A rapid, versatile mind. Focus on finishing one thing before starting the next." },
        6: { title: "6 appears three or more times", text: "Abundant Venus energy. Balance comfort and pleasure with purpose." },
        7: { title: "7 appears three or more times", text: "Specialist or mystic energy. Share what you discover with the world." },
        8: { title: "8 appears three or more times", text: "Builder energy. Lighten the load through service and trust others with work." },
        9: { title: "9 appears three or more times", text: "Fierce Mars energy. Serve a cause larger than yourself." }
      }
    }
  };
  root.KP_DATA = KP_DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = KP_DATA;
})(typeof window !== "undefined" ? window : globalThis);
