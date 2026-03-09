import { useState, useEffect, useRef } from "react";

// ── TRANSLATIONS ──────────────────────────────────────────────
const T = {
  fr: {
    nav: ["Accueil", "À propos", "Compétences", "Projets", "Contact"],
    navCta: "Me contacter",
    chip: "Disponible pour de nouveaux projets",
    greeting: "Bonjour, je suis",
    role: "Développeur Full-Stack · Web & Mobile",
    desc: "Je conçois et développe des applications web et mobiles modernes avec React, Laravel et Flutter. Passionné par l'expérience utilisateur et la qualité du code.",
    btnProjects: "🚀 Voir mes projets",
    btnGithub: "🐙 GitHub",
    stat1: "Projets publiés", stat2: "Ans d'expérience", stat3: "Technologies",
    eyebrowAbout: "À propos", titleAbout: "Qui suis-", titleAboutHl: "je ?",
    aboutP1: "Je suis Yassine Bourachedi, développeur Full-Stack basé à Khemis Miliana, Algérie. Passionné par la création d'applications web et mobiles qui allient performance technique et design soigné.",
    aboutP2: "Je travaille principalement avec React et Laravel pour le web, et Flutter pour le mobile. J'accorde une grande importance à la qualité du code, à l'architecture propre et à l'expérience utilisateur.",
    aboutP3: "Toujours en veille technologique, je cherche à m'améliorer continuellement et à relever de nouveaux défis techniques à travers des projets concrets et ambitieux.",
    h1: ["Performance", "Design", "Mobile First", "Sécurité"],
    h2: ["Code optimisé et rapide", "Interfaces modernes", "iOS & Android natif", "API sécurisées"],
    infoTitle: "📋 Informations", stackTitle: "🛠️ Stack principal",
    infoLabels: ["Nom", "Localisation", "Spécialité", "Langues", "Disponibilité"],
    infoVals: ["Yassine Bourachedi", "Khemis Miliana, Algérie 🇩🇿", "Full-Stack · Mobile", "Arabe · Français", "✓ Disponible"],
    stackLabels: ["Frontend", "Backend", "Mobile", "Base de données"],
    stackVals: ["React · Tailwind CSS", "Laravel · PHP", "Flutter · React Native", "MySQL · Firebase"],
    eyebrowSkills: "Compétences", titleSkills: "Mes ", titleSkillsHl: "technologies",
    eyebrowProjects: "Projets", titleProjects: "Mes ", titleProjectsHl: "réalisations",
    openBtn: "↗ Ouvrir",
    eyebrowContact: "Contact",
    contactTitle: "Travaillons ", contactTitleHl: "ensemble",
    contactSub: "Vous avez un projet en tête ? Besoin d'un développeur fiable ? N'hésitez pas à me contacter, je répondrai rapidement.",
    formTitle: "✉️ Envoyez un message",
    formName: "Votre nom", formEmail: "Votre email", formMsg: "Votre message",
    formSend: "Envoyer le message →", formSending: "Envoi en cours...",
    formSuccess: "✅ Message envoyé avec succès !",
    formError: "❌ Erreur lors de l'envoi. Réessayez.",
    locLabel: "Localisation", locVal: "Khemis Miliana, Algérie 🇩🇿",
    footer: "Tous droits réservés",
    footerMade: "Fait avec ❤️ & React",
    wip: "🚧 En cours",
    dark: "Mode sombre", light: "Mode clair",
  },
  ar: {
    nav: ["الرئيسية", "عني", "المهارات", "المشاريع", "التواصل"],
    navCta: "تواصل معي",
    chip: "متاح لمشاريع جديدة",
    greeting: "مرحباً، أنا",
    role: "مطور Full-Stack · ويب وموبايل",
    desc: "أصمم وأطور تطبيقات ويب وموبايل حديثة باستخدام React وLaravel وFlutter. شغوف بتجربة المستخدم وجودة الكود.",
    btnProjects: "🚀 مشاريعي",
    btnGithub: "🐙 GitHub",
    stat1: "مشاريع منشورة", stat2: "سنوات خبرة", stat3: "تقنيات",
    eyebrowAbout: "عني", titleAbout: "من ", titleAboutHl: "أنا؟",
    aboutP1: "أنا ياسين بوراشدي، مطور Full-Stack من خميس مليانة، الجزائر. شغوف بإنشاء تطبيقات ويب وموبايل تجمع بين الأداء التقني والتصميم الجميل.",
    aboutP2: "أعمل أساساً مع React وLaravel للويب، وFlutter للموبايل. أهتم كثيراً بجودة الكود والبنية النظيفة وتجربة المستخدم.",
    aboutP3: "دائماً متابع للتقنيات الحديثة، أسعى للتحسين المستمر وتحدي نفسي بمشاريع طموحة.",
    h1: ["الأداء", "التصميم", "Mobile First", "الأمان"],
    h2: ["كود محسّن وسريع", "واجهات عصرية", "iOS و Android", "APIs آمنة"],
    infoTitle: "📋 المعلومات", stackTitle: "🛠️ Stack الرئيسي",
    infoLabels: ["الاسم", "الموقع", "التخصص", "اللغات", "التوفر"],
    infoVals: ["ياسين بوراشدي", "خميس مليانة، الجزائر 🇩🇿", "Full-Stack · موبايل", "عربي · فرنسي", "✓ متاح"],
    stackLabels: ["Frontend", "Backend", "موبايل", "قواعد البيانات"],
    stackVals: ["React · Tailwind CSS", "Laravel · PHP", "Flutter · React Native", "MySQL · Firebase"],
    eyebrowSkills: "المهارات", titleSkills: "تقنياتي", titleSkillsHl: "",
    eyebrowProjects: "المشاريع", titleProjects: "أعمالي", titleProjectsHl: "",
    openBtn: "↗ فتح",
    eyebrowContact: "التواصل",
    contactTitle: "لنعمل ", contactTitleHl: "معاً",
    contactSub: "لديك مشروع في ذهنك؟ تحتاج مطوراً موثوقاً؟ لا تتردد في التواصل معي، سأرد بسرعة.",
    formTitle: "✉️ أرسل رسالة",
    formName: "اسمك", formEmail: "بريدك الإلكتروني", formMsg: "رسالتك",
    formSend: "إرسال الرسالة ←", formSending: "جارٍ الإرسال...",
    formSuccess: "✅ تم إرسال الرسالة بنجاح!",
    formError: "❌ خطأ في الإرسال. حاول مرة أخرى.",
    locLabel: "الموقع", locVal: "خميس مليانة، الجزائر 🇩🇿",
    footer: "جميع الحقوق محفوظة",
    footerMade: "صُنع بـ ❤️ و React",
    wip: "🚧 قيد التطوير",
    dark: "الوضع الداكن", light: "الوضع الفاتح",
  },
};

