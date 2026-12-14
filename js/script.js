// Бургер-меню
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
    burger.addEventListener('click', () => {
        const open = menu.classList.toggle('is-open');
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
    });
}

// Валидация формы записи на пробный урок
const form = document.getElementById('trial-form');
if (form) {
    const notice = document.getElementById('notice');
    const setError = (id, message) => {
        const input = document.getElementById(id);
        document.getElementById(id + '-err').textContent = message;
        input.closest('.field').classList.toggle('invalid', Boolean(message));
        return !message;
    };
    const checks = {
        name: () => setError('name', /^[A-Za-zА-Яа-яЁё\s-]{2,}$/.test(form.name.value.trim()) ? '' : 'Введите имя (только буквы, минимум 2 символа)'),
        phone: () => setError('phone', form.phone.value.replace(/\D/g, '').length >= 10 && /^[+\d\s()-]+$/.test(form.phone.value.trim()) ? '' : 'Введите телефон в формате +7 900 000-00-00'),
        course: () => setError('course', form.course.value ? '' : 'Выберите курс'),
        agree: () => setError('agree', form.agree.checked ? '' : 'Необходимо согласие на обработку данных')
    };
    Object.keys(checks).forEach(key => form[key].addEventListener('input', checks[key]));
    form.addEventListener('submit', event => {
        event.preventDefault();
        const valid = Object.values(checks).map(check => check()).every(Boolean);
        if (!valid) { notice.hidden = true; return; }
        notice.textContent = 'Спасибо, ' + form.name.value.trim() + '! Заявка на курс «' + form.course.value + '» отправлена. Мы перезвоним в течение рабочего дня.';
        notice.hidden = false;
        form.reset();
    });
}
