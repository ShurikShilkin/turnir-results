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

// Итоговые данные рейтинга 2027 (посещения УЖЕ с учётом добавок)
const rating2027Data = [
    { name: "Шурик Шилкин", prev: 194, visits: 3, add: 65 },
    { name: "Саша Ворчун", prev: 146, visits: 2, add: 0 },
    { name: "Костя Львов", prev: 136, visits: 2, add: 0 },
    { name: "Оля М", prev: 122, visits: 1, add: 0 },
    { name: "Леон", prev: 121, visits: 3, add: 147 },
    { name: "Зеньята", prev: 97, visits: 2, add: 0 },
    { name: "Немощь", prev: 79, visits: 3, add: 50 },
    { name: "Богдан А", prev: 78, visits: 3, add: 14 },
    { name: "Аня Жук", prev: 73, visits: 3, add: 44 },
    { name: "Надя Котик", prev: 73, visits: 3, add: 14 },
    { name: "Вадим Святослав", prev: 69, visits: 3, add: 15 },
    { name: "Денис Дон", prev: 64, visits: 3, add: 79 },
    { name: "Семён Ануфриев", prev: 59, visits: 2, add: 0 },
    { name: "Саша Коч", prev: 56, visits: 2, add: 0 },
    { name: "Матвей Пригожий", prev: 55, visits: 1, add: 0 },
    { name: "Егор АА 11", prev: 53, visits: 3, add: 15 },
    { name: "Артём SUB", prev: 48, visits: 3, add: 17 },
    { name: "Том", prev: 48, visits: 1, add: 0 },
    { name: "Леша К", prev: 40, visits: 1, add: 0 },
    { name: "Алекса", prev: 38, visits: 1, add: 0 },
    { name: "Лев КК", prev: 34, visits: 1, add: 0 },
    { name: "Федя Наз", prev: 32, visits: 3, add: 21 },
    { name: "Николай Бурундук", prev: 32, visits: 1, add: 0 },
    { name: "Данила йель", prev: 31, visits: 2, add: 0 },
    { name: "Давид Мур", prev: 29, visits: 1, add: 0 },
    { name: "Толя П", prev: 26, visits: 1, add: 0 },
    { name: "Мгер", prev: 25, visits: 1, add: 0 },
    { name: "Тата", prev: 25, visits: 1, add: 0 },
    { name: "Евген", prev: 24, visits: 1, add: 0 },
    { name: "Антон Жму", prev: 24, visits: 1, add: 0 },
    { name: "Роман Егоров", prev: 24, visits: 1, add: 0 },
    { name: "Марьям С", prev: 23, visits: 1, add: 0 },
    { name: "Полина Матыцына", prev: 23, visits: 2, add: 49 },
    { name: "Серёжа П", prev: 20, visits: 1, add: 0 },
    { name: "муся", prev: 19, visits: 1, add: 0 },
    { name: "Илья Теклис", prev: 18, visits: 1, add: 0 },
    { name: "Саша Аист", prev: 15, visits: 1, add: 0 },
    { name: "Ксюша Нов", prev: 0, visits: 1, add: 60 },
    { name: "Вова Баж", prev: 0, visits: 1, add: 27 },
    { name: "Даша Хромова", prev: 0, visits: 1, add: 41 },
    { name: "Ирина Ага", prev: 0, visits: 1, add: 20 },
    { name: "Кирилл Лед", prev: 0, visits: 1, add: 46 },
    { name: "Мария Павлова", prev: 0, visits: 1, add: 16 },
    { name: "Михаил Козадой", prev: 0, visits: 1, add: 42 },
    { name: "Никита Зейн", prev: 0, visits: 1, add: 40 },
    { name: "Петя Пётр", prev: 0, visits: 1, add: 24 },
    { name: "Роман Лод", prev: 0, visits: 1, add: 38 },
    { name: "Стас ISK", prev: 0, visits: 1, add: 73 },
    { name: "Юля Зейн", prev: 0, visits: 1, add: 56 }
];

