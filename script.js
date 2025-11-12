/*
=====================================================================
Funcionalidad principal del portafolio de Carli
- Manejo de temas oscuro / claro con localStorage
- Navegación accesible con menú hamburguesa y scroll suave
- Render dinámico de proyectos y filtros
- Animaciones en scroll, quiz interactivo, validaciones y traducciones
=====================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('a[href^="#"]');
    const projectsGrid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const quizForm = document.getElementById('readiness-quiz');
    const quizResult = document.getElementById('quiz-result');
    const faqItems = document.querySelectorAll('.faq-item');
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const currentYear = document.getElementById('current-year');
    const languageButtons = document.querySelectorAll('.language-btn');
    const textElements = document.querySelectorAll('[data-i18n]');
    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    const ariaLabelElements = document.querySelectorAll('[data-i18n-aria-label]');
    const metaElements = document.querySelectorAll('[data-i18n-meta]');

    const translations = {
        es: {
            pageTitle: "Carli | Desarrolladora Web para emprendedores",
            metaDescription: "Portafolio interactivo de Carli, desarrolladora web enfocada en crear sitios que generan confianza y resultados para emprendedores y pequeñas pymes.",
            logo: "Carli",
            navInicio: "Inicio",
            navParaQuien: "Para quién es",
            navProyectos: "Proyectos",
            navServicios: "Servicios",
            navProceso: "Proceso",
            navTestimonios: "Testimonios",
            navFAQ: "FAQ",
            navContacto: "Contacto",
            heroEyebrow: "Landing pages & sitios listos para convertir",
            heroTitle: "Tu negocio merece una web que trabaje por vos, incluso cuando dormís.",
            heroLead: "Diseño y desarrollo páginas web pensadas para emprendedores, freelancers y pequeñas pymes que necesitan más consultas, reservas y confianza online.",
            heroPrimaryCta: "Quiero mi web",
            heroSecondaryCta: "Ver proyectos",
            heroSocialProof: "Ya confiaron en mí proyectos de pastelerías, estudios creativos y consultoras independientes.",
            heroTag1: "Pastelería",
            heroTag2: "Coaching",
            heroTag3: "Educación",
            heroGlow: "Experiencias humanas, resultados medibles.",
            audienceTitle: "¿Es esta web para vos?",
            audienceSubtitle: "Una guía honesta para saber si este servicio encaja con tu negocio.",
            audienceYesTitle: "Es para vos si...",
            audienceYes1: "Vendés por Instagram o WhatsApp y querés profesionalizar tu presencia.",
            audienceYes2: "Preferís una web simple de mantener, sin depender de terceros.",
            audienceYes3: "Buscás más consultas, reservas o pedidos online.",
            audienceYes4: "Necesitás explicar claramente tus servicios y diferenciales.",
            audienceYes5: "Valorás la comunicación clara durante el proceso.",
            audienceNoTitle: "No es para vos si...",
            audienceNo1: "Querés un e-commerce gigante con cientos de productos.",
            audienceNo2: "Buscás algo sin personalización ni estrategia.",
            audienceNo3: "No contás con tiempo para participar de las revisiones.",
            aboutTitle: "Hola, soy Carli",
            aboutParagraph1: "Estudio Sistemas de Información y construyo sitios web a medida para emprendedores. Me encanta traducir ideas en experiencias digitales claras, con empatía y una comunicación que se siente humana y cercana.",
            aboutParagraph2: "Creo en acompañar a cada cliente desde la escucha hasta la implementación, explicando cada paso y asegurando que la web quede lista para cumplir sus objetivos.",
            workflowTitle: "Cómo trabajo",
            workflow1: "Escucha activa",
            workflow2: "Planificación juntos",
            workflow3: "Prototipo y feedback",
            workflow4: "Desarrollo claro",
            workflow5: "Entrega guiada",
            workflow6: "Ajustes finales",
            projectsTitle: "Proyectos que impulsan negocios reales",
            projectsSubtitle: "Cada web está pensada para una necesidad concreta. Filtrá para ver ejemplos según tu objetivo.",
            filterAll: "Todos",
            filterLanding: "Landing Pages",
            filterEducational: "Sitios educativos",
            filterGame: "Juegos web",
            projectsEmpty: "No hay proyectos en esta categoría por ahora, pero podemos crear uno a medida ;)",
            projectDemo: "Ver demo",
            projectCode: "Ver código",
            servicesTitle: "Servicios pensados para emprendedores",
            servicesSubtitle: "Elegí el enfoque que mejor acompañe tus objetivos actuales.",
            service1Title: "Landing pages enfocadas",
            service1Description: "Diseños creados para captar leads desde redes sociales.",
            service1Benefit: "+ Consultas directas desde Instagram",
            service2Title: "Webs responsivas",
            service2Description: "Experiencias rápidas y claras en celulares, tablets y desktop.",
            service2Benefit: "Tu negocio listo para ver desde el celu",
            service3Title: "Mejora de sitios existentes",
            service3Description: "Optimización de velocidad, contenido y estructura para que tu web vuelva a convertir.",
            service3Benefit: "+ Tiempo en tu agenda gracias a una web eficiente",
            service4Title: "Integraciones inteligentes",
            service4Description: "Automatización básica con herramientas de IA y chatbots sencillos.",
            service4Benefit: "Respuestas automáticas incluso fuera de horario",
            processTitle: "Así trabajamos juntos",
            processSubtitle: "Un proceso transparente, paso a paso, para que sepas qué esperar.",
            processStep1Title: "1. Conexión",
            processStep1Text: "Nos conocemos, revisamos objetivos y defino una propuesta honesta.",
            processStep2Title: "2. Ruta clara",
            processStep2Text: "Organizo la información y definimos el contenido imprescindible.",
            processStep3Title: "3. Prototipo comentado",
            processStep3Text: "Te muestro el diseño inicial y ajustamos juntas antes de desarrollar.",
            processStep4Title: "4. Desarrollo y pruebas",
            processStep4Text: "Programo la web, optimizo velocidad y reviso cada detalle.",
            processStep5Title: "5. Lanzamiento guiado",
            processStep5Text: "Publicamos la web y te entrego un mini manual para que puedas actualizarla.",
            whyTitle: "¿Por qué trabajar conmigo?",
            why1Title: "Formación técnica + visión humana",
            why1Text: "Combino mi carrera en Sistemas con proyectos reales que priorizan la experiencia del usuario.",
            why2Title: "Comunicación empática",
            why2Text: "Acompaño cada etapa con lenguaje claro y ejemplos, sin tecnicismos innecesarios.",
            why3Title: "Estrategia antes que adornos",
            why3Text: "No entrego solo una página bonita: diseño herramientas enfocadas en objetivos concretos.",
            why4Title: "Proceso colaborativo",
            why4Text: "Escucho tu visión, aporto ideas y construimos juntas para lograr impacto medible.",
            testimonialsTitle: "Testimonios reales",
            testimonialsSubtitle: "Comentarios de quienes ya transformaron su presencia online.",
            testimonial1Quote: "“Carli entendió mi negocio desde la primera llamada. La web nueva nos trajo reservas constantes para los talleres.”",
            testimonial1Author: "— Flor, fundadora de Pastelería Alma",
            testimonial2Quote: "“Trabajar con Carli fue como sumar una compañera al equipo. Nos guió en cada texto y la landing convirtió desde el día uno.”",
            testimonial2Author: "— Diego, consultor independiente",
            quizTitle: "¿Tu negocio está listo para tener web?",
            quizSubtitle: "Respondé el mini test y descubrí por dónde empezar.",
            quizQ1: "1. ¿Tenés claro qué servicio o producto querés destacar?",
            quizQ1Opt1: "Sí, está definido",
            quizQ1Opt2: "Tengo dos opciones pero puedo elegir",
            quizQ1Opt3: "Todavía no, necesito ordenar ideas",
            quizQ2: "2. ¿Cómo están tus contenidos?",
            quizQ2Opt1: "Listos: fotos, textos y testimonios",
            quizQ2Opt2: "Tengo algunos textos y fotos",
            quizQ2Opt3: "Casi nada preparado",
            quizQ3: "3. ¿Tenés objetivos claros para la web?",
            quizQ3Opt1: "Sí: reservas, consultas o ventas",
            quizQ3Opt2: "Más visibilidad, aún sin métricas",
            quizQ3Opt3: "No estoy segura todavía",
            quizQ4: "4. ¿Podés dedicar al menos 2 horas por semana al proyecto?",
            quizQ4Opt1: "Sí, me organizo",
            quizQ4Opt2: "Algunas semanas sí",
            quizQ4Opt3: "Se me complica mucho",
            quizSubmit: "Ver resultado",
            quizResultIncomplete: "Seleccioná una opción en cada pregunta para ver tu resultado.",
            quizResultHigh: "¡Tu negocio está listo! Agendemos una llamada y llevemos tu web al próximo nivel.",
            quizResultMedium: "Estamos cerca. Organicemos contenidos y objetivos para asegurar una web efectiva.",
            quizResultLow: "No te preocupes, puedo ayudarte a ordenar ideas y preparar todo para tu web.",
            leadTitle: "Checklist gratis: 5 pasos para preparar tu negocio",
            leadSubtitle: "Descargá la guía y empezá a ordenar contenidos, fotos y objetivos antes de diseñar tu web.",
            leadNameLabel: "Nombre",
            leadEmailLabel: "Email",
            leadButton: "Quiero la checklist",
            leadNamePlaceholder: "Tu nombre",
            leadEmailPlaceholder: "hola@tuemprendimiento.com",
            faqTitle: "Preguntas frecuentes",
            faqSubtitle: "Lo que más consultan emprendedores y pymes antes de trabajar conmigo.",
            faq1Question: "¿Cuánto tardamos en tener la web lista?",
            faq1Answer: "Dependiendo del alcance, entre 3 y 6 semanas. Planificamos juntas cada hito y agendamos las revisiones para avanzar sin sorpresas.",
            faq2Question: "¿Necesito tener hosting y dominio?",
            faq2Answer: "Si ya tenés dominio y hosting, los usamos. Si no, te asesoro para elegir opciones accesibles y me ocupo de configurarlo con vos.",
            faq3Question: "¿Podré actualizar la web sola?",
            faq3Answer: "Sí, te entrego un mini manual y una sesión grabada donde te muestro cómo editar textos, imágenes o sumar secciones nuevas.",
            faq4Question: "¿Trabajás con presupuestos ajustados?",
            faq4Answer: "Diseño propuestas modulares para que inviertas según tu momento. Siempre priorizamos lo esencial para empezar a convertir.",
            contactTitle: "Charlemos sobre tu web",
            contactSubtitle: "Contame qué necesitás y agendamos una llamada corta para definir próximos pasos.",
            contactWhatsApp: "Escribime por WhatsApp",
            contactNameLabel: "Nombre",
            contactEmailLabel: "Email",
            contactMessageLabel: "Mensaje",
            contactSubmit: "Enviar mensaje",
            contactNamePlaceholder: "Tu nombre",
            contactEmailPlaceholder: "tu@email.com",
            contactMessagePlaceholder: "Contame sobre tu proyecto",
            contactErrorName: "Por favor, contame tu nombre para saber cómo dirigirme.",
            contactErrorEmail: "Necesito un email válido para responderte 🙂",
            contactErrorMessage: "Sumá un mensaje con al menos 10 caracteres para entender tu necesidad.",
            contactSuccess: "¡Mensaje enviado! Te respondo dentro de las próximas 24 horas.",
            footerText: "Carli. Diseñado para emprendedores que quieren webs con propósito.",
            backToTop: "Volver arriba",
            languageToggleLabel: "Seleccionar idioma",
            languageEs: "ES",
            languageEn: "EN",
            languageEsLabel: "Seleccionar español",
            languageEnLabel: "Seleccionar inglés",
            themeToggleAria: "Cambiar modo de color",
            themeDarkLabel: "Modo oscuro",
            themeLightLabel: "Modo claro",
            navToggleOpen: "Abrir menú",
            navToggleClose: "Cerrar menú",
            mainNavLabel: "Navegación principal",
            heroTagsLabel: "Tipos de proyectos",
            filterLabel: "Filtrar proyectos"
        },
        en: {
            pageTitle: "Carli | Web developer for entrepreneurs",
            metaDescription: "Interactive portfolio by Carli, a web developer focused on building trust-worthy, results-driven sites for entrepreneurs and small businesses.",
            logo: "Carli",
            navInicio: "Home",
            navParaQuien: "Who it's for",
            navProyectos: "Projects",
            navServicios: "Services",
            navProceso: "Process",
            navTestimonios: "Testimonials",
            navFAQ: "FAQ",
            navContacto: "Contact",
            heroEyebrow: "Landing pages & sites built to convert",
            heroTitle: "Your business deserves a website that works while you sleep.",
            heroLead: "I design and build websites for entrepreneurs, freelancers, and small businesses that need more inquiries, bookings, and trust online.",
            heroPrimaryCta: "I want my site",
            heroSecondaryCta: "See projects",
            heroSocialProof: "Bakeries, creative studios, and independent consultants already trust my work.",
            heroTag1: "Bakery",
            heroTag2: "Coaching",
            heroTag3: "Education",
            heroGlow: "Human experiences, measurable results.",
            audienceTitle: "Is this website for you?",
            audienceSubtitle: "An honest guide to know if this service fits your business.",
            audienceYesTitle: "It's for you if...",
            audienceYes1: "You sell through Instagram or WhatsApp and want to look more professional.",
            audienceYes2: "You prefer a site that's easy to maintain without depending on others.",
            audienceYes3: "You want more inquiries, bookings, or online orders.",
            audienceYes4: "You need to clearly explain your services and differentiators.",
            audienceYes5: "You value clear communication throughout the process.",
            audienceNoTitle: "It's not for you if...",
            audienceNo1: "You're looking for a massive e-commerce with hundreds of products.",
            audienceNo2: "You expect something without personalization or strategy.",
            audienceNo3: "You can't set aside time for feedback rounds.",
            aboutTitle: "Hi, I'm Carli",
            aboutParagraph1: "I study Information Systems and build tailored websites for entrepreneurs. I love turning ideas into clear digital experiences with empathy and a human, friendly tone.",
            aboutParagraph2: "I believe in guiding every client from discovery to implementation, explaining each step and ensuring the site is ready to achieve its goals.",
            workflowTitle: "How I work",
            workflow1: "Active listening",
            workflow2: "Planning together",
            workflow3: "Prototype & feedback",
            workflow4: "Clear development",
            workflow5: "Guided handoff",
            workflow6: "Final adjustments",
            projectsTitle: "Projects that boost real businesses",
            projectsSubtitle: "Each website is built for a concrete need. Filter to find examples that match your goal.",
            filterAll: "All",
            filterLanding: "Landing pages",
            filterEducational: "Educational sites",
            filterGame: "Web games",
            projectsEmpty: "There are no projects in this category yet, but we can craft one just for you ;)",
            projectDemo: "See live",
            projectCode: "View code",
            servicesTitle: "Services designed for entrepreneurs",
            servicesSubtitle: "Choose the focus that best supports your current goals.",
            service1Title: "Focused landing pages",
            service1Description: "Designs built to capture leads from social media.",
            service1Benefit: "+ Inquiries straight from Instagram",
            service2Title: "Responsive websites",
            service2Description: "Fast, clear experiences on phones, tablets, and desktops.",
            service2Benefit: "Your business ready to browse on mobile",
            service3Title: "Website refresh",
            service3Description: "Speed, content, and structure optimization so your site converts again.",
            service3Benefit: "+ Time back thanks to an efficient site",
            service4Title: "Smart integrations",
            service4Description: "Basic automation with AI tools and simple chatbots.",
            service4Benefit: "Automated replies even after hours",
            processTitle: "How we work together",
            processSubtitle: "A transparent step-by-step process so you always know what's next.",
            processStep1Title: "1. Connection",
            processStep1Text: "We get to know each other, review goals, and I craft an honest proposal.",
            processStep2Title: "2. Clear roadmap",
            processStep2Text: "I organize the information and we define the essential content.",
            processStep3Title: "3. Discussed prototype",
            processStep3Text: "I show you the first design and we adjust together before development.",
            processStep4Title: "4. Development & testing",
            processStep4Text: "I build the site, optimize speed, and review every detail.",
            processStep5Title: "5. Guided launch",
            processStep5Text: "We publish the site and I hand over a mini guide so you can update it.",
            whyTitle: "Why work with me?",
            why1Title: "Technical background + human approach",
            why1Text: "I combine my Systems degree with real projects that prioritize user experience.",
            why2Title: "Empathetic communication",
            why2Text: "I support every stage with clear language and examples—no unnecessary jargon.",
            why3Title: "Strategy over decoration",
            why3Text: "I deliver more than a pretty page: we build a tool focused on concrete goals.",
            why4Title: "Collaborative process",
            why4Text: "I listen to your vision, share ideas, and co-create to achieve measurable impact.",
            testimonialsTitle: "Real testimonials",
            testimonialsSubtitle: "Feedback from people who already transformed their online presence.",
            testimonial1Quote: "“Carli understood my business from the first call. The new site keeps workshop bookings coming in consistently.”",
            testimonial1Author: "— Flor, founder of Alma Bakery",
            testimonial2Quote: "“Working with Carli felt like adding a teammate. She guided every copy and the landing converted from day one.”",
            testimonial2Author: "— Diego, independent consultant",
            quizTitle: "Is your business ready for a website?",
            quizSubtitle: "Take the mini quiz and find out where to start.",
            quizQ1: "1. Do you know which service or product you want to highlight?",
            quizQ1Opt1: "Yes, it's defined",
            quizQ1Opt2: "I have two options but can choose",
            quizQ1Opt3: "Not yet, I need to organize ideas",
            quizQ2: "2. How ready is your content?",
            quizQ2Opt1: "Ready: photos, copy, and testimonials",
            quizQ2Opt2: "I have some copy and photos",
            quizQ2Opt3: "Almost nothing prepared",
            quizQ3: "3. Do you have clear goals for the site?",
            quizQ3Opt1: "Yes: bookings, inquiries, or sales",
            quizQ3Opt2: "More visibility, still without metrics",
            quizQ3Opt3: "Not sure yet",
            quizQ4: "4. Can you dedicate at least 2 hours per week to the project?",
            quizQ4Opt1: "Yes, I can make time",
            quizQ4Opt2: "Some weeks I can",
            quizQ4Opt3: "It's really hard for me",
            quizSubmit: "See result",
            quizResultIncomplete: "Choose an option in each question to see your result.",
            quizResultHigh: "Your business is ready! Let's schedule a call and take your site to the next level.",
            quizResultMedium: "We're close. Let's organize content and goals to ensure an effective site.",
            quizResultLow: "No worries, I can help you organize ideas and get everything ready for your site.",
            leadTitle: "Free checklist: 5 steps to prep your business",
            leadSubtitle: "Download the guide and start organizing content, photos, and goals before building your site.",
            leadNameLabel: "Name",
            leadEmailLabel: "Email",
            leadButton: "Send me the checklist",
            leadNamePlaceholder: "Your name",
            leadEmailPlaceholder: "hello@yourbusiness.com",
            faqTitle: "Frequently asked questions",
            faqSubtitle: "What entrepreneurs and small businesses ask before working with me.",
            faq1Question: "How long does it take to launch the website?",
            faq1Answer: "Depending on the scope, between 3 and 6 weeks. We plan each milestone together and schedule reviews so there are no surprises.",
            faq2Question: "Do I need hosting and a domain?",
            faq2Answer: "If you already have a domain and hosting, we'll use them. If not, I'll help you choose affordable options and configure everything with you.",
            faq3Question: "Will I be able to update the site on my own?",
            faq3Answer: "Yes, I deliver a mini guide and a recorded session showing how to edit copy, images, or add new sections.",
            faq4Question: "Do you work with tight budgets?",
            faq4Answer: "I design modular proposals so you can invest based on your current stage. We always prioritize what's essential to start converting.",
            contactTitle: "Let's talk about your website",
            contactSubtitle: "Tell me what you need and we'll book a quick call to define next steps.",
            contactWhatsApp: "Message me on WhatsApp",
            contactNameLabel: "Name",
            contactEmailLabel: "Email",
            contactMessageLabel: "Message",
            contactSubmit: "Send message",
            contactNamePlaceholder: "Your name",
            contactEmailPlaceholder: "you@email.com",
            contactMessagePlaceholder: "Tell me about your project",
            contactErrorName: "Please share your name so I know how to address you.",
            contactErrorEmail: "I need a valid email to reply to you 🙂",
            contactErrorMessage: "Add a message with at least 10 characters so I can understand what you need.",
            contactSuccess: "Message sent! I'll get back to you within 24 hours.",
            footerText: "Carli. Built for entrepreneurs who want purposeful websites.",
            backToTop: "Back to top",
            languageToggleLabel: "Select language",
            languageEs: "ES",
            languageEn: "EN",
            languageEsLabel: "Switch to Spanish",
            languageEnLabel: "Switch to English",
            themeToggleAria: "Change color mode",
            themeDarkLabel: "Dark mode",
            themeLightLabel: "Light mode",
            navToggleOpen: "Open menu",
            navToggleClose: "Close menu",
            mainNavLabel: "Main navigation",
            heroTagsLabel: "Project types",
            filterLabel: "Filter projects"
        }
    };

    const projectsData = {
        es: [
            {
                title: "Landing para pastelería artesanal",
                description: "Aumentó un 45% las reservas de talleres y pedidos especiales.",
                technologies: ["HTML", "CSS", "JavaScript"],
                demo: "#",
                repo: "#",
                type: "landing"
            },
            {
                title: "Sitio educativo para clases online",
                description: "Organiza módulos, videos y agendas en un solo lugar fácil de usar.",
                technologies: ["HTML", "CSS Grid", "Vanilla JS"],
                demo: "#",
                repo: "#",
                type: "educational"
            },
            {
                title: "Landing para consultora boutique",
                description: "Generó más reuniones con nuevas alianzas estratégicas.",
                technologies: ["HTML", "SCSS", "GSAP"],
                demo: "#",
                repo: "#",
                type: "landing"
            },
            {
                title: "Mini juego de memoria para eventos",
                description: "Diseñado para captar leads en ferias y activar la marca.",
                technologies: ["JavaScript", "Canvas", "CSS"],
                demo: "#",
                repo: "#",
                type: "game"
            },
            {
                title: "Micrositio para workshop creativo",
                description: "Simplifica la inscripción y comparte contenido exclusivo post-evento.",
                technologies: ["HTML", "Tailwind CSS", "API Formspree"],
                demo: "#",
                repo: "#",
                type: "landing"
            },
            {
                title: "Portal educativo para ONG",
                description: "Permite acceder a guías y recursos descargables con foco en claridad.",
                technologies: ["HTML", "CSS Modules", "JavaScript"],
                demo: "#",
                repo: "#",
                type: "educational"
            }
        ],
        en: [
            {
                title: "Landing page for artisan bakery",
                description: "Increased workshop bookings and special orders by 45%.",
                technologies: ["HTML", "CSS", "JavaScript"],
                demo: "#",
                repo: "#",
                type: "landing"
            },
            {
                title: "Educational site for online classes",
                description: "Keeps modules, videos, and schedules together in an easy-to-use space.",
                technologies: ["HTML", "CSS Grid", "Vanilla JS"],
                demo: "#",
                repo: "#",
                type: "educational"
            },
            {
                title: "Landing for boutique consultancy",
                description: "Generated more meetings with new strategic partnerships.",
                technologies: ["HTML", "SCSS", "GSAP"],
                demo: "#",
                repo: "#",
                type: "landing"
            },
            {
                title: "Memory mini-game for events",
                description: "Created to capture leads at fairs and activate the brand.",
                technologies: ["JavaScript", "Canvas", "CSS"],
                demo: "#",
                repo: "#",
                type: "game"
            },
            {
                title: "Microsite for creative workshop",
                description: "Simplifies registration and shares exclusive content after the event.",
                technologies: ["HTML", "Tailwind CSS", "API Formspree"],
                demo: "#",
                repo: "#",
                type: "landing"
            },
            {
                title: "Educational portal for NGO",
                description: "Offers clear access to guides and downloadable resources.",
                technologies: ["HTML", "CSS Modules", "JavaScript"],
                demo: "#",
                repo: "#",
                type: "educational"
            }
        ]
    };

    let currentLanguage = localStorage.getItem('carli-language') || 'es';
    let currentProjectFilter = 'all';

    const storedTheme = localStorage.getItem('carli-theme');
    if (storedTheme) {
        root.setAttribute('data-theme', storedTheme);
    } else {
        const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
        root.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = root.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('carli-theme', newTheme);
            updateThemeLabel(newTheme);
        });
    }

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
            updateNavToggleLabel(isOpen);
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#') && targetId.length > 1) {
                event.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    mainNav.classList.remove('open');
                    if (navToggle) {
                        navToggle.setAttribute('aria-expanded', 'false');
                        updateNavToggleLabel(false);
                    }
                }
            }
        });
    });

    const animatedSections = document.querySelectorAll('[data-animate]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    animatedSections.forEach(section => observer.observe(section));

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentProjectFilter = button.dataset.filter || 'all';
            renderProjects(currentProjectFilter);
        });
    });

    if (quizForm && quizResult) {
        quizForm.addEventListener('submit', (event) => {
            event.preventDefault();
            let totalScore = 0;
            const answers = new FormData(quizForm);

            for (let i = 1; i <= 4; i += 1) {
                const value = answers.get(`q${i}`);
                if (value === null) {
                    quizResult.textContent = translations[currentLanguage].quizResultIncomplete;
                    return;
                }
                totalScore += Number(value);
            }

            if (totalScore >= 6) {
                quizResult.textContent = translations[currentLanguage].quizResultHigh;
            } else if (totalScore >= 3) {
                quizResult.textContent = translations[currentLanguage].quizResultMedium;
            } else {
                quizResult.textContent = translations[currentLanguage].quizResultLow;
            }
        });
    }

    faqItems.forEach(item => {
        const questionButton = item.querySelector('.faq-question');
        questionButton.addEventListener('click', () => {
            const isOpen = item.classList.toggle('open');
            questionButton.setAttribute('aria-expanded', isOpen);
        });
    });

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const message = contactForm.message.value.trim();

            if (!name || name.length < 2) {
                showFormFeedback(translations[currentLanguage].contactErrorName, 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showFormFeedback(translations[currentLanguage].contactErrorEmail, 'error');
                return;
            }

            if (!message || message.length < 10) {
                showFormFeedback(translations[currentLanguage].contactErrorMessage, 'error');
                return;
            }

            showFormFeedback(translations[currentLanguage].contactSuccess, 'success');
            contactForm.reset();
        });
    }

    languageButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedLanguage = button.dataset.lang;
            if (selectedLanguage && selectedLanguage !== currentLanguage) {
                setLanguage(selectedLanguage);
            }
        });
    });

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    setLanguage(currentLanguage);

    function setLanguage(language) {
        currentLanguage = language;
        localStorage.setItem('carli-language', language);
        root.setAttribute('lang', language);
        updateLanguageToggleState(language);
        applyTranslations(language);
        renderProjects(currentProjectFilter);
        updateNavToggleLabel(mainNav.classList.contains('open'));
        updateThemeLabel(root.getAttribute('data-theme') || 'dark');
    }

    function applyTranslations(language) {
        textElements.forEach(element => {
            if (element.tagName === 'TITLE') {
                return;
            }
            const key = element.dataset.i18n;
            if (!key) {
                return;
            }
            const translation = translations[language][key];
            if (translation !== undefined) {
                element.textContent = translation;
            }
        });

        placeholderElements.forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            if (!key) {
                return;
            }
            const translation = translations[language][key];
            if (translation !== undefined) {
                element.setAttribute('placeholder', translation);
            }
        });

        ariaLabelElements.forEach(element => {
            const key = element.dataset.i18nAriaLabel;
            if (!key) {
                return;
            }
            if (element === navToggle) {
                return;
            }
            const translation = translations[language][key];
            if (translation !== undefined) {
                element.setAttribute('aria-label', translation);
            }
        });

        metaElements.forEach(element => {
            const key = element.dataset.i18nMeta;
            if (!key) {
                return;
            }
            const translation = translations[language][key];
            if (translation !== undefined) {
                element.setAttribute('content', translation);
            }
        });

        document.title = translations[language].pageTitle;
    }

    function updateLanguageToggleState(language) {
        languageButtons.forEach(button => {
            const isActive = button.dataset.lang === language;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
    }

    function renderProjects(filter = 'all') {
        if (!projectsGrid) {
            return;
        }

        projectsGrid.innerHTML = '';
        const projects = projectsData[currentLanguage] || [];
        const filtered = filter === 'all' ? projects : projects.filter(project => project.type === filter);

        if (!filtered.length) {
            projectsGrid.innerHTML = `<p>${translations[currentLanguage].projectsEmpty}</p>`;
            return;
        }

        filtered.forEach(project => {
            const card = document.createElement('article');
            card.className = 'project-card';
            card.setAttribute('tabindex', '0');
            card.innerHTML = `
                <div>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                </div>
                <div class="project-tags">
                    ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                <div class="project-actions">
                    <a class="btn btn-secondary" href="${project.demo}" target="_blank" rel="noreferrer">${translations[currentLanguage].projectDemo}</a>
                    <a class="btn btn-secondary" href="${project.repo}" target="_blank" rel="noreferrer">${translations[currentLanguage].projectCode}</a>
                </div>
            `;
            projectsGrid.appendChild(card);
        });
    }

    function updateThemeLabel(theme) {
        if (!themeToggle) {
            return;
        }
        const label = themeToggle.querySelector('.theme-label');
        if (!label) {
            return;
        }
        const key = theme === 'dark' ? 'themeDarkLabel' : 'themeLightLabel';
        label.textContent = translations[currentLanguage][key];
        themeToggle.setAttribute('aria-label', translations[currentLanguage].themeToggleAria);
    }

    function updateNavToggleLabel(isOpen) {
        if (!navToggle) {
            return;
        }
        const key = isOpen ? 'navToggleClose' : 'navToggleOpen';
        navToggle.setAttribute('aria-label', translations[currentLanguage][key]);
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormFeedback(message, status) {
        formFeedback.textContent = message;
        formFeedback.classList.remove('error', 'success');
        formFeedback.classList.add(status);
    }
});