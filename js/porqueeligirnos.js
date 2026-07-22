
(function () {
    setTimeout(function () {
        if (typeof gsap === 'undefined') {
            console.warn('GSAP no está cargado para Por Qué Elegirnos');
            return;
        }

        // Usar IntersectionObserver para animar cuando entre en vista
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animar encabezado
                    gsap.to('.porque-elegirnos-encabezado', {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    });

                    // Animar tarjetas de ventajas con stagger
                    gsap.to('.ventaja-tarjeta', {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'power2.out',
                        delay: 0.3
                    });

                    // Animar sección de estadísticas
                    gsap.to('.estadisticas-seccion', {
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        ease: 'back.out(1.2)',
                        delay: 0.8
                    });

                    // Animar números de estadísticas con efecto contador
                    const estadisticasNumeros = document.querySelectorAll('.estadistica-numero');
                    estadisticasNumeros.forEach((numero, index) => {
                        const textoCompleto = numero.textContent;
                        const numeroSolo = textoCompleto.replace(/[^0-9]/g, '');
                        const signo = textoCompleto.replace(/[0-9]/g, '');

                        gsap.from(numero, {
                            textContent: 0,
                            duration: 2,
                            delay: 1.2 + (index * 0.1),
                            ease: 'power1.out',
                            snap: { textContent: 1 },
                            onUpdate: function () {
                                const valorActual = Math.ceil(this.targets()[0].textContent);
                                numero.textContent = valorActual + signo;
                            }
                        });
                    });

                    // Desconectar observer después de animar
                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });

        // Observar la sección
        const porqueElegirnosSection = document.querySelector('.porque-elegirnos');
        if (porqueElegirnosSection) {
            observer.observe(porqueElegirnosSection);
        }
    }, 300);
})();