const SKILLS = [
  { name: "React", level: 92, icon: "⚛️", cat: "Frontend" },
  { name: "Laravel", level: 88, icon: "🔴", cat: "Backend" },
  { name: "Flutter", level: 80, icon: "💙", cat: "Mobile" },
  { name: "React Native", level: 78, icon: "📱", cat: "Mobile" },
  { name: "JavaScript", level: 90, icon: "🟡", cat: "Frontend" },
  { name: "PHP", level: 85, icon: "🐘", cat: "Backend" },
  { name: "MySQL", level: 82, icon: "🗄️", cat: "Base de données" },
  { name: "Tailwind CSS", level: 88, icon: "🎨", cat: "Frontend" },
  { name: "Git & GitHub", level: 86, icon: "🐙", cat: "Outils" },
  { name: "REST API", level: 84, icon: "🔗", cat: "Backend" },
];

const PROJECTS = [
  {
    title: "YSSN Games",
    desc: {
      fr: "Plateforme de jeux multijoueurs interactifs incluant le Loup-Garou, l'Espion et d'autres jeux. Supporte le jeu en ligne avec un système d'authentification et une interface moderne.",
      ar: "منصة ألعاب جماعية تفاعلية تضم المستذئب والجاسوس وغيرها، مع نظام تسجيل دخول وواجهة عصرية.",
    },
    tags: ["HTML", "CSS", "JavaScript"],
    color: "#7c3aed", icon: "🎮", year: "2025",
    link: "https://yassineee.rf.gd/",
    live: true, wip: true, preview: true,
  },
  {
    title: "Ecolink",
    desc: {
      fr: "Application web écologique développée en PHP, visant à connecter les citoyens autour de projets environnementaux et d'initiatives durables.",
      ar: "تطبيق ويب بيئي بـ PHP يربط المواطنين حول المبادرات البيئية المستدامة.",
    },
    tags: ["PHP", "MySQL", "HTML/CSS"],
    color: "#6bcb77", icon: "🌿", year: "2024",
    link: "https://github.com/bourachediyassine-blip/Ecolink",
  },
  {
    title: "Food Ordering System",
    desc: {
      fr: "Système de commande de repas en ligne avec interface utilisateur moderne, gestion des menus, des commandes et suivi en temps réel.",
      ar: "نظام طلب وجبات عبر الإنترنت بواجهة حديثة وإدارة القوائم والطلبات.",
    },
    tags: ["CSS", "JavaScript", "PHP"],
    color: "#ff6b6b", icon: "🍔", year: "2024",
    link: "https://github.com/bourachediyassine-blip/Food-Ordering-System",
  },
];

// ── EMAILJS — ضع مفاتيحك هنا بعد التسجيل على emailjs.com ──
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";

