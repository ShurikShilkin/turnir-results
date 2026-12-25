// ========== ДАННЫЕ ==========

const sandysResultsData = [
    { name: "Полина Матыцына" },
    { name: "муся" },
    { name: "maver" },
    { name: "Coach krotovski" },
    { name: "Lord" },
    { name: "Никита Зейн" },
    { name: "Михаил Наб" },
    { name: "Соня Серж" },
    { name: "grooveman" },
    { name: "Михаил Козадой" },
    { name: "Асе" },
    { name: "Шурик Шилкин" },
    { name: "Jane 007" },
    { name: "Ирина Ага" },
    { name: "Никита Yellow" },
    { name: "Артём SUB" },
    { name: "Семён Ануфриев" },
    { name: "Роман Лод" },
    { name: "Егор АА 11" },
    { name: "Немощь" }
];

const rating2026Data = [
    { name: "Никита Yellow", rating: "👑" },
    { name: "Асе", rating: 1857 },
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
    { name: "Lord", rating: 1178 },
    { name: "Соня Серж", rating: 1037 },
    { name: "maver", rating: 1032 },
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
    { name: "Леон", prev: 268, visits: 4, add: 98 },
    { name: "Шурик Шилкин", prev: 259, visits: 4, add: 85 },
    { name: "Саша Ворчун", prev: 146, visits: 3, add: 19 },
    { name: "Денис Дон", prev: 143, visits: 4, add: 15 },
    { name: "Костя Львов", prev: 136, visits: 2, add: 0 },
    { name: "Немощь", prev: 129, visits: 4, add: 28 },
    { name: "Оля М", prev: 122, visits: 1, add: 0 },
    { name: "Аня Жук", prev: 117, visits: 4, add: 14 },
    { name: "Зеньята", prev: 97, visits: 2, add: 0 },
    { name: "Асе", prev: 92, visits: 4, add: 13 },
    { name: "Надя Котик", prev: 87, visits: 4, add: 30 },
    { name: "Вадим Святослав", prev: 84, visits: 4, add: 25 },
    { name: "Стас ISK", prev: 73, visits: 2, add: 22 },
    { name: "Полина Матыцына", prev: 72, visits: 3, add: 76 },
    { name: "Егор АА 11", prev: 68, visits: 4, add: 23 },
    { name: "Артём SUB", prev: 65, visits: 4, add: 12 },
    { name: "Ксюша Нов", prev: 60, visits: 1, add: 0 },
    { name: "Семён Ануфриев", prev: 59, visits: 3, add: 17 },
    { name: "Юля Зейн", prev: 56, visits: 2, add: 51 },
    { name: "Lord", prev: 56, visits: 3, add: 129 },
    { name: "Матвей Пригожий", prev: 55, visits: 2, add: 28 },
    { name: "Федя Наз", prev: 53, visits: 3, add: 0 },
    { name: "Том", prev: 48, visits: 1, add: 0 },
    { name: "Кирилл Лед", prev: 46, visits: 2, add: 49 },
    { name: "Михаил Козадой", prev: 42, visits: 1, add: 0 },
    { name: "Даша Хромова", prev: 41, visits: 2, add: 49 },
    { name: "Никита Зейн", prev: 40, visits: 2, add: 36 },
    { name: "Леша К", prev: 40, visits: 1, add: 0 },
    { name: "Роман Лод", prev: 38, visits: 2, add: 41 },
    { name: "Алекса", prev: 38, visits: 1, add: 0 },
    { name: "Лев КК", prev: 34, visits: 1, add: 0 },
    { name: "Николай Бурундук", prev: 32, visits: 1, add: 0 },
    { name: "Данила йель", prev: 31, visits: 2, add: 0 },
    { name: "Давид Мур", prev: 29, visits: 1, add: 0 },
    { name: "Вова Баж", prev: 27, visits: 2, add: 17 },
    { name: "Толя П", prev: 26, visits: 1, add: 0 },
    { name: "Мгер", prev: 25, visits: 1, add: 0 },
    { name: "Тата", prev: 25, visits: 1, add: 0 },
    { name: "Петя Пётр", prev: 24, visits: 2, add: 24 },
    { name: "Антон Жму", prev: 24, visits: 1, add: 0 },
    { name: "Евген", prev: 24, visits: 1, add: 0 },
    { name: "Роман Егоров", prev: 24, visits: 1, add: 0 },
    { name: "Марьям С", prev: 23, visits: 1, add: 0 },
    { name: "Ирина Ага", prev: 20, visits: 2, add: 120 },
    { name: "Серёжа П", prev: 20, visits: 1, add: 0 },
    { name: "муся", prev: 19, visits: 1, add: 0 },
    { name: "Илья Теклис", prev: 18, visits: 1, add: 0 },
    { name: "Мария Павлова", prev: 16, visits: 2, add: 26 },
    { name: "Саша Аист", prev: 15, visits: 1, add: 0 },
    { name: "Федор К", prev: 0, visits: 2, add: 57 },
    { name: "Михаил Наб", prev: 0, visits: 2, add: 31 },
    { name: "Неопознанный утконос", prev: 0, visits: 2, add: 35 },
    { name: "Соня Новикова", prev: 0, visits: 2, add: 15 },
    { name: "Соня Серж", prev: 0, visits: 2, add: 27 },
    { name: "Евгений Ц", prev: 0, visits: 2, add: 21 },
    { name: "Илья Д", prev: 0, visits: 2, add: 41 }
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
    { name: "Lord", entry: 1100, extra: 6000, exit: 1930, win: -5170 },
    { name: "Асе", entry: 1100, extra: 5000, exit: 140, win: -5960 },
    { name: "Саша Аист", entry: 1100, extra: 5000, exit: 0, win: -6100 },
    { name: "Денис Дон", entry: 1100, extra: 7000, exit: 0, win: -8100 },
    { name: "Артём SUB", entry: 1100, extra: 7000, exit: 0, win: -8100 }
];

