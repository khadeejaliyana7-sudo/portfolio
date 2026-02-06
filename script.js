const animatedItems = document.querySelectorAll('.skill-card, .exp-card');

window.addEventListener('scroll', () => {
    const triggerPoint = window.innerHeight * 0.85;

    animatedItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;

        if (itemTop < triggerPoint) {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }
    });
});
