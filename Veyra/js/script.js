// ========================================
// LOGIN
// ========================================

const loginBtn = document.querySelector('#loginBtn');
const loginMenu = document.querySelector('#loginMenu');

const burgerBtn = document.querySelector('#burgerBtn');
const mobileMenu = document.querySelector('#mobileMenu');
const mobileLoginBtn = document.querySelector('#mobileLoginBtn');


// Десктопна кнопка "Увійти"
if (loginBtn && loginMenu) {
    loginBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        loginMenu.classList.toggle('active');
    });
}


// Бургер
if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {

        burgerBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        if (!mobileMenu.classList.contains('active')) {
            loginMenu?.classList.remove('active');
        }

    });
}


// Мобільна кнопка "Увійти"
if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', () => {

        loginMenu?.classList.add('active');
        mobileMenu?.classList.remove('active');
        burgerBtn?.classList.remove('active');

    });
}



// ========================================
// CALENDAR
// ========================================

const calendarDays = document.querySelector('#calendarDays');
const monthName = document.querySelector('#monthName');
const yearElement = document.querySelector('#year');

const prevMonth = document.querySelector('#prevMonth');
const nextMonth = document.querySelector('#nextMonth');


// Поточна дата
let currentDate = new Date();


// Назви місяців
const months = [
    'Січень',
    'Лютий',
    'Березень',
    'Квітень',
    'Травень',
    'Червень',
    'Липень',
    'Серпень',
    'Вересень',
    'Жовтень',
    'Листопад',
    'Грудень'
];


// ========================================
// ЗАБРОНЬОВАНІ ДНІ
// ========================================

// Поки що тестові дані
const bookedDays = [5, 12, 17, 19];


// ========================================
// РЕНДЕР КАЛЕНДАРЯ
// ========================================

function renderCalendar() {

    // Повністю очищаємо календар
    calendarDays.innerHTML = '';


    // Поточний місяць та рік
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();


    // Виводимо місяць та рік
    monthName.textContent = months[month];
    yearElement.textContent = year;


    // ========================================
    // ПЕРШИЙ ДЕНЬ МІСЯЦЯ
    // ========================================

    const firstDay = new Date(year, month, 1);

    let firstDayIndex = firstDay.getDay();


    // JavaScript:
    // Неділя = 0
    // Понеділок = 1
    //
    // Нам потрібно:
    // Понеділок = 0
    // Неділя = 6

    firstDayIndex = firstDayIndex === 0
        ? 6
        : firstDayIndex - 1;


    // ========================================
    // КІЛЬКІСТЬ ДНІВ У МІСЯЦІ
    // ========================================

    const daysInMonth = new Date(
        year,
        month + 1,
        0
    ).getDate();


    // ========================================
    // ПОРОЖНІ КЛІТИНКИ
    // ========================================

    for (let i = 0; i < firstDayIndex; i++) {

        const emptyDay = document.createElement('div');

        emptyDay.classList.add(
            'calendar__day',
            'empty'
        );

        calendarDays.appendChild(emptyDay);
    }


    // ========================================
    // СТВОРЮЄМО ДНІ
    // ========================================

    for (let day = 1; day <= daysInMonth; day++) {

        const dayElement = document.createElement('div');


        // Клас дня
        dayElement.classList.add('calendar__day');


        // Число
        dayElement.textContent = day;


        // ========================================
        // ПЕРЕВІРКА "СЬОГОДНІ"
        // ========================================

        const today = new Date();

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {

            dayElement.classList.add('today');

        }


        // ========================================
        // ПЕРЕВІРКА БРОНЮВАННЯ
        // ========================================

        if (bookedDays.includes(day)) {

            // День зайнятий
            dayElement.classList.add('busy');

            // Забороняємо натискання
            dayElement.style.pointerEvents = 'none';


        } else {

            // День вільний
            dayElement.classList.add('available');


            // Натискання на вільний день
            dayElement.addEventListener('click', () => {

                console.log(`Обрано ${day} число`);

            });

        }


        // Додаємо день у календар
        calendarDays.appendChild(dayElement);

    }

}



// ========================================
// ПОПЕРЕДНІЙ МІСЯЦЬ
// ========================================

if (prevMonth) {

    prevMonth.addEventListener('click', () => {

        currentDate.setMonth(
            currentDate.getMonth() - 1
        );

        renderCalendar();

    });

}



// ========================================
// НАСТУПНИЙ МІСЯЦЬ
// ========================================

if (nextMonth) {

    nextMonth.addEventListener('click', () => {

        currentDate.setMonth(
            currentDate.getMonth() + 1
        );

        renderCalendar();

    });

}



// ========================================
// ЗАПУСК КАЛЕНДАРЯ
// ========================================

if (calendarDays) {
    renderCalendar();
}



// ========================================
// КНОПКА "СТВОРИТИ СВОЮ СТОРІНКУ"
// ========================================

// Поки що тестове значення
// true  = спеціаліст
// false = звичайний користувач

const isSpecialist = false;


const createPageBtn = document.querySelector('.btn1');


if (createPageBtn) {

    createPageBtn.addEventListener('click', () => {

        if (!isSpecialist) {

            alert(
                'Ця функція доступна лише спеціалістам'
            );

            return;

        }


        // Пізніше тут буде перехід
        // на створення сторінки спеціаліста

        console.log(
            'Відкриваємо створення сторінки спеціаліста'
        );

    });

}