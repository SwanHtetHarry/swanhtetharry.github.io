const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Typewriter ----------
const typeText = document.getElementById('typeText');
const phrases = [
  'Machine Learning Engineer',
  'Applied AI Builder',
  'Computer Vision Developer',
  'Data Science Enthusiast'
];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typeText) return;
  const phrase = phrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    typeText.textContent = phrase.slice(0, charIndex);
    if (charIndex === phrase.length) {
      deleting = true;
      return setTimeout(typeLoop, reduceMotion ? 800 : 1350);
    }
  } else {
    charIndex--;
    typeText.textContent = phrase.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, reduceMotion ? 1 : (deleting ? 36 : 68));
}
typeLoop();

// ---------- AnimatedContent-inspired scroll entrances ----------
const reveals = document.querySelectorAll('.reveal');
reveals.forEach(el => {
  if (el.classList.contains('ac-stagger')) {
    [...el.children].forEach((child, i) => child.style.setProperty('--ac-child-delay', `${i * 80}ms`));
  }
});
if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach(el => el.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
  reveals.forEach(el => revealObserver.observe(el));
}

// ---------- Floating nav indicator + active section ----------
const sections = document.querySelectorAll('main section[id]');
const navLinks = [...document.querySelectorAll('.nav-link')];
const navIndicator = document.getElementById('navIndicator');

let previousNav = null;
let navAnimations = [];
const navMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function moveNavIndicator(link, animate = false) {
  if (!navIndicator || !link) return;
  const layer = navIndicator.parentElement;
  const r = link.getBoundingClientRect(), l = layer.getBoundingClientRect();
  const next = {x:r.left-l.left,y:r.top-l.top,w:r.width,h:r.height};
  const old = previousNav;
  previousNav = next;
  navAnimations.forEach(a => a.cancel()); navAnimations = [];
  layer.querySelectorAll('.nav-droplet').forEach(el=>el.remove());
  Object.assign(navIndicator.style,{left:`${next.x}px`,top:`${next.y}px`,width:`${next.w}px`,height:`${next.h}px`,transform:'none'});
  if (!animate || !old || navMotion.matches || Math.abs(old.x-next.x)+Math.abs(old.y-next.y)<2 || !navIndicator.animate) return;
  const dx=old.x+old.w/2-next.x-next.w/2,dy=old.y+old.h/2-next.y-next.h/2;
  navAnimations.push(navIndicator.animate([{transform:`translate(${dx}px,${dy}px) scale(.85)`},{transform:`translate(${dx*.5}px,${dy*.5}px) scale(.46,.8)`,offset:.36},{transform:'scale(1.12,.94)',offset:.83},{transform:'scale(1)'}],{duration:600,easing:'cubic-bezier(.22,.8,.25,1)'}));
  for(let i=0;i<15;i++){
    const d=document.createElement('i'); d.className='nav-droplet';
    const size=8+Math.random()*12, x=old.x+old.w/2, y=old.y+old.h/2;
    Object.assign(d.style,{width:`${size}px`,height:`${size}px`,left:`${x-size/2}px`,top:`${y-size/2}px`,background:['#3b82f6','#67a5ff','#2563eb'][i%3]});layer.append(d);
    const sx=(Math.random()-.5)*60,sy=(Math.random()-.5)*100;
    const anim=d.animate([{transform:'scale(.6)',opacity:1},{transform:`translate(${sx}px,${sy}px) scale(1)`,offset:.25},{transform:`translate(${-dx*.75+sx*.3}px,${-dy*.75+sy*.3}px) scale(.85)`,offset:.7},{transform:`translate(${-dx}px,${-dy}px) scale(.15)`,opacity:0}],{duration:450+Math.random()*300,easing:'ease-in-out',fill:'forwards'});
    anim.onfinish=()=>d.remove();navAnimations.push(anim);
  }
}
function setActiveNav(id) {
  const active = navLinks.find(link => link.getAttribute('href') === `#${id}`);
  if (!active) return;
  const changed = !active.classList.contains('active');
  navLinks.forEach(link => {link.classList.toggle('active',link===active);if(link===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  if(changed || !previousNav) moveNavIndicator(active,changed);
}

const navObserver = new IntersectionObserver(entries => {
  const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) setActiveNav(visible.target.id);
}, { rootMargin: '-32% 0px -58% 0px', threshold: [0, .1, .25, .5] });
sections.forEach(section => navObserver.observe(section));
window.addEventListener('load', () => moveNavIndicator(document.querySelector('.nav-link.active')));
window.addEventListener('resize', () => moveNavIndicator(document.querySelector('.nav-link.active')));
navLinks.forEach(link => link.addEventListener('click', () => setActiveNav(link.hash.slice(1))));
setActiveNav('home');
document.fonts?.ready.then(()=>moveNavIndicator(document.querySelector('.nav-link.active')));

// ---------- Portfolio tabs ----------
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('active'));
  panels.forEach(p => p.classList.remove('active'));
  tab.classList.add('active');
  const panel = document.getElementById(`${tab.dataset.tab}-panel`);
  if (panel) panel.classList.add('active');
}));

// ---------- Effects toggle ----------
const effectsToggle = document.getElementById('effectsToggle');
if (effectsToggle) {
  effectsToggle.addEventListener('click', () => {
    document.body.classList.toggle('effects-off');
    effectsToggle.textContent = document.body.classList.contains('effects-off') ? '○' : '✦';
  });
}

// ---------- Cursor light + parallax ----------
const cursorGlow = document.getElementById('cursorGlow');
const cursorDot = document.getElementById('cursorDot');
const ambientLeft = document.querySelector('.ambient-left');
const ambientRight = document.querySelector('.ambient-right');
let mouseX = innerWidth / 2;
let mouseY = innerHeight / 2;
let smoothX = mouseX;
let smoothY = mouseY;