const day2Data = [
    { name: "Шурик Шилкин", entry: 1100, extra: 0, exit: 19895, win: 18795 },
    { name: "Асе", entry: 1100, extra: 2000, exit: 11540, win: 8440 },
    { name: "Денис Дон", entry: 1100, extra: 2000, exit: 10480, win: 7380 },
    { name: "Леон", entry: 1100, extra: 0, exit: 8175, win: 7075 },
    { name: "Артём SUB", entry: 1100, extra: 3000, exit: 9540, win: 5440 },
    { name: "Костя Львов", entry: 1100, extra: 2000, exit: 6520, win: 3420 },
    { name: "Надя Котик", entry: 1100, extra: 4000, exit: 7745, win: 2645 },
    { name: "Аня Жук", entry: 1100, extra: 0, exit: 3655, win: 2555 },
    { name: "Саша Ворчун", entry: 1100, extra: 1000, exit: 3745, win: 1645 },
    { name: "Немощь", entry: 1100, extra: 3000, exit: 5220, win: 1120 },
    { name: "Lord", entry: 1100, extra: 0, exit: 0, win: -1100 },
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
    { name: "Асе", entry: 1100, extra: 7000, exit: 4640, win: -3460 },
    { name: "Артём SUB", entry: 1100, extra: 4000, exit: 0, win: -5100 },
    { name: "Вадим Святослав", entry: 1100, extra: 5000, exit: 520, win: -5580 },
    { name: "Егор АА 11", entry: 1100, extra: 5000, exit: 0, win: -6100 },
    { name: "Надя Котик", entry: 1100, extra: 6000, exit: 400, win: -6700 }
];