const day1Data = [
    { name: "Саша Ворчун", entry: 1100, extra: 2000, exit: 42075, win: 38975 },
    { name: "Оля М", entry: 1100, extra: 0, exit: 9920, win: 8820 },
    { name: "Костя Львов", entry: 1100, extra: 0, exit: 8145, win: 7045 },
    { name: "Вадим Святослав", entry: 1100, extra: 2000, exit: 9285, win: 6185 },
    { name: "Зеньята", entry: 1100, extra: 0, exit: 5200, win: 4100 },
    { name: "Немощь", entry: 1100, extra: 1000, exit: 5905, win: 3805 },
    { name: "Егор АА 11", entry: 1100, extra: 3000, exit: 7470, win: 3370 },
    { name: "Надя Котик", entry: 1100, extra: 1000, exit: 4310, win: 2210 },
    { name: "Шурик Шилкин", entry: 1100, extra: 0, exit: 3090, win: 1990 },
    { name: "Матвей Пригожий", entry: 1100, extra: 0, exit: 2825, win: 1725 },
    { name: "Леон", entry: 1100, extra: 0, exit: 2525, win: 1425 },
    { name: "Алекса", entry: 1100, extra: 1000, exit: 3200, win: 1100 },
    { name: "Том", entry: 1100, extra: 0, exit: 1000, win: -100 },
    { name: "Аня Жук", entry: 1100, extra: 4000, exit: 5000, win: -100 },
    { name: "Лев КК", entry: 1100, extra: 1000, exit: 1630, win: -470 },
    { name: "Семён Ануфриев", entry: 1100, extra: 0, exit: 0, win: -1100 },
    { name: "Николай Бурундук", entry: 1100, extra: 1000, exit: 0, win: -2100 },
    { name: "Толя П", entry: 1100, extra: 2000, exit: 990, win: -2110 },
    { name: "Мгер", entry: 1100, extra: 2000, exit: 925, win: -2175 },
    { name: "Тата", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Антон Жму", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Роман Егоров", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Марьям С", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Полина Матыцына", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Серёжа П", entry: 1100, extra: 3000, exit: 785, win: -3315 },
    { name: "муся", entry: 1100, extra: 3000, exit: 0, win: -4100 },
    { name: "Данила йель", entry: 1100, extra: 4000, exit: 0, win: -5100 },
    { name: "Федя Наз", entry: 1100, extra: 4000, exit: 0, win: -5100 },
    { name: "Саша Коч", entry: 1100, extra: 6000, exit: 1930, win: -5170 },
    { name: "Богдан А", entry: 1100, extra: 5000, exit: 140, win: -5960 },
    { name: "Саша Аист", entry: 1100, extra: 5000, exit: 0, win: -6100 },
    { name: "Денис Дон", entry: 1100, extra: 7000, exit: 0, win: -8100 },
    { name: "Артём SUB", entry: 1100, extra: 7000, exit: 0, win: -8100 }
];

const day2Data = [
    { name: "Шурик Шилкин", entry: 1100, extra: 0, exit: 19895, win: 18795 },
    { name: "Богдан А", entry: 1100, extra: 2000, exit: 11540, win: 8440 },
    { name: "Денис Дон", entry: 1100, extra: 2000, exit: 10480, win: 7380 },
    { name: "Леон", entry: 1100, extra: 0, exit: 8175, win: 7075 },
    { name: "Артём SUB", entry: 1100, extra: 3000, exit: 9540, win: 5440 },
    { name: "Костя Львов", entry: 1100, extra: 2000, exit: 6520, win: 3420 },
    { name: "Надя Котик", entry: 1100, extra: 4000, exit: 7745, win: 2645 },
    { name: "Аня Жук", entry: 1100, extra: 0, exit: 3655, win: 2555 },
    { name: "Саша Ворчун", entry: 1100, extra: 1000, exit: 3745, win: 1645 },
    { name: "Немощь", entry: 1100, extra: 3000, exit: 5220, win: 1120 },
    { name: "Саша Коч", entry: 1100, extra: 0, exit: 0, win: -1100 },
    { name: "Леша К", entry: 1100, extra: 0, exit: 0, win: -1100 },
    { name: "Давид Мур", entry: 1100, extra: 1000, exit: 0, win: -2100 },
    { name: "Евген", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Семён Ануфриев", entry: 1100, extra: 7000, exit: 4645, win: -3455 },
    { name: "Зеньята", entry: 1100, extra: 3000, exit: 0, win: -4100 },
    { name: "Илья Теклис", entry: 1100, extra: 4000, exit: 865, win: -4235 },
    { name: "Егор АА 11", entry: 1100, extra: 5000, exit: 1475, win: -4625 },
    { name: "Федя Наз", entry: 1100, extra: 5000, exit: 0, win: -6100 },
    { name: "Данила йель", entry: 1100, extra: 6000, exit: 0, win: -7100 },
    { name: "Вадим Святослав", entry: 1100, extra: 7000, exit: 0, win: -8100 }
];

const day3Data = [
    { name: "Леон", entry: 1100, extra: 0, exit: 15145, win: 14045 },
    { name: "Денис Дон", entry: 1100, extra: 1000, exit: 12310, win: 10210 },
    { name: "Шурик Шилкин", entry: 1100, extra: 1000, exit: 6300, win: 4200 },
    { name: "Стас ISK", entry: 1100, extra: 0, exit: 4895, win: 3795 },
    { name: "Немощь", entry: 1100, extra: 1000, exit: 4560, win: 2460 },
    { name: "Ксюша Нов", entry: 1100, extra: 0, exit: 3435, win: 2335 },
    { name: "Юля Зейн", entry: 1100, extra: 0, exit: 3275, win: 2175 },
    { name: "Никита Зейн", entry: 1100, extra: 1000, exit: 4240, win: 2140 },
    { name: "Полина Матыцына", entry: 1100, extra: 0, exit: 3165, win: 2065 },
    { name: "Кирилл Лед", entry: 1100, extra: 0, exit: 2955, win: 1855 },
    { name: "Аня Жук", entry: 1100, extra: 0, exit: 2295, win: 1195 },
    { name: "Михаил Козадой", entry: 1100, extra: 0, exit: 1295, win: 195 },
    { name: "Даша Хромова", entry: 1100, extra: 0, exit: 1225, win: 125 },
    { name: "Федя Наз", entry: 1100, extra: 4000, exit: 4570, win: -530 },
    { name: "Роман Лод", entry: 1100, extra: 0, exit: 200, win: -900 },
    { name: "Петя Пётр", entry: 1100, extra: 2000, exit: 1790, win: -1310 },
    { name: "Вова Баж", entry: 1100, extra: 1000, exit: 0, win: -2100 },
    { name: "Ирина Ага", entry: 1100, extra: 3000, exit: 1305, win: -2795 },
    { name: "Мария Павлова", entry: 1100, extra: 5000, exit: 3180, win: -2920 },
    { name: "Богдан А", entry: 1100, extra: 7000, exit: 4640, win: -3460 },
    { name: "Артём SUB", entry: 1100, extra: 4000, exit: 0, win: -5100 },
    { name: "Вадим Святослав", entry: 1100, extra: 5000, exit: 520, win: -5580 },
    { name: "Егор АА 11", entry: 1100, extra: 5000, exit: 0, win: -6100 },
    { name: "Надя Котик", entry: 1100, extra: 6000, exit: 400, win: -6700 }
];

const day4Data = [];

const huntingData = [
    { name: "Леон", value: 1500 },
    { name: "Шурик Шилкин", value: 1400 },
    { name: "Саша Ворчун", value: 1300 },
    { name: "Денис Дон", value: 1200 },
    { name: "Костя Львов", value: 1100 },
    { name: "Немощь", value: 1000 },
    { name: "Оля М", value: 800 },
    { name: "Аня Жук", value: 800 },
    { name: "Зеньята", value: 800 },
    { name: "Богдан А", value: 800 },
    { name: "Надя Котик", value: 600 },
    { name: "Вадим Святослав", value: 600 },
    { name: "Стас ISK", value: 600 },
    { name: "Полина Матыцына", value: 600 },
    { name: "Егор АА 11", value: 600 },
    { name: "Артём SUB", value: 400 },
    { name: "Ксюша Нов", value: 400 },
    { name: "Семён Ануфриев", value: 400 },
    { name: "Юля Зейн", value: 400 },
    { name: "Саша Коч", value: 400 },
    { name: "Матвей Пригожий", value: 400 },
    { name: "Федя Наз", value: 400 },
    { name: "Том", value: 400 },
    { name: "Кирилл Лед", value: 400 }
];

const blindsFF26Data = [
    { start: "17-00", end: "17-25", mb: 5, bb: 10, ante: 10 },
    { start: "17-25", end: "17-50", mb: 10, bb: 20, ante: 20 },
    { start: "18-00", end: "18-15", mb: 15, bb: 30, ante: 30 },
    { start: "18-15", end: "18-30", mb: 20, bb: 40, ante: 40 },
    { start: "18-30", end: "18-50", mb: 30, bb: 60, ante: 60 },
    { start: "19-00", end: "19-15", mb: 40, bb: 80, ante: 80 },
    { start: "19-15", end: "19-30", mb: 50, bb: 100, ante: 100 },
    { start: "19-30", end: "19-50", mb: 75, bb: 150, ante: 150 },
    { start: "20-00", end: "20-15", mb: 100, bb: 200, ante: 200 },
    { start: "20-15", end: "20-30", mb: 125, bb: 250, ante: 250 },
    { start: "20-30", end: "20-50", mb: 150, bb: 300, ante: 300 },
    { start: "21-00", end: "21-15", mb: 175, bb: 350, ante: 350 },
    { start: "21-15", end: "21-30", mb: 200, bb: 400, ante: 400 },
    { start: "21-30", end: "21-50", mb: 250, bb: 500, ante: 500 },
    { start: "22-00", end: "22-15", mb: 300, bb: 600, ante: 600 },
    { start: "22-15", end: "22-30", mb: 400, bb: 800, ante: 800 },
    { start: "22-30", end: "22-50", mb: 500, bb: 1000, ante: 1000 },
    { start: "23-00", end: "23-15", mb: 600, bb: 1200, ante: 1200 },
    { start: "23-15", end: "23-30", mb: 800, bb: 1600, ante: 1600 },
    { start: "23-30", end: "23-45", mb: 1000, bb: 2000, ante: 2000 },
    { start: "23-45", end: "0-00", mb: 1200, bb: 2400, ante: 2400 },
    { start: "0-00", end: "0-10", mb: 1500, bb: 3000, ante: 3000 },
    { start: "0-10", end: "0-20", mb: 1900, bb: 3800, ante: 3800 },
    { start: "0-20", end: "0-30", mb: 2500, bb: 5000, ante: 5000 }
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
            daysEl.textContent = "00"; hoursEl.textContent = "00"; minutesEl.textContent = "00"; secondsEl.textContent = "00";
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
    const filteredData = currentSearchTerm === '' ? sandysResultsData : sandysResultsData.filter(p => p.name.toLowerCase().includes(currentSearchTerm));
    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else { searchResults.style.display = 'block'; resultsCount.textContent = filteredData.length; }
    tbody.innerHTML = '';
    filteredData.forEach((item, index) => {
        const realPosition = index + 1;
        let rowClass = '';
        let status = '';
        if (realPosition === 1) { rowClass = 'final-gold'; status = 'Победитель 🥇'; }
        else if (realPosition === 2) { rowClass = 'final-silver'; status = 'Серебряный призер 🥈'; }
        else if (realPosition === 3) { rowClass = 'final-bronze'; status = 'Бронзовый призер 🥉'; }
        else if (realPosition >= 4 && realPosition <= 24) { rowClass = 'final-finalist'; status = 'Участник финала'; }
        else { rowClass = 'final-participant'; status = 'Участник турнира'; }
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
    const filteredData = currentSearchTerm === '' ? rating2026Data : rating2026Data.filter(p => p.name.toLowerCase().includes(currentSearchTerm));
    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else { searchResults.style.display = 'block'; resultsCount.textContent = filteredData.length; }
    tbody.innerHTML = '';
    filteredData.forEach((item, index) => {
        const realPosition = index + 1;
        const isHighlight = realPosition <= 25;
        let rowClass = isHighlight ? 'rating-highlight' : '';
        const isSearchMatch = currentSearchTerm !== '' && item.name.toLowerCase().includes(currentSearchTerm);
        if (isSearchMatch) rowClass += ' search-highlight';
        const row = tbody.insertRow();
        row.className = rowClass;
        row.insertCell(0).innerHTML = realPosition;
        row.insertCell(1).innerHTML = item.name;
        if (item.rating === "👑") row.insertCell(2).innerHTML = '<span style="font-size: 1.5em;">👑</span>';
        else row.insertCell(2).innerHTML = item.rating;
    });
    document.getElementById('totalPlayers').textContent = filteredData.length;
    document.getElementById('averageStack').textContent = '0';
}

function fillRating2027Table() {
    const tbody = document.getElementById('rating2027Table');
    if (!tbody) return;

    // 1. Считаем новый рейтинг и итог для каждого
    const processedData = rating2027Data.map(item => {
        const currentRating = item.prev + item.add;
        const total = currentRating + 0;
        return { ...item, currentRating, total };
    }).sort((a, b) => b.total - a.total);

    // 2. Старый порядок: только те, у кого был рейтинг (prev > 0)
    const oldSorted = [...rating2027Data]
        .filter(p => p.prev > 0)
        .sort((a, b) => b.prev - a.prev)
        .map((p, idx) => ({ name: p.name, position: idx + 1 }));

    // 3. Считаем разницу: для старожилов — сравнение их старой позиции с новой (в общем списке, включая новичков);
    //    для новичков (prev === 0) — NEW
    const changes = new Map();
    processedData.forEach((player, newIdx) => {
        if (player.prev === 0) {
            changes.set(player.name, { type: 'new', change: 0 });
            return;
        }
        const oldPlayer = oldSorted.find(p => p.name === player.name);
        if (!oldPlayer) {
            changes.set(player.name, { type: 'new', change: 0 });
            return;
        }
        // Новая позиция в общем списке (включая новичков)
        const newPosition = newIdx + 1;
        const diff = oldPlayer.position - newPosition;
        if (diff > 0) changes.set(player.name, { type: 'up', change: diff });
        else if (diff < 0) changes.set(player.name, { type: 'down', change: Math.abs(diff) });
        else changes.set(player.name, { type: 'same', change: 0 });
    });

    const filteredData = currentSearchTerm === '' ? processedData : processedData.filter(p => p.name.toLowerCase().includes(currentSearchTerm));
    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else { searchResults.style.display = 'block'; resultsCount.textContent = filteredData.length; }

    const mobile = isMobile();
    const table = document.getElementById('rating2027TableElement');
    const isExpanded = table ? table.classList.contains('expanded') : false;
    const hideExtraColumns = mobile && !isExpanded;

    tbody.innerHTML = '';
    filteredData.forEach((item) => {
        const realPosition = processedData.findIndex(p => p.name === item.name) + 1;
        let rowClass = '';
        const isHighlight = realPosition <= 25;
        if (isHighlight) rowClass = 'rating-highlight';
        const isSearchMatch = currentSearchTerm !== '' && item.name.toLowerCase().includes(currentSearchTerm);
        if (isSearchMatch) rowClass += ' search-highlight';

        const change = changes.get(item.name);
        let changeHtml = '';
        if (change) {
            if (change.type === 'new') changeHtml = '<div class="position-change position-new">NEW</div>';
            else if (change.type === 'up') changeHtml = `<div class="position-change position-up"><span class="change-arrow">▲</span>${change.change}</div>`;
            else if (change.type === 'down') changeHtml = `<div class="position-change position-down"><span class="change-arrow">▼</span>${change.change}</div>`;
            else changeHtml = '<div class="position-change position-same"><span class="change-arrow">→</span>0</div>';
        }

        const row = tbody.insertRow();
        row.className = rowClass;
        row.insertCell(0).innerHTML = realPosition;
        row.insertCell(1).innerHTML = item.name;
        row.insertCell(2).innerHTML = changeHtml;
        row.insertCell(3).innerHTML = item.prev;
        row.insertCell(4).innerHTML = item.visits;
        row.insertCell(5).innerHTML = item.add > 0 ? `+${item.add}` : (item.add === 0 ? '+0' : item.add);
        row.insertCell(6).innerHTML = item.currentRating;
        row.insertCell(7).innerHTML = '0';
        row.insertCell(8).innerHTML = item.total;

        if (hideExtraColumns) {
            for (let i = 2; i <= 7; i++) if (row.cells[i]) row.cells[i].style.display = 'none';
        }
    });

    const thead = document.querySelector('#rating2027TableElement thead');
    if (thead && hideExtraColumns) {
        const headers = thead.querySelectorAll('th');
        for (let i = 2; i <= 7; i++) if (headers[i]) headers[i].style.display = 'none';
    } else if (thead) {
        const headers = thead.querySelectorAll('th');
        for (let i = 2; i <= 7; i++) if (headers[i]) headers[i].style.display = '';
    }

    document.getElementById('totalPlayers').textContent = filteredData.length;
    document.getElementById('averageStack').textContent = '0';
}

function fillDayTable(dayNumber, data, tableId) {
    const tbody = document.getElementById(tableId);
    if (!tbody) return;
    const sortedData = [...data].sort((a, b) => b.win - a.win);
    const filteredData = currentSearchTerm === '' ? sortedData : sortedData.filter(p => p.name.toLowerCase().includes(currentSearchTerm));
    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else { searchResults.style.display = 'block'; resultsCount.textContent = filteredData.length; }

    const mobile = isMobile();
    const table = document.getElementById(tableId + 'Element');
    const isExpanded = table ? table.classList.contains('expanded') : false;
    const hideExtraColumns = mobile && !isExpanded;

    tbody.innerHTML = '';
    filteredData.forEach((item) => {
        const realPosition = sortedData.findIndex(d => d.name === item.name) + 1;
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = realPosition;
        row.insertCell(1).innerHTML = item.name;
        row.insertCell(2).innerHTML = formatNumber(item.entry);
        row.insertCell(3).innerHTML = formatNumber(item.extra);
        row.insertCell(4).innerHTML = formatNumber(item.exit);
        const winCell = row.insertCell(5);
        winCell.innerHTML = formatNumber(item.win);
        if (item.win > 0) winCell.className = 'positive-result';
        else if (item.win < 0) winCell.className = 'negative-result';
        if (hideExtraColumns) { for (let i = 2; i <= 4; i++) if (row.cells[i]) row.cells[i].style.display = 'none'; }
    });

    const thead = document.querySelector('#' + tableId + 'Element thead');
    if (thead && hideExtraColumns) {
        const headers = thead.querySelectorAll('th');
        for (let i = 2; i <= 4; i++) if (headers[i]) headers[i].style.display = 'none';
    } else if (thead) {
        const headers = thead.querySelectorAll('th');
        for (let i = 2; i <= 4; i++) if (headers[i]) headers[i].style.display = '';
    }

    document.getElementById('totalPlayers').textContent = filteredData.length;
    const totalSum = data.reduce((sum, p) => sum + p.win, 0);
    const avgStack = Math.round(totalSum / data.length);
    document.getElementById('averageStack').textContent = formatNumber(avgStack);
}

function fillDay1Table() { fillDayTable(1, day1Data, 'day1Table'); }
function fillDay2Table() { fillDayTable(2, day2Data, 'day2Table'); }
function fillDay3Table() { fillDayTable(3, day3Data, 'day3Table'); }
function fillDay4Table() { fillDayTable(4, day4Data, 'day4Table'); }

function fillResultsTable() {
    const tbody = document.getElementById('resultsTable');
    if (!tbody) return;

    const nameSet = new Set();
    day1Data.forEach(p => nameSet.add(p.name));
    day2Data.forEach(p => nameSet.add(p.name));
    day3Data.forEach(p => nameSet.add(p.name));

    const results = [];
    nameSet.forEach(name => {
        const d1 = day1Data.find(p => p.name === name);
        const d2 = day2Data.find(p => p.name === name);
        const d3 = day3Data.find(p => p.name === name);
        const day1Win = d1 ? d1.win : 0;
        const day2Win = d2 ? d2.win : 0;
        const day3Win = d3 ? d3.win : 0;
        results.push({
            name: name,
            day1: day1Win,
            day2: day2Win,
            day3: day3Win,
            day4: 0,
            total: day1Win + day2Win + day3Win
        });
    });

    results.sort((a, b) => b.total - a.total);

    // Сравнение позиций между 1+2 и 1+2+3
    const totals12 = new Map();
    day1Data.forEach(p => totals12.set(p.name, p.win));
    day2Data.forEach(p => {
        if (totals12.has(p.name)) totals12.set(p.name, totals12.get(p.name) + p.win);
        else totals12.set(p.name, p.win);
    });
    const afterDay2 = Array.from(totals12.entries())
        .map(([name, total]) => ({ name, total }))
        .sort((a, b) => b.total - a.total)
        .map((p, idx) => ({ name: p.name, position: idx + 1 }));

    const changes = new Map();
    results.forEach((player, newIdx) => {
        const oldPlayer = afterDay2.find(p => p.name === player.name);
        if (!oldPlayer) { changes.set(player.name, { type: 'new', change: 0 }); }
        else {
            const oldIdx = oldPlayer.position - 1;
            const diff = oldIdx - newIdx;
            if (diff > 0) changes.set(player.name, { type: 'up', change: diff });
            else if (diff < 0) changes.set(player.name, { type: 'down', change: Math.abs(diff) });
            else changes.set(player.name, { type: 'same', change: 0 });
        }
    });

    const filteredData = currentSearchTerm === '' ? results : results.filter(p => p.name.toLowerCase().includes(currentSearchTerm));
    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else { searchResults.style.display = 'block'; resultsCount.textContent = filteredData.length; }

    const mobile = isMobile();
    const table = document.getElementById('resultsTableElement');
    const isExpanded = table ? table.classList.contains('expanded') : false;
    const hideExtraColumns = mobile && !isExpanded;

    tbody.innerHTML = '';
    filteredData.forEach((item) => {
        const realPosition = results.findIndex(r => r.name === item.name) + 1;
        const change = changes.get(item.name);
        let changeHtml = '';
        if (change) {
            if (change.type === 'new') changeHtml = '<div class="position-change position-new">NEW</div>';
            else if (change.type === 'up') changeHtml = `<div class="position-change position-up"><span class="change-arrow">▲</span>${change.change}</div>`;
            else if (change.type === 'down') changeHtml = `<div class="position-change position-down"><span class="change-arrow">▼</span>${change.change}</div>`;
            else changeHtml = '<div class="position-change position-same"><span class="change-arrow">→</span>0</div>';
        } else {
            changeHtml = '<div class="position-change position-same"><span class="change-arrow">→</span>0</div>';
        }

        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = realPosition;
        row.insertCell(1).innerHTML = item.name;
        row.insertCell(2).innerHTML = changeHtml;

        const d1Cell = row.insertCell(3);
        d1Cell.innerHTML = formatNumber(item.day1);
        if (item.day1 > 0) d1Cell.className = 'positive-result';
        else if (item.day1 < 0) d1Cell.className = 'negative-result';

        const d2Cell = row.insertCell(4);
        d2Cell.innerHTML = formatNumber(item.day2);
        if (item.day2 > 0) d2Cell.className = 'positive-result';
        else if (item.day2 < 0) d2Cell.className = 'negative-result';

        const d3Cell = row.insertCell(5);
        d3Cell.innerHTML = formatNumber(item.day3);
        if (item.day3 > 0) d3Cell.className = 'positive-result';
        else if (item.day3 < 0) d3Cell.className = 'negative-result';

        const d4Cell = row.insertCell(6);
        d4Cell.innerHTML = formatNumber(item.day4);
        if (item.day4 > 0) d4Cell.className = 'positive-result';
        else if (item.day4 < 0) d4Cell.className = 'negative-result';

        const totalCell = row.insertCell(7);
        totalCell.innerHTML = formatNumber(item.total);
        if (item.total > 0) totalCell.className = 'positive-result';
        else if (item.total < 0) totalCell.className = 'negative-result';

        if (hideExtraColumns) {
            for (let i = 2; i <= 6; i++) if (row.cells[i]) row.cells[i].style.display = 'none';
        }
    });

    const thead = document.querySelector('#resultsTableElement thead');
    if (thead && hideExtraColumns) {
        const headers = thead.querySelectorAll('th');
        for (let i = 2; i <= 6; i++) if (headers[i]) headers[i].style.display = 'none';
    } else if (thead) {
        const headers = thead.querySelectorAll('th');
        for (let i = 2; i <= 6; i++) if (headers[i]) headers[i].style.display = '';
    }

    document.getElementById('totalPlayers').textContent = filteredData.length;
    document.getElementById('averageStack').textContent = '0';
}

function fillHuntingTable() {
    const tbody = document.getElementById('huntingTable');
    if (!tbody) return;
    const filteredData = currentSearchTerm === '' ? huntingData : huntingData.filter(p => p.name.toLowerCase().includes(currentSearchTerm));
    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    if (currentSearchTerm === '') searchResults.style.display = 'none';
    else { searchResults.style.display = 'block'; resultsCount.textContent = filteredData.length; }
    tbody.innerHTML = '';
    filteredData.forEach((item) => {
        const realIndex = huntingData.findIndex(h => h.name === item.name);
        const realPosition = realIndex + 1;
        const isSearchMatch = currentSearchTerm !== '' && item.name.toLowerCase().includes(currentSearchTerm);
        const rowClass = isSearchMatch ? 'search-highlight' : '';
        const row = tbody.insertRow();
        row.className = rowClass;
        row.insertCell(0).innerHTML = realPosition;
        row.insertCell(1).innerHTML = item.name;
        row.insertCell(2).innerHTML = formatNumber(item.value);
    });
    document.getElementById('totalPlayers').textContent = filteredData.length;
}

function fillBlindsFF26Table() {
    const tbody = document.getElementById('blindsFF26Table');
    if (!tbody) return;
    tbody.innerHTML = '';
    blindsFF26Data.forEach((item) => {
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = item.start;
        row.insertCell(1).innerHTML = item.end;
        row.insertCell(2).innerHTML = item.mb;
        row.insertCell(3).innerHTML = item.bb;
        row.insertCell(4).innerHTML = item.ante;
    });
    document.getElementById('totalPlayers').textContent = blindsFF26Data.length;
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
    else if (activeTab.id === 'rating2027') fillRating2027Table();
    else if (activeTab.id === 'day1') fillDay1Table();
    else if (activeTab.id === 'day2') fillDay2Table();
    else if (activeTab.id === 'day3') fillDay3Table();
    else if (activeTab.id === 'results') fillResultsTable();
    else if (activeTab.id === 'hunting') fillHuntingTable();
    else if (activeTab.id === 'blindsFF26') fillBlindsFF26Table();
    else fillEmptyTab();
}

function setupAutocomplete() {
    const input = document.getElementById('searchInput');
    const autocomplete = document.getElementById('autocompleteResults');

    const allPlayers = [...new Set([
        ...sandysResultsData.map(p => p.name),
        ...rating2026Data.map(p => p.name),
        ...rating2027Data.map(p => p.name),
        ...day1Data.map(p => p.name),
        ...day2Data.map(p => p.name),
        ...day3Data.map(p => p.name),
        ...huntingData.map(p => p.name)
    ])].sort();

    input.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        currentSearchTerm = val;
        autocomplete.innerHTML = '';
        if (val.length < 1) { autocomplete.style.display = 'none'; performSearch(); return; }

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
        'results': 'Результаты',
        'hunting': 'Охота за головами',
        'blindsFF26': 'Блайнды и анте на ФФ26'
    };
    document.getElementById('currentPhase').textContent = phases[tabName] || 'Межсезонка';

    currentSearchTerm = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').style.display = 'none';

    const expandBtn = document.querySelector('.expand-button');
    if (tabName === 'rating2026' || tabName === 'sandysResults' || tabName === 'day1' || tabName === 'day2' || tabName === 'day3' || tabName === 'results' || tabName === 'rating2027') {
        expandBtn.style.display = 'block';
    } else {
        expandBtn.style.display = 'none';
    }

    resetTableExpand();

    if (tabName === 'sandysResults') fillSandysResultsTable();
    else if (tabName === 'rating2026') fillRating2026Table();
    else if (tabName === 'rating2027') fillRating2027Table();
    else if (tabName === 'day1') fillDay1Table();
    else if (tabName === 'day2') fillDay2Table();
    else if (tabName === 'day3') fillDay3Table();
    else if (tabName === 'results') fillResultsTable();
    else if (tabName === 'hunting') fillHuntingTable();
    else if (tabName === 'blindsFF26') fillBlindsFF26Table();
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
    else if (activeTab.id === 'rating2027') fillRating2027Table();
    else if (activeTab.id === 'sandysResults') fillSandysResultsTable();
    else if (activeTab.id === 'day1') fillDay1Table();
    else if (activeTab.id === 'day2') fillDay2Table();
    else if (activeTab.id === 'day3') fillDay3Table();
    else if (activeTab.id === 'results') fillResultsTable();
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
            else if (activeTab.id === 'rating2027') fillRating2027Table();
            else if (activeTab.id === 'sandysResults') fillSandysResultsTable();
            else if (activeTab.id === 'day1') fillDay1Table();
            else if (activeTab.id === 'day2') fillDay2Table();
            else if (activeTab.id === 'day3') fillDay3Table();
            else if (activeTab.id === 'results') fillResultsTable();
        }
    });
});