window.addEventListener('pointermove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  document.documentElement.style.setProperty('--mouse-x', `${(mouseX / innerWidth) * 100}%`);
  document.documentElement.style.setProperty('--mouse-y', `${(mouseY / innerHeight) * 100}%`);
  if (ambientLeft) ambientLeft.style.transform = `translate3d(${(mouseX-innerWidth/2)*.018}px, ${(mouseY-innerHeight/2)*.018}px, 0)`;
  if (ambientRight) ambientRight.style.transform = `translate3d(${(mouseX-innerWidth/2)*-.014}px, ${(mouseY-innerHeight/2)*-.014}px, 0)`;
}, { passive:true });

function animateCursor() {
  smoothX += (mouseX - smoothX) * .16;
  smoothY += (mouseY - smoothY) * .16;
  if (cursorGlow) { cursorGlow.style.left = `${smoothX}px`; cursorGlow.style.top = `${smoothY}px`; }
  if (cursorDot) { cursorDot.style.left = `${mouseX}px`; cursorDot.style.top = `${mouseY}px`; }
  requestAnimationFrame(animateCursor);
}
if (!reduceMotion) animateCursor();

// ---------- 3D tilt cards ----------
function addTilt(el, strength = 7, lift = 0) {
  if (!el || reduceMotion || matchMedia('(hover:none)').matches) return;
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - .5) * strength;
    const rx = (.5 - py) * strength;
    el.style.setProperty('--card-x', `${px * 100}%`);
    el.style.setProperty('--card-y', `${py * 100}%`);
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${lift}px)`;
  });
  el.addEventListener('pointerleave', () => {
    el.style.transform = '';
  });
}

addTilt(document.querySelector('.tilt-card'), 11, -2);
document.querySelectorAll('.project-card').forEach(el => addTilt(el, 5, -4));
document.querySelectorAll('.stat-card, .info-card').forEach(el => addTilt(el, 3.5, -2));

// ---------- Magnetic buttons ----------
if (!reduceMotion && !matchMedia('(hover:none)').matches) {
  document.querySelectorAll('.btn, .details-btn').forEach(btn => {
    if (btn.closest('.resume-magnet')) return;
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width/2);
      const dy = e.clientY - (r.top + r.height/2);
      btn.style.transform = `translate(${dx*.08}px, ${dy*.12}px) translateY(-2px)`;
    });
    btn.addEventListener('pointerleave', () => btn.style.transform = '');
  });
}

// ---------- Count-up stats ----------
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting || entry.target.dataset.counted) return;
    const el = entry.target;
    const target = Number(el.textContent.trim());
    el.dataset.counted = 'true';
    if (reduceMotion) return;
    const start = performance.now();
    const duration = 950;
    function tick(now) {
      const p = Math.min(1, (now-start)/duration);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    el.textContent = '0';
    requestAnimationFrame(tick);
  });
}, { threshold:.65 });
statNumbers.forEach(el => statsObserver.observe(el));

// ---------- Contact form ----------
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:swanzhtet96@gmail.com?subject=${subject}&body=${body}`;
  });
}

// ---------- Animated starfield ----------
const canvas = document.getElementById('stars');
const ctx = canvas ? canvas.getContext('2d') : null;
let stars = [];
let starDpr = 1;
let starTime = 0;

function resizeStars() {
  if (!canvas || !ctx) return;
  starDpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * starDpr;
  canvas.height = innerHeight * starDpr;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(starDpr, 0, 0, starDpr, 0, 0);
  const count = Math.max(85, Math.floor((innerWidth * innerHeight) / 13000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.25 + .22,
    a: Math.random() * .55 + .18,
    speed: Math.random() * .045 + .012,
    phase: Math.random() * Math.PI * 2,
    twinkle: Math.random() * .018 + .006,
    depth: Math.random() * .9 + .1
  }));
}

function drawStars() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  starTime += 1;
  const offsetX = (mouseX - innerWidth/2) * .012;
  const offsetY = (mouseY - innerHeight/2) * .012;
  stars.forEach(s => {
    s.y += s.speed;
    if (s.y > innerHeight + 4) { s.y = -4; s.x = Math.random() * innerWidth; }
    const alpha = Math.max(.08, s.a + Math.sin(starTime*s.twinkle+s.phase)*.22);
    const x = s.x - offsetX*s.depth;
    const y = s.y - offsetY*s.depth;
    ctx.beginPath();
    ctx.arc(x, y, s.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(207,225,255,${alpha})`;
    ctx.fill();
    if (s.r > 1.15 && alpha > .55) {
      ctx.fillRect(x-3, y-.22, 6, .44);
      ctx.fillRect(x-.22, y-3, .44, 6);
    }
  });
  if (!reduceMotion) requestAnimationFrame(drawStars);
}
resizeStars();
drawStars();
window.addEventListener('resize', resizeStars);

// ---------- Shooting stars ----------
const shootingStars = document.getElementById('shootingStars');
function spawnShootingStar() {
  if (!shootingStars || reduceMotion || document.body.classList.contains('effects-off')) return;
  const star = document.createElement('i');
  star.className = 'shooting-star';
  star.style.left = `${55 + Math.random()*45}%`;
  star.style.top = `${Math.random()*38}%`;
  shootingStars.appendChild(star);
  setTimeout(() => star.remove(), 1400);
}
if (!reduceMotion) {
  setInterval(() => {
    if (Math.random() > .35) spawnShootingStar();
  }, 3200);
}
