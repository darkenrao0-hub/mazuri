const menuButton = document.querySelector('#menuButton');
const nav = document.querySelector('#nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menuButton.focus();
  }
});

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.tour-card');

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;

    cards.forEach(card => {
      card.classList.toggle('hidden', category !== 'all' && card.dataset.category !== category);
    });
  });
});

const pageSections = [
  document.querySelector('#top'),
  document.querySelector('#tours'),
  document.querySelector('#gallery'),
  document.querySelector('#process'),
  document.querySelector('#contact'),
  document.querySelector('#faq')
];
const sectionLinks = [...nav.querySelectorAll('a')];
const backToTop = document.querySelector('.back-to-top');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach(link => {
      link.classList.toggle('active', link.hash === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-25% 0px -65% 0px' });

pageSections.forEach(section => {
  if (section) sectionObserver.observe(section);
});

const updateScrollControls = () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
};

window.addEventListener('scroll', updateScrollControls, { passive: true });
updateScrollControls();

const revealItems = document.querySelectorAll('.reveal, .tour-card, .gallery-grid figure');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}


// Gallery lightbox
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightboxImage');
const lightboxCaption = document.querySelector('#lightboxCaption');
const galleryFigures = [...document.querySelectorAll('.gallery-page-grid figure')];
let galleryIndex = 0;

const showGalleryImage = index => {
  if (!galleryFigures.length) return;
  galleryIndex = (index + galleryFigures.length) % galleryFigures.length;
  const figure = galleryFigures[galleryIndex];
  const image = figure.querySelector('img');
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = figure.querySelector('figcaption')?.textContent || image.alt;
};

if (lightbox && galleryFigures.length) {
  galleryFigures.forEach((figure, index) => {
    figure.setAttribute('tabindex', '0');
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', `Open ${figure.querySelector('figcaption')?.textContent || 'gallery image'}`);
    figure.addEventListener('click', () => {
      showGalleryImage(index);
      if (typeof lightbox.showModal === 'function') {
        if (!lightbox.open) lightbox.showModal();
      } else {
        lightbox.setAttribute('open', '');
      }
      document.body.classList.add('modal-open');
    });
    figure.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showGalleryImage(index);
        if (typeof lightbox.showModal === 'function') {
          if (!lightbox.open) lightbox.showModal();
        } else {
          lightbox.setAttribute('open', '');
        }
        document.body.classList.add('modal-open');
      }
    });
  });

  document.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  document.querySelector('.lightbox-prev')?.addEventListener('click', () => showGalleryImage(galleryIndex - 1));
  document.querySelector('.lightbox-next')?.addEventListener('click', () => showGalleryImage(galleryIndex + 1));
  lightbox.addEventListener('close', () => document.body.classList.remove('modal-open'));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  document.addEventListener('keydown', event => {
    if (!lightbox.open) return;
    if (event.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
    if (event.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
  });
}

// Guaranteed gallery lightbox fallback for every gallery layout
document.addEventListener('click', event => {
  const figure = event.target.closest('.gallery-page-grid figure');
  if (!figure) return;
  const figures = [...document.querySelectorAll('.gallery-page-grid figure')];
  const index = figures.indexOf(figure);
  const dialog = document.querySelector('#lightbox');
  if (!dialog || index < 0) return;
  const image = figure.querySelector('img');
  dialog.querySelector('#lightboxImage').src = image.currentSrc || image.src;
  dialog.querySelector('#lightboxImage').alt = image.alt;
  dialog.querySelector('#lightboxCaption').textContent = figure.querySelector('figcaption')?.textContent || image.alt;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('modal-open');
});


// Keep navigation active and identical on every page
(() => {
  const file = location.pathname.split('/').pop() || 'index.html';
  const map = { 'index.html':'home', 'tours.html':'tours', 'tour.html':'tours', 'gallery.html':'gallery', 'contact.html':'contact' };
  document.querySelectorAll('.nav [data-nav]').forEach(link => {
    const active = link.dataset.nav === map[file];
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
  });
})();

const heroHeadings = document.querySelectorAll(
  '.hero-content h1, .page-hero h1, .contact-page-hero h1, .detail-copy h1'
);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const typingSpeed = 160;

if (!reduceMotion) {
  heroHeadings.forEach(heading => {
    let charIndex = 0;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];

    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(textNode => {
      const fragment = document.createDocumentFragment();
      Array.from(textNode.textContent).forEach(character => {
        const char = document.createElement('span');
        char.className = 'typing-char';
        char.style.setProperty('--typing-delay', `${charIndex * typingSpeed}ms`);
        char.textContent = character;
        fragment.append(char);
        charIndex += 1;
      });
      textNode.replaceWith(fragment);
    });
  });
}
