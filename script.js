
const successGifs = [
    "https://media1.tenor.com/m/JyQ2iWszaBQAAAAd/panda.gif", 
    "https://media1.tenor.com/m/lQ9SU3vt_f4AAAAd/cool-fun.gif"
    
];
const errorGifs = [
    "https://media1.tenor.com/m/IuadZ_DUSxYAAAAd/miyabi-hoshimi-miyabi.gif.",
    
    "https://media1.tenor.com/m/vLK4Mq3jiKIAAAAd/cat-no.gif"]
const resources = {
    it: [
        { name: "Сдам ГИА (Решу ОГЭ)", url: "https://inf-oge.sdamgia.ru" },
        { name: "Учебник Полякова", url: "https://kpolyakov.spb.ru" }
    ],
    russian: [
        { name: "ФИПИ (Открытый банк)", url: "https://fipi.ru" },
        { name: "Грамота.ру", url: "http://gramota.ru" }
    ],
    math: [
        { name: "Шпаргалки по геометрии", url: "https://shkolkovo.net" },
        { name: "Решу ОГЭ Математика", url: "https://math-oge.sdamgia.ru" }
    ],
    js: [
        { name: "Learn JavaScript (RU)", url: "https://learn.javascript.ru" },
        { name: "MDN Web Docs", url: "https://developer.mozilla.org" }
    ]
};
const profileBox = document.getElementById('profileBox');
const overlay = document.getElementById('overlay');
const openBtn = document.getElementById('openProfile');
const reviewBtn = document.getElementById('sendReview');
const reviewInput = document.getElementById('reviewText');
const reviewsList = document.getElementById('reviewsList');


