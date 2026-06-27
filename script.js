// ── Scroll progress bar ──────────────────────────────────
const scrollBar = document.getElementById('scroll-bar');
if (scrollBar) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    scrollBar.style.width = Math.min(scrolled * 100, 100) + '%';
  }, { passive: true });
}

// ── Page fade-out transition on navigation ────────────────
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  // Only intercept internal page links (not anchors, mailto, external)
  if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto') && !href.startsWith('tel') && !href.startsWith('//')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.body.classList.add('page-leaving');
      setTimeout(() => { window.location.href = href; }, 290);
    });
  }
});

// ── Smooth scroll for anchor links ───────────────────────
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── Auto-stagger: assign reveal + stagger-N to children ──
document.querySelectorAll('[data-stagger]').forEach(container => {
  [...container.children].forEach((child, i) => {
    child.classList.add('reveal', `stagger-${Math.min(i + 1, 8)}`);
  });
});

// ── Scroll reveal via IntersectionObserver ────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ── Animated counter for [data-count] elements ───────────
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ── Skill bar animation trigger ───────────────────────────
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.skill-bar-fill').forEach(bar => barObserver.observe(bar));

// ── Active nav link highlight (scroll-based) ─────────────
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-15% 0px -80% 0px' });
document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// ── Card tilt effect on mouse move ───────────────────────
document.querySelectorAll('.project-card, .skill-card, .about-card, .contact-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── Tag hover animation ───────────────────────────────────
document.querySelectorAll('.tech-badge').forEach(badge => {
  badge.addEventListener('mouseenter', () => {
    badge.style.transition = 'transform 0.2s cubic-bezier(0.22,1,0.36,1), box-shadow 0.2s ease';
  });
});

// ── Marquee duplication for seamless loop ────────────────
const marqueeTrack = document.querySelector('#marquee');
if (marqueeTrack) {
  const items = marqueeTrack.innerHTML;
  marqueeTrack.innerHTML = items + items;
}
