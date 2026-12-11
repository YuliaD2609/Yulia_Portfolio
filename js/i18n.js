/* =========================================
   INTERNATIONALIZATION (IT / EN)
   Automatically defaults to English if the
   browser's preferred language is not Italian.
   ========================================= */
(function () {
    const STORAGE_KEY = 'yulia_site_lang';

    const TRANSLATIONS = {
        it: {
            // Navigation
            'nav.about': 'About',
            'nav.photography': 'Fotografia',
            'nav.events': 'Eventi',
            'nav.art': 'Arte',
            'nav.writing': 'Scrittura',
            'nav.projects': 'Progetti',

            // Page Titles
            'title.home': 'Yulia | Portfolio',
            'title.about': 'About Me | Yulia',
            'title.photography': 'Fotografia | Yulia',
            'title.events': 'Eventi | Yulia',
            'title.art': 'Arte | Yulia',
            'title.writing': 'Scrittura | Yulia',
            'title.projects': 'Progetti | Yulia',

            // Home (index.html)
            'home.hero.title': 'Chi Sono',
            'home.hero.bio': 'Ciao! Sono Yulia, ho <span id="age">--</span> anni e sono una studentessa di informatica appassionata di arte. Fra una vasta cultura letteraria e una forte passione per qualsiasi espressione artistica mi diletto a scrivere righe di codice.',
            'home.hero.cta': 'Leggi la mia storia &rarr;',
            'home.projects.title': 'Progetti Recenti',
            'home.projects.subtitle': 'Alcuni dei miei progetti di codice: le app di cui non sapevi di avere bisogno.',
            'home.projects.loading': 'Caricamento progetti...',
            'home.projects.cta': 'Vedi tutti i progetti &rarr;',
            'home.explore.title': 'Esplora il mio Mondo',
            'home.explore.photoCta': 'Guarda la galleria &rarr;',
            'home.explore.artCta': 'Scopri le opere &rarr;',
            'home.explore.writingCta': 'Leggi i testi &rarr;',
            'home.birthday.banner': 'È il mio compleanno! <span id="open-wish-modal" class="clickable-link">Clicca qui</span> per farmi gli auguri!',
            'home.birthday.modalTitle': 'Esprimi un desiderio! 🎂',
            'home.birthday.modalSubtitle': 'Grazie per il pensiero! Scrivimi un messaggio.',
            'home.birthday.emailLabel': 'La tua Email',
            'home.birthday.emailPlaceholder': 'esempio@email.com',
            'home.birthday.msgLabel': 'Il tuo augurio',
            'home.birthday.msgPlaceholder': 'Tanti auguri Yulia!...',
            'home.birthday.submit': 'Invia Auguri 🎉',

            // About (about.html)
            'about.title': 'About Me',
            'about.skills.title': 'Competenze',
            'about.skills.teamwork': 'Lavoro di gruppo',
            'about.skills.problemSolving': 'Problem Solving',
            'about.skills.timeManagement': 'Gestione del tempo',
            'about.skills.communication': 'Comunicazione',
            'about.skills.creativity': 'Creatività',
            'about.skills.leadership': 'Leadership',
            'about.languages.title': 'Lingue',
            'about.languages.it': 'Italiano',
            'about.languages.ru': 'Russo',
            'about.languages.en': 'Inglese',
            'about.languages.es': 'Spagnolo',
            'about.languages.native': 'Madrelingua',
            'about.languages.fluent': 'Fluente',
            'about.languages.intermediate': 'Intermedio',
            'about.bio.title': 'Chi Sono',
            'about.bio.p1': 'Sono Yulia, ho <span id="age">--</span> anni e sono appassionata di informatica e di arte, nonostante questi mondi sembrino completamente opposti.',
            'about.bio.p2': "Mi piace prendere l'iniziativa e vivere nuove esperienze impegnandomi per raggiungere i miei obiettivi. Tendo a non fermarmi fino a che non ottengo i risultati che desidero, e combatto per ciò in cui credo.",
            'about.bio.p3': "Oltre alla passione per la conoscenza, amo viaggiare, provare nuove cose e praticare sport. Mi piace immergermi nell'arte in tutte le sue forme e mi dedico alla produzione artistica con vari mezzi. Sono un'appassionata di lettura e scrittura, partecipando a vari concorsi e vantando un'ampia biblioteca personale.",
            'about.edu.title': 'Istruzione e Formazione',
            'about.edu.codingGirlsTitle': 'Coding Girls',
            'about.edu.codingGirlsDate': '2026 | Università degli Studi di Salerno',
            'about.edu.codingGirlsDesc': "Ho tenuto workshop pratici sui fondamenti dell'informatica e sull'Intelligenza Artificiale per classi delle scuole superiori, traducendo concetti tecnici complessi in moduli accessibili e rafforzando le capacità di mentorship e comunicazione.",
            'about.edu.mscTitle': 'Laurea Magistrale in Data Science e Machine Learning',
            'about.edu.mscDate': '23/10/2025 – Attuale | Università degli Studi di Salerno',
            'about.edu.mscDesc': 'Corso di Laurea Magistrale in Informatica.',
            'about.edu.bscTitle': 'Laurea Triennale in Informatica',
            'about.edu.bscDate': '2022 – 2025 | Università degli Studi di Salerno',
            'about.edu.bscDesc': 'Voto finale: 110L. <br>Tesi: Analisi dell’influenza della lingua nel riconoscimento dinamico delle emozioni facciali mediante modello bidirezionale CNN-LSTM.',
            'about.edu.hsTitle': 'Diploma di Scuola Superiore',
            'about.edu.hsDate': '2017 – 2022 | Liceo Statale "Paolo Emilio Imbriani" (Avellino)',
            'about.edu.hsDesc': 'Liceo Scientifico opzione Scienze Applicate. <br>Voto finale: 100/100.',
            'about.projects.title': 'Visualizza i miei progetti',
            'about.projects.github': '<i class="fab fa-github"></i> Il mio GitHub',
            'about.projects.cta': 'Vai ai Progetti &rarr;',
            'about.erasmus.title': 'Il mio Erasmus',
            'about.erasmus.uni': 'Universitat de Girona - Spagna',

            // Fotografia (fotografia.html)
            'photo.title': 'Fotografia',
            'photo.subtitle': 'Scatti rubati, momenti eterni e prospettive uniche.',
            'photo.proCta': 'Area professionale',
            'photo.moreCta': 'Scopri di più &rarr;',
            'photo.travels.title': 'Viaggi',
            'photo.country.croatia': 'Croazia',
            'photo.country.russia': 'Russia',
            'photo.country.spain': 'Spagna',
            'photo.country.hungary': 'Ungheria',
            'photo.country.italy': 'Italia',

            // Eventi (eventi.html)
            'events.title': 'Eventi a cui ho lavorato',
            'events.subtitle': 'Catturo i momenti più importanti per renderli eterni.',
            'events.grad.title': 'Lauree',
            'events.grad.desc': 'Il coronamento di un percorso, la gioia di un traguardo raggiunto. Racconto la tua laurea con scatti spontanei ed eleganti.',
            'events.special.title': 'Eventi Speciali',
            'events.special.desc': 'Dalle cerimonie alle ricorrenze uniche. Ogni dettaglio conta e merita di essere ricordato.',
            'events.party.title': 'Feste e serate',
            'events.party.desc': "Il divertimento, la musica, gli amici. L'atmosfera della festa catturata in ogni sfumatura.",
            'events.contact.title': 'Vuoi immortalare i tuoi ricordi? <span class="floating-icon">📸</span>',
            'events.contact.desc': 'Se sei interessato a uno shooting fotografico, a una collaborazione o vuoi chiedermi informazioni, scrivimi.<br><br>Compila il modulo e sarò felice di catturare la tua storia!',
            'events.contact.emailLabel': 'La tua Email',
            'events.contact.emailPlaceholder': 'esempio@email.com',
            'events.contact.msgLabel': 'Messaggio',
            'events.contact.msgPlaceholder': 'Raccontami la tua idea...',
            'events.contact.submit': 'Invia Messaggio',

            // Arte (arte.html)
            'art.title': 'Arte',
            'art.subtitle': 'Esplorazioni visive, ritratti, la realtà interpretata a modo mio.',
            'art.filter.drawing': 'Disegno',
            'art.filter.painting': 'Pittura',
            'art.filter.bnw': 'Bianco e Nero',
            'art.filter.mixed': 'Mixed media',
            'art.badge.collab': 'Collaborazione',

            // Scrittura (scrittura.html & story pages)
            'writing.title': 'Scrittura',
            'writing.subtitle': 'Immagini descritte a parole.<br>I miei testi e le mie partecipazioni ai concorsi letterari.',
            'writing.textsTitle': 'I Miei Testi',
            'writing.story1.desc': 'Testo sul tema del consumare dal punto di vista di una candela che vede una relazione spegnersi, man mano che la propria vita finisce. Scritto per il concorso Riaccendi Unisa 2024.',
            'writing.story2.desc': 'Testo sul tema della soglia, raccontato da un malato di Alzheimer che vede i propri ricordi scivolare via fra lucidità e oblio. Scritto per il concorso Riaccendi Unisa 2025.',
            'writing.readMore': 'Leggi tutto &rarr;',
            'writing.contestsTitle': 'Concorsi & Premi',
            'writing.secondPlace': 'Secondo posto',
            'writing.contest1.desc': "Concorso creato da associazioni studentesche con la collaborazione della casa editrice Il Papavero, sul tema della 'soglia'.",
            'writing.contest2.desc': "Concorso creato da associazioni studentesche con la collaborazione della casa editrice Il Papavero, sul tema del 'consumare'.",
            'writing.back': '&larr; Torna a Scrittura',

            // Progetti (progetti.html)
            'projects.title': 'I miei Progetti',
            'projects.subtitle': 'Una raccolta completa del mio codice, esperimenti e applicazioni.',
            'projects.uniTitle': 'Progetti universitari',
            'projects.personalTitle': 'Progetti personali',
            'projects.releasedTitle': 'App rilasciate',
            'projects.loading': 'Caricamento...',

            // Dynamic GitHub JS strings
            'github.none': 'Nessun progetto trovato.',
            'github.noDesc': 'Nessuna descrizione disponibile.',
            'github.view': 'Visualizza &rarr;',
            'github.error': 'Impossibile caricare i progetti in questo momento.',
            'github.course.moodle2.0': 'Tecnologie Software per il Web',
            'github.course.justintime': 'Ingegneria del Software',
            'github.course.securenotes': 'Sicurezza dei Dati',
            'github.course.world_happiness_report': 'Statistica e Analisi dei Dati',
            'github.course.citizenship_analysis': 'Machine Learning',
            'github.course.gamestatsdashboard': 'Basi di dati 2',
            'github.course.emotionanalysis': 'Advanced techniques of data science',

            // Visitor ignore alert
            'visitor.ignoreAlert': 'Perfetto! Le tue visite dal sito live su questo browser non verranno più contate.'
        },

        en: {
            // Navigation
            'nav.about': 'About',
            'nav.photography': 'Photography',
            'nav.events': 'Events',
            'nav.art': 'Art',
            'nav.writing': 'Writing',
            'nav.projects': 'Projects',

            // Page Titles
            'title.home': 'Yulia | Portfolio',
            'title.about': 'About Me | Yulia',
            'title.photography': 'Photography | Yulia',
            'title.events': 'Events | Yulia',
            'title.art': 'Art | Yulia',
            'title.writing': 'Writing | Yulia',
            'title.projects': 'Projects | Yulia',

            // Home (index.html)
            'home.hero.title': 'About Me',
            'home.hero.bio': "Hi! I'm Yulia, I'm <span id=\"age\">--</span> years old and I'm a computer science student with a passion for art. Between a broad literary background and a strong love for every form of artistic expression, I think coding is also a form of expression.",
            'home.hero.cta': 'Read my story &rarr;',
            'home.projects.title': 'Recent Projects',
            'home.projects.subtitle': "Some of my coding projects: the apps you didn't know you needed.",
            'home.projects.loading': 'Loading projects...',
            'home.projects.cta': 'See all projects &rarr;',
            'home.explore.title': 'Explore my World',
            'home.explore.photoCta': 'View gallery &rarr;',
            'home.explore.artCta': 'Discover artworks &rarr;',
            'home.explore.writingCta': 'Read writings &rarr;',
            'home.birthday.banner': 'It\'s my birthday! <span id="open-wish-modal" class="clickable-link">Click here</span> to wish me happy birthday!',
            'home.birthday.modalTitle': 'Make a Wish! 🎂',
            'home.birthday.modalSubtitle': 'Thank you for the thought! Write me a message.',
            'home.birthday.emailLabel': 'Your Email',
            'home.birthday.emailPlaceholder': 'example@email.com',
            'home.birthday.msgLabel': 'Your wish',
            'home.birthday.msgPlaceholder': 'Happy birthday Yulia!...',
            'home.birthday.submit': 'Send Wishes 🎉',

            // About (about.html)
            'about.title': 'About Me',
            'about.skills.title': 'Skills',
            'about.skills.teamwork': 'Teamwork',
            'about.skills.problemSolving': 'Problem Solving',
            'about.skills.timeManagement': 'Time Management',
            'about.skills.communication': 'Communication',
            'about.skills.creativity': 'Creativity',
            'about.skills.leadership': 'Leadership',
            'about.languages.title': 'Languages',
            'about.languages.it': 'Italian',
            'about.languages.ru': 'Russian',
            'about.languages.en': 'English',
            'about.languages.es': 'Spanish',
            'about.languages.native': 'Native',
            'about.languages.fluent': 'Fluent',
            'about.languages.intermediate': 'Intermediate',
            'about.bio.title': 'About Me',
            'about.bio.p1': "I'm Yulia, I'm <span id=\"age\">--</span> years old, and I'm passionate about computer science and art, even though these two worlds may seem completely opposite.",
            'about.bio.p2': 'I like taking initiative and living new experiences, committing myself to achieving my goals. I tend not to stop until I get the results I want, and I fight for what I believe in.',
            'about.bio.p3': 'Beyond my passion for knowledge, I love traveling, trying new things, and playing sports. I enjoy immersing myself in art in all its forms and creating artwork with various media. I am passionate about reading and writing, taking part in literary contests and boasting a large personal library.',
            'about.edu.title': 'Education and Training',
            'about.edu.codingGirlsTitle': 'Coding Girls',
            'about.edu.codingGirlsDate': '2026 | University of Salerno',
            'about.edu.codingGirlsDesc': 'Delivered hands-on workshops on computer science fundamentals and Artificial Intelligence to high school classes, translating complex technical concepts into accessible modules and strengthening mentorship and communication skills.',
            'about.edu.mscTitle': "Master's Degree in Data Science and Machine Learning",
            'about.edu.mscDate': '23/10/2025 – Present | University of Salerno',
            'about.edu.mscDesc': "Master's Degree Program in Computer Science.",
            'about.edu.bscTitle': "Bachelor's Degree in Computer Science",
            'about.edu.bscDate': '2022 – 2025 | University of Salerno',
            'about.edu.bscDesc': 'Final grade: 110/110 cum laude. <br>Thesis: Analysis of language influence in dynamic facial emotion recognition using a bidirectional CNN-LSTM model.',
            'about.edu.hsTitle': 'High School Diploma',
            'about.edu.hsDate': '2017 – 2022 | Liceo Statale "Paolo Emilio Imbriani" (Avellino)',
            'about.edu.hsDesc': 'Scientific High School, Applied Sciences track. <br>Final grade: 100/100.',
            'about.projects.title': 'View my projects',
            'about.projects.github': '<i class="fab fa-github"></i> My GitHub',
            'about.projects.cta': 'Go to Projects &rarr;',
            'about.erasmus.title': 'My Erasmus',
            'about.erasmus.uni': 'University of Girona - Spain',

            // Fotografia (fotografia.html)
            'photo.title': 'Photography',
            'photo.subtitle': 'Candid shots, timeless moments, and unique perspectives.',
            'photo.proCta': 'Professional area',
            'photo.moreCta': 'Discover more &rarr;',
            'photo.travels.title': 'Travels',
            'photo.country.croatia': 'Croatia',
            'photo.country.russia': 'Russia',
            'photo.country.spain': 'Spain',
            'photo.country.hungary': 'Hungary',
            'photo.country.italy': 'Italy',

            // Eventi (eventi.html)
            'events.title': "Events I've worked on",
            'events.subtitle': 'Capturing your most important moments to make them timeless.',
            'events.grad.title': 'Graduations',
            'events.grad.desc': 'The culmination of a journey, the joy of reaching a milestone. I capture your graduation with candid and elegant shots.',
            'events.special.title': 'Special Events',
            'events.special.desc': 'From ceremonies to one-of-a-kind occasions. Every detail matters and deserves to be remembered.',
            'events.party.title': 'Parties',
            'events.party.desc': 'The fun, the music, the friends. The party atmosphere captured in every nuance.',
            'events.contact.title': 'Want to capture your memories? <span class="floating-icon">📸</span>',
            'events.contact.desc': "If you're interested in a photoshoot, a collaboration, or want to ask for information, write to me.<br><br>Fill out the form and I'll be happy to capture your story!",
            'events.contact.emailLabel': 'Your Email',
            'events.contact.emailPlaceholder': 'example@email.com',
            'events.contact.msgLabel': 'Message',
            'events.contact.msgPlaceholder': 'Tell me about your idea...',
            'events.contact.submit': 'Send Message',

            // Arte (arte.html)
            'art.title': 'Art',
            'art.subtitle': 'Visual explorations, portraits, reality interpreted my way.',
            'art.filter.drawing': 'Drawing',
            'art.filter.painting': 'Painting',
            'art.filter.bnw': 'Black and White',
            'art.filter.mixed': 'Mixed media',
            'art.badge.collab': 'Collaboration',

            // Scrittura (scrittura.html & story pages)
            'writing.title': 'Writing',
            'writing.subtitle': 'Images described in words.<br>My writings and literary competition entries.',
            'writing.textsTitle': 'My Writings',
            'writing.story1.desc': 'A short story on the theme of "consuming", told from the perspective of a candle watching a relationship fade as its own life burns down. Written for the Riaccendi Unisa 2024 contest. (In Italian)',
            'writing.story2.desc': 'A short story on the theme of the "threshold", told by an Alzheimer\'s patient watching their memories slip away between lucidity and oblivion. Written for the Riaccendi Unisa 2025 contest. (In Italian)',
            'writing.readMore': 'Read more &rarr;',
            'writing.contestsTitle': 'Contests & Awards',
            'writing.secondPlace': 'Second place',
            'writing.contest1.desc': "Literary contest created by student associations in collaboration with the publishing house Il Papavero, on the theme of the 'threshold'.",
            'writing.contest2.desc': "Literary contest created by student associations in collaboration with the publishing house Il Papavero, on the theme of 'consuming'.",
            'writing.back': '&larr; Back to Writing',

            // Progetti (progetti.html)
            'projects.title': 'My Projects',
            'projects.subtitle': 'A complete collection of my code, experiments, and applications.',
            'projects.uniTitle': 'University Projects',
            'projects.personalTitle': 'Personal Projects',
            'projects.releasedTitle': 'Released Apps',
            'projects.loading': 'Loading...',

            // Dynamic GitHub JS strings
            'github.none': 'No projects found.',
            'github.noDesc': 'No description available.',
            'github.view': 'View &rarr;',
            'github.error': 'Unable to load projects at this time.',
            'github.course.moodle2.0': 'Web Software Technologies',
            'github.course.justintime': 'Software Engineering',
            'github.course.securenotes': 'Data Security',
            'github.course.world_happiness_report': 'Statistics and Data Analysis',
            'github.course.citizenship_analysis': 'Machine Learning',
            'github.course.gamestatsdashboard': 'Databases 2',
            'github.course.emotionanalysis': 'Advanced Techniques of Data Science',

            // Visitor ignore alert
            'visitor.ignoreAlert': 'Got it! Your visits to the live site from this browser will no longer be counted.'
        }
    };

    function detectPreferredLang() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'it' || saved === 'en') {
                return saved;
            }
        } catch (e) {
            // Ignore storage errors (e.g. private mode restrictions)
        }

        const browserLang = (
            (navigator.languages && navigator.languages[0]) ||
            navigator.language ||
            navigator.userLanguage ||
            'en'
        ).toLowerCase();

        return browserLang.startsWith('it') ? 'it' : 'en';
    }

    let currentLang = detectPreferredLang();

    function t(key, lang = currentLang) {
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.it;
        if (Object.prototype.hasOwnProperty.call(dict, key)) {
            return dict[key];
        }
        return TRANSLATIONS.it[key] || '';
    }

    function applyTranslations() {
        document.documentElement.lang = currentLang;

        const titleEl = document.querySelector('title[data-i18n]');
        if (titleEl) {
            const titleText = t(titleEl.getAttribute('data-i18n'));
            if (titleText) document.title = titleText;
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            if (el.tagName === 'TITLE') return;
            const value = t(el.getAttribute('data-i18n'));
            if (value) el.textContent = value;
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const value = t(el.getAttribute('data-i18n-html'));
            if (value) el.innerHTML = value;
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const value = t(el.getAttribute('data-i18n-placeholder'));
            if (value) el.setAttribute('placeholder', value);
        });

        updateSwitcherUI();
    }

    function ensureSwitcherInjected() {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks || navLinks.querySelector('.lang-switcher')) return;

        const switcher = document.createElement('div');
        switcher.className = 'lang-switcher';
        switcher.setAttribute('role', 'group');
        switcher.setAttribute('aria-label', 'Language selector');

        const btnIt = document.createElement('button');
        btnIt.type = 'button';
        btnIt.textContent = 'IT';
        btnIt.setAttribute('data-lang-btn', 'it');
        btnIt.addEventListener('click', () => setLang('it', true));

        const sep = document.createElement('span');
        sep.className = 'lang-sep';
        sep.textContent = '/';
        sep.setAttribute('aria-hidden', 'true');

        const btnEn = document.createElement('button');
        btnEn.type = 'button';
        btnEn.textContent = 'EN';
        btnEn.setAttribute('data-lang-btn', 'en');
        btnEn.addEventListener('click', () => setLang('en', true));

        switcher.appendChild(btnIt);
        switcher.appendChild(sep);
        switcher.appendChild(btnEn);
        navLinks.appendChild(switcher);
    }

    function updateSwitcherUI() {
        document.querySelectorAll('[data-lang-btn]').forEach(btn => {
            const isActive = btn.getAttribute('data-lang-btn') === currentLang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });
    }

    function setLang(lang, persist = true) {
        if (lang !== 'it' && lang !== 'en') return;
        currentLang = lang;

        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch (e) {
                // Ignore storage errors
            }
        }

        applyTranslations();

        // Notify other scripts (e.g. main.js) to re-render dynamic content & age
        document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: currentLang } }));
    }

    window.i18n = {
        getLang: () => currentLang,
        setLang,
        t,
        applyTranslations
    };

    // Run immediately (when loaded before main.js at end of body) so DOM is translated before first paint
    ensureSwitcherInjected();
    applyTranslations();
})();