const allQuestions = {
    it: [
        {
            question: "Информатика (Задание 1): В кодировке Unicode каждый символ — 16 бит. Определите размер: 'Я учу JavaScript!'",
            options: ["18 байт", "36 байт", "288 байт", "16 байт"],
            correct: 1
        },
        {
            question: "Информатика (Задание 10): Найдите максимальное число: 23(10), 11011(2), 2C(16)",
            options: ["23", "11011(2)", "2C(16)", "Они равны"],
            correct: 2
        }
    ],
    russian: [
        {
            question: "Русский язык: В каком слове ошибка в ударении?",
            options: ["звонИт", "тОрты", "баловАть", "квАртал"],
            correct: 3
        },
         {
            question: "Орфография (Задание 6): В каком слове написание ПРИСТАВКИ зависит от глухости/звонкости последующего согласного?",
            options: ["Сделать", "Бесшумный", "Преграда", "Отойти"],
            correct: 1
        },
        {
            question: "Пунктуация (Задание 4): Укажите цифру, на месте которой должна стоять ЗАПЯТАЯ: 'Листья (1) сорванные ветром (2) кружились в воздухе.'",
            options: ["1", "2", "1 и 2", "Нигде"],
            correct: 2
        },
        {
            question: "Грамматика (Задание 8): Найдите слово с ошибкой: 'Пара ботинков, пять яблок, много мест, опытные доктора'",
            options: ["Пара ботинков", "Пять яблок", "Много мест", "Опытные доктора"],
            correct: 0 // Правильно: "пара ботинок"
        },
        {
            question: "Орфография: В каком слове в суффиксе пишется НН?",
            options: ["Кожаный", "Гусиный", "Стеклянный", "Песчаный"],
            correct: 2
        },
        {
            question: "Средства выразительности: Найдите ЭПИТЕТ в предложении.",
            options: ["Золотая осень", "Лес спит", "Быстрый как стрела", "Дом-крепость"],
            correct: 0
        },
        {
            question: "Орфография: В каком слове после Ц пишется буква И?",
            options: ["Цыган", "Станция", "Огурцы", "Цыпленок"],
            correct: 1
        }
    ],
    
    math: [
        {
            question: "Математика (Задание 6): Найдите значение выражения: 1/4 + 0.05",
            options: ["0.3", "0.25", "0.9", "0.45"],
            correct: 0
        },
         {
            question: "Задание 6: Найдите значение выражения: 1/4 + 0.07",
            options: ["0.11", "0.32", "0.29", "0.45"],
            correct: 1 // 0.25 + 0.07 = 0.32
        },
        {
            question: "Задание 6: Найдите значение выражения: 6.4 / (1.9 + 1.3)",
            options: ["2.5", "2", "3.2", "4"],
            correct: 1 // 6.4 / 3.2 = 2
        },
        {
            question: "Задание 7: Между какими целыми числами заключено число √54?",
            options: ["5 и 6", "6 и 7", "7 и 8", "8 и 9"],
            correct: 2 // 7^2=49, 8^2=64
        },
        {
            question: "Задание 9: Решите уравнение: 5x + 12 = 0",
            options: ["2.4", "-2.4", "7", "-7"],
            correct: 1
        },
        {
            question: "Задание 9: Решите уравнение: x² - 9 = 0. Если корней несколько, запишите больший.",
            options: ["0", "9", "3", "-3"],
            correct: 2
        },
        {
            question: "Задание 10: В тарелке 20 пирожков: 2 с мясом, 16 с капустой и 2 с вишней. Найдите вероятность того, что выбранный пирожок будет с вишней.",
            options: ["0.1", "0.2", "0.5", "0.05"],
            correct: 0 // 2/20 = 1/10 = 0.1
        },
        {
            question: "Задание 10: На экзамене 25 билетов. Сергей не выучил 3 из них. Найдите вероятность того, что ему попадется выученный билет.",
            options: ["0.88", "0.12", "0.3", "0.75"],
            correct: 0 // 22/25 = 0.88
        },
        {
            question: "Задание 11: Какая функция является линейной?",
            options: ["y = x²", "y = 5/x", "y = 3x - 4", "y = √x"],
            correct: 2
        },
        {
            question: "Задание 12: В фирме «Эх, прокачу» стоимость поездки (в рублях) рассчитывается по формуле C = 150 + 11(t - 5). Найдите стоимость 15-минутной поездки.",
            options: ["260", "280", "240", "300"],
            correct: 0 // 150 + 11*10 = 260
        },
        {
            question: "Задание 13: Укажите решение неравенства: 2x - 4 > 0",
            options: ["x < 2", "x > 2", "x > -2", "x < -2"],
            correct: 1
        },
        {
            question: "Задание 15: В треугольнике два угла равны 34° и 72°. Найдите третий угол треугольника.",
            options: ["106°", "84°", "74°", "90°"],
            correct: 2 // 180 - (34+72) = 74
        },
        {
            question: "Задание 15: Катеты прямоугольного треугольника равны 6 и 8. Найдите гипотенузу.",
            options: ["10", "14", "48", "100"],
            correct: 0 // 36+64=100, √100=10
        },
        {
            question: "Задание 16: Радиус окружности равен 12. Найдите длину хорды, проходящей через центр этой окружности.",
            options: ["12", "6", "24", "36"],
            correct: 2 // Хорда через центр - это диаметр
        },
        {
            question: "Задание 17: Периметр квадрата равен 24. Найдите площадь этого квадрата.",
            options: ["24", "48", "36", "16"],
            correct: 2 // Сторона 6, 6*6=36
        },
        {
            question: "Задание 17: Основания трапеции равны 4 и 10, высота равна 5. Найдите площадь трапеции.",
            options: ["70", "35", "20", "40"],
            correct: 1 // (4+10)/2 * 5 = 35
        },
        {
            question: "Задание 18: На клетчатой бумаге 1x1 изображен ромб с диагоналями 6 и 4. Найдите его площадь.",
            options: ["24", "10", "12", "5"],
            correct: 2 // 1/2 * d1 * d2 = 12
        },
        {
            question: "Задание 19: Какое из следующих утверждений верно?",
            options: ["Сумма углов любого треугольника 180°", "Диагонали ромба равны", "Все прямоугольники - квадраты", "Через любую точку проходит две прямых"],
            correct: 0
        },
        {
            question: "Задание 19: Укажите НЕВЕРНОЕ утверждение:",
            options: ["Центр описанной окружности всегда внутри треугольника", "В равнобедренном треугольнике углы при основании равны", "Площадь круга равна πr²", "Гипотенуза длиннее катета"],
            correct: 0
        },
        {
            question: "Задание 6: Представьте число 1/2 в виде десятичной дроби.",
            options: ["0.2", "0.5", "1.2", "0.05"],
            correct: 1
        },
        {
            question: "Задание 9: Найдите корень уравнения: 2(x - 3) = 10",
            options: ["5", "8", "13", "2"],
            correct: 1 // 2x - 6 = 10 -> 2x = 16 -> x = 8
        }
    ],
    js: [
        {
            question: "Какое ключевое слово создает переменную в JS?",
            options: ["var", "let", "make", "create"],
            correct: 1
        },
        {
            question: "Как вызвать всплывающее окно в JS?",
            options: ["msg()", "alert()", "print()", "show()"],
            correct: 1
        },
        {
            question: "Типы данных: Что выведет typeof null?",
            options: ["'null'", "'undefined'", "'object'", "'number'"],
            correct: 2
        },
        {
            question: "Переменные: Какое объявление позволяет переопределять значение?",
            options: ["const", "let", "static", "fixed"],
            correct: 1
        },
        {
            question: "Сравнение: Результат выражения 5 == '5'?",
            options: ["true", "false", "NaN", "Error"],
            correct: 0
        },
        {
            question: "Сравнение: Результат выражения 5 === '5'?",
            options: ["true", "false", "undefined", "null"],
            correct: 1
        },
        {
            question: "Массивы: Какой метод добавляет элемент в КОНЕЦ массива?",
            options: ["pop()", "shift()", "push()", "unshift()"],
            correct: 2
        },
        {
            question: "Массивы: Какой метод удаляет ПЕРВЫЙ элемент массива?",
            options: ["pop()", "shift()", "push()", "slice()"],
            correct: 1
        },
        {
            question: "Логика: Что вернет выражение !true?",
            options: ["0", "false", "undefined", "null"],
            correct: 1
        },
        {
            question: "Объекты: Как обратиться к свойству name объекта user?",
            options: ["user.name", "user->name", "user(name)", "user[name]"],
            correct: 0
        },
        {
            question: "Функции: Как выглядит стрелочная функция?",
            options: ["function => {}", "() => {}", "func() -> {}", "=> {}"],
            correct: 1
        },
        {
            question: "Строки: Как узнать длину строки str?",
            options: ["str.size()", "str.count", "str.length", "str.width"],
            correct: 2
        },
        {
            question: "Математика: Результат Math.floor(4.9)?",
            options: ["5", "4", "4.5", "0"],
            correct: 1
        },
        {
            question: "Циклы: Какой цикл выполнится хотя бы один раз гарантированно?",
            options: ["while", "for", "do...while", "forEach"],
            correct: 2
        },
        {
            question: "Типы: Что выведет console.log(2 + '2')?",
            options: ["4", "'22'", "NaN", "'4'"],
            correct: 1
        },
        {
            question: "Типы: Что выведет console.log(2 * '2')?",
            options: ["4", "'22'", "NaN", "Error"],
            correct: 0
        },
        {
            question: "DOM: Как найти элемент по его ID?",
            options: ["getElementByClass", "querySelector('#id')", "findId()", "getTag()"],
            correct: 1
        },
        {
            question: "JSON: Какой метод превращает объект в строку?",
            options: ["JSON.parse()", "JSON.toString()", "JSON.stringify()", "JSON.object()"],
            correct: 2
        },
        {
            question: "Условия: Какой оператор называется тернарным?",
            options: ["&&", "||", "? :", "??="],
            correct: 2
        },
        {
            question: "Массивы: Что делает метод map()?",
            options: ["Фильтрует массив", "Создает новый массив на основе старого", "Сортирует", "Удаляет дубликаты"],
            correct: 1
        },
        {
            question: "Ошибки: Какой блок используется для перехвата исключений?",
            options: ["try...catch", "if...else", "throw...error", "check...fail"],
            correct: 0
        },
        {
            question: "Глобальные объекты: Какая функция преобразует строку в целое число?",
            options: ["Number.float()", "parseInt()", "toInteger()", "math.parse()"],
            correct: 1
        }
    ]
};


