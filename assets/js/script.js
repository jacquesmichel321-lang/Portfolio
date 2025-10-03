/* Initialize AOS and handle UI interactions */
(function () {
  // Initialize AOS if available
  if (typeof AOS !== 'undefined') {
    AOS.init({
      once: true,
      duration: 600,
      easing: 'ease-out',
    });
  }

  // Mobile menu toggle
  const mobileMenu = document.getElementById('mobile-menu');
  const openBtn = document.getElementById('mobile-menu-button');
  const closeBtn = document.getElementById('close-menu');

  function openMenu() {
    mobileMenu?.classList.add('open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    if (mobileMenu) mobileMenu.setAttribute('aria-hidden', 'false');
  }
  function closeMenu() {
    mobileMenu?.classList.remove('open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    if (mobileMenu) mobileMenu.setAttribute('aria-hidden', 'true');
  }

  openBtn?.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!mobileMenu || !openBtn) return;
    const target = e.target;
    if (!(target instanceof Node)) return;
    const clickedInsideMenu = mobileMenu.contains(target);
    const clickedButton = openBtn.contains(target);
    if (!clickedInsideMenu && !clickedButton) {
      closeMenu();
    }
  });

  // Floating CTA menu
  const floatingMenu = document.getElementById('floating-menu');
  window.toggleFloatingMenu = function () {
    if (!floatingMenu) return;
    const isOpen = floatingMenu.classList.contains('open');
    floatingMenu.classList.toggle('open', !isOpen);
  };

  // Counters animation
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        animateCounter(el, target, 1200);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach((c) => observer.observe(c));

  function animateCounter(el, target, duration) {
    const start = 0;
    const startTime = performance.now();
    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(start + (target - start) * easeOutQuad(progress));
      el.textContent = String(value);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function easeOutQuad(t) { return t * (2 - t); }

  // Notification banner hide
  window.hideNotification = function () {
    const banner = document.getElementById('notification-banner');
    if (!banner) return;
    banner.classList.add('hidden');
  };

  // WhatsApp chat starter
  window.startWhatsAppChat = function () {
    const phone = '22996871234'; // Replace with the correct number if needed
    const message = encodeURIComponent("Bonjour, je souhaite avoir des informations sur vos formations.");
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
  };
})();
