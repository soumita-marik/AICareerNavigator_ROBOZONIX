// Handle mouse move effects on feature cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.feature-card, .career-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Update CSS variables for gradient position
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            
            // Calculate rotation
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-5px)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // Add floating animation to hero section icons
    const addFloatingIcons = () => {
        const hero = document.querySelector('.hero');
        const icons = [
            'fas fa-brain',
            'fas fa-cog',
            'fas fa-chart-network',
            'fas fa-code',
            'fas fa-robot',
            'fas fa-microchip'
        ];

        icons.forEach((iconClass, index) => {
            const icon = document.createElement('i');
            icon.className = `${iconClass} floating-icon`;
            icon.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 1 + 1}rem;
                opacity: 0.1;
                animation: float ${Math.random() * 4 + 6}s ease-in-out infinite;
                animation-delay: ${index * 0.5}s;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                color: var(--white);
            `;
            hero.appendChild(icon);
        });
    };

    addFloatingIcons();

    // Add scroll reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '20px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .career-card, .stat').forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });
});