let questions = []; 
let score = 0; 
let currentQuestionIndex = 0;
let currentUser = null;
let audioCtx = null;
let tempQuestions = [];

openBtn.onclick = () => {
    // Если пользователь вошел, подставляем его данные
    if (currentUser) {
        document.getElementById('profileName').innerText = currentUser.name;
        document.getElementById('profileSolvedCount').innerText = currentUser.bestScore;
        
        // Можно добавить смену статуса от рекорда
        if (currentUser.bestScore > 50) {
            document.getElementById('profileStatus').innerText = "Мастер ОГЭ";
            document.getElementById('profileStatus').style.color = "#d69e2e"; // Золотой
        } else {
            document.getElementById('profileStatus').innerText = "Ученик";
            document.getElementById('profileStatus').style.color = "#4a5568";
        }
    } else {
        // Если не вошел
        document.getElementById('profileName').innerText = "Не авторизован";
        document.getElementById('profileSolvedCount').innerText = "0";
    }

    // Показываем само окно
    document.getElementById('profileBox').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
};

function playNote(frequency, type, duration) {
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) { console.log("Звук заблокирован"); }
}

const playCorrectSound = () => playNote(880, 'sine', 0.2);
const playErrorSound = () => playNote(110, 'triangle', 0.3);


function startSubject(subject) {
    questions = allQuestions[subject];
    score = 0;
    currentQuestionIndex = 0;
    
    const linkBox = document.getElementById('resource-links');
    const container = document.getElementById('links-container');
    
    if (linkBox && container) {
        container.innerHTML = ""; 
        resources[subject].forEach(link => {
            const a = document.createElement('a');
            a.href = link.url; a.target = "_blank"; a.innerText = "🔗 " + link.name;
            a.style.display = "block"; a.style.marginBottom = "5px";
            container.appendChild(a);
        });
        linkBox.style.display = "block"; 
    }
    displayQuestion();
}

