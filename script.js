// ========== ДАННЫЕ ==========

const sandysResultsData = [
    { name: "Семён Ануфриев" }, { name: "Шурик Шилкин" }, { name: "Егор АА 11" },
    { name: "Coach krotovski" }, { name: "Денис Дон" }, { name: "Леон" },
    { name: "Стас ISK" }, { name: "Саша Ворчун" }, { name: "Вова Баж" },
    { name: "Михаил Козадой" }, { name: "Макар Аве" }, { name: "Аня Жук" },
    { name: "Богдан А" }, { name: "Лиза Арц" }, { name: "Артём SUB" },
    { name: "Роман Лод" }, { name: "Полина Матыцына" }, { name: "Кирилл Лед" },
    { name: "муся" }, { name: "Даша Хромова" }, { name: "Маша Стриж" },
    { name: "Витя Бер" }, { name: "Надя Котик" }, { name: "Саша Коч" },
    { name: "Даниил Ясев" }, { name: "Немощь" }, { name: "Дима Гончаров" },
    { name: "Федор К" }, { name: "Катя Дор" }, { name: "Евгений Ц" },
    { name: "Алекса" }, { name: "Максим Гав" }, { name: "Роман Kisslove" },
    { name: "Дима Жур" }, { name: "Виктор 42" }, { name: "Петя Пётр" },
    { name: "Даниил Ершов" }, { name: "Матвей Пригожий" }, { name: "Соня Новикова" },
    { name: "Роман Егоров" }, { name: "Иван Юрк" }, { name: "Юля Зейн" },
    { name: "Соня Серж" }, { name: "Марсель" }, { name: "Оля М" },
    { name: "Андрей Го" }, { name: "Андрей Пот" }, { name: "Мьянма" },
    { name: "grooveman" }, { name: "Евгений Брус" }, { name: "Мария Павлова" },
    { name: "Джибути" }, { name: "Марьям С" }, { name: "Никита Зейн" },
    { name: "Иван Баж" }, { name: "Никита ВАР" }, { name: "Костя Львов" },
    { name: "Евген" }, { name: "Вадим Святослав" }, { name: "Федя Наз" },
    { name: "Толик К" }
];

