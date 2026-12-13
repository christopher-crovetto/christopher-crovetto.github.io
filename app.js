/* ============================================================================
   PORTFOLIO CHRISTOPHER CROVETTO : INTERACTIVITÉ & DÉMO CARTE LORA
   ============================================================================ */
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --------------------------------------------------------------------------
  // 1. SURBRILLANCE AU CLIC SUR LES ENTRÉES RAPIDES ("Vous êtes...")
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-jump-pillar]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.dataset.jumpPillar;
      const subject = link.dataset.subject;
      if (subject) preselectSubject(subject);
      document.querySelectorAll('.offer-card').forEach((c) => c.classList.remove('is-highlighted'));
      const target = document.getElementById(targetId);
      if (target) {
        target.classList.add('is-highlighted');
        setTimeout(() => target.classList.remove('is-highlighted'), 2400);
      }
    });
  });

  function preselectSubject(val, formatVal) {
    const sel = document.getElementById('objet');
    if (sel && val) sel.value = val;
    const fmt = document.getElementById('format');
    if (fmt && formatVal) fmt.value = formatVal;
  }
  window.preselectSubject = preselectSubject;

  // --------------------------------------------------------------------------
  // 1B. SOMMAIRE LATÉRAL : SUIVI ACTIF AU DÉFILEMENT (SCROLL-SPY)
  // --------------------------------------------------------------------------
  (function initSideToc() {
    const links = Array.from(document.querySelectorAll('.side-toc [data-toc-id]'));
    if (!links.length) return;
    const targets = links
      .map((link) => ({ id: link.dataset.tocId, link, el: document.getElementById(link.dataset.tocId) }))
      .filter((item) => item.el);

    let ticking = false;
    function updateActiveToc() {
      ticking = false;
      let activeId = targets[0].id;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        activeId = targets[targets.length - 1].id;
      } else {
        for (let i = 0; i < targets.length; i++) {
          const rect = targets[i].el.getBoundingClientRect();
          if (rect.top <= 165) {
            activeId = targets[i].id;
          }
        }
      }
      targets.forEach((item) => {
        item.link.classList.toggle('active', item.id === activeId);
      });
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveToc);
      }
    }, { passive: true });
    updateActiveToc();
  })();

  // --------------------------------------------------------------------------
  // 2. COMPARATEUR INTERACTIF IA CLOUD VS IA LOCALE (RAG)
  // --------------------------------------------------------------------------
  const RAG_SCENARIOS = {
    small: {
      cloudCost: "~1 400 à 2 400 € sur 2 ans (abonnements par siège + tokens API)",
      localCost: "0 € d'abonnement API (investissement matériel amorti dès l'année 1)"
    },
    mid: {
      cloudCost: "~6 000 à 12 000 € sur 2 ans (licences Pro / Enterprise x utilisateurs)",
      localCost: "0 € d'abonnement API (coût fixe quelle que soit la taille de l'équipe)"
    },
    cabinet: {
      cloudCost: "Clauses DPA complexes, risque de fuite sur contrats / CCTP / dossiers clients",
      localCost: "0 octet envoyé hors de vos locaux : audit RGPD et secret professionnel préservés"
    }
  };

  document.querySelectorAll('.rag-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rag-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const sc = RAG_SCENARIOS[btn.dataset.ragSize];
      if (!sc) return;
      const cCloud = document.getElementById('rag-cost-cloud');
      const cLocal = document.getElementById('rag-cost-local');
      if (cCloud) cCloud.textContent = sc.cloudCost;
      if (cLocal) cLocal.textContent = sc.localCost;
    });
  });

  // --------------------------------------------------------------------------
  // 3. FILTRE CATALOGUE FORMATIONS & FILTRE ÉTUDES DE CAS
  // --------------------------------------------------------------------------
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
      });
    });
  }
  setupFilter('[data-train-filter]', '.module-card', 'data-train-cat');
  setupFilter('[data-case-filter]', '.case-card', 'data-case-cat');

  // --------------------------------------------------------------------------
  // 4. CARTE INTERACTIVE : DÉMO RÉSEAU LORA MAILLÉ KORNATI (FOND NEUTRE / OSM)
  // --------------------------------------------------------------------------
  (function initInteractiveMap() {
    const el = document.getElementById('interactive-map');
    if (!el || typeof maplibregl === 'undefined') return;

    const map = new maplibregl.Map({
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

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left');

    let relayDown = false;
    let selectedFeature = null;

    const kornatiNodes = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [-1.696, 48.106] },
          properties: {
            id: 'BASE-01',
            nom: 'Station de base bureau',
            role: 'base',
            statut: 'En ligne',
            vbat: 'Secteur 5V',
            rssi: 'Passerelle',
            route: 'SQLite / Supabase',
            detail: 'Heltec V3 • Réception LoRa 868 MHz chiffrée AES-256'
          }
        },
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [-1.724, 48.101] },
          properties: {
            id: 'REL-177',
            nom: 'Relais solaire crête nord',
            role: 'relais',
            statut: 'Actif',
            vbat: '4.12 V (94%)',
            rssi: '-78 dBm',
            route: 'Direct → Base',
            detail: 'Heltec T114 IP66 • Panneau ETFE + 18650 • 38 trames relayées'
          }
        },
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [-1.758, 48.092] },
          properties: {
            id: 'CAP-01',
            nom: 'Abreuvoir vallon boisé',
            role: 'ok',
            statut: 'Niveau OK',
            vbat: '3.98 V (82%)',
            rssi: '-96 dBm',
            route: 'Saut via Relais 177',
            detail: 'Fond de vallon hors 4G • Mesure horaire + veille profonde'
          }
        },
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [-1.744, 48.081] },
          properties: {
            id: 'CAP-02',
            nom: 'Citerne pâture sud',
            role: 'alert',
            statut: 'Niveau bas (VIDE)',
            vbat: '3.89 V (74%)',
            rssi: '-102 dBm',
            route: 'Saut via Relais 177',
            detail: 'Alerte déclenchée immédiatement par mail & Telegram'
          }
        },
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [-1.712, 48.084] },
          properties: {
            id: 'CAP-03',
            nom: 'Chemin accès hangar',
            role: 'ok',
            statut: 'Veille active',
            vbat: '4.04 V (88%)',
            rssi: '-89 dBm',
            route: 'Direct → Base',
            detail: 'Détection magnétique enterrée de véhicules'
          }
        }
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

    function updateInspector(props) {
      selectedFeature = props;
      const box = document.getElementById('node-inspector');
      if (!box) return;
      const isRelOff = relayDown && props.id === 'REL-177';
      const statutText = isRelOff ? 'Hors ligne (simulé)' : props.statut;
      const routeText = (relayDown && (props.id === 'CAP-01' || props.id === 'CAP-02'))
        ? 'Secours via Capteur #3'
        : (isRelOff ? 'Coupé' : props.route);

      box.innerHTML = `
        <strong style="color:var(--ink); display:block; margin-bottom:2px;">${props.nom} (${props.id})</strong>
        <span style="color:var(--muted); font-size:0.79rem;">${props.detail}</span>
        <div class="node-inspector-grid">
          <div class="ni-cell"><span>Statut</span><strong>${statutText}</strong></div>
          <div class="ni-cell"><span>Alimentation</span><strong>${props.vbat}</strong></div>
          <div class="ni-cell"><span>Signal radio</span><strong>${props.rssi}</strong></div>
          <div class="ni-cell"><span>Routage</span><strong>${routeText}</strong></div>
        </div>`;
    }

    map.on('load', () => {
      map.addSource('kornati-links', { type: 'geojson', data: buildLinksGeoJson(false) });
      map.addSource('kornati-nodes', { type: 'geojson', data: kornatiNodes });

      map.addLayer({
        id: 'kornati-links-layer', type: 'line', source: 'kornati-links',
        paint: {
          'line-color': ['match', ['get', 'kind'], 'failover', '#D97706', '#0F5C78'],
          'line-width': 3,
          'line-dasharray': [2.5, 2]
        }
      });

      map.addLayer({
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

      map.on('click', 'kornati-nodes-layer', (e) => {
        if (e.features && e.features[0]) updateInspector(e.features[0].properties);
      });
      map.on('mouseenter', 'kornati-nodes-layer', () => { map.getCanvas().style.cursor = 'pointer'; });
      map.on('mouseleave', 'kornati-nodes-layer', () => { map.getCanvas().style.cursor = ''; });

      updateInspector(kornatiNodes.features[2].properties);
    });

    const btnFailover = document.getElementById('btn-failover');
    const simBadge = document.getElementById('sim-status-badge');

    if (btnFailover) {
      btnFailover.addEventListener('click', () => {
        relayDown = !relayDown;
        const src = map.getSource('kornati-links');
        if (src) src.setData(buildLinksGeoJson(relayDown));
        if (map.getLayer('kornati-nodes-layer')) {
          map.setPaintProperty('kornati-nodes-layer', 'circle-stroke-color', [
            'case',
            ['all', ['==', ['get', 'id'], 'REL-177'], ['literal', relayDown]],
            '#F59E0B',
            '#FFFFFF'
          ]);
          map.setPaintProperty('kornati-nodes-layer', 'circle-stroke-width', [
            'case',
            ['all', ['==', ['get', 'id'], 'REL-177'], ['literal', relayDown]],
            4,
            2.5
          ]);
        }
        btnFailover.textContent = relayDown ? 'Rétablir le relais solaire #177' : 'Simuler une coupure du relais #177';
        if (simBadge) {
          simBadge.className = relayDown ? 'sim-badge warn' : 'sim-badge';
          simBadge.textContent = relayDown ? '● Failover actif : reroutage via capteur #3' : '● Routage nominal : relais solaire actif';
        }
        updateInspector(selectedFeature || kornatiNodes.features[2].properties);
      });
    }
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
        title: 'Carte de sévérité dNBR de l’incendie du Var au 24 juillet 2026 (2 608 ha brûlés, Sentinel-2 L2A)',
        caption: 'Var, 24 juillet 2026 : 2 608 ha brûlés (clic pour agrandir)',
        headLeft: 'Var au 24/07/2026 : 2 607,54 ha brûlés',
        headRight: '59,4 % en sévérité forte',
        pills: [
          { color: '#FACC15', text: 'Faible : 550 ha (21,1 %)' },
          { color: '#FB923C', text: 'Mod.-basse : 509 ha (19,5 %)' },
          { color: '#EF4444', text: 'Mod.-haute : 724 ha (27,8 %)' },
          { color: '#D900D9', text: 'Haute : 824 ha (31,6 %)' }
        ]
      },
      'var-0727': {
        src: 'assets/img/incendie-var-2026-07-27.jpg',
        title: 'Carte de sévérité dNBR de l’incendie du Var au 27 juillet 2026 (3 819 ha brûlés, Sentinel-2 L2A)',
        caption: 'Var, 27 juillet 2026 : 3 819 ha brûlés (clic pour agrandir)',
        headLeft: 'Var au 27/07/2026 : 3 819,29 ha brûlés',
        headRight: '60,7 % en sévérité forte',
        pills: [
          { color: '#FACC15', text: 'Faible : 839 ha (22,0 %)' },
          { color: '#FB923C', text: 'Mod.-basse : 664 ha (17,4 %)' },
          { color: '#EF4444', text: 'Mod.-haute : 846 ha (22,2 %)' },
          { color: '#D900D9', text: 'Haute : 1 471 ha (38,5 %)' }
        ]
      },
      'var-0801': {
        src: 'assets/img/incendie-var-2026-08-01.jpg',
        title: 'Carte de sévérité dNBR de l’incendie du Var au 1er août 2026 (5 446 ha brûlés, Sentinel-2 L2A)',
        caption: 'Var, 1er août 2026 : 5 446 ha brûlés (clic pour agrandir)',
        headLeft: 'Var au 01/08/2026 : 5 445,66 ha brûlés',
        headRight: '60 % en sévérité forte',
        pills: [
          { color: '#FACC15', text: 'Faible : 1 179 ha (21,6 %)' },
          { color: '#FB923C', text: 'Mod.-basse : 997 ha (18,3 %)' },
          { color: '#EF4444', text: 'Mod.-haute : 1 418 ha (26,0 %)' },
          { color: '#D900D9', text: 'Haute : 1 852 ha (34,0 %)' }
        ]
      },
      'var-stats': {
        src: 'assets/img/incendie-var-evolution-stats.jpg',
        title: 'Évolution des surfaces brûlées par classe de sévérité dans le Var (24 juil. au 1er août 2026)',
        caption: 'Var : évolution des surfaces par classe de sévérité (clic pour agrandir)',
        headLeft: 'Progression Var (24/07 → 01/08/2026) : +109 %',
        headRight: '2 608 ha → 3 819 ha → 5 446 ha',
        pills: [
          { color: '#D900D9', text: 'Haute sévérité : 34 % du total final' },
          { color: '#EF4444', text: 'Mod.-haute : 26 % du total final' },
          { color: '#0F5C78', text: 'Source : Sentinel-2 L2A / Python' }
        ]
      },
      'gironde': {
        src: 'assets/img/incendie-gironde-2026-07-26.jpg',
        title: 'Carte de sévérité dNBR de l’incendie de Gironde au 26 juillet 2026 (images Sentinel-2 L2A du 21 et 26 juillet)',
        caption: 'Gironde, 26 juillet 2026 : ≥ 31 235 ha parcourus (clic pour agrandir)',
        headLeft: 'Gironde (21 → 26/07/2026) : bilan minimal hors nuages',
        headRight: '70 517 ha masqués par les nuages',
        pills: [
          { color: '#FACC15', text: '≥ 31 235 ha parcourus (dNBR > 100)' },
          { color: '#D900D9', text: '≥ 9 354 ha détruits (dNBR > 660)' },
          { color: '#0F5C78', text: 'SentinelHub / NumPy / Rasterio' }
        ]
      }
    };

    const VAR_SEQ = ['var-0724', 'var-0727', 'var-0801'];
    let playTimer = null;
    let seqIdx = 0;

    function stopPlay() {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      if (playBtn) {
        playBtn.classList.remove('playing');
        playBtn.textContent = '▶ Animer le Var';
      }
    }

    function setFireView(key) {
      const v = FIRE_VIEWS[key];
      if (!v) return;
      tabs.forEach((b) => b.classList.toggle('active', b.dataset.fireView === key));
      img.src = v.src;
      img.alt = v.title;
      stage.dataset.zoomSrc = v.src;
      stage.dataset.zoomTitle = v.title;
      if (caption) caption.textContent = v.caption;
      if (statsBar) {
        const pillsHtml = v.pills.map((p) =>
          `<span class="fire-stat-pill"><span class="dnbr-swatch" style="background:${p.color};"></span>${p.text}</span>`
        ).join('');
        statsBar.innerHTML =
          `<div class="fire-stats-head"><span>${v.headLeft}</span><span class="mono" style="color:var(--copper);">${v.headRight}</span></div>` +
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
        playBtn.classList.add('playing');
        playBtn.textContent = '⏸ Pause';
        playTimer = setInterval(() => {
          seqIdx = (seqIdx + 1) % VAR_SEQ.length;
          setFireView(VAR_SEQ[seqIdx]);
        }, 1500);
      });
    }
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
  // 6. FORMULAIRE PRÉ-QUALIFIÉ (Prêt pour Supabase + repli mailto immédiat)
  // --------------------------------------------------------------------------
  // Connexion Supabase (projet Kornati 1 -> table public.portfolio_leads + alertes Telegram/Mail)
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
        showFormMsg('success', 'Merci, votre message a bien été pris en compte.');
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
        showFormMsg('error', 'Merci de remplir tous les champs obligatoires (*).');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMsg('error', 'Veuillez indiquer une adresse email valide.');
        return;
      }

      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';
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
          showFormMsg('success', 'Merci ! Votre message a bien été transmis. Réponse sous 24 à 48h ouvrées.');
          form.reset();
        } catch (err) {
          showFormMsg('error', 'Erreur technique lors de l’envoi. Vous pouvez aussi écrire directement à christopher.crovetto@hotmail.com.');
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Envoyer ma demande';
        }
        return;
      }

      const subjectLine = `[Portfolio] ${objet} - ${nom}${org ? ' (' + org + ')' : ''}`;
      const bodyText = [
        `Nom : ${nom}`,
        org ? `Organisation : ${org}` : null,
        `Email : ${email}`,
        tel ? `Téléphone : ${tel}` : null,
        `Objet : ${objet}`,
        format ? `Format souhaité : ${format}` : null,
        '',
        'Besoin :',
        message
      ].filter((x) => x !== null).join('\n');

      const mailto = `mailto:christopher.crovetto@hotmail.com?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailto;
      showFormMsg('success', 'Votre messagerie vient de s’ouvrir avec le message pré-rempli vers christopher.crovetto@hotmail.com.');
    });
  }
})();
