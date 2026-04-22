/* ==========================================
   INTERACTIVE PARTICLE BACKGROUND
   ========================================== */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.6;
    this.speedY = (Math.random() - 0.5) * 0.6;
    this.color = `hsla(${Math.random() * 60 + 240}, 80%, 70%, ${Math.random() * 0.5 + 0.2})`;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (mouse.x !== null) {
      const dx = mouse.x - this.x, dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        this.x -= dx / dist * 1.5;
        this.y -= dy / dist * 1.5;
      }
    }
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 200);
  for (let i = 0; i < count; i++) particles.push(new Particle());
}
initParticles();

function connectParticles() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = dx * dx + dy * dy;
      if (dist < 12000) {
        ctx.strokeStyle = `rgba(124,58,237,${1 - dist / 12000})`;
        ctx.lineWidth = 0.4;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ==========================================
   TYPING EFFECT
   ========================================== */
const typedStrings = [
  "Software Engineer 🚀",
  "Creative Problem Solver 🧩",
  "Open Source Enthusiast 🐙",
  "AI/ML Lover 🎨"
  // ✏️ ADD YOUR OWN TITLES HERE
];
let strIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-output');

function typeLoop() {
  const current = typedStrings[strIdx];
  typedEl.textContent = current.substring(0, charIdx) + '|';

  if (!deleting) {
    charIdx++;
    if (charIdx > current.length) { deleting = true; setTimeout(typeLoop, 1500); return; }
  } else {
    charIdx--;
    if (charIdx === 0) { deleting = false; strIdx = (strIdx + 1) % typedStrings.length; }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

/* ==========================================
   NAVBAR SCROLL EFFECT
   ========================================== */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'));
});

/* ==========================================
   SCROLL ANIMATIONS
   ========================================== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

/* ==========================================
   ANIMATED COUNTERS
   ========================================== */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    let count = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const timer = setInterval(() => {
      count += step;
      if (count >= target) { count = target; clearInterval(timer); }
      el.textContent = count;
    }, 40);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

/* ==========================================
   SKILL BAR ANIMATION
   ========================================== */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width;
      skillObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-fill').forEach(el => skillObserver.observe(el));

/* ==========================================
   PROJECT FILTER
   ========================================== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});




/* ==========================================
   ROAD JOURNEY SCROLL ANIMATION
   ========================================== */
const roadStops = document.querySelectorAll('.road-stop');
const roadCar = document.getElementById('road-car');
const roadSection = document.getElementById('experience');

// Animate cards appearing
const roadObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      roadObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

roadStops.forEach(el => roadObserver.observe(el));

// Animated car that appears while scrolling through the experience section
if (roadCar && roadSection) {
  window.addEventListener('scroll', () => {
    const rect = roadSection.getBoundingClientRect();
    const sectionTop = rect.top;
    const sectionBottom = rect.bottom;
    const windowH = window.innerHeight;

    // Show car only when experience section is in view
    if (sectionTop < windowH && sectionBottom > 0) {
      roadCar.classList.add('driving');

      // Calculate car position along the road based on scroll progress
      const totalHeight = rect.height;
      const scrolledInto = windowH  - sectionTop;
      const speed = 2; // 🔥 increase this value to make it faster (1.2, 2, 3, etc.)

const progress = Math.min(Math.max((scrolledInto / totalHeight) * speed, 0),1);
      // Map progress to vertical position within the viewport
      const carTop = 20 + progress * 60; // moves from 20% to 80% of viewport
      roadCar.style.top = carTop + 'vh';
    } else {
      roadCar.classList.remove('driving');
    }
  });
}