/* ===================================================
   HARISH P — 3D PORTFOLIO JAVASCRIPT
   Three.js bg, GSAP animations, typewriter, tilt, etc.
=================================================== */

'use strict';

// ─── LOADER ─────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initAll();
  }, 1400);
});

function initAll() {
  initThreeJS();
  initNavbar();
  initTypewriter();
  initScrollAnimations();
  initSkillBars();
  initTimelineObserver();
  initContactForm();
  initBackToTop();
  initTiltCards();
  initHamburger();
  initParticleRows();
}

// ─── THREE.JS BACKGROUND (CRYSTALLINE AZURE) ────────
function initThreeJS() {
  const canvas = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x020617, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 40;

  // High-Tech Digital Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
  scene.add(ambientLight);

  const sapphireLight = new THREE.PointLight(0x3b82f6, 2.5, 100);
  sapphireLight.position.set(20, 20, 20);
  scene.add(sapphireLight);

  const azureLight = new THREE.PointLight(0x06b6d4, 1.8, 100);
  azureLight.position.set(-20, -20, 15);
  scene.add(azureLight);

  // Floating Geometries (Dodecahedrons & Icosahedrons)
  const geometries = [
    new THREE.DodecahedronGeometry(1.5, 0),
    new THREE.IcosahedronGeometry(1.2, 0)
  ];
  
  const crystals = [];
  const crystalCount = 20;

  for (let i = 0; i < crystalCount; i++) {
    const isSapphire = Math.random() > 0.4;
    const material = new THREE.MeshPhysicalMaterial({
      color: isSapphire ? 0x3b82f6 : 0x06b6d4,
      metalness: 0.9,
      roughness: 0.1,
      transmission: 0.8,
      thickness: 1.5,
      transparent: true,
      opacity: 0.4,
      wireframe: i % 4 === 0
    });

    const mesh = new THREE.Mesh(geometries[i % 2], material);
    mesh.position.set(
      (Math.random() - 0.5) * 60,
      (Math.random() - 0.5) * 60,
      (Math.random() - 0.5) * 30
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    scene.add(mesh);

    crystals.push({
      mesh,
      rotSpeed: (Math.random() - 0.5) * 0.01,
      floatSpeed: 0.002 + Math.random() * 0.004,
      offset: Math.random() * Math.PI * 2
    });
  }

  // Sapphire Particle Field
  const particlesGeo = new THREE.BufferGeometry();
  const particlesCount = 2000;
  const positions = new Float32Array(particlesCount * 3);
  for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 140;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 140;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 140;
  }
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({
    color: 0x3b82f6,
    size: 0.08,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    const time = performance.now() * 0.001;

    crystals.forEach(c => {
      c.mesh.rotation.x += c.rotSpeed;
      c.mesh.rotation.y += c.rotSpeed * 1.5;
      c.mesh.position.y += Math.sin(time + c.offset) * 0.012;
    });

    particles.rotation.y += 0.0002;

    camera.position.x += (mouseX * 35 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 35 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();
}

// ─── NAVBAR ─────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar change
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Progress bar update
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('scroll-progress').style.width = scrolled + '%';

    updateActiveNav();
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        // close mobile menu
        document.getElementById('nav-links').classList.remove('open');
      }
    });
  });

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 200) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.section === current) link.classList.add('active');
    });
  }
}

// ─── HAMBURGER ──────────────────────────────────────
function initHamburger() {
  const ham = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  ham.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    ham.classList.toggle('active');
  });
}

// ─── TYPEWRITER ─────────────────────────────────────
function initTypewriter() {
  const words = [
    'CSE Student',
    'C/C++ Developer',
    'Java Developer',
    'Python Developer',
    'Problem Solver',
    'Full-Stack Chat App Builder',
    'Future SDE @ FAANG',
    'LeetCoder',
    'GATE Aspirant',
  ];
  const el = document.getElementById('typewriter');
  let wordIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const word = words[wordIdx];
    if (!deleting) {
      el.textContent = word.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = word.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 60 : 100);
  }
  type();
}

// ─── SCROLL ANIMATIONS (Intersection Observer) ──────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.skill-category, .project-card, .company-card, .contact-card').forEach(el => {
    observer.observe(el);
  });

  // Add visible class with CSS transition for project cards
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.transition = `all 0.6s ease ${i * 0.1}s`;
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
  });
}