const rating2026Data = [
    { name: "Никита Yellow", rating: "👑" },
    { name: "Богдан А", rating: 1857 },
    { name: "Семён Ануфриев", rating: 1817 },
    { name: "Шурик Шилкин", rating: 1454 },
    { name: "Егор АА 11", rating: 1415 },
    { name: "Артём SUB", rating: 1399 },
    { name: "Полина Матыцына", rating: 1377 },
    { name: "Никита Зейн", rating: 1350 },
    { name: "Немощь", rating: 1305 },
    { name: "Михаил Наб", rating: 1304 },
    { name: "Coach krotovski", rating: 1285 },
    { name: "Роман Лод", rating: 1276 },
    { name: "Jane 007", rating: 1264 },
    { name: "Ирина Ага", rating: 1225 },
    { name: "Михаил Козадой", rating: 1212 },
    { name: "Саша Коч", rating: 1178 },
    { name: "Соня Серж", rating: 1037 },
    { name: "Макар Аве", rating: 1032 },
    { name: "муся", rating: 1009 },
    { name: "grooveman", rating: 956 },
    { name: "Егор Вино", rating: 927 },
    { name: "Аня Жук", rating: 916 },
    { name: "Лиза Арц", rating: 903 },
    { name: "Кристина А", rating: 869 },
    { name: "Даша Хромова", rating: 801 },
    { name: "Кирилл Лед", rating: 783 },
    { name: "Евгений Ц", rating: 778 },
    { name: "Robert Юниксфактёр", rating: 747 },
    { name: "Саша Тяжелов", rating: 741 },
    { name: "Максим Spy", rating: 729 },
    { name: "Неопознанный утконос", rating: 728 },
    { name: "Надя Котик", rating: 721 },
    { name: "Саша Бел", rating: 715 },
    { name: "Влад Владшток", rating: 714 },
    { name: "Стас ISK", rating: 685 },
    { name: "Том", rating: 669 },
    { name: "Петя Пётр", rating: 651 },
    { name: "Сергей Ман", rating: 651 },
    { name: "Денис Дон", rating: 641 },
    { name: "Вова Баж", rating: 621 },
    { name: "Матвей Пригожий", rating: 612 },
    { name: "Дмитрий Ник", rating: 607 },
    { name: "Леонид П", rating: 600 },
    { name: "Федор К", rating: 564 },
    { name: "Надя Жб", rating: 529 },
    { name: "Соня Новикова", rating: 506 },
    { name: "Серж", rating: 503 },
    { name: "Вова Гриненко", rating: 493 },
    { name: "Даниил Ершов", rating: 487 },
    { name: "Ксюша Лис", rating: 487 },
    { name: "Свидетель", rating: 484 },
    { name: "Леон", rating: 476 },
    { name: "Настя К", rating: 464 },
    { name: "Саша Ворчун", rating: 450 },
    { name: "Александр Будда", rating: 442 },
    { name: "Екатерина С", rating: 405 },
    { name: "Мария Павлова", rating: 397 },
    { name: "Андрей Фломастер", rating: 384 },
    { name: "Петя Федоров", rating: 353 },
    { name: "Сергей МЭЗ", rating: 349 },
    { name: "Максим Б", rating: 338 },
    { name: "Иван Баж", rating: 330 },
    { name: "Инна М", rating: 306 },
    { name: "Настя Буд", rating: 299 },
    { name: "Всеволод Кузнецов", rating: 277 },
    { name: "Даша Yellow", rating: 271 },
    { name: "Иван Антипов", rating: 267 },
    { name: "Вадим Константинов", rating: 263 },
    { name: "Роман Егоров", rating: 263 },
    { name: "Любовь Т", rating: 260 },
    { name: "Искандер", rating: 255 },
    { name: "Надя И", rating: 223 },
    { name: "Зеньята", rating: 219 },
    { name: "Лев Р", rating: 219 },
    { name: "Настя Кудрявая", rating: 219 },
    { name: "Анна К", rating: 207 },
    { name: "Николай Ж", rating: 207 },
    { name: "Марсель", rating: 191 },
    { name: "Мойша", rating: 189 },
    { name: "Дима Гончаров", rating: 183 },
    { name: "Юля Зейн", rating: 182 },
    { name: "Максим Гав", rating: 176 },
    { name: "Алексей Фалин", rating: 164 },
    { name: "Наташа Бонд", rating: 162 },
    { name: "Алёна Ф", rating: 155 },
    { name: "Глеб Витязь", rating: 142 },
    { name: "Никита Башкин", rating: 141 },
    { name: "Андрей Морфиус", rating: 139 },
    { name: "Даниил Ясев", rating: 136 },
    { name: "Джибути", rating: 129 },
    { name: "Арзу", rating: 125 },
    { name: "Андрей Пот", rating: 122 },
    { name: "Владимир Бул", rating: 119 },
    { name: "Ксения Куд", rating: 118 },
    { name: "Нарек Сель", rating: 118 },
    { name: "Иван Тре", rating: 117 },
    { name: "Андрей Го", rating: 115 },
    { name: "Иван 112", rating: 115 },
    { name: "Christ", rating: 104 },
    { name: "Витя Бер", rating: 101 },
    { name: "Даня Д", rating: 101 },
    { name: "Аня Бью", rating: 98 },
    { name: "Рафаэль", rating: 95 },
    { name: "Владибир", rating: 94 },
    { name: "Даниил Ш", rating: 93 },
    { name: "Паша Веля", rating: 93 },
    { name: "Андрей Мазепа", rating: 92 },
    { name: "Оксана Б", rating: 87 },
    { name: "Вадим Зеленин", rating: 86 },
    { name: "Оля М", rating: 85 },
    { name: "Виктор 42", rating: 84 },
    { name: "Нюта-кун", rating: 84 },
    { name: "Дима Жур", rating: 83 },
    { name: "Миша Нестер", rating: 83 },
    { name: "Рома АСМР", rating: 81 },
    { name: "Люся Любера", rating: 80 },
    { name: "Михаил Т", rating: 79 },
    { name: "Диана Мур", rating: 78 },
    { name: "Никита П", rating: 77 },
    { name: "Давид Жуков", rating: 76 },
    { name: "Иван Сидоров", rating: 76 },
    { name: "Лера Еж", rating: 76 },
    { name: "Илья Midas", rating: 75 },
    { name: "Эдик Сер", rating: 74 },
    { name: "Миша Скиф", rating: 70 },
    { name: "Разаман Рах", rating: 70 },
    { name: "Катя Дор", rating: 68 },
    { name: "Маша Стриж", rating: 66 },
    { name: "Наташа С", rating: 66 },
    { name: "Илья Ерёмин", rating: 65 },
    { name: "Сергей Ш", rating: 64 },
    { name: "Артемий Мен", rating: 63 },
    { name: "Катя М", rating: 63 },
    { name: "Марьям С", rating: 63 },
    { name: "Мьянма", rating: 63 },
    { name: "Саша Назарова", rating: 63 },
    { name: "Глеб Макеев", rating: 62 },
    { name: "Инна Шашкина", rating: 62 },
    { name: "Артём Акулов", rating: 61 },
    { name: "Роман Kisslove", rating: 61 },
    { name: "Роман Г", rating: 61 },
    { name: "Леша Ч", rating: 60 },
    { name: "Никита Караксик", rating: 60 },
    { name: "Николай Шар", rating: 60 },
    { name: "Влад Пив", rating: 59 },
    { name: "Катя Берг", rating: 59 },
    { name: "Михаил Крю", rating: 58 },
    { name: "Артур Король", rating: 57 },
    { name: "Илья Хом", rating: 57 },
    { name: "Макс Пиво", rating: 57 },
    { name: "Алекса", rating: 56 },
    { name: "Ся Ся", rating: 56 },
    { name: "Таня Т", rating: 56 },
    { name: "Юрий Белый", rating: 56 },
    { name: "Дмитрий Шки", rating: 55 },
    { name: "Иван Грозный", rating: 55 },
    { name: "Макс Гема", rating: 54 },
    { name: "Ходор", rating: 54 },
    { name: "Владимир Дре", rating: 53 },
    { name: "Радмир Г", rating: 53 },
    { name: "Эльджан", rating: 53 },
    { name: "Ваня Мил", rating: 50 },
    { name: "Катя В", rating: 49 },
    { name: "Стас Мазепа", rating: 47 },
    { name: "Юка", rating: 47 },
    { name: "SvetLana M", rating: 46 },
    { name: "Соня Кур", rating: 46 },
    { name: "Алина Исм", rating: 45 },
    { name: "Саша Токарев", rating: 44 },
    { name: "Иван", rating: 43 },
    { name: "Арт", rating: 42 },
    { name: "Даня Гол", rating: 42 },
    { name: "Иван Юрк", rating: 42 },
    { name: "Николя", rating: 41 },
    { name: "Артём 007", rating: 40 },
    { name: "Бенси", rating: 39 },
    { name: "Георгий С", rating: 39 },
    { name: "Вадим Кри", rating: 38 },
    { name: "Илья Сус", rating: 38 },
    { name: "Александра К", rating: 37 },
    { name: "ая?", rating: 36 },
    { name: "Вика Ц", rating: 35 },
    { name: "Евгений Брус", rating: 35 },
    { name: "Машик", rating: 35 },
    { name: "Многолапый", rating: 35 },
    { name: "Лера Аракчаа", rating: 34 },
    { name: "Ярослав Кол", rating: 34 },
    { name: "Арсений G", rating: 33 },
    { name: "Вова Ф", rating: 32 },
    { name: "Саша Льв", rating: 32 },
    { name: "Федя Наз", rating: 32 },
    { name: "Юсиф Халафов", rating: 32 },
    { name: "Аня Гам", rating: 31 },
    { name: "Костя Львов", rating: 31 },
    { name: "Лика Ясева", rating: 31 },
    { name: "Никита Сизов", rating: 31 },
    { name: "Ярик 37", rating: 31 },
    { name: "Гавриил Морозов", rating: 30 },
    { name: "Даниил С", rating: 30 },
    { name: "Игорь Гусь", rating: 30 },
    { name: "Наташа Т", rating: 30 },
    { name: "Родион Шашурин", rating: 30 },
    { name: "Толик К", rating: 30 },
    { name: "Андрей Барт", rating: 29 },
    { name: "Антон Жму", rating: 29 },
    { name: "Вадим Святослав", rating: 29 },
    { name: "Константин Т", rating: 29 },
    { name: "Татьяна Gorman", rating: 29 },
    { name: "Яна Кат", rating: 29 },
    { name: "Алексей Ершов", rating: 28 },
    { name: "Даша Б", rating: 28 },
    { name: "Даша Лев", rating: 28 },
    { name: "Евген", rating: 28 },
    { name: "Паша Н", rating: 28 },
    { name: "Ульяна Ану", rating: 28 },
    { name: "Лиза О", rating: 27 },
    { name: "Наташа Алекс", rating: 27 },
    { name: "Никита ВАР", rating: 27 },
    { name: "Потапыч", rating: 27 },
    { name: "Алехан", rating: 26 },
    { name: "Анастасия Ильина", rating: 26 },
    { name: "Иван О", rating: 26 },
    { name: "Родион К", rating: 26 },
    { name: "Максим Кузеев", rating: 25 },
    { name: "Настя Pas", rating: 25 },
    { name: "Лера Ким", rating: 24 },
    { name: "София Например", rating: 24 },
    { name: "Анастасия Ан", rating: 23 },
    { name: "Вика Ч", rating: 23 },
    { name: "Денис Чир", rating: 23 },
    { name: "Илья Без", rating: 23 },
    { name: "Мага Кинжал", rating: 23 },
    { name: "Никита Никарагуа", rating: 23 },
    { name: "Эмиль", rating: 23 },
    { name: "Дарья Шев", rating: 22 },
    { name: "Женя К1", rating: 22 },
    { name: "Ольга Б", rating: 22 },
    { name: "Света Туся", rating: 22 },
    { name: "Славяна", rating: 22 },
    { name: "Даниил Глухов", rating: 21 },
    { name: "Данил Г", rating: 21 },
    { name: "Жахонгир", rating: 21 },
    { name: "Иван Жуйков", rating: 21 },
    { name: "Руфат Макиато", rating: 21 },
    { name: "Айдын", rating: 20 },
    { name: "Влад Голубев", rating: 20 },
    { name: "Михаил Таб", rating: 20 },
    { name: "Ксюша Пок", rating: 19 },
    { name: "Лера С", rating: 19 },
    { name: "Лина S", rating: 19 },
    { name: "Рита Мак", rating: 19 },
    { name: "Слава П", rating: 19 },
    { name: "Расул", rating: 18 },
    { name: "Сергей Коз", rating: 18 },
    { name: "Александр Исаев", rating: 17 },
    { name: "Маша Сот", rating: 17 },
    { name: "Игорь Петр", rating: 16 },
    { name: "Даня КДД", rating: 15 },
    { name: "Рашад", rating: 15 },
    { name: "Александр Гиг", rating: 13 }
];

