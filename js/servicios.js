(function () {
    setTimeout(function () {
        if (typeof gsap === 'undefined') {
            console.warn('GSAP no está cargado');
            return;
        }

        // Usar IntersectionObserver para animar cuando entre en vista
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animar encabezado
                    gsap.to('.servicios-encabezado', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    });

                    // Animar tarjetas con stagger
                    gsap.to('.servicio-tarjeta', {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: 'power2.out'
                    });

                    // Animar CTA
                    gsap.to('.servicios-cta', {
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        ease: 'back.out(1.2)',
                        delay: 0.6
                    });

                    // Desconectar observer después de animar
                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });

        // Observar la sección
        const serviciosSection = document.querySelector('.servicios');
        if (serviciosSection) {
            observer.observe(serviciosSection);
        }
    }, 300);
})();
