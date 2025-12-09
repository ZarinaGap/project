// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navList.classList.toggle('active');
    });
}

// Close menu on link click
const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navList.classList.remove('active');
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Booking form
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = bookingForm.querySelector('input[type="text"]');
        const phoneInput = bookingForm.querySelector('input[type="tel"]');
        if (!nameInput.value || !phoneInput.value) {
            alert('Пожалуйста, заполните обязательные поля: имя и телефон.');
            return;
        }
        alert(`Спасибо за заявку, ${nameInput.value}! Мы свяжемся с вами в ближайшее время.`);
        bookingForm.reset();
    });
}
// Добавлено 09.12.2024
console.log('Сайт фотостудии загружен');
