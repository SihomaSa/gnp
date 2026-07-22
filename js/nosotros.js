
(function () {
    setTimeout(function () {
        if (typeof gsap === 'undefined') {
            console.warn('GSAP no está cargado para Nosotros');
            return;
        }

        // Observer para animaciones
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animar encabezado
                    gsap.to('.nosotros-encabezado', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    });

                    // Animar historia
                    gsap.to('.nosotros-historia', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out',
                        delay: 0.3
                    });

                    // Animar misión y visión
                    gsap.to('.nosotros-mision-vision', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out',
                        delay: 0.5
                    });

                    // Animar valores
                    gsap.to('.nosotros-valores', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out',
                        delay: 0.7
                    });

                    // Animar items de valores con stagger
                    gsap.to('.valor-item', {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.1,
                        ease: 'power2.out',
                        delay: 0.9
                    });

                    // Animar CTA
                    gsap.to('.nosotros-cta', {
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        ease: 'back.out(1.1)',
                        delay: 1.2
                    });

                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });

        const nosotrosSection = document.querySelector('.nosotros');
        if (nosotrosSection) {
            observer.observe(nosotrosSection);
        }

        // Inicializar opacidad de items de valores
        gsap.set('.valor-item', { opacity: 0, y: 40 });

    }, 300);
})();