// ========== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ==========
let currentSearchTerm = '';

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========

function formatNumber(num) {
    if (num === undefined || num === null) return '0';
    if (typeof num === 'string') return num;
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function isMobile() {
    return window.innerWidth <= 768;
}

// ========== ТАЙМЕР ОБРАТНОГО ОТСЧЕТА ==========
function startCountdown() {
    // Целевая дата: 19 декабря 2026 года, 17:00 по московскому времени (UTC+3)
    const targetDate = new Date("2026-12-19T17:00:00+03:00").getTime();

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            
            const titleEl = document.querySelector('.countdown-title');
            if(titleEl) titleEl.textContent = "🏆 ФИНАЛ ФИНАЛИСТОВ 2026 НАЧАЛСЯ! 🏆";
            
            clearInterval(timerInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = days < 10 ? "0" + days : days;
        hoursEl.textContent = hours < 10 ? "0" + hours : hours;
        minutesEl.textContent = minutes < 10 ? "0" + minutes : minutes;
        secondsEl.textContent = seconds < 10 ? "0" + seconds : seconds;
    };

    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);
}

// ========== ОТРИСОВКА ==========

function fillSandysResultsTable() {
    const tbody = document.getElementById('sandysResultsTable');
    if (!tbody) return;

    const filteredData = currentSearchTerm === ''
        ? sandysResultsData
        : sandysResultsData.filter(p => p.name.toLowerCase().includes(currentSearchTerm));

    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else {
        searchResults.style.display = 'block';
        resultsCount.textContent = filteredData.length;
    }

    tbody.innerHTML = '';

    filteredData.forEach((item, index) => {
        const realPosition = index + 1;
        let rowClass = '';
        let status = '';

        if (realPosition === 1) {
            rowClass = 'final-gold';
            status = 'Победитель 🥇';
        } else if (realPosition === 2) {
            rowClass = 'final-silver';
            status = 'Серебряный призер 🥈';
        } else if (realPosition === 3) {
            rowClass = 'final-bronze';
            status = 'Бронзовый призер 🥉';
        } else if (realPosition >= 4 && realPosition <= 24) {
            rowClass = 'final-finalist';
            status = 'Участник финала';
        } else {
            rowClass = 'final-participant';
            status = 'Участник турнира';
        }

        const isSearchMatch = currentSearchTerm !== '' && item.name.toLowerCase().includes(currentSearchTerm);
        if (isSearchMatch) rowClass += ' search-highlight';

        const row = tbody.insertRow();
        row.className = rowClass;

        row.insertCell(0).innerHTML = realPosition;
        row.insertCell(1).innerHTML = item.name;
        row.insertCell(2).innerHTML = status;
    });

    document.getElementById('totalPlayers').textContent = filteredData.length;
    document.getElementById('averageStack').textContent = '0';
}

