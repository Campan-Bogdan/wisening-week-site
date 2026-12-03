document.addEventListener('DOMContentLoaded', () => {
  const navCollapse = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');

  // Auto-close mobile hamburger menu after selecting a link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });

  // Smooth scroll to #contact footer
  const contactLink = document.querySelector('a[href="#contact"]');
  if (contactLink) {
    contactLink.addEventListener('click', (event) => {
      const target = document.querySelector('#contact');
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Lightbox preview for edition article images
  const lightboxImages = document.querySelectorAll('.js-lightbox-img');
  const lightboxModalEl = document.getElementById('imageLightboxModal');
  const lightboxImgEl = document.getElementById('lightboxImage');
  const lightboxTitleEl = document.getElementById('lightboxModalLabel');

  if (lightboxImages.length && lightboxModalEl && lightboxImgEl) {
    const lightboxModal = new bootstrap.Modal(lightboxModalEl);
    lightboxImages.forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImgEl.src = img.src;
        lightboxImgEl.alt = img.alt;
        if (lightboxTitleEl) {
          lightboxTitleEl.textContent = img.alt || 'Wisening Week';
        }
        lightboxModal.show();
      });
    });
  }
});