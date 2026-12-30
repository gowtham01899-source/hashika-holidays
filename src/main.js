
import './style.css';
import { gsap } from 'gsap';

/* ========================================
   FAST PAGE LOADER
======================================== */

function hidePageLoader() {
  const loader = document.getElementById('loader');

  if (loader) {
    loader.classList.add('hidden');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hidePageLoader, {
    once: true
  });
} else {
  hidePageLoader();
}

/* ========================================
   CURRENT YEAR
======================================== */

const yearElement = document.getElementById('currentYear');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ========================================
   NAVBAR SCROLL BEHAVIOUR
======================================== */

const navbar = document.getElementById('navbar');

let previousScroll = window.scrollY;
let scrollTicking = false;

function handleScroll() {
  const currentScroll = window.scrollY;

  if (navbar) {
    navbar.classList.toggle('scrolled', currentScroll > 40);

    if (currentScroll > previousScroll && currentScroll > 150) {
      navbar.classList.add('navbar-hidden');
    } else {
      navbar.classList.remove('navbar-hidden');
    }
  }

  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    backToTop.classList.toggle('visible', currentScroll > 450);
  }

  previousScroll = currentScroll;
  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(handleScroll);
    scrollTicking = true;
  }
}, { passive: true });

/* ========================================
   NAVBAR LOGO CLICK ENLARGEMENT
======================================== */

const navbarBrand = document.querySelector('.navbar .brand');

if (navbarBrand) {
  navbarBrand.addEventListener('click', event => {
    event.preventDefault();
    navbarBrand.classList.toggle('logo-enlarged');
  });
}

/* ========================================
   MOBILE MENU
======================================== */

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  if (!menuToggle || !navLinks) return;

  menuToggle.classList.remove('active');
  navLinks.classList.remove('open');

  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');

    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));

    document.body.classList.toggle('menu-open', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', event => {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

/* ========================================
   HERO SLIDER - FIVE IMAGES
======================================== */

const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');

const heroNext = document.getElementById('heroNext');
const heroPrev = document.getElementById('heroPrev');

let currentSlide = 0;
let sliderTimer = null;

function showSlide(index) {
  if (!heroSlides.length) return;

  currentSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlide);
  });

  heroDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });

  const activeImage =
    heroSlides[currentSlide]?.querySelector('img');

  if (activeImage) {
    gsap.killTweensOf(activeImage);

    gsap.fromTo(
      activeImage,
      { scale: 1.04 },
      {
        scale: 1,
        duration: 4.5,
        ease: 'power1.out',
        overwrite: true
      }
    );
  }
}

/* AUTOMATIC SLIDING */

function stopSlider() {
  if (sliderTimer) {
    clearInterval(sliderTimer);
    sliderTimer = null;
  }
}

function startSlider() {
  stopSlider();

  if (
    heroSlides.length < 2 ||
    document.hidden
  ) return;

  sliderTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

/* INITIALISE SLIDER */

if (heroSlides.length) {
  showSlide(0);
  startSlider();

  heroNext?.addEventListener('click', () => {
    showSlide(currentSlide + 1);
    startSlider();
  });

  heroPrev?.addEventListener('click', () => {
    showSlide(currentSlide - 1);
    startSlider();
  });

  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startSlider();
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopSlider();
    } else {
      startSlider();
    }
  });
}

/* ========================================
   SCROLL REVEAL
======================================== */

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.10,
      rootMargin: '0px 0px 40px 0px'
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {
  revealElements.forEach(element => {
    element.classList.add('visible');
  });
}

/* ========================================
   GALLERY LIGHTBOX
======================================== */

const galleryItems = Array.from(
  document.querySelectorAll('.gallery-item')
);

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');

const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let activeGalleryIndex = 0;

function showGalleryImage(index) {
  if (!galleryItems.length || !lightboxImage) return;

  activeGalleryIndex =
    (index + galleryItems.length) % galleryItems.length;

  const selectedItem = galleryItems[activeGalleryIndex];

  const imagePath =
    selectedItem.dataset.full ||
    selectedItem.querySelector('img')?.src;

  if (imagePath) {
    lightboxImage.src = imagePath;
  }
}

function openLightbox(index) {
  if (!lightbox) return;

  showGalleryImage(index);

  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');

  document.body.classList.add('lightbox-open');
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');

  document.body.classList.remove('lightbox-open');
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    openLightbox(index);
  });
});

lightboxClose?.addEventListener('click', closeLightbox);

lightboxPrev?.addEventListener('click', () => {
  showGalleryImage(activeGalleryIndex - 1);
});

lightboxNext?.addEventListener('click', () => {
  showGalleryImage(activeGalleryIndex + 1);
});

lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

/* KEYBOARD CONTROLS */

document.addEventListener('keydown', event => {
  if (!lightbox?.classList.contains('open')) return;

  if (event.key === 'Escape') {
    closeLightbox();
  }

  if (event.key === 'ArrowLeft') {
    showGalleryImage(activeGalleryIndex - 1);
  }

  if (event.key === 'ArrowRight') {
    showGalleryImage(activeGalleryIndex + 1);
  }
});

/* ========================================
   BACK TO TOP
======================================== */

const backToTop = document.getElementById('backToTop');

backToTop?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
