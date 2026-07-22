
(function() {
    // Botón Scroll to Top
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-formulario');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterBoton = document.querySelector('.newsletter-boton');
    
    newsletterBoton.addEventListener('click', function(e) {
        e.preventDefault();
        const email = newsletterInput.value.trim();
        
        if (email && email.includes('@')) {
            // Aquí puedes agregar la lógica para enviar el email
            alert('¡Gracias! Nos pondremos en contacto contigo pronto.');
            newsletterInput.value = '';
        } else {
            alert('Por favor, ingresa un correo electrónico válido.');
        }
    });

    // Smooth scroll para enlaces del footer
    document.querySelectorAll('.footer-enlace').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animación del footer al entrar en vista
    if (typeof gsap !== 'undefined') {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    gsap.from('.footer-columna', {
                        opacity: 0,
                        y: 50,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: 'power2.out'
                    });
                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });

        const footerPrincipal = document.querySelector('.footer-principal');
        if (footerPrincipal) {
            observer.observe(footerPrincipal);
        }
    }
})();
