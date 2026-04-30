const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? '×' : '☰';
  });
}

const rain = document.querySelector('.diamond-rain');
if (rain) {
  const diamondCount = window.innerWidth < 700 ? 22 : 42;
  for (let i = 0; i < diamondCount; i++) {
    const diamond = document.createElement('span');
    diamond.className = 'diamond';
    diamond.style.left = `${Math.random() * 100}%`;
    diamond.style.animationDuration = `${8 + Math.random() * 12}s`;
    diamond.style.animationDelay = `${Math.random() * -18}s`;
    diamond.style.width = `${5 + Math.random() * 7}px`;
    diamond.style.height = diamond.style.width;
    rain.appendChild(diamond);
  }
}

const revealItems = document.querySelectorAll('.section-reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener('load', () => {
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.background = 'linear-gradient(135deg, #fbf6ee, #ead8b7)';
      img.alt = 'Luxury jewellery image';
    });
  });
});
