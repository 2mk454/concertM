// static/space.js
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация кнопки "Наверх"
    initBackToTop();

    // Плавная прокрутка к якорям
    initSmoothScroll();
});

function initBackToTop() {
    const backToTop = document.querySelector('.back_to_top');

    if (!backToTop) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav_link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Делаем функцию глобальной
window.scrollToTop = scrollToTop;