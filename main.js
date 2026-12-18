// Scroll reveal
document.getElementById('current-year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('section').forEach(s => observer.observe(s));

// Typing animation
const words = ['UI Engineer', 'Angular Micro-Frontend Architect', '@ Cognizant | Spectrum', 'GraphQL & TypeScript', 'AI-Assisted Delivery'];
const el = document.getElementById('typed');
let wordIdx = 0, charIdx = 0, deleting = false;

function type() {
    const current = words[wordIdx];
    if (!deleting) {
        el.textContent = current.substring(0, charIdx++);
        if (charIdx > current.length) { deleting = true; setTimeout(type, 1500); return; }
    } else {
        el.textContent = current.substring(0, charIdx--);
        if (charIdx < 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; charIdx = 0; setTimeout(type, 400); return; }
    }
    setTimeout(type, deleting ? 50 : 100);
}
type();

// Hamburger menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !expanded);
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
}));

// Back to top
const btt = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
    btt.classList.toggle('visible', window.scrollY > 400);
});
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Scroll-spy: highlight active nav link
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// Dark mode toggle
const themeBtn = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') document.documentElement.classList.add('dark');
themeBtn.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
