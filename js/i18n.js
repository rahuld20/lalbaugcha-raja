/* =========================================
   LALBAUGCHA RAJA — In-page Marathi / English toggle
   ========================================= */
(() => {
  "use strict";

  const dict = {
    en: {},  /* English is the source; only Marathi entries below */
    mr: {
      // Brand
      "brand.name": "लालबागचा राजा",
      "brand.aria": "लालबागचा राजा मंडळ लोगो",

      // Nav
      "nav.history": "इतिहास",
      "nav.darshan": "दर्शन",
      "nav.seva": "सेवा",
      "nav.gallery": "छायाचित्रे",
      "nav.plan": "भेटीची योजना",
      "nav.faq": "सामान्य प्रश्न",
      "nav.contact": "संपर्क",
      "nav.live": "🔴 थेट",
      "nav.donate": "🪷 देणगी",
      "nav.openMenu": "मेनू उघडा",
      "skip": "मुख्य सामग्रीवर जा",

      // Hero (index)
      "hero.h1": "लालबागचा राजा. मुंबईचा हृदय.",
      "hero.sub": "— नवसाचा गणपती. प्रत्येक भक्ताच्या इच्छेची पूर्ती. १९३४ पासून.",
      "hero.cta.live": "थेट दर्शन पहा",
      "hero.cta.plan": "भेटीची योजना करा →",
      "hero.darshan": "🔊 आपले दर्शन सुरू करा",
      "hero.scroll": "▾ आत प्रवेश करा ▾",
      "hero.sanskrit": "॥ श्री गणेशाय नमः ॥",

      // Stat ribbon
      "stat.years": "भक्तीची वर्षे",
      "stat.devotees": "दैनिक भक्त",
      "stat.days": "उत्सव दिवस",
      "stat.kamblis": "कांबळी पिढ्या",

      // Section tags / common headings (index)
      "tag.story": "— कथा · The Story —",
      "tag.twoPaths": "— दर्शनाचे दोन मार्ग · Two Paths to Bappa —",
      "tag.sculptors": "— शिल्पकार · The Sculptors —",
      "tag.service": "— सेवा हीच पूजा · Service is Devotion —",
      "tag.moments": "— क्षण · Moments —",
      "tag.invitations": "— तीन निमंत्रणे · Three Invitations —",

      // Index page headings
      "idx.story.h2": "एका नवसातून सुरुवात झाली.",
      "idx.story.p1": "१९३२ साली लालबागमधील पेरू चाळ बाजार बंद झाला. कोळी आणि रस्त्यावरील विक्रेते — त्यांच्या उपजीविका हरवल्या — मोकळ्या आकाशाखाली एकत्र आले आणि त्यांनी गणपतीला नवस केला: जर तू आम्हाला कायमचे विक्रीस्थळ दिलेस, तर आम्ही तुला इथेच कायमचे स्थापित करू.",
      "idx.story.p2": "दोन वर्षांनंतर, घरमालकीण राजाबाई तय्यबअली यांनी जागा दान केली. १२ सप्टेंबर १९३४ रोजी पहिली मूर्ती स्थापन झाली. ब्याण्णव वर्षांनंतरही तो नवस अजून पाळला जात आहे.",
      "idx.story.p3": "त्या कोळ्यांच्या प्रार्थनेतून जे मंडळ उभं राहिलं, ते आज दिवसाला १५ लाख भक्तांचं स्वागत करतं — आणि नवसाचा गणपती म्हणून जगभर ओळखलं जातं.",
      "idx.story.cta": "संपूर्ण इतिहास वाचा →",

      "idx.darshan.h2": "तुमचे दर्शन निवडा.",
      "idx.darshan.lead": "प्रत्येक भक्त एकाच ठिकाणी पोहोचतो — बाप्पाच्या चरणी. पण मार्ग तुमचा आहे.",

      "idx.mukh.tag": "— मुख दर्शन · Face Darshan —",
      "idx.mukh.h3": "मुख दर्शन",
      "idx.mukh.p": "तुम्ही सिद्धी द्वाराने प्रवेश करता. रांग हळूहळू पुढे सरकते. स्टेजच्या काठावरून तुम्हाला बाप्पाचा चेहरा दिसतो. तुम्ही हात जोडता. तुम्ही निघता.",
      "idx.mukh.wait": "~३–४ तास प्रतीक्षा",
      "idx.mukh.free": "विनामूल्य",
      "idx.mukh.open": "सर्वांसाठी खुले",
      "idx.mukh.muted": "बहुतेक भक्तांसाठी — पहिल्यांदा येणारे, मुलं घेऊन येणारी कुटुंबं, ज्यांना दर्शन हवं पण मॅरेथॉन नको.",
      "idx.mukh.cta": "मुख दर्शनासाठी योजना →",

      "idx.navas.tag": "— नवसाची रांग · The Vow Queue —",
      "idx.navas.h3": "नवसाची रांग / चरण स्पर्श",
      "idx.navas.p": "हे त्या भक्तासाठी आहे ज्याने नवस केला आहे. तुम्ही तासन्तास, कधी कधी संपूर्ण दिवसरात्र वाट पाहता आणि बाप्पाच्या चरणांना स्वतःच्या हाताने स्पर्श करता. तुम्ही कुजबुजता. तुम्ही देता. तुम्ही बदलून निघता.",
      "idx.navas.wait": "१२–२४ तास प्रतीक्षा",
      "idx.navas.peak": "पीकवर ४० तासांपर्यंत",
      "idx.navas.muted": "ज्यांनी नवस केला आहे त्यांच्यासाठी. पाणी सोबत आणा. धीर सोबत आणा. भक्ती सोबत आणा.",
      "idx.navas.cta": "चरण स्पर्श बद्दल →",

      "idx.fraud.h3": "VIP पास नाहीत.",
      "idx.fraud.p": "मंडळ लालबागच्या राजासाठी कोणताही VIP पास विकत नाही, देत नाही किंवा अधिकृत करत नाही. ऑनलाइन, फोनवर किंवा रस्त्यावर “VIP दर्शन तिकीट” देणारा कोणीही फसवणूक करत आहे. प्रत्येक भक्त त्याच रांगेत वाट पाहतो.",

      "idx.kambli.h2": "एक कुटुंब. तीन पिढ्या. एकच चेहरा.",
      "idx.kambli.lead": "नव्वद वर्षांपासून, चिंचपोकळीच्या कांबळी कुटुंबाने लालबागचा राजा घडवला आहे. या वर्षी तुम्हाला दिसणारा चेहरा हाच तुमच्या आजोबांनी पाहिलेला चेहरा आहे. हे सातत्य पवित्र आहे.",
      "idx.kambli.r.year": "१९३५ – १९५२",
      "idx.kambli.v.year": "१९५२ – २००२",
      "idx.kambli.s.year": "२००२ – आज",
      "idx.kambli.r": "रत्नाकर कांबळी सीनियर",
      "idx.kambli.r.p": "कांबळी आर्ट्सचे संस्थापक (१९२०, चिंचपोकळी). १९३५ मध्ये पहिला लालबागचा राजा घडवला. बाप्पाला त्यांनी असा चेहरा दिला जो कधीही बदलला नाही.",
      "idx.kambli.v": "वेंकटेश कांबळी",
      "idx.kambli.v.p": "रत्नाकर सीनियर यांचा थोरला मुलगा. पन्नास वर्षे कार्यशाळेची आणि जबाबदारीची धुरा सांभाळली — युद्धांमधून, पुरांमधून, शहराच्या परिवर्तनातून.",
      "idx.kambli.s": "संतोष रत्नाकर कांबळी",
      "idx.kambli.s.p": "तिसर्‍या पिढीचा शिल्पकार, त्याचे वडील रत्नाकर ज्युनियर अजूनही शेवटचे ब्रशस्ट्रोक देतात — विशेषतः डोळे. तोच चेहरा. तेच वळण. तेच शांतपण.",
      "idx.kambli.cta": "समिती भेटा →",

      "idx.seva.h2": "उत्सवापलीकडे, मंडळ सेवा करते.",
      "idx.seva.lead": "नऊ दशकांपासून, उत्सवावर खर्च न झालेला प्रत्येक रुपया डायलिसिस, शिक्षण, रक्तदान आणि मदतीसाठी गेला आहे. बाप्पाचं घर खरंतर हेच करतं.",
      "idx.seva.dialysis.h4": "डायलिसिस केंद्र",
      "idx.seva.dialysis.p": "NABH-मान्यता. प्रति सत्र ₹१००. हजारो रुग्ण उपचार घेतलेले.",
      "idx.seva.ai.h4": "डिजिटल ग्रंथालय",
      "idx.seva.ai.p": "२४ फेब्रुवारी २०२६ रोजी उद्घाटन. लालबागमधील प्रत्येक विद्यार्थ्यासाठी मोफत, परस्परसंवादी शिक्षण.",
      "idx.seva.blood.h4": "रक्तपिशव्या",
      "idx.seva.blood.p": "एका १८-तासाच्या शिबिरात संकलित (ऑगस्ट २०१७). पहिल्या १,५०० J&K मधील जवानांना पाठवल्या.",
      "idx.seva.cm.h4": "मुख्यमंत्री मदत निधी",
      "idx.seva.cm.p": "महाराष्ट्र मुख्यमंत्री मदत निधीला राज्य आपत्तींसाठी दान केले.",
      "idx.seva.covid.h4": "आरोग्य उत्सव २०२०",
      "idx.seva.covid.p": "८६ वर्षांत पहिले रद्दीकरण. उत्सवाचा निधी COVID मदतीसाठी वळवला.",
      "idx.seva.martyr.h4": "वीर शहीदांची कुटुंबे",
      "idx.seva.martyr.p": "वार्षिक सत्कार. कारगिल पासून आजपर्यंत — सैनिकांच्या कुटुंबांना बाप्पाच्या चरणी सन्मानित केले जाते.",
      "idx.seva.cta": "प्रत्येक सेवा पहा →",

      "idx.gallery.h2": "नऊ दशके, चित्रांमध्ये.",
      "idx.gallery.cta": "गॅलरीत प्रवेश करा →",

      "idx.final.h2": "भेट. पाहा. बाप्पाचा सन्मान करा.",
      "idx.final.p": "तुम्ही लालबागला येऊ शकाल किंवा फक्त स्क्रीनपर्यंत — बाप्पा तुम्हाला पाहतो.",
      "idx.final.plan": "भेटीची योजना करा",
      "idx.final.watch": "थेट पाहा",
      "idx.final.support": "सेवेला मदत करा",

      // Virtual pooja
      "pooja.tag": "— आभासी पूजा · Virtual Pooja —",
      "pooja.h2": "आरती करा. घंटा वाजवा. फूल अर्पण करा.",
      "pooja.p": "लालबागच्या राजाची सेवा कोठूनही, कधीही करा. शंख फुंका, घंटा वाजवा, दिवा लावा आणि बाप्पाच्या चरणी फूल अर्पण करा — श्री मंदिर अ‍ॅप प्रमाणे, पण इथे — लालबागच्या राजासाठी.",
      "pooja.ganti": "घंटा",
      "pooja.shankh": "शंख",
      "pooja.aarti": "आरती",
      "pooja.flower": "फूल अर्पण",
      "pooja.ganti.en": "Ring Ganti",
      "pooja.shankh.en": "Blow Shankh",
      "pooja.aarti.en": "Do Aarti",
      "pooja.flower.en": "Offer Flower",
      "pooja.idle": "आपली सेवा सुरू करण्यासाठी कोणत्याही पर्यायावर क्लिक करा",
      "pooja.idle.en": "Tap any option to begin your seva",

      // Page-hero deva tags
      "ph.history": "कथा",
      "ph.darshan": "दर्शन",
      "ph.seva": "सेवा",
      "ph.plan": "भेटीची तयारी",
      "ph.reach": "कसे पोहोचावे",
      "ph.committee": "मंडळ",
      "ph.utsav": "अकरा दिवस",
      "ph.aartis": "आरती",
      "ph.gallery": "छायाचित्रे",
      "ph.contact": "संपर्क",
      "ph.faq": "प्रश्न",
      "ph.announcements": "सूचना",
      "ph.downloads": "डाउनलोड",
      "ph.about": "मंडळ बद्दल",
      "ph.donate": "देणगी",
      "ph.ai": "AI अंकीय ग्रंथालय",
      "ph.mukh": "मुख दर्शन सोहळा",
      "ph.press": "प्रसारमाध्यमे",
      "ph.live": "थेट दर्शन",

      // Page-hero H1s
      "ph.h1.history": "लालबागच्या राजाची कथा",
      "ph.h1.darshan": "दोन रांगा. एकच बाप्पा.",
      "ph.h1.seva": "सेवा हीच सर्वोच्च भक्ती.",
      "ph.h1.plan": "आपल्या भेटीची योजना",
      "ph.h1.reach": "लालबाग कसे पोहोचावे",
      "ph.h1.committee": "बाप्पाच्या मागे असलेले लोक",
      "ph.h1.utsav": "उत्सवाचे अकरा दिवस",
      "ph.h1.gallery": "नऊ दशके, छायाचित्रांत",
      "ph.h1.contact": "संपर्क साधा",
      "ph.h1.faq": "सामान्य प्रश्न",
      "ph.h1.announcements": "सूचना",
      "ph.h1.downloads": "डाउनलोड",
      "ph.h1.about": "मंडळ बद्दल",
      "ph.h1.donate": "सेवेला मदत करा",
      "ph.h1.ai": "AI अंकीय ग्रंथालय",
      "ph.h1.mukh": "पहिले दर्शन",
      "ph.h1.press": "प्रसार आणि माध्यमे",
      "ph.h1.live": "थेट दर्शन",
      "ph.h1.aartis": "आरतीच्या वेळा",

      // CTAs
      "cta.readMore": "अधिक वाचा →",
      "cta.learnMore": "अधिक जाणून घ्या →",
      "cta.backHome": "← घरी परत",
      "cta.donate": "देणगी द्या",
      "cta.watchLive": "थेट पहा",
      "cta.viewMore": "अधिक पहा →",

      // Footer
      "footer.mandal": "मंडळ",
      "footer.visit": "भेट",
      "footer.serve": "सेवा",
      "footer.stay": "संपर्क",
      "footer.app": "अधिकृत अ‍ॅप",
      "footer.devotion": "॥ गणपती बाप्पा मोरया ॥",
      "footer.disclaimer.lead": "अनधिकृत स्मरण-स्थळ.",
      "footer.disclaimer.body": "देणग्यांसाठी, अधिकृत प्रसारणासाठी आणि अधिकृत घोषणांसाठी, कृपया",
      "footer.disclaimer.body.end": "ला भेट द्या.",
      "footer.builtBy": "भक्तीभावाने तयार केले · २०२६",
      "footer.privacy": "गोपनीयता",
      "footer.terms": "नियम",
      "footer.address": "लालबागचा राजा सार्वजनिक गणेशोत्सव मंडळ\nलालबागचा राजा प्रबोधिनी, म्युनिसिपल स्कूल,\nपेरू चाळ कंपाउंड, डॉ. बाबासाहेब आंबेडकर रोड,\nलालबाग, मुंबई – ४०००१२",
      "footer.founded": "स्थापना १२ सप्टेंबर १९३४",
      "footer.phone": "फोन",
      "footer.email": "ई-मेल",
      "footer.first": "पहिले दर्शन",
      "footer.utsav": "उत्सवाचे ११ दिवस",
      "footer.reach": "कसे पोहोचावे",
      "footer.social": "सामाजिक कार्य",
      "footer.ai": "AI ग्रंथालय",
      "footer.press": "प्रसार आणि माध्यमे",
      "footer.about": "मंडळ बद्दल",
      "footer.live": "थेट दर्शन",
      "footer.announce": "सूचना",
      "footer.contact": "संपर्क",

      // Page-hero intros — translated paragraph under H1 on each inner page
      "page.history.intro": "एका कोळ्यांनी मोकळ्या आकाशाखाली केलेल्या नवसातून, जगातील सर्वात मोठ्या सार्वजनिक गणपतीपर्यंत — ब्याण्णव वर्षांचा संपूर्ण इतिहास.",
      "page.darshan.intro": "लालबागच्या राजाच्या दर्शनासाठी दोन रांगा आहेत. आपण कोणता मार्ग निवडता हे आपल्या वेळेवर, धीरावर आणि नवसावर अवलंबून आहे.",
      "page.seva.intro": "नऊ दशकांपासून, मंडळाने उत्सवापेक्षा सेवेवर अधिक खर्च केला आहे. बाप्पाचं घर खरंतर हेच करतं — ज्या कामाची कुणी छायाचित्रे काढत नाही.",
      "page.plan.intro": "लालबागच्या राजाच्या भेटीची पूर्ण योजना: काय आणावे, काय आणू नये, कधी यावे, आणि अकरा दिवसांच्या उत्सवात काय अपेक्षा ठेवावी.",
      "page.faq.intro": "देणगी, VIP पास, रांगा, फोटो, मुलं — सर्वात वारंवार विचारल्या जाणाऱ्या प्रश्नांची उत्तरे.",
      "page.donate.intro": "लालबागच्या राजाच्या सेवेला मदत करण्याचे अधिकृत मार्ग. आम्ही देणग्या स्वीकारत नाही — सर्व देणग्या थेट मंडळाला lalbaugcharaja.com वर पाठवा.",
      "page.committee.intro": "मंडळाच्या मागे असलेले लोक — अध्यक्ष, सचिव, खजिनदार आणि स्वयंसेवक. आजच्या लालबागच्या राजाचा कारभार पाहणारे.",
      "page.mukh.intro": "उत्सव सुरू होण्याच्या काही दिवस आधी होणारा बाप्पाचा पहिला अनावरण सोहळा — एक राष्ट्रीय कार्यक्रम.",
      "page.utsav.intro": "लालबागच्या राजाच्या अकरा दिवसांच्या उत्सवाचा संपूर्ण कार्यक्रम — स्थापना ते विसर्जन.",
      "page.reach.intro": "मुंबईच्या कोणत्याही कोपऱ्यातून लालबागच्या राजापर्यंत कसे पोहोचावे — लोकल, बस, मेट्रो आणि चालत.",
      "page.ai.intro": "२४ फेब्रुवारी २०२६ रोजी उद्घाटन झालेले AI डिजिटल ग्रंथालय — लालबागमधील प्रत्येक विद्यार्थ्यासाठी मोफत, परस्परसंवादी शिक्षण.",
      "page.about.intro": "लालबागचा राजा सार्वजनिक गणेशोत्सव मंडळ — स्थापना १९३४, मुंबईचा हृदय.",
      "page.press.intro": "लालबागच्या राजाबद्दलची प्रसार माध्यमे, पत्रकारांसाठी संसाधने आणि अधिकृत प्रवक्ता संपर्क.",
      "page.announcements.intro": "मंडळाकडून ताज्या अधिकृत सूचना — उत्सवाच्या तारखा, सेवा कार्यक्रम आणि महत्त्वाच्या घोषणा.",
      "page.downloads.intro": "लालबागच्या राजाशी संबंधित अधिकृत वॉलपेपर, आरती संग्रह आणि इतर डाउनलोडसाठी फाईल्स.",

      // Gallery page
      "gallery.intro": "बाप्पा, भक्त, विसर्जन आणि मंडळाच्या सेवेची खरी छायाचित्रे. पूर्ण आकारात पाहण्यासाठी कोणत्याही चित्रावर क्लिक करा. सर्व छायाचित्रे © लालबागचा राजा सार्वजनिक गणेशोत्सव मंडळ.",
      "gallery.firstlook.h2": "पहिले दर्शन — बाप्पा २०२५",
      "gallery.firstlook.p": "लालबागच्या राजाचे २०२५ चे अनावरण. मंडळाच्या अधिकृत @lalbaugcharaja खात्यावरील छायाचित्रे.",
      "gallery.social.h2": "क्षण — मंडळाच्या वाहिन्यांवरून",
      "gallery.social.p": "२०२५ च्या उत्सव आणि सेवा मोहिमेदरम्यान मंडळाने त्यांच्या WhatsApp आणि सोशल मीडिया वाहिन्यांवर सामायिक केलेली छायाचित्रे.",
      "gallery.seva.h2": "सेवा कृतीत",
      "gallery.seva.p": "हे काम वर्षातून ३५४ दिवस चालते, फक्त उत्सवादरम्यान नाही.",
      "gallery.credit": "सर्व छायाचित्रे © लालबागचा राजा सार्वजनिक गणेशोत्सव मंडळ. मंडळाच्या अधिकृत वाहिन्यांवरून घेतलेली — Instagram, WhatsApp आणि अधिकृत संकेतस्थळ. संपूर्ण संग्रहासाठी lalbaugcharaja.com ला भेट द्या.",

      // Donate page
      "donate.h2": "लालबागच्या राजाला देणगी द्या",
      "donate.p": "तुम्ही दिलेला प्रत्येक रुपया ₹१०० मध्ये डायलिसिस, AI डिजिटल ग्रंथालय, रक्तदान शिबिरे आणि आपत्ती मदतीला जातो. खाली दिलेल्या कोणत्याही सत्यापित पेमेंट चॅनलमधून निवडा — सर्व अधिकृत आहेत, सर्व सुरक्षित आहेत.",
      "donate.choose.h2": "तुम्हाला कशा प्रकारे देणगी द्यायची आहे ते निवडा",
      "donate.where.h2": "तुमची देणगी कशासाठी वापरली जाते",
      "donate.auction.h3": "सोनं प्रत्यक्षात कुठे जातं.",
      "donate.auction.p1": "दरवर्षी, भक्त बाप्पाच्या चरणी सोनं आणि चांदी अर्पण करतात. मंडळ त्यातील काहीही ठेवत नाही. प्रत्येक तुकड्याची सार्वजनिक लिलाव होते. मिळालेल्या रकमेतून डायलिसिस केंद्र, ग्रंथालय, रक्तदान शिबिरे आणि आपत्ती मदत यांचा खर्च भागवला जातो.",
      "donate.auction.p2": "प्रत्येक देणगी या पारदर्शक प्रवाहात सामील होते, दरवर्षी मंडळाच्या सर्वसाधारण सभेत लेखापरीक्षित आणि अहवालित केली जाते.",
      "donate.fraud.h3": "फसवणुकीपासून सावध रहा",
      "donate.fraud.intro": "उत्सवादरम्यान फसवणूक करणाऱ्यांचे प्रमाण वाढते. मंडळाचे एकमेव सत्यापित देणगी चॅनल वर दिले आहेत. यापासून सावध रहा:",

      // Contact page
      "contact.h2.official": "मंडळ — अधिकृतपणे",
      "contact.h2.about": "या स्मरण-स्थळाबद्दल",
      "contact.intro": "मंडळाशी संपर्क साधण्याचे दोन मार्ग: अधिकृत मंडळ (कोणत्याही बंधनकारक गोष्टींसाठी शिफारस केलेला) किंवा आम्ही — या स्मरण-स्थळाबद्दल दुरुस्ती आणि अभिप्रायासाठी.",
      "contact.address.lbl": "पत्ता",
      "contact.phone.lbl": "फोन",
      "contact.email.lbl": "ई-मेल",
      "contact.hours.lbl": "कार्यालयीन वेळा",
      "contact.hours": "उत्सव हंगाम (जुलै – सप्टेंबर) हा सर्वोत्तम काळ आहे. प्रबोधिनी ग्रंथालय सोमवार-शनिवार सकाळी ८ ते रात्री १० पर्यंत खुले असते.",
      "contact.social.h3": "सोशल मीडिया",
      "contact.social.p": "सर्व सत्यापित, सर्व अधिकृत:",

      // Mode banner
      "modeBanner": "मराठी भाषा सक्रिय आहे. काही सविस्तर मजकूर इंग्रजीत असू शकतो."
    }
  };

  /* ============================================
     RUNTIME TEXT DICTIONARY — translates h2/h3/h4
     by matching their plain text content. Lets every page
     translate without having to add data-i18n attributes
     to every heading by hand.
     ============================================ */
  const textDict = {
    // ============ history.html ============
    "1932 — The market closes": "१९३२ — बाजार बंद झाला",
    "The navas": "नवस",
    "1934 — The vow is kept": "१९३४ — नवस पाळला गेला",
    "1935 — A face that would never change": "१९३५ — असा चेहरा जो कधीच बदलणार नाही",
    "Decades of devotion": "भक्तीची दशके",
    "2020 — The year the festival paused": "२०२० — ज्या वर्षी उत्सव थांबला",
    "Today": "आज",
    "Ninety-two years, in moments.": "ब्याण्णव वर्षे, क्षणांत.",
    "Kambli Arts founded": "कांबळी आर्ट्सची स्थापना",
    "Peru Chawl closes": "पेरू चाळ बंद",
    "The navas is made": "नवस केला",
    "Rajabai Tayyabali donates land": "राजाबाई तय्यबअली यांनी जागा दान केली",
    "The Mandal is born": "मंडळाचा जन्म",
    "The Kambli face is born": "कांबळी चेहर्‍याचा जन्म",
    "Venkatesh Kambli takes over": "वेंकटेश कांबळी यांनी जबाबदारी घेतली",
    "Bihar floods relief": "बिहार पूर मदत",
    "Konkan floods": "कोकण पूर",
    "Kargil": "कारगिल",
    "Santosh Kambli era": "संतोष कांबळी पर्व",
    "Lalbaugcha Raja Prabodhini": "लालबागचा राजा प्रबोधिनी",
    "Employment Cell": "रोजगार कक्ष",
    "15,248 blood bags": "१५,२४८ रक्तपिशव्या",
    "Aarogya Utsav": "आरोग्य उत्सव",
    "AI Digital Library": "AI डिजिटल ग्रंथालय",
    "NABH recognition": "NABH मान्यता",
    "92nd Utsav begins": "९२ वा उत्सव सुरू होईल",
    "Milestones": "मैलाचे दगड",

    // ============ darshan.html ============
    "Mukh Darshan": "मुख दर्शन",
    "Navsachi Rang / Charan Sparsh": "नवसाची रांग / चरण स्पर्श",
    "What the queue actually looks like.": "रांग खरंतर कशी दिसते.",
    "When the pandal is open.": "पंडाल कधी उघडे असते.",
    "5:00 AM – 11:00 PM": "सकाळी ५:०० – रात्री ११:००",
    "Charansparsh Closure": "चरणस्पर्श बंद होणे",
    "Best times. Worst times.": "उत्तम वेळा. वाईट वेळा.",
    "If You Want a Calmer Darshan": "जर तुम्हाला शांत दर्शन हवे असेल",
    "If You Want the Madness": "जर तुम्हाला गर्दीचा अनुभव घ्यायचा असेल",
    "Library & Abhyasika open year-round": "ग्रंथालय आणि अभ्यासिका वर्षभर खुले",
    "NO VIP PASSES EXIST": "VIP पास अस्तित्वात नाहीत",
    "Ready to visit?": "भेटीसाठी तयार आहात?",
    "Plan Your Visit →": "आपल्या भेटीची योजना करा →",
    "How to Reach": "कसे पोहोचावे",
    "The Route": "मार्ग",
    "Daily Timings": "दैनिक वेळा",

    // ============ seva.html ============
    "Dialysis. For ₹100.": "डायलिसिस. फक्त ₹१००.",
    "Lalbaugcha Raja Dialysis Centre": "लालबागचा राजा डायलिसिस केंद्र",
    "The Prabodhini.": "प्रबोधिनी.",
    "Sane Guruji Abhyasika": "साने गुरुजी अभ्यासिका",
    "Swatantryaveer Savarkar Library": "स्वातंत्र्यवीर सावरकर ग्रंथालय",
    "Sant Dnyaneshwar Reference Book Bank": "संत ज्ञानेश्वर संदर्भ पुस्तक बँक",
    "IAS / IPS Workshops": "IAS / IPS कार्यशाळा",
    "Lokmanya Tilak Computer Training": "लोकमान्य टिळक संगणक प्रशिक्षण",
    "Free Yoga Centre": "मोफत योग केंद्र",
    "English Speaking Courses": "इंग्रजी संभाषण अभ्यासक्रम",
    "15,248 bags. In 18 hours.": "१५,२४८ पिशव्या. १८ तासांत.",
    "Quarterly camps for Navy": "नौदलासाठी त्रैमासिक शिबिरे",
    "1959 — Bihar Floods": "१९५९ — बिहार पूर",
    "1990 — Konkan Floods": "१९९० — कोकण पूर",
    "1999 — Kargil": "१९९९ — कारगिल",
    "2020 — Aarogya Utsav": "२०२० — आरोग्य उत्सव",
    "Marathwada Flood Relief": "मराठवाडा पूर मदत",
    "From devotee gold to dialysis.": "भक्तांच्या सोन्यापासून डायलिसिसपर्यंत.",
    "Want to support this work?": "या कार्याला मदत करायची आहे?",
    "Healthcare": "आरोग्यसेवा",
    "Education": "शिक्षण",
    "Wellness": "कल्याण",
    "Livelihood": "उपजीविका",
    "Blood Donation": "रक्तदान",
    "Disaster Relief": "आपत्ती मदत",
    "Transparent Auction": "पारदर्शक लिलाव",

    // ============ plan-your-visit.html ============
    "Before You Come": "येण्यापूर्वी",
    "What to bring. What to leave.": "काय आणावे. काय आणू नये.",
    "Do bring": "हे आणा",
    "Don't bring": "हे आणू नका",
    "First time here?": "पहिल्यांदा येताय?",
    "For Families with Children": "मुलांसह कुटुंबांसाठी",
    "For Elderly Devotees": "ज्येष्ठ भक्तांसाठी",
    "For International Visitors": "परदेशी पाहुण्यांसाठी",
    "Accessibility": "सुलभता",
    "Where to stay nearby.": "जवळपास कुठे राहायचे.",
    "Mark your calendar.": "तुमचा कॅलेंडर तयार ठेवा.",

    // ============ faq.html ============
    "Are there VIP passes for Lalbaugcha Raja?": "लालबागच्या राजाला VIP पास आहेत का?",
    "How long is the queue?": "रांग किती लांब आहे?",
    "What should I wear?": "मी काय परिधान करावे?",
    "Can I bring children?": "मी मुलांना आणू शकतो का?",
    "Are non-Hindus welcome?": "बिगर हिंदूंचे स्वागत आहे का?",
    "Is photography allowed?": "छायाचित्रण करण्यास परवानगी आहे का?",
    "Can I bring offerings — flowers, garlands, sweets?": "मी फुले, हार, मिठाई असे अर्पण आणू शकतो का?",
    "Is this the official Mandal website?": "हे अधिकृत मंडळाचे संकेतस्थळ आहे का?",
    "What does \"Ganpati Bappa Morya\" actually mean?": "“गणपती बाप्पा मोरया” याचा खरा अर्थ काय आहे?",

    // ============ committee.html ============
    "The Founders (1934)": "संस्थापक (१९३४)",
    "Office Bearers 2025-26": "पदाधिकारी २०२५-२६",
    "Vice Presidents": "उपाध्यक्ष",
    "Joint Secretaries": "सहसचिव",
    "Committee Members": "समिती सदस्य",
    "Founding member": "संस्थापक सदस्य",
    "President": "अध्यक्ष",
    "Secretary": "सचिव",
    "Treasurer": "खजिनदार",
    "Vice President": "उपाध्यक्ष",
    "Joint Secretary": "सहसचिव",
    "Member": "सदस्य",

    // ============ utsav.html ============
    "Day 1 — Ganesh Chaturthi": "दिवस १ — गणेश चतुर्थी",
    "Days 2-10 — The Daily Cycle": "दिवस २-१० — दैनिक चक्र",
    "Day 11 — Visarjan Eve": "दिवस ११ — विसर्जनाची पूर्वसंध्या",
    "Day 12 — Anant Chaturdashi (Visarjan)": "दिवस १२ — अनंत चतुर्दशी (विसर्जन)",

    // ============ donate.html ============
    "Choose how you'd like to donate": "तुम्हाला कशा प्रकारे देणगी द्यायची ते निवडा",
    "Where the gold actually goes.": "सोनं प्रत्यक्षात कुठे जातं.",
    "What your donation funds": "तुमची देणगी कशासाठी वापरली जाते",
    "Beware of Fraud": "फसवणुकीपासून सावध रहा",
    "PayTM": "पेटीएम",
    "SBI Collect": "SBI कलेक्ट",
    "Easebuzz": "ईझबझ",
    "PayPhi": "पेफी",
    "AirPay": "एअरपे",
    "Kotak Bank SmartPay": "कोटक बँक स्मार्टपे",
    "Official Payment Channels": "अधिकृत पेमेंट चॅनल",
    "Where it goes": "ते कुठे जाते",
    "The Auction": "लिलाव",

    // ============ contact.html ============
    "The Mandal — officially": "मंडळ — अधिकृतपणे",
    "Send us a message": "आम्हाला संदेश पाठवा",
    "Social Channels": "सोशल चॅनल",

    // ============ live.html ============
    "Watch Bappa, live.": "बाप्पाचे थेट दर्शन घ्या.",
    "Five aartis. Every day.": "पाच आरत्या. दररोज.",
    "After the aarti — Prasad": "आरतीनंतर — प्रसाद",
    "Aarti Schedule": "आरतीचे वेळापत्रक",
    "Live Now": "थेट प्रक्षेपण",

    // ============ aartis.html ============
    "Kakad / Mangala Aarti": "काकड / मंगला आरती",
    "Morning Aarti": "सकाळची आरती",
    "Madhyahna Aarti": "मध्याह्न आरती",
    "Sandhya Aarti": "संध्या आरती",
    "Shej Aarti": "शेज आरती",

    // ============ gallery.html ============
    "First Look — Bappa 2025": "पहिले दर्शन — बाप्पा २०२५",
    "Moments — From the Mandal's Channels": "क्षण — मंडळाच्या वाहिन्यांवरून",
    "Seva in Action": "सेवा कृतीत",

    // ============ how-to-reach.html ============
    "By Train": "रेल्वेने",
    "By Bus": "बसने",
    "By Metro": "मेट्रोने",
    "By Auto / Cab": "ऑटो / टॅक्सीने",
    "On Foot": "चालत",
    "Distances from major hubs.": "मुख्य ठिकाणांवरून अंतर.",
    "From CSMT": "CSMT वरून",
    "From Bandra": "वांद्र्यावरून",
    "From Andheri": "अंधेरीवरून",
    "From Thane": "ठाण्यावरून",
    "From Navi Mumbai": "नवी मुंबईवरून",
    "From Airport (BOM)": "विमानतळावरून (BOM)",
    "BEST routes.": "BEST मार्ग.",

    // ============ ai-library.html ============
    "Who was there.": "कोण उपस्थित होते.",
    "Hosts": "यजमान",
    "Inaugurator": "उद्घाटनकर्ता",
    "Member of Parliament": "खासदार",
    "Member of Legislative Assembly": "आमदार",
    "Corporator": "नगरसेवक",
    "A blue evening at the Prabodhini.": "प्रबोधिनी मध्ये एक निळी संध्याकाळ.",
    "Knowledge, freely given.": "ज्ञान, मुक्तपणे दिले.",
    "The Dignitaries": "मान्यवर पाहुणे",
    "The Vision": "ध्येय",

    // ============ press.html ============
    "The Secretary speaks.": "सचिव बोलतात.",
    "Where the Mandal is covered.": "मंडळाची कव्हरेज कुठे.",
    "Marathi TV channels": "मराठी टीव्ही चॅनल",
    "National TV": "राष्ट्रीय टीव्ही",
    "Newspapers": "वर्तमानपत्रे",
    "Magazines & Long-form": "नियतकालिके आणि दीर्घ लेख",
    "Who to approach.": "कोणाला संपर्क करावा.",
    "Covering the pandal.": "पंडालची वार्तांकन.",
    "Interview": "मुलाखत",
    "Coverage Channels": "कव्हरेज चॅनल",
    "Spokespersons": "प्रवक्ता",
    "Press Guidelines": "प्रसार मार्गदर्शक तत्त्वे",

    // ============ about-mandal.html ============
    "The institution": "संस्था",
    "Our mission": "आमचे ध्येय",
    "Our values": "आमची मूल्ये",
    "Our reach": "आमची पोहोच",
    "Recognitions": "मान्यता",
    "Governance": "प्रशासन",
    "How we are funded": "आम्हाला निधी कसा मिळतो",
    "Stay in touch": "संपर्कात रहा",

    // ============ downloads.html ============
    "Visitor Guide PDF": "भेट मार्गदर्शक PDF",
    "Aarti Booklet": "आरती संग्रह",
    "Mandal Brochure": "मंडळ माहितीपत्रक",
    "Accessibility Map": "सुलभता नकाशा",

    // ============ announcements.html ============
    "92nd Ganeshotsav begins": "९२ वा गणेशोत्सव सुरू होईल",
    "NABH Certificate of Appreciation for Dialysis Centre": "डायलिसिस केंद्रासाठी NABH प्रशंसा प्रमाणपत्र",
    "AI Digital Library inaugurated": "AI डिजिटल ग्रंथालयाचे उद्घाटन",
    "₹50 lakh contributed to CM Relief Fund": "मुख्यमंत्री मदत निधीला ₹५० लाख देणगी",
    "Marathwada flood relief": "मराठवाडा पूर मदत",
    "Committee elected": "समिती निवडली",

    // ============ mukh-darshan.html ============
    "Before utsav — the Mukh Darshan reveal": "उत्सवापूर्वी — मुख दर्शन अनावरण",
    "From workshop to pandal.": "कार्यशाळेपासून पंडालपर्यंत.",
    "Four channels. One Bappa.": "चार वाहिन्या. एक बाप्पा.",

    // ============ Common buttons / shorter strings ============
    "Read more →": "अधिक वाचा →",
    "Learn more →": "अधिक जाणून घ्या →",
    "← Back to Home": "← घरी परत",
    "← Home": "← घरी",
    "Watch on YouTube": "YouTube वर पहा",
    "Subscribe on YouTube": "YouTube वर सदस्यता घ्या",
    "Donate": "देणगी",
    "Contact": "संपर्क",
    "Volunteer at the Library": "ग्रंथालयात स्वयंसेवक व्हा",
    "Volunteer in the Queue": "रांगेत स्वयंसेवक व्हा",
    "Donate Blood": "रक्तदान करा",
    "See upcoming camps →": "येणारी शिबिरे पहा →",
    "Contact the Mandal →": "मंडळाशी संपर्क →",
    "Express interest →": "रुची व्यक्त करा →",
    "Money is one path. Not the only one.": "पैसा हा एक मार्ग आहे. एकमेव नाही.",
    "Other Ways": "इतर मार्ग",
    "Why donate only via the official site?": "केवळ अधिकृत साइटवरूनच देणगी का?",
    "Why Direct?": "थेट का?",
  };

  const LANG_KEY = "lalbaug-lang";

  function getLang() {
    return localStorage.getItem(LANG_KEY) || "en";
  }

  function applyLang(lang) {
    document.documentElement.lang = lang === "mr" ? "mr-IN" : "en-IN";
    document.documentElement.dataset.lang = lang;
    document.body.classList.toggle("lang-mr", lang === "mr");

    // Translate elements
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (!el.dataset.i18nEn) {
        // Cache the original English HTML (so we keep <br> etc.)
        el.dataset.i18nEn = el.innerHTML.trim();
      }
      if (lang === "mr" && dict.mr[key]) {
        const value = dict.mr[key];
        // Support newline-separated strings for multi-line text
        el.innerHTML = value.includes("\n") ? value.replace(/\n/g, "<br>") : value;
      } else {
        el.innerHTML = el.dataset.i18nEn;
      }
    });
    // attributes
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const key = el.dataset.i18nAria;
      if (!el.dataset.i18nAriaEn) el.dataset.i18nAriaEn = el.getAttribute("aria-label") || "";
      if (lang === "mr" && dict.mr[key]) {
        el.setAttribute("aria-label", dict.mr[key]);
      } else if (el.dataset.i18nAriaEn) {
        el.setAttribute("aria-label", el.dataset.i18nAriaEn);
      }
    });

    // Strip the orphan " · " separator from .section-tag when EN mode hides .deva
    document.querySelectorAll(".section-tag").forEach(tag => {
      const deva = tag.querySelector(":scope > .deva");
      if (!deva) return;
      const tn = deva.nextSibling;
      if (!tn || tn.nodeType !== 3) return;
      if (tn._origSep === undefined) tn._origSep = tn.textContent;
      tn.textContent = lang === "mr"
        ? tn._origSep
        : tn._origSep.replace(/^\s*[·•]\s*/, " ");
    });

    // Strip Devanagari half from bilingual role labels like "Secretary · सचिव"
    document.querySelectorAll(".member-role").forEach(el => {
      if (el.dataset.origRole === undefined) el.dataset.origRole = el.textContent;
      el.textContent = lang === "mr"
        ? el.dataset.origRole
        : el.dataset.origRole.replace(/\s*·\s*[ऀ-ॿঀ-৿].*$/, "");
    });

    // Runtime translation by text-content match — translates any h2/h3/h4
    // whose text matches a key in textDict, without needing data-i18n.
    // Caches the original English on first run so toggling back restores it.
    document.querySelectorAll("h2, h3, h4, .lead, .timeline-title, .aarti-name, .feature-card h4, .seva-card h4, .reach-card .station, .badge").forEach(el => {
      // Skip if explicitly i18n-controlled
      if (el.dataset.i18n) return;
      // Skip elements with mixed children (e.g. <em> inside) — we only handle plain text
      if (el.children.length > 0) {
        // Allow simple cases where the entire content is one wrapping em/strong
        const onlyEm = el.children.length === 1 && /^(EM|STRONG|I|B)$/.test(el.children[0].tagName);
        if (!onlyEm) return;
      }
      const txt = el.textContent.trim();
      if (!txt) return;
      if (el.dataset.origTxt === undefined) el.dataset.origTxt = el.innerHTML;
      if (lang === "mr" && textDict[txt]) {
        el.textContent = textDict[txt];
      } else {
        el.innerHTML = el.dataset.origTxt;
      }
    });

    // Toggle visual state
    document.querySelectorAll(".lang-toggle button, .lang-toggle a").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });

    // Show / hide mode banner
    let banner = document.querySelector(".lang-mode-banner");
    if (lang === "mr") {
      if (!banner) {
        banner = document.createElement("div");
        banner.className = "lang-mode-banner";
        banner.textContent = dict.mr.modeBanner;
        document.body.insertBefore(banner, document.body.firstChild.nextSibling);
      }
      banner.style.display = "block";
    } else if (banner) {
      banner.style.display = "none";
    }

    localStorage.setItem(LANG_KEY, lang);
  }

  // Wire the toggle on DOM ready
  function init() {
    // Replace any old-style link-out lang-toggle with proper in-page buttons
    document.querySelectorAll(".lang-toggle").forEach(tg => {
      tg.innerHTML =
        '<button type="button" data-lang="en" aria-pressed="true">EN</button>' +
        '<button type="button" data-lang="mr" aria-pressed="false">मराठी</button>';
      tg.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-lang]");
        if (btn) applyLang(btn.dataset.lang);
      });
    });

    applyLang(getLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
