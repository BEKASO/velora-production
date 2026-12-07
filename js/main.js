/**
 * VELORA CINEMATIC PRODUCTION — MAIN CONTROLLER
 */

(function () {
  'use strict';

  // Remove loading class once DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('is-loading');
  });

  /* -------------------------------------------------------------
     1. CUSTOM CINEMATIC CURSOR
  ------------------------------------------------------------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorLabel = document.querySelector('.cursor-label');

  if (cursorDot && cursorLabel && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let dotX = mouseX;
    let dotY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const renderCursor = () => {
      dotX += (mouseX - dotX) * 0.22;
      dotY += (mouseY - dotY) * 0.22;
      cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      cursorLabel.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    // Interactive element hover labels
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const label = target.getAttribute('data-cursor');
        cursorLabel.textContent = label;
        cursorLabel.setAttribute('data-active', '1');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        cursorLabel.setAttribute('data-active', '0');
      }
    });
  }

  /* -------------------------------------------------------------
     2. NAVBAR SCROLL & MOBILE MENU
  ------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }, { passive: true });

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
      });
    });
  }

  /* -------------------------------------------------------------
     3. VIDEO HOVER PREVIEW & MODAL PLAYER
  ------------------------------------------------------------- */
  const videoContainers = document.querySelectorAll('.video-container');
  const videoModal = document.getElementById('videoModal');
  const modalVideoPlayer = document.getElementById('modalVideoPlayer');
  const modalVideoTitle = document.getElementById('modalVideoTitle');
  const closeVideoModal = document.getElementById('closeVideoModal');

  // Video hover preview
  videoContainers.forEach((container) => {
    const video = container.querySelector('.card-video');

    container.addEventListener('mouseenter', () => {
      if (video) {
        video.play().catch(() => {});
      }
    });

    container.addEventListener('mouseleave', () => {
      if (video) {
        video.pause();
      }
    });

    // Open video in modal
    container.addEventListener('click', () => {
      const videoSrc = container.getAttribute('data-video');
      const title = container.getAttribute('data-title') || 'Velora Film';

      if (modalVideoPlayer && videoModal) {
        modalVideoPlayer.src = videoSrc;
        if (modalVideoTitle) modalVideoTitle.textContent = title;
        videoModal.classList.add('is-active');
        videoModal.setAttribute('aria-hidden', 'false');
        modalVideoPlayer.play().catch(() => {});
      }
    });
  });

  // Keyboard access for cards exposed as buttons
  document.querySelectorAll('.video-container[role="button"]').forEach((container) => {
    container.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        container.click();
      }
    });
  });

  // Fit the player to the film: portrait films get a portrait frame
  if (modalVideoPlayer && videoModal) {
    modalVideoPlayer.addEventListener('loadedmetadata', () => {
      videoModal.classList.toggle('is-portrait', modalVideoPlayer.videoHeight > modalVideoPlayer.videoWidth);
    });
  }

  const hideVideoModal = () => {
    if (videoModal && modalVideoPlayer) {
      videoModal.classList.remove('is-active');
      videoModal.setAttribute('aria-hidden', 'true');
      modalVideoPlayer.pause();
      modalVideoPlayer.src = '';
    }
  };

  if (closeVideoModal) closeVideoModal.addEventListener('click', hideVideoModal);
  if (videoModal) {
    videoModal.querySelector('.modal-backdrop').addEventListener('click', hideVideoModal);
  }

  /* -------------------------------------------------------------
     4. PHOTOGRAPHY LIGHTBOX (MAZAJ AL QAHWA)
  ------------------------------------------------------------- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const photoModal = document.getElementById('photoModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closePhotoModal = document.getElementById('closePhotoModal');

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-img');
      const caption = item.getAttribute('data-caption') || 'مزاج القهوة / تصوير فوتوغرافي';

      if (lightboxImg && photoModal) {
        lightboxImg.src = src;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        photoModal.classList.add('is-active');
        photoModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  const hidePhotoModal = () => {
    if (photoModal && lightboxImg) {
      photoModal.classList.remove('is-active');
      photoModal.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
    }
  };

  if (closePhotoModal) closePhotoModal.addEventListener('click', hidePhotoModal);
  if (photoModal) {
    photoModal.querySelector('.modal-backdrop').addEventListener('click', hidePhotoModal);
  }

  // Keyboard close for both modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideVideoModal();
      hidePhotoModal();
    }
  });

  /* -------------------------------------------------------------
     5. PORTFOLIO FILTERING
  ------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.removeAttribute('data-hidden');
        } else {
          card.setAttribute('data-hidden', 'true');
        }
      });
    });
  });

  /* -------------------------------------------------------------
     6. AMBIENT SOUND SYNTHESIZER (WEB AUDIO API)
  ------------------------------------------------------------- */
  const soundBtn = document.getElementById('soundBtn');
  let audioCtx = null;
  let isSoundOn = false;
  let masterGain = null;
  let oscNodes = [];

  const initAmbientAudio = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);

    // Warm Low-pass filter
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, audioCtx.currentTime);

    masterGain.connect(filter);
    filter.connect(audioCtx.destination);

    // 3 harmonic sine oscillators creating warm cinematic depth (Root 55Hz, 110Hz, 165Hz)
    const freqs = [55, 110, 164.8];
    freqs.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      oscGain.gain.setValueAtTime(0.04 / (idx + 1), audioCtx.currentTime);

      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      oscNodes.push(osc);
    });
  };

  const toggleSound = () => {
    if (!audioCtx) {
      initAmbientAudio();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (isSoundOn) {
      // Fade out
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
      soundBtn.classList.remove('is-playing');
      soundBtn.querySelector('.sound-text').textContent = 'SOUND OFF';
      isSoundOn = false;
    } else {
      // Fade in
      masterGain.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 1.2);
      soundBtn.classList.add('is-playing');
      soundBtn.querySelector('.sound-text').textContent = 'SOUND ON';
      isSoundOn = true;
    }
  };

  if (soundBtn) {
    soundBtn.addEventListener('click', toggleSound);
  }

  /* -------------------------------------------------------------
     7. WHATSAPP INQUIRY FORM HANDLER
  ------------------------------------------------------------- */
  const projectForm = document.getElementById('projectForm');
  if (projectForm) {
    projectForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const company = document.getElementById('companyName').value.trim() || 'غير محدد';
      const service = document.getElementById('serviceSelect').value;
      const city = document.getElementById('citySelect').value.trim();
      const details = document.getElementById('projectDetails').value.trim() || 'لا توجد ملاحظات إضافية';

      const message = `مرحباً استوديو ڤيلورا (Velora)،%0A` +
        `أرغب في بدء مشروع إنتاج بصري جديد معكـم:%0A%0A` +
        `• *الاسم الكريم:* ${encodeURIComponent(name)}%0A` +
        `• *الجهة / الشركة:* ${encodeURIComponent(company)}%0A` +
        `• *الخدمة المطلوبة:* ${encodeURIComponent(service)}%0A` +
        `• *المدينة / المنطقة:* ${encodeURIComponent(city)}%0A` +
        `• *تفاصيل وملاحظات المشروع:*%0A${encodeURIComponent(details)}%0A%0A` +
        `بانتظار تواصلكم لمناقشة خطة الإنتاج والتنفيذ.`;

      const whatsappNumber = '966580430494';
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* -------------------------------------------------------------
     8. BILINGUAL TRANSLATION (ARABIC <-> ENGLISH)
  ------------------------------------------------------------- */
  const translations = {
    ar: {
      soundOff: 'SOUND OFF',
      soundOn: 'SOUND ON',
      navWork: 'الأعمال',
      navPhoto: 'التصوير الفوتوغرافي',
      navServices: 'الخدمات',
      navAi: 'الذكاء الاصطناعي',
      navCoverage: 'التغطية',
      navContact: 'تواصل',
      navCta: 'ابدأ مشروعك',
      heroBadge: 'SAUDI VISUAL PRODUCTION / RIYADH • استوديو إنتاج بصري سعودي',
      heroH1A: 'لا نصنع مجرد محتوى..',
      heroH1B: 'بل نبتكر بُعداً بصرياً يُخلّد علامتك.',
      heroDesc: 'سينما، تصوير تجاري، مونتاج احترافي، وذكاء اصطناعي لصناعة حضور بصري استثنائي ولا يُنسى في كافة مدن المملكة.',
      heroBtnExplore: 'استكشف الأعمال',
      heroBtnStart: 'ابدأ مشروعك',
      scrollNote: 'SCROLL TO EXPERIENCE',
      statementH2A: 'الأعمال التي تتحدث بصرياً',
      statementH2B: 'قبل أن نتحدث عنها.',
      statementText: 'في ڤيلورا، لا نؤمن باللقطات العابرة. نصنع لغة سينمائية متكاملة تبدأ من الفكرة والهوية، وتكتمل في أدق تفاصيل الإطار الأخير — بإيقاع محسوب، إضاءة مدروسة، وتكوينات تمنح علامتك الثقل البصري الذي تستحقه.',
      workHeadA: 'اختيارات سينمائية من',
      workHeadB: 'أعمالنا.',
      workCta: 'هل لديك فكرة مشروع؟ تواصل معنا',
      filterAll: 'الكل (All)',
      filterRealEstate: 'عقارات فاخرة (Real Estate)',
      filterComm: 'إعلانات وأطعمة (Commercials)',
      filterInst: 'جهات وجمعيات (Institutional)',
      awnDesc: 'جمعية عون لعلاج الإدمان بعسير — فيلم تعريفي',
      filterEvents: 'فعاليات ومعارض (Events)',
      filterAi: 'الذكاء الاصطناعي (AI Visuals)',
      playVideo: 'تشغيل الفيديو',
      askFilm: 'أبغى فيلم مثل هذا',
      photoHeadA: 'معرض التصوير التجاري:',
      photoHeadB: 'مزاج القهوة.',
      photoDesc: 'سلسلة تصوير فوتوغرافي تجاري فاخر تُجسّد دفء وتفاصيل القهوة المختصة، بضبط دقيق للإضاءة والظلال وزوايا الرؤية السينمائية.',
      servHeadA: 'من الفكرة',
      servHeadB: 'إلى الإطار الأخير.',
      servDesc: 'منظومة إنتاج متكاملة مصممة لخدمة العلامات التجارية والمشاريع الرائدة التي تبحث عن بصمة بصرية لا تضاهى.',
      s1: 'تصوير العقارات الفاخرة والمشاريع الكبرى والضيافة',
      s2: 'التصوير الجوي السينمائي وطائرات الـ FPV السريعة',
      s3: 'الأفلام الإعلانية والحملات الترويجية والسرد القصصي',
      s4: 'إعلانات المطاعم والكافيهات وتصوير الأطعمة الفاخرة',
      s5: 'التغطيات السينمائية للمعارض والفعاليات والمؤتمرات',
      s6: 'الإنتاج البصري الهجين المدعوم بالذكاء الاصطناعي',
      s7: 'المونتاج الاحترافي، التصحيح والتلوين السينمائي وهندسة الصوت',
      aiH2A: 'حين يلتقي التصوير',
      aiH2B: 'بـ الذكاء الاصطناعي.',
      aiDesc: 'تجارب بصرية هجينة تمزج بين مهارات الإخراج الفعلي وأحدث تقنيات الذكاء الاصطناعي التوليدي، لبناء عوالم ومفاهيم بصرية استثنائية تتجاوز حدود الواقع وتمنح حملتك تفوقاً لا يُمحى.',
      aiLink: 'استشرنا حول مشاريع AI Visuals',
      visionH2A: 'نرى الصورة',
      visionH2B: 'قبل أن تصبح صورة.',
      covH2A: 'من الرياض',
      covH2B: 'إلى العلا ونيوم.',
      covDesc: 'طواقم تصوير وإنتاج متحركة ومجهزة بأحدث المعدات السينمائية لتغطية كافة مشاريع المملكة برؤية موحدة وأعلى معايير الجودة العالمية.',
      contactH2A: 'خلّنا نصنع حضوراً',
      contactH2B: 'بصرياً لا يُنسى.',
      contactDesc: 'أخبرنا عن فكرة مشروعك، وسنقوم بتحويلها إلى اتجاه إخراجي مدروس وخطة إنتاج متكاملة تنطلق فوراً.',
      lblClientName: 'الاسم الكريم *',
      lblCompanyName: 'اسم الشركة أو العلامة',
      lblService: 'الخدمة المطلوبة *',
      lblCity: 'المدينة أو المنطقة *',
      lblDetails: 'تفاصيل الفكرة والمشروع',
      btnSubmit: 'إرسال وبدء المشروع عبر واتساب',
      fLinks: 'روابط سريعة',
      fSocial: 'منصات التواصل',
      crText: 'السجل التجاري: 7054945295',
      backTop: 'العودة للأعلى ↑',
      navGrade: 'تلوين الصورة',
      heroBtnReel: 'عرض الفيلم الترويجي 🔊',
      gradeHeadA: 'من لقطة الكاميرا الخام..',
      gradeHeadB: 'إلى الإطار السينمائي.',
      gradeDesc: 'اسحب المؤشر التفاعلي يميناً ويساراً لاكتشاف التحول البصري الجذري بين لقطة المستشعر الخام (Flat S-Log) والمعالجة اللونية السينمائية الفاخرة المعتمدة لدى ڤيلورا.',
      tagBefore: 'RAW / FLAT LOG (قبل التلوين)',
      tagAfter: 'VELORA CINEMATIC GRADE (بعد التلوين)',
      floatChat: 'ابدأ مشروعك عبر واتساب'
    },
    en: {
      soundOff: 'SOUND OFF',
      soundOn: 'SOUND ON',
      navWork: 'Work',
      navPhoto: 'Photography',
      navServices: 'Services',
      navAi: 'AI Studio',
      navCoverage: 'Coverage',
      navContact: 'Contact',
      navCta: 'Start a Project',
      heroBadge: 'SAUDI VISUAL PRODUCTION / RIYADH • EST. SAUDI STUDIO',
      heroH1A: "We don't just craft content..",
      heroH1B: 'We architect a visual dimension.',
      heroDesc: 'Cinematic film, commercial photography, precision color grading, and creative AI engineered to establish an unforgettable brand presence.',
      heroBtnExplore: 'Explore Work',
      heroBtnStart: 'Start a Project',
      scrollNote: 'SCROLL TO EXPERIENCE',
      statementH2A: 'The work that speaks visually',
      statementH2B: 'before we ever say a word.',
      statementText: 'At Velora, we reject fleeting content. We craft a holistic cinematic language originating from your brand identity and culminating in every frame with calculated rhythm and masterful illumination.',
      workHeadA: 'Selected Cinema from',
      workHeadB: 'Our Portfolio.',
      workCta: 'Have a project in mind? Contact us',
      filterAll: 'All',
      filterRealEstate: 'Luxury Real Estate',
      filterComm: 'Commercials & F&B',
      filterInst: 'Institutional',
      awnDesc: 'Awn Association for addiction treatment, Asir. Institutional film',
      filterEvents: 'Exhibitions & Events',
      filterAi: 'AI Visuals',
      playVideo: 'Play Film',
      askFilm: 'I want a film like this',
      photoHeadA: 'Commercial Photography:',
      photoHeadB: 'Mazaj Al Qahwa.',
      photoDesc: 'A premium commercial photography series capturing the warmth, rich aroma, and artisanal extraction of specialty coffee with chiaroscuro precision.',
      servHeadA: 'From Concept',
      servHeadB: 'To Final Frame.',
      servDesc: 'A comprehensive visual production ecosystem designed for visionary brands seeking an indelible aesthetic signature.',
      s1: 'Luxury Real Estate, Architectural & Hospitality Film',
      s2: 'High-speed FPV & High-Altitude Aerial Cinematography',
      s3: 'Brand Films, Narrative Storytelling & Commercials',
      s4: 'Food & Beverage Campaigns & Product Styling',
      s5: 'Large-scale Exhibitions & Live Event Cinematography',
      s6: 'AI-Powered Generative Visuals & Conceptual Worlds',
      s7: 'Editorial Post-Production, Master Color Grading & Sound',
      aiH2A: 'Where Cinematography Meets',
      aiH2B: 'Generative Intelligence.',
      aiDesc: 'Hybrid visual experiences synthesizing physical directorial craft with cutting-edge generative AI to construct impossible aesthetics and bold campaign statements.',
      aiLink: 'Inquire About AI Visuals',
      visionH2A: 'We visualize the frame',
      visionH2B: 'before it exists.',
      covH2A: 'From Riyadh',
      covH2B: 'to AlUla & NEOM.',
      covDesc: 'Agile cinematic production units mobilized across the Kingdom to deliver world-class visual standard in every landscape.',
      contactH2A: "Let's architect an",
      contactH2B: 'unforgettable presence.',
      contactDesc: 'Share your vision with us, and we will formulate a distinct directorial treatment and actionable production timeline.',
      lblClientName: 'Your Full Name *',
      lblCompanyName: 'Company or Brand Name',
      lblService: 'Desired Service *',
      lblCity: 'City / Region *',
      lblDetails: 'Project Vision & Brief',
      btnSubmit: 'Launch Project via WhatsApp',
      fLinks: 'Navigation',
      fSocial: 'Connect',
      crText: 'Commercial Registration: 7054945295',
      backTop: 'Back to top ↑',
      navGrade: 'Color Science',
      heroBtnReel: 'Play Showreel with Sound 🔊',
      gradeHeadA: 'From Raw Sensor Capture..',
      gradeHeadB: 'To Master Cinematic Grade.',
      gradeDesc: 'Drag the interactive slider to reveal the transformative power of our color grading suite from flat camera log to our signature obsidian and gold aesthetic.',
      tagBefore: 'RAW / S-LOG3 (BEFORE)',
      tagAfter: 'VELORA MASTER GRADE (AFTER)',
      floatChat: 'Start Project via WhatsApp'
    }
  };

  const langBtn = document.getElementById('langBtn');
  let currentLang = 'ar';

  const applyLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update all translatable elements
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // Each film's WhatsApp message follows the language
    document.querySelectorAll('.ask-link').forEach((link) => {
      const text = lang === 'ar'
        ? `السلام عليكم، شفت فيلم "${link.dataset.ar}" في موقعكم وأبغى فيلم مثله.`
        : `Hello Velora, I saw "${link.dataset.en}" on your website and I want a film like it.`;
      link.href = 'https://wa.me/966580430494?text=' + encodeURIComponent(text);
    });

    if (langBtn) {
      const curr = langBtn.querySelector('.curr-lang');
      const other = langBtn.querySelector('.other-lang');
      if (curr && other) {
        curr.textContent = lang === 'ar' ? 'EN' : 'AR';
        other.textContent = lang === 'ar' ? 'العربية' : 'English';
      }
    }

    localStorage.setItem('velora_lang', lang);
  };

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
  }

  // Restore preferred language if saved
  const savedLang = localStorage.getItem('velora_lang');
  if (savedLang && savedLang !== 'ar') {
    applyLanguage(savedLang);
  }

  /* -------------------------------------------------------------
     9. COLOR GRADING BEFORE / AFTER SLIDER
  ------------------------------------------------------------- */
  const colorSlider = document.getElementById('colorSlider');
  const compHandle = document.getElementById('compHandle');

  if (colorSlider && compHandle) {
    let pos = 50;

    // One value drives both the reveal and the handle, in either language
    const setPos = (pct) => {
      pos = Math.min(100, Math.max(0, pct));
      colorSlider.style.setProperty('--pos', pos + '%');
      compHandle.setAttribute('aria-valuenow', Math.round(pos));
    };
    const follow = (e) => {
      const rect = colorSlider.getBoundingClientRect();
      setPos(((e.clientX - rect.left) / rect.width) * 100);
    };

    colorSlider.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      colorSlider.setPointerCapture(e.pointerId);
      follow(e);
    });
    colorSlider.addEventListener('pointermove', (e) => {
      if (colorSlider.hasPointerCapture(e.pointerId)) follow(e);
    });

    compHandle.addEventListener('keydown', (e) => {
      const next = { ArrowLeft: pos - 5, ArrowRight: pos + 5, Home: 0, End: 100 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      setPos(next);
    });
  }

  /* -------------------------------------------------------------
     10. HERO REEL PLAY WITH AUDIO
  ------------------------------------------------------------- */
  const playHeroReel = document.getElementById('playHeroReel');
  if (playHeroReel && modalVideoPlayer && videoModal) {
    playHeroReel.addEventListener('click', () => {
      modalVideoPlayer.src = 'assets/videos/event-coverage.mp4';
      if (modalVideoTitle) modalVideoTitle.textContent = 'Velora Production Showreel / الفيلم الترويجي';
      videoModal.classList.add('is-active');
      videoModal.setAttribute('aria-hidden', 'false');
      modalVideoPlayer.muted = false;
      modalVideoPlayer.play().catch(() => {});
    });
  }

})();
