document.documentElement.lang = 'en';
document.title = 'Laurence Kuzord | Web Developer Portfolio';
document.querySelector('meta[name="description"]')?.setAttribute('content', 'Web developer portfolio by Laurence Kuzord');

const translateText = (selector, value) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
};
const translateHtml = (selector, value) => {
  const element = document.querySelector(selector);
  if (element) element.innerHTML = value;
};

// Kept near the start so the essential contact links are translated even if a
// later, optional page section is unavailable.
const contactTranslations = document.querySelectorAll('.contact-cards p');
if (contactTranslations[4]) {
  contactTranslations[4].querySelector('strong').textContent = 'LinkedIn:';
  contactTranslations[4].querySelector('a').textContent = 'View my LinkedIn profile';
}
if (contactTranslations[5]) {
  contactTranslations[5].querySelector('strong').textContent = 'GitHub:';
  contactTranslations[5].querySelector('a').textContent = 'View my GitHub profile';
}
if (contactTranslations[6]) translateHtml('.contact-cards p:nth-child(7)', '<strong>Availability:</strong> Open to permanent, fixed-term, professional and freelance opportunities.');
if (contactTranslations[7]) translateHtml('.contact-cards p:nth-child(8)', '<strong>Location:</strong> France · remote or hybrid');

document.querySelectorAll('.topbar nav a').forEach((link, index) => {
  link.textContent = ['Home', 'About', 'Skills', 'Projects', 'Journey'][index];
});
translateHtml('.nav-cta', 'Contact me <span>↗</span>');
document.querySelector('.menu')?.setAttribute('aria-label', 'Open menu');
document.querySelectorAll('.logo[aria-label]').forEach((logo) => logo.setAttribute('aria-label', 'Laurence Talé Kuzord — home'));
translateHtml('.eyebrow', '<i></i> PERSONAL PORTFOLIO · 2026');
translateHtml('.hero h1', 'Imagination<br>gives <em>shape</em><br>to ideas.<br><em>Code brings<br>them to life.</em>');
translateHtml('.hero-desc', 'Full-stack web developer.<br>I build websites and applications, from front-end interfaces to back-end functionality.');
translateHtml('.hero-buttons .btn', 'Explore my projects <span>↗</span>');
translateHtml('.hero-buttons .under', 'Contact me <span>✉</span>');
translateText('.hero-foot span:first-child', 'SCROLL TO EXPLORE');
translateText('.side-label', 'DEVELOPMENT · DESIGN · DETAIL');
document.querySelector('.flower-stage')?.setAttribute('aria-label', 'Animated white lily illustration');
document.querySelector('.hero-portrait img')?.setAttribute('alt', 'Laurence Talé Kuzord');

translateText('.about .section-tag', '01  ABOUT');
translateHtml('.about h2', 'Digital,<br><em>with a touch</em><br>of emotion.');
translateText('.about-editorial-intro > p', 'I am passionate about creating digital solutions that combine thought, aesthetics and functionality. Curious, diligent and motivated, I want to put my skills to work on meaningful projects.');
translateHtml('.about-editorial-link', 'Let’s talk about your project <span>↗</span>');
translateText('.about-objectives small', 'My goals');
translateText('.about-objectives p', 'To learn, innovate and grow in a stimulating environment as part of a dynamic team.');
document.querySelector('.about-personal-portrait img')?.setAttribute('alt', 'Portrait of Laurence Talé Kuzord');
document.querySelector('.about-workspace img')?.setAttribute('alt', 'Laptop displaying code');
translateText('.body-copy p:not(.muted)', 'I create user-centred web experiences with a strong focus on code readability, performance and accessibility.');
translateText('.body-copy .muted', 'Based in France · Open to permanent, fixed-term and freelance opportunities.');
translateHtml('.body-copy .line-link', 'Let’s talk about your project <span>↗</span>');

translateText('.skills .section-tag', '02  SKILLS');
translateHtml('.skills .section-title h2', 'Thoughtful ideas.<br><em>Well-crafted experiences.</em>');
translateText('.skills .section-title p', 'The tools I use to imagine, design and build web experiences.');
document.querySelectorAll('.skill-card').forEach((card, index) => {
  const labels = [
    ['01 / INTERFACES', 'Front-end'],
    ['02 / SERVER', 'Back-end'],
    ['03 / DATA', 'Databases'],
    ['04 / DATA ACCESS', 'ORM'],
    ['05 / ENVIRONMENT', 'Tools'],
    ['06 / RELIABILITY', 'Testing & quality'],
  ];
  card.querySelector('small').textContent = labels[index][0];
  card.querySelector('h3').textContent = labels[index][1];
});

