/* ==========================================================================
   Lasyataranga Dance Academy — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Preloader dismissal
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader?.classList.add('hidden');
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

    let activeId = 'home';
    for (const sec of sections) {
      if (y >= sec.offsetTop - 160) activeId = sec.id;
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

  /* ------------------------------------------------------------------------
     6. Persona Personalisation State
     ------------------------------------------------------------------------ */
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroDesc = document.getElementById('heroDesc');
  const personaStatusLabel = document.getElementById('personaStatusLabel');
  const trialTrackSelect = document.getElementById('tTrack');

  document.querySelectorAll('.persona-option').forEach(option => {
    option.addEventListener('click', () => {
      const mode = option.getAttribute('data-persona');
      if (mode === 'child') {
        heroSubtitle.textContent = 'Kids Semi-Classical Dance Coaching (Ages 5+)';
        heroDesc.textContent = 'Warm, structured 45–60 minute semi-classical sessions for children ages 5+. Young dancers build focus, expressive confidence, and love for Indian grace.';
        personaStatusLabel.textContent = 'Kids Semi-Classical Track (Ages 5+)';
        if (trialTrackSelect) trialTrackSelect.selectedIndex = 0;
        showToast('Personalised for Kids Semi-Classical Coaching');
      } else {
        heroSubtitle.textContent = 'Adult Semi-Classical Dance Coaching';
        heroDesc.textContent = 'Relaxed, supportive semi-classical classes crafted for teen and adult beginners. Learn expressive abhinaya, fluid turns, and beautiful choreographies at your own pace.';
        personaStatusLabel.textContent = 'Adult Learner Track (Beginners Welcome)';
        if (trialTrackSelect) trialTrackSelect.selectedIndex = 1;
        showToast('Personalised for Adult Semi-Classical Coaching');
      }
      closeModal('personaModal');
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
     13. Form Handlers & WhatsApp Placeholder Feedback
     ------------------------------------------------------------------------ */
  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cName')?.value.trim() || 'Dancer';
    showToast(`Thank you, ${name}! Admission inquiry noted (contact: xxxx@xxxx.com).`);
    e.target.reset();
  });

  document.getElementById('trialForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('tName')?.value.trim() || 'Dancer';
    closeModal('trialModal');
    showToast(`Namaste ${name}! Your semi-classical batch inquiry has been recorded.`);
    e.target.reset();
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Subscribed to Lasyataranga batch updates & recitals!');
    e.target.reset();
  });

  document.getElementById('whatsappBtn')?.addEventListener('click', () => {
    showToast('WhatsApp contact placeholder: +91 XXXXX XXXXX');
  });
});
