const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const revealItems = document.querySelectorAll('.reveal');
const downloadButton = document.querySelector('.download-link');

function closeMenu() {
  menuToggle?.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  navMenu?.classList.remove('is-open');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  navMenu?.classList.toggle('is-open', isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('click', (event) => {
  if (navMenu?.classList.contains('is-open') && !navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

downloadButton?.addEventListener('click', () => {
  const pdfUrl = 'docs/pdfs/Habiba_Rafiq_General_Resume.pdf';
  const link = document.createElement('a');
  link.href = pdfUrl;
  link.download = 'Habiba-Rafiq-CV.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
});

// Project image viewer
const galleries = {
  aura: [
    { src: 'docs/imgs/projects/aura-story-teaser.jpg', caption: 'Aura · Teaser Instagram story' },
    { src: 'docs/imgs/projects/aura-instagram-post.jpg', caption: 'Aura · Launch Instagram post' },
    { src: 'docs/imgs/projects/aura-campus-poster.jpg', caption: 'Aura · Campus pop-up poster' },
    { src: 'docs/imgs/projects/aura-moodboard.jpg', caption: 'Aura · Moodboard and colour palette' },
    { src: 'docs/imgs/projects/aura-bottle.jpg', caption: 'Aura · Neem + rose water face wash' },
  ],
  lumen: [
    { src: 'docs/imgs/projects/lumen-tech-kpi-dashboard.jpg', caption: 'Lumen Tech · Internal communication KPI dashboard (Power BI, sample data)' },
  ],
};

const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('figcaption');
let currentGallery = [];
let currentIndex = 0;

function showImage(index) {
  if (!lightboxImg || !currentGallery.length) return;
  currentIndex = (index + currentGallery.length) % currentGallery.length;
  const item = currentGallery[currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = currentGallery.length > 1 ? `${item.caption} · ${currentIndex + 1} / ${currentGallery.length}` : item.caption;
}

function openGallery(name, index = 0) {
  if (!lightbox || !galleries[name]) return;
  currentGallery = galleries[name];
  lightbox.toggleAttribute('data-single', currentGallery.length < 2);
  showImage(index);
  if (typeof lightbox.showModal === 'function') lightbox.showModal();
  else window.open(currentGallery[currentIndex].src, '_blank');
}

document.querySelectorAll('[data-gallery]').forEach((trigger) => {
  trigger.addEventListener('click', () => openGallery(trigger.dataset.gallery, Number(trigger.dataset.index || 0)));
});

lightbox?.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
lightbox?.querySelector('.lightbox-prev')?.addEventListener('click', () => showImage(currentIndex - 1));
lightbox?.querySelector('.lightbox-next')?.addEventListener('click', () => showImage(currentIndex + 1));
lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', (event) => {
  if (!lightbox?.open || currentGallery.length < 2) return;
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
});
