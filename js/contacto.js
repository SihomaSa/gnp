(function() {
    setTimeout(function() {
        if (typeof gsap === 'undefined') {
            console.warn('GSAP no está cargado para Contacto');
            return;
        }

        // Observer para animaciones
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animar encabezado
                    gsap.to('.contacto-encabezado', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    });

                    // Animar grid de contacto
                    gsap.to('.contacto-grid', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out',
                        delay: 0.3
                    });

                    // Animar tarjetas individualmente
                    gsap.to('.contacto-tarjeta', {
                        opacity: 1,
                        x: 0,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: 'power2.out',
                        delay: 0.5
                    });

                    // Animar mapa
                    gsap.to('.contacto-mapa-contenedor', {
                        opacity: 1,
                        x: 0,
                        duration: 0.8,
                        ease: 'power2.out',
                        delay: 0.7
                    });

                    // Animar info adicional
                    gsap.to('.contacto-info-adicional', {
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        ease: 'back.out(1.1)',
                        delay: 0.9
                    });

                    // Animar redes sociales
                    gsap.to('.contacto-redes-sociales', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out',
                        delay: 1.1
                    });

                    // Animar tarjetas de redes sociales individualmente
                    gsap.to('.contacto-red-social-card', {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'power2.out',
                        delay: 1.3
                    });

                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });

        const contactoSection = document.querySelector('.contacto');
        if (contactoSection) {
            observer.observe(contactoSection);
        }

        // Inicializar opacidad y transformaciones
        gsap.set('.contacto-tarjeta', { opacity: 0, x: -50 });
        gsap.set('.contacto-mapa-contenedor', { opacity: 0, x: 50 });
        gsap.set('.contacto-red-social-card', { opacity: 0, y: 40 });

    }, 300);
})();
