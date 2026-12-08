/**
 * FalconEdge Infotech — Core UI, Navigation, Animations & Utilities
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader
  const preloader = document.getElementById('fe-preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.classList.add('loaded');
    });
    // Fallback timeout in case external fonts/assets delay load event
    setTimeout(() => preloader.classList.add('loaded'), 1200);
  }

  // 2. Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }

  // 3. Sticky Navbar & Scroll-to-Top Button
  const navbar = document.querySelector('.fe-navbar');
  const scrollTopBtn = document.getElementById('feScrollTop');

  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', scrollY > 360);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Active Navigation State Detection
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.fe-navbar .nav-link, .fe-dropdown-menu .dropdown-item');

  const servicePages = [
    'services.html',
    'meta-ads.html',
    'google-ads.html',
    'linkedin-ads.html',
    'seo.html',
    'website-development.html',
    'app-development.html',
    'social-media-management.html'
  ];

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

  if (servicePages.includes(currentPath)) {
    const servicesDropdown = document.getElementById('servicesDropdown');
    if (servicesDropdown) {
      servicesDropdown.classList.add('active');
    }
  }

  // 5. Dynamic Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});