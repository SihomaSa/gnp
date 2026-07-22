(function() {
    setTimeout(function() {
        if (typeof gsap === 'undefined') {
            console.warn('GSAP no está cargado para Clientes y Socios');
            return;
        }

        // Observer para animaciones
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animar encabezado de clientes
                    gsap.to('.clientes-encabezado', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    });

                    // Animar carrusel de clientes
                    gsap.to('.clientes-carousel-wrapper', {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power2.out',
                        delay: 0.3
                    });

                    // Animar sección de socios
                    gsap.to('.seccion-socios', {
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        ease: 'back.out(1.1)',
                        delay: 0.6
                    });

                    // Animar tarjetas de socios individualmente
                    gsap.to('.socio-tarjeta', {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'power2.out',
                        delay: 1
                    });

                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });

        const clientesSociosSection = document.querySelector('.clientes-socios');
        if (clientesSociosSection) {
            observer.observe(clientesSociosSection);
        }

        // Inicializar opacidad de tarjetas de socios
        gsap.set('.socio-tarjeta', { opacity: 0, y: 40 });

    }, 300);
})();
