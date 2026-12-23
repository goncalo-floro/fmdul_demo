// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

function definirMenu(aberto) {
    mainNav.classList.toggle('open', aberto);
    menuToggle.setAttribute('aria-expanded', aberto);
    menuToggle.textContent = aberto ? 'Fechar' : 'Menu';
}
menuToggle.addEventListener('click', () => definirMenu(!mainNav.classList.contains('open')));
mainNav.addEventListener('click', e => { if (e.target.closest('a')) definirMenu(false); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        definirMenu(false);
        menuToggle.focus();
    }
});

// ===== SECÇÃO ATIVA NO MENU =====
const navLinks = [...document.querySelectorAll('.nav-list a')];
const observador = new IntersectionObserver(entradas => {
    entradas.forEach(({ target, isIntersecting }) => {
        const link = navLinks.find(l => l.hash === `#${target.id}`);
        if (!link) return;
        if (isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
    });
}, { rootMargin: '-40% 0px -59% 0px' });
document.querySelectorAll('section[id]').forEach(s => observador.observe(s));

// ===== FORMULÁRIO =====
// Os botões "Pedir informação" já deixam o assunto escolhido
const assunto = document.getElementById('assunto');
document.querySelectorAll('[data-assunto]').forEach(botao => {
    botao.addEventListener('click', () => { assunto.value = botao.dataset.assunto; });
});

// Demonstração: nada é enviado nem guardado
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formEstado').textContent =
        'Este site é uma demonstração, por isso a mensagem não foi enviada.';
});