const day4Data = [
    { name: "Lord", entry: 1100, extra: 1000, exit: 33865, win: 31765 },
    { name: "Ирина Ага", entry: 1100, extra: 0, exit: 10065, win: 8965 },
    { name: "Леон", entry: 1100, extra: 0, exit: 9320, win: 8220 },
    { name: "Шурик Шилкин", entry: 1100, extra: 0, exit: 8510, win: 7410 },
    { name: "Полина Матыцына", entry: 1100, extra: 0, exit: 6380, win: 5280 },
    { name: "Надя Котик", entry: 1100, extra: 7000, exit: 11645, win: 3545 },
    { name: "Кирилл Лед", entry: 1100, extra: 1000, exit: 4395, win: 2295 },
    { name: "Михаил Наб", entry: 1100, extra: 4000, exit: 7250, win: 2150 },
    { name: "Федор К", entry: 1100, extra: 0, exit: 2905, win: 1805 },
    { name: "Роман Лод", entry: 1100, extra: 1000, exit: 3720, win: 1620 },
    { name: "Юля Зейн", entry: 1100, extra: 0, exit: 2370, win: 1270 },
    { name: "Даша Хромова", entry: 1100, extra: 0, exit: 1705, win: 605 },
    { name: "Никита Зейн", entry: 1100, extra: 1000, exit: 2685, win: 585 },
    { name: "Неопознанный утконос", entry: 1100, extra: 1000, exit: 2555, win: 455 },
    { name: "Евгений Ц", entry: 1100, extra: 5000, exit: 6410, win: 310 },
    { name: "Соня Серж", entry: 1100, extra: 2000, exit: 3095, win: -5 },
    { name: "Илья Д", entry: 1100, extra: 0, exit: 0, win: -1100 },
    { name: "Мария Павлова", entry: 1100, extra: 2000, exit: 1880, win: -1220 },
    { name: "Вадим Святослав", entry: 1100, extra: 2000, exit: 1805, win: -1295 },
    { name: "Петя Пётр", entry: 1100, extra: 2000, exit: 1490, win: -1610 },
    { name: "Немощь", entry: 1100, extra: 1000, exit: 360, win: -1740 },
    { name: "Матвей Пригожий", entry: 1100, extra: 1000, exit: 0, win: -2100 },
    { name: "Егор АА 11", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Стас ISK", entry: 1100, extra: 2000, exit: 0, win: -3100 },
    { name: "Асе", entry: 1100, extra: 10000, exit: 8005, win: -3095 },
    { name: "Саша Ворчун", entry: 1100, extra: 3000, exit: 190, win: -3910 },
    { name: "Вова Баж", entry: 1100, extra: 4000, exit: 435, win: -4665 },
    { name: "Семён Ануфриев", entry: 1100, extra: 4000, exit: 0, win: -5100 },
    { name: "Соня Новикова", entry: 1100, extra: 5000, exit: 660, win: -5440 },
    { name: "Денис Дон", entry: 1100, extra: 5000, exit: 0, win: -6100 },
    { name: "Аня Жук", entry: 1100, extra: 6000, exit: 0, win: -7100 },
    { name: "Артём SUB", entry: 1100, extra: 9000, exit: 0, win: -10100 }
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
        if (realPosition === 1) { rowClass = 'final-gold'; status = '👑 Победитель'; }
        else if (realPosition === 2) { rowClass = 'final-silver'; status = 'Серебряный победитель 🥈'; }
        else if (realPosition === 3) { rowClass = 'final-bronze'; status = 'Бронзовый победитель 🥉'; }
        else { rowClass = 'final-finalist'; status = 'Участник финала'; }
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

    const processedData = rating2027Data.map(item => {
        const currentRating = item.prev + item.add;
        const total = currentRating + 0;
        return { ...item, currentRating, total };
    }).sort((a, b) => b.total - a.total);

    const oldSorted = [...rating2027Data]
        .filter(p => p.prev > 0)
        .sort((a, b) => b.prev - a.prev)
        .map((p, idx) => ({ name: p.name, position: idx + 1 }));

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
        row.insertCell(1).innerHTML = item.name === "Полина Матыцына" ? `${item.name} 👑` : item.name;
        row.insertCell(2).innerHTML = changeHtml;
        row.insertCell(3).innerHTML = item.prev;
        row.insertCell(4).innerHTML = item.visits;
        row.insertCell(5).innerHTML = item.add > 0 ? `+${item.add}` : (item.add === 0 ? '0' : item.add);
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
    day4Data.forEach(p => nameSet.add(p.name));

    const results = [];
    nameSet.forEach(name => {
        const d1 = day1Data.find(p => p.name === name);
        const d2 = day2Data.find(p => p.name === name);
        const d3 = day3Data.find(p => p.name === name);
        const d4 = day4Data.find(p => p.name === name);
        const day1Win = d1 ? d1.win : 0;
        const day2Win = d2 ? d2.win : 0;
        const day3Win = d3 ? d3.win : 0;
        const day4Win = d4 ? d4.win : 0;
        results.push({
            name: name,
            day1: day1Win,
            day2: day2Win,
            day3: day3Win,
            day4: day4Win,
            total: day1Win + day2Win + day3Win + day4Win
        });
    });

    results.sort((a, b) => b.total - a.total);

    // Сравнение позиций между 1+2+3 и 1+2+3+4
    const totals123 = new Map();
    day1Data.forEach(p => totals123.set(p.name, p.win));
    day2Data.forEach(p => {
        if (totals123.has(p.name)) totals123.set(p.name, totals123.get(p.name) + p.win);
        else totals123.set(p.name, p.win);
    });
    day3Data.forEach(p => {
        if (totals123.has(p.name)) totals123.set(p.name, totals123.get(p.name) + p.win);
        else totals123.set(p.name, p.win);
    });
    const afterDay3 = Array.from(totals123.entries())
        .map(([name, total]) => ({ name, total }))
        .sort((a, b) => b.total - a.total)
        .map((p, idx) => ({ name: p.name, position: idx + 1 }));

    const changes = new Map();
    results.forEach((player, newIdx) => {
        const oldPlayer = afterDay3.find(p => p.name === player.name);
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
    else if (activeTab.id === 'day4') fillDay4Table();
    else if (activeTab.id === 'results') fillResultsTable();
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
        ...day4Data.map(p => p.name)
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
        'sandysResults': 'Результаты ФИНАЛА ФИНАЛИСТОВ 2026',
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
    if (tabName === 'rating2026' || tabName === 'sandysResults' || tabName === 'day1' || tabName === 'day2' || tabName === 'day3' || tabName === 'day4' || tabName === 'results' || tabName === 'rating2027') {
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
    else if (tabName === 'day4') fillDay4Table();
    else if (tabName === 'results') fillResultsTable();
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
    else if (activeTab.id === 'day4') fillDay4Table();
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
    showTab('results');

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
            else if (activeTab.id === 'day4') fillDay4Table();
            else if (activeTab.id === 'results') fillResultsTable();
        }
    });
});