translateText('.projects .section-tag', '03  ALL PROJECTS');
translateHtml('.projects .section-title h2', 'All my projects,<br><em>explored in detail.</em>');
translateText('.projects .section-title p', 'An overview of my work, from interface design to digital experiences and 3D creations.');
translateText('.projects-intro', 'Projects designed with intention, for clear and useful digital experiences.');
document.querySelector('.project-list')?.setAttribute('aria-label', 'Selected projects');

const englishProjects = {
  'Tech Academy': {
    label: 'SHOWCASE WEBSITE · EDUCATION', title: 'Tech Academy',
    text: 'Showcase website for a centre introducing people to digital technologies, designed to present programmes, activities, news and contact details.',
    chips: ['Showcase website', 'Navigation', 'Responsive', 'UX'], link: 'Visit website'
  },
  'Gestionnaire de réservations': {
    label: 'WEB INTERFACE · RESPONSIVE', title: 'Booking Manager',
    text: 'An interface for browsing rooms and events, designed to make capacity, availability and booking information easy to understand.',
    chips: ['React', 'Interface', 'Responsive', 'UX']
  },
  'Studio Virtuel': {
    label: 'INTERNSHIP · FRONT-END', title: 'Virtual Studio',
    text: 'Contribution to a web interface with clear spaces, forms, exchanges and notifications, with a focus on ergonomics and user journeys.',
    chips: ['HTML', 'CSS', 'JavaScript', 'Accessibility', 'AI-assisted']
  },
  'Créations Blender': {
    label: '3D DESIGN · BLENDER', title: 'Blender Creations',
    text: 'This video showcases my 3D modelling work created with Blender.',
    chips: ['Blender', '3D modelling', 'Rendering', 'Animation']
  },
  'Memoria': {
    label: 'KNOWLEDGE APPLICATION', title: 'Memoria',
    text: 'A personal knowledge organisation application designed to sort information and make it easier to consult.',
    chips: ['Interface', 'Organisation', 'UX', 'Responsive']
  },
  'Portfolio professionnel': {
    label: 'SHOWCASE WEBSITE · RESPONSIVE', title: 'Professional Portfolio',
    text: 'A responsive showcase website presenting my profile, skills and projects, with light and dark themes, scroll animations and a user-centred structure.',
    chips: ['HTML', 'CSS', 'JavaScript', 'Accessibility']
  },
  'Landing Page': {
    label: 'LANDING PAGE · TRAINING', title: 'Landing Page',
    text: 'A responsive, dynamic landing page with a countdown, designed to be clear and suited to every screen.',
    chips: ['HTML', 'CSS', 'JavaScript', 'Responsive']
  },
  "Skoletoon's": {
    label: 'WEB APPLICATION · CULTURAL E-COMMERCE', title: "Skoletoon's",
    text: "An immersive Skoleom ecosystem web application combining fashion collections, a shop, editorial content, music and interactive experiences. Multilingual navigation and product journeys are designed to stay seamless on every screen.",
    link: 'Visit website'
  }
};
document.querySelectorAll('.project').forEach((project) => {
  const currentTitle = project.querySelector('h3')?.textContent.trim();
  const translation = englishProjects[currentTitle];
  if (!translation) return;
  project.querySelector('.project-text > small').textContent = translation.label;
  project.querySelector('h3').textContent = translation.title;
  project.querySelector('.project-text > p').textContent = translation.text;
  if (translation.chips) project.querySelector('.chips').innerHTML = translation.chips.map((chip) => `<b>${chip}</b>`).join('');
  const projectLink = project.querySelector('.line-link');
  if (projectLink && translation.link) projectLink.innerHTML = `${translation.link} <span>↗</span>`;
});
document.querySelectorAll('.project-art').forEach((art) => {
  if (art.querySelector('strong')?.textContent === 'TECH ACADEMY') art.querySelector('small').textContent = 'EDUCATION · DIGITAL';
  if (art.querySelector('strong')?.textContent === 'STUDIO') art.querySelector('small').textContent = 'WEB INTERFACE';
  if (art.querySelector('strong')?.textContent === 'PORTFOLIO') art.querySelector('small').textContent = 'DIGITAL IDENTITY';
});
document.querySelectorAll('.project-tools p').forEach((item, index) => {
  const labels = ['Interface', 'Media & experience', 'Quality'];
  item.querySelector('strong').textContent = labels[index];
});