function fillRating2026Table() {
    const tbody = document.getElementById('rating2026Table');
    if (!tbody) return;

    const filteredData = currentSearchTerm === ''
        ? rating2026Data
        : rating2026Data.filter(p => p.name.toLowerCase().includes(currentSearchTerm));

    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else {
        searchResults.style.display = 'block';
        resultsCount.textContent = filteredData.length;
    }

    tbody.innerHTML = '';

    filteredData.forEach((item, index) => {
        const realPosition = index + 1;
        const isTop20 = realPosition <= 20;
        let rowClass = isTop20 ? 'rating-highlight' : '';

        const isSearchMatch = currentSearchTerm !== '' && item.name.toLowerCase().includes(currentSearchTerm);
        if (isSearchMatch) rowClass += ' search-highlight';

        const row = tbody.insertRow();
        row.className = rowClass;

        row.insertCell(0).innerHTML = realPosition;
        row.insertCell(1).innerHTML = item.name;
        
        if (item.rating === "👑") {
            row.insertCell(2).innerHTML = '<span style="font-size: 1.5em;">👑</span>';
        } else {
            row.insertCell(2).innerHTML = item.rating;
        }
    });

    document.getElementById('totalPlayers').textContent = filteredData.length;
    document.getElementById('averageStack').textContent = '0';
}

