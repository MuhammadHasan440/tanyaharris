/**
 * TANYA HARRIS - NAVIGATION & HEADER CONTROLLER
 * Sticky blur transition, mobile drawer, active page highlighting, and smooth anchors.
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const hamburger = document.querySelector('.hamburger-btn');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileClose = document.querySelector('.mobile-nav-close');
  const mobileOverlay = document.createElement('div');
  mobileOverlay.className = 'mobile-nav-overlay';
  mobileOverlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.75);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    z-index: 1040;
    opacity: 0;
    visibility: hidden;
    transition: all 0.35s ease;
  `;
  document.body.appendChild(mobileOverlay);

  // Sticky header with blur
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // Open mobile drawer
  const openMobileNav = () => {
    mobileDrawer?.classList.add('active');
    mobileOverlay.style.opacity = '1';
    mobileOverlay.style.visibility = 'visible';
    document.body.style.overflow = 'hidden';
  };

  // Close mobile drawer
  const closeMobileNav = () => {
    mobileDrawer?.classList.remove('active');
    mobileOverlay.style.opacity = '0';
    mobileOverlay.style.visibility = 'hidden';
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', (e) => {
    e.preventDefault();
    openMobileNav();
  });

  mobileClose?.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileNav();
  });

  mobileOverlay.addEventListener('click', closeMobileNav);

  // Highlight active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Re-initialize Lucide icons if loaded
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
