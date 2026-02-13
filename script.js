// Табы для цен
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const priceTables = document.querySelectorAll('.price-table');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Убираем активный класс у всех кнопок
            tabBtns.forEach(b => b.classList.remove('active'));
            // Добавляем активный класс к нажатой кнопке
            btn.classList.add('active');
            
            // Скрываем все таблицы
            priceTables.forEach(table => table.classList.remove('active'));
            // Показываем нужную таблицу
            const city = btn.dataset.city;
            document.getElementById(city).classList.add('active');
        });
    });
    
    // Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Форма заказа
    const orderForm = document.getElementById('orderForm');
    if(orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем данные формы
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const city = this.querySelector('select').value;
            
            // Валидация телефона (простая)
            const phonePattern = /^[\d\-\+\(\) ]{10,}$/;
            if(!phonePattern.test(phone)) {
                alert('Пожалуйста, введите корректный номер телефона');
                return;
            }
            
            // Здесь можно отправить данные на сервер
            // Для примера просто показываем сообщение
            alert(`Спасибо, ${name}! Ваша заявка принята. Мы перезвоним вам в ближайшее время.`);
            
            // Очищаем форму
            this.reset();
            
            // Можно отправить данные на сервер через fetch
            /*
            fetch('/api/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    phone: phone,
                    city: city
                })
            })
            .then(response => response.json())
            .then(data => {
                console.log('Успех:', data);
                alert('Заявка отправлена!');
                this.reset();
            })
            .catch(error => {
                console.error('Ошибка:', error);
                alert('Произошла ошибка при отправке заявки');
            });
            */
        });
    }
    
    // Маска для телефона
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            // Удаляем все символы кроме цифр
            let value = this.value.replace(/\D/g, '');
            
            // Форматируем номер
            if(value.length > 0) {
                value = '+' + value;
            }
            if(value.length > 2) {
                value = value.slice(0, 2) + ' (' + value.slice(2);
            }
            if(value.length > 6) {
                value = value.slice(0, 6) + ') ' + value.slice(6);
            }
            if(value.length > 11) {
                value = value.slice(0, 11) + '-' + value.slice(11);
            }
            if(value.length > 14) {
                value = value.slice(0, 14) + '-' + value.slice(14);
            }
            if(value.length > 17) {
                value = value.slice(0, 17) + '-' + value.slice(17);
            }
            
            this.value = value;
        });
    });
    
    // Анимация при прокрутке
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками услуг и преимуществами
    document.querySelectorAll('.service-card, .about-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});