function fillEmptyTab() {
    document.getElementById('totalPlayers').textContent = 0;
    document.getElementById('averageStack').textContent = '0';
}

// ========== ПОИСК ==========

function performSearch() {
    const activeTab = document.querySelector('.tab-content.active');
    if (!activeTab) return;

    if (activeTab.id === 'sandysResults') fillSandysResultsTable();
    else if (activeTab.id === 'rating2026') fillRating2026Table();
    else fillEmptyTab();
}

function setupAutocomplete() {
    const input = document.getElementById('searchInput');
    const autocomplete = document.getElementById('autocompleteResults');

    const allPlayers = [...new Set([
        ...sandysResultsData.map(p => p.name),
        ...rating2026Data.map(p => p.name)
    ])].sort();

    input.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        currentSearchTerm = val;
        autocomplete.innerHTML = '';

        if (val.length < 1) {
            autocomplete.style.display = 'none';
            performSearch();
            return;
        }

        const suggestions = allPlayers.filter(n => n.toLowerCase().includes(val)).slice(0, 8);
        if (suggestions.length) {
            suggestions.forEach(s => {
                const div = document.createElement('div');
                div.className = 'autocomplete-item';
                const regex = new RegExp(`(${val})`, 'gi');
                div.innerHTML = s.replace(regex, '<span class="autocomplete-highlight">$1</span>');
                div.onclick = () => {
                    input.value = s;
                    currentSearchTerm = s.toLowerCase();
                    autocomplete.style.display = 'none';
                    performSearch();
                };
                autocomplete.appendChild(div);
            });
            autocomplete.style.display = 'block';
        } else {
            autocomplete.style.display = 'none';
        }

        performSearch();
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !autocomplete.contains(e.target)) {
            autocomplete.style.display = 'none';
        }
    });
}

// ========== ВКЛАДКИ ==========

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tabs .tab-button').forEach(btn => btn.classList.remove('active'));

    const targetTab = document.getElementById(tabName);
    if (targetTab) targetTab.classList.add('active');

    const targetBtn = document.querySelector(`.tabs .tab-button[onclick*="${tabName}"]`);
    if (targetBtn) targetBtn.classList.add('active');

    const phases = {
        'rating2026': 'Рейтинг 2026',
        'rating2027': 'Рейтинг 2027',
        'sandysResults': 'Результаты турнира Сэнди Данлоп 3-9',
        'day1': '1 День 03.12.2026',
        'day2': '2 День 10.12.2026',
        'day3': '3 День 17.12.2026',
        'day4': '4 День 24.12.2026',
        'results': 'Результаты'
    };
    document.getElementById('currentPhase').textContent = phases[tabName] || 'Межсезонка';

    currentSearchTerm = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').style.display = 'none';
    
    const expandBtn = document.querySelector('.expand-button');
    if (tabName === 'rating2026' || tabName === 'sandysResults') {
        expandBtn.style.display = 'block';
    } else {
        expandBtn.style.display = 'none';
    }

    resetTableExpand();

    if (tabName === 'sandysResults') fillSandysResultsTable();
    else if (tabName === 'rating2026') fillRating2026Table();
    else fillEmptyTab();
}

// ========== РАЗВЕРТЫВАНИЕ ТАБЛИЦЫ ==========

function toggleTableExpand() {
    const activeTab = document.querySelector('.tab-content.active');
    if (!activeTab) return;

    const table = activeTab.querySelector('.tournament-table');
    if (!table) return;

    table.classList.toggle('expanded');
    const button = document.querySelector('.expand-button');
    button.textContent = table.classList.contains('expanded') ? 'Свернуть таблицу' : 'Развернуть таблицу';

    if (activeTab.id === 'rating2026') fillRating2026Table();
    else if (activeTab.id === 'sandysResults') fillSandysResultsTable();
}

function resetTableExpand() {
    document.querySelectorAll('.tournament-table').forEach(t => t.classList.remove('expanded'));
    const button = document.querySelector('.expand-button');
    if (button) button.textContent = 'Развернуть таблицу';
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========

document.addEventListener('DOMContentLoaded', () => {
    setupAutocomplete();
    startCountdown();
    
    // Стартовая вкладка - Рейтинг 2026
    showTab('rating2026');

    document.getElementById('clearSearch').addEventListener('click', () => {
        document.getElementById('searchInput').value = '';
        currentSearchTerm = '';
        document.getElementById('autocompleteResults').style.display = 'none';
        performSearch();
    });

    window.addEventListener('resize', () => {
        const activeTab = document.querySelector('.tab-content.active');
        if (activeTab) {
            if (activeTab.id === 'rating2026') fillRating2026Table();
            else if (activeTab.id === 'sandysResults') fillSandysResultsTable();
        }
    });
});
