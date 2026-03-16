// Простейшая анимация, которая точно будет работать
window.onload = function() {

    // 1. Анимация заголовка
    let title = document.querySelector('.title');
    title.style.transition = 'all 2s';
    title.style.opacity = '1';

    // 2. Анимация подзаголовка
    let lowerTitle = document.querySelector('.lower_title');
    lowerTitle.style.transition = 'all 2s';
    lowerTitle.style.opacity = '1';

    // 3. Анимация всех контактов
    let contacts = document.querySelectorAll('.contact_info');
    for (let i = 0; i < contacts.length; i++) {
        contacts[i].style.transition = 'all 2s';
        contacts[i].style.opacity = '1';
    }

    // 4. Анимация меню
    let menu = document.querySelector('.dropping_menu');
    menu.style.transition = 'all 2s';
    menu.style.opacity = '1';

    // 5. Анимация верхнего меню
    let upperMenu = document.querySelector('.upper_menu');
    upperMenu.style.transition = 'all 2s';
    upperMenu.style.opacity = '1';

    // 6. Мигание ссылок при наведении
    let links = document.querySelectorAll('.link');
    for (let i = 0; i < links.length; i++) {
        links[i].onmouseover = function() {
            this.style.backgroundColor = 'red';
            this.style.transform = 'scale(1.2)';
            this.style.transition = 'all 0.5s';
        }
        links[i].onmouseout = function() {
            this.style.backgroundColor = 'rgb(24, 25, 20)';
            this.style.transform = 'scale(1)';
        }
    }
}

// Делаем все элементы невидимыми в начале
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.title').style.opacity = '0';
    document.querySelector('.lower_title').style.opacity = '0';

    let contacts = document.querySelectorAll('.contact_info');
    for (let i = 0; i < contacts.length; i++) {
        contacts[i].style.opacity = '0';
    }

    document.querySelector('.dropping_menu').style.opacity = '0';
    document.querySelector('.upper_menu').style.opacity = '0';
});