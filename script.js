// Mobile nav toggle + theme + typing animation
document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('theme');

    // Set initial theme
    if (storedTheme) {
      document.documentElement.setAttribute('data-theme', storedTheme);
    } else if (prefersDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // Set CSS var for nav height so hero can use it
  const setNavHeight = () => {
    const nav = document.querySelector('.navbar');
    if (!nav) return;
    const h = nav.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--nav-height', `${Math.ceil(h)}px`);
  };
  setNavHeight();
  window.addEventListener('resize', setNavHeight);

  // Mobile nav
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav-links');
  btn && btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Simple reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});


// ==============================
// ✨ Smooth typing animation
// ==============================
(function typingLoop() {
  const el = document.getElementById('typing');
  if (!el) return;

  const phrases = [
    'a 3D Game Developer',
    'modeling with Blender',
    'a UI/UX Designer',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isTyping = true;
  let currentPhrase = phrases[phraseIndex];

  function typeChar() {
    if (isTyping) {
      // Typing forward
      if (charIndex < currentPhrase.length) {
        el.textContent = currentPhrase.substring(0, ++charIndex);
        setTimeout(typeChar, 70); // Consistent typing speed
      } else {
        // Pause at the end of phrase
        setTimeout(() => {
          isTyping = false;
          typeChar();
        }, 1500);
      }
    } else {
      // Erasing
      if (charIndex > 0) {
        el.textContent = currentPhrase.substring(0, --charIndex);
        setTimeout(typeChar, 40); // Faster deletion
      } else {
        // Move to next phrase
        isTyping = true;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        currentPhrase = phrases[phraseIndex];
        setTimeout(typeChar, 500); // Pause before next phrase
      }
    }
  }

  // Start the animation
  typeChar();
})();
