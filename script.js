// ============================================================
// Blog Engine SOP — Interactions & Animations
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Intersection Observer: Fade-in on scroll ----
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => observer.observe(el));

  // ---- Navbar: add shadow on scroll ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // ---- Active nav link highlighting ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = 'var(--accent)';
        link.style.fontWeight = '600';
      } else {
        link.style.fontWeight = '500';
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Step items: stagger animation ----
  const stepItems = document.querySelectorAll('.step-item');
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = Array.from(stepItems).indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
        }, delay);
        stepObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  stepItems.forEach(step => {
    step.style.opacity = '0';
    step.style.transform = 'translateX(-16px)';
    step.style.transition = '0.45s cubic-bezier(0.4, 0, 0.2, 1)';
    stepObserver.observe(step);
  });

  // ---- Bento cards: stagger ----
  const bentoCards = document.querySelectorAll('.bento-card, .practice-card');
  const bentoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = entry.target.parentElement.querySelectorAll('.bento-card, .practice-card');
        const idx = Array.from(cards).indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, idx * 80);
        bentoObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  bentoCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = '0.55s cubic-bezier(0.4, 0, 0.2, 1)';
    bentoObserver.observe(card);
  });

  // ---- Workflow steps: animate in ----
  const wfSteps = document.querySelectorAll('.wf-step');
  const wfObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const allSteps = document.querySelectorAll('.wf-step');
        allSteps.forEach((step, i) => {
          setTimeout(() => {
            step.style.opacity = '1';
            step.style.transform = 'scale(1)';
          }, i * 60);
        });
        wfObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });

  wfSteps.forEach(step => {
    step.style.opacity = '0';
    step.style.transform = 'scale(0.85)';
    step.style.transition = '0.4s cubic-bezier(0.4, 0, 0.2, 1)';
  });
  if (wfSteps.length > 0) wfObserver.observe(wfSteps[0]);

  // ---- Interaction Polish: Subtle tilt effects ----
  const phoneMockup = document.querySelector('.phone-mockup');
  if (phoneMockup) {
    phoneMockup.addEventListener('mousemove', (e) => {
      const rect = phoneMockup.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height/2) / rect.height/2) * -3;
      const rotateY = ((x - rect.width/2) / rect.width/2) * 3;
      phoneMockup.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    phoneMockup.addEventListener('mouseleave', () => {
      phoneMockup.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  }



  const browserMockup = document.querySelector('.browser-mockup');
  if (browserMockup) {
    browserMockup.addEventListener('mousemove', (e) => {
      const rect = browserMockup.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height/2) / rect.height/2) * -2;
      const rotateY = ((x - rect.width/2) / rect.width/2) * 2;
      browserMockup.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    browserMockup.addEventListener('mouseleave', () => {
      browserMockup.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)';
    });
  }

  console.log('✍️ Blog Engine SOP loaded successfully.');
});
