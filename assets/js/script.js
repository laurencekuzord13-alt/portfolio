// Remplis les informations de ton portfolio dans content.js.
// Animations d'apparition au scroll (sans bibliothèque externe).
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
// La vidéo reste en pause au départ et s'arrête hors de l'écran.
const projectVideoObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) target.pause();
  });
}, { rootMargin: '200px' });
document.querySelectorAll('.project-video video').forEach(video => {
  // Charge l'image de la vidéo sur mobile sans déclencher sa lecture.
  video.preload = 'auto';
  video.autoplay = false;
  video.load();
  projectVideoObserver.observe(video);
});

const videoLabels = document.documentElement.lang === 'en'
  ? { play: 'Play video', pause: 'Pause video', playText: 'Play', pauseText: 'Pause' }
  : { play: 'Lire la vidéo', pause: 'Mettre la vidéo en pause', playText: 'Lire', pauseText: 'Pause' };
const setupVideoToggle = (container) => {
  const video = container.querySelector('video');
  if (!video) return;
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  let button = container.querySelector('.video-toggle');
  if (!button) {
    button = document.createElement('button');
    button.className = 'video-toggle';
    button.type = 'button';
    button.innerHTML = '<span aria-hidden="true">Ⅱ</span><span class="video-toggle__label">Pause</span>';
    container.append(button);
  }
  if (button.dataset.ready) return;
  button.dataset.ready = 'true';
  const updateToggle = () => {
    const paused = video.paused;
    button.setAttribute('aria-label', paused ? videoLabels.play : videoLabels.pause);
    button.setAttribute('aria-pressed', String(paused));
    button.querySelector('[aria-hidden="true"]').textContent = paused ? '▶' : 'Ⅱ';
    button.querySelector('.video-toggle__label').textContent = paused ? videoLabels.playText : videoLabels.pauseText;
  };
  button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (video.paused) {
      delete video.dataset.userPaused;
      video.play().catch(() => {});
    } else {
      video.dataset.userPaused = 'true';
      video.pause();
    }
  });
  video.addEventListener('play', updateToggle);
  video.addEventListener('pause', updateToggle);
  updateToggle();
};
document.querySelectorAll('.project-video').forEach(setupVideoToggle);
document.getElementById('year').textContent = new Date().getFullYear();

// Navigation d'une seule page, avec une adresse propre sans ancre ni index.html.
const cleanPath = window.location.pathname.replace(/index\.html$/i, '') || '/';
const canCleanAddress = window.location.protocol === 'http:' || window.location.protocol === 'https:';
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
if (canCleanAddress && (window.location.pathname !== cleanPath || window.location.hash)) {
  window.history.replaceState(null, '', cleanPath);
}
window.addEventListener('pageshow', () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const section = document.getElementById(link.getAttribute('href').slice(1));
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({ behavior: 'smooth' });
    if (canCleanAddress) window.history.replaceState(null, '', cleanPath);
  });
});

// Liens des projets centralisés dans content.js.
document.querySelectorAll('[data-link]').forEach((link) => {
  const url = window.LILY_PORTFOLIO?.projects?.[link.dataset.link];
  if (url && url !== '#') link.href = url;
});

// Les deux vidéos de fond se relaient avec une transition douce.
const backgroundVideos = [...document.querySelectorAll('.site-video')];
backgroundVideos.forEach((video, index) => {
  video.addEventListener('ended', () => {
    const nextVideo = backgroundVideos[(index + 1) % backgroundVideos.length];
    nextVideo.currentTime = 0;
    nextVideo.play().catch(() => {});
    video.classList.remove('is-active');
    nextVideo.classList.add('is-active');
  });
});

// Progression et parallaxe discrètes sur le fond vidéo.
const scrollFill = document.querySelector('.background-scroll span');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const updateBackgroundOnScroll = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  if (scrollFill) scrollFill.style.transform = `scaleY(${progress})`;
  if (!reducedMotion) backgroundVideos.forEach(video => {
    video.style.transform = `scale(1.04) translateY(${progress * -30}px)`;
  });
};
window.addEventListener('scroll', updateBackgroundOnScroll, { passive: true });
updateBackgroundOnScroll();

