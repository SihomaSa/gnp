/* =========================
NAVBAR SCROLL
========================= */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* =========================
MENÚ MÓVIL
========================= */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenu = document.getElementById('closeMenu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

menuToggle.addEventListener('click', () => {
    const active = mobileMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active', active);
    document.body.style.overflow = active ? 'hidden' : 'auto';
});

closeMenu.addEventListener('click', closeMenuFn);
menuOverlay.addEventListener('click', closeMenuFn);
mobileNavLinks.forEach(link => link.addEventListener('click', closeMenuFn));

function closeMenuFn() {
    mobileMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}