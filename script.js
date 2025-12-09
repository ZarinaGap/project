// Меню для мобильных устройств
const menuButton = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.nav-list');

if (menuButton) {
    menuButton.addEventListener('click', function () {
        menuButton.classList.toggle('active');
        menuList.classList.toggle('active');
    });
}

// Закрыть меню при клике на ссылку
const menuLinks = document.querySelectorAll('.nav-list a');
menuLinks.forEach(link => {
    link.addEventListener('click', function () {
        menuButton.classList.remove('active');
        menuList.classList.remove('active');
    });
});

// Плавная прокрутка
const allLinks = document.querySelectorAll('a[href^="#"]');
allLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Форма бронирования
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameField = bookingForm.querySelector('input[type="text"]');
        const phoneField = bookingForm.querySelector('input[type="tel"]');

        if (!nameField.value || !phoneField.value) {
            alert('Пожалуйста, заполните имя и телефон');
            return;
        }

        alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
        bookingForm.reset();
    });
}