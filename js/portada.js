const swiper = new Swiper('.swiper', {
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: 800,
});

/* =========================
THREE.JS BACKGROUND (FIX 100%)
========================= */
const canvas = document.getElementById('bg-canvas');
const container = document.querySelector('.hero');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
});

camera.position.z = 5;

function resizeRenderer() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
}

resizeRenderer();
window.addEventListener('resize', resizeRenderer);

// Partículas
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 100;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(posArray, 3)
);

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0xA008B2,
    transparent: true,
    opacity: 0.3
});

const particlesMesh = new THREE.Points(
    particlesGeometry,
    particlesMaterial
);

scene.add(particlesMesh);

// Animación
function animate() {
    requestAnimationFrame(animate);
    particlesMesh.rotation.y += 0.001;
    particlesMesh.rotation.x += 0.0005;
    renderer.render(scene, camera);
}
animate();

/* =========================
GSAP ANIMATIONS
========================= */
gsap.from('.hero-label', { opacity: 0, y: 30, duration: 0.8, delay: 0.2 });
gsap.from('.hero-title', { opacity: 0, y: 50, duration: 1, delay: 0.4 });
gsap.from('.hero-description', { opacity: 0, y: 30, duration: 0.8, delay: 0.6 });
gsap.from('.hero-stats', { opacity: 0, y: 30, duration: 0.8, delay: 0.8 });
gsap.from('.hero-buttons', { opacity: 0, y: 30, duration: 0.8, delay: 1 });
gsap.from('.hero-carousel', { opacity: 0, x: 100, duration: 1.2, delay: 0.6 });
gsap.from('.partners-badge', { opacity: 0, y: 50, duration: 0.8, delay: 1.2 });