translateText('.journey .section-tag', '04  JOURNEY');
translateHtml('.journey h2', 'A journey<br><em>in motion.</em>');
translateText('.journey-grid > div > p', 'Experiences, training and milestones that shape my professional journey.');
document.querySelector('.timeline > h3').textContent = 'Experience';
const timeline = document.querySelectorAll('.timeline article');
const journeyContent = [
  ['2025 — 2026', 'Web and Mobile Web Developer — Skoleom Platform Inc.', 'Work-study programme in Paris with Cloud Campus: designing websites and web applications, building modern responsive interfaces, using collaboration tools and contributing to project management.'],
  ['2025 — 2026', 'Internship — Front-end Web Development', 'Contributed to responsive interfaces, forms, accessibility and clear user journeys, including notifications and interface refinements.'],
  ['CURRENTLY', 'Portfolio and personal projects', 'Building practical projects to strengthen front-end delivery quality.'],
  ['SINCE MAY 2026', 'Application Designer and Developer training — Cloud Campus', 'Application designer and developer training programme.'],
  ['2025 — 2026', 'Web and Mobile Web Developer', 'Deepening web integration, JavaScript and project best practices.'],
  ['2022 — 2025', 'Tech Academy, Togo', 'Practical training in office software and programming fundamentals.'],
  ['2024 — 2025', 'Mathematics — University of Lomé', 'University studies in mathematics in Lomé, Togo.'],
  ['2023 — 2024', 'Scientific Baccalaureate', 'Lycée d’Agoè-Nyivé Centre, Togo.']
];
timeline.forEach((item, index) => {
  item.querySelector('small').textContent = journeyContent[index][0];
  item.querySelector('h4').textContent = journeyContent[index][1];
  item.querySelector('p').textContent = journeyContent[index][2];
});
translateText('.timeline .subhead', 'Education');

translateText('.contact .section-tag', '05  LET’S WRITE THE NEXT CHAPTER');
translateHtml('.contact h2', 'Let’s create something<br><em>remarkable together.</em>');
translateText('.contact-prompt', 'Are you looking for a web developer or would you like to collaborate on a project? Let’s talk.');
const nameInput = document.querySelector('.contact-form input[name="name"]');
const emailInput = document.querySelector('.contact-form input[name="email"]');
const messageInput = document.querySelector('.contact-form textarea');
if (nameInput) { nameInput.placeholder = 'Full name'; nameInput.setAttribute('aria-label', 'Full name'); }
if (emailInput) { emailInput.placeholder = 'Email address'; emailInput.setAttribute('aria-label', 'Email address'); }
if (messageInput) { messageInput.placeholder = 'Your message'; messageInput.setAttribute('aria-label', 'Your message'); }
document.querySelector('.contact-form input[name="_subject"]')?.setAttribute('value', 'New message from Laurence’s portfolio');
document.querySelector('.website-field label')?.childNodes[0]?.replaceWith('Website');
translateHtml('.contact-form button', 'Send <span>↗</span>');
const contactItems = document.querySelectorAll('.contact-cards p');
translateHtml(contactItems[0], '<strong>Resume (French):</strong> <a href="assets/document/CV_Laurence_Tale_Kuzord_Portfolio.pdf" download>Download my resume</a>');
translateHtml(contactItems[1], '<strong>Resume (English):</strong> <a href="assets/document/CV_Laurence_Tale_Kuzord_Portfolio_English.pdf" download>Download my resume</a>');
translateHtml(contactItems[2], '<strong>Cover letter (French):</strong> <a href="assets/document/Lettre_motivation_Laurence_KUZORD.docx.pdf" download>Download my cover letter</a>');
translateHtml(contactItems[3], '<strong>Cover letter (English):</strong> <a href="assets/document/Cover_Letter_Laurence_Tale_Kuzord_English.pdf" download>Download my cover letter</a>');
contactItems[4].querySelector('strong').textContent = 'LinkedIn:';
contactItems[4].querySelector('a').textContent = 'View my LinkedIn profile';
contactItems[5].querySelector('strong').textContent = 'GitHub:';
contactItems[5].querySelector('a').textContent = 'View my GitHub profile';
translateHtml(contactItems[6], '<strong>Availability:</strong> Open to permanent, fixed-term, professional and freelance opportunities.');
translateHtml(contactItems[7], '<strong>Location:</strong> France · remote or hybrid');
translateText('footer p', `© ${new Date().getFullYear()} Laurence Talé Kuzord · Made with intention.`);