// Navigation mobile simple
document.querySelector('.menu')?.addEventListener('click', () => {
  const nav = document.querySelector('.topbar nav');
  const open = nav.classList.toggle('open');
  nav.style.display = open ? 'flex' : '';
  nav.style.position = open ? 'absolute' : '';
  nav.style.top = open ? '68px' : '';
  nav.style.left = open ? '0' : '';
  nav.style.right = open ? '0' : '';
  nav.style.padding = open ? '24px 7vw' : '';
  nav.style.background = open ? '#10130f' : '';
  nav.style.flexDirection = open ? 'column' : '';
});
document.querySelectorAll('.topbar nav a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.topbar nav').classList.remove('open');
  if (window.innerWidth <= 640) document.querySelector('.topbar nav').style.display = 'none';
}));

// Chaque projet peut être ouvert dans une fiche détaillée, sans quitter le portfolio.
// Envoi asynchrone : le visiteur reste sur le portfolio et reçoit un retour immédiat.
document.querySelectorAll('.contact-form').forEach((form) => {
  form.action = 'https://formspree.io/f/mjyrpeoo';
  const status = document.createElement('p');
  status.className = 'form-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  form.append(status);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    const defaultLabel = button.innerHTML;
    const english = document.documentElement.lang === 'en';
    const data = new FormData(form);
    data.delete('_captcha');
    data.delete('_next');
    data.delete('_template');

    button.disabled = true;
    button.textContent = english ? 'Sending...' : 'Envoi en cours...';
    status.className = 'form-status';
    status.textContent = english ? 'Sending your message...' : 'Votre message est en cours d’envoi...';

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 12000);
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      if (!response.ok) throw new Error('Submission failed');

      form.reset();
      status.classList.add('is-success');
      status.textContent = english ? 'Thank you — your message has been sent.' : 'Merci — votre message a bien été envoyé.';
    } catch (error) {
      status.classList.add('is-error');
      status.textContent = english ? 'Unable to send the message. Please try again.' : 'Impossible d’envoyer le message. Réessayez dans un instant.';
    } finally {
      button.disabled = false;
      button.innerHTML = defaultLabel;
    }
  });
});

const projectModal = document.createElement('dialog');
projectModal.className = 'project-modal';
const englishInterface = document.documentElement.lang === 'en';
projectModal.setAttribute('aria-label', englishInterface ? 'Project details' : 'Détail du projet');
document.body.appendChild(projectModal);

const projectDetails = {
  'Tech Academy': "Cette réalisation met en avant l'offre de formation et les activités de Tech Academy. L'interface organise les informations essentielles — programmes, actualités et contacts — dans un parcours simple à comprendre. Le travail a porté sur la clarté de la navigation, la hiérarchie des contenus et une expérience agréable sur tous les formats d’écran.",
  'Gestionnaire de réservations': "Cette interface aide les utilisateurs à parcourir les salles et événements de manière claire. Les informations de capacité, disponibilité et réservation sont mises en avant par une hiérarchie visuelle simple. L’objectif était de rendre un grand volume d’informations facile à consulter sur tous les écrans.",
  'Studio Virtuel': "Ce projet réalisé en stage m’a permis de contribuer à une interface web structurée autour de parcours utilisateurs clairs. J’ai participé aux écrans responsives, aux formulaires, aux échanges et aux notifications. L’attention a été portée sur une intégration accessible, maintenable et agréable à utiliser au quotidien.",
  'Créations Blender': "Cette sélection présente un travail de création 3D, de la modélisation des objets jusqu’au rendu final. Les scènes ont été construites pour travailler les volumes, les matières, la lumière et la composition. L’animation vient ensuite renforcer la lecture des formes et donner du rythme aux réalisations.",
  'Memoria': "Memoria est une application personnelle pensée comme un espace de consultation et d’organisation des connaissances. Le projet met l’accent sur une navigation simple, une hiérarchie de contenu claire et des parcours fluides pour retrouver facilement une information.",
  'Portfolio professionnel': "Ce portfolio a été conçu comme une vitrine claire de mon parcours et de mes réalisations. Il associe une identité visuelle sobre, une navigation fluide et des animations discrètes. La structure responsive et les choix d’accessibilité permettent de consulter les projets confortablement, quel que soit l’écran utilisé.",
  'Landing Page': "Cette landing page a été conçue pour présenter une offre de façon directe et dynamique. La mise en page responsive, le compte à rebours et les appels à l’action guident naturellement la lecture. Le projet a servi à travailler l’intégration précise, le comportement sur petits écrans et le soin des micro-interactions.",
  "Skoletoon's": "Skoletoon's rassemble mode, culture digitale, contenus éditoriaux, musique et expériences interactives au sein de l’écosystème Skoleom. Le projet propose une navigation multilingue, des parcours produits et des contenus riches adaptés au web moderne. La réalisation associe une interface immersive, des médias interactifs et des animations soignées, tout en gardant une expérience fluide sur mobile comme sur ordinateur.",
};
const englishProjectDetails = {
  'Booking Manager': 'This interface helps users browse rooms and events clearly. Capacity, availability and booking information are presented through a simple visual hierarchy, making a large amount of information easy to consult on every screen.',
  'Virtual Studio': 'During this internship project, I contributed to a web interface structured around clear user journeys. I worked on responsive screens, forms, exchanges and notifications, with a focus on accessibility, maintainability and everyday usability.',
  'Blender Creations': 'This selection showcases 3D creation work, from object modelling to the final render. The scenes explore volumes, materials, lighting and composition, while animation gives the work movement and rhythm.',
  'Professional Portfolio': 'This portfolio was designed as a clear showcase of my journey and projects. It combines a restrained visual identity, fluid navigation and subtle animations, with responsive and accessible choices for every screen size.',
  'Landing Page': 'This landing page presents an offer in a direct and dynamic way. Its responsive layout, countdown and calls to action guide the reader naturally while maintaining a polished experience on small screens.',
  'Memoria': 'Memoria is a personal application designed as a clear space for consulting and organising knowledge. It focuses on straightforward navigation, readable content hierarchy and smooth journeys for finding information quickly.',
  'Tech Academy': 'This project highlights Tech Academy’s educational offer and activities. The interface organises essential information — programmes, news and contact details — in a clear journey designed for every screen size.',
  "Skoletoon's": "Skoletoon's brings together fashion, digital culture, editorial content, music and interactive experiences within the Skoleom ecosystem. The project offers multilingual navigation, product journeys and rich content for modern web use, with immersive media and a smooth experience on mobile and desktop."
};

