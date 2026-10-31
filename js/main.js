/**
 * TANYA HARRIS - MAIN GLOBAL SCRIPT
 * Coordinates components, dynamic date rendering, Lucide icons, and audio preview.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Update all current year spans
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Render Lucide icons
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // Format selector logic on book page / showcase
  const formatPills = document.querySelectorAll('.format-pill');
  formatPills.forEach(pill => {
    pill.addEventListener('click', () => {
      formatPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const format = pill.getAttribute('data-format');
      const price = pill.getAttribute('data-price');

      // Update primary buy button attributes
      const mainBuyBtn = document.getElementById('main-book-buy-btn');
      if (mainBuyBtn) {
        mainBuyBtn.setAttribute('data-product-format', format);
        mainBuyBtn.setAttribute('data-product-price', price);
        mainBuyBtn.innerHTML = `Add ${format} to Bag – $${parseFloat(price).toFixed(2)} →`;
      }
    });
  });

  // Media kit download modal trigger
  document.querySelectorAll('[data-download-mediakit]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Tanya Harris Official Media Kit (EPK & High-Res Photos) download initiated.');
      // Create a virtual download link
      const link = document.createElement('a');
      link.href = 'assets/images/tanya_hero_portrait.jpg';
      link.download = 'Tanya-Harris-Official-Media-Kit.jpg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  });
});
