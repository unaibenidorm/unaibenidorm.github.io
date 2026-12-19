/* ==========================================================================
   Unai Lomas Javaloyes — Portfolio interactions
   Vanilla JS. No dependencies.
   ========================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Language
     ------------------------------------------------------------------------ */
  const META = {
    es: {
      title: 'Unai Lomas Javaloyes — Especialista en TI · Ciberseguridad · Linux & Open Source',
      description:
        'Portfolio de Unai Lomas Javaloyes: graduado en ASIR, especialista en TI y apasionado del software libre. Ciberseguridad, Linux, redes y desarrollo de aplicaciones GTK4/GNOME. Más de 40 certificaciones y proyectos open source.',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      theme: 'Cambiar tema',
      htmlLang: 'es',
    },
    en: {
      title: 'Unai Lomas Javaloyes — IT Specialist · Cybersecurity · Linux & Open Source',
      description:
        'Portfolio of Unai Lomas Javaloyes: ASIR graduate, IT specialist and open-source enthusiast. Cybersecurity, Linux, networking and native GTK4/GNOME development. 40+ certifications and open-source projects.',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      theme: 'Toggle theme',
      htmlLang: 'en',
    },
  };

  const currentLang = () => (root.lang === 'en' ? 'en' : 'es');

  function applyLanguage(lang, persist = true) {
    lang = lang === 'en' ? 'en' : 'es';
    root.lang = lang;
    if (persist) {
      try {
        localStorage.setItem('ulj-lang', lang);
      } catch (e) {
        /* storage may be unavailable */
      }
    }
    const meta = META[lang];
    document.title = meta.title;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);

    $$('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    // Attribute translations
    $$('[data-es-aria-label]').forEach((el) => {
      el.setAttribute('aria-label', lang === 'es' ? el.dataset.esAriaLabel : el.dataset.enAriaLabel);
    });
    $$('[data-es-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', lang === 'es' ? el.dataset.esPlaceholder : el.dataset.enPlaceholder);
    });
    $$('[data-es-title]').forEach((el) => {
      el.setAttribute('title', lang === 'es' ? el.dataset.esTitle : el.dataset.enTitle);
    });
    $$('[data-es-alt]').forEach((el) => {
      el.setAttribute('alt', lang === 'es' ? el.dataset.esAlt : el.dataset.enAlt);
    });

    updateMenuLabel();
    startRoleRotator();
    renderCerts();
  }

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
  function applyTheme(theme, persist = true) {
    theme = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem('ulj-theme', theme);
      } catch (e) {
        /* ignore */
      }
    }
    const themeMeta = $('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#0a0908' : '#faf6f0');
  }

  /* ------------------------------------------------------------------------
     Role rotator (hero)
     ------------------------------------------------------------------------ */
  const ROLES = {
    es: [
      'Especialista en TI',
      'SysAdmin Linux',
      'Ciberseguridad ofensiva y defensiva',
      'Desarrollador GTK4 / GNOME',
      'Redes, sistemas y cloud',
    ],
    en: [
      'IT Specialist',
      'Linux SysAdmin',
      'Offensive & defensive security',
      'GTK4 / GNOME developer',
      'Networks, systems & cloud',
    ],
  };
  let roleTimer = null;

  function startRoleRotator() {
    const el = $('#roleText');
    if (!el) return;
    const words = ROLES[currentLang()];
    if (roleTimer) {
      clearTimeout(roleTimer);
      roleTimer = null;
    }
    if (reduceMotion) {
      el.textContent = words[0];
      return;
    }
    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = false;
    el.textContent = words[0];

    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        el.textContent = word.slice(0, charIndex);
        if (charIndex >= word.length) {
          deleting = true;
          roleTimer = setTimeout(tick, 2100);
          return;
        }
        roleTimer = setTimeout(tick, 55 + Math.random() * 45);
      } else {
        charIndex -= 1;
        el.textContent = word.slice(0, Math.max(charIndex, 0));
        if (charIndex <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          roleTimer = setTimeout(tick, 380);
          return;
        }
        roleTimer = setTimeout(tick, 28);
      }
    };
    roleTimer = setTimeout(() => {
      deleting = true;
      tick();
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Header, mobile menu, scroll UI
     ------------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const nav = $('#primaryNav');
  const menuToggle = $('#menuToggle');
  const scrollBar = $('#scrollBar');
  const toTop = $('#toTop');
  const navLinks = $$('.nav-link');
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  function updateMenuLabel() {
    if (!menuToggle) return;
    const lang = currentLang();
    const isOpen = document.body.classList.contains('nav-open');
    menuToggle.setAttribute('aria-label', isOpen ? META[lang].menuClose : META[lang].menuOpen);
  }

  function setMenu(open) {
    document.body.classList.toggle('nav-open', open);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    updateMenuLabel();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      setMenu(!document.body.classList.contains('nav-open'));
    });
  }
  navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (document.body.classList.contains('nav-open') && !e.target.closest('.site-header')) {
      setMenu(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    if (scrollBar) scrollBar.style.width = `${(progress * 100).toFixed(2)}%`;
    if (header) header.classList.toggle('scrolled', y > 12);
    if (toTop) toTop.classList.toggle('show', y > 700);

    // Active nav link
    const offset = y + 140;
    let activeId = '';
    for (const s of sections) {
      if (s.el.offsetTop <= offset) activeId = s.id;
    }
    // If we've reached the bottom, highlight the last item
    if (max > 0 && Math.ceil(y) >= Math.floor(max) - 2) {
      activeId = sections[sections.length - 1]?.id || activeId;
    }
    sections.forEach((s) => s.link.classList.toggle('active', s.id === activeId));
  }

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        onScroll();
        scrollTicking = false;
      });
    },
    { passive: true }
  );
  window.addEventListener('resize', onScroll, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ------------------------------------------------------------------------
     Hero: WaveSync visual bars + featured pointer glow
     ------------------------------------------------------------------------ */
  function buildWaveBars() {
    const barsA = $('#wsBarsA');
    const barsB = $('#wsBarsB');
    const count = 38;
    const make = (fn) => {
      let html = '';
      for (let i = 0; i < count; i += 1) {
        const h = Math.round(fn(i));
        html += `<span style="--h:${h};--i:${i}"></span>`;
      }
      return html;
    };
    if (barsA) {
      barsA.innerHTML = make((i) => 20 + Math.abs(Math.sin(i * 0.55 + 0.4)) * 48 + Math.abs(Math.sin(i * 1.35)) * 24);
    }
    if (barsB) {
      barsB.innerHTML = make((i) => 20 + Math.abs(Math.sin(i * 0.55 + 0.55)) * 48 + Math.abs(Math.sin(i * 1.35 + 0.2)) * 24);
    }
  }
  buildWaveBars();

  if (!reduceMotion) {
    $$('.featured').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     GitHub live stats (progressive enhancement)
     ------------------------------------------------------------------------ */
  const FALLBACK = {
    'Gnome-Theme-Manager': 26,
    WaveSync: 1,
    'Samsung-Galaxy-Book-ov02c10-webcam-driver': 2,
    beQS: 0,
    GnomeVantage: 0,
    NordGnome: 0,
    WarpGnome: 0,
  };

  async function loadGitHubStats() {
    try {
      const res = await fetch('https://api.github.com/users/unaibenidorm/repos?per_page=100&sort=updated', {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos)) return;
      const map = new Map(repos.map((r) => [r.name.toLowerCase(), r]));

      $$('[data-repo-stars]').forEach((el) => {
        const repo = map.get(el.dataset.repoStars.toLowerCase());
        if (repo && Number.isFinite(repo.stargazers_count)) el.textContent = String(repo.stargazers_count);
      });

      // Featured open-source projects only: skip forks, the profile README repo and this website repo
      const originals = repos.filter((r) => {
        const name = r.name.toLowerCase();
        return !r.fork && name !== 'unaibenidorm' && !name.endsWith('.github.io');
      });
      if (originals.length) {
        const totalStars = originals.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        $$('[data-stat="stars"]').forEach((el) => {
          el.textContent = String(totalStars);
        });
        $$('[data-stat="repos"]').forEach((el) => {
          el.textContent = String(originals.length);
        });
      }
    } catch (e) {
      /* keep static fallback values */
    }
  }

  /* ------------------------------------------------------------------------
     Certifications data (43 credentials, verified against local PDFs)
     ------------------------------------------------------------------------ */
  const CATS = {
    cyber: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    systems: { es: 'Redes y sistemas', en: 'Networks & systems' },
    ai: { es: 'IA y datos', en: 'AI & data' },
    lang: { es: 'Idioma', en: 'Language' },
    academic: { es: 'Formación académica', en: 'Academic' },
  };

  const TYPES = {
    professional: { es: 'Certificado profesional', en: 'Professional Certificate' },
    specialization: { es: 'Especialización', en: 'Specialization' },
    course: { es: 'Curso', en: 'Course' },
    badge: { es: 'Insignia', en: 'Badge' },
    official: { es: 'Certificado oficial', en: 'Official certificate' },
    certificate: { es: 'Certificado', en: 'Certificate' },
    degree: { es: 'Título oficial', en: 'Official degree' },
    test: { es: 'Test de nivel', en: 'Placement test' },
  };

  const ISSUERS = {
    coursera: { name: 'Coursera', short: 'C', color: '#0056d2' },
    google: { name: 'Google · Coursera', short: 'G', color: '#1a73e8' },
    microsoft: { name: 'Microsoft · Coursera', short: 'MS', color: '#0a84c8' },
    ibm: { name: 'IBM · Coursera', short: 'IBM', color: '#0f62fe' },
    aws: { name: 'AWS · Coursera', short: 'AWS', color: '#d97706' },
    pan: { name: 'Palo Alto Networks · Coursera', short: 'PAN', color: '#e8502a' },
    redhat: { name: 'Red Hat · Coursera', short: 'RH', color: '#ee0000' },
    packt: { name: 'Packt · Coursera', short: 'PKT', color: '#c2410c' },
    cisco: { name: 'Cisco Networking Academy', short: 'CISCO', color: '#0e87bd' },
    ciscoIes: { name: 'Cisco Networking Academy · IES Pere Maria Orts i Bosch', short: 'CISCO', color: '#0e87bd' },
    qiskit: { name: 'IBM Quantum · Qiskit', short: 'Q', color: '#6929c4' },
    cambridge: { name: 'Cambridge University Press & Assessment', short: 'CAM', color: '#0e7490' },
    efset: { name: 'EF Education First', short: 'EF', color: '#0f766e' },
    gva: { name: 'Junta Qualificadora de Coneixements de Valencià', short: 'GVA', color: '#b45309' },
    ols: { name: 'OLS · Erasmus+', short: 'OLS', color: '#64748b' },
    ies: { name: 'IES Pere Maria Orts i Bosch', short: 'IES', color: '#2563eb' },
    alm: { name: "IES L'Almadrava · Generalitat Valenciana", short: 'BAT', color: '#7c3aed' },
  };

  const CUR = (id) => `https://coursera.org/verify/professional-cert/${id}`;
  const SPEC = (id) => `https://coursera.org/verify/specialization/${id}`;
  const COURSE = (id) => `https://coursera.org/verify/${id}`;

  const CERTS = [
    /* ---------- Curated first 12 (default "All" view) ---------- */
    {
      title: 'Técnico Superior en Administración de Sistemas Informáticos en Red (ASIR)',
      issuer: 'ies',
      cat: 'academic',
      type: 'degree',
      date: 'Dec 2026',
      skills: {
        es: 'Sistemas operativos · Redes · Bases de datos · Servicios en red · Seguridad · Alta disponibilidad',
        en: 'Operating systems · Networking · Databases · Network services · Security · High availability',
      },
      meta: { es: 'Nota media 8,59/10', en: 'Average grade 8.59/10' },
    },
    {
      title: 'Certified Ethical Hacker (CEH) v12',
      issuer: 'coursera',
      cat: 'cyber',
      type: 'specialization',
      date: 'Jun 2026',
      skills: {
        es: 'Reconocimiento · System Hacking · Malware · Ataques de red · Web Hacking · Criptografía',
        en: 'Reconnaissance · System Hacking · Malware · Network attacks · Web Hacking · Cryptography',
      },
      verify: SPEC('E3YIJ65OFBZL'),
    },
    {
      title: 'CompTIA Security+ Certification (SY0-701)',
      issuer: 'coursera',
      cat: 'cyber',
      type: 'specialization',
      date: 'Jun 2026',
      skills: {
        es: 'Gestión de riesgos · Criptografía · Redes seguras · Identidad · Respuesta a incidentes',
        en: 'Risk management · Cryptography · Secure networks · Identity · Incident response',
      },
      verify: SPEC('6P4ZQLJTIUV1'),
    },
    {
      title: 'Google Cybersecurity',
      issuer: 'google',
      cat: 'cyber',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'SIEM · IDS · Python · Linux · SQL · Gestión de riesgos',
        en: 'SIEM · IDS · Python · Linux · SQL · Risk management',
      },
      verify: CUR('2D3Q9YJP3Q0H'),
    },
    {
      title: 'Microsoft Cybersecurity Analyst',
      issuer: 'microsoft',
      cat: 'cyber',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Microsoft Defender · Entra ID · Azure · Mitigación de amenazas · Preparación SC-900',
        en: 'Microsoft Defender · Entra ID · Azure · Threat mitigation · SC-900 preparation',
      },
      verify: CUR('O2K8SZ76ZPRS'),
    },
    {
      title: 'IBM Ethical Hacking',
      issuer: 'ibm',
      cat: 'cyber',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Kali Linux · Metasploit · Wireshark · OpenVAS · Pentesting · Respuesta a incidentes',
        en: 'Kali Linux · Metasploit · Wireshark · OpenVAS · Pentesting · Incident response',
      },
      verify: CUR('EB17DGWEO67X'),
    },
    {
      title: 'AWS Generative AI',
      issuer: 'aws',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Amazon Bedrock · LangChain · Agentes · Amazon Q Developer',
        en: 'Amazon Bedrock · LangChain · Agents · Amazon Q Developer',
      },
      verify: CUR('QVAP5AULLDS7'),
    },
    {
      title: 'Palo Alto Networks Cybersecurity',
      issuer: 'pan',
      cat: 'cyber',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Seguridad de red · Seguridad cloud · Operaciones de seguridad · Preparación Cybersecurity Apprentice',
        en: 'Network security · Cloud security · Security operations · Cybersecurity Apprentice prep',
      },
      verify: CUR('7OMRSKSW6NIQ'),
    },
    {
      title: 'Microsoft AI & ML Engineering',
      issuer: 'microsoft',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Azure Machine Learning · Algoritmos de IA/ML · Agentes de diagnóstico · Capstone',
        en: 'Azure Machine Learning · AI/ML algorithms · Troubleshooting agents · Capstone',
      },
      verify: CUR('R7791EAYKGZR'),
    },
    {
      title: 'Microsoft AI Generative Engineering',
      issuer: 'microsoft',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Azure OpenAI · LLMs · Integraciones multimodales · MLOps · IA responsable',
        en: 'Azure OpenAI · LLMs · Multimodal integrations · MLOps · Responsible AI',
      },
      verify: CUR('FGTHO3VBCY5I'),
    },
    {
      title: 'Google AI',
      issuer: 'google',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Prompting · Investigación · Redacción · Análisis de datos · Creación de apps con IA',
        en: 'Prompting · Research · Writing · Data analysis · AI app building',
      },
      verify: CUR('EK4ECCY6XPDV'),
    },
    {
      title: 'Certificate in Advanced English (CAE) — C1',
      issuer: 'cambridge',
      cat: 'lang',
      type: 'official',
      date: 'Jul 2025',
      skills: {
        es: 'English C1 · Cambridge English Scale 181 · Pass at Grade C · Sesión julio 2025',
        en: 'English C1 · Cambridge English Scale 181 · Pass at Grade C · July 2025 session',
      },
      meta: { es: 'Verificación D3181967', en: 'Verification D3181967' },
      verify: 'https://www.cambridgeenglish.org/verifiers',
    },
    {
      title: 'Certificat de Coneixements de Valencià — Nivell B2',
      issuer: 'gva',
      cat: 'lang',
      type: 'official',
      date: 'Oct 2024',
      skills: {
        es: 'Valencià B2 · Certificat oficial administratiu · Registre B2/24/3959',
        en: 'Valencian B2 · Official administrative certificate · Registry B2/24/3959',
      },
      meta: { es: 'CSV TFGETQSE-9LA91P1E', en: 'CSV TFGETQSE-9LA91P1E' },
      verify:
        'https://www.tramita.gva.es/csv-front/index.faces?cadena=TFGETQSE-9LA91P1E-8F6A4SVD',
    },

    /* ---------- Remaining Coursera credentials ---------- */
    {
      title: 'Google Advanced Data Analytics',
      issuer: 'google',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Estadística · Regresión · Machine Learning · Python · Visualización',
        en: 'Statistics · Regression · Machine Learning · Python · Visualization',
      },
      verify: CUR('JV18B30AIZEJ'),
    },
    {
      title: 'Google Data Analytics',
      issuer: 'google',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Hojas de cálculo · SQL · Tableau · Python · Limpieza de datos',
        en: 'Spreadsheets · SQL · Tableau · Python · Data cleaning',
      },
      verify: CUR('U41X97TAJ9LN'),
    },
    {
      title: 'Google Business Intelligence',
      issuer: 'google',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Modelado de datos · Pipelines · Dashboards · Informes',
        en: 'Data modeling · Pipelines · Dashboards · Reporting',
      },
      verify: CUR('VTQC4TNK04XP'),
    },
    {
      title: 'Microsoft SQL Server',
      issuer: 'microsoft',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'T-SQL · Diseño relacional · Indexación · Transacciones · Integración BI',
        en: 'T-SQL · Relational design · Indexing · Transactions · BI integration',
      },
      verify: CUR('02EZ47DZKYAF'),
    },
    {
      title: 'Microsoft Data Architecture for Modern Data Stacks',
      issuer: 'microsoft',
      cat: 'ai',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Microsoft Fabric · OneLake · Lakehouse · Data Warehouse · Power BI',
        en: 'Microsoft Fabric · OneLake · Lakehouse · Data Warehouse · Power BI',
      },
      verify: CUR('B9L03UNGLFHZ'),
    },
    {
      title: 'Microsoft IT Support Specialist',
      issuer: 'microsoft',
      cat: 'systems',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Microsoft 365 · Redes esenciales · Copias de seguridad · Diagnóstico',
        en: 'Microsoft 365 · Essential networking · Data backup · Troubleshooting',
      },
      verify: CUR('PFW3R6FCUD2D'),
    },
    {
      title: 'Google IT Support',
      issuer: 'google',
      cat: 'systems',
      type: 'professional',
      date: 'Jun 2026',
      skills: {
        es: 'Soporte técnico · Redes · Sistemas operativos · Administración de sistemas · Seguridad',
        en: 'Technical support · Networking · Operating systems · System administration · Security',
      },
      verify: CUR('5EPREIQ55F9L'),
    },
    {
      title: 'Fundamentals of Red Hat Enterprise Linux',
      issuer: 'redhat',
      cat: 'systems',
      type: 'course',
      date: 'Jun 2026',
      skills: {
        es: 'RHEL · Administración Linux · Terminal · Sistema de archivos',
        en: 'RHEL · Linux administration · Terminal · Filesystem',
      },
      verify: COURSE('AI7ZQ44LGKB9'),
    },
    {
      title: 'Introduction to Ethical Hacking and Recon Techniques',
      issuer: 'packt',
      cat: 'cyber',
      type: 'course',
      date: 'Jun 2026',
      skills: {
        es: 'Ethical Hacking · Reconocimiento · Footprinting · Enumeración',
        en: 'Ethical Hacking · Reconnaissance · Footprinting · Enumeration',
      },
      verify: COURSE('GB22M8TFVNVU'),
    },
    {
      title: 'Palo Alto Networks Cybersecurity Foundation',
      issuer: 'pan',
      cat: 'cyber',
      type: 'course',
      date: 'Jun 2026',
      skills: {
        es: 'Fundamentos de ciberseguridad · Amenazas · Panorama de seguridad',
        en: 'Cybersecurity fundamentals · Threats · Security landscape',
      },
      verify: COURSE('MQ83K209EQH3'),
    },
    {
      title: 'Palo Alto Networks Cloud Security Fundamentals',
      issuer: 'pan',
      cat: 'cyber',
      type: 'course',
      date: 'Jun 2026',
      skills: {
        es: 'Seguridad cloud · Modelos de servicio · Riesgos en la nube',
        en: 'Cloud security · Service models · Cloud risks',
      },
      verify: COURSE('EMMDZZLT1H4Y'),
    },
    {
      title: 'Palo Alto Networks Network Security Fundamentals',
      issuer: 'pan',
      cat: 'cyber',
      type: 'course',
      date: 'Jun 2026',
      skills: {
        es: 'Seguridad de red · Firewalls · Segmentación · Zero Trust',
        en: 'Network security · Firewalls · Segmentation · Zero Trust',
      },
      verify: COURSE('OFGUXJ6RDPZP'),
    },
    {
      title: 'Palo Alto Networks Security Operations Fundamentals',
      issuer: 'pan',
      cat: 'cyber',
      type: 'course',
      date: 'Jun 2026',
      skills: {
        es: 'SOC · Monitorización · Detección y respuesta · Playbooks',
        en: 'SOC · Monitoring · Detection & response · Playbooks',
      },
      verify: COURSE('93OZY2FEWU73'),
    },

    /* ---------- Cisco Networking Academy ---------- */
    {
      title: 'Junior Cybersecurity Analyst Career Path',
      issuer: 'cisco',
      cat: 'cyber',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Controles de seguridad · Mitigación de amenazas · Evaluación de vulnerabilidades · Respuesta a incidentes',
        en: 'Security controls · Threat mitigation · Vulnerability assessment · Incident response',
      },
    },
    {
      title: 'Cyber Threat Management',
      issuer: 'cisco',
      cat: 'cyber',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Threat intelligence · Análisis de riesgos · Gestión de vulnerabilidades · Forense',
        en: 'Threat intelligence · Risk analysis · Vulnerability management · Forensics',
      },
    },
    {
      title: 'Endpoint Security',
      issuer: 'cisco',
      cat: 'cyber',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Protección de endpoints · Análisis de malware · Hardening · Cumplimiento',
        en: 'Endpoint protection · Malware analysis · Hardening · Compliance',
      },
    },
    {
      title: 'Network Defense',
      issuer: 'cisco',
      cat: 'cyber',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Monitorización de red · Seguridad de endpoints · Criptografía · Gestión de identidades',
        en: 'Network monitoring · Endpoint security · Cryptography · Identity management',
      },
    },
    {
      title: 'Ethical Hacker',
      issuer: 'cisco',
      cat: 'cyber',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Pentesting · Reconocimiento · Análisis de vulnerabilidades · Explotación · Post-explotación',
        en: 'Penetration testing · Reconnaissance · Vulnerability analysis · Exploitation · Post-exploitation',
      },
    },
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'cisco',
      cat: 'cyber',
      type: 'badge',
      date: 'Sep 2024',
      skills: {
        es: 'Fundamentos de ciberseguridad · Amenazas comunes · Protección de datos · Carreras en ciberseguridad',
        en: 'Cybersecurity fundamentals · Common threats · Data protection · Cybersecurity careers',
      },
    },
    {
      title: 'CCNA: Introduction to Networks',
      issuer: 'ciscoIes',
      cat: 'systems',
      type: 'badge',
      date: 'Jun 2025',
      skills: {
        es: 'Routing & switching · Ethernet · Modelos OSI/TCP-IP · IPv4/IPv6 · Troubleshooting',
        en: 'Routing & switching · Ethernet · OSI/TCP-IP models · IPv4/IPv6 · Troubleshooting',
      },
    },
    {
      title: 'IT Essentials',
      issuer: 'ciscoIes',
      cat: 'systems',
      type: 'badge',
      date: 'Jun 2025',
      skills: {
        es: 'Hardware · Sistemas operativos · Redes · Seguridad · Soporte y troubleshooting',
        en: 'Hardware · Operating systems · Networking · Security · Support & troubleshooting',
      },
    },
    {
      title: 'Networking Basics',
      issuer: 'cisco',
      cat: 'systems',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Modelos OSI/TCP-IP · IPv4/IPv6 · Ethernet · Direccionamiento IP',
        en: 'OSI/TCP-IP models · IPv4/IPv6 · Ethernet · IP addressing',
      },
    },
    {
      title: 'Networking Devices and Initial Configuration',
      issuer: 'cisco',
      cat: 'systems',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Dispositivos Cisco · IOS · Subnetting · Switches y routers · Packet Tracer',
        en: 'Cisco devices · IOS · Subnetting · Switches & routers · Packet Tracer',
      },
    },
    {
      title: 'Network Technician Career Path',
      issuer: 'cisco',
      cat: 'systems',
      type: 'badge',
      date: 'Jan 2025',
      skills: {
        es: 'Soporte de red · Direccionamiento IP · Routing · Switching · Seguridad inalámbrica',
        en: 'Network support · IP addressing · Routing · Switching · Wireless security',
      },
    },
    {
      title: 'Introduction to Data Science',
      issuer: 'cisco',
      cat: 'ai',
      type: 'badge',
      date: 'Dec 2025',
      skills: {
        es: 'Data Science · Análisis de datos · IA y Machine Learning · Oportunidades de carrera',
        en: 'Data science · Data analysis · AI & Machine Learning · Career paths',
      },
    },
    {
      title: 'Introduction to Modern AI',
      issuer: 'cisco',
      cat: 'ai',
      type: 'badge',
      date: 'Dec 2025',
      skills: {
        es: 'Fundamentos de IA · Machine Learning · Aplicaciones reales · Consideraciones éticas',
        en: 'AI fundamentals · Machine Learning · Real-world applications · Ethical considerations',
      },
    },

    /* ---------- IBM Quantum · Qiskit ---------- */
    {
      title: 'Qiskit Global Summer School 2025 — Quantum Excellence',
      issuer: 'qiskit',
      cat: 'ai',
      type: 'badge',
      date: 'Aug 2025',
      skills: {
        es: 'Computación cuántica · Qiskit · Circuitos cuánticos · Algoritmos',
        en: 'Quantum computing · Qiskit · Quantum circuits · Algorithms',
      },
      verify: 'https://www.credly.com/go/m99oiOxw',
    },

    /* ---------- Languages & academic ---------- */
    {
      title: 'EF SET English Certificate — C2 Proficient (72/100)',
      issuer: 'efset',
      cat: 'lang',
      type: 'certificate',
      date: 'Sep 2024',
      skills: {
        es: 'Reading 68 · Listening 75 · Writing 86 · Speaking 60 · Overall 72/100',
        en: 'Reading 68 · Listening 75 · Writing 86 · Speaking 60 · Overall 72/100',
      },
      verify: 'https://cert.efset.org/AKiAcd',
    },
    {
      title: 'English Placement Test — C1',
      issuer: 'ols',
      cat: 'lang',
      type: 'test',
      date: 'Dec 2025',
      skills: {
        es: 'English · Nivel recomendado C1 · Test orientativo (no oficial)',
        en: 'English · Recommended level C1 · Placement test (not official)',
      },
      meta: { es: 'Solo orientativo', en: 'Placement only' },
    },
    {
      title: 'Bachillerato — Ciencias y Tecnología',
      issuer: 'alm',
      cat: 'academic',
      type: 'degree',
      date: '2022 – 2024',
      skills: {
        es: 'Matemáticas · Física y Química · Tecnología e Ingeniería · Programación, Redes y Sistemas Informáticos',
        en: 'Mathematics · Physics & Chemistry · Technology & Engineering · Programming, Networks & Computer Systems',
      },
      meta: { es: "IES L'Almadrava, Benidorm", en: "IES L'Almadrava, Benidorm" },
    },
  ];

  const certState = { filter: 'all', search: '', showAll: false };
  const INITIAL_CERTS = 15;

  const certGrid = $('#certGrid');
  const certEmpty = $('#certEmpty');
  const certMoreWrap = $('#certMoreWrap');
  const certMore = $('#certMore');
  const certMoreLabel = $('#certMoreLabel');
  const certSearch = $('#certSearch');
  const filterChips = $$('.filter-chip');

  const escapeHTML = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function renderCertCard(cert, lang, index) {
    const issuer = ISSUERS[cert.issuer] || { name: cert.issuer, short: '?', color: '#555' };
    const typeLabel = (TYPES[cert.type] || {})[lang] || cert.type;
    const catLabel = (CATS[cert.cat] || {})[lang] || cert.cat;
    const skills = (cert.skills && (cert.skills[lang] || cert.skills.es || cert.skills.en)) || '';
    const issuerName = issuer.name[lang] || issuer.name; // ISSUERS names are shared; kept for future translation
    const metaText = cert.meta ? cert.meta[lang] || cert.meta.es || '' : '';
    const verifyLabel = lang === 'es' ? 'Verificar' : 'Verify';
    const verifyHtml = cert.verify
      ? `<a class="cert-verify" href="${escapeHTML(cert.verify)}" target="_blank" rel="noopener noreferrer" aria-label="${verifyLabel}: ${escapeHTML(cert.title)} (${lang === 'es' ? 'se abre en una pestaña nueva' : 'opens in a new tab'})"><span>${verifyLabel}</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></a>`
      : '';
    const metaHtml = metaText ? `<span class="cert-id">${escapeHTML(metaText)}</span>` : '';

    return `
      <article class="cert-card" style="--brand:${issuer.color};--i:${Math.min(index, 10)}" data-cat="${cert.cat}">
        <div class="cert-top">
          <span class="cert-issuer">
            <span class="issuer-logo" aria-hidden="true">${escapeHTML(issuer.short)}</span>
            <span class="issuer-name">${escapeHTML(issuerName)}</span>
          </span>
          <time class="cert-date mono">${escapeHTML(cert.date)}</time>
        </div>
        <h3 class="cert-title">${escapeHTML(cert.title)}</h3>
        <p class="cert-type">${escapeHTML(typeLabel)} <span class="sep" aria-hidden="true">·</span> ${escapeHTML(catLabel)}</p>
        <p class="cert-skills">${escapeHTML(skills)}</p>
        <div class="cert-foot">
          ${metaHtml}
          ${verifyHtml}
        </div>
      </article>`;
  }

  function updateCertCounts() {
    const counts = { all: CERTS.length };
    Object.keys(CATS).forEach((k) => {
      counts[k] = CERTS.filter((c) => c.cat === k).length;
    });
    $$('[data-count]').forEach((el) => {
      const key = el.dataset.count;
      if (counts[key] !== undefined) el.textContent = String(counts[key]);
    });
  }

  function renderCerts() {
    if (!certGrid) return;
    const lang = currentLang();
    const q = certState.search.trim().toLowerCase();
    const isDefaultView = certState.filter === 'all' && !q;

    const filtered = CERTS.filter((c) => {
      if (certState.filter !== 'all' && c.cat !== certState.filter) return false;
      if (!q) return true;
      const issuer = ISSUERS[c.issuer];
      const haystack = [
        c.title,
        issuer ? issuer.name : '',
        issuer ? issuer.short : '',
        c.date,
        c.skills ? c.skills.es : '',
        c.skills ? c.skills.en : '',
        (CATS[c.cat] || {}).es || '',
        (CATS[c.cat] || {}).en || '',
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });

    const visible = isDefaultView && !certState.showAll ? filtered.slice(0, INITIAL_CERTS) : filtered;
    certGrid.innerHTML = visible.map((c, i) => renderCertCard(c, lang, i)).join('');

    if (certEmpty) {
      certEmpty.hidden = filtered.length > 0;
      certEmpty.textContent =
        lang === 'es'
          ? 'No se han encontrado certificaciones con esos filtros. Prueba con otra búsqueda.'
          : 'No credentials match those filters. Try a different search.';
    }

    const hasMore = filtered.length > INITIAL_CERTS;
    if (certMoreWrap) {
      certMoreWrap.hidden = !(isDefaultView && hasMore);
    }
    if (certMore) {
      certMore.setAttribute('aria-expanded', String(Boolean(certState.showAll)));
      certMore.setAttribute(
        'aria-label',
        lang === 'es'
          ? certState.showAll
            ? 'Mostrar menos credenciales'
            : `Mostrar todas las credenciales (${filtered.length})`
          : certState.showAll
            ? 'Show fewer credentials'
            : `Show all credentials (${filtered.length})`
      );
    }
    if (certMoreLabel) {
      if (lang === 'es') {
        certMoreLabel.textContent = certState.showAll ? 'Mostrar menos' : `Mostrar todas (${filtered.length})`;
      } else {
        certMoreLabel.textContent = certState.showAll ? 'Show fewer' : `Show all (${filtered.length})`;
      }
    }
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      certState.filter = chip.dataset.filter || 'all';
      certState.showAll = false;
      filterChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderCerts();
    });
  });

  if (certSearch) {
    certSearch.addEventListener('input', () => {
      certState.search = certSearch.value || '';
      certState.showAll = false;
      renderCerts();
    });
  }

  if (certMore) {
    certMore.addEventListener('click', () => {
      certState.showAll = !certState.showAll;
      renderCerts();
      if (!certState.showAll && certGrid) {
        const top = certGrid.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Copy email + toast
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  const copyBtn = $('#copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'unaibenidorm@gmail.com';
      const lang = currentLang();
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          ok = true;
        }
      } catch (e) {
        ok = false;
      }
      if (!ok) {
        try {
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (e) {
          ok = false;
        }
      }
      showToast(
        ok
          ? lang === 'es'
            ? '¡Email copiado al portapapeles!'
            : 'Email copied to clipboard!'
          : lang === 'es'
            ? 'No se pudo copiar. Email: unaibenidorm@gmail.com'
            : 'Could not copy. Email: unaibenidorm@gmail.com'
      );
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  const langBtns = $$('.lang-btn');
  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang === 'en' ? 'en' : 'es';
      if (next !== currentLang()) applyLanguage(next);
    });
  });

  const themeToggle = $('#themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
    });
  }

  // Sync persisted values (inline script already set them before paint)
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);
  updateCertCounts();
  applyLanguage(currentLang(), false);
  onScroll();
  loadGitHubStats();
  window.__uljReady = true;
})();
