// Scroll to section smooth transition
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Reservation Form Validation (Simple Example)
document.getElementById('reservation-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;
    const people = document.getElementById('people').value;

    if (name && date && people) {
        alert('تم الحجز بنجاح!');
    } else {
        alert('يرجى ملء جميع الحقول');
    }
});

// Newsletter Subscription Form (Validation Example)
document.getElementById('newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value;

    if (email) {
        alert('شكراً للاشتراك في النشرة البريدية!');
    } else {
        alert('يرجى إدخال بريد إلكتروني صالح');
    }
});

// Dynamic Menu Item Hover Effect
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.addEventListener('mouseover', () => {
        item.style.transform = 'scale(1.1)';
    });
    item.addEventListener('mouseout', () => {
        item.style.transform = 'scale(1)';
    });
});
