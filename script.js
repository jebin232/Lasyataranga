/* ==========================================================================
   Lasyataranga Dance Academy — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Preloader dismissal + auto-open New Year Offer popup once/session
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader?.classList.add('hidden');
    if (!sessionStorage.getItem('lt_offer_seen')) {
      setTimeout(() => {
        if (!document.querySelector('.modal-backdrop.open')) {
          openModal('offerModal');
          sessionStorage.setItem('lt_offer_seen', '1');
        }
      }, 380);
    }
  }, 650);

  /* ------------------------------------------------------------------------
     2. Toast notification helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
  }

  /* ------------------------------------------------------------------------
     3. Sticky Scroll-Morphing Header + Active Section Highlight + Scroll Top
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const navLinks = Array.from(document.querySelectorAll('.nav-center .nav-link'));
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function handleScroll() {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 36);
    scrollTopBtn?.classList.toggle('visible', y > 420);

    // Sort by actual vertical position on page so active pill never skips a section
    const ordered = [...sections].sort((a, b) => a.offsetTop - b.offsetTop);
    let activeId = 'home';
    for (const sec of ordered) {
      const top = sec.getBoundingClientRect().top + y;
      if (y + 180 >= top) activeId = sec.id;
    }
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const openDrawerBtn = document.getElementById('openDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawer');

  function setDrawer(open) {
    mobileDrawer?.classList.toggle('open', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  openDrawerBtn?.addEventListener('click', () => setDrawer(true));
  closeDrawerBtn?.addEventListener('click', () => setDrawer(false));
  mobileDrawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));

  /* ------------------------------------------------------------------------
     5. Modal Controls (Persona, Trial, Module Details)
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m.id));
      setDrawer(false);
    }
  });

  document.querySelectorAll('.open-trial-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      setDrawer(false);
      openModal('trialModal');
    });
  });

  document.getElementById('openPersonaNav')?.addEventListener('click', () => openModal('personaModal'));
  document.getElementById('openPersonaStrip')?.addEventListener('click', () => openModal('personaModal'));
  document.getElementById('heroSwitchBtn')?.addEventListener('click', () => openModal('personaModal'));

  document.getElementById('claimOfferBtn')?.addEventListener('click', () => {
    closeModal('offerModal');
    setAdmissionTab('quick');
    document.getElementById('trialReadyBox')?.setAttribute('hidden', '');
    openModal('trialModal');
    showToast('New Year Offer (₹1,199/month) applied — enroll before 7 Jan!');
  });

  /* ------------------------------------------------------------------------
     6. Persona Personalisation State
     ------------------------------------------------------------------------ */
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroDesc = document.getElementById('heroDesc');
  const personaStatusLabel = document.getElementById('personaStatusLabel');
  const trialTrackSelect = document.getElementById('tTrack');
  const modalTrackBadge = document.getElementById('modalTrackBadge');

  // Switch between Quick Inquiry & embedded Full Google Form tabs
  const modalTabs = document.querySelectorAll('.modal-tab');
  const paneQuick = document.getElementById('paneQuick');
  const paneFull = document.getElementById('paneFull');
  const googleFormFrame = document.getElementById('googleFormFrame');

  function setAdmissionTab(tab) {
    modalTabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-modal-tab') === tab));
    paneQuick?.classList.toggle('active', tab === 'quick');
    paneFull?.classList.toggle('active', tab === 'full');
    if (tab === 'full' && googleFormFrame && !googleFormFrame.getAttribute('src')) {
      googleFormFrame.setAttribute('src', googleFormFrame.getAttribute('data-src') || '');
    }
  }

  modalTabs.forEach(tabBtn => {
    tabBtn.addEventListener('click', () => setAdmissionTab(tabBtn.getAttribute('data-modal-tab')));
  });

  document.querySelectorAll('.persona-option').forEach(option => {
    option.addEventListener('click', () => {
      const mode = option.getAttribute('data-persona');
      if (mode === 'child') {
        heroSubtitle.textContent = 'Kids Semi-Classical Dance Coaching (Ages 5+)';
        personaStatusLabel.textContent = 'Kids Semi-Classical Track (Ages 5+)';
        if (modalTrackBadge) modalTrackBadge.innerHTML = 'Selected Track: <strong>Kids Semi-Classical (Ages 5+)</strong>';
        if (trialTrackSelect) trialTrackSelect.selectedIndex = 0;
        showToast('Kids Track selected — opening admission form!');
      } else {
        heroSubtitle.textContent = 'Adult Semi-Classical Dance Coaching';
        personaStatusLabel.textContent = 'Adult Learner Track (Beginners Welcome)';
        if (modalTrackBadge) modalTrackBadge.innerHTML = 'Selected Track: <strong>Adult Learner (Beginners Welcome)</strong>';
        if (trialTrackSelect) trialTrackSelect.selectedIndex = 1;
        showToast('Adult Track selected — opening admission form!');
      }
      sessionStorage.setItem('lt_persona_seen', '1');
      closeModal('personaModal');
      setAdmissionTab('quick');
      document.getElementById('trialReadyBox')?.setAttribute('hidden', '');
      openModal('trialModal');
    });
  });

  /* ------------------------------------------------------------------------
     7. Hero Rhythm Waveform Toggle
     ------------------------------------------------------------------------ */
  const rhythmToggle = document.getElementById('rhythmToggle');
  const heroWaveform = document.getElementById('heroWaveform');
  const playIcon = document.getElementById('playIcon');
  const rhythmText = document.getElementById('rhythmText');
  let playing = true;

  rhythmToggle?.addEventListener('click', () => {
    playing = !playing;
    heroWaveform?.classList.toggle('paused', !playing);
    if (playIcon) {
      playIcon.innerHTML = playing
        ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
        : '<polygon points="6,4 20,12 6,20"/>';
    }
    if (rhythmText) {
      rhythmText.textContent = playing ? '8-Beat Keherwa Rhythm · Live' : 'Rhythm Paused';
    }
  });
  // Set initial icon to pause since animation is live
  if (playIcon) {
    playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
  }

  /* ------------------------------------------------------------------------
     8. Events Spotlight Carousel
     ------------------------------------------------------------------------ */
  const slides = Array.from(document.querySelectorAll('.spotlight-slide'));
  const dots = Array.from(document.querySelectorAll('.spotlight-dot'));
  let slideIdx = 0;

  function goToSlide(index) {
    slideIdx = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === slideIdx));
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIdx));
  }

  document.getElementById('nextSlide')?.addEventListener('click', () => goToSlide(slideIdx + 1));
  document.getElementById('prevSlide')?.addEventListener('click', () => goToSlide(slideIdx - 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));
  setInterval(() => goToSlide(slideIdx + 1), 6500);

  /* ------------------------------------------------------------------------
     9. Module Filter Pills & Detail Modal
     ------------------------------------------------------------------------ */
  const moduleData = {
    abhinaya: {
      tag: 'Expression Pillar',
      title: 'Abhinaya & Hastamudras',
      desc: 'Master the emotional heart of semi-classical dance — poetic eye movements, soft neck glides, and articulate single & double hand mudras that bring every song lyric alive.',
      points: [
        'Asamyuta & Samyuta Hastamudras for expressive storytelling',
        'Navarasa (nine emotions) simplified for modern semi-classical pieces',
        'Eye-line focus and serene facial framing for stage & camera'
      ]
    },
    ghungroo: {
      tag: 'Foundation Pillar',
      title: 'Rhythm, Footwork & Ghungroo',
      desc: 'Build crisp timing, joyful stamina, and graceful groundedness through semi-classical footwork drills designed for beginners and advancing dancers alike.',
      points: [
        'Understanding 8-beat Keherwa and 6-beat Dadra musical cycles',
        'Balanced posture, ankle alignment, and clean rhythmic steps',
        'Introduction to wearing and dancing confidently with ghungroo bells'
      ]
    },
    fusion: {
      tag: 'Contemporary Flow Pillar',
      title: 'Lyrical Semi-Classical Flow',
      desc: 'Where classical geometry meets soft, breathable fluidity. Learn sweeping turns, graceful arm arcs, and effortless transitions suited to timeless melodies.',
      points: [
        'Soft torso bends, spirals, and continuous wave-like arm lines',
        'Controlled spinning technique without dizziness',
        'Seamless linking of classical mudras with modern lyrical music'
      ]
    },
    choreography: {
      tag: 'Performance Pillar',
      title: 'Stage & Repertoire Choreography',
      desc: 'Turn practice into unforgettable performances. Learn full-length semi-classical songs polished with spacing, formations, costume poise, and audience connection.',
      points: [
        'Curated semi-classical song routines updated every season',
        'Group formations and solo stage presence coaching',
        'Recital, cultural event, and camera-ready polish'
      ]
    }
  };

  const filterPills = document.querySelectorAll('.filter-pill');
  const moduleCards = document.querySelectorAll('.module-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');
      filterPills.forEach(p => p.classList.toggle('active', p === pill));
      moduleCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  moduleCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-module');
      const info = moduleData[key];
      if (!info) return;
      document.getElementById('modModalTag').textContent = info.tag;
      document.getElementById('modModalTitle').textContent = info.title;
      document.getElementById('modModalDesc').textContent = info.desc;
      document.getElementById('modModalList').innerHTML = info.points
        .map(pt => `<li><span class="check-dot">✓</span> ${pt}</li>`)
        .join('');
      openModal('moduleModal');
    });
  });

  /* ------------------------------------------------------------------------
     10. Interactive Roots / Heritage Selector
     ------------------------------------------------------------------------ */
  const heritageInfo = {
    lasya: {
      label: 'Core Aesthetic',
      title: 'Lasya — Soft, Expressive Grace',
      desc: 'Our academy’s very name celebrates Lasya: gentle swaying curves, serene elegance, and emotional warmth woven through every semi-classical step.'
    },
    mudra: {
      label: 'Visual Language',
      title: 'Sculptural Hastamudras',
      desc: 'Borrowed respectfully from classical vocabulary and softened for lyrical storytelling, hand mudras give meaning to blossoms, waves, emotions, and lyrics.'
    },
    spins: {
      label: 'Musical Pulse',
      title: 'Lyrical Spins & Ghungroo Timing',
      desc: 'Poised turns and light footwork bring sparkling musicality without losing the calm balance that defines graceful semi-classical dance.'
    },
    cinema: {
      label: 'Today’s Expression',
      title: 'Modern Semi-Classical Storytelling',
      desc: 'Bringing classical elegance to beloved contemporary and devotional compositions — making heritage dance approachable, expressive, and joyful for every generation.'
    }
  };

  function setHeritage(key) {
    const data = heritageInfo[key];
    if (!data) return;
    document.getElementById('heritageOriginLabel').textContent = data.label;
    document.getElementById('heritageOriginTitle').textContent = data.title;
    document.getElementById('heritageOriginDesc').textContent = data.desc;
    document.querySelectorAll('.heritage-chip').forEach(c => {
      c.classList.toggle('active', c.getAttribute('data-origin') === key);
    });
  }

  document.querySelectorAll('.heritage-chip, .heritage-pin').forEach(el => {
    el.addEventListener('click', () => setHeritage(el.getAttribute('data-origin')));
  });

  /* ------------------------------------------------------------------------
     11. Single-Open FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(other => {
        other.classList.remove('open');
        const p = other.querySelector('.faq-panel');
        if (p) p.style.maxHeight = '0px';
      });
      if (!isOpen && panel) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ------------------------------------------------------------------------
     12. Scroll Reveal, Stat Counters & Progress Bars
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.getAttribute('data-target') || 0);
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else counter.textContent = String(target);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(counter);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  const progressObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.progress-fill').forEach(bar => {
        bar.style.width = bar.getAttribute('data-width') || '0%';
      });
      progressObserver.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  const progressStack = document.getElementById('progressStack');
  if (progressStack) progressObserver.observe(progressStack);

  /* ------------------------------------------------------------------------
     13. Masked Phone Reveal, WhatsApp & Official Google Form Integration
     ------------------------------------------------------------------------ */
  // Phone assembled dynamically to reduce casual scraping (+91 86104 52001)
  const phoneParts = ['86104', '52001'];
  const fullDisplay = `+91 ${phoneParts[0]} ${phoneParts[1]}`;
  const rawDigits = `91${phoneParts[0]}${phoneParts[1]}`;
  let phoneRevealed = false;

  document.querySelectorAll('[data-reveal-phone]').forEach(btn => {
    btn.addEventListener('click', () => {
      phoneRevealed = !phoneRevealed;
      document.querySelectorAll('[data-phone-display]').forEach(el => {
        el.textContent = phoneRevealed ? fullDisplay : '+91 861•• ••001';
      });
      document.querySelectorAll('[data-reveal-phone]').forEach(b => {
        b.textContent = b.classList.contains('inline-reveal-btn')
          ? (phoneRevealed ? '(hide)' : '(reveal)')
          : (phoneRevealed ? 'Hide' : 'Reveal');
      });
      document.querySelectorAll('[data-call-phone]').forEach(link => {
        if (phoneRevealed) {
          link.href = `tel:+${rawDigits}`;
          link.hidden = false;
        } else {
          link.hidden = true;
        }
      });
    });
  });

  // Paste your deployed Google Apps Script Web App URL (/exec) below to save
  // every inquiry directly to Google Sheets AND email lasyatarangadanceacademy@gmail.com
  const GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyN2ADniAqBq2z6u9s4mcgj5hrpgFvdfWWdWGLKjTrcpBATRdfk5fZbHFlbr7H0oI_g/exec';

  async function saveToSheetAndEmail(payload) {
    if (!GOOGLE_SHEET_WEBHOOK_URL) return false;
    try {
      await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return true;
    } catch (err) {
      return false;
    }
  }

  // Official Google Admission Form pre-fill helper (also offered after saving!)
  const GOOGLE_FORM_VIEW_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSegayblh0LcVa7gwH1LRIumNXJR0n76Z7z3Tu-qSc1d3NZWvg/viewform';
  const ENTRY = {
    name: 'entry.1352913978',
    phone: 'entry.1058826591',
    email: 'entry.304784475',
    schedule: 'entry.1918912515',
    notes: 'entry.692393080'
  };

  function buildPrefilledGoogleFormUrl({ name, phone, email, schedule, notes }) {
    const params = new URLSearchParams({ usp: 'pp_url' });
    if (name) params.set(ENTRY.name, name);
    if (phone) params.set(ENTRY.phone, phone);
    if (email) params.set(ENTRY.email, email);
    if (schedule) params.set(ENTRY.schedule, schedule);
    if (notes) params.set(ENTRY.notes, notes);
    return `${GOOGLE_FORM_VIEW_URL}?${params.toString()}`;
  }

  document.getElementById('contactForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent || 'Continue to Admission Form →';
    const payload = {
      source: 'On-Page Admission Inquiry',
      track: personaStatusLabel?.textContent || 'All Learners',
      name: document.getElementById('cName')?.value.trim() || '',
      phone: document.getElementById('cPhone')?.value.trim() || '',
      email: document.getElementById('cEmail')?.value.trim() || '',
      schedule: document.getElementById('cSchedule')?.value || '',
      notes: document.getElementById('cNotes')?.value.trim() || ''
    };
    const url = buildPrefilledGoogleFormUrl(payload);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }
    const savedDirectly = await saveToSheetAndEmail(payload);
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }

    const box = document.getElementById('contactReadyBox');
    const link = document.getElementById('contactReadyLink');
    if (link) link.href = url;
    if (box) {
      box.querySelector('strong').textContent = savedDirectly
        ? 'Inquiry received! Thank you.'
        : 'Your pre-filled admission link is ready!';
      box.querySelector('p').textContent = savedDirectly
        ? 'We saved your details and notified our team. You can also complete the full Google Admission Form below:'
        : 'Click below to complete and submit the official Google Form:';
      box.hidden = false;
    }
    if (!savedDirectly) window.open(url, '_blank', 'noopener');
    showToast(savedDirectly
      ? `Thank you, ${payload.name || 'dancer'}! Your inquiry was sent.`
      : `Google Admission Form ready for ${payload.name || 'you'}!`);
    form.reset();
  });

  document.getElementById('trialForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent || 'Continue to Google Form →';
    const payload = {
      source: 'Enroll Now Modal (Quick Inquiry)',
      track: personaStatusLabel?.textContent || 'All Learners',
      name: document.getElementById('tName')?.value.trim() || '',
      phone: document.getElementById('tPhone')?.value.trim() || '',
      email: document.getElementById('tEmail')?.value.trim() || '',
      schedule: document.getElementById('tTrack')?.value || '',
      notes: `Submitted via Enroll Now popup (${personaStatusLabel?.textContent || 'All Learners'}).`
    };
    const url = buildPrefilledGoogleFormUrl(payload);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }
    const savedDirectly = await saveToSheetAndEmail(payload);
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }

    const box = document.getElementById('trialReadyBox');
    const link = document.getElementById('trialReadyLink');
    if (link) link.href = url;
    if (box) {
      box.querySelector('strong').textContent = savedDirectly
        ? 'Inquiry received! Thank you.'
        : 'Your details are ready!';
      box.querySelector('p').textContent = savedDirectly
        ? 'We saved your details and notified our team. You can also complete the full Google Admission Form below:'
        : 'Click below to open your pre-filled Google Admission Form and complete submission:';
      box.hidden = false;
    }
    if (!savedDirectly) window.open(url, '_blank', 'noopener');
    showToast(savedDirectly
      ? `Thank you, ${payload.name || 'dancer'}! Your inquiry was sent.`
      : 'Click "Open Pre-Filled Google Form" to finish!');
    if (savedDirectly) form.reset();
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput?.value.trim() || '';
    const payload = {
      source: 'Footer Newsletter Subscribe',
      track: personaStatusLabel?.textContent || 'All Learners',
      name: '',
      phone: '',
      email,
      schedule: '',
      notes: 'Subscribed for batch updates & recitals.'
    };
    const savedDirectly = await saveToSheetAndEmail(payload);
    if (!savedDirectly) {
      window.open(buildPrefilledGoogleFormUrl(payload), '_blank', 'noopener');
    }
    showToast(savedDirectly
      ? 'Subscribed! We saved your email for batch updates.'
      : 'Opening Google Form to register your email for updates!');
    e.target.reset();
  });

  document.getElementById('whatsappBtn')?.addEventListener('click', () => {
    const msg = encodeURIComponent('Namaste! I would like to inquire about semi-classical dance coaching at Lasyataranga Dance Academy.');
    window.open(`https://wa.me/${rawDigits}?text=${msg}`, '_blank', 'noopener');
  });
});
