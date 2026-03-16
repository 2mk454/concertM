/**
 * Валидация формы регистрации
 * Concert maker
 */

document.addEventListener('DOMContentLoaded', function() {
    // Получаем элементы формы
    const password = document.getElementById('password');
    const repeatPassword = document.getElementById('repeat_password');
    const form = document.querySelector('form');
    const username = document.getElementById('username');
    const email = document.getElementById('email');

    // Добавляем проверку пароля в реальном времени
    if (password && repeatPassword) {
        // Проверка при вводе
        password.addEventListener('input', checkPasswordMatch);
        repeatPassword.addEventListener('input', checkPasswordMatch);

        // Проверка силы пароля
        password.addEventListener('input', checkPasswordStrength);
    }

    // Проверка username в реальном времени (нет ли уже такого)
    if (username) {
        username.addEventListener('blur', checkUsernameAvailability);
    }

    // Проверка email формата
    if (email) {
        email.addEventListener('blur', validateEmail);
    }
});

/**
 * Проверка совпадения паролей
 */
function checkPasswordMatch() {
    const password = document.getElementById('password');
    const repeatPassword = document.getElementById('repeat_password');
    const errorDiv = document.getElementById('passwordError');
    const submitBtn = document.getElementById('submitBtn');

    if (!password || !repeatPassword || !errorDiv || !submitBtn) return;

    if (password.value !== repeatPassword.value) {
        errorDiv.style.display = 'block';
        repeatPassword.style.borderColor = 'red';
        submitBtn.disabled = true;
        return false;
    } else {
        errorDiv.style.display = 'none';
        repeatPassword.style.borderColor = '';
        submitBtn.disabled = false;
        return true;
    }
}

/**
 * Проверка силы пароля
 */
function checkPasswordStrength() {
    const password = document.getElementById('password');
    const strengthDiv = document.getElementById('passwordStrength');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');

    if (!password || !strengthDiv || !strengthFill || !strengthText) return;

    const value = password.value;

    // Показываем индикатор только если есть что-то введено
    if (value.length > 0) {
        strengthDiv.style.display = 'block';

        // Оценка сложности пароля
        let strength = 0;

        // Длина
        if (value.length >= 6) strength += 1;
        if (value.length >= 8) strength += 1;

        // Цифры
        if (/\d/.test(value)) strength += 1;

        // Заглавные буквы
        if (/[A-Z]/.test(value)) strength += 1;

        // Спецсимволы
        if (/[!@#$%^&*(),.?"":{}|<>]/.test(value)) strength += 1;

        // Обновляем индикатор
        const percentage = (strength / 5) * 100;
        strengthFill.style.width = percentage + '%';

        // Цвет и текст в зависимости от силы
        if (strength <= 2) {
            strengthFill.style.backgroundColor = 'red';
            strengthText.textContent = 'Сложность: слабый';
        } else if (strength <= 4) {
            strengthFill.style.backgroundColor = 'orange';
            strengthText.textContent = 'Сложность: средний';
        } else {
            strengthFill.style.backgroundColor = 'green';
            strengthText.textContent = 'Сложность: сильный';
        }
    } else {
        strengthDiv.style.display = 'none';
    }
}

/**
 * Проверка доступности username (имитация)
 * В реальности здесь должен быть запрос к серверу
 */
function checkUsernameAvailability() {
    const username = document.getElementById('username');

    if (!username || username.value.length < 3) return;

    // Здесь должен быть AJAX запрос к серверу
    // Например: fetch('/check-username?username=' + username.value)

    // Пока просто имитируем проверку
    const takenUsernames = ['admin', 'user', 'test']; // Запрещенные имена

    if (takenUsernames.includes(username.value.toLowerCase())) {
        showError(username, 'Это имя пользователя уже занято');
    } else {
        clearError(username);
    }
}

/**
 * Валидация email
 */
function validateEmail() {
    const email = document.getElementById('email');
    if (!email || !email.value) return;

    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

    if (!emailRegex.test(email.value)) {
        showError(email, 'Введите корректный email адрес');
    } else {
        clearError(email);
    }
}

/**
 * Вспомогательная функция показа ошибки
 */
function showError(element, message) {
    // Удаляем старую ошибку, если есть
    clearError(element);

    // Создаем новый элемент ошибки
    const error = document.createElement('div');
    error.className = 'field-error';
    error.style.color = 'red';
    error.style.fontSize = '12px';
    error.style.marginTop = '3px';
    error.textContent = message;

    element.style.borderColor = 'red';
    element.parentNode.appendChild(error);
}

/**
 * Вспомогательная функция очистки ошибки
 */
function clearError(element) {
    element.style.borderColor = '';
    const oldError = element.parentNode.querySelector('.field-error');
    if (oldError) {
        oldError.remove();
    }
}

/**
 * Главная функция валидации перед отправкой
 */
function validateForm() {
    // Проверка паролей
    if (!checkPasswordMatch()) {
        alert('Пароли не совпадают!');
        return false;
    }

    // Проверка длины пароля
    const password = document.getElementById('password');
    if (password.value.length < 6) {
        alert('Пароль должен быть минимум 6 символов');
        return false;
    }

    // Проверка username
    const username = document.getElementById('username');
    if (username.value.length < 3) {
        alert('Имя пользователя должно быть минимум 3 символа');
        return false;
    }

    // Проверка username на допустимые символы
    const usernameRegex = /^[A-Za-z0-9_]+$/;
    if (!usernameRegex.test(username.value)) {
        alert('Имя пользователя может содержать только латинские буквы, цифры и знак подчеркивания');
        return false;
    }

    // Проверка email, если он введен
    const email = document.getElementById('email');
    if (email.value) {
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
        if (!emailRegex.test(email.value)) {
            alert('Введите корректный email адрес');
            return false;
        }
    }

    // Если все проверки пройдены
    return true;
}

/**
 * Дополнительная функция для хеширования пароля на клиенте (опционально)
 * Но лучше использовать HTTPS и хеширование на сервере
 */
function hashPassword(password) {
    // Здесь можно добавить хеширование, если нужно
    // Например, с использованием crypto.subtle.digest
    return password;
}