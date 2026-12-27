/* ============================================
   SmarTok Website — i18n Localization System
   10 languages: en, es, fr, de, pt, it, ja, zh, ar, hi
   ============================================ */

var SmarTokI18n = (function () {
    'use strict';

    var SUPPORTED_LANGS = ['en', 'es', 'fr', 'de', 'pt', 'it', 'ja', 'zh', 'ar', 'hi'];
    var STORAGE_KEY = 'smartok_website_lang';
    var RTL_LANGS = ['ar'];
    var currentLang = 'en';

    var translations = {
        en: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'Frequently Asked Questions',
            'faq.q1': 'What is SmarTok (Smart Tok)?',
            'faq.a1': "SmarTok — also searched as Smart Tok — is a short-video platform for curious people done with doomscrolling. It mixes psychology, everyday curiosities, history, science, and short stories — all under 3 rules: tell the truth, teach at least one thing, and zero trash entertainment. Plus an AI tutor, 1v1 brain games, deep-dive articles, and focus tools.",
            'faq.q1b': "Is SmarTok a school or an encyclopedia?",
            'faq.a1b': "No. It's for curious minds who want something real and worth their time — not a classroom or a textbook. Big or small, every video follows our 3 rules: truth, teach one thing, zero junk. Read more in <a href=\"/smartpost/manifesto/\">The 3 Rules</a>.",
            'faq.q2': 'Is SmarTok free to use?',
            'faq.a2': 'Yes — SmarTok is free to download and use on Android via Google Play, with optional creator memberships and verified perks for extra features.',
            'faq.q3': 'How does SmarTok help stop doomscrolling?',
            'faq.a3': 'SmartFeed includes Quick, Normal and Deep length filters so every swipe can be a lesson, and ScrollPulse adds gentle reminders, watch limits and mindful breaks.',
            'faq.q4': 'What are SmartMentor and Brainy?',
            'faq.a4': 'They are your built-in AI tutor — SmartMentor explains complex topics simply and Brainy builds custom study plans around your pace and goals.',
            'faq.q5': 'What is Smart Arcade?',
            'faq.a5': 'Smart Arcade gives you over 100 brain games and real-time 1v1 duels to train reflexes, memory and logic.',
            'faq.q6': 'Where can I download SmarTok?',
            'faq.a6': 'SmarTok is on Google Play for Android, with web access at <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> and live focus stats at <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>.',
            'nav.features': 'Features',
            'nav.showcase': 'Showcase',
            'nav.videos': 'Latest Content',
            'nav.about': 'About',
            'nav.store': 'Store',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'Play SmarTokPlay: EduGames on the Web',
            'nav.getApp': 'Get the App',
            'nav.scrollpulse': 'Focus Test',
            'nav.toggleNav': 'Toggle navigation',
            'hero.badge': "Anti-Brain Rot · Educational Video & Gaming",
            'hero.titlePre': "Stop Doomscrolling.",
            'hero.titleHighlight': "Turn Screen Time Into Brain Time.",
            'hero.subtitle': "SmarTok is a short-video home for curious people — psychology, science, history, everyday truths and parables — governed by 3 rules: tell the truth, teach at least one thing, zero trash entertainment. SmartFeed, SmartMentor and ScrollPulse keep every swipe honest.",
            'hero.downloadBtn': 'Download on Google Play',
            'hero.exploreBtn': 'Explore Features',
            'hero.scrollpulseBtn': '60s Focus Test — ScrollPulse',
            'features.title': "Built to Fight Brain Rot",
            'features.description': "Six core tools that replace endless scrolling with real learning — videos, duels, coaching, and focus training.",
            'features.filter.title': "AI Purely-Educational Filter",
            'features.filter.desc': "Unlike feeds engineered for endless distraction, our AI moderation and scoring filter blocks brain rot and low-value noise so every video teaches something real.",
            'features.mentor.title': "SmartMentor — AI Study Companion",
            'features.mentor.desc': "A built-in intelligent learning assistant that helps students, teachers, and curious minds understand concepts, dive deeper into topics, and turn passive watching into active study.",
            'features.duels.title': "Educational Games & 1v1 Duels",
            'features.duels.desc': "Built-in interactive study games and real-time 1v1 duels — plus our standalone SmarTok Play: EduGames app — that turn knowledge into peer-to-peer competition.",
            'features.scrollpulse.title': "ScrollPulse 60s Focus Audit",
            'features.scrollpulse.desc': "A 10-language, 60-second focus test that measures your attention span and helps break the doomscrolling habit.",
            'features.sparks.title': "Creator Monetization — \"Sparks\" & Tiers",
            'features.sparks.desc': "A fair creator economy with virtual \"Sparks\" gifts, creator memberships, Student/Basic/Pro plans, and $1.99/mo verified badges for educators and students.",
            'features.learners.title': "Built for Students, Teachers & Learners",
            'features.learners.desc': "Short-form micro-lessons, multilingual support, and a distraction-free environment designed for classrooms, self-study, and curious minds everywhere.",
            'showcase.title': 'App Showcase',
            'showcase.description': 'Experience SmarTok through the eyes of our creators. Swipe through the gallery to see it in action.',
            'videos.title': 'Latest Content',
            'videos.description': 'Watch the latest videos and tutorials from the SmarTok community.',
            'videos.comingSoon': 'Videos coming soon.',
            'videos.loadError': 'Unable to load videos at this time.',
            'about.title': 'About SmarTok',
            'about.text1': "Based in Tampa, Florida, SmarTok exists to fight digital brain rot and doomscrolling. We combine short-form educational video, the SmartMentor study assistant, AI educational filtering, and 1v1 study duels into one hub that makes screen time count.",
            'about.text2': "Our mission is simple: every minute spent on SmarTok should teach you something real. We are building the antidote to infinite feeds — a platform where students, teachers, and lifelong learners choose learning over mindless scrolling.",
            'about.stats.feed': "Educational Feed",
            'about.stats.languages': "Languages",
            'about.stats.apps': "Live Apps",
            'footer.tagline': "Fighting brain rot and doomscrolling — educational videos, SmartMentor, and 1v1 duels for students, teachers, and lifelong learners.",
            'footer.platform': 'Platform',
            'footer.features': 'Features',
            'footer.showcase': 'Showcase',
            'footer.videos': 'Latest Content',
            'footer.aboutUs': 'About Us',
            'footer.getApp': 'Get the App',
            'footer.googlePlay': 'Google Play Store',
            'footer.legal': 'Legal',
            'footer.privacy': 'Privacy Policy',
            'footer.copyright': '© 2026 SmarTok. All rights reserved.',
            'footer.address': 'Tampa, Florida, USA',
            'footer.supportSmartok': 'Support SmarTok',
            'webapp.exit': 'Back to Website',
            'webapp.exitAria': 'Exit demo',
            'modal.closeVideo': 'Close video modal',
            'modal.closeImage': 'Close image modal',
            'modal.prevImage': 'Previous image',
            'modal.nextImage': 'Next image',
            'lang.selector': 'Language'
        },

        es: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'Preguntas frecuentes',
            'faq.q1': '¿Qué es SmarTok (Smart Tok)?',
            'faq.a1': "SmarTok — también buscado como Smart Tok — es una plataforma de videos cortos para personas curiosas cansadas del doomscrolling. Mezcla psicología, curiosidades cotidianas, historia, ciencia e historias breves — todo bajo 3 reglas: di la verdad, enseña al menos una cosa y cero entretenimiento basura. Además, un tutor de IA, juegos mentales 1v1, artículos profundos y herramientas de concentración.",
            'faq.q1b': "¿SmarTok es una escuela o una enciclopedia?",
            'faq.a1b': "No. Es para mentes curiosas que quieren algo real y que valga su tiempo — no un aula ni un libro de texto. Grande o pequeño, cada video sigue nuestras 3 reglas: verdad, enseñar una cosa, cero basura. Lee más en <a href=\"/smartpost/manifesto/\">The 3 Rules</a>.",
            'faq.q2': '¿SmarTok es gratis?',
            'faq.a2': 'Sí — SmarTok es gratis para descargar y usar en Android desde Google Play, con membresías de creador opcionales y ventajas verificadas para funciones extra.',
            'faq.q3': '¿Cómo ayuda SmarTok a dejar el doomscrolling?',
            'faq.a3': 'SmartFeed incluye filtros de duración Rápido, Normal y Profundo para que cada swipe sea una lección, y ScrollPulse añade recordatorios suaves, límites de visualización y descansos conscientes.',
            'faq.q4': '¿Qué son SmartMentor y Brainy?',
            'faq.a4': 'Son tu tutor de IA integrado: SmartMentor explica temas complejos de forma sencilla y Brainy crea planes de estudio personalizados según tu ritmo y objetivos.',
            'faq.q5': '¿Qué es Smart Arcade?',
            'faq.a5': 'Smart Arcade te ofrece más de 100 juegos mentales y duelos 1v1 en tiempo real para entrenar reflejos, memoria y lógica.',
            'faq.q6': '¿Dónde puedo descargar SmarTok?',
            'faq.a6': 'SmarTok está en Google Play para Android, con acceso web en <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> y estadísticas de enfoque en vivo en <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>.',
            'nav.features': 'Características',
            'nav.showcase': 'Galería',
            'nav.videos': 'Último Contenido',
            'nav.about': 'Acerca de',
            'nav.store': 'Tienda',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'Juega SmarTokPlay: EduGames en la Web',
            'nav.getApp': 'Obtén la App',
            'nav.scrollpulse': 'Test de enfoque',
            'nav.toggleNav': 'Alternar navegación',
            'hero.titlePre': "Basta de doomscrolling.",
            'hero.titleHighlight': "Convierte el tiempo de pantalla en tiempo de cerebro.",
            'hero.badge': "Anti Brain Rot · Videos Educativos y Gaming",
            'hero.subtitle': "SmarTok es un hogar de videos cortos para personas curiosas — psicología, ciencia, historia, verdades cotidianas y parábolas — gobernado por 3 reglas: di la verdad, enseña al menos una cosa, cero entretenimiento basura. SmartFeed, SmartMentor y ScrollPulse mantienen cada swipe honesto.",
            'hero.downloadBtn': 'Descargar en Google Play',
            'hero.exploreBtn': 'Explorar Características',
            'hero.scrollpulseBtn': 'Test de enfoque 60s — ScrollPulse',
            'features.title': "Diseñado para combatir el brain rot",
            'features.description': "Seis herramientas clave que sustituyen el scroll infinito por aprendizaje real: videos, duelos, mentoría y entrenamiento de concentración.",
            'features.filter.title': "Filtro Educativo con IA (Cero Brain Rot)",
            'features.filter.desc': "A diferencia de los feeds diseñados para la distracción infinita, nuestro filtro de moderación y puntuación con IA bloquea el brain rot y el ruido sin valor para que cada video enseñe algo real.",
            'features.mentor.title': "SmartMentor — Compañero de Estudio con IA",
            'features.mentor.desc': "Un asistente de aprendizaje inteligente integrado que ayuda a estudiantes, profesores y mentes curiosas a entender conceptos, profundizar en temas y convertir el consumo pasivo en estudio activo.",
            'features.duels.title': "Juegos Educativos y Duelos 1v1",
            'features.duels.desc': "Juegos de estudio interactivos integrados y duelos 1v1 en tiempo real — además de nuestra app independiente SmarTok Play: EduGames — que convierten el conocimiento en competencia entre pares.",
            'features.scrollpulse.title': "Auditoría de Enfoque ScrollPulse 60s",
            'features.scrollpulse.desc': "Una prueba de concentración de 60 segundos en 10 idiomas que mide tu capacidad de atención y te ayuda a romper el hábito del doomscrolling.",
            'features.sparks.title': "Monetización de Creadores — \"Sparks\" y Planes",
            'features.sparks.desc': "Una economía de creadores justa con regalos virtuales \"Sparks\", membresías para creadores, planes Student/Basic/Pro y insignias verificadas de $1.99/mes para educadores y estudiantes.",
            'features.learners.title': "Hecho para Estudiantes, Profesores y Aprendices",
            'features.learners.desc': "Micro-lecciones cortas, soporte multilingüe y un entorno libre de distracciones diseñado para aulas, autoestudio y mentes curiosas en todas partes.",
            'showcase.title': 'Galería de la App',
            'showcase.description': 'Experimenta SmarTok a través de los ojos de nuestros creadores. Desliza por la galería para verla en acción.',
            'videos.title': 'Último Contenido',
            'videos.description': 'Mira los últimos videos y tutoriales de la comunidad SmarTok.',
            'videos.comingSoon': 'Próximamente videos.',
            'videos.loadError': 'No se pudieron cargar los videos en este momento.',
            'about.title': 'Acerca de SmarTok',
            'about.text1': "Con sede en Tampa, Florida, SmarTok existe para combatir el brain rot digital y el doomscrolling. Combinamos video educativo de formato corto, el asistente de estudio SmartMentor, filtrado educativo con IA y duelos de estudio 1v1 en un solo hub que hace que el tiempo de pantalla cuente.",
            'about.text2': "Nuestra misión es simple: cada minuto en SmarTok debe enseñarte algo real. Estamos construyendo el antídoto contra los feeds infinitos — una plataforma donde estudiantes, profesores y aprendices de por vida eligen aprender en lugar de desplazarse sin pensar.",
            'about.stats.feed': "Feed Educativo",
            'about.stats.languages': "Idiomas",
            'about.stats.apps': "Apps en Vivo",
            'footer.tagline': "Combatimos el brain rot y el doomscrolling — videos educativos, SmartMentor y duelos 1v1 para estudiantes, profesores y aprendices de por vida.",
            'footer.platform': 'Plataforma',
            'footer.features': 'Características',
            'footer.showcase': 'Galería',
            'footer.videos': 'Último Contenido',
            'footer.aboutUs': 'Acerca de Nosotros',
            'footer.getApp': 'Obtén la App',
            'footer.googlePlay': 'Google Play Store',
            'footer.legal': 'Legal',
            'footer.privacy': 'Política de Privacidad',
            'footer.copyright': '© 2026 SmarTok. Todos los derechos reservados.',
            'footer.address': 'Tampa, Florida, EE.UU.',
            'footer.supportSmartok': 'Apoyar a SmarTok',
            'webapp.exit': 'Volver al Sitio Web',
            'webapp.exitAria': 'Salir de la demo',
            'modal.closeVideo': 'Cerrar modal de video',
            'modal.closeImage': 'Cerrar modal de imagen',
            'modal.prevImage': 'Imagen anterior',
            'modal.nextImage': 'Imagen siguiente',
            'lang.selector': 'Idioma'
        },

        fr: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'Questions fréquentes',
            'faq.q1': 'Qu’est-ce que SmarTok (Smart Tok) ?',
            'faq.a1': "SmarTok — aussi recherché sous le nom Smart Tok — est une plateforme de vidéos courtes pour esprits curieux lassés du défilement compulsif. Elle mélange psychologie, curiosités du quotidien, histoire, science et histoires courtes — le tout selon 3 règles : dire la vérité, enseigner au moins une chose et zéro divertissement poubelle. Plus un tuteur IA, des jeux mentaux 1v1, des articles approfondis et des outils de concentration.",
            'faq.q1b': "SmarTok est-il une école ou une encyclopédie ?",
            'faq.a1b': "Non. C'est pour les esprits curieux qui veulent quelque chose de réel et qui vaut leur temps — pas une salle de classe ni un manuel scolaire. Grand ou petit, chaque vidéo suit nos 3 règles : la vérité, une chose à apprendre, zéro déchet. Lisez-en plus dans <a href=\"/smartpost/manifesto/\">The 3 Rules</a>.",
            'faq.q2': 'SmarTok est-il gratuit ?',
            'faq.a2': 'Oui — SmarTok est gratuit à télécharger et à utiliser sur Android via Google Play, avec des adhésions de créateur optionnelles et des avantages vérifiés pour des fonctions supplémentaires.',
            'faq.q3': 'Comment SmarTok aide-t-il à arrêter le doomscrolling ?',
            'faq.a3': 'SmartFeed propose des filtres de durée Rapide, Normal et Profond pour que chaque balayage soit une leçon, et ScrollPulse ajoute des rappels doux, des limites de visionnage et des pauses conscientes.',
            'faq.q4': 'Que sont SmartMentor et Brainy ?',
            'faq.a4': 'C’est votre tuteur IA intégré : SmartMentor explique les sujets complexes simplement et Brainy crée des plans d’étude personnalisés selon votre rythme et vos objectifs.',
            'faq.q5': 'Qu’est-ce que Smart Arcade ?',
            'faq.a5': 'Smart Arcade vous offre plus de 100 jeux mentaux et des duels 1v1 en temps réel pour entraîner réflexes, mémoire et logique.',
            'faq.q6': 'Où puis-je télécharger SmarTok ?',
            'faq.a6': 'SmarTok est sur Google Play pour Android, avec un accès web sur <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> et des statistiques de concentration en direct sur <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>.',
            'nav.features': 'Fonctionnalités',
            'nav.showcase': 'Vitrine',
            'nav.videos': 'Dernier Contenu',
            'nav.about': 'À Propos',
            'nav.store': 'Boutique',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'Jouez à SmarTokPlay : EduGames sur le Web',
            'nav.getApp': "Obtenir l'App",
            'nav.scrollpulse': 'Test de concentration',
            'nav.toggleNav': 'Basculer la navigation',
            'hero.titlePre': "Arrêtez le doomscrolling.",
            'hero.titleHighlight': "Transformez le temps d'écran en temps de cerveau.",
            'hero.badge': "Anti Brain Rot · Vidéos Éducatives & Gaming",
            'hero.subtitle': "SmarTok est une maison de vidéos courtes pour esprits curieux — psychologie, science, histoire, vérités du quotidien et paraboles — régie par 3 règles : dire la vérité, enseigner au moins une chose, zéro divertissement poubelle. SmartFeed, SmartMentor et ScrollPulse gardent chaque balayage honnête.",
            'hero.downloadBtn': 'Télécharger sur Google Play',
            'hero.exploreBtn': 'Explorer les Fonctionnalités',
            'hero.scrollpulseBtn': 'Test de concentration 60 s — ScrollPulse',
            'features.title': "Conçu pour combattre le brain rot",
            'features.description': "Six outils essentiels qui remplacent le défilement infini par un vrai apprentissage — vidéos, duels, mentorat et entraînement de la concentration.",
            'features.filter.title': "Filtre Éducatif IA (Zéro Brain Rot)",
            'features.filter.desc': "Contrairement aux fils conçus pour la distraction infinie, notre modération et notre notation IA bloquent le brain rot et le bruit sans valeur pour que chaque vidéo enseigne quelque chose de réel.",
            'features.mentor.title': "SmartMentor — Compagnon d’Étude IA",
            'features.mentor.desc': "Un assistant d'apprentissage intelligent intégré qui aide les étudiants, les enseignants et les esprits curieux à comprendre les concepts, à explorer les sujets en profondeur et à transformer le visionnage passif en étude active.",
            'features.duels.title': "Jeux Éducatifs & Duels 1v1",
            'features.duels.desc': "Des jeux d'étude interactifs intégrés et des duels 1v1 en temps réel — ainsi que notre application indépendante SmarTok Play : EduGames — qui transforment le savoir en compétition entre pairs.",
            'features.scrollpulse.title': "Audit de Concentration ScrollPulse 60s",
            'features.scrollpulse.desc': "Un test de concentration de 60 secondes en 10 langues qui mesure votre capacité d'attention et vous aide à briser l'habitude du doomscrolling.",
            'features.sparks.title': "Monétisation des Créateurs — « Sparks » & Formules",
            'features.sparks.desc': "Une économie de créateurs équitable avec des cadeaux virtuels « Sparks », des adhésions de créateurs, des formules Student/Basic/Pro et des badges vérifiés à 1,99 $/mois pour éducateurs et étudiants.",
            'features.learners.title': "Conçu pour Étudiants, Enseignants & Apprenants",
            'features.learners.desc': "Des micro-leçons courtes, un support multilingue et un environnement sans distraction conçu pour les salles de classe, l'auto-apprentissage et les esprits curieux partout.",
            'showcase.title': 'Vitrine de l\'App',
            'showcase.description': "Découvrez SmarTok à travers les yeux de nos créateurs. Parcourez la galerie pour la voir en action.",
            'videos.title': 'Dernier Contenu',
            'videos.description': 'Regardez les dernières vidéos et tutoriels de la communauté SmarTok.',
            'videos.comingSoon': 'Vidéos bientôt disponibles.',
            'videos.loadError': 'Impossible de charger les vidéos pour le moment.',
            'about.title': 'À Propos de SmarTok',
            'about.text1': "Basé à Tampa, en Floride, SmarTok existe pour combattre le brain rot numérique et le doomscrolling. Nous combinons la vidéo éducative courte, l'assistant d'étude SmartMentor, le filtrage éducatif IA et les duels d'étude 1v1 en un seul hub qui donne du sens au temps d'écran.",
            'about.text2': "Notre mission est simple : chaque minute passée sur SmarTok doit vous apprendre quelque chose de réel. Nous construisons l'antidote aux fils infinis — une plateforme où étudiants, enseignants et apprenants tout au long de la vie choisissent d'apprendre plutôt que de défiler sans réfléchir.",
            'about.stats.feed': "Fil Éducatif",
            'about.stats.languages': "Langues",
            'about.stats.apps': "Apps en Direct",
            'footer.tagline': "Nous combattons le brain rot et le doomscrolling — vidéos éducatives, SmartMentor et duels 1v1 pour étudiants, enseignants et apprenants tout au long de la vie.",
            'footer.platform': 'Plateforme',
            'footer.features': 'Fonctionnalités',
            'footer.showcase': 'Vitrine',
            'footer.videos': 'Dernier Contenu',
            'footer.aboutUs': 'À Propos de Nous',
            'footer.getApp': "Obtenir l'App",
            'footer.googlePlay': 'Google Play Store',
            'footer.legal': 'Mentions Légales',
            'footer.privacy': 'Politique de Confidentialité',
            'footer.copyright': '© 2026 SmarTok. Tous droits réservés.',
            'footer.address': 'Tampa, Floride, États-Unis',
            'footer.supportSmartok': 'Soutenir SmarTok',
            'webapp.exit': 'Retour au Site Web',
            'webapp.exitAria': 'Quitter la démo',
            'modal.closeVideo': 'Fermer le modal vidéo',
            'modal.closeImage': "Fermer le modal d'image",
            'modal.prevImage': 'Image précédente',
            'modal.nextImage': 'Image suivante',
            'lang.selector': 'Langue'
        },

        de: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'Häufige Fragen',
            'faq.q1': 'Was ist SmarTok (Smart Tok)?',
            'faq.a1': "SmarTok — auch als Smart Tok gesucht — ist eine Kurzvideo-Plattform für neugierige Menschen, die das Doomscrolling satt haben. Sie mischt Psychologie, alltägliche Neugier, Geschichte, Wissenschaft und kurze Geschichten — alles nach 3 Regeln: die Wahrheit sagen, mindestens eine Sache lehren und null Trash-Unterhaltung. Dazu ein KI-Tutor, 1v1-Denkspiele, tiefgehende Artikel und Fokus-Tools.",
            'faq.q1b': "Ist SmarTok eine Schule oder eine Enzyklopädie?",
            'faq.a1b': "Nein. Es ist für neugierige Köpfe, die etwas Echtes wollen, das ihre Zeit wert ist — kein Klassenzimmer und kein Lehrbuch. Groß oder klein, jedes Video folgt unseren 3 Regeln: Wahrheit, eine Sache lehren, null Müll. Lies mehr in <a href=\"/smartpost/manifesto/\">The 3 Rules</a>.",
            'faq.q2': 'Ist SmarTok kostenlos?',
            'faq.a2': 'Ja — SmarTok kann kostenlos auf Android über Google Play heruntergeladen und genutzt werden, mit optionalen Creator-Mitgliedschaften und verifizierten Vorteilen für zusätzliche Funktionen.',
            'faq.q3': 'Wie hilft SmarTok, Doomscrolling zu stoppen?',
            'faq.a3': 'SmartFeed bietet Schnell-, Normal- und Tiefen-Filter für die Videolänge, damit jeder Swipe eine Lektion ist, und ScrollPulse fügt sanfte Erinnerungen, Nutzungslimits und achtsame Pausen hinzu.',
            'faq.q4': 'Was sind SmartMentor und Brainy?',
            'faq.a4': 'Sie sind dein integrierter KI-Tutor — SmartMentor erklärt komplexe Themen einfach und Brainy erstellt individuelle Lernpläne nach deinem Tempo und deinen Zielen.',
            'faq.q5': 'Was ist Smart Arcade?',
            'faq.a5': 'Smart Arcade bietet über 100 Gehirnspiele und Echtzeit-1v1-Duelle, um Reflexe, Gedächtnis und Logik zu trainieren.',
            'faq.q6': 'Wo kann ich SmarTok herunterladen?',
            'faq.a6': 'SmarTok ist bei Google Play für Android verfügbar, mit Webzugang unter <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> und Live-Fokus-Statistiken unter <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>.',
            'nav.features': 'Funktionen',
            'nav.showcase': 'Showcase',
            'nav.videos': 'Neueste Inhalte',
            'nav.about': 'Über uns',
            'nav.store': 'Shop',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'Spiele SmarTokPlay: EduGames im Web',
            'nav.getApp': 'App holen',
            'nav.scrollpulse': 'Fokus-Test',
            'nav.toggleNav': 'Navigation umschalten',
            'hero.titlePre': "Schluss mit Doomscrolling.",
            'hero.titleHighlight': "Verwandle Bildschirmzeit in Hirnzeit.",
            'hero.badge': "Anti Brain Rot · Lehrvideos & Gaming",
            'hero.subtitle': "SmarTok ist ein Kurzvideo-Zuhause für neugierige Menschen — Psychologie, Wissenschaft, Geschichte, alltägliche Wahrheiten und Gleichnisse — regiert von 3 Regeln: die Wahrheit sagen, mindestens eine Sache lehren, null Trash-Unterhaltung. SmartFeed, SmartMentor und ScrollPulse halten jeden Swipe ehrlich.",
            'hero.downloadBtn': 'Auf Google Play herunterladen',
            'hero.exploreBtn': 'Funktionen entdecken',
            'hero.scrollpulseBtn': '60s-Fokus-Test — ScrollPulse',
            'features.title': "Gebaut, um Brain Rot zu bekämpfen",
            'features.description': "Sechs Kernwerkzeuge, die endloses Scrollen durch echtes Lernen ersetzen – Videos, Duelle, Mentoring und Konzentrationstraining.",
            'features.filter.title': "Rein edukativer KI-Filter (Null Brain Rot)",
            'features.filter.desc': "Anders als Feeds, die für endlose Ablenkung gebaut sind, blockiert unsere KI-Moderation und -Bewertung Brain Rot und minderwertiges Rauschen, damit jedes Video etwas Echtes lehrt.",
            'features.mentor.title': "SmartMentor – KI-Lernbegleiter",
            'features.mentor.desc': "Ein integrierter intelligenter Lernassistent, der Schülern, Studenten, Lehrkräften und neugierigen Köpfen hilft, Konzepte zu verstehen, Themen zu vertiefen und passives Schauen in aktives Lernen zu verwandeln.",
            'features.duels.title': "Lernspiele & 1v1-Duelle",
            'features.duels.desc': "Integrierte interaktive Lernspiele und Echtzeit-1v1-Duelle – plus unsere eigenständige App SmarTok Play: EduGames – die Wissen in Peer-to-Peer-Wettbewerb verwandeln.",
            'features.scrollpulse.title': "ScrollPulse 60s-Fokus-Audit",
            'features.scrollpulse.desc': "Ein 60-sekündiger Fokus-Test in 10 Sprachen, der Ihre Aufmerksamkeitsspanne misst und hilft, die Doomscrolling-Gewohnheit zu brechen.",
            'features.sparks.title': "Creator-Monetarisierung – „Sparks“ & Tarife",
            'features.sparks.desc': "Eine faire Creator-Ökonomie mit virtuellen „Sparks“-Geschenken, Creator-Mitgliedschaften, Student/Basic/Pro-Tarifen und verifizierten Abzeichen für 1,99 $/Monat für Lehrkräfte und Schüler.",
            'features.learners.title': "Für Schüler, Studenten & Lernende gemacht",
            'features.learners.desc': "Kurze Mikrolektionen, mehrsprachige Unterstützung und eine ablenkungsfreie Umgebung für Klassenzimmer, Selbststudium und neugierige Köpfe überall.",
            'showcase.title': 'App-Showcase',
            'showcase.description': 'Erleben Sie SmarTok durch die Augen unserer Creator. Wischen Sie durch die Galerie, um sie in Aktion zu sehen.',
            'videos.title': 'Neueste Inhalte',
            'videos.description': 'Sehen Sie sich die neuesten Videos und Tutorials der SmarTok-Community an.',
            'videos.comingSoon': 'Videos folgen in Kürze.',
            'videos.loadError': 'Videos können derzeit nicht geladen werden.',
            'about.title': 'Über SmarTok',
            'about.text1': "Mit Sitz in Tampa, Florida, existiert SmarTok, um digitalem Brain Rot und Doomscrolling entgegenzuwirken. Wir kombinieren kurze Lehrvideos, den SmartMentor-Lernassistenten, KI-gestützte Lernfilterung und 1v1-Lernduelle zu einem Hub, der Bildschirmzeit sinnvoll macht.",
            'about.text2': "Unsere Mission ist einfach: Jede Minute auf SmarTok sollte Ihnen etwas Echtes beibringen. Wir bauen das Gegenmittel zu endlosen Feeds – eine Plattform, auf der Schüler, Studenten und lebenslange Lernende Lernen dem gedankenlosen Scrollen vorziehen.",
            'about.stats.feed': "Lern-Feed",
            'about.stats.languages': "Sprachen",
            'about.stats.apps': "Live-Apps",
            'footer.tagline': "Wir bekämpfen Brain Rot und Doomscrolling – Lehrvideos, SmartMentor und 1v1-Duelle für Schüler, Studenten und lebenslange Lernende.",
            'footer.platform': 'Plattform',
            'footer.features': 'Funktionen',
            'footer.showcase': 'Showcase',
            'footer.videos': 'Neueste Inhalte',
            'footer.aboutUs': 'Über uns',
            'footer.getApp': 'App holen',
            'footer.googlePlay': 'Google Play Store',
            'footer.legal': 'Rechtliches',
            'footer.privacy': 'Datenschutzrichtlinie',
            'footer.copyright': '© 2026 SmarTok. Alle Rechte vorbehalten.',
            'footer.address': 'Tampa, Florida, USA',
            'footer.supportSmartok': 'SmarTok unterstützen',
            'webapp.exit': 'Zurück zur Website',
            'webapp.exitAria': 'Demo beenden',
            'modal.closeVideo': 'Video-Modal schließen',
            'modal.closeImage': 'Bild-Modal schließen',
            'modal.prevImage': 'Vorheriges Bild',
            'modal.nextImage': 'Nächstes Bild',
            'lang.selector': 'Sprache'
        },

        pt: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'Perguntas frequentes',
            'faq.q1': 'O que é o SmarTok (Smart Tok)?',
            'faq.a1': "O SmarTok — também pesquisado como Smart Tok — é uma plataforma de vídeos curtos para pessoas curiosas cansadas do doomscrolling. Mistura psicologia, curiosidades do dia a dia, história, ciência e histórias curtas — tudo sob 3 regras: diga a verdade, ensine pelo menos uma coisa e zero entretenimento lixo. Além de um tutor de IA, jogos mentais 1v1, artigos aprofundados e ferramentas de foco.",
            'faq.q1b': "O SmarTok é uma escola ou uma enciclopédia?",
            'faq.a1b': "Não. É para mentes curiosas que querem algo real e que valha seu tempo — não uma sala de aula nem um livro didático. Grande ou pequeno, cada vídeo segue nossas 3 regras: verdade, ensinar uma coisa, zero lixo. Leia mais em <a href=\"/smartpost/manifesto/\">The 3 Rules</a>.",
            'faq.q2': 'O SmarTok é gratuito?',
            'faq.a2': 'Sim — o SmarTok é gratuito para baixar e usar no Android via Google Play, com associações de criador opcionais e vantagens verificadas para recursos extras.',
            'faq.q3': 'Como o SmarTok ajuda a parar o doomscrolling?',
            'faq.a3': 'O SmartFeed inclui filtros de duração Rápido, Normal e Profundo para que cada deslize seja uma lição, e o ScrollPulse adiciona lembretes suaves, limites de visualização e pausas conscientes.',
            'faq.q4': 'O que são SmartMentor e Brainy?',
            'faq.a4': 'São o seu tutor de IA integrado — o SmartMentor explica tópicos complexos de forma simples e o Brainy cria planos de estudo personalizados no seu ritmo e objetivos.',
            'faq.q5': 'O que é o Smart Arcade?',
            'faq.a5': 'O Smart Arcade oferece mais de 100 jogos mentais e duelos 1v1 em tempo real para treinar reflexos, memória e lógica.',
            'faq.q6': 'Onde posso baixar o SmarTok?',
            'faq.a6': 'O SmarTok está no Google Play para Android, com acesso web em <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> e estatísticas de foco ao vivo em <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>.',
            'nav.features': 'Recursos',
            'nav.showcase': 'Vitrine',
            'nav.videos': 'Conteúdo Recente',
            'nav.about': 'Sobre',
            'nav.store': 'Loja',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'Jogue SmarTokPlay: EduGames na Web',
            'nav.getApp': 'Baixar App',
            'nav.scrollpulse': 'Teste de foco',
            'nav.toggleNav': 'Alternar navegação',
            'hero.titlePre': "Pare de fazer doomscrolling.",
            'hero.titleHighlight': "Transforme tempo de tela em tempo de cérebro.",
            'hero.badge': "Anti Brain Rot · Vídeos Educativos e Games",
            'hero.subtitle': "O SmarTok é um lar de vídeos curtos para pessoas curiosas — psicologia, ciência, história, verdades do dia a dia e parábolas — regido por 3 regras: diga a verdade, ensine pelo menos uma coisa, zero entretenimento lixo. SmartFeed, SmartMentor e ScrollPulse mantêm cada deslize honesto.",
            'hero.downloadBtn': 'Baixar no Google Play',
            'hero.exploreBtn': 'Explorar Recursos',
            'hero.scrollpulseBtn': 'Teste de foco 60s — ScrollPulse',
            'features.title': "Feito para combater o brain rot",
            'features.description': "Seis ferramentas essenciais que substituem a rolagem infinita por aprendizado real — vídeos, duelos, mentoria e treino de foco.",
            'features.filter.title': "Filtro Educacional com IA (Zero Brain Rot)",
            'features.filter.desc': "Ao contrário de feeds feitos para distração infinita, nossa moderação e pontuação com IA bloqueiam o brain rot e o ruído sem valor para que cada vídeo ensine algo real.",
            'features.mentor.title': "SmartMentor — Companheiro de Estudo com IA",
            'features.mentor.desc': "Um assistente de aprendizagem inteligente integrado que ajuda estudantes, professores e mentes curiosas a entender conceitos, aprofundar tópicos e transformar o consumo passivo em estudo ativo.",
            'features.duels.title': "Jogos Educacionais e Duelos 1v1",
            'features.duels.desc': "Jogos de estudo interativos integrados e duelos 1v1 em tempo real — além do nosso app independente SmarTok Play: EduGames — que transformam conhecimento em competição entre pares.",
            'features.scrollpulse.title': "Auditoria de Foco ScrollPulse 60s",
            'features.scrollpulse.desc': "Um teste de foco de 60 segundos em 10 idiomas que mede sua capacidade de atenção e ajuda a quebrar o hábito do doomscrolling.",
            'features.sparks.title': "Monetização de Criadores — \"Sparks\" e Planos",
            'features.sparks.desc': "Uma economia de criadores justa com presentes virtuais \"Sparks\", membresias de criadores, planos Student/Basic/Pro e selos verificados de US$ 1,99/mês para educadores e estudantes.",
            'features.learners.title': "Feito para Estudantes, Professores e Aprendizes",
            'features.learners.desc': "Microlições curtas, suporte multilíngue e um ambiente sem distrações feito para salas de aula, autoestudo e mentes curiosas em todo lugar.",
            'showcase.title': 'Vitrine do App',
            'showcase.description': 'Experimente o SmarTok pelos olhos de nossos criadores. Deslize pela galeria para vê-lo em ação.',
            'videos.title': 'Conteúdo Recente',
            'videos.description': 'Assista aos vídeos e tutoriais mais recentes da comunidade SmarTok.',
            'videos.comingSoon': 'Vídeos em breve.',
            'videos.loadError': 'Não foi possível carregar os vídeos no momento.',
            'about.title': 'Sobre o SmarTok',
            'about.text1': "Com sede em Tampa, na Flórida, o SmarTok existe para combater o brain rot digital e o doomscrolling. Combinamos vídeo educacional de formato curto, o assistente de estudo SmartMentor, filtragem educacional com IA e duelos de estudo 1v1 em um só hub que faz o tempo de tela valer a pena.",
            'about.text2': "Nossa missão é simples: cada minuto no SmarTok deve ensinar algo real. Estamos construindo o antídoto para feeds infinitos — uma plataforma onde estudantes, professores e aprendizes para a vida toda escolhem aprender em vez de rolar sem pensar.",
            'about.stats.feed': "Feed Educacional",
            'about.stats.languages': "Idiomas",
            'about.stats.apps': "Apps ao Vivo",
            'footer.tagline': "Combatendo o brain rot e o doomscrolling — vídeos educacionais, SmartMentor e duelos 1v1 para estudantes, professores e aprendizes para a vida toda.",
            'footer.platform': 'Plataforma',
            'footer.features': 'Recursos',
            'footer.showcase': 'Vitrine',
            'footer.videos': 'Conteúdo Recente',
            'footer.aboutUs': 'Sobre Nós',
            'footer.getApp': 'Baixar App',
            'footer.googlePlay': 'Google Play Store',
            'footer.legal': 'Legal',
            'footer.privacy': 'Política de Privacidade',
            'footer.copyright': '© 2026 SmarTok. Todos os direitos reservados.',
            'footer.address': 'Tampa, Flórida, EUA',
            'footer.supportSmartok': 'Apoiar o SmarTok',
            'webapp.exit': 'Voltar ao Site',
            'webapp.exitAria': 'Sair da demonstração',
            'modal.closeVideo': 'Fechar modal de vídeo',
            'modal.closeImage': 'Fechar modal de imagem',
            'modal.prevImage': 'Imagem anterior',
            'modal.nextImage': 'Próxima imagem',
            'lang.selector': 'Idioma'
        },

        it: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'Domande frequenti',
            'faq.q1': 'Che cos’è SmarTok (Smart Tok)?',
            'faq.a1': "SmarTok — cercato anche come Smart Tok — è una piattaforma di video brevi per menti curiose stufe del doomscrolling. Mescola psicologia, curiosità quotidiane, storia, scienza e brevi racconti — tutto secondo 3 regole: di' la verità, insegna almeno una cosa e zero intrattenimento trash. Più un tutor IA, giochi mentali 1v1, articoli approfonditi e strumenti per la concentrazione.",
            'faq.q1b': "SmarTok è una scuola o un'enciclopedia?",
            'faq.a1b': "No. È per menti curiose che vogliono qualcosa di reale e che valga il loro tempo — non un'aula né un libro di testo. Grande o piccolo, ogni video segue le nostre 3 regole: verità, insegnare una cosa, zero spazzatura. Leggi di più in <a href=\"/smartpost/manifesto/\">The 3 Rules</a>.",
            'faq.q2': 'SmarTok è gratuito?',
            'faq.a2': 'Sì — SmarTok è gratuito da scaricare e usare su Android tramite Google Play, con membership per creator opzionali e vantaggi verificati per funzioni extra.',
            'faq.q3': 'Come aiuta SmarTok a smettere di doomscrollare?',
            'faq.a3': 'SmartFeed include filtri di durata Veloce, Normale e Profondo così ogni scorrimento è una lezione, e ScrollPulse aggiunge promemoria delicati, limiti di visione e pause consapevoli.',
            'faq.q4': 'Cosa sono SmartMentor e Brainy?',
            'faq.a4': 'Sono il tuo tutor AI integrato — SmartMentor spiega argomenti complessi in modo semplice e Brainy crea piani di studio personalizzati in base ai tuoi ritmi e obiettivi.',
            'faq.q5': 'Cos’è Smart Arcade?',
            'faq.a5': 'Smart Arcade offre oltre 100 giochi mentali e duelli 1v1 in tempo reale per allenare riflessi, memoria e logica.',
            'faq.q6': 'Dove posso scaricare SmarTok?',
            'faq.a6': 'SmarTok è su Google Play per Android, con accesso web su <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> e statistiche di focus in tempo reale su <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>.',
            'nav.features': 'Funzionalità',
            'nav.showcase': 'Showcase',
            'nav.videos': 'Ultimi Contenuti',
            'nav.about': 'Informazioni',
            'nav.store': 'Negozio',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'Gioca a SmarTokPlay: EduGames sul Web',
            'nav.getApp': "Ottieni l'App",
            'nav.scrollpulse': 'Test di concentrazione',
            'nav.toggleNav': 'Attiva/disattiva navigazione',
            'hero.titlePre': "Basta doomscrolling.",
            'hero.titleHighlight': "Trasforma il tempo sullo schermo in tempo per il cervello.",
            'hero.badge': "Anti Brain Rot · Video Educativi e Gaming",
            'hero.subtitle': "SmarTok è una casa di video brevi per menti curiose — psicologia, scienza, storia, verità quotidiane e parabole — retta da 3 regole: di' la verità, insegna almeno una cosa, zero intrattenimento trash. SmartFeed, SmartMentor e ScrollPulse mantengono ogni scorrimento onesto.",
            'hero.downloadBtn': 'Scarica su Google Play',
            'hero.exploreBtn': 'Esplora Funzionalità',
            'hero.scrollpulseBtn': 'Test di concentrazione 60s — ScrollPulse',
            'features.title': "Progettato per combattere il brain rot",
            'features.description': "Sei strumenti essenziali che sostituiscono lo scorrimento infinito con apprendimento reale — video, duelli, mentoring e allenamento della concentrazione.",
            'features.filter.title': "Filtro Educativo AI (Zero Brain Rot)",
            'features.filter.desc': "A differenza dei feed progettati per la distrazione infinita, la nostra moderazione e il nostro punteggio AI bloccano il brain rot e il rumore di scarso valore, così ogni video insegna qualcosa di reale.",
            'features.mentor.title': "SmartMentor — Compagno di Studio AI",
            'features.mentor.desc': "Un assistente di apprendimento intelligente integrato che aiuta studenti, insegnanti e menti curiose a capire i concetti, approfondire gli argomenti e trasformare la visione passiva in studio attivo.",
            'features.duels.title': "Giochi Educativi e Duelli 1v1",
            'features.duels.desc': "Giochi di studio interattivi integrati e duelli 1v1 in tempo reale — più la nostra app indipendente SmarTok Play: EduGames — che trasformano la conoscenza in competizione tra pari.",
            'features.scrollpulse.title': "Audit di Concentrazione ScrollPulse 60s",
            'features.scrollpulse.desc': "Un test di concentrazione di 60 secondi in 10 lingue che misura la tua capacità di attenzione e ti aiuta a rompere l’abitudine al doomscrolling.",
            'features.sparks.title': "Monetizzazione dei Creator — \"Sparks\" e Piani",
            'features.sparks.desc': "Un’economia dei creator equa con regali virtuali \"Sparks\", membership per creator, piani Student/Basic/Pro e badge verificati da 1,99 $/mese per educatori e studenti.",
            'features.learners.title': "Pensato per Studenti, Insegnanti e Appassionati",
            'features.learners.desc': "Microlezioni brevi, supporto multilingue e un ambiente senza distrazioni pensato per aule, autoapprendimento e menti curiose ovunque.",
            'showcase.title': "Showcase dell'App",
            'showcase.description': 'Sperimenta SmarTok attraverso gli occhi dei nostri creator. Scorri la galleria per vederla in azione.',
            'videos.title': 'Ultimi Contenuti',
            'videos.description': 'Guarda i video e i tutorial più recenti della community SmarTok.',
            'videos.comingSoon': 'Video in arrivo.',
            'videos.loadError': 'Impossibile caricare i video al momento.',
            'about.title': 'Informazioni su SmarTok',
            'about.text1': "Con sede a Tampa, in Florida, SmarTok esiste per combattere il brain rot digitale e il doomscrolling. Combiniamo video educativi brevi, l’assistente di studio SmartMentor, il filtraggio educativo AI e i duelli di studio 1v1 in un unico hub che rende utile il tempo sullo schermo.",
            'about.text2': "La nostra missione è semplice: ogni minuto su SmarTok dovrebbe insegnarti qualcosa di reale. Stiamo costruendo l’antidoto ai feed infiniti — una piattaforma dove studenti, insegnanti e appassionati di apprendimento scelgono di imparare invece di scorrere senza pensare.",
            'about.stats.feed': "Feed Educativo",
            'about.stats.languages': "Lingue",
            'about.stats.apps': "App Live",
            'footer.tagline': "Combattiamo il brain rot e il doomscrolling — video educativi, SmartMentor e duelli 1v1 per studenti, insegnanti e appassionati di apprendimento.",
            'footer.platform': 'Piattaforma',
            'footer.features': 'Funzionalità',
            'footer.showcase': 'Showcase',
            'footer.videos': 'Ultimi Contenuti',
            'footer.aboutUs': 'Su di Noi',
            'footer.getApp': "Ottieni l'App",
            'footer.googlePlay': 'Google Play Store',
            'footer.legal': 'Legale',
            'footer.privacy': 'Informativa sulla Privacy',
            'footer.copyright': '© 2026 SmarTok. Tutti i diritti riservati.',
            'footer.address': 'Tampa, Florida, USA',
            'footer.supportSmartok': 'Sostieni SmarTok',
            'webapp.exit': 'Torna al Sito Web',
            'webapp.exitAria': 'Esci dalla demo',
            'modal.closeVideo': 'Chiudi modal video',
            'modal.closeImage': 'Chiudi modal immagine',
            'modal.prevImage': 'Immagine precedente',
            'modal.nextImage': 'Immagine successiva',
            'lang.selector': 'Lingua'
        },

        ja: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'よくある質問',
            'faq.q1': 'SmarTok（Smart Tok）とは？',
            'faq.a1': "SmarTok（Smart Tokとしても検索されます）は、無限スクロールにうんざりした好奇心旺盛な人のためのショート動画プラットフォームです。心理学、日常の好奇心、歴史、科学、短い物語をミックス——すべて3つのルールのもとに：真実を語る、少なくとも一つ教える、ゴミのような娯楽ゼロ。さらにAIチューター、1対1の頭脳ゲーム、深掘り記事、集中ツールも。",
            'faq.q1b': "SmarTokは学校ですか、それとも百科事典ですか？",
            'faq.a1b': "いいえ。時間をかける価値のある本物を求める好奇心旺盛な人のためのものです——教室でも教科書でもありません。大きくても小さくても、すべての動画が私たちの3つのルールに従います：真実、一つ教える、ゴミゼロ。詳しくは<a href=\"/smartpost/manifesto/\">The 3 Rules</a>をご覧ください。",
            'faq.q2': 'SmarTokは無料ですか？',
            'faq.a2': 'はい — SmarTokはGoogle PlayでAndroid向けに無料でダウンロード・利用でき、オプションのクリエイターメンバーシップと認証済み特典で追加機能を利用できます。',
            'faq.q3': 'SmarTokはスクロール中毒をどう防ぎますか？',
            'faq.a3': 'SmartFeedにはQuick・Normal・Deepの長さフィルターがあり、毎回のスワイプがレッスンに。ScrollPulseは優しいリマインダー、視聴制限、マインドフルな休憩を追加します。',
            'faq.q4': 'SmartMentorとBrainyとは？',
            'faq.a4': '内蔵AIチューターです。SmartMentorが複雑なトピックを分かりやすく解説し、Brainyがあなたのペースと目標に合わせたカスタム学習プランを作成します。',
            'faq.q5': 'Smart Arcadeとは？',
            'faq.a5': 'Smart Arcadeは100以上の頭脳ゲームとリアルタイム1対1デュエルで、反射・記憶・論理を鍛えられます。',
            'faq.q6': 'SmarTokはどこでダウンロードできますか？',
            'faq.a6': 'SmarTokはAndroid向けにGoogle Playで配信。Webアクセスは<a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a>、ライブの集中統計は<a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>で。',
            'nav.features': '機能',
            'nav.showcase': 'ショーケース',
            'nav.videos': '最新コンテンツ',
            'nav.about': '概要',
            'nav.store': 'ストア',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'WebでSmarTokPlay: EduGamesをプレイ',
            'nav.getApp': 'アプリを入手',
            'nav.scrollpulse': '集中テスト',
            'nav.toggleNav': 'ナビゲーションを切り替え',
            'hero.titlePre': "無限スクロールはもうやめよう。",
            'hero.titleHighlight': "スクリーンタイムを、脳の時間に。",
            'hero.badge': "ブレインロット対策 · 教育動画＆ゲーム",
            'hero.subtitle': "SmarTokは好奇心旺盛な人のためのショート動画の家です——心理学、科学、歴史、日常の真実、そして寓話——3つのルールに支配されています：真実を語る、少なくとも一つ教える、ゴミのような娯楽ゼロ。SmartFeed、SmartMentor、ScrollPulseがすべてのスワイプを誠実に保ちます。",
            'hero.downloadBtn': 'Google Playでダウンロード',
            'hero.exploreBtn': '機能を探索',
            'hero.scrollpulseBtn': '60秒集中テスト — ScrollPulse',
            'features.title': "ブレインロットと戦うために作られました",
            'features.description': "無限スクロールを本当の学びに変える6つの中核ツール — 動画、デュエル、メンター、集中トレーニング。",
            'features.filter.title': "AI教育フィルター（ブレインロットゼロ）",
            'features.filter.desc': "無限の気晴らしのために設計されたフィードとは異なり、AIによるモデレーションとスコアリングがブレインロットや価値のないノイズをブロックし、すべての動画が本物の学びを届けます。",
            'features.mentor.title': "SmartMentor — AI学習コンパニオン",
            'features.mentor.desc': "内蔵のインテリジェント学習アシスタントが、学生、教師、好奇心旺盛な人々が概念を理解し、テーマを深掘りし、受動的な視聴を積極的な学習に変えるのをサポートします。",
            'features.duels.title': "教育ゲーム＆1対1デュエル",
            'features.duels.desc': "内蔵のインタラクティブ学習ゲームとリアルタイム1対1デュエル — さらに独立アプリ「SmarTok Play: EduGames」— が知識を仲間同士の競争に変えます。",
            'features.scrollpulse.title': "ScrollPulse 60秒集中度チェック",
            'features.scrollpulse.desc': "10言語対応の60秒集中テストが注意力を測定し、無限スクロールの習慣を断ち切るのに役立ちます。",
            'features.sparks.title': "クリエイター収益化 — 「Sparks」＆プラン",
            'features.sparks.desc': "バーチャルギフト「Sparks」、クリエイターメンバーシップ、Student/Basic/Proプラン、教育者と学生向け月額1.99ドルの認証バッジによる公平なクリエイター経済。",
            'features.learners.title': "学生・教師・学習者のために",
            'features.learners.desc': "短いマイクロレッスン、多言語サポート、教室・自習・あらゆる好奇心旺盛な人のための気が散らない環境。",
            'showcase.title': 'アプリショーケース',
            'showcase.description': 'クリエイターの目を通してSmarTokを体験。ギャラリーをスワイプして実際の動作を確認。',
            'videos.title': '最新コンテンツ',
            'videos.description': 'SmarTokコミュニティの最新動画とチュートリアルをご覧ください。',
            'videos.comingSoon': '動画は近日公開。',
            'videos.loadError': '現在動画を読み込めません。',
            'about.title': 'SmarTokについて',
            'about.text1': "フロリダ州タンパを拠点とするSmarTokは、デジタルのブレインロットと無限スクロールに立ち向かうために存在します。短い教育動画、SmartMentor学習アシスタント、AI教育フィルタリング、1対1学習デュエルを組み合わせ、スクリーンタイムを価値あるものにするハブを提供します。",
            'about.text2': "私たちのミッションはシンプルです：SmarTokで過ごすすべての時間が、あなたに本物の学びをもたらすこと。無限フィードへの対抗策 — 学生、教師、生涯学習者が、無思考のスクロールではなく学ぶことを選ぶプラットフォームを構築しています。",
            'about.stats.feed': "教育フィード",
            'about.stats.languages': "言語",
            'about.stats.apps': "ライブアプリ",
            'footer.tagline': "ブレインロットと無限スクロールに立ち向かう — 学生、教師、生涯学習者のための教育動画、SmartMentor、1対1デュエル。",
            'footer.platform': 'プラットフォーム',
            'footer.features': '機能',
            'footer.showcase': 'ショーケース',
            'footer.videos': '最新コンテンツ',
            'footer.aboutUs': '私たちについて',
            'footer.getApp': 'アプリを入手',
            'footer.googlePlay': 'Google Playストア',
            'footer.legal': '法的情報',
            'footer.privacy': 'プライバシーポリシー',
            'footer.copyright': '© 2026 SmarTok. All rights reserved.',
            'footer.address': 'フロリダ州タンパ、米国',
            'footer.supportSmartok': 'SmarTokを支援',
            'webapp.exit': 'ウェブサイトに戻る',
            'webapp.exitAria': 'デモを終了',
            'modal.closeVideo': '動画モーダルを閉じる',
            'modal.closeImage': '画像モーダルを閉じる',
            'modal.prevImage': '前の画像',
            'modal.nextImage': '次の画像',
            'lang.selector': '言語'
        },

        zh: {
            'nav.smartpost': 'SmartPost',
            'faq.title': '常见问题',
            'faq.q1': '什么是 SmarTok（Smart Tok）？',
            'faq.a1': "SmarTok（也可搜索为 Smart Tok）是一个面向厌倦无效刷屏的好奇者的短视频平台。它混合了心理学、日常好奇、历史、科学和短故事——一切都遵循 3 条规则：说真话，至少教会一件事，零垃圾娱乐。此外还有 AI 导师、1v1 脑力游戏、深度文章和专注工具。",
            'faq.q1b': "SmarTok 是学校还是百科全书？",
            'faq.a1b': "不是。它是为那些想要真实、值得花时间的好奇心而生的——不是教室，也不是教科书。无论长短，每个视频都遵循我们的 3 条规则：真实、教会一件事、零垃圾。了解更多请见 <a href=\"/smartpost/manifesto/\">The 3 Rules</a>。",
            'faq.q2': 'SmarTok 免费吗？',
            'faq.a2': '是的 — SmarTok 可在 Google Play 免费下载和使用 Android 版，另有可选的创作者会员和认证权益解锁额外功能。',
            'faq.q3': 'SmarTok 如何帮助戒掉无效刷屏？',
            'faq.a3': 'SmartFeed 提供快速、普通和深度时长筛选，让每次滑动都成为一堂课；ScrollPulse 则提供温和提醒、观看限制和正念休息。',
            'faq.q4': '什么是 SmartMentor 和 Brainy？',
            'faq.a4': '它们是你内置的 AI 导师：SmartMentor 用简单方式讲解复杂主题，Brainy 根据你的节奏和目标制定定制学习计划。',
            'faq.q5': '什么是 Smart Arcade？',
            'faq.a5': 'Smart Arcade 提供 100 多款益智游戏和实时 1v1 对战，训练反应、记忆和逻辑。',
            'faq.q6': '在哪里可以下载 SmarTok？',
            'faq.a6': 'SmarTok 可在 Google Play 下载 Android 版，网页访问 <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a>，实时专注统计见 <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>。',
            'nav.features': '功能',
            'nav.showcase': '展示',
            'nav.videos': '最新内容',
            'nav.about': '关于',
            'nav.store': '商店',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': '在网页上玩 SmarTokPlay: EduGames',
            'nav.getApp': '获取应用',
            'nav.scrollpulse': '专注力测试',
            'nav.toggleNav': '切换导航',
            'hero.titlePre': "别再无脑刷了。",
            'hero.titleHighlight': "把屏幕时间变成大脑时间。",
            'hero.badge': "抗脑腐 · 教育视频与游戏",
            'hero.subtitle': "SmarTok 是好奇者的短视频之家——心理学、科学、历史、日常真相与寓言——由 3 条规则主宰：说真话，至少教会一件事，零垃圾娱乐。SmartFeed、SmartMentor 与 ScrollPulse 让每一次滑动都保持诚实。",
            'hero.downloadBtn': '在Google Play下载',
            'hero.exploreBtn': '探索功能',
            'hero.scrollpulseBtn': '60秒专注力测试 — ScrollPulse',
            'features.title': "为对抗脑腐而生",
            'features.description': "六大核心工具，把无限下滑变成真正的学习——视频、对决、导师指导和专注力训练。",
            'features.filter.title': "AI纯教育过滤器（零脑腐）",
            'features.filter.desc': "与那些为无限分心而设计的信息流不同，我们的AI审核与评分过滤器会屏蔽脑腐和低价值噪音，让每个视频都传递真正的知识。",
            'features.mentor.title': "SmartMentor — AI学习伙伴",
            'features.mentor.desc': "内置的智能学习助手，帮助学生、教师和好奇的学习者理解概念、深入探讨主题，把被动观看变成主动学习。",
            'features.duels.title': "教育游戏与1v1对决",
            'features.duels.desc': "内置互动学习游戏与实时1v1对决——还有我们的独立应用SmarTok Play: EduGames——把知识变成同伴间的竞争。",
            'features.scrollpulse.title': "ScrollPulse 60秒专注力检测",
            'features.scrollpulse.desc': "一项支持10种语言的60秒专注力测试，衡量你的注意力并帮助你摆脱无脑刷的习惯。",
            'features.sparks.title': "创作者变现 — \"Sparks\"与套餐",
            'features.sparks.desc': "公平的创作者经济：虚拟\"Sparks\"礼物、创作者会员、Student/Basic/Pro套餐，以及面向教育者和学生的每月1.99美元认证徽章。",
            'features.learners.title': "为学生、教师与学习者打造",
            'features.learners.desc': "短小的微课程、多语言支持，以及为课堂、自学和各地好奇心打造的无干扰环境。",
            'showcase.title': '应用展示',
            'showcase.description': '通过创作者的视角体验SmarTok。滑动图库查看实际效果。',
            'videos.title': '最新内容',
            'videos.description': '观看SmarTok社区的最新视频和教程。',
            'videos.comingSoon': '视频即将推出。',
            'videos.loadError': '目前无法加载视频。',
            'about.title': '关于SmarTok',
            'about.text1': "SmarTok总部位于佛罗里达州坦帕，致力于对抗数字脑腐和无脑刷屏。我们将短篇教育视频、SmartMentor学习助手、AI教育过滤和1v1学习对决整合到一个枢纽中，让屏幕时间真正有价值。",
            'about.text2': "我们的使命很简单：在SmarTok上度过的每一分钟，都应该让你学到真正的东西。我们正在构建对抗无限信息流的解药——一个让学生、教师和终身学习者选择学习而非盲目刷屏的平台。",
            'about.stats.feed': "教育信息流",
            'about.stats.languages': "种语言",
            'about.stats.apps': "在线应用",
            'footer.tagline': "对抗脑腐与无脑刷屏——为学生、教师和终身学习者打造的教育视频、SmartMentor与1v1对决。",
            'footer.platform': '平台',
            'footer.features': '功能',
            'footer.showcase': '展示',
            'footer.videos': '最新内容',
            'footer.aboutUs': '关于我们',
            'footer.getApp': '获取应用',
            'footer.googlePlay': 'Google Play商店',
            'footer.legal': '法律',
            'footer.privacy': '隐私政策',
            'footer.copyright': '© 2026 SmarTok. 保留所有权利。',
            'footer.address': '美国佛罗里达州坦帕',
            'footer.supportSmartok': '支持 SmarTok',
            'webapp.exit': '返回网站',
            'webapp.exitAria': '退出演示',
            'modal.closeVideo': '关闭视频弹窗',
            'modal.closeImage': '关闭图片弹窗',
            'modal.prevImage': '上一张图片',
            'modal.nextImage': '下一张图片',
            'lang.selector': '语言'
        },

        ar: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'الأسئلة الشائعة',
            'faq.q1': 'ما هو SmarTok (Smart Tok)؟',
            'faq.a1': "SmarTok — الذي يُبحث عنه أيضًا باسم Smart Tok — منصة فيديوهات قصيرة للعقول الفضولية التي سئمت من التمرير اللانهائي. تمزج علم النفس والفضول اليومي والتاريخ والعلوم والقصص القصيرة — كل ذلك ضمن 3 قواعد: قل الحقيقة، علّم شيئاً واحداً على الأقل، وصفر ترفيه رخيص. بالإضافة إلى مدرس ذكاء اصطناعي وألعاب ذهنية 1 ضد 1 ومقالات معمقة وأدوات للتركيز.",
            'faq.q1b': "هل SmarTok مدرسة أم موسوعة؟",
            'faq.a1b': "لا. إنه للعقول الفضولية التي تريد شيئاً حقيقياً يستحق وقتها — ليس فصلاً دراسياً ولا كتاباً مدرسياً. كبيراً كان أم صغيراً، كل فيديو يتبع قواعدنا الثلاث: الحقيقة، تعليم شيء واحد، صفر نفايات. اقرأ المزيد في <a href=\"/smartpost/manifesto/\">The 3 Rules</a>.",
            'faq.q2': 'هل SmarTok مجاني؟',
            'faq.a2': 'نعم — SmarTok مجاني للتنزيل والاستخدام على Android عبر Google Play، مع عضويات منشئين اختيارية ومزايا موثقة لميزات إضافية.',
            'faq.q3': 'كيف يساعد SmarTok في التوقف عن التمرير اللانهائي؟',
            'faq.a3': 'يتضمن SmartFeed مرشحات طول سريع وعادي وعميق لجعل كل سحبة درسًا، ويضيف ScrollPulse تذكيرات لطيفة وحدود مشاهدة واستراحات واعية.',
            'faq.q4': 'ما هما SmartMentor وBrainy؟',
            'faq.a4': 'هما مدرسك بالذكاء الاصطناعي المدمج — يشرح SmartMentor المواضيع المعقدة ببساطة ويبني Brainy خطط دراسة مخصصة حول وتيرتك وأهدافك.',
            'faq.q5': 'ما هو Smart Arcade؟',
            'faq.a5': 'Smart Arcade يمنحك أكثر من 100 لعبة ذهنية ومبارزات 1 ضد 1 في الوقت الفعلي لتدريب ردود الأفعال والذاكرة والمنطق.',
            'faq.q6': 'أين يمكنني تنزيل SmarTok؟',
            'faq.a6': 'SmarTok متاح على Google Play لأجهزة Android، مع وصول ويب على <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> وإحصاءات تركيز مباشرة على <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a>.',
            'nav.features': 'الميزات',
            'nav.showcase': 'معرض',
            'nav.videos': 'أحدث المحتوى',
            'nav.about': 'حول',
            'nav.store': 'المتجر',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'العب SmarTokPlay: EduGames على الويب',
            'nav.getApp': 'احصل على التطبيق',
            'nav.scrollpulse': 'اختبار التركيز',
            'nav.toggleNav': 'تبديل التنقل',
            'hero.titlePre': "توقف عن التمرير اللانهائي.",
            'hero.titleHighlight': "حوّل وقت الشاشة إلى وقت للدماغ.",
            'hero.badge': "مضاد لتدهور الدماغ · فيديوهات تعليمية وألعاب",
            'hero.subtitle': "SmarTok بيت للفيديوهات القصيرة للعقول الفضولية — علم النفس والعلوم والتاريخ وحقائق الحياة اليومية والأمثال — تحكمه 3 قواعد: قل الحقيقة، علّم شيئاً واحداً على الأقل، صفر ترفيه رخيص. يحافظ SmartFeed وSmartMentor وScrollPulse على صدق كل سحبة.",
            'hero.downloadBtn': 'تحميل من Google Play',
            'hero.exploreBtn': 'استكشف الميزات',
            'hero.scrollpulseBtn': 'اختبار تركيز 60 ثانية — ScrollPulse',
            'features.title': "مصممة لمحاربة تدهور الدماغ",
            'features.description': "ست أدوات أساسية تستبدل التمرير اللانهائي بتعلم حقيقي — فيديوهات، ومباريات، وإرشاد، وتدريب على التركيز.",
            'features.filter.title': "فلتر تعليمي بالذكاء الاصطناعي (صفر تدهور دماغ)",
            'features.filter.desc': "على عكس الخلاصات المصممة للتشتت اللانهائي، تحظر إشرافاتنا وتقييماتنا بالذكاء الاصطناعي تدهور الدماغ والضوضاء عديمة القيمة، بحيث يعلّم كل فيديو شيئًا حقيقيًا.",
            'features.mentor.title': "SmartMentor — المرافق الدراسي بالذكاء الاصطناعي",
            'features.mentor.desc': "مساعد تعليمي ذكي مدمج يساعد الطلاب والمعلمين والعقول الفضولية على فهم المفاهيم والتعمق في المواضيع وتحويل المشاهدة السلبية إلى دراسة نشطة.",
            'features.duels.title': "ألعاب تعليمية ومباريات 1v1",
            'features.duels.desc': "ألعاب دراسية تفاعلية مدمجة ومباريات فردية في الوقت الفعلي — بالإضافة إلى تطبيقنا المستقل SmarTok Play: EduGames — تحول المعرفة إلى منافسة بين الأقران.",
            'features.scrollpulse.title': "تدقيق التركيز ScrollPulse 60 ثانية",
            'features.scrollpulse.desc': "اختبار تركيز مدته 60 ثانية متوفر بـ10 لغات يقيس مدى انتباهك ويساعدك على التخلص من عادة التمرير اللانهائي.",
            'features.sparks.title': "تحقيق الدخل للمبدعين — \"Sparks\" والباقات",
            'features.sparks.desc': "اقتصاد مبدعين عادل مع هدايا افتراضية \"Sparks\" وعضويات للمبدعين وباقات Student/Basic/Pro وشارات موثقة بـ1.99 دولار/شهر للمعلمين والطلاب.",
            'features.learners.title': "مصممة للطلاب والمعلمين والمتعلمين",
            'features.learners.desc': "دروس مصغرة قصيرة ودعم متعدد اللغات وبيئة خالية من المشتتات مصممة للفصول الدراسية والدراسة الذاتية والعقول الفضولية في كل مكان.",
            'showcase.title': 'معرض التطبيق',
            'showcase.description': 'اختبر SmarTok من خلال أعين مبدعينا. تصفح المعرض لرؤيته أثناء العمل.',
            'videos.title': 'أحدث المحتوى',
            'videos.description': 'شاهد أحدث الفيديوهات والدروس من مجتمع SmarTok.',
            'videos.comingSoon': 'فيديوهات قريباً.',
            'videos.loadError': 'تعذر تحميل الفيديوهات في الوقت الحالي.',
            'about.title': 'حول SmarTok',
            'about.text1': "يتخذ SmarTok مقره في تامبا بولاية فلوريدا، ويوجد لمحاربة تدهور الدماغ الرقمي والتمرير اللانهائي. نجمع بين الفيديوهات التعليمية قصيرة المدة، ومساعد الدراسة SmartMentor، والفلترة التعليمية بالذكاء الاصطناعي، ومباريات الدراسة الفردية في مركز واحد يجعل وقت الشاشة ذا قيمة.",
            'about.text2': "مهمتنا بسيطة: كل دقيقة تقضيها على SmarTok يجب أن تعلّمك شيئًا حقيقيًا. نحن نبني الترياق ضد الخلاصات اللانهائية — منصة يختار فيها الطلاب والمعلمون والمتعلمون مدى الحياة التعلم بدلًا من التمرير بلا تفكير.",
            'about.stats.feed': "خلاصة تعليمية",
            'about.stats.languages': "لغات",
            'about.stats.apps': "تطبيقات مباشرة",
            'footer.tagline': "نحارب تدهور الدماغ والتمرير اللانهائي — فيديوهات تعليمية وSmartMentor ومباريات فردية للطلاب والمعلمين والمتعلمين مدى الحياة.",
            'footer.platform': 'المنصة',
            'footer.features': 'الميزات',
            'footer.showcase': 'المعرض',
            'footer.videos': 'أحدث المحتوى',
            'footer.aboutUs': 'من نحن',
            'footer.getApp': 'احصل على التطبيق',
            'footer.googlePlay': 'متجر Google Play',
            'footer.legal': 'قانوني',
            'footer.privacy': 'سياسة الخصوصية',
            'footer.copyright': '© 2026 SmarTok. جميع الحقوق محفوظة.',
            'footer.address': 'تامبا، فلوريدا، الولايات المتحدة',
            'footer.supportSmartok': 'ادعم SmarTok',
            'webapp.exit': 'العودة إلى الموقع',
            'webapp.exitAria': 'إنهاء العرض التجريبي',
            'modal.closeVideo': 'إغلاق نافذة الفيديو',
            'modal.closeImage': 'إغلاق نافذة الصورة',
            'modal.prevImage': 'الصورة السابقة',
            'modal.nextImage': 'الصورة التالية',
            'lang.selector': 'اللغة'
        },

        hi: {
            'nav.smartpost': 'SmartPost',
            'faq.title': 'अक्सर पूछे जाने वाले प्रश्न',
            'faq.q1': 'SmarTok (Smart Tok) क्या है?',
            'faq.a1': "SmarTok — जिसे Smart Tok के रूप में भी खोजा जाता है — उन जिज्ञासु लोगों के लिए एक शॉर्ट वीडियो प्लेटफ़ॉर्म है जो डूमस्क्रॉलिंग से थक चुके हैं। इसमें मनोविज्ञान, रोज़मर्रा की जिज्ञासा, इतिहास, विज्ञान और छोटी कहानियाँ मिलती हैं — सब 3 नियमों के तहत: सच कहो, कम से कम एक चीज़ सिखाओ, ज़ीरो कचरा मनोरंजन। साथ ही AI ट्यूटर, 1v1 ब्रेन गेम्स, गहन लेख और फ़ोकस टूल्स भी।",
            'faq.q1b': "क्या SmarTok कोई स्कूल या विश्वकोश है?",
            'faq.a1b': "नहीं। यह उन जिज्ञासु मनों के लिए है जो कुछ असली और अपने समय के काबिल चाहते हैं — कोई कक्षा या पाठ्यपुस्तक नहीं। बड़ा हो या छोटा, हर वीडियो हमारे 3 नियमों का पालन करता है: सच, एक चीज़ सिखाना, ज़ीरो कचरा। और जानें <a href=\"/smartpost/manifesto/\">The 3 Rules</a> में।",
            'faq.q2': 'क्या SmarTok मुफ़्त है?',
            'faq.a2': 'हाँ — SmarTok Android पर Google Play से मुफ़्त डाउनलोड और इस्तेमाल किया जा सकता है, वैकल्पिक क्रिएटर मेंबरशिप और सत्यापित सुविधाओं के साथ।',
            'faq.q3': 'SmarTok डूमस्क्रॉलिंग रोकने में कैसे मदद करता है?',
            'faq.a3': 'SmartFeed में क्विक, नॉर्मल और डीप लंबाई फ़िल्टर हैं ताकि हर स्वाइप एक पाठ बने, और ScrollPulse में हल्के रिमाइंडर, देखने की सीमा और सचेत ब्रेक हैं।',
            'faq.q4': 'SmartMentor और Brainy क्या हैं?',
            'faq.a4': 'ये आपके बने-बनाए AI ट्यूटर हैं — SmartMentor जटिल विषयों को सरलता से समझाता है और Brainy आपकी गति और लक्ष्यों के अनुसार कस्टम अध्ययन योजनाएँ बनाता है।',
            'faq.q5': 'Smart Arcade क्या है?',
            'faq.a5': 'Smart Arcade में 100 से अधिक ब्रेन गेम्स और रियल-टाइम 1v1 द्वंद्व हैं जो रिफ़्लेक्स, मेमोरी और लॉजिक को प्रशिक्षित करते हैं।',
            'faq.q6': 'SmarTok कहाँ डाउनलोड कर सकते हैं?',
            'faq.a6': 'SmarTok Android के लिए Google Play पर उपलब्ध है, वेब एक्सेस <a href="https://smart.smartok.app" target="_blank" rel="noopener noreferrer">smart.smartok.app</a> पर और लाइव फ़ोकस आँकड़े <a href="https://pulse.smartok.app" target="_blank" rel="noopener noreferrer">pulse.smartok.app</a> पर।',
            'nav.features': 'विशेषताएँ',
            'nav.showcase': 'शोकेस',
            'nav.videos': 'नवीनतम सामग्री',
            'nav.about': 'परिचय',
            'nav.store': 'स्टोर',
            'smartokplay_btn': 'SmarTokPlay',
            'smartokplay_btn_title': 'वेब पर SmarTokPlay: EduGames खेलें',
            'nav.getApp': 'ऐप प्राप्त करें',
            'nav.scrollpulse': 'फ़ोकस टेस्ट',
            'nav.toggleNav': 'नेविगेशन टॉगल करें',
            'hero.titlePre': "डूमस्क्रॉलिंग बंद करो।",
            'hero.titleHighlight': "स्क्रीन टाइम को ब्रेन टाइम बनाओ।",
            'hero.badge': "एंटी ब्रेन रॉट · शैक्षिक वीडियो और गेमिंग",
            'hero.subtitle': "SmarTok जिज्ञासु लोगों का शॉर्ट वीडियो घर है — मनोविज्ञान, विज्ञान, इतिहास, रोज़मर्रा के सच और दृष्टांत — 3 नियमों से संचालित: सच कहो, कम से कम एक चीज़ सिखाओ, ज़ीरो कचरा मनोरंजन। SmartFeed, SmartMentor और ScrollPulse हर स्वाइप को ईमानदार रखते हैं।",
            'hero.downloadBtn': 'Google Play पर डाउनलोड करें',
            'hero.exploreBtn': 'विशेषताएँ देखें',
            'hero.scrollpulseBtn': '60 सेकंड फ़ोकस टेस्ट — ScrollPulse',
            'features.title': "ब्रेन रॉट से लड़ने के लिए निर्मित",
            'features.description': "छह मुख्य टूल जो अनंत स्क्रॉलिंग को असली सीखने में बदलते हैं — वीडियो, द्वंद्व, मेंटरशिप और फ़ोकस ट्रेनिंग।",
            'features.filter.title': "AI शुद्ध-शैक्षिक फ़िल्टर (ज़ीरो ब्रेन रॉट)",
            'features.filter.desc': "उन फ़ीड के विपरीत जो अनंत distraction के लिए बने हैं, हमारा AI मॉडरेशन और स्कोरिंग फ़िल्टर ब्रेन रॉट और कम-मूल्य शोर को ब्लॉक करता है ताकि हर वीडियो कुछ सच्चा सिखाए।",
            'features.mentor.title': "SmartMentor — AI अध्ययन साथी",
            'features.mentor.desc': "एक अंतर्निहित बुद्धिमान लर्निंग असिस्टेंट जो छात्रों, शिक्षकों और जिज्ञासु मन को अवधारणाएँ समझने, विषयों में गहराई से जाने और निष्क्रिय देखने को सक्रिय अध्ययन में बदलने में मदद करता है।",
            'features.duels.title': "शैक्षिक गेम और 1v1 द्वंद्व",
            'features.duels.desc': "अंतर्निहित इंटरैक्टिव स्टडी गेम और रियल-टाइम 1v1 द्वंद्व — साथ ही हमारा स्टैंडअलोन ऐप SmarTok Play: EduGames — जो ज्ञान को साथी-दर-साथी प्रतियोगिता में बदलते हैं।",
            'features.scrollpulse.title': "ScrollPulse 60 सेकंड फ़ोकस ऑडिट",
            'features.scrollpulse.desc': "10 भाषाओं में 60 सेकंड का फ़ोकस टेस्ट जो आपका ध्यान मापता है और डूमस्क्रॉलिंग की आदत तोड़ने में मदद करता है।",
            'features.sparks.title': "क्रिएटर मोनेटाइज़ेशन — \"Sparks\" और प्लान",
            'features.sparks.desc': "वर्चुअल \"Sparks\" उपहारों, क्रिएटर मेंबरशिप, Student/Basic/Pro प्लान और शिक्षकों व छात्रों के लिए $1.99/माह सत्यापित बैज के साथ एक निष्पक्ष क्रिएटर अर्थव्यवस्था।",
            'features.learners.title': "छात्रों, शिक्षकों और शिक्षार्थियों के लिए",
            'features.learners.desc': "छोटे माइक्रो-लेसन, बहुभाषी समर्थन और कक्षाओं, स्व-अध्ययन तथा हर जगह की जिज्ञासु सोच के लिए एक विकर्षण-मुक्त वातावरण।",
            'showcase.title': 'ऐप शोकेस',
            'showcase.description': 'हमारे रचनाकारों की आँखों से SmarTok का अनुभव करें। गैलरी के माध्यम से स्वाइप करें और इसे क्रिया में देखें।',
            'videos.title': 'नवीनतम सामग्री',
            'videos.description': 'SmarTok समुदाय के नवीनतम वीडियो और ट्यूटोरियल देखें।',
            'videos.comingSoon': 'वीडियो जल्द आ रहे हैं।',
            'videos.loadError': 'इस समय वीडियो लोड करने में असमर्थ।',
            'about.title': 'SmarTok के बारे में',
            'about.text1': "SmarTok फ्लोरिडा के टैम्पा में स्थित है और डिजिटल ब्रेन रॉट तथा डूमस्क्रॉलिंग से लड़ने के लिए बना है। हम शॉर्ट-फ़ॉर्म शैक्षिक वीडियो, SmartMentor अध्ययन सहायक, AI शैक्षिक फ़िल्टरिंग और 1v1 अध्ययन द्वंद्व को एक हब में जोड़ते हैं जो स्क्रीन टाइम को सार्थक बनाता है।",
            'about.text2': "हमारा मिशन सरल है: SmarTok पर बिताया गया हर मिनट आपको कुछ असली सिखाए। हम अनंत फ़ीड का प्रतिविष बनाते हैं — एक ऐसा प्लेटफ़ॉर्म जहाँ छात्र, शिक्षक और आजीवन शिक्षार्थी बिना सोचे स्क्रॉल करने के बजाय सीखना चुनते हैं।",
            'about.stats.feed': "शैक्षिक फ़ीड",
            'about.stats.languages': "भाषाएँ",
            'about.stats.apps': "लाइव ऐप्स",
            'footer.tagline': "ब्रेन रॉट और डूमस्क्रॉलिंग से लड़ते हुए — छात्रों, शिक्षकों और आजीवन शिक्षार्थियों के लिए शैक्षिक वीडियो, SmartMentor और 1v1 द्वंद्व।",
            'footer.platform': 'प्लेटफ़ॉर्म',
            'footer.features': 'विशेषताएँ',
            'footer.showcase': 'शोकेस',
            'footer.videos': 'नवीनतम सामग्री',
            'footer.aboutUs': 'हमारे बारे में',
            'footer.getApp': 'ऐप प्राप्त करें',
            'footer.googlePlay': 'Google Play स्टोर',
            'footer.legal': 'कानूनी',
            'footer.privacy': 'गोपनीयता नीति',
            'footer.copyright': '© 2026 SmarTok. सर्वाधिकार सुरक्षित।',
            'footer.address': 'ताम्पा, फ्लोरिडा, संयुक्त राज्य अमेरिका',
            'footer.supportSmartok': 'SmarTok का समर्थन करें',
            'webapp.exit': 'वेबसाइट पर वापस',
            'webapp.exitAria': 'डेमो से बाहर निकलें',
            'modal.closeVideo': 'वीडियो मॉडल बंद करें',
            'modal.closeImage': 'छवि मॉडल बंद करें',
            'modal.prevImage': 'पिछली छवि',
            'modal.nextImage': 'अगली छवि',
            'lang.selector': 'भाषा'
        }
    };

    var langNames = {
        en: 'English',
        es: 'Español',
        fr: 'Français',
        de: 'Deutsch',
        pt: 'Português',
        it: 'Italiano',
        ja: '日本語',
        zh: '中文',
        ar: 'العربية',
        hi: 'हिन्दी'
    };

    var langFlags = {
        en: '🇬🇧',
        es: '🇪🇸',
        fr: '🇫🇷',
        de: '🇩🇪',
        pt: '🇧🇷',
        it: '🇮🇹',
        ja: '🇯🇵',
        zh: '🇨🇳',
        ar: '🇸🇦',
        hi: '🇮🇳'
    };

    function detectLanguage() {
        var browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
        var primary = browserLang.split('-')[0];
        if (SUPPORTED_LANGS.indexOf(primary) !== -1) return primary;
        return 'en';
    }

    function getStoredLang() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function storeLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {}
    }

    function isRTL(lang) {
        return RTL_LANGS.indexOf(lang) !== -1;
    }

    function applyTranslations(lang) {
        var dict = translations[lang] || translations['en'];
        var fallback = translations['en'];

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            var text = dict[key] || fallback[key];
            // Missing key → keep the element's inline HTML text instead of
            // leaking the raw key into the UI.
            if (text) el.textContent = text;
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            var text = dict[key] || fallback[key];
            if (text) el.setAttribute('placeholder', text);
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-aria');
            var text = dict[key] || fallback[key];
            if (text) el.setAttribute('aria-label', text);
        });

        document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-title');
            var text = dict[key] || fallback[key];
            if (text) el.setAttribute('title', text);
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            var text = dict[key] || fallback[key];
            if (text) el.innerHTML = text;
        });

        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', isRTL(lang) ? 'rtl' : 'ltr');
    }

    function setLanguage(lang) {
        if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = 'en';
        currentLang = lang;
        storeLang(lang);
        applyTranslations(lang);
        updateSelectorActive(lang);
        document.dispatchEvent(new CustomEvent('smartok:languagechange', { detail: { lang: lang } }));
    }

    function getCurrentLang() {
        return currentLang;
    }

    function register(lang, dict) {
        if (!dict) return;
        if (!translations[lang]) translations[lang] = {};
        Object.keys(dict).forEach(function (k) { translations[lang][k] = dict[k]; });
        applyTranslations(currentLang);
    }

    function t(key) {
        var dict = translations[currentLang] || translations['en'];
        return dict[key] || translations['en'][key] || '';
    }

    function buildSelector() {
        var selector = document.getElementById('lang-selector');
        if (!selector) return;

        var dropdown = selector.querySelector('.lang-dropdown');
        if (!dropdown) return;

        dropdown.innerHTML = '';
        SUPPORTED_LANGS.forEach(function (code) {
            var item = document.createElement('button');
            item.className = 'lang-option';
            item.setAttribute('data-lang', code);
            item.innerHTML = '<span class="lang-flag">' + langFlags[code] + '</span><span class="lang-name">' + langNames[code] + '</span>';
            item.addEventListener('click', function () {
                setLanguage(code);
                selector.classList.remove('open');
            });
            dropdown.appendChild(item);
        });

        var trigger = selector.querySelector('.lang-trigger');
        if (trigger) {
            trigger.addEventListener('click', function (e) {
                e.stopPropagation();
                selector.classList.toggle('open');
            });
        }

        document.addEventListener('click', function (e) {
            if (!selector.contains(e.target)) {
                selector.classList.remove('open');
            }
        });
    }

    function updateSelectorActive(lang) {
        var selector = document.getElementById('lang-selector');
        if (!selector) return;

        var trigger = selector.querySelector('.lang-trigger');
        if (trigger) {
            trigger.innerHTML = '<span class="lang-flag">' + langFlags[lang] + '</span><span class="lang-current">' + langNames[lang] + '</span>';
        }

        selector.querySelectorAll('.lang-option').forEach(function (opt) {
            if (opt.getAttribute('data-lang') === lang) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });
    }

    function init() {
        var stored = getStoredLang();
        currentLang = stored && SUPPORTED_LANGS.indexOf(stored) !== -1 ? stored : detectLanguage();
        buildSelector();
        applyTranslations(currentLang);
        updateSelectorActive(currentLang);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    return {
        init: init,
        setLanguage: setLanguage,
        getCurrentLang: getCurrentLang,
        t: t,
        supportedLangs: SUPPORTED_LANGS,
        register: register
    };
})();