const openProjectModal = (project) => {
  const media = project.querySelector('.project-art')?.cloneNode(true);
  const content = project.querySelector('.project-text')?.cloneNode(true);
  if (!media || !content) return;

  // La fiche affiche le visuel seul, sans les éléments décoratifs de la carte.
  media.querySelectorAll('.art-index, .art-orbit, strong, small').forEach((element) => element.remove());
  if (media.style.backgroundImage) {
    media.style.backgroundImage = media.style.backgroundImage.replace(/^linear-gradient\([^)]*\),?\s*/, '');
  }

  const title = content.querySelector('h3')?.textContent?.trim();
  const summary = content.querySelector('p');
  const detail = englishInterface ? englishProjectDetails[title] : projectDetails[title];
  if (summary && detail) {
    const longDescription = document.createElement('p');
    longDescription.className = 'project-modal__description';
    longDescription.textContent = detail;
    summary.insertAdjacentElement('afterend', longDescription);
  }

  projectModal.replaceChildren();
  const closeButton = document.createElement('button');
  closeButton.className = 'project-modal__close';
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', englishInterface ? 'Close project details' : 'Fermer la fiche projet');
  closeButton.textContent = '×';
  closeButton.addEventListener('click', () => projectModal.close());

  const grid = document.createElement('div');
  grid.className = 'project-modal__grid';
  const mediaWrap = document.createElement('div');
  mediaWrap.className = 'project-modal__media';
  const contentWrap = document.createElement('div');
  contentWrap.className = 'project-modal__content';
  mediaWrap.appendChild(media);
  media.querySelector('.video-toggle')?.removeAttribute('data-ready');
  setupVideoToggle(media);
  contentWrap.appendChild(content);
  grid.append(mediaWrap, contentWrap);
  projectModal.append(closeButton, grid);
  projectModal.showModal();
  const modalVideo = media.querySelector('video');
  if (modalVideo) {
    modalVideo.load();
  }
};

document.querySelectorAll('.project').forEach((project) => {
  const title = project.querySelector('h3')?.textContent?.trim() || 'ce projet';
  project.tabIndex = 0;
  project.setAttribute('role', 'button');
  project.setAttribute('aria-label', englishInterface ? `View details for ${title}` : `Voir le détail de ${title}`);
  project.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    openProjectModal(project);
  });
  project.addEventListener('keydown', (event) => {
    if (event.target.closest('a, button')) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectModal(project);
    }
  });
});

projectModal.addEventListener('click', (event) => {
  if (event.target === projectModal) projectModal.close();
});