function displayQuestion() {
    if (!questions || !questions[currentQuestionIndex]) return; 
    const questionData = questions[currentQuestionIndex];
    const messageBox = document.getElementById('message');
    const progress = (currentQuestionIndex / questions.length) * 100;

    messageBox.innerHTML = `
        <div style="width: 100%; background: #edf2f7; height: 8px; border-radius: 10px; margin-bottom: 20px; overflow: hidden;">
            <div style="width: ${progress}%; background: #4299e1; height: 100%; transition: width 0.4s ease;"></div>
        </div>
        <h3>${questionData.question}</h3>
        <div id="options-container"></div>
    `;

    const container = document.getElementById('options-container');
    questionData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.onclick = () => checkAnswer(index);
        container.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    const correctIndex = questions[currentQuestionIndex].correct;
    const buttons = document.querySelectorAll('#options-container button');
    const messageBox = document.getElementById('message');

    buttons.forEach((btn, index) => {
        btn.disabled = true; 
        if (index === correctIndex) {
            btn.style.backgroundColor = "#28a745"; btn.style.color = "white";
        } else if (index === selectedIndex) {
            btn.style.backgroundColor = "#dc3545"; btn.style.color = "white";
        }
    });

    const gif = document.createElement('img');
    gif.id = "result-gif"; gif.style.width = "180px"; gif.style.marginTop = "15px"; gif.style.borderRadius = "12px";

    if (selectedIndex === correctIndex) {
        score++;
        playCorrectSound();
        gif.src = successGifs[Math.floor(Math.random() * successGifs.length)];
    } else {
        playErrorSound();
        gif.src = errorGifs[Math.floor(Math.random() * errorGifs.length)];
    }
    messageBox.appendChild(gif);

    setTimeout(() => {
        const existingGif = document.getElementById('result-gif');
        if (existingGif) existingGif.remove();
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) displayQuestion();
        else finishQuiz();
    }, 1500);
}


