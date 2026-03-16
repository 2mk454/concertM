// static/guests.js
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация FAQ
    initFAQ();

    // Инициализация кнопки "Наверх"
    initBackToTop();
});

function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq_question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function(e) {
            const faqItem = this.closest('.faq_item');

            // Закрыть другие открытые FAQ (опционально)
            // document.querySelectorAll('.faq_item.active').forEach(item => {
            //     if (item !== faqItem) {
            //         item.classList.remove('active');
            //         const otherToggle = item.querySelector('.faq_toggle');
            //         if (otherToggle) otherToggle.textContent = '▼';
            //     }
            // });

            // Переключить текущий
            faqItem.classList.toggle('active');

            // Меняем стрелочку
            const toggle = this.querySelector('.faq_toggle');
            if (faqItem.classList.contains('active')) {
                toggle.textContent = '▲';
            } else {
                toggle.textContent = '▼';
            }
        });
    });
}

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

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Делаем функцию глобальной
window.scrollToTop = scrollToTop;