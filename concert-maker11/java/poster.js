// static/poster.js
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация фильтров
    initFilters();

    // Инициализация кнопки "Наверх"
    initBackToTop();

    // Инициализация поиска (опционально)
    initSearch();
});

function initFilters() {
    const filters = document.querySelectorAll('.poster_filter');
    const cards = document.querySelectorAll('.poster_card');

    filters.forEach(filter => {
        filter.addEventListener('click', function(e) {
            e.preventDefault();

            // Убираем активный класс у всех фильтров
            filters.forEach(f => f.classList.remove('active'));

            // Добавляем активный класс текущему фильтру
            this.classList.add('active');

            const filterValue = this.dataset.filter;

            let visibleCount = 0;

            // Фильтруем карточки
            cards.forEach(card => {
                let show = false;

                if (filterValue === 'all') {
                    show = true;
                } else if (filterValue === 'today') {
                    // Фильтр "Сегодня" - заглушка
                    show = card.dataset.date === '2024-06-15';
                } else if (filterValue === 'week') {
                    // Фильтр "Эта неделя" - заглушка
                    show = ['2024-06-15', '2024-06-18', '2024-06-20'].includes(card.dataset.date);
                } else if (filterValue === 'month') {
                    // Фильтр "Этот месяц" - заглушка
                    show = card.dataset.date.startsWith('2024-06');
                } else {
                    // Фильтр по жанру
                    show = card.dataset.genre === filterValue;
                }

                if (show) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Показываем сообщение если нет результатов
            showNoResultsMessage(visibleCount === 0);
        });
    });
}

function showNoResultsMessage(show) {
    const grid = document.querySelector('.poster_grid');
    let message = document.querySelector('.no-results');

    if (show) {
        if (!message) {
            message = document.createElement('div');
            message.className = 'no-results';
            message.textContent = 'Нет мероприятий по выбранному фильтру';
            grid.appendChild(message);
        }
    } else {
        if (message) {
            message.remove();
        }
    }
}

function initSearch() {
    // Можно добавить поле поиска, если нужно
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Поиск по исполнителям...';
    searchInput.className = 'poster_search';

    // Добавить в DOM если нужно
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