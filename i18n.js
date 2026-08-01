/**
 * Internationalization (i18n) Module
 * Supported languages: German (de), English (en), Russian (ru)
 */

const translations = {
    de: {
        // Meta & SEO
        pageTitle: "{{NAME}} – Software Engineering & KI",
        metaDescription: "{{NAME}} – Senior Software Engineer für Embedded, Testautomation & KI. 15+ Jahre Erfahrung in Automotive, Maritime & Industrial Systems.",

        // Navigation
        skipLink: "Zum Inhalt springen",
        navStart: "Start",
        navAbout: "Über mich",
        navSkills: "Kompetenzen",
        navProjects: "Projekte",
        navContact: "Kontakt",
        menuOpen: "Menü öffnen",
        menuClose: "Menü schließen",
        backToTop: "Nach oben",

        // Hero
        heroTitle: "Software-Engineering trifft KI – für Automotive, Maritime & Industrial",
        heroSubtitle: "AI Engineer • DevOps Consultant • Testautomatisierungs-Experte",
        heroSupporting: "Ich stabilisiere komplexe Systeme und mache Qualität messbar.",
        ctaPrimary: "Kontakt aufnehmen",
        ctaSecondary: "Projekte ansehen",
        chipSenior: "Senior Experience",
        chipAutomotive: "Tier-1 Automotive",
        chipMaritime: "Maritime Systeme",

        // About
        aboutTitle: "Über mich",
        aboutP1: "Ich bin {{NAME}} – Ingenieur für Technische Informatik mit über 15 Jahren Erfahrung in der Software- und Systementwicklung. Mein Schwerpunkt liegt auf der Verbindung von klassischer Embedded-Entwicklung mit modernen KI-Methoden wie RAG, MCP und BMAD.",
        aboutP2: "Als SW-Koordinator und Testmanager bei einem Tier-1-Automotive-Zulieferer habe ich Software-Freigaben für Premium-OEMs verantwortet. Seit 2017 entwickle ich zusätzlich Steuerungs- und Antriebssysteme für moderne Schiffe und Yachten.",

        // Skills
        skillsTitle: "Kompetenzen",
        skillAI: "KI & Automatisierung",
        skillTest: "Testautomatisierung",
        skillEmbedded: "Embedded Systems",
        skillProgramming: "Programmierung",
        skillMaritime: "Maritime Systeme",
        skillMaritimeDesc: "Steuerungs- & Antriebssysteme",
        skillDevOps: "DevOps & CI/CD",

        // Projects
        projectsTitle: "Projekte",
        projectProblem: "Problem:",
        projectSolution: "Lösung:",
        projectImpact: "Impact:",

        project1Title: "Batterieproduktion für Elektromobilität",
        project1Problem: "Benötigt wurden zuverlässige Inline- und EOL-Testsysteme für die Hochvoltspeicher-Produktion.",
        project1Solution: "Entwicklung von Hightech-Testanlagen mit PXI-Systemen, CAN-Simulation und Fahrzeugdiagnose.",
        project1Impact: "Erfolgreiche Inbetriebnahme – serienreife Qualitätssicherung.",

        project2Title: "Motorsport DTM-Integration",
        project2Problem: "Spezielle Software-Anforderungen für Rennwagen-Steuergeräte außerhalb der Serienentwicklung.",
        project2Solution: "Maßgeschneiderte SW-Integration mit angepassten Testprozeduren.",
        project2Impact: "Erfolgreiche DTM-Teilnahme mit zuverlässiger Fahrzeugsoftware.",

        project3Title: "Maritime Steuerungs- & Antriebssysteme",
        project3Problem: "Komplexe Anforderungen an Steuerungs- und Antriebssoftware für moderne Schiffe und Yachten.",
        project3Solution: "Entwicklung robuster SW-Architekturen mit Fokus auf Zuverlässigkeit und Wartbarkeit.",
        project3Impact: "Mehrjährige erfolgreiche Systementwicklung für den maritimen Sektor.",

        // Contact
        contactTitle: "Kontakt",
        contactText: "Lassen Sie uns gemeinsam Ihre nächste Herausforderung meistern!",
        contactCTA: "Jetzt Kontakt aufnehmen",
        emailLabel: "E-Mail",

        // Footer
        footerCopyright: "© {{YEAR}} {{NAME}}. Alle Rechte vorbehalten.",

        // Language Selector
        langLabel: "Sprache"
    },

    en: {
        // Meta & SEO
        pageTitle: "{{NAME}} – Software Engineering & AI",
        metaDescription: "{{NAME}} – Senior Software Engineer for Embedded, Test Automation & AI. 15+ years experience in Automotive, Maritime & Industrial Systems.",

        // Navigation
        skipLink: "Skip to content",
        navStart: "Home",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navContact: "Contact",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        backToTop: "Back to top",

        // Hero
        heroTitle: "Software Engineering Meets AI – for Automotive, Maritime & Industrial",
        heroSubtitle: "AI Engineer • DevOps Consultant • Test Automation Expert",
        heroSupporting: "I stabilize complex systems and make quality measurable.",
        ctaPrimary: "Get in Touch",
        ctaSecondary: "View Projects",
        chipSenior: "Senior Experience",
        chipAutomotive: "Tier-1 Automotive",
        chipMaritime: "Maritime Systems",

        // About
        aboutTitle: "About Me",
        aboutP1: "I'm {{NAME}} – a Computer Engineering professional with over 15 years of experience in software and systems development. My focus is on combining traditional embedded development with modern AI methods like RAG, MCP, and BMAD.",
        aboutP2: "As a Software Coordinator and Test Manager at a Tier-1 automotive supplier, I've been responsible for software releases for premium OEMs. Since 2017, I've also been developing control and propulsion systems for modern ships and yachts.",

        // Skills
        skillsTitle: "Skills",
        skillAI: "AI & Automation",
        skillTest: "Test Automation",
        skillEmbedded: "Embedded Systems",
        skillProgramming: "Programming",
        skillMaritime: "Maritime Systems",
        skillMaritimeDesc: "Control & Propulsion Systems",
        skillDevOps: "DevOps & CI/CD",

        // Projects
        projectsTitle: "Projects",
        projectProblem: "Problem:",
        projectSolution: "Solution:",
        projectImpact: "Impact:",

        project1Title: "Battery Production for E-Mobility",
        project1Problem: "Reliable inline and end-of-line test systems were needed for high-voltage battery production.",
        project1Solution: "Development of high-tech test systems with PXI systems, CAN simulation, and vehicle diagnostics.",
        project1Impact: "Successful commissioning – production-ready quality assurance.",

        project2Title: "Motorsport DTM Integration",
        project2Problem: "Special software requirements for racing car ECUs outside of series development.",
        project2Solution: "Customized software integration with adapted test procedures.",
        project2Impact: "Successful DTM participation with reliable vehicle software.",

        project3Title: "Maritime Control & Propulsion Systems",
        project3Problem: "Complex requirements for control and propulsion software for modern ships and yachts.",
        project3Solution: "Development of robust software architectures focusing on reliability and maintainability.",
        project3Impact: "Multi-year successful system development for the maritime sector.",

        // Contact
        contactTitle: "Contact",
        contactText: "Let's tackle your next challenge together!",
        contactCTA: "Get in Touch",
        emailLabel: "Email",

        // Footer
        footerCopyright: "© {{YEAR}} {{NAME}}. All rights reserved.",

        // Language Selector
        langLabel: "Language"
    },

    ru: {
        // Meta & SEO
        pageTitle: "{{NAME}} – Разработка ПО и ИИ",
        metaDescription: "{{NAME}} – Ведущий инженер-программист в области Embedded, тестовой автоматизации и ИИ. 15+ лет опыта в автомобильной, морской и промышленной отраслях.",

        // Navigation
        skipLink: "Перейти к содержимому",
        navStart: "Главная",
        navAbout: "Обо мне",
        navSkills: "Навыки",
        navProjects: "Проекты",
        navContact: "Контакты",
        menuOpen: "Открыть меню",
        menuClose: "Закрыть меню",
        backToTop: "Наверх",

        // Hero
        heroTitle: "Программная инженерия встречает ИИ – для автомобильной, морской и промышленной отраслей",
        heroSubtitle: "Инженер ИИ • Консультант DevOps • Эксперт по автоматизации тестирования",
        heroSupporting: "Я стабилизирую сложные системы и делаю качество измеримым.",
        ctaPrimary: "Связаться",
        ctaSecondary: "Смотреть проекты",
        chipSenior: "Senior Experience",
        chipAutomotive: "Tier-1 Automotive",
        chipMaritime: "Морские системы",

        // About
        aboutTitle: "Обо мне",
        aboutP1: "Я {{NAME}} – инженер в области компьютерных технологий с более чем 15-летним опытом в разработке программного обеспечения и систем. Мой фокус – объединение классической embedded-разработки с современными методами ИИ, такими как RAG, MCP и BMAD.",
        aboutP2: "Как координатор ПО и менеджер по тестированию у поставщика Tier-1 в автомобильной отрасли, я отвечал за релизы программного обеспечения для премиальных OEM. С 2017 года я также разрабатываю системы управления и движения для современных судов и яхт.",

        // Skills
        skillsTitle: "Навыки",
        skillAI: "ИИ и автоматизация",
        skillTest: "Автоматизация тестирования",
        skillEmbedded: "Embedded-системы",
        skillProgramming: "Программирование",
        skillMaritime: "Морские системы",
        skillMaritimeDesc: "Системы управления и движения",
        skillDevOps: "DevOps и CI/CD",

        // Projects
        projectsTitle: "Проекты",
        projectProblem: "Проблема:",
        projectSolution: "Решение:",
        projectImpact: "Результат:",

        project1Title: "Производство аккумуляторов для электромобильности",
        project1Problem: "Требовались надёжные inline и EOL тестовые системы для производства высоковольтных накопителей.",
        project1Solution: "Разработка высокотехнологичных тестовых установок с PXI-системами, CAN-симуляцией и диагностикой автомобилей.",
        project1Impact: "Успешный запуск – готовое к серийному производству обеспечение качества.",

        project2Title: "Интеграция для DTM Motorsport",
        project2Problem: "Специальные требования к ПО для ECU гоночных автомобилей вне серийной разработки.",
        project2Solution: "Индивидуальная интеграция ПО с адаптированными тестовыми процедурами.",
        project2Impact: "Успешное участие в DTM с надёжным программным обеспечением автомобиля.",

        project3Title: "Морские системы управления и движения",
        project3Problem: "Сложные требования к ПО управления и движения для современных судов и яхт.",
        project3Solution: "Разработка надёжных архитектур ПО с фокусом на надёжность и обслуживаемость.",
        project3Impact: "Многолетняя успешная разработка систем для морского сектора.",

        // Contact
        contactTitle: "Контакты",
        contactText: "Давайте вместе решим вашу следующую задачу!",
        contactCTA: "Связаться сейчас",
        emailLabel: "Эл. почта",

        // Footer
        footerCopyright: "© {{YEAR}} {{NAME}}. Все права защищены.",

        // Language Selector
        langLabel: "Язык"
    }
};

