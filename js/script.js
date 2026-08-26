// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
});

// Fechar menu ao clicar num link (mobile)
document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('open');
    });
});

// ===== SLIDER =====
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let interval;

// Criar dots
slides.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll('span');

function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentSlide = index;
    const offset = -index * 100;
    document.querySelector('.slider-container').style.transform = `translateX(${offset}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}
function prevSlide() {
    goToSlide(currentSlide - 1);
}

nextBtn.addEventListener('click', () => { clearInterval(interval); nextSlide(); startAutoSlide(); });
prevBtn.addEventListener('click', () => { clearInterval(interval); prevSlide(); startAutoSlide(); });

function startAutoSlide() {
    interval = setInterval(nextSlide, 5000);
}
startAutoSlide();

// Inicializar
goToSlide(0);

// ===== SCROLL ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-list a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});