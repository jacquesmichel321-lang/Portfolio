/* AOS init */
window.addEventListener('DOMContentLoaded', function () {
  if (window.AOS && typeof AOS.init === 'function') {
    AOS.init({ once: true, duration: 600, easing: 'ease-out' });
  }

  /* Mobile menu */
  const openBtn = document.getElementById('mobile-menu-button');
  const closeBtn = document.getElementById('close-menu');
  const menu = document.getElementById('mobile-menu');

  function openMenu() {
    if (!menu) return;
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    openBtn?.setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    openBtn?.setAttribute('aria-expanded', 'false');
  }

  openBtn?.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);
  menu?.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMenu();
  });

  /* Floating menu */
  const floatingMenu = document.getElementById('floating-menu');
  window.toggleFloatingMenu = function toggleFloatingMenu() {
    if (!floatingMenu) return;
    const isHidden = floatingMenu.hasAttribute('hidden');
    if (isHidden) {
      floatingMenu.removeAttribute('hidden');
      requestAnimationFrame(() => floatingMenu.style.transform = 'scale(1)');
    } else {
      floatingMenu.style.transform = 'scale(0)';
      setTimeout(() => floatingMenu.setAttribute('hidden', ''), 200);
    }
  }

  /* Notification banner */
  window.hideNotification = function hideNotification() {
    const banner = document.getElementById('notification-banner');
    if (!banner) return;
    banner.style.transform = 'translateY(-200%)';
    banner.style.transition = 'transform 300ms ease';
    setTimeout(() => banner.remove(), 350);
  }

  /* Counters */
  const counters = document.querySelectorAll('.counter');
  const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target') || '0', 10);
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 100));
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      element.textContent = String(current);
    }, 18);
  };
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach((el) => obs.observe(el));

  /* WhatsApp */
  window.startWhatsAppChat = function startWhatsAppChat() {
    const phone = '+22996871234'.replace(/[^\d+]/g, '');
    const msg = encodeURIComponent("Bonjour, je souhaite en savoir plus sur vos formations.");
    const url = `https://wa.me/${phone.replace('+','')}/?text=${msg}`;
    window.open(url, '_blank', 'noopener');
  }
});