// ─── SKILL BARS ─────────────────────────────────────
function initSkillBars() {
  const categories = document.querySelectorAll('.skill-category');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Find all bars within this specific category
        const bars = entry.target.querySelectorAll('.skill-bar-fill');
        bars.forEach(bar => {
          const w = bar.getAttribute('data-width') || bar.dataset.width;
          setTimeout(() => {
            bar.style.width = w + '%';
          }, 400); // Wait for the category fade-in to start
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  categories.forEach(cat => observer.observe(cat));

  // Also handle learning bars in Education (since they don't have cat parent)
  const learningBars = document.querySelectorAll('.learning-bar');
  const lObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.getAttribute('data-width');
        setTimeout(() => { entry.target.style.width = w + '%'; }, 200);
        lObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  learningBars.forEach(b => lObs.observe(b));
}

// ─── TIMELINE OBSERVER ──────────────────────────────
function initTimelineObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 100);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline-card').forEach(card => observer.observe(card));
}

// ─── PROJECT / SKILL CARD TILT EFFECT ───────────────
function initTiltCards() {
  document.querySelectorAll('[data-tilt], .skill-category, .company-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ─── CONTACT FORM ───────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('.btn-icon');
    btn.disabled = true;
    btnText.textContent = 'Sending...';
    btnIcon.textContent = '⏳';
    setTimeout(() => {
      btnText.textContent = 'Message Sent! ✓';
      btnIcon.textContent = '🎉';
      btn.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
      form.reset();
      setTimeout(() => {
        btn.disabled = false;
        btnText.textContent = 'Send Message';
        btnIcon.textContent = '🚀';
        btn.style.background = '';
      }, 3000);
    }, 1500);
  });
}

// ─── BACK TO TOP ─────────────────────────────────────
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── SKILL PARTICLE ROW (Marquee effect) ─────────────
function initParticleRows() {
  const container = document.querySelector('.skills-universe');
  if (!container) return;

  const items = [
    'C Programming', 'C++', 'Java', 'Python', 'Firebase', 'Google Auth',
    'Arrays', 'Loops', 'Data Structures', 'ChatGPT', 'Copilot',
    'Linux', 'DSA', 'LeetCode', 'GATE 2027', 'AWS (Soon)', 'Problem Solving'
  ];

  const doubled = [...items, ...items];
  const row = document.createElement('div');
  row.className = 'skill-particles-row';
  row.style.cssText = `
    display: flex; align-items: center; gap: 20px;
    white-space: nowrap; width: max-content;
    animation: marqueeScroll 30s linear infinite;
  `;

  doubled.forEach(item => {
    const span = document.createElement('span');
    span.className = 'skill-tag';
    span.textContent = item;
    row.appendChild(span);
  });

  container.innerHTML = '';
  container.style.overflow = 'hidden';
  container.appendChild(row);
}

// ─── MARQUEE CSS INJECTION ───────────────────────────
const style = document.createElement('style');
style.textContent = `
@keyframes marqueeScroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.skill-category.visible {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
.project-card.visible {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
.company-card.visible {
  opacity: 1 !important;
}
`;
document.head.appendChild(style);

// ─── GSAP HERO PARALLAX (if GSAP loaded) ─────────────
window.addEventListener('load', () => {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.hero-content', {
      y: -60,
      opacity: 0.4,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.hero-3d-object', {
      y: -100,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Section reveal animations
    gsap.utils.toArray('.section-header').forEach(header => {
      gsap.from(header, {
        y: 40, opacity: 0, duration: 0.8,
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });
  }
});

// ─── CURSOR GLOW EFFECT ──────────────────────────────
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.style.cssText = `
    position: fixed;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,160,23,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();

// ─── INTERSECTION OBSERVER FOR SKILL CATEGORIES ──────
(function initSkillCategoryAnim() {
  const cats = document.querySelectorAll('.skill-category');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cats.forEach(cat => {
    cat.style.transition = `opacity 0.6s ease, transform 0.6s ease`;
    obs.observe(cat);
  });
})();

// ─── SECTION APPEAR ──────────────────────────────────
(function initSectionFade() {
  const projectCards = document.querySelectorAll('.project-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  projectCards.forEach(c => obs.observe(c));
})();

// ─── COMPANY CARD COUNTER ANIMATION ──────────────────
(function initCompanyAnim() {
  const cards = document.querySelectorAll('.company-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 120);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  cards.forEach(c => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(30px)';
    c.style.transition = 'all 0.6s ease';
    obs.observe(c);
  });
})();

console.log('%c✨ HARISH P PORTFOLIO', 'color: #d4a017; font-size: 20px; font-weight: bold; font-family: monospace;');
console.log('%c Built with Three.js + GSAP + Vanilla JS | Dark Gold Theme', 'color: #00c896; font-family: monospace;');
