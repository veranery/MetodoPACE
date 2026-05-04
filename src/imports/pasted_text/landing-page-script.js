// Script para Landing Page - MÃ¡quina de Vendas

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {

    // Smooth scroll para links internos
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // AnimaÃ§Ã£o de scroll reveal para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Adiciona animaÃ§Ã£o aos cards
    const cards = document.querySelectorAll('.stat-card, .service-card, .pricing-card, .problem-list li');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Adiciona efeito de parallax sutil nos cÃ­rculos decorativos
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const circles = document.querySelectorAll('.decorative-circle');
        circles.forEach((circle, index) => {
            const speed = (index + 1) * 0.3;
            circle.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Tracking de cliques nos botÃµes (exemplo para Google Analytics)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            console.log('BotÃ£o clicado:', buttonText);

            // Se vocÃª usar Google Analytics, descomente a linha abaixo:
            // gtag('event', 'click', { 'event_category': 'Button', 'event_label': buttonText });

            // Se vocÃª usar Facebook Pixel, descomente a linha abaixo:
            // fbq('track', 'Lead');
        });
    });

    // Contador animado para nÃºmeros (exemplo: +20 mil seguidores)
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString('pt-BR');
        }, 16);
    }

    // Observa quando os nÃºmeros aparecem na tela para animar
    const numberElements = document.querySelectorAll('[data-count]');
    const numberObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });

    numberElements.forEach(el => numberObserver.observe(el));

    // Sticky WhatsApp button com animaÃ§Ã£o
    const whatsappButton = document.querySelector('.whatsapp-float');
    if (whatsappButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                whatsappButton.style.opacity = '1';
                whatsappButton.style.visibility = 'visible';
            } else {
                whatsappButton.style.opacity = '0';
                whatsappButton.style.visibility = 'hidden';
            }
        });

        // Inicializa o botÃ£o como oculto
        whatsappButton.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
    }

    console.log('Landing Page carregada com sucesso! ðŸš€');
});

// FunÃ§Ã£o para adicionar evento de scroll reveal personalizado
function addScrollReveal(selector, options = {}) {
    const elements = document.querySelectorAll(selector);
    const defaultOptions = {
        threshold: 0.1,
        rootMargin: '0px',
        ...options
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, defaultOptions);

    elements.forEach(el => observer.observe(el));
}

// Exporta funÃ§Ãµes para uso externo (opcional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addScrollReveal };
}