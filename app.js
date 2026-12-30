/* ============================================================================
   PORTFOLIO CHRISTOPHER CROVETTO : I18N (FR/EN/ES/PT/RU), SOMMAIRES, DÉMO LORA
   ============================================================================ */
(function () {
  // --------------------------------------------------------------------------
  // 0. MOTEUR MULTILINGUE (FR PAR DÉFAUT + DÉTECTION NAVIGATEUR + URL + LOCALSTORAGE)
  // --------------------------------------------------------------------------
  const FR_DYN = {
    meta_title: document.title,
    meta_desc: (document.querySelector('meta[name="description"]') || {}).content || '',

    pillar_open: "Déplier",
    pillar_close: "Replier",
    pillars_expand_all: "Tout déplier",
    pillars_collapse_all: "Tout replier",

    rag_s_c: "~1 400 à 2 400 € sur 2 ans (abonnements par siège + tokens API)",
    rag_s_l: "0 € d'abonnement API (investissement matériel amorti dès l'année 1)",
    rag_m_c: "~6 000 à 12 000 € sur 2 ans (licences Pro / Enterprise x utilisateurs)",
    rag_m_l: "0 € d'abonnement API (coût fixe quelle que soit la taille de l'équipe)",
    rag_c_c: "Clauses DPA complexes, risque de fuite sur contrats / CCTP / dossiers clients",
    rag_c_l: "0 octet envoyé hors de vos locaux : audit RGPD et secret professionnel préservés",

    map_badge_ok: "● Routage nominal : relais solaire actif",
    map_badge_warn: "● Failover actif : reroutage via capteur #3",
    map_btn_cut: "Simuler une coupure du relais #177",
    map_btn_restore: "Rétablir le relais solaire #177",
    map_lbl_status: "Statut",
    map_lbl_power: "Alimentation",
    map_lbl_radio: "Signal radio",
    map_lbl_route: "Routage",
    map_st_off: "Hors ligne (simulé)",
    map_rt_fail: "Secours via Capteur #3",
    map_rt_cut: "Coupé",
    n_base_nom: "Station de base bureau",
    n_base_st: "En ligne",
    n_base_vb: "Secteur 5V",
    n_base_rs: "Passerelle",
    n_base_rt: "Mode local ou distant",
    n_base_dt: "Passerelle radio • Réception LoRa 868 MHz chiffrée AES-256",
    n_rel_nom: "Relais solaire crête nord",
    n_rel_st: "Actif",
    n_rel_rt: "Direct → Base",
    n_rel_dt: "Boîtier solaire étanche IP66 • Autonome 4 saisons • 38 trames relayées",
    n_c1_nom: "Abreuvoir vallon boisé",
    n_c1_st: "Niveau OK",
    n_c1_rt: "Saut via Relais 177",
    n_c1_dt: "Fond de vallon hors 4G • Mesure horaire + veille profonde",
    n_c2_nom: "Citerne pâture sud",
    n_c2_st: "Niveau bas (VIDE)",
    n_c2_rt: "Saut via Relais 177",
    n_c2_dt: "Alerte déclenchée immédiatement par mail & Telegram",
    n_c3_nom: "Chemin accès hangar",
    n_c3_st: "Veille active",
    n_c3_rt: "Direct → Base",
    n_c3_dt: "Détection magnétique enterrée de véhicules",

    fire_play: "▶ Animer le Var",
    fire_pause: "⏸ Pause",
    fire_play_title: "Animer la progression de l'incendie du Var",

    fv_0724_t: "Carte de sévérité dNBR de l’incendie du Var au 24 juillet 2026 (2 608 ha brûlés, Sentinel-2 L2A)",
    fv_0724_cap: "Var, 24 juillet 2026 : 2 608 ha brûlés (clic pour agrandir)",
    fv_0724_hl: "Var au 24/07/2026 : 2 607,54 ha brûlés",
    fv_0724_hr: "59,4 % en sévérité forte",
    fv_0724_p1: "Faible : 550 ha (21,1 %)",
    fv_0724_p2: "Mod.-basse : 509 ha (19,5 %)",
    fv_0724_p3: "Mod.-haute : 724 ha (27,8 %)",
    fv_0724_p4: "Haute : 824 ha (31,6 %)",

    fv_0727_t: "Carte de sévérité dNBR de l’incendie du Var au 27 juillet 2026 (3 819 ha brûlés, Sentinel-2 L2A)",
    fv_0727_cap: "Var, 27 juillet 2026 : 3 819 ha brûlés (clic pour agrandir)",
    fv_0727_hl: "Var au 27/07/2026 : 3 819,29 ha brûlés",
    fv_0727_hr: "60,7 % en sévérité forte",
    fv_0727_p1: "Faible : 839 ha (22,0 %)",
    fv_0727_p2: "Mod.-basse : 664 ha (17,4 %)",
    fv_0727_p3: "Mod.-haute : 846 ha (22,2 %)",
    fv_0727_p4: "Haute : 1 471 ha (38,5 %)",

    fv_0801_t: "Carte de sévérité dNBR de l’incendie du Var au 1er août 2026 (5 446 ha brûlés, Sentinel-2 L2A)",
    fv_0801_cap: "Var, 1er août 2026 : 5 446 ha brûlés (clic pour agrandir)",
    fv_0801_hl: "Var au 01/08/2026 : 5 445,66 ha brûlés",
    fv_0801_hr: "60 % en sévérité forte",
    fv_0801_p1: "Faible : 1 179 ha (21,6 %)",
    fv_0801_p2: "Mod.-basse : 997 ha (18,3 %)",
    fv_0801_p3: "Mod.-haute : 1 418 ha (26,0 %)",
    fv_0801_p4: "Haute : 1 852 ha (34,0 %)",

    fv_stats_t: "Évolution des surfaces brûlées par classe de sévérité dans le Var (24 juil. au 1er août 2026)",
    fv_stats_cap: "Var : évolution des surfaces par classe de sévérité (clic pour agrandir)",
    fv_stats_hl: "Progression Var (24/07 → 01/08/2026) : +109 %",
    fv_stats_hr: "2 608 ha → 3 819 ha → 5 446 ha",
    fv_stats_p1: "Haute sévérité : 34 % du total final",
    fv_stats_p2: "Mod.-haute : 26 % du total final",
    fv_stats_p3: "Source : Sentinel-2 L2A / Python",

    fv_gir_t: "Carte de sévérité dNBR de l’incendie de Gironde au 26 juillet 2026 (images Sentinel-2 L2A du 21 et 26 juillet)",
    fv_gir_cap: "Gironde, 26 juillet 2026 : ≥ 31 235 ha parcourus (clic pour agrandir)",
    fv_gir_hl: "Gironde (21 → 26/07/2026) : bilan minimal hors nuages",
    fv_gir_hr: "70 517 ha masqués par les nuages",
    fv_gir_p1: "≥ 31 235 ha parcourus (dNBR > 100)",
    fv_gir_p2: "≥ 9 354 ha détruits (dNBR > 660)",
    fv_gir_p3: "SentinelHub / NumPy / Rasterio",

    fv_g0802_t: "Carte de sévérité dNBR de l’incendie de Gironde au 2 août 2026 (image libre de nuages, seuil min ≥ 200, 43 022 ha)",
    fv_g0802_cap: "Gironde, 2 août 2026 (sans nuages, seuil ≥ 200) : 43 022 ha (clic pour agrandir)",
    fv_g0802_hl: "Gironde au 02/08/2026 : 43 022 ha brûlés (~4× Paris)",
    fv_g0802_hr: "Seuil ≥ 200 (filtre canicule) • 44,1 % haute sévérité",
    fv_g0802_p1: "Faible (200-269) : 5 586 ha (13,0 %)",
    fv_g0802_p2: "Mod.-basse : 7 256 ha (16,9 %)",
    fv_g0802_p3: "Mod.-haute : 11 190 ha (26,0 %)",
    fv_g0802_p4: "Haute (≥ 660) : 18 990 ha (44,1 %)",

    fv_gstats_t: "Graphique de destruction des surfaces brûlées en Gironde au 2 août 2026 (seuil min ≥ 200)",
    fv_gstats_cap: "Gironde 02/08/2026 : répartition par sévérité (clic pour agrandir)",
    fv_gstats_hl: "Bilan Gironde (21/07 → 02/08/2026) : 430 km²",
    fv_gstats_hr: "37 436 ha dans les 3 classes supérieures",
    fv_gstats_p1: "Haute sévérité : 18 990 ha (44,1 %)",
    fv_gstats_p2: "Mod.-haute + haute : 70,1 % du total",
    fv_gstats_p3: "Pare-feu bulldozer visibles sur la carte",

    f_sending: "Envoi en cours...",
    f_ok_hp: "Merci, votre message a bien été pris en compte.",
    f_err_req: "Merci de remplir tous les champs obligatoires (*).",
    f_err_email: "Veuillez indiquer une adresse email valide.",
    f_ok_sent: "Merci ! Votre message a bien été transmis. Réponse rapide sous peu.",
    f_err_tech: "Erreur technique lors de l’envoi. Vous pouvez aussi me contacter directement sur LinkedIn.",
    f_ok_mailto: "Merci, votre demande a été enregistrée."
  };

  const FR_ORIGIN = Object.assign({}, FR_DYN);
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (k && FR_ORIGIN[k] === undefined) FR_ORIGIN[k] = el.textContent;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const k = el.getAttribute('data-i18n-html');
    if (k && FR_ORIGIN[k] === undefined) FR_ORIGIN[k] = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (k && FR_ORIGIN[k] === undefined) FR_ORIGIN[k] = el.getAttribute('placeholder') || '';
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const k = el.getAttribute('data-i18n-aria');
    if (k && FR_ORIGIN[k] === undefined) FR_ORIGIN[k] = el.getAttribute('aria-label') || '';
  });
  document.querySelectorAll('[data-i18n-zoom]').forEach((el) => {
    const k = el.getAttribute('data-i18n-zoom');
    if (k && FR_ORIGIN[k] === undefined) FR_ORIGIN[k] = el.getAttribute('data-zoom-title') || '';
  });
  document.querySelectorAll('[data-i18n-label]').forEach((el) => {
    const k = el.getAttribute('data-i18n-label');
    if (k && FR_ORIGIN[k] === undefined) FR_ORIGIN[k] = el.getAttribute('label') || '';
  });

  const ALL_LANGS = Object.assign({ fr: FR_ORIGIN }, window.PORTFOLIO_I18N || {});
  let currentLang = 'fr';
  const langListeners = [];

  function t(key) {
    const dict = ALL_LANGS[currentLang] || FR_ORIGIN;
    return dict[key] !== undefined ? dict[key] : (FR_ORIGIN[key] !== undefined ? FR_ORIGIN[key] : '');
  }

  function updateYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function kornatiUrlForLang(lang) {
    // Kornati supporte FR / EN / ES / PT. Pour le russe (ou autre), redirection vers la version EN.
    const kLang = (lang === 'fr' || lang === 'en' || lang === 'es' || lang === 'pt') ? lang : 'en';
    return 'https://kornati.github.io/?lang=' + kLang;
  }

  function applyLanguage(lang, saveManual) {
    const next = ALL_LANGS[lang] ? lang : 'en';
    currentLang = next;
    document.documentElement.lang = next;

    if (t('meta_title')) document.title = t('meta_title');
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && t('meta_desc')) descMeta.setAttribute('content', t('meta_desc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (k) el.innerHTML = t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k) el.setAttribute('placeholder', t(k));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.getAttribute('data-i18n-aria');
      if (k) el.setAttribute('aria-label', t(k));
    });
    document.querySelectorAll('[data-i18n-zoom]').forEach((el) => {
      const k = el.getAttribute('data-i18n-zoom');
      if (k) el.setAttribute('data-zoom-title', t(k));
    });
    document.querySelectorAll('[data-i18n-label]').forEach((el) => {
      const k = el.getAttribute('data-i18n-label');
      if (k) el.setAttribute('label', t(k));
    });

    updateYear();

    // Synchronisation de tous les liens vers Kornati dans la langue active (EN pour EN et RU)
    const kUrl = kornatiUrlForLang(next);
    document.querySelectorAll('[data-kornati-link]').forEach((a) => {
      a.setAttribute('href', kUrl);
    });

    // Mise à jour du sélecteur de langue dans l'en-tête
    const langBadge = document.getElementById('lang-current');
    if (langBadge) langBadge.textContent = next.toUpperCase();
    document.querySelectorAll('.lang-option').forEach((opt) => {
      const active = opt.dataset.lang === next;
      opt.classList.toggle('active', active);
      opt.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (saveManual) {
      try { localStorage.setItem('portfolio_lang', next); } catch (_) {}
      try {
        const url = new URL(window.location.href);
        if (next === 'en') url.searchParams.delete('lang');
        else url.searchParams.set('lang', next);
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }

    langListeners.forEach((fn) => { try { fn(next); } catch (_) {} });
  }

  function detectInitialLang() {
    // 1. Paramètre URL ?lang=...
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang && ALL_LANGS[urlLang.toLowerCase()]) return urlLang.toLowerCase();
    } catch (_) {}

    // 2. Préférence manuelle enregistrée par le visiteur
    try {
      const saved = localStorage.getItem('portfolio_lang');
      if (saved && ALL_LANGS[saved]) return saved;
    } catch (_) {}

    // 3. Détection automatique via les langues préférées du navigateur (0 cookie, 0 API tierce)
    const navLangs = [];
    if (navigator.languages && navigator.languages.length) {
      for (let i = 0; i < navigator.languages.length; i++) navLangs.push(navigator.languages[i]);
    } else if (navigator.language) {
      navLangs.push(navigator.language);
    }
    for (let i = 0; i < navLangs.length; i++) {
      const base = String(navLangs[i] || '').toLowerCase().split('-')[0];
      if (ALL_LANGS[base]) return base;
    }

    // 4. Langue par défaut : anglais
    return 'en';
  }

  // Menu déroulant de changement de langue
  const langToggle = document.getElementById('lang-toggle');
  const langMenu = document.getElementById('lang-menu');
  function closeLangMenu() {
    if (!langMenu || !langToggle) return;
    langMenu.classList.remove('open');
    langToggle.setAttribute('aria-expanded', 'false');
  }
  if (langToggle && langMenu) {
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langMenu.classList.toggle('open');
      langToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.querySelectorAll('.lang-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang, true);
        closeLangMenu();
      });
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lang-switcher')) closeLangMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLangMenu();
    });
  }

  // --------------------------------------------------------------------------
  // 1. ACCORDÉON DES 4 PILIERS (PLIÉS PAR DÉFAUT) + ACCÈS DIRECT ("Vous êtes...")
  // --------------------------------------------------------------------------
  const pillarCards = Array.from(document.querySelectorAll('.offer-card'));
  const toggleAllBtn = document.getElementById('pillars-toggle-all');

  function syncPillarLabels() {
    let openCount = 0;
    pillarCards.forEach((card) => {
      const isOpen = !card.classList.contains('is-collapsed');
      if (isOpen) openCount++;
      const btn = card.querySelector('.offer-head-toggle');
      const lbl = card.querySelector('.ptp-label');
      if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (lbl) lbl.textContent = isOpen ? t('pillar_close') : t('pillar_open');
    });
    if (toggleAllBtn) {
      const allOpen = pillarCards.length > 0 && openCount === pillarCards.length;
      toggleAllBtn.dataset.allOpen = allOpen ? 'true' : 'false';
      toggleAllBtn.textContent = allOpen ? t('pillars_collapse_all') : t('pillars_expand_all');
    }
  }

  function setPillarOpen(card, open) {
    if (!card) return;
    const body = card.querySelector('.offer-body');
    card.classList.toggle('is-collapsed', !open);
    if (body) {
      if (open) body.removeAttribute('hidden');
      else body.setAttribute('hidden', '');
    }
    syncPillarLabels();
  }

  pillarCards.forEach((card) => {
    const btn = card.querySelector('.offer-head-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        setPillarOpen(card, card.classList.contains('is-collapsed'));
      });
    }
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const shouldOpen = toggleAllBtn.dataset.allOpen !== 'true';
      pillarCards.forEach((card) => setPillarOpen(card, shouldOpen));
    });
  }

  function openPillarById(id, highlight) {
    const target = document.getElementById(id);
    if (!target || !target.classList.contains('offer-card')) return;
    setPillarOpen(target, true);
    if (highlight) {
      pillarCards.forEach((c) => c.classList.remove('is-highlighted'));
      target.classList.add('is-highlighted');
      setTimeout(() => target.classList.remove('is-highlighted'), 2400);
    }
  }

  document.querySelectorAll('[data-jump-pillar]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.dataset.jumpPillar;
      const subject = link.dataset.subject;
      if (subject) preselectSubject(subject);
      openPillarById(targetId, true);
    });
  });

  // Auto-déplier un pilier lorsqu'on clique sur son ancre dans le sommaire (desktop ou mobile)
  document.querySelectorAll('a[href^="#pilier-"]').forEach((link) => {
    if (link.hasAttribute('data-jump-pillar')) return;
    link.addEventListener('click', () => {
      const id = (link.getAttribute('href') || '').slice(1);
      if (id) openPillarById(id, true);
    });
  });

  // Auto-déplier si la page est chargée avec une ancre #pilier-...
  if (window.location.hash && window.location.hash.indexOf('#pilier-') === 0) {
    openPillarById(window.location.hash.slice(1), true);
  }
  langListeners.push(syncPillarLabels);

  function preselectSubject(val, formatVal) {
    const sel = document.getElementById('objet');
    if (sel && val) sel.value = val;
    const fmt = document.getElementById('format');
    if (fmt && formatVal) fmt.value = formatVal;
  }
  window.preselectSubject = preselectSubject;

  // --------------------------------------------------------------------------
  // 1B. BANDEAU SOMMAIRE DÉPLIABLE (HAUT) + SOMMAIRE LATÉRAL (SCROLL-SPY)
  // --------------------------------------------------------------------------
  const topTocToggle = document.getElementById('top-toc-toggle');
  const topTocDrawer = document.getElementById('top-toc-drawer');
  const topTocCurrent = document.getElementById('top-toc-current');

  function closeTopToc() {
    if (!topTocDrawer || !topTocToggle) return;
    topTocDrawer.classList.remove('open');
    topTocToggle.setAttribute('aria-expanded', 'false');
  }
  if (topTocToggle && topTocDrawer) {
    topTocToggle.addEventListener('click', () => {
      const isOpen = topTocDrawer.classList.toggle('open');
      topTocToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    topTocDrawer.querySelectorAll('.top-toc-pill').forEach((pill) => {
      pill.addEventListener('click', closeTopToc);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeTopToc();
    });
  }

  (function initTocScrollSpy() {
    const sideLinks = Array.from(document.querySelectorAll('.side-toc [data-toc-id]'));
    const topPills = Array.from(document.querySelectorAll('.top-toc-drawer [data-toc-id]'));
    const sectionOrder = [
      { id: 'accueil', key: 'toc_home' },
      { id: 'offres', key: 'toc_offers' },
      { id: 'pilier-sig', key: 'toc_a' },
      { id: 'pilier-ia', key: 'toc_b' },
      { id: 'pilier-kornati', key: 'toc_c' },
      { id: 'pilier-formation', key: 'toc_d' },
      { id: 'realisations', key: 'toc_cases' },
      { id: 'parcours', key: 'toc_bio' },
      { id: 'contact', key: 'toc_contact' }
    ].map((s) => Object.assign({}, s, { el: document.getElementById(s.id) }))
     .filter((s) => s.el);

    if (!sectionOrder.length) return;
    let activeSection = sectionOrder[0];
    let ticking = false;

    function syncTocUI() {
      sideLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.tocId === activeSection.id);
      });
      topPills.forEach((pill) => {
        pill.classList.toggle('active', pill.dataset.tocId === activeSection.id);
      });
      if (topTocCurrent) topTocCurrent.textContent = t(activeSection.key);
    }

    function updateActiveToc() {
      ticking = false;
      let next = sectionOrder[0];
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        next = sectionOrder[sectionOrder.length - 1];
      } else {
        for (let i = 0; i < sectionOrder.length; i++) {
          const rect = sectionOrder[i].el.getBoundingClientRect();
          if (rect.top <= 175) {
            next = sectionOrder[i];
          }
        }
      }
      activeSection = next;
      syncTocUI();
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveToc);
      }
    }, { passive: true });

    langListeners.push(syncTocUI);
    updateActiveToc();
  })();

  // --------------------------------------------------------------------------
  // 2. COMPARATEUR INTERACTIF IA CLOUD VS IA LOCALE (RAG)
  // --------------------------------------------------------------------------
  let activeRagSize = 'small';
  const RAG_KEYS = {
    small: { c: 'rag_s_c', l: 'rag_s_l' },
    mid: { c: 'rag_m_c', l: 'rag_m_l' },
    cabinet: { c: 'rag_c_c', l: 'rag_c_l' }
  };

  function renderRagScenario() {
    const keys = RAG_KEYS[activeRagSize] || RAG_KEYS.small;
    const cCloud = document.getElementById('rag-cost-cloud');
    const cLocal = document.getElementById('rag-cost-local');
    if (cCloud) cCloud.textContent = t(keys.c);
    if (cLocal) cLocal.textContent = t(keys.l);
  }

  document.querySelectorAll('.rag-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rag-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeRagSize = btn.dataset.ragSize || 'small';
      renderRagScenario();
    });
  });
  langListeners.push(renderRagScenario);

  // --------------------------------------------------------------------------
  // 3. ACCORDÉON & FILTRE ÉTUDES DE CAS (+ LAZY-INIT CARTE KORNATI)
  // --------------------------------------------------------------------------
  const caseCards = Array.from(document.querySelectorAll('.case-card'));
  const casesToggleAllBtn = document.getElementById('cases-toggle-all');
  let ensureKornatiMap = null;

  function syncCaseLabels() {
    const visibleCases = caseCards.filter((c) => !c.classList.contains('hidden'));
    let openCount = 0;
    caseCards.forEach((card) => {
      const isOpen = !card.classList.contains('is-collapsed');
      if (isOpen && !card.classList.contains('hidden')) openCount++;
      const btn = card.querySelector('.case-head-toggle');
      const lbl = card.querySelector('.ctp-label');
      if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (lbl) lbl.textContent = isOpen ? t('pillar_close') : t('pillar_open');
    });
    if (casesToggleAllBtn) {
      const allOpen = visibleCases.length > 0 && openCount === visibleCases.length;
      casesToggleAllBtn.dataset.allOpen = allOpen ? 'true' : 'false';
      casesToggleAllBtn.textContent = allOpen ? t('pillars_collapse_all') : t('pillars_expand_all');
    }
  }

  function setCaseOpen(card, open) {
    if (!card) return;
    const body = card.querySelector('.case-collapse-body');
    card.classList.toggle('is-collapsed', !open);
    if (body) {
      if (open) body.removeAttribute('hidden');
      else body.setAttribute('hidden', '');
    }
    if (open && card.id === 'case-kornati' && typeof ensureKornatiMap === 'function') {
      ensureKornatiMap();
    }
    syncCaseLabels();
  }

  caseCards.forEach((card) => {
    const btn = card.querySelector('.case-head-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        setCaseOpen(card, card.classList.contains('is-collapsed'));
      });
    }
  });

  if (casesToggleAllBtn) {
    casesToggleAllBtn.addEventListener('click', () => {
      const shouldOpen = casesToggleAllBtn.dataset.allOpen !== 'true';
      caseCards.forEach((card) => {
        if (!card.classList.contains('hidden')) setCaseOpen(card, shouldOpen);
      });
    });
  }

  function setupFilter(btnSelector, itemSelector, attrName) {
    const btns = document.querySelectorAll(btnSelector);
    const items = document.querySelectorAll(itemSelector);
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.dataset.filter;
        items.forEach((item) => {
          const cats = (item.getAttribute(attrName) || '').split(' ');
          item.classList.toggle('hidden', val !== 'all' && !cats.includes(val));
        });
        syncCaseLabels();
      });
    });
  }
  setupFilter('[data-case-filter]', '.case-card', 'data-case-cat');
  langListeners.push(syncCaseLabels);

  // --------------------------------------------------------------------------
  // 4. CARTE INTERACTIVE : DÉMO RÉSEAU LORA MAILLÉ KORNATI (LAZY-INIT AU DÉPLIAGE)
  // --------------------------------------------------------------------------
  (function setupInteractiveMap() {
    let mapInstance = null;
    let mapInitialized = false;
    let relayDown = false;
    let selectedId = 'CAP-01';

    const NODE_META = {
      'BASE-01': { nom: 'n_base_nom', st: 'n_base_st', vbKey: 'n_base_vb', rsKey: 'n_base_rs', rt: 'n_base_rt', dt: 'n_base_dt' },
      'REL-177': { nom: 'n_rel_nom', st: 'n_rel_st', vb: '4.12 V (94%)', rs: '-78 dBm', rt: 'n_rel_rt', dt: 'n_rel_dt' },
      'CAP-01': { nom: 'n_c1_nom', st: 'n_c1_st', vb: '3.98 V (82%)', rs: '-96 dBm', rt: 'n_c1_rt', dt: 'n_c1_dt' },
      'CAP-02': { nom: 'n_c2_nom', st: 'n_c2_st', vb: '3.89 V (74%)', rs: '-102 dBm', rt: 'n_c2_rt', dt: 'n_c2_dt' },
      'CAP-03': { nom: 'n_c3_nom', st: 'n_c3_st', vb: '4.04 V (88%)', rs: '-89 dBm', rt: 'n_c3_rt', dt: 'n_c3_dt' }
    };

    const kornatiNodes = {
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Point', coordinates: [-1.696, 48.106] }, properties: { id: 'BASE-01', role: 'base' } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [-1.724, 48.101] }, properties: { id: 'REL-177', role: 'relais' } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [-1.758, 48.092] }, properties: { id: 'CAP-01', role: 'ok' } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [-1.744, 48.081] }, properties: { id: 'CAP-02', role: 'alert' } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [-1.712, 48.084] }, properties: { id: 'CAP-03', role: 'ok' } }
      ]
    };

    function buildLinksGeoJson(isFailover) {
      if (!isFailover) {
        return {
          type: 'FeatureCollection',
          features: [
            { type: 'Feature', properties: { kind: 'relay' }, geometry: { type: 'LineString', coordinates: [[-1.758, 48.092], [-1.724, 48.101], [-1.696, 48.106]] } },
            { type: 'Feature', properties: { kind: 'alert' }, geometry: { type: 'LineString', coordinates: [[-1.744, 48.081], [-1.724, 48.101]] } },
            { type: 'Feature', properties: { kind: 'direct' }, geometry: { type: 'LineString', coordinates: [[-1.712, 48.084], [-1.696, 48.106]] } }
          ]
        };
      }
      return {
        type: 'FeatureCollection',
        features: [
          { type: 'Feature', properties: { kind: 'failover' }, geometry: { type: 'LineString', coordinates: [[-1.758, 48.092], [-1.712, 48.084], [-1.696, 48.106]] } },
          { type: 'Feature', properties: { kind: 'failover' }, geometry: { type: 'LineString', coordinates: [[-1.744, 48.081], [-1.712, 48.084]] } },
          { type: 'Feature', properties: { kind: 'direct' }, geometry: { type: 'LineString', coordinates: [[-1.712, 48.084], [-1.696, 48.106]] } }
        ]
      };
    }

    const btnFailover = document.getElementById('btn-failover');
    const simBadge = document.getElementById('sim-status-badge');

    function renderMapSidebar() {
      if (btnFailover) btnFailover.textContent = relayDown ? t('map_btn_restore') : t('map_btn_cut');
      if (simBadge) {
        simBadge.className = relayDown ? 'sim-badge warn' : 'sim-badge';
        simBadge.textContent = relayDown ? t('map_badge_warn') : t('map_badge_ok');
      }
      const box = document.getElementById('node-inspector');
      const m = NODE_META[selectedId] || NODE_META['CAP-01'];
      if (!box || !m) return;

      const isRelOff = relayDown && selectedId === 'REL-177';
      const statutText = isRelOff ? t('map_st_off') : t(m.st);
      const routeText = (relayDown && (selectedId === 'CAP-01' || selectedId === 'CAP-02'))
        ? t('map_rt_fail')
        : (isRelOff ? t('map_rt_cut') : t(m.rt));
      const vbatText = m.vbKey ? t(m.vbKey) : m.vb;
      const rssiText = m.rsKey ? t(m.rsKey) : m.rs;

      box.innerHTML =
        `<strong style="color:var(--ink); display:block; margin-bottom:2px;">${t(m.nom)} (${selectedId})</strong>` +
        `<span style="color:var(--muted); font-size:0.79rem;">${t(m.dt)}</span>` +
        `<div class="node-inspector-grid">` +
          `<div class="ni-cell"><span>${t('map_lbl_status')}</span><strong>${statutText}</strong></div>` +
          `<div class="ni-cell"><span>${t('map_lbl_power')}</span><strong>${vbatText}</strong></div>` +
          `<div class="ni-cell"><span>${t('map_lbl_radio')}</span><strong>${rssiText}</strong></div>` +
          `<div class="ni-cell"><span>${t('map_lbl_route')}</span><strong>${routeText}</strong></div>` +
        `</div>`;
    }

    ensureKornatiMap = function () {
      const el = document.getElementById('interactive-map');
      if (!el || typeof maplibregl === 'undefined') return;
      if (mapInitialized && mapInstance) {
        window.requestAnimationFrame(() => mapInstance.resize());
        return;
      }
      mapInitialized = true;

      mapInstance = new maplibregl.Map({
        container: 'interactive-map',
        style: {
          version: 8,
          sources: {
            osm: {
              type: 'raster',
              tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
              tileSize: 256,
              attribution: '© OpenStreetMap'
            }
          },
          layers: [
            { id: 'osm-tiles', type: 'raster', source: 'osm', paint: { 'raster-saturation': -0.25 } }
          ]
        },
        center: [-1.725, 48.095],
        zoom: 12.2,
        attributionControl: true
      });

      mapInstance.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left');

      mapInstance.on('load', () => {
        mapInstance.addSource('kornati-links', { type: 'geojson', data: buildLinksGeoJson(relayDown) });
        mapInstance.addSource('kornati-nodes', { type: 'geojson', data: kornatiNodes });

        mapInstance.addLayer({
          id: 'kornati-links-layer', type: 'line', source: 'kornati-links',
          paint: {
            'line-color': ['match', ['get', 'kind'], 'failover', '#D97706', '#0F5C78'],
            'line-width': 3,
            'line-dasharray': [2.5, 2]
          }
        });

        mapInstance.addLayer({
          id: 'kornati-nodes-layer', type: 'circle', source: 'kornati-nodes',
          paint: {
            'circle-radius': ['match', ['get', 'role'], 'base', 10, 'relais', 9, 8],
            'circle-color': [
              'match', ['get', 'role'],
              'base', '#0F5C78',
              'relais', '#7C3AED',
              'alert', '#DC2626',
              '#16794B'
            ],
            'circle-stroke-width': 2.5,
            'circle-stroke-color': '#FFFFFF'
          }
        });

        mapInstance.on('click', 'kornati-nodes-layer', (e) => {
          if (e.features && e.features[0] && e.features[0].properties) {
            selectedId = e.features[0].properties.id;
            renderMapSidebar();
          }
        });
        mapInstance.on('mouseenter', 'kornati-nodes-layer', () => { mapInstance.getCanvas().style.cursor = 'pointer'; });
        mapInstance.on('mouseleave', 'kornati-nodes-layer', () => { mapInstance.getCanvas().style.cursor = ''; });

        renderMapSidebar();
        window.requestAnimationFrame(() => mapInstance.resize());
      });
    };

    if (btnFailover) {
      btnFailover.addEventListener('click', () => {
        relayDown = !relayDown;
        if (mapInstance) {
          const src = mapInstance.getSource('kornati-links');
          if (src) src.setData(buildLinksGeoJson(relayDown));
          if (mapInstance.getLayer('kornati-nodes-layer')) {
            mapInstance.setPaintProperty('kornati-nodes-layer', 'circle-stroke-color', [
              'case',
              ['all', ['==', ['get', 'id'], 'REL-177'], ['literal', relayDown]],
              '#F59E0B',
              '#FFFFFF'
            ]);
            mapInstance.setPaintProperty('kornati-nodes-layer', 'circle-stroke-width', [
              'case',
              ['all', ['==', ['get', 'id'], 'REL-177'], ['literal', relayDown]],
              4,
              2.5
            ]);
          }
        }
        renderMapSidebar();
      });
    }

    renderMapSidebar();
    langListeners.push(renderMapSidebar);
  })();

  // --------------------------------------------------------------------------
  // 5. GALERIE INTERACTIVE INCENDIES dNBR (VAR & GIRONDE 2026)
  // --------------------------------------------------------------------------
  (function initFireGallery() {
    const stage = document.getElementById('fire-stage');
    const img = document.getElementById('fire-img');
    const caption = document.getElementById('fire-caption');
    const statsBar = document.getElementById('fire-stats-bar');
    const playBtn = document.getElementById('fire-play-btn');
    const tabs = document.querySelectorAll('[data-fire-view]');
    if (!stage || !img || !tabs.length) return;

    const FIRE_VIEWS = {
      'var-0724': {
        src: 'assets/img/incendie-var-2026-07-24.jpg',
        pfx: 'fv_0724',
        pills: [
          { color: '#FACC15', k: 'fv_0724_p1' },
          { color: '#FB923C', k: 'fv_0724_p2' },
          { color: '#EF4444', k: 'fv_0724_p3' },
          { color: '#D900D9', k: 'fv_0724_p4' }
        ]
      },
      'var-0727': {
        src: 'assets/img/incendie-var-2026-07-27.jpg',
        pfx: 'fv_0727',
        pills: [
          { color: '#FACC15', k: 'fv_0727_p1' },
          { color: '#FB923C', k: 'fv_0727_p2' },
          { color: '#EF4444', k: 'fv_0727_p3' },
          { color: '#D900D9', k: 'fv_0727_p4' }
        ]
      },
      'var-0801': {
        src: 'assets/img/incendie-var-2026-08-01.jpg',
        pfx: 'fv_0801',
        pills: [
          { color: '#FACC15', k: 'fv_0801_p1' },
          { color: '#FB923C', k: 'fv_0801_p2' },
          { color: '#EF4444', k: 'fv_0801_p3' },
          { color: '#D900D9', k: 'fv_0801_p4' }
        ]
      },
      'var-stats': {
        src: 'assets/img/incendie-var-evolution-stats.jpg',
        pfx: 'fv_stats',
        pills: [
          { color: '#D900D9', k: 'fv_stats_p1' },
          { color: '#EF4444', k: 'fv_stats_p2' },
          { color: '#0F5C78', k: 'fv_stats_p3' }
        ]
      },
      'gironde': {
        src: 'assets/img/incendie-gironde-2026-07-26.jpg',
        pfx: 'fv_gir',
        pills: [
          { color: '#FACC15', k: 'fv_gir_p1' },
          { color: '#D900D9', k: 'fv_gir_p2' },
          { color: '#0F5C78', k: 'fv_gir_p3' }
        ]
      },
      'gironde-0802': {
        src: 'assets/img/incendie-gironde-2026-08-02.jpg',
        pfx: 'fv_g0802',
        pills: [
          { color: '#FACC15', k: 'fv_g0802_p1' },
          { color: '#FB923C', k: 'fv_g0802_p2' },
          { color: '#EF4444', k: 'fv_g0802_p3' },
          { color: '#D900D9', k: 'fv_g0802_p4' }
        ]
      },
      'gironde-stats': {
        src: 'assets/img/incendie-gironde-stats-0802.jpg',
        pfx: 'fv_gstats',
        pills: [
          { color: '#D900D9', k: 'fv_gstats_p1' },
          { color: '#EF4444', k: 'fv_gstats_p2' },
          { color: '#0F5C78', k: 'fv_gstats_p3' }
        ]
      }
    };

    const VAR_SEQ = ['var-0724', 'var-0727', 'var-0801'];
    let activeFireKey = 'var-0801';
    let playTimer = null;
    let seqIdx = 0;

    function syncPlayBtn() {
      if (!playBtn) return;
      playBtn.textContent = playTimer ? t('fire_pause') : t('fire_play');
      playBtn.setAttribute('title', t('fire_play_title'));
      playBtn.classList.toggle('playing', Boolean(playTimer));
    }

    function stopPlay() {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      syncPlayBtn();
    }

    function setFireView(key) {
      const v = FIRE_VIEWS[key];
      if (!v) return;
      activeFireKey = key;
      tabs.forEach((b) => b.classList.toggle('active', b.dataset.fireView === key));
      const titleTxt = t(v.pfx + '_t');
      img.src = v.src;
      img.alt = titleTxt;
      stage.dataset.zoomSrc = v.src;
      stage.dataset.zoomTitle = titleTxt;
      if (caption) caption.textContent = t(v.pfx + '_cap');
      if (statsBar) {
        const pillsHtml = v.pills.map((p) =>
          `<span class="fire-stat-pill"><span class="dnbr-swatch" style="background:${p.color};"></span>${t(p.k)}</span>`
        ).join('');
        statsBar.innerHTML =
          `<div class="fire-stats-head"><span>${t(v.pfx + '_hl')}</span><span class="mono" style="color:var(--copper);">${t(v.pfx + '_hr')}</span></div>` +
          `<div class="fire-stats-pills">${pillsHtml}</div>`;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopPlay();
        setFireView(btn.dataset.fireView);
      });
    });

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (playTimer) {
          stopPlay();
          return;
        }
        seqIdx = 0;
        setFireView(VAR_SEQ[seqIdx]);
        playTimer = setInterval(() => {
          seqIdx = (seqIdx + 1) % VAR_SEQ.length;
          setFireView(VAR_SEQ[seqIdx]);
        }, 1500);
        syncPlayBtn();
      });
    }

    langListeners.push(() => {
      setFireView(activeFireKey);
      syncPlayBtn();
    });
  })();

  // --------------------------------------------------------------------------
  // 6. LIGHTBOX IMAGES & MODAL MENTIONS LÉGALES
  // --------------------------------------------------------------------------
  const lb = document.getElementById('lightbox-dialog');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  document.querySelectorAll('[data-zoom-src]').forEach((el) => {
    const open = () => {
      if (!lb) return;
      lbImg.src = el.dataset.zoomSrc;
      lbImg.alt = el.dataset.zoomTitle || '';
      lbTitle.textContent = el.dataset.zoomTitle || '';
      lb.showModal();
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
  const lbClose = document.getElementById('lightbox-close');
  if (lbClose && lb) lbClose.addEventListener('click', () => lb.close());
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });

  const legal = document.getElementById('legal-dialog');
  const openLegal = document.getElementById('open-legal');
  const closeLegal = document.getElementById('close-legal');
  if (openLegal && legal) openLegal.addEventListener('click', () => legal.showModal());
  if (closeLegal && legal) closeLegal.addEventListener('click', () => legal.close());

  // --------------------------------------------------------------------------
  // 7. FORMULAIRE PRÉ-QUALIFIÉ (Supabase public.portfolio_leads + alertes)
  // --------------------------------------------------------------------------
  const SUPABASE_URL = 'https://ujiqjqrbzmfssbmtljkd.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_gtZBDp5CUD8Hk06Wz3Qr-w__ruJm8-g';

  const form = document.getElementById('portfolio-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  function showFormMsg(type, msg) {
    if (!statusEl) return;
    statusEl.className = 'form-status ' + type;
    statusEl.textContent = msg;
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (statusEl) statusEl.className = 'form-status';

      const hpEl = document.getElementById('website_hp');
      if (hpEl && hpEl.value.trim() !== '') {
        showFormMsg('success', t('f_ok_hp'));
        form.reset();
        return;
      }

      const nom = document.getElementById('nom').value.trim();
      const org = document.getElementById('organisation').value.trim();
      const email = document.getElementById('email').value.trim();
      const tel = document.getElementById('telephone').value.trim();
      const objet = document.getElementById('objet').value;
      const format = document.getElementById('format').value;
      const message = document.getElementById('message').value.trim();

      if (!nom || !email || !objet || !message) {
        showFormMsg('error', t('f_err_req'));
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMsg('error', t('f_err_email'));
        return;
      }

      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('f_sending');
        try {
          const res = await fetch(`${SUPABASE_URL}/rest/v1/portfolio_leads`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'apikey': SUPABASE_ANON_KEY,
              'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
              'Prefer': 'return=minimal'
            },
            body: JSON.stringify({ nom, organisation: org || null, email, telephone: tel || null, objet, format: format || null, message })
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          showFormMsg('success', t('f_ok_sent'));
          form.reset();
        } catch (err) {
          showFormMsg('error', t('f_err_tech'));
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = t('f_submit');
        }
        return;
      }

      showFormMsg('error', t('f_err_tech'));
    });
  }

  // Initialisation finale de la langue au chargement
  updateYear();
  applyLanguage(detectInitialLang(), false);
})();
