/**
 * Indicius Design Agency - Main Interactive Scripts (UZ / EN)
 */

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'uz';
  let activeServiceTab = 'sprint';
  let activeArticleIndex = 0;

  // =========================================================
  // Bilingual Dictionary (Uzbek & English)
  // =========================================================
  const translations = {
    uz: {
      'meta.title': "Indicius — Dizayn Agentligi | Insonga yo'naltirilgan brending va raqamli mahsulotlar",
      'meta.description': "Biz — ajoyib brending yechimlari va raqamli mahsulotlarni yaratish uchun strategiya, vositalar va iste'dodga ega insonlar jamoasimiz.",
      'meta.ogTitle': "Indicius — Dizayn Agentligi",
      'meta.ogDescription': "Insonga yo'naltirilgan raqamli dunyo yaratamiz. Birgalikda.",
      'nav.logoAria': "Indicius Bosh sahifa",
      'nav.work': "Ishlar",
      'nav.services': "Xizmatlar",
      'nav.about': "Biz haqimizda",
      'nav.culture': "Madaniyat",
      'nav.contact': "Aloqa",
      'hero.title': "Insonga yo'naltirilgan raqamli dunyo yaratamiz.<br><span class=\"highlight-yellow\">Birgalikda.</span>",
      'hero.pill1': "Empatiya va ishtiyoq",
      'hero.pill2': "Tuzilma va teranlik",
      'hero.pill3': "Innovatsiya va aniqlik",
      'hero.pill4': "Soddalik va soflik",
      'who.statement': "Biz — ajoyib brending yechimlari va raqamli mahsulotlarni yaratish uchun <strong>strategiya</strong>, <strong>vositalar</strong> va <strong>iste'dod</strong>ga ega insonlar jamoasimiz.",
      'who.badgeHumansTitle': "Insonlar birinchi o'rinda",
      'who.badgeStrategyTitle': "Moslashtirilgan strategiya",
      'who.badgeToolsTitle': "Zamonaviy vositalar",
      'who.humans': "Insonlar",
      'who.strategy': "Strategiya",
      'who.tools': "Vositalar",
      'who.humansDesc': "Empatik raqamli mahsulotlar orqali insonlarning hayotini, kundalik tajribasini va umumiy farovonligini sezilarli darajada yaxshilash.",
      'who.strategyDesc': "Oldimizda turgan aniq vazifa uchun eng maqbul jarayonlar, sinovdan o'tgan metodologiyalar va strategik yondashuvni tanlash.",
      'who.toolsDesc': "Sprint vorkshoplari, zamonaviy dizayn tizimlari, ilg'or onlayn hamkorlik vositalari va sohaning eng yaxshi amaliyotlari — doimo.",
      'cases.case1Tag': "Salsa • Brend va Identika",
      'cases.case1Title': "Maosh hisobi sohasida ishonch va nufuz uyg'otuvchi minimalist brending",
      'cases.case2Tag': "Operators Guild • Raqamli Platforma",
      'cases.case2Title': "Dunyoning yetakchi operatorlarini nafis va insonga yo'naltirilgan brend ostida birlashtirish",
      'cases.viewCase': "Keysni ko'rish",
      'cases.viewAll': "Barcha keyslarni ko'rish",
      'services.tabSprint': "Dizayn Sprint.",
      'services.tabBranding': "Brending.",
      'services.tabProducts': "Raqamli Mahsulotlar.",
      'services.cta': "Xizmatlarimiz va jarayonlarimiz bilan tanishing",
      'articles.heading': "Bizda aytadigan fikrlar ko'p",
      'articles.subtitle': "Indi jamoasi a'zolaridan insonga yo'naltirilgan dizayn, agentlik mahorati va ish madaniyati haqida maqolalar.",
      'articles.a1Tag': "Ish madaniyati",
      'articles.a1Title': "Barcha kompaniyalar Argentinaning ish madaniyatidan nimalarni o'rganishi mumkin",
      'articles.a2Tag': "Dizayn Strategiyasi",
      'articles.a2Title': "Ijodkorlikni oching: G'oyalar yaratish san'atini mukammal egallash",
      'articles.a3Tag': "Brending",
      'articles.a3Title': "Sun'iy intellekt davrida qanday qilib haqiqiy brendlarni yaratish mumkin",
      'articles.readMore': "Maqolani o'qish",
      'articles.viewAll': "Barcha maqolalarni ko'rish",
      'articles.prev': "Oldingi",
      'articles.next': "Keyingi maqola",
      'team.heading': "Indicius jamoasi bilan tanishing",
      'team.desc': "Biz haqiqiy innovatsiya jamoamiz va mijozlarimiz birgalikda o'sib, rivojlangandagina yuzaga kelishiga ishonamiz.",
      'team.cta': "Biz bilan tanishing",
      'footer.ctaTitle': "Nima yaratayotganingiz haqida eshitishni xohlaymiz",
      'footer.ctaBtn': "Keling, suhbatlashamiz",
      'footer.brandDesc': "Argentinadan butun dunyoga. Insonga yo'naltirilgan raqamli dunyo yaratamiz.",
      'footer.verified': "TechBehemoths'da tasdiqlangan",
      'footer.navHeading': "Navigatsiya",
      'footer.navHome': "Bosh sahifa",
      'footer.navBlog': "Blog",
      'footer.newsHeading': "Indi yangiliklari. Spamsiz",
      'footer.newsDesc': "Insonga yo'naltirilgan dizayn, UI/UX trendlari va brend strategiyasi bo'yicha saralangan fikrlarni to'g'ridan-to'g'ri pochtangizga oling.",
      'footer.newsPlaceholder': "Elektron pochta manzilingiz",
      'footer.newsBtn': "Obuna bo'lish",
      'footer.copyright': "© Indicius 2026. Barcha huquqlar himoyalangan.",
      'footer.location': "Insonga yo'naltirilgan dizayn agentligi • Buenos-Ayres va butun dunyo",
      'contact.title': "Keling, ajoyib loyiha yarataylik",
      'contact.subtitle': "Mahsulotingiz, muddatlar va qarashlaringiz haqida so'zlab bering. 24 soat ichida javob qaytaramiz.",
      'contact.nameLabel': "Ismingiz",
      'contact.namePlaceholder': "Azizbek Karimov",
      'contact.emailLabel': "Elektron pochta manzili",
      'contact.emailPlaceholder': "azizbek@kompaniya.uz",
      'contact.msgLabel': "Loyiha haqida qisqacha",
      'contact.msgPlaceholder': "Nima yaratayotganingizni qisqacha tasvirlab bering...",
      'contact.submit': "Xabar yuborish"
    },
    en: {
      'meta.title': "Indicius - Design Agency | Human-Centered Branding & Digital Products",
      'meta.description': "We're a team of humans with the strategy, tools, and talent to build outstanding branding solutions and digital products.",
      'meta.ogTitle': "Indicius - Design Agency",
      'meta.ogDescription': "Designing for a more human-centered world. Together.",
      'nav.logoAria': "Indicius Home",
      'nav.work': "Work",
      'nav.services': "Services",
      'nav.about': "About",
      'nav.culture': "Culture",
      'nav.contact': "Contact",
      'hero.title': "Designing for a more human-centered world.<br><span class=\"highlight-yellow\">Together.</span>",
      'hero.pill1': "Empathy & Passion",
      'hero.pill2': "Structure & Depth",
      'hero.pill3': "Innovation & Clarity",
      'hero.pill4': "Simplicity & Purity",
      'who.statement': "We’re a team of humans with the <strong>strategy</strong>, <strong>tools</strong>, and <strong>talent</strong> to build outstanding branding solutions and digital products.",
      'who.badgeHumansTitle': "Humans First",
      'who.badgeStrategyTitle': "Tailored Strategy",
      'who.badgeToolsTitle': "Cutting-Edge Tools",
      'who.humans': "Humans",
      'who.strategy': "Strategy",
      'who.tools': "Tools",
      'who.humansDesc': "Notably improving people's lives, everyday experience, and holistic wellbeing through empathetic digital products.",
      'who.strategyDesc': "Choosing the best processes, proven methodologies, and strategic insight tailored for the specific challenge at hand.",
      'who.toolsDesc': "Sprint workshops, modern design systems, cutting-edge online collaborative tools, and industry best practices, always.",
      'cases.case1Tag': "Salsa • Brand & Identity",
      'cases.case1Title': "Minimalist branding for authority in the payroll sphere",
      'cases.case2Tag': "Operators Guild • Digital Platform",
      'cases.case2Title': "Bringing together the world's top operators with an elegant, people-focused brand",
      'cases.viewCase': "View Case Study",
      'cases.viewAll': "View all case studies",
      'services.tabSprint': "Design Sprint.",
      'services.tabBranding': "Branding.",
      'services.tabProducts': "Digital Products.",
      'services.cta': "Discover our services & processes",
      'articles.heading': "We have a lot to say",
      'articles.subtitle': "Articles about human-centered design, agency craft, and culture by members of the Indi team.",
      'articles.a1Tag': "Work culture",
      'articles.a1Title': "How all companies can learn from Argentina’s work culture",
      'articles.a2Tag': "Design Strategy",
      'articles.a2Title': "Unblock Your Creativity: Mastering the Art of Idea Generation",
      'articles.a3Tag': "Branding",
      'articles.a3Title': "How to build real brands in an AI-accelerated digital landscape",
      'articles.readMore': "Read this article",
      'articles.viewAll': "Discover all the articles",
      'articles.prev': "Previous",
      'articles.next': "Next article",
      'team.heading': "Meet the humans of Indicius",
      'team.desc': "We believe genuine innovation happens when both our internal team and our clients grow and thrive together.",
      'team.cta': "Get to know us",
      'footer.ctaTitle': "We want to hear about what you're building",
      'footer.ctaBtn': "Let's chat",
      'footer.brandDesc': "From Argentina to the world. Designing for a more human-centered digital world.",
      'footer.verified': "Verified on TechBehemoths",
      'footer.navHeading': "Navigation",
      'footer.navHome': "Home",
      'footer.navBlog': "Blog",
      'footer.newsHeading': "Indi updates. No spam",
      'footer.newsDesc': "Get insights on human-centered design, UI/UX trends, and brand strategy directly to your inbox.",
      'footer.newsPlaceholder': "Your email address",
      'footer.newsBtn': "Join",
      'footer.copyright': "© Indicius 2026. All rights reserved.",
      'footer.location': "Human-Centered Design Agency • Buenos Aires & Worldwide",
      'contact.title': "Let's build something great",
      'contact.subtitle': "Tell us about your product, timeline, and vision. We will reply within 24 hours.",
      'contact.nameLabel': "Your Name",
      'contact.namePlaceholder': "Alex Morgan",
      'contact.emailLabel': "Email Address",
      'contact.emailPlaceholder': "alex@company.com",
      'contact.msgLabel': "Project Overview",
      'contact.msgPlaceholder': "Briefly describe what you're building...",
      'contact.submit': "Send Message"
    }
  };

  const serviceData = {
    uz: {
      sprint: {
        title: "Birgalikda Dizayn Sprint.",
        desc: "Dunyoning eng innovatsion kompaniyalari qo'llaydigan ushbu tizimli, bosqichma-bosqich UX-dizayn vorkshopi orqali murakkab muammolarni atigi bir haftada hal qiling.",
        pill1: "1 haftalik prototip",
        pill2: "Foydalanuvchi testi"
      },
      branding: {
        title: "Birgalikda Brending.",
        desc: "Kompaniyangiz uchun esda qolarli vizual identika hamda mijozlaringiz bilan ishonch va nufuzni mustahkamlovchi yaxlit brend tajribasini yarating.",
        pill1: "Vizual Identika",
        pill2: "Brend Strategiyasi"
      },
      products: {
        title: "Birgalikda Raqamli Mahsulotlar.",
        desc: "Biz veb va mobil mahsulotlar uchun ta'sirchan, yuqori konversiyali interfeyslar va dizayn tizimlarini yaratishda insonga yo'naltirilgan mustahkam tadqiqot va dizayn jarayoniga tayanamiz.",
        pill1: "UI/UX Arxitektura",
        pill2: "Dizayn Tizimlari"
      }
    },
    en: {
      sprint: {
        title: "Design Sprint Together.",
        desc: "Solve tough problems in a single week through this structured, step-by-step user experience design workshop used by the most innovative companies in the world.",
        pill1: "1-Week Prototype",
        pill2: "User Testing"
      },
      branding: {
        title: "Branding Together.",
        desc: "Create a memorable visual identity for your company, and an overall cohesive brand experience that builds trust and authority between you and your customers.",
        pill1: "Visual Identity",
        pill2: "Brand Strategy"
      },
      products: {
        title: "Digital Products Together.",
        desc: "We have a solid user-centered research and design process to create outstanding, high-converting interfaces and design systems for web and mobile products.",
        pill1: "UI/UX Architecture",
        pill2: "Design Systems"
      }
    }
  };

  const articlesData = {
    uz: [
      {
        tabLabel: "1. Ish madaniyati",
        tag: "Ish madaniyati",
        title: "Barcha kompaniyalar Argentinaning ish madaniyatidan nimalarni o'rganishi mumkin",
        meta: "Tomas Peralta • 5 daqiqalik o'qish",
        paragraphs: [
          "Masofaviy va global jamoalar tobora kengayib borayotgan bugungi davrda insoniy aloqalarning qadri har qachongidan ham yuqori. Argentinadagi ish madaniyatining eng kuchli jihati — bu ish jarayonida ham iliqlik, o'zaro ishonch va ochiq muloqotni saqlab qolishdir.",
          "Biz Indicius jamoasida loyihalarni faqat vazifalar ro'yxati sifatida emas, balki hamkorlikdagi ijodiy sayohat deb bilamiz. Kundalik uchrashuvlarda insonlarning kayfiyati va qarashlariga e'tibor qaratish ijodiy unumdorlikni keskin oshiradi.",
          "Global kompaniyalar bu tajribadan muhim saboq olishi mumkin: moslashuvchanlik, samimiy fikr almashish va jamoa ichidagi empatiya uzoq muddatli innovatsiyaning asosiy poydevoridir."
        ]
      },
      {
        tabLabel: "2. Dizayn Strategiyasi",
        tag: "Dizayn Strategiyasi",
        title: "Ijodkorlikni oching: G'oyalar yaratish san'atini mukammal egallash",
        meta: "Martin Romero • 6 daqiqalik o'qish",
        paragraphs: [
          "Ko'pchilik ilhom kutib o'tirish kerak deb o'ylaydi, ammo samarali g'oyalar tizimli jarayon natijasida tug'iladi. Dizayn Sprintlarda biz birinchi bosqichda tanqidni chetga surib, miqdor va xilma-xillikka urg'u beramiz.",
          "Crazy 8s, muammoni qayta shakllantirish va analogiya usullari jamoaga odatiy shablonlardan chiqib ketishga yordam beradi. Eng muhimi — foydalanuvchining haqiqiy og'riqli nuqtasini aniq belgilab olishdir.",
          "G'oyalar yaratishda mukammallikka shoshilmang: tez prototip yarating, foydalanuvchilar bilan sinab ko'ring va fikr-mulohazalar asosida yechimni charxlang."
        ]
      },
      {
        tabLabel: "3. Brending",
        tag: "Brending",
        title: "Sun'iy intellekt davrida qanday qilib haqiqiy brendlarni yaratish mumkin",
        meta: "Sofia Benitez • 4 daqiqalik o'qish",
        paragraphs: [
          "Sun'iy intellekt vizual kontent va matnlarni soniyalar ichida yaratish imkonini bermoqda. Biroq texnologiya qanchalik tezlashmasin, odamlar baribir samimiyat, izchillik va jonli hikoyaga ega brendlarga ishonadi.",
          "Haqiqiy brend — bu shunchaki chiroyli logotip yoki ranglar palitrasi emas. Bu kompaniyaning qadriyatlari, ovoz ohangi va foydalanuvchi bilan har bir aloqa nuqtasidagi halol munosabatidir.",
          "SI vositalaridan tezlik va tajriba uchun foydalaning, ammo brendingizning yuragi — strategiya, empatiya va o'ziga xos xarakterni inson qo'lida saqlab qoling."
        ]
      }
    ],
    en: [
      {
        tabLabel: "1. Work culture",
        tag: "Work culture",
        title: "How all companies can learn from Argentina’s work culture",
        meta: "Tomas Peralta • 5 min read",
        paragraphs: [
          "As remote and distributed teams become the norm worldwide, genuine human connection matters more than ever. One of the defining strengths of Argentine work culture is maintaining warmth, mutual trust, and candid collaboration even under tight deadlines.",
          "At Indicius, we view projects not merely as ticket backlogs, but as shared creative journeys. Making space to listen to people's perspectives in daily rituals dramatically lifts team morale and creative output.",
          "Global organizations can draw a timeless lesson here: adaptability, honest feedback, and everyday empathy are the true foundations of sustainable innovation."
        ]
      },
      {
        tabLabel: "2. Design Strategy",
        tag: "Design Strategy",
        title: "Unblock Your Creativity: Mastering the Art of Idea Generation",
        meta: "Martin Romero • 6 min read",
        paragraphs: [
          "Many teams wait passively for inspiration to strike, yet strong ideas emerge from structured exploration. During Design Sprints, we deliberately separate divergent ideation from critique so unexpected directions can surface.",
          "Techniques like Crazy 8s, problem reframing, and cross-industry analogies help teams break free from predictable patterns. Everything starts with defining the real user friction with clarity.",
          "Don't aim for perfection on the first sketch: prototype rapidly, validate with real users, and refine your solution through evidence."
        ]
      },
      {
        tabLabel: "3. Branding",
        tag: "Branding",
        title: "How to build real brands in an AI-accelerated digital landscape",
        meta: "Sofia Benitez • 4 min read",
        paragraphs: [
          "Generative AI makes it effortless to produce visuals and copy in seconds. Yet as content becomes abundant, audiences gravitate even more toward brands with authenticity, coherence, and a distinctly human voice.",
          "A real brand is far more than a logo or color palette—it is the consistent promise a company delivers across every product screen, message, and customer interaction.",
          "Use AI tools to accelerate exploration, but keep the heart of your brand—strategy, empathy, and creative judgment—firmly human-led."
        ]
      }
    ]
  };

  const teamMembers = {
    uz: [
      { name: "Tomas Peralta", role: "Hammuassis va Dizayn direktori" },
      { name: "Agustina Fainguersch", role: "Mahsulot dizayneri" },
      { name: "Martin Romero", role: "Brend strategi" },
      { name: "Camila Gomez", role: "UX tadqiqotchisi" },
      { name: "Julian Rossi", role: "Kreativ texnolog" },
      { name: "Sofia Benitez", role: "Yetakchi UI dizayner" },
      { name: "Lucas Fernandez", role: "Moushn dizayner" },
      { name: "Valentina Diaz", role: "Operatsiyalar rahbari" },
      { name: "Mateo Alvarez", role: "Frontend arxitektori" },
      { name: "Lucia Morales", role: "Dizayn Sprint fasilitatori" }
    ],
    en: [
      { name: "Tomas Peralta", role: "Co-Founder & Design Director" },
      { name: "Agustina Fainguersch", role: "Product Designer" },
      { name: "Martin Romero", role: "Brand Strategist" },
      { name: "Camila Gomez", role: "UX Researcher" },
      { name: "Julian Rossi", role: "Creative Technologist" },
      { name: "Sofia Benitez", role: "Lead UI Designer" },
      { name: "Lucas Fernandez", role: "Motion Designer" },
      { name: "Valentina Diaz", role: "Operations Lead" },
      { name: "Mateo Alvarez", role: "Frontend Architect" },
      { name: "Lucia Morales", role: "Design Sprint Facilitator" }
    ]
  };

  const uiMessages = {
    uz: {
      sending: "Yuborilmoqda...",
      sent: "Xabar yuborildi! ✨",
      newsletterSuccess: "Ajoyib! Yangiliklarga muvaffaqiyatli obuna bo'ldingiz! 🎉",
      newsletterError: "Xatolik! Iltimos, to'g'ri elektron pochta manzilini kiriting."
    },
    en: {
      sending: "Sending...",
      sent: "Message Sent! ✨",
      newsletterSuccess: "Yay! You're subscribed! 🎉",
      newsletterError: "Oops! Please enter a valid email address."
    }
  };

  // =========================================================
  // 1. Header Scroll Effect
  // =========================================================
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // =========================================================
  // 2. Mobile Menu Toggle
  // =========================================================
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  function closeMobileMenu() {
    if (!navMenu || !mobileToggle) return;
    navMenu.classList.remove('open');
    const spans = mobileToggle.querySelectorAll('span');
    if (spans.length === 3) {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const spans = mobileToggle.querySelectorAll('span');
      if (navMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        closeMobileMenu();
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // =========================================================
  // 3. Interactive Services Tabs
  // =========================================================
  const tabButtons = document.querySelectorAll('.service-tab-btn');
  const serviceHeading = document.getElementById('service-heading');
  const serviceDesc = document.getElementById('service-description');
  const pill1 = document.getElementById('service-pill-1');
  const pill2 = document.getElementById('service-pill-2');

  function renderServiceTab(tabKey, animate = true) {
    const langServices = serviceData[currentLang] || serviceData.uz;
    const item = langServices[tabKey];
    if (!item || !serviceHeading || !serviceDesc) return;

    activeServiceTab = tabKey;

    if (animate) {
      serviceHeading.style.opacity = '0';
      serviceDesc.style.opacity = '0';
      setTimeout(() => {
        serviceHeading.textContent = item.title;
        serviceDesc.textContent = item.desc;
        if (pill1) pill1.textContent = item.pill1;
        if (pill2) pill2.textContent = item.pill2;
        serviceHeading.style.opacity = '1';
        serviceDesc.style.opacity = '1';
      }, 180);
    } else {
      serviceHeading.textContent = item.title;
      serviceDesc.textContent = item.desc;
      if (pill1) pill1.textContent = item.pill1;
      if (pill2) pill2.textContent = item.pill2;
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tabKey = btn.getAttribute('data-tab');
      if (tabKey) renderServiceTab(tabKey, true);
    });
  });

  // =========================================================
  // 4. Contact Modal Controls
  // =========================================================
  const modalOverlay = document.getElementById('contact-modal');
  const openModalBtns = document.querySelectorAll('.open-contact-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const contactForm = document.getElementById('contact-form');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');

  function openContactModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeContactModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeContactModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeContactModal();
      }
    });
  }

  if (contactForm && contactSubmitBtn) {
    const btnTextSpan = contactSubmitBtn.querySelector('.btn-text');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msgs = uiMessages[currentLang] || uiMessages.uz;
      if (btnTextSpan) btnTextSpan.textContent = msgs.sending;
      contactSubmitBtn.disabled = true;

      setTimeout(() => {
        const latestMsgs = uiMessages[currentLang] || uiMessages.uz;
        if (btnTextSpan) btnTextSpan.textContent = latestMsgs.sent;
        contactSubmitBtn.style.backgroundColor = '#2ecc71';

        setTimeout(() => {
          contactForm.reset();
          const resetDict = translations[currentLang] || translations.uz;
          if (btnTextSpan) btnTextSpan.textContent = resetDict['contact.submit'];
          contactSubmitBtn.style.backgroundColor = '';
          contactSubmitBtn.disabled = false;
          closeContactModal();
        }, 1200);
      }, 800);
    });
  }

  // =========================================================
  // 5. Article Reader Modal Controls
  // =========================================================
  const articleModal = document.getElementById('article-modal');
  const closeArticleBtn = document.getElementById('close-article-btn');
  const articleTriggers = document.querySelectorAll('.open-article-modal');
  const articleTabsContainer = document.getElementById('article-modal-tabs');
  const articleModalTag = document.getElementById('article-modal-tag');
  const articleModalTitle = document.getElementById('article-modal-title');
  const articleModalMeta = document.getElementById('article-modal-meta');
  const articleModalBody = document.getElementById('article-modal-body');
  const articlePrevBtn = document.getElementById('article-prev-btn');
  const articleNextBtn = document.getElementById('article-next-btn');

  function renderArticleModal(index) {
    const list = articlesData[currentLang] || articlesData.uz;
    const total = list.length;
    activeArticleIndex = ((index % total) + total) % total;
    const article = list[activeArticleIndex];

    if (articleTabsContainer) {
      articleTabsContainer.innerHTML = '';
      list.forEach((item, idx) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = `article-modal-tab${idx === activeArticleIndex ? ' active' : ''}`;
        tab.textContent = item.tabLabel;
        tab.addEventListener('click', () => renderArticleModal(idx));
        articleTabsContainer.appendChild(tab);
      });
    }

    if (articleModalTag) articleModalTag.textContent = article.tag;
    if (articleModalTitle) articleModalTitle.textContent = article.title;
    if (articleModalMeta) articleModalMeta.textContent = article.meta;

    if (articleModalBody) {
      articleModalBody.innerHTML = '';
      article.paragraphs.forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        articleModalBody.appendChild(p);
      });
    }
  }

  function openArticleModal(index) {
    if (!articleModal) return;
    renderArticleModal(index);
    articleModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeArticleModal() {
    if (!articleModal) return;
    articleModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  articleTriggers.forEach(trigger => {
    const idx = parseInt(trigger.getAttribute('data-article-index') || '0', 10);
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openArticleModal(idx);
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openArticleModal(idx);
      }
    });
  });

  if (closeArticleBtn) {
    closeArticleBtn.addEventListener('click', closeArticleModal);
  }

  if (articleModal) {
    articleModal.addEventListener('click', (e) => {
      if (e.target === articleModal) {
        closeArticleModal();
      }
    });
  }

  if (articlePrevBtn) {
    articlePrevBtn.addEventListener('click', () => renderArticleModal(activeArticleIndex - 1));
  }

  if (articleNextBtn) {
    articleNextBtn.addEventListener('click', () => renderArticleModal(activeArticleIndex + 1));
  }

  // Close active modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (articleModal && articleModal.classList.contains('active')) {
        closeArticleModal();
      } else if (modalOverlay && modalOverlay.classList.contains('active')) {
        closeContactModal();
      }
    }
  });

  // =========================================================
  // 6. Newsletter Subscription Handling
  // =========================================================
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterMsg = document.getElementById('newsletter-msg');
  let newsletterTimer = null;

  if (newsletterForm && newsletterMsg) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const emailVal = emailInput.value.trim();
      const msgs = uiMessages[currentLang] || uiMessages.uz;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test(emailVal)) {
        newsletterMsg.textContent = msgs.newsletterSuccess;
        newsletterMsg.className = 'newsletter-message success';
        emailInput.value = '';
      } else {
        newsletterMsg.textContent = msgs.newsletterError;
        newsletterMsg.className = 'newsletter-message error';
      }

      clearTimeout(newsletterTimer);
      newsletterTimer = setTimeout(() => {
        newsletterMsg.className = 'newsletter-message';
      }, 4000);
    });
  }

  // =========================================================
  // 7. Team Avatar Interaction (Display Member details on hover)
  // =========================================================
  const avatars = document.querySelectorAll('.avatar-bubble');

  function updateTeamTitles(lang) {
    const members = teamMembers[lang] || teamMembers.uz;
    avatars.forEach((avatar, index) => {
      if (members[index]) {
        avatar.setAttribute('title', `${members[index].name} • ${members[index].role}`);
      }
    });
  }

  // =========================================================
  // 8. Interactive Language Toggle (UZ / EN)
  // =========================================================
  const langBtns = document.querySelectorAll('.lang-btn');

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.uz;
    currentLang = lang;
    document.documentElement.lang = lang;

    // Update page title & meta tags
    if (dict['meta.title']) document.title = dict['meta.title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) metaDesc.setAttribute('content', dict['meta.description']);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && dict['meta.ogTitle']) ogTitle.setAttribute('content', dict['meta.ogTitle']);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && dict['meta.ogDescription']) ogDesc.setAttribute('content', dict['meta.ogDescription']);

    // Update plain text nodes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Update HTML nodes
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Update title attributes
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) {
        el.setAttribute('title', dict[key]);
      }
    });

    // Update aria-label attributes
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // Update active service tab & team tooltips
    renderServiceTab(activeServiceTab, false);
    updateTeamTitles(lang);

    // Update open article modal if visible
    if (articleModal && articleModal.classList.contains('active')) {
      renderArticleModal(activeArticleIndex);
    }

    // Clear transient newsletter alert on language switch
    if (newsletterMsg) {
      newsletterMsg.className = 'newsletter-message';
      newsletterMsg.textContent = '';
    }
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      if (!selectedLang || selectedLang === currentLang) return;

      langBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyLanguage(selectedLang);
    });
  });

  // Initialize default Uzbek state
  applyLanguage('uz');
});