// Language configuration
const SUPPORTED_LANGUAGES = ['de', 'en', 'ru'];
const DEFAULT_LANGUAGE = 'de';
const STORAGE_KEY = 'preferred-language';

/**
 * Get user's preferred language
 */
function getPreferredLanguage() {
    // Check localStorage first
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LANGUAGES.includes(stored)) {
        return stored;
    }

    // Check browser language
    const browserLang = navigator.language?.slice(0, 2);
    if (browserLang && SUPPORTED_LANGUAGES.includes(browserLang)) {
        return browserLang;
    }

    return DEFAULT_LANGUAGE;
}

/**
 * Save language preference
 */
function saveLanguagePreference(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
}

/**
 * Resolve {{NAME}} / {{YEAR}} placeholders using SITE_CONFIG (config.js).
 * Falls back to neutral, anonymous defaults if SITE_CONFIG is not set up.
 */
function resolvePlaceholders(text) {
    const config = (typeof SITE_CONFIG !== 'undefined') ? SITE_CONFIG : {};
    const name = config.displayName || 'Anonym';
    const year = config.copyrightYear || new Date().getFullYear();
    return text
        .replace(/\{\{NAME\}\}/g, name)
        .replace(/\{\{YEAR\}\}/g, year);
}

/**
 * Apply translations to the page
 */