// ── STYLES ────────────────────────────────────────────────────
const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #06080f; --surface: #0a0d18; --card: #0e1220; --card2: #111728;
    --border: #1a2235; --border2: #222d45;
    --accent: #4f8ef7; --accent2: #f7654f; --accent3: #4ff7a8;
    --text: #dce6f5; --muted: #5a6a85; --muted2: #8a9ab5;
    --font-display: 'Space Grotesk', sans-serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --input-bg: #0a0d18; --input-border: #1a2235;
  }
  .light-mode {
    --bg: #f4f6fb; --surface: #fff; --card: #fff; --card2: #f4f6fb;
    --border: #e2e8f0; --border2: #cbd5e1;
    --text: #0f172a; --muted: #64748b; --muted2: #475569;
    --input-bg: #fff; --input-border: #cbd5e1;
  }
  .light-mode nav { background: rgba(244,246,251,0.92) !important; }
  .light-mode .skill-bar { background: rgba(0,0,0,0.07) !important; }
  .light-mode .project-icon-wrap { background: rgba(0,0,0,0.04) !important; }
  .light-mode .profile-link { background: rgba(0,0,0,0.02) !important; }

  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-body); overflow-x: hidden; transition: background 0.35s, color 0.35s; }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: linear-gradient(var(--accent), var(--accent2)); border-radius: 3px; }

  .bg-grid { position: fixed; inset: 0; pointer-events: none; z-index: 0; background-image: linear-gradient(rgba(79,142,247,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(79,142,247,0.025) 1px, transparent 1px); background-size: 60px 60px; }
  .glow-orb { position: fixed; border-radius: 50%; filter: blur(100px); pointer-events: none; z-index: 0; transition: all 2s ease; }

  nav { position: fixed; top: 0; width: 100%; z-index: 100; background: rgba(6,8,15,0.85); backdrop-filter: blur(24px); border-bottom: 1px solid var(--border); padding: 0 6%; display: flex; align-items: center; justify-content: space-between; height: 68px; transition: background 0.35s; }
  .logo { font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; letter-spacing: -0.02em; display: flex; align-items: center; gap: 10px; cursor: pointer; color: var(--text); text-decoration: none; }
  .logo-icon { width: 34px; height: 34px; background: linear-gradient(135deg, var(--accent), var(--accent2)); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 0.85rem; font-weight: 800; color: #fff; flex-shrink: 0; }
  .nav-links { display: flex; gap: 0.25rem; list-style: none; }
  .nav-links a { color: var(--muted2); text-decoration: none; font-size: 0.875rem; font-weight: 500; padding: 6px 14px; border-radius: 8px; transition: all 0.2s; }
  .nav-links a:hover, .nav-links a.active { color: var(--text); background: rgba(79,142,247,0.1); }
  .nav-right { display: flex; align-items: center; gap: 10px; }

  .lang-toggle { display: flex; align-items: center; background: var(--card); border: 1px solid var(--border2); border-radius: 20px; padding: 3px; gap: 2px; }
  .lang-btn { font-size: 0.72rem; font-weight: 700; padding: 4px 10px; border-radius: 14px; border: none; cursor: pointer; transition: all 0.2s; font-family: var(--font-body); background: transparent; color: var(--muted2); }
  .lang-btn.active { background: var(--accent); color: #fff; }

  .theme-toggle { width: 44px; height: 24px; border-radius: 12px; border: 1px solid var(--border2); background: var(--card); cursor: pointer; position: relative; transition: all 0.3s; flex-shrink: 0; }
  .theme-toggle::after { content: ''; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: var(--muted2); transition: all 0.3s; }
  .light-mode .theme-toggle::after { left: 23px; background: var(--accent); }

  .nav-cta { background: linear-gradient(135deg, var(--accent), #3a7af5); color: #fff; padding: 8px 20px; border-radius: 10px; font-size: 0.875rem; font-weight: 600; border: none; cursor: pointer; transition: all 0.3s; font-family: var(--font-body); box-shadow: 0 4px 20px rgba(79,142,247,0.3); white-space: nowrap; }
  .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 30px rgba(79,142,247,0.45); }

  section { min-height: 100vh; padding: 130px 8% 80px; position: relative; z-index: 1; }
  #home { display: flex; align-items: center; gap: 4rem; }
  .hero-left { flex: 1; }
  .hero-right { flex: 0 0 300px; display: flex; justify-content: center; }

  .hero-chip { display: inline-flex; align-items: center; gap: 8px; background: rgba(79,142,247,0.08); border: 1px solid rgba(79,142,247,0.2); color: var(--accent); padding: 5px 14px; border-radius: 100px; font-size: 0.8rem; font-weight: 600; margin-bottom: 1.75rem; animation: fadeUp 0.5s ease both; }
  .status-dot { width: 7px; height: 7px; background: var(--accent3); border-radius: 50%; animation: blink 2s infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
  .hero-greeting { font-size: 1rem; color: var(--muted2); margin-bottom: 0.5rem; animation: fadeUp 0.5s 0.05s ease both; }
  .hero-name { font-family: var(--font-display); font-size: clamp(2.8rem, 6vw, 5rem); font-weight: 700; line-height: 1.05; letter-spacing: -0.04em; animation: fadeUp 0.5s 0.1s ease both; margin-bottom: 0.75rem; }
  .hero-name .last { background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .hero-role { font-size: 1.1rem; color: var(--muted2); margin-bottom: 1.25rem; animation: fadeUp 0.5s 0.15s ease both; }
  .hero-role strong { color: var(--accent3); font-weight: 600; }
  .hero-desc { font-size: 0.98rem; color: var(--muted); line-height: 1.8; max-width: 480px; margin-bottom: 2.25rem; animation: fadeUp 0.5s 0.2s ease both; }
  .hero-actions { display: flex; gap: 0.875rem; flex-wrap: wrap; animation: fadeUp 0.5s 0.25s ease both; margin-bottom: 3rem; }
  .btn-primary { background: linear-gradient(135deg, var(--accent), #3a7af5); color: #fff; padding: 13px 28px; border-radius: 12px; font-weight: 600; font-size: 0.95rem; border: none; cursor: pointer; transition: all 0.3s; font-family: var(--font-body); box-shadow: 0 4px 24px rgba(79,142,247,0.35); display: flex; align-items: center; gap: 8px; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 36px rgba(79,142,247,0.5); }
  .btn-secondary { background: var(--card); color: var(--text); padding: 13px 28px; border-radius: 12px; font-weight: 600; font-size: 0.95rem; border: 1px solid var(--border2); cursor: pointer; transition: all 0.3s; font-family: var(--font-body); display: flex; align-items: center; gap: 8px; }
  .btn-secondary:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
  .hero-stats { display: flex; gap: 2.5rem; animation: fadeUp 0.5s 0.3s ease both; padding-top: 2rem; border-top: 1px solid var(--border); }
  .stat-num { font-family: var(--font-display); font-size: 2rem; font-weight: 700; background: linear-gradient(135deg, var(--accent), var(--accent3)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; line-height: 1; }
  .stat-label { font-size: 0.78rem; color: var(--muted); margin-top: 4px; }

  .profile-card { background: var(--card); border: 1px solid var(--border); border-radius: 24px; padding: 2rem; width: 100%; max-width: 280px; position: relative; overflow: hidden; animation: fadeUp 0.5s 0.15s ease both; }
  .profile-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--accent), var(--accent2), var(--accent3)); }
  .profile-avatar { width: 80px; height: 80px; border-radius: 18px; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin: 0 auto 1.25rem; box-shadow: 0 8px 32px rgba(79,142,247,0.3); }
  .profile-name { text-align: center; font-weight: 700; font-size: 1rem; margin-bottom: 3px; font-family: var(--font-display); }
  .profile-title { text-align: center; color: var(--muted2); font-size: 0.8rem; margin-bottom: 1.25rem; }
  .profile-badges { display: flex; flex-wrap: wrap; gap: 0.4rem; justify-content: center; margin-bottom: 1.25rem; }
  .badge { font-size: 0.7rem; font-weight: 600; padding: 3px 9px; border-radius: 6px; background: rgba(79,142,247,0.1); border: 1px solid rgba(79,142,247,0.2); color: var(--accent); }
  .badge.green { background: rgba(79,247,168,0.1); border-color: rgba(79,247,168,0.2); color: var(--accent3); }
  .badge.red { background: rgba(247,101,79,0.1); border-color: rgba(247,101,79,0.2); color: var(--accent2); }
  .profile-links { display: flex; flex-direction: column; gap: 0.45rem; }
  .profile-link { display: flex; align-items: center; gap: 9px; background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 10px; padding: 8px 12px; font-size: 0.8rem; color: var(--muted2); transition: all 0.2s; cursor: pointer; }
  .profile-link:hover { border-color: var(--accent); color: var(--accent); background: rgba(79,142,247,0.05); }

  .section-header { margin-bottom: 3.5rem; }
  .section-eyebrow { font-size: 0.72rem; font-weight: 700; color: var(--accent); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 0.75rem; display: flex; align-items: center; gap: 10px; }
  .section-eyebrow::after { content: ''; flex: 0 0 36px; height: 1px; background: var(--accent); opacity: 0.4; }
  .section-title { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
  .section-title .hl { background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

  #about { background: linear-gradient(180deg, transparent, rgba(79,142,247,0.015), transparent); }
  .about-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 5rem; align-items: start; }
  .about-text p { color: var(--muted2); line-height: 1.9; margin-bottom: 1.2rem; font-size: 0.97rem; }
  .about-highlights { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2rem; }
  .highlight { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 1.1rem; transition: border-color 0.2s; }
  .highlight:hover { border-color: var(--border2); }
  .highlight-icon { font-size: 1.4rem; margin-bottom: 0.6rem; }
  .highlight-title { font-weight: 700; font-size: 0.875rem; margin-bottom: 3px; }
  .highlight-desc { font-size: 0.78rem; color: var(--muted); }
  .about-visual { display: flex; flex-direction: column; gap: 1rem; }
  .info-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 1.5rem; position: relative; overflow: hidden; }
  .info-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, var(--accent), var(--accent2)); }
  .info-card h4 { font-size: 0.82rem; color: var(--muted); margin-bottom: 1rem; font-weight: 500; }
  .info-rows { display: flex; flex-direction: column; gap: 0.6rem; }
  .info-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; }
  .info-row-label { color: var(--muted); }
  .info-row-val { font-weight: 600; }
  .info-row-val.green { color: var(--accent3); }

  .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.1rem; }
  .skill-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 1.2rem; transition: all 0.3s; }
  .skill-card:hover { transform: translateY(-3px); border-color: var(--border2); box-shadow: 0 8px 30px rgba(0,0,0,0.15); }
  .skill-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
  .skill-info { display: flex; align-items: center; gap: 9px; }
  .skill-icon { font-size: 1.2rem; }
  .skill-name { font-weight: 600; font-size: 0.875rem; }
  .skill-cat { font-size: 0.7rem; color: var(--muted); margin-top: 1px; }
  .skill-pct { font-family: var(--font-display); font-size: 1rem; font-weight: 700; color: var(--accent); }
  .skill-bar { height: 4px; background: rgba(255,255,255,0.05); border-radius: 2px; overflow: hidden; }
  .skill-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); border-radius: 2px; transition: width 1.6s cubic-bezier(0.4,0,0.2,1); }

  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
  .project-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; transition: all 0.3s; cursor: pointer; }
  .project-card:hover { transform: translateY(-6px); border-color: var(--border2); box-shadow: 0 16px 48px rgba(0,0,0,0.2); }
  .project-top { padding: 2rem; border-bottom: 1px solid var(--border); position: relative; overflow: hidden; }
  .project-blob { position: absolute; top: -30px; right: -30px; width: 140px; height: 140px; border-radius: 50%; filter: blur(50px); opacity: 0.15; }
  .project-num { font-family: var(--font-display); font-size: 0.72rem; color: var(--muted); font-weight: 600; letter-spacing: 0.1em; margin-bottom: 0.75rem; }
  .project-icon-wrap { width: 52px; height: 52px; border-radius: 13px; display: flex; align-items: center; justify-content: center; font-size: 1.7rem; margin-bottom: 1.1rem; background: rgba(255,255,255,0.04); border: 1px solid var(--border); }
  .project-title { font-size: 1.15rem; font-weight: 700; margin-bottom: 0.7rem; color: var(--text); }
  .project-desc { font-size: 0.875rem; color: var(--muted2); line-height: 1.7; }
  .project-bottom { padding: 1.25rem 2rem; display: flex; align-items: center; justify-content: space-between; }
  .project-tags { display: flex; gap: 0.4rem; flex-wrap: wrap; }
  .tag { font-size: 0.7rem; font-weight: 600; background: rgba(79,142,247,0.08); border: 1px solid rgba(79,142,247,0.15); color: var(--muted2); padding: 3px 9px; border-radius: 6px; transition: all 0.2s; }
  .project-card:hover .tag { border-color: rgba(79,142,247,0.35); color: var(--accent); }
  .project-live { display: inline-flex; align-items: center; gap: 5px; background: rgba(79,247,168,0.1); border: 1px solid rgba(79,247,168,0.25); color: var(--accent3); font-size: 0.68rem; font-weight: 700; padding: 2px 8px; border-radius: 100px; margin-left: 5px; letter-spacing: 0.05em; }
  .project-live-dot { width: 5px; height: 5px; background: var(--accent3); border-radius: 50%; animation: blink 2s infinite; }
  .project-wip { display: inline-flex; align-items: center; gap: 5px; background: rgba(251,191,36,0.1); border: 1px solid rgba(251,191,36,0.3); color: #fbbf24; font-size: 0.68rem; font-weight: 700; padding: 2px 8px; border-radius: 100px; letter-spacing: 0.05em; }
  .project-arrow { width: 30px; height: 30px; border-radius: 8px; background: var(--card2); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 0.85rem; color: var(--muted); flex-shrink: 0; transition: all 0.2s; }
  .project-card:hover .project-arrow { background: var(--accent); border-color: var(--accent); color: #fff; }

  #contact { display: flex; align-items: flex-start; padding-top: 130px; }
  .contact-wrapper { max-width: 900px; margin: 0 auto; width: 100%; }
  .contact-big { font-family: var(--font-display); font-size: clamp(2.5rem, 6vw, 4.5rem); font-weight: 700; letter-spacing: -0.04em; line-height: 1.1; margin-bottom: 1.25rem; }
  .contact-sub { color: var(--muted2); font-size: 1rem; line-height: 1.7; margin-bottom: 3rem; max-width: 520px; }
  .contact-layout { display: grid; grid-template-columns: 1fr 1.3fr; gap: 2.5rem; align-items: start; }
  .contact-cards { display: flex; flex-direction: column; gap: 0.9rem; }
  .contact-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 1.2rem 1.5rem; display: flex; align-items: center; gap: 1rem; color: var(--text); transition: all 0.3s; cursor: pointer; }
  .contact-card:hover { border-color: var(--accent); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(79,142,247,0.1); }
  .contact-card-icon { width: 42px; height: 42px; border-radius: 11px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0; }
  .contact-card-label { font-size: 0.72rem; color: var(--muted); margin-bottom: 3px; }
  .contact-card-val { font-weight: 600; font-size: 0.875rem; }

  .contact-form { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 2rem; display: flex; flex-direction: column; gap: 1.1rem; }
  .form-title { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700; margin-bottom: 0.1rem; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-label { font-size: 0.78rem; font-weight: 600; color: var(--muted2); }
  .form-input, .form-textarea { background: var(--input-bg); border: 1px solid var(--input-border); border-radius: 10px; padding: 11px 14px; color: var(--text); font-family: var(--font-body); font-size: 0.88rem; transition: border-color 0.2s, box-shadow 0.2s; outline: none; resize: none; width: 100%; }
  .form-input:focus, .form-textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(79,142,247,0.1); }
  .form-textarea { min-height: 110px; }
  .form-btn { background: linear-gradient(135deg, var(--accent), #3a7af5); color: #fff; border: none; border-radius: 12px; padding: 13px; font-weight: 700; font-size: 0.93rem; cursor: pointer; font-family: var(--font-body); transition: all 0.3s; box-shadow: 0 4px 20px rgba(79,142,247,0.3); display: flex; align-items: center; justify-content: center; gap: 8px; }
  .form-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(79,142,247,0.45); }
  .form-btn:disabled { opacity: 0.65; cursor: not-allowed; }
  .form-feedback { text-align: center; font-size: 0.85rem; font-weight: 600; padding: 10px 14px; border-radius: 10px; }
  .form-feedback.success { background: rgba(79,247,168,0.1); color: var(--accent3); border: 1px solid rgba(79,247,168,0.25); }
  .form-feedback.error { background: rgba(247,101,79,0.1); color: var(--accent2); border: 1px solid rgba(247,101,79,0.25); }

  footer { border-top: 1px solid var(--border); padding: 1.75rem 8%; display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 1; font-size: 0.8rem; color: var(--muted); }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }

  @media (max-width: 900px) {
    #home { flex-direction: column; padding-top: 100px; }
    .hero-right { display: none; }
    .about-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    .contact-layout { grid-template-columns: 1fr; }
  }
  @media (max-width: 640px) {
    section { padding: 100px 5% 60px; }
    nav { padding: 0 5%; }
    .nav-links, .nav-cta { display: none; }
    footer { flex-direction: column; gap: 0.5rem; text-align: center; }
    .hero-stats { gap: 1.5rem; }
    .about-highlights { grid-template-columns: 1fr; }
  }
`;

// ── SKILL CARD ────────────────────────────────────────────────
function SkillCard({ skill, delay }) {
  const [filled, setFilled] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setFilled(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="skill-card fade-in" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <div className="skill-header">
        <div className="skill-info">
          <span className="skill-icon">{skill.icon}</span>
          <div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-cat">{skill.cat}</div>
          </div>
        </div>
        <div className="skill-pct">{skill.level}%</div>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: filled ? `${skill.level}%` : "0%" }} />
      </div>
    </div>
  );
}

// ── CONTACT FORM ──────────────────────────────────────────────
function ContactForm({ t, lang }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handle = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  const submit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      if (!window.emailjs) {
        await new Promise((res, rej) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
        window.emailjs.init(EMAILJS_PUBLIC_KEY);
      }
      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      });
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus(null), 5000);
  };

  const isRtl = lang === "ar";
  const canSend = form.name && form.email && form.message && status !== "sending";

  return (
    <div className="contact-form">
      <div className="form-title">{t.formTitle}</div>
      <div className="form-group">
        <label className="form-label">{t.formName}</label>
        <input className="form-input" value={form.name} onChange={handle("name")} placeholder={t.formName} dir={isRtl ? "rtl" : "ltr"} />
      </div>
      <div className="form-group">
        <label className="form-label">{t.formEmail}</label>
        <input className="form-input" type="email" value={form.email} onChange={handle("email")} placeholder={t.formEmail} dir="ltr" />
      </div>
      <div className="form-group">
        <label className="form-label">{t.formMsg}</label>
        <textarea className="form-textarea" value={form.message} onChange={handle("message")} placeholder={t.formMsg} dir={isRtl ? "rtl" : "ltr"} />
      </div>
      {status && (
        <div className={`form-feedback ${status === "success" ? "success" : status === "error" ? "error" : ""}`}>
          {status === "sending" ? "⏳ " + t.formSending : status === "success" ? t.formSuccess : t.formError}
        </div>
      )}
      <button className="form-btn" onClick={submit} disabled={!canSend}>
        {status === "sending" ? t.formSending : t.formSend}
      </button>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [mouse, setMouse] = useState({ x: 30, y: 30 });
  const [previewProject, setPreviewProject] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState("fr");

  const t = T[lang];
  const NAV_IDS = ["home", "about", "skills", "projects", "contact"];

  useEffect(() => {
    document.body.classList.toggle("light-mode", !darkMode);
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    const h = (e) => setMouse({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.4 });
    document.querySelectorAll("section[id]").forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    document.querySelectorAll(".fade-in").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const openUrl = (url) => window.open(url, "_blank");

  return (
    <>
      <style>{STYLE}</style>
      <div className="bg-grid" />
      <div className="glow-orb" style={{ width: 500, height: 500, background: "rgba(79,142,247,0.07)", left: `${mouse.x - 15}%`, top: `${mouse.y - 15}%` }} />
      <div className="glow-orb" style={{ width: 350, height: 350, background: "rgba(247,101,79,0.05)", right: "5%", bottom: "15%" }} />
      <div className="glow-orb" style={{ width: 280, height: 280, background: "rgba(79,247,168,0.04)", left: "5%", bottom: "30%" }} />

      {/* NAV */}
      <nav>
        <div className="logo" onClick={() => scrollTo("home")}>
          <div className="logo-icon">YB</div>
          <span>Yassine.dev</span>
        </div>
        <ul className="nav-links">
          {NAV_IDS.map((id, i) => (
            <li key={id}>
              <a href={`#${id}`} className={activeSection === id ? "active" : ""}>{t.nav[i]}</a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <div className="lang-toggle">
            <button className={`lang-btn${lang === "fr" ? " active" : ""}`} onClick={() => setLang("fr")}>FR</button>
            <button className={`lang-btn${lang === "ar" ? " active" : ""}`} onClick={() => setLang("ar")}>ع</button>
          </div>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(p => !p)}
            title={darkMode ? t.light : t.dark}
          />
          <button className="nav-cta" onClick={() => scrollTo("contact")}>{t.navCta}</button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home">
        <div className="hero-left">
          <div className="hero-chip"><span className="status-dot" />{t.chip}</div>
          <p className="hero-greeting">{t.greeting}</p>
          <h1 className="hero-name">
            <span>Yassine </span><span className="last">Bourachedi</span>
          </h1>
          <p className="hero-role"><strong>{t.role}</strong></p>
          <p className="hero-desc">{t.desc}</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo("projects")}>{t.btnProjects}</button>
            <button className="btn-secondary" onClick={() => openUrl("https://github.com/bourachediyassine-blip")}>{t.btnGithub}</button>
          </div>
          <div className="hero-stats">
            <div><div className="stat-num">3+</div><div className="stat-label">{t.stat1}</div></div>
            <div><div className="stat-num">3+</div><div className="stat-label">{t.stat2}</div></div>
            <div><div className="stat-num">10+</div><div className="stat-label">{t.stat3}</div></div>
          </div>
        </div>
        <div className="hero-right">
          <div className="profile-card">
            <div className="profile-avatar">👨‍💻</div>
            <div className="profile-name">Yassine Bourachedi</div>
            <div className="profile-title">Full-Stack Dev · Khemis Miliana 🇩🇿</div>
            <div className="profile-badges">
              <span className="badge green">✓ {lang === "fr" ? "Disponible" : "متاح"}</span>
              <span className="badge">React</span>
              <span className="badge">Laravel</span>
              <span className="badge red">Flutter</span>
            </div>
            <div className="profile-links">
              <div className="profile-link" onClick={() => openUrl("https://www.linkedin.com/in/yassine-bourachedi-421ab7397/")}>💼 <span>LinkedIn</span></div>
              <div className="profile-link" onClick={() => openUrl("https://github.com/bourachediyassine-blip")}>🐙 <span>GitHub</span></div>
              <div className="profile-link" onClick={() => openUrl("https://wa.me/213794324821")}>📱 <span>+213 794 324 821</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="about-grid">
          <div className="about-text fade-in">
            <div className="section-header">
              <div className="section-eyebrow">{t.eyebrowAbout}</div>
              <h2 className="section-title">{t.titleAbout}<span className="hl">{t.titleAboutHl}</span></h2>
            </div>
            <p>{t.aboutP1}</p>
            <p>{t.aboutP2}</p>
            <p>{t.aboutP3}</p>
            <div className="about-highlights">
              {[0,1,2,3].map(i => (
                <div className="highlight" key={i}>
                  <div className="highlight-icon">{["⚡","🎨","📱","🔒"][i]}</div>
                  <div className="highlight-title">{t.h1[i]}</div>
                  <div className="highlight-desc">{t.h2[i]}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-visual fade-in">
            <div className="info-card">
              <h4>{t.infoTitle}</h4>
              <div className="info-rows">
                {t.infoLabels.map((lbl, i) => (
                  <div className="info-row" key={i}>
                    <span className="info-row-label">{lbl}</span>
                    <span className={`info-row-val${i === 4 ? " green" : ""}`}>{t.infoVals[i]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="info-card">
              <h4>{t.stackTitle}</h4>
              <div className="info-rows">
                {t.stackLabels.map((lbl, i) => (
                  <div className="info-row" key={i}>
                    <span className="info-row-label">{lbl}</span>
                    <span className="info-row-val">{t.stackVals[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-header fade-in">
          <div className="section-eyebrow">{t.eyebrowSkills}</div>
          <h2 className="section-title">{t.titleSkills}<span className="hl">{t.titleSkillsHl}</span></h2>
        </div>
        <div className="skills-grid">
          {SKILLS.map((s, i) => <SkillCard key={s.name} skill={s} delay={i * 50} />)}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-header fade-in">
          <div className="section-eyebrow">{t.eyebrowProjects}</div>
          <h2 className="section-title">{t.titleProjects}<span className="hl">{t.titleProjectsHl}</span></h2>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className="project-card fade-in"
              style={{ transitionDelay: `${i * 100}ms` }}
              onClick={() => p.preview ? setPreviewProject(p) : openUrl(p.link)}
            >
              <div className="project-top">
                <div className="project-blob" style={{ background: p.color }} />
                <div className="project-num">0{i + 1} — {p.year}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginBottom: "0.75rem" }}>
                  {p.live && <div className="project-live"><span className="project-live-dot" />LIVE</div>}
                  {p.wip && <div className="project-wip">{t.wip}</div>}
                </div>
                <div className="project-icon-wrap">{p.icon}</div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.desc[lang]}</div>
              </div>
              <div className="project-bottom">
                <div className="project-tags">{p.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
                <div className="project-arrow">{p.preview ? "▶" : "↗"}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL PREVIEW */}
      {previewProject && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(6,8,15,0.92)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", animation: "fadeUp 0.3s ease" }}
          onClick={(e) => { if (e.target === e.currentTarget) setPreviewProject(null); }}
        >
          <div style={{ width: "100%", maxWidth: "900px", height: "85vh", background: "var(--card)", border: "1px solid var(--border2)", borderRadius: "20px", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 32px 80px rgba(0,0,0,0.6)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid var(--border)", background: "var(--card2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "1.2rem" }}>{previewProject.icon}</span>
                <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{previewProject.title}</span>
                <div className="project-live"><span className="project-live-dot" />LIVE</div>
                <div className="project-wip">{t.wip}</div>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <a href={previewProject.link} target="_blank" rel="noreferrer" style={{ background: "var(--accent)", color: "#fff", padding: "6px 14px", borderRadius: "8px", fontSize: "0.78rem", fontWeight: 600, textDecoration: "none" }}>{t.openBtn}</a>
                <button onClick={() => setPreviewProject(null)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid var(--border)", color: "var(--muted2)", width: "32px", height: "32px", borderRadius: "8px", cursor: "pointer", fontSize: "1rem" }}>✕</button>
              </div>
            </div>
            <iframe src={previewProject.link} style={{ flex: 1, border: "none", width: "100%" }} title={previewProject.title} />
          </div>
        </div>
      )}

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-wrapper fade-in">
          <div className="section-eyebrow">{t.eyebrowContact}</div>
          <h2 className="contact-big">
            {t.contactTitle}
            <span style={{ background: "linear-gradient(135deg,var(--accent),var(--accent2))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{t.contactTitleHl}</span>
          </h2>
          <p className="contact-sub">{t.contactSub}</p>
          <div className="contact-layout">
            <div className="contact-cards">
              <div className="contact-card" onClick={() => openUrl("https://www.linkedin.com/in/yassine-bourachedi-421ab7397/")}>
                <div className="contact-card-icon" style={{ background: "rgba(10,102,194,0.15)" }}>💼</div>
                <div><div className="contact-card-label">LinkedIn</div><div className="contact-card-val">Yassine Bourachedi</div></div>
              </div>
              <div className="contact-card" onClick={() => openUrl("https://github.com/bourachediyassine-blip")}>
                <div className="contact-card-icon" style={{ background: "rgba(255,255,255,0.06)" }}>🐙</div>
                <div><div className="contact-card-label">GitHub</div><div className="contact-card-val">bourachediyassine-blip</div></div>
              </div>
              <div className="contact-card" onClick={() => openUrl("https://wa.me/213794324821")}>
                <div className="contact-card-icon" style={{ background: "rgba(37,211,102,0.12)" }}>📱</div>
                <div><div className="contact-card-label">WhatsApp</div><div className="contact-card-val">+213 794 324 821</div></div>
              </div>
              <div className="contact-card">
                <div className="contact-card-icon" style={{ background: "rgba(79,142,247,0.12)" }}>📍</div>
                <div><div className="contact-card-label">{t.locLabel}</div><div className="contact-card-val">{t.locVal}</div></div>
              </div>
            </div>
            <ContactForm t={t} lang={lang} />
          </div>
        </div>
      </section>

      <footer>
        <span>© 2025 Yassine Bourachedi · {t.footer}</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent)" }}>Yassine.dev</span>
        <span>{t.footerMade}</span>
      </footer>
    </>
  );
}