function showAuthForm() {
    document.getElementById('message').innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="margin-bottom: 20px;">👋 Привет!</h2>
            <input type="text" id="username-input" placeholder="Введи свое имя..." 
                   style="padding: 12px; width: 80%; border-radius: 12px; border: 2px solid #e2e8f0; margin-bottom: 15px;">
            <button onclick="login()" style="background: #48bb78; color: white; border: none; padding: 14px; border-radius: 12px; width: 85%; font-weight: 600;">Войти</button>
        </div>
    `;
}

function login() {
    const nameInput = document.getElementById('username-input');
    const name = nameInput ? nameInput.value.trim() : "";
    if (!name) return alert("Введите имя!");
    
    let users = JSON.parse(localStorage.getItem('quiz_users')) || {};
    if (!users[name]) {
        users[name] = { name: name, bestScore: 0 };
        localStorage.setItem('quiz_users', JSON.stringify(users));
    }
    currentUser = users[name];
    showMenu(); 
}

function showMenu() {
    document.getElementById('resource-links').style.display = "none";
    if (!currentUser) return showAuthForm();

    document.getElementById('message').innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; background: #f7fafc; padding: 10px; border-radius: 10px; font-size: 14px;">
            <span>👤 <b>${currentUser.name}</b> (Рекорд: ${currentUser.bestScore})</span>
            <span onclick="logout()" style="color: #e53e3e; cursor: pointer; text-decoration: underline;">Выйти</span>
        </div>
        <h2>Выбери предмет:</h2>
        <button onclick="startSubject('it')">💻 Информатика</button>
        <button onclick="startSubject('math')">📐 Математика</button>
        <button onclick="startSubject('js')">💛 JavaScript</button>
        <button onclick="startSubject('russian')">📖 Русский язык</button>
        
        <hr style="border: 1px solid #edf2f7; margin: 20px 0;">
        
        <!-- НОВАЯ КНОПКА -->
        <button onclick="showLinkInput()" style="background: #4299e1; color: white;">📥 Загрузить тест друга</button>
    `;
}
function showLinkInput() {
    document.getElementById('message').innerHTML = `
        <h3>Вставь ссылку друга:</h3>
        <input type="text" id="friend-link-input" placeholder="https://..." style="width: 85%; padding: 12px; border-radius: 10px; border: 2px solid #e2e8f0; margin-bottom: 15px;">
        <button onclick="loadFriendQuiz()" style="background: #48bb78; color: white; width: 90%;">Запустить тест</button>
        <button onclick="showMenu()" style="background: #edf2f7; color: #4a5568; margin-top: 10px; width: 90%;">Назад</button>
    `;
}

function loadFriendQuiz() {
    const link = document.getElementById('friend-link-input').value.trim();
    if (!link) return alert("Вставь ссылку!");

    try {
        // Извлекаем часть после ?myQuiz=
        const urlObj = new URL(link);
        const quizCode = urlObj.searchParams.get('myQuiz');
        
        if (!quizCode) throw new Error("Код теста не найден в ссылке");

        // Декодируем (используем твою логику со сжатыми ключами)
        const rawData = JSON.parse(decodeURIComponent(atob(quizCode)));
        
        // Превращаем в нормальный формат
        questions = rawData.map(item => ({
            question: item.q,
            options: item.o,
            correct: item.c
        }));

        score = 0;
        currentQuestionIndex = 0;
        
        // Запускаем!
        displayQuestion();

    } catch (e) {
        alert("Ошибка: Неверная ссылка или формат теста!");
        console.error(e);
    }
}


function logout() {
    document.getElementById('resource-links').style.display = "none";
    currentUser = null;
    showAuthForm();
}

function finishQuiz() {
    const percent = Math.round((score / questions.length) * 100);
    
   
    if (currentUser && score > currentUser.bestScore) {
        currentUser.bestScore = score;
        let users = JSON.parse(localStorage.getItem('quiz_users')) || {};
        if (users[currentUser.name]) {
            users[currentUser.name].bestScore = score;
            localStorage.setItem('quiz_users', JSON.stringify(users));
        }
    }

    
    const bestScoreText = currentUser ? currentUser.bestScore : "—";

    document.getElementById('message').innerHTML = `
        <h2>🎉 Тест окончен!</h2>
        <p>Результат: <strong>${score}</strong> из ${questions.length}</p>
        <div style="background: #f7fafc; padding: 15px; border-radius: 12px; margin: 20px 0; font-weight: bold;">
            Точность: ${percent}% | Ваш рекорд: ${bestScoreText}
        </div>
        <button onclick="location.href=location.origin+location.pathname" style="background: #4299e1; color: white; border: none; padding: 12px; border-radius: 10px; width: 100%; cursor: pointer;">Вернуться в главное меню</button>
    `;
}


