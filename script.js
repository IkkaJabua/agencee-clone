// Agencee - Full Site JS

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initMobileMenu();
  initPricingToggle();
  initFAQ();
  initNavbar();
  initSmoothScroll();
  initCounters();
  setActiveNav();
  initCustomCursor();
});

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const close = document.getElementById('mobile-menu-close');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => menu.classList.add('open'));
  close?.addEventListener('click', () => menu.classList.remove('open'));
  menu.querySelectorAll('a').forEach(l => l.addEventListener('click', () => menu.classList.remove('open')));
}

function initPricingToggle() {
  const toggle = document.getElementById('pricing-toggle');
  if (!toggle) return;
  const prices = { monthly: ['83', '208', '420'], yearly: ['66', '166', '336'] };
  toggle.addEventListener('click', () => {
    const yearly = toggle.classList.toggle('active');
    document.querySelectorAll('.price-value').forEach((el, i) => {
      el.style.opacity = '0'; el.style.transform = 'translateY(-10px)';
      setTimeout(() => {
        el.textContent = yearly ? prices.yearly[i] : prices.monthly[i];
        el.style.opacity = '1'; el.style.transform = 'translateY(0)';
      }, 200);
    });
    document.querySelectorAll('.price-period').forEach(el => el.textContent = yearly ? '/year' : '/month');
    const ml = document.getElementById('monthly-label'), yl = document.getElementById('yearly-label');
    if (ml) { ml.classList.toggle('text-white', !yearly); ml.classList.toggle('text-gray-500', yearly); }
    if (yl) { yl.classList.toggle('text-white', yearly); yl.classList.toggle('text-gray-500', !yearly); }
    const badge = document.getElementById('save-badge');
    if (badge) badge.style.display = yearly ? 'inline-flex' : 'none';
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      const isOpen = answer.classList.contains('open');
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
      document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('rotate'));
      if (!isOpen) { answer.classList.add('open'); icon?.classList.add('rotate'); }
    });
  });
}

function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const check = () => nav.classList.toggle('glass-nav', window.scrollY > 20);
  window.addEventListener('scroll', check);
  check();
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const t = document.querySelector(href);
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
  });
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target), suffix = el.dataset.suffix || '', prefix = el.dataset.prefix || '';
  const start = performance.now(), duration = 2000;
  (function update(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = prefix + Math.floor((1 - Math.pow(1 - p, 3)) * target) + suffix;
    if (p < 1) requestAnimationFrame(update); else el.textContent = prefix + target + suffix;
  })(start);
}

function setActiveNav() {
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  document.querySelectorAll('.nav-link-pill').forEach(l => {
    const href = l.getAttribute('href')?.replace('.html', '').replace('./', '') || '';
    if ((page === 'index' && (href === 'index' || href === '')) ||
        (href.includes(page) && page !== 'index')) {
      l.classList.add('active');
    }
  });
}

// Custom cursor
function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  // Hide on touch devices
  if ('ontouchstart' in window) { dot.style.display = 'none'; ring.style.display = 'none'; return; }

  let mx = 0, my = 0, dx = 0, dy = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx - 6 + 'px';
    dot.style.top = my - 6 + 'px';
  });

  // Smooth ring follow
  function followRing() {
    dx += (mx - dx) * 0.15;
    dy += (my - dy) * 0.15;
    ring.style.left = dx - 20 + 'px';
    ring.style.top = dy - 20 + 'px';
    requestAnimationFrame(followRing);
  }
  followRing();

  // Hover effect on links/buttons
  document.querySelectorAll('a, button, .card, .case-card, .blog-card, .testimonial-card, .pricing-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '60px'; ring.style.height = '60px';
      ring.style.left = dx - 30 + 'px'; ring.style.top = dy - 30 + 'px';
      ring.style.borderColor = 'rgba(245,158,11,0.8)';
      dot.style.transform = 'scale(0.5)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '40px'; ring.style.height = '40px';
      ring.style.borderColor = 'rgba(245,158,11,0.5)';
      dot.style.transform = 'scale(1)';
    });
  });
}

function handleContactForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...'; btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Message Sent!';
    btn.style.background = '#22c55e';
    setTimeout(() => { e.target.reset(); btn.textContent = 'Send Message'; btn.disabled = false; btn.style.background = ''; }, 2000);
  }, 1000);
}