function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update page title and meta
    document.title = resolvePlaceholders(t.pageTitle);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = resolvePlaceholders(t.metaDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = resolvePlaceholders(t.pageTitle);

    // Helper function to update text content (resolves {{NAME}}/{{YEAR}} placeholders)
    const setText = (selector, text) => {
        const el = document.querySelector(selector);
        if (el) el.textContent = resolvePlaceholders(text);
    };

    // Helper function to update attribute
    const setAttr = (selector, attr, value) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute(attr, value);
    };

    // Nav logo initials (from config)
    const navLogo = document.querySelector('.nav-logo');
    if (navLogo) {
        const config = (typeof SITE_CONFIG !== 'undefined') ? SITE_CONFIG : {};
        navLogo.textContent = config.initials || '••';
    }

    // Skip link
    setText('.skip-link', t.skipLink);

    // Navigation
    setText('[data-i18n="navStart"]', t.navStart);
    setText('[data-i18n="navAbout"]', t.navAbout);
    setText('[data-i18n="navSkills"]', t.navSkills);
    setText('[data-i18n="navProjects"]', t.navProjects);
    setText('[data-i18n="navContact"]', t.navContact);

    // Update nav toggle aria-label based on state
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        const isOpen = navMenu.classList.contains('active');
        navToggle.setAttribute('aria-label', isOpen ? t.menuClose : t.menuOpen);
    }

    // Hero
    setText('.hero-title', t.heroTitle);
    setText('.hero-subtitle', t.heroSubtitle);
    setText('.hero-supporting', t.heroSupporting);
    setText('[data-i18n="ctaPrimary"]', t.ctaPrimary);
    setText('[data-i18n="ctaSecondary"]', t.ctaSecondary);

    const chips = document.querySelectorAll('.hero-chips .chip');
    if (chips[0]) chips[0].textContent = t.chipSenior;
    if (chips[1]) chips[1].textContent = t.chipAutomotive;
    if (chips[2]) chips[2].textContent = t.chipMaritime;

    // About
    setText('[data-i18n="aboutTitle"]', t.aboutTitle);
    const aboutPs = document.querySelectorAll('.about-text p');
    if (aboutPs[0]) aboutPs[0].textContent = t.aboutP1;
    if (aboutPs[1]) aboutPs[1].textContent = t.aboutP2;

    const highlightSpans = document.querySelectorAll('.highlight-box span');
    if (highlightSpans[0]) highlightSpans[0].textContent = t.chipSenior;
    if (highlightSpans[1]) highlightSpans[1].textContent = t.chipAutomotive;
    if (highlightSpans[2]) highlightSpans[2].textContent = t.chipMaritime;

    // Skills
    setText('[data-i18n="skillsTitle"]', t.skillsTitle);
    setText('[data-i18n="skillAI"]', t.skillAI);
    setText('[data-i18n="skillTest"]', t.skillTest);
    setText('[data-i18n="skillEmbedded"]', t.skillEmbedded);
    setText('[data-i18n="skillProgramming"]', t.skillProgramming);
    setText('[data-i18n="skillMaritime"]', t.skillMaritime);
    setText('[data-i18n="skillMaritimeDesc"]', t.skillMaritimeDesc);
    setText('[data-i18n="skillDevOps"]', t.skillDevOps);

    // Projects
    setText('[data-i18n="projectsTitle"]', t.projectsTitle);

    // Project labels
    document.querySelectorAll('[data-i18n="projectProblem"]').forEach(el => el.textContent = t.projectProblem);
    document.querySelectorAll('[data-i18n="projectSolution"]').forEach(el => el.textContent = t.projectSolution);
    document.querySelectorAll('[data-i18n="projectImpact"]').forEach(el => el.textContent = t.projectImpact);

    // Project 1
    setText('[data-i18n="project1Title"]', t.project1Title);
    setText('[data-i18n="project1Problem"]', t.project1Problem);
    setText('[data-i18n="project1Solution"]', t.project1Solution);
    setText('[data-i18n="project1Impact"]', t.project1Impact);

    // Project 2
    setText('[data-i18n="project2Title"]', t.project2Title);
    setText('[data-i18n="project2Problem"]', t.project2Problem);
    setText('[data-i18n="project2Solution"]', t.project2Solution);
    setText('[data-i18n="project2Impact"]', t.project2Impact);

    // Project 3
    setText('[data-i18n="project3Title"]', t.project3Title);
    setText('[data-i18n="project3Problem"]', t.project3Problem);
    setText('[data-i18n="project3Solution"]', t.project3Solution);
    setText('[data-i18n="project3Impact"]', t.project3Impact);

    // Contact
    setText('[data-i18n="contactTitle"]', t.contactTitle);
    setText('.contact-text', t.contactText);
    setText('[data-i18n="contactCTA"]', t.contactCTA);
    setAttr('.contact-link', 'aria-label', t.emailLabel);

    // Footer
    setText('.footer p', t.footerCopyright);

    // Back to top
    setAttr('.back-to-top', 'aria-label', t.backToTop);

    // Update mailto links (address + subject) based on config and language
    const config = (typeof SITE_CONFIG !== 'undefined') ? SITE_CONFIG : {};
    const email = config.email || 'kontakt@example.com';
    const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');
    const subjects = {
        de: 'Anfrage: Software Engineering / Consulting',
        en: 'Inquiry: Software Engineering / Consulting',
        ru: 'Запрос: Разработка ПО / Консалтинг'
    };
    mailtoLinks.forEach(link => {
        const subject = encodeURIComponent(subjects[lang]);
        link.href = `mailto:${email}?subject=${subject}`;
    });
    const emailText = document.querySelector('.contact-link span:not(.contact-icon)');
    if (emailText) emailText.textContent = email;

    // Update language selector
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = lang;
    }

    setAttr('#lang-select', 'aria-label', t.langLabel);

    // Save preference
    saveLanguagePreference(lang);
}

/**
 * Initialize language switcher
 */
function initLanguageSwitcher() {
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            applyTranslations(e.target.value);
        });
    }
}

/**
 * Initialize i18n
 */
function initI18n() {
    const preferredLang = getPreferredLanguage();
    applyTranslations(preferredLang);
    initLanguageSwitcher();
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
} else {
    initI18n();
}