function openConstructor() {
    const modal = document.getElementById('quiz-overlay');
    const mainBox = document.getElementById('message');
    if (modal) modal.style.display = 'flex';
    if (mainBox) mainBox.style.display = 'none'; 
}

function closeConstructor() {
    const modal = document.getElementById('quiz-overlay');
    const mainBox = document.getElementById('message');
    if (modal) modal.style.display = 'none';
    if (mainBox) mainBox.style.display = 'block'; // Возвращаем фон
}

function addQuestionToTemp() {
    const q = document.getElementById('custom-q').value;
    const opts = [
        document.getElementById('opt0').value,
        document.getElementById('opt1').value,
        document.getElementById('opt2').value,
        document.getElementById('opt3').value
    ];
    const corr = parseInt(document.querySelector('input[name="correct-check"]:checked').value);

    if (!q || opts.some(o => !o)) return alert("Заполните все поля вопроса!");

    // Добавляем в массив
    tempQuestions.push({ question: q, options: opts, correct: corr });
    
    // Очищаем поля для следующего вопроса
    document.getElementById('custom-q').value = "";
    opts.forEach((_, i) => document.getElementById(`opt${i}`).value = "");
    document.getElementById('q-counter').innerText = `Вопросов в тесте: ${tempQuestions.length}`;
    
    playNote(660, 'sine', 0.1); // Звуковой сигнал добавления
}

// 2. Генерация ссылки на ВЕСЬ тест
function generateShareLink() {
    // 1. Сокращаем данные, чтобы ссылка была короче и не обрезалась
    const compactData = tempQuestions.map(item => ({
        q: item.question,
        o: item.options,
        c: item.correct
    }));

    // 2. Кодируем
    const encoded = btoa(encodeURIComponent(JSON.stringify(compactData)));
    const finalUrl = `${window.location.origin}${window.location.pathname}?myQuiz=${encoded}`;

    // 3. Копируем в буфер (обязательно добавь этот блок, чтобы ссылка сохранилась!)
    navigator.clipboard.writeText(finalUrl).then(() => {
        alert(`Тест из ${tempQuestions.length} вопр. создан! Ссылка скопирована.`);
        tempQuestions = []; // Очищаем черновик
        closeConstructor(); // Закрываем окно
    }).catch(err => {
        console.error('Ошибка копирования:', err);
    });
}


// 3. Изменяем логику загрузки (чтобы запускался полноценный тест)
window.window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('myQuiz')) {
        try {
            // 1. Декодируем сжатые данные
            const rawData = JSON.parse(decodeURIComponent(atob(params.get('myQuiz'))));

            // 2. ВАЖНО: Превращаем сокращенные q, o, c обратно в понятные поля
            // Без этого шага будет "undefined"
            questions = rawData.map(item => ({
                question: item.q,       // q превращаем в question
                options: item.o,        // o превращаем в options
                correct: item.c         // c превращаем в correct
            }));

            score = 0;
            currentQuestionIndex = 0;

            // Скрываем всё лишнее
            const resLinks = document.getElementById('resource-links');
            if (resLinks) resLinks.style.display = 'none';
            
            // Запускаем тест
            displayQuestion();

        } catch (e) {
            console.error("Ошибка загрузки теста:", e);
            alert("Не удалось загрузить тест. Ссылка может быть повреждена.");
        }
    }
});
function login() {
    const nameInput = document.getElementById('username-input');
    const name = nameInput ? nameInput.value.trim() : "";
    if (!name) return alert("Введите имя!");
    
    let users = JSON.parse(localStorage.getItem('quiz_users')) || {};
    if (!users[name]) {
        users[name] = { name: name, bestScore: 0 };
        localStorage.setItem('quiz_users', JSON.stringify(users));
    }
    currentUser = users[name];
    
    // ЗАПОМИНАЕМ ИМЯ:
    localStorage.setItem('last_quiz_user', name); 
    
    showMenu(); 
}




showAuthForm();