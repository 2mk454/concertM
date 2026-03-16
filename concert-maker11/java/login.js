function validateLoginForm() {
    const username = document.getElementById('username');
    const password = document.getElementById('password');

    if (!username.value || username.value.length < 3) {
        alert('Введите корректное имя пользователя');
        return false;
    }

    if (!password.value || password.value.length < 6) {
        alert('Введите корректный пароль');
        return false;
    }

    return true;
}