# Your Game 🎮

Браузерная интерактивная викторина в стиле **«Своя игра»** — с поддержкой 2–6 игроков, кастомизацией персонажей, магазином, статистикой и многим другим.

[[_TOC_]]

---

## Быстрый старт

```bash
npm ci
npm start            # dev-сервер → http://localhost:8080/
npm run dev:mobile   # с QR-кодом для мобильных устройств и https для нормального распознавания речи в мобильных браузерах
npm run test:e2e     # запуск e2e-тестов (Playwright)
npm run test         # unit / integration (Vitest)
npm run lint         # линтинг
npm run tsc          # проверка типов
npm run knip         # проверка зависимостей
```

---

## Совместимость и качество кода

Приложение запускается командой `npm ci && npm start` с **0 уязвимостей** на LTS-версиях Node.js, проверено через `nvm`:

| Node.js LTS | Кодовое имя | Статус |
| :---------- | :---------- | :----- |
| v24         | Krypton     | ✅     |
| v22         | Jod         | ✅     |
| v20         | Iron        | ✅     |

Статика для продакшена собирается командой `npm run build` — артефакты размещаются в папке `public/`.

Все проверки качества проходят без ошибок:

| Команда            | Инструмент | Результат |
| :----------------- | :--------- | :-------- |
| `npm run lint`     | ESLint     | ✅        |
| `npm run tsc`      | TypeScript | ✅        |
| `npm run test`     | Vitest     | ✅        |
| `npm run test:e2e` | Playwright | ✅        |
| `npm run knip`     | Knip       | ✅        |

---

## Дополнительные возможности

> [!note]
> Ниже перечислены реализованные дополнительные фичи (экстрафичи). Каждый раздел содержит инструкцию по использованию и, при необходимости, флоу для ручного тестирования.

---

### 👤 Персонажи игроков (2 балла)

Перед началом игры каждый участник может выбрать аватар из встроенного набора или загрузить собственное изображение.

**Как использовать:**

1. Откройте главную страницу (`/setup`) — игра находится в фазе _setup_.
2. В блоке каждого игрока нажмите кнопку **«Настроить»**.
3. В открывшейся панели выберите готовый эмодзи-аватар или нажмите кнопку загрузки фото и выберите локальное изображение.
4. Аватар отображается рядом с именем и счётом игрока на протяжении всей игровой сессии.

---

### 🎨 Настройка персонажа (3 балла)

Игрок может настраивать внешний вид карточки: цвет рамки, фон карточки и аксессуар.

**Как использовать:**

1. Откройте главную страницу и нажмите **«Настроить»** на карточке игрока.
2. Во вкладке кастомизации доступны:
   - **Рамка** — `gold`, `silver`, `neon`, `diamond` и другие стили;
   - **Фон карточки** — `nebula`, `ocean`, `forest`, `sunset` и другие темы;
   - **Аксессуар** — корона, очки, шляпа и т. д.
3. Предметы, не купленные в магазине, отображаются заблокированными.

---

### 🪙 Монеты за победу и магазин (4 балла)

После завершения игры победитель получает монеты. Монеты накапливаются и сохраняются между сессиями. В магазине на монеты можно купить новые рамки, фоны и аксессуары.

**Как использовать:**

1. Сыграйте партию до конца — победитель автоматически получает монеты.
2. Перейдите в **Магазин** (`/setup/shop`) через сайдбар.
3. Выберите понравившийся предмет и нажмите **«Купить»**.
4. После покупки предмет доступен в панели кастомизации персонажа.

**Флоу для быстрого тестирования:**

Для создания профиля с большим количеством монет (999 999) выполните в консоли браузера:

```javascript
// Создаёт профиль "RichTester" с 999 999 монетами.
// Если идёт активная игра — добавляет игрока в текущую сессию.
// После выполнения: перезагрузите страницу.
(() => {
  const playerName = "RichTester";
  const coins = 999999;

  const now = new Date().toISOString();
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  const defaultCustomization = {
    avatar: "",
    frameStyle: "none",
    cardBg: "default",
    accessory: "none",
  };

  const walletsKey = "quiz-show-wallets";
  const wallets = JSON.parse(localStorage.getItem(walletsKey) || "{}");
  wallets[playerName] = {
    coins,
    owned: wallets[playerName]?.owned || {
      avatars: [],
      frames: [],
      backgrounds: [],
      accessories: [],
    },
  };
  localStorage.setItem(walletsKey, JSON.stringify(wallets));

  const profilesKey = "quiz-show-profiles";
  const profiles = JSON.parse(localStorage.getItem(profilesKey) || "{}");
  const existing = Object.values(profiles).find(
    (p) => p && p.name === playerName,
  );
  if (!existing) {
    profiles[id] = {
      id,
      name: playerName,
      customization: defaultCustomization,
      createdAt: now,
      updatedAt: now,
    };
    localStorage.setItem(profilesKey, JSON.stringify(profiles));
  }

  console.log(`Created/updated player "${playerName}" with ${coins} coins.`);
  console.log("Reload page to see updates.");
})();
```

Затем откройте `/setup/shop` — профиль «RichTester» будет доступен в панели выбора игрока с нужным балансом.

---

### 💾 Сохранение профилей игроков (2 балла)

Игроки могут создавать именованные профили с сохранённым аватаром и кастомизацией. При старте новой игры можно выбрать существующий профиль или создать новый. Профили хранятся в `localStorage` и не пропадают при перезагрузке.

**Как использовать:**

1. На странице `/setup` нажмите **«Выбрать профиль»** под именем игрока.
2. Выберите существующий профиль или создайте новый.
3. При создании профиля введите имя — оно автоматически подставляется в поле игрока.
4. Профили можно удалять из того же меню.

> [!note]
> Для быстрого тестирования менеджера профилей используйте скрипт выше — он создаёт тестовый профиль «RichTester».

---

### 📊 Статистика игр (3 балла)

Система сохраняет историю сыгранных партий. На странице статистики отображаются: победитель, счёт каждого игрока, количество правильных и неправильных ответов.

**Как использовать:**

1. Сыграйте хотя бы одну партию до экрана результатов.
2. Перейдите в **Статистика** (`/setup/stats`) через сайдбар.
3. Статистика сохраняется при перезагрузке страницы.

**Флоу для ручного тестирования — добавление тестовой записи:**

Выполните следующий скрипт в консоли браузера — он добавит одну запись о матче в `localStorage`. После этого откройте `/setup/stats`.

```javascript
// Добавляет тестовую запись матча (Test1 vs Test2) в историю.
// Запустите в консоли и откройте /setup/stats.
(() => {
  const KEY = "quiz-show-stats";
  const existing = JSON.parse(localStorage.getItem(KEY) || "[]");
  const extra = [
    {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      players: [
        { name: "Test1", score: 1000 },
        { name: "Test2", score: 500 },
      ],
      winner: "Test1",
    },
  ];
  localStorage.setItem(KEY, JSON.stringify([...existing, ...extra]));
  console.log(
    `Appended ${extra.length} match(es). Total: ${existing.length + extra.length}`,
  );
})();
```

---

### 📦 Импорт и экспорт пакетов вопросов (4 балла)

Пользователь может сохранять пакет вопросов в JSON-файл и загружать новые пакеты из файла или из **буфера обмена**. При загрузке выполняется валидация: все ошибки показываются с понятными сообщениями. Поддерживается хранение нескольких пакетов и переключение между ними.

**Как использовать:**

1. Перейдите в **Пакеты** (`/setup/packages`) через сайдбар.
2. Для **экспорта**: нажмите кнопку экспорта — текущий пакет скачается как `.json`.
3. Для **импорта из файла**: нажмите **«Импортировать»** и выберите `.json`-файл.
4. Для **импорта из буфера обмена**: скопируйте JSON пакета, затем нажмите соответствующую кнопку — пакет будет загружен без выбора файла.

**Тестовые файлы:**

<details><summary>movie-questions.json — валидный пакет «Emoji Movie Quiz» (импортировать для проверки успешного импорта)</summary>

```json
{
  "name": "Emoji Movie Quiz",
  "version": "1.0",
  "round1Topics": [
    {
      "name": "Guess the Movie by Emoji",
      "nameRu": "Угадай фильм по эмодзи",
      "questions": [
        {
          "text": "🦁👑",
          "answer": "The Lion King",
          "textRu": "🦁👑",
          "answerRu": "Король Лев"
        },
        {
          "text": "🚢💔🧊",
          "answer": "Titanic",
          "textRu": "🚢💔🧊",
          "answerRu": "Титаник"
        },
        {
          "text": "🧙‍♂️⚡🏫",
          "answer": "Harry Potter",
          "textRu": "🧙‍♂️⚡🏫",
          "answerRu": "Гарри Поттер"
        },
        {
          "text": "🦖🏝️🚁",
          "answer": "Jurassic Park",
          "textRu": "🦖🏝️🚁",
          "answerRu": "Парк Юрского периода"
        },
        {
          "text": "💊🔵🔴🕶️",
          "answer": "The Matrix",
          "textRu": "💊🔵🔴🕶️",
          "answerRu": "Матрица"
        }
      ]
    },
    {
      "name": "Guess the Superhero Movie",
      "nameRu": "Угадай супергеройский фильм",
      "questions": [
        {
          "text": "🕷️🧑",
          "answer": "Spider-Man",
          "textRu": "🕷️🧑",
          "answerRu": "Человек-паук"
        },
        {
          "text": "🦇🌃",
          "answer": "Batman",
          "textRu": "🦇🌃",
          "answerRu": "Бэтмен"
        },
        {
          "text": "🛡️⭐🇺🇸",
          "answer": "Captain America",
          "textRu": "🛡️⭐🇺🇸",
          "answerRu": "Капитан Америка"
        },
        {
          "text": "🔨⚡👱",
          "answer": "Thor",
          "textRu": "🔨⚡👱",
          "answerRu": "Тор"
        },
        {
          "text": "🫰💎🌌",
          "answer": "Avengers: Infinity War",
          "textRu": "🫰💎🌌",
          "answerRu": "Мстители: Война бесконечности"
        }
      ]
    },
    {
      "name": "Guess the Cartoon",
      "nameRu": "Угадай мультфильм",
      "questions": [
        {
          "text": "❄️👭⛄",
          "answer": "Frozen",
          "textRu": "❄️👭⛄",
          "answerRu": "Холодное сердце"
        },
        {
          "text": "🐠🔍🌊",
          "answer": "Finding Nemo",
          "textRu": "🐠🔍🌊",
          "answerRu": "В поисках Немо"
        },
        {
          "text": "🎈🏠👴",
          "answer": "Up",
          "textRu": "🎈🏠👴",
          "answerRu": "Вверх"
        },
        {
          "text": "🐼🥋🐯",
          "answer": "Kung Fu Panda",
          "textRu": "🐼🥋🐯",
          "answerRu": "Кунг-фу Панда"
        },
        {
          "text": "🤖🌍🚀",
          "answer": "WALL-E",
          "textRu": "🤖🌍🚀",
          "answerRu": "ВАЛЛ-И"
        }
      ]
    },
    {
      "name": "Guess the Horror Movie",
      "nameRu": "Угадай фильм ужасов",
      "questions": [
        {
          "text": "👻🏠",
          "answer": "The Conjuring",
          "textRu": "👻🏠",
          "answerRu": "Заклятие"
        },
        { "text": "🎈🤡", "answer": "It", "textRu": "🎈🤡", "answerRu": "Оно" },
        {
          "text": "🔪😱🌃",
          "answer": "Scream",
          "textRu": "🔪😱🌃",
          "answerRu": "Крик"
        },
        {
          "text": "📹👁️🏚️",
          "answer": "Paranormal Activity",
          "textRu": "📹👁️🏚️",
          "answerRu": "Паранормальное явление"
        },
        {
          "text": "👨‍⚕️🧠🔪",
          "answer": "The Silence of the Lambs",
          "textRu": "👨‍⚕️🧠🔪",
          "answerRu": "Молчание ягнят"
        }
      ]
    },
    {
      "name": "Guess the Action Movie",
      "nameRu": "Угадай боевик",
      "questions": [
        {
          "text": "🚗💨",
          "answer": "Fast & Furious",
          "textRu": "🚗💨",
          "answerRu": "Форсаж"
        },
        {
          "text": "🕶️🔫👔",
          "answer": "Men in Black",
          "textRu": "🕶️🔫👔",
          "answerRu": "Люди в чёрном"
        },
        {
          "text": "🛩️💥🇺🇸",
          "answer": "Top Gun",
          "textRu": "🛩️💥🇺🇸",
          "answerRu": "Лучший стрелок"
        },
        {
          "text": "🧔🔫🐶",
          "answer": "John Wick",
          "textRu": "🧔🔫🐶",
          "answerRu": "Джон Уик"
        },
        {
          "text": "🏜️🚗🔥🎸",
          "answer": "Mad Max: Fury Road",
          "textRu": "🏜️🚗🔥🎸",
          "answerRu": "Безумный Макс: Дорога ярости"
        }
      ]
    },
    {
      "name": "Guess the Fantasy Movie",
      "nameRu": "Угадай фэнтези фильм",
      "questions": [
        {
          "text": "💍🧝‍♂️🌋",
          "answer": "The Lord of the Rings",
          "textRu": "💍🧝‍♂️🌋",
          "answerRu": "Властелин колец"
        },
        {
          "text": "🦁🚪❄️",
          "answer": "The Chronicles of Narnia",
          "textRu": "🦁🚪❄️",
          "answerRu": "Хроники Нарнии"
        },
        {
          "text": "🐉👸🔥",
          "answer": "Game of Thrones",
          "textRu": "🐉👸🔥",
          "answerRu": "Игра престолов"
        },
        {
          "text": "🧞‍♂️🪔🏜️",
          "answer": "Aladdin",
          "textRu": "🧞‍♂️🪔🏜️",
          "answerRu": "Аладдин"
        },
        {
          "text": "🌌⚔️👨‍🚀",
          "answer": "Star Wars",
          "textRu": "🌌⚔️👨‍🚀",
          "answerRu": "Звёздные войны"
        }
      ]
    }
  ],
  "round2Topics": [
    {
      "name": "Guess the Romantic Movie",
      "nameRu": "Угадай романтический фильм",
      "questions": [
        {
          "text": "💘🚢",
          "answer": "Titanic",
          "textRu": "💘🚢",
          "answerRu": "Титаник"
        },
        {
          "text": "🕰️💌👫",
          "answer": "The Notebook",
          "textRu": "🕰️💌👫",
          "answerRu": "Дневник памяти"
        },
        {
          "text": "🎭💃🕺",
          "answer": "La La Land",
          "textRu": "🎭💃🕺",
          "answerRu": "Ла-Ла Ленд"
        },
        {
          "text": "🌧️💋📖",
          "answer": "The Fault in Our Stars",
          "textRu": "🌧️💋📖",
          "answerRu": "Виноваты звёзды"
        },
        {
          "text": "⏳🔁💑",
          "answer": "About Time",
          "textRu": "⏳🔁💑",
          "answerRu": "Бойфренд из будущего"
        }
      ]
    },
    {
      "name": "Guess the Sci-Fi Movie",
      "nameRu": "Угадай научную фантастику",
      "questions": [
        {
          "text": "🚀🌕",
          "answer": "Interstellar",
          "textRu": "🚀🌕",
          "answerRu": "Интерстеллар"
        },
        {
          "text": "🧬🦖",
          "answer": "Jurassic World",
          "textRu": "🧬🦖",
          "answerRu": "Мир Юрского периода"
        },
        {
          "text": "🤖❤️",
          "answer": "Ex Machina",
          "textRu": "🤖❤️",
          "answerRu": "Из машины"
        },
        {
          "text": "👽📡🌍",
          "answer": "Arrival",
          "textRu": "👽📡🌍",
          "answerRu": "Прибытие"
        },
        {
          "text": "🧠💭🌃",
          "answer": "Inception",
          "textRu": "🧠💭🌃",
          "answerRu": "Начало"
        }
      ]
    },
    {
      "name": "Guess the Crime Movie",
      "nameRu": "Угадай криминальный фильм",
      "questions": [
        {
          "text": "👨‍👨‍👦🍝🔫",
          "answer": "The Godfather",
          "textRu": "👨‍👨‍👦🍝🔫",
          "answerRu": "Крёстный отец"
        },
        {
          "text": "🃏🤡🌃",
          "answer": "Joker",
          "textRu": "🃏🤡🌃",
          "answerRu": "Джокер"
        },
        {
          "text": "💰🏦💣",
          "answer": "The Dark Knight",
          "textRu": "💰🏦💣",
          "answerRu": "Тёмный рыцарь"
        },
        {
          "text": "🚔👮‍♂️🕵️",
          "answer": "Se7en",
          "textRu": "🚔👮‍♂️🕵️",
          "answerRu": "Семь"
        },
        {
          "text": "🩸🪓❄️",
          "answer": "Fargo",
          "textRu": "🩸🪓❄️",
          "answerRu": "Фарго"
        }
      ]
    },
    {
      "name": "Guess the Animation Studio",
      "nameRu": "Угадай студию",
      "questions": [
        {
          "text": "🦁👑 (Studio?)",
          "answer": "Disney",
          "textRu": "🦁👑 (Студия?)",
          "answerRu": "Disney"
        },
        {
          "text": "🤖🚀 (Studio?)",
          "answer": "Pixar",
          "textRu": "🤖🚀 (Студия?)",
          "answerRu": "Pixar"
        },
        {
          "text": "🐼🥋 (Studio?)",
          "answer": "DreamWorks",
          "textRu": "🐼🥋 (Студия?)",
          "answerRu": "DreamWorks"
        },
        {
          "text": "🎥🌍 (Studio behind Harry Potter?)",
          "answer": "Warner Bros.",
          "textRu": "🎥🌍 (Студия Гарри Поттера?)",
          "answerRu": "Warner Bros."
        },
        {
          "text": "🕷️🧑 (Studio behind MCU Spider-Man?)",
          "answer": "Marvel Studios",
          "textRu": "🕷️🧑 (Студия MCU Человека-паука?)",
          "answerRu": "Marvel Studios"
        }
      ]
    },
    {
      "name": "Guess the Movie Character",
      "nameRu": "Угадай персонажа",
      "questions": [
        {
          "text": "🧙‍♂️⚡",
          "answer": "Harry Potter",
          "textRu": "🧙‍♂️⚡",
          "answerRu": "Гарри Поттер"
        },
        {
          "text": "🦇",
          "answer": "Batman",
          "textRu": "🦇",
          "answerRu": "Бэтмен"
        },
        {
          "text": "👑❄️",
          "answer": "Elsa",
          "textRu": "👑❄️",
          "answerRu": "Эльза"
        },
        {
          "text": "🧔🔨⚡",
          "answer": "Thor",
          "textRu": "🧔🔨⚡",
          "answerRu": "Тор"
        },
        {
          "text": "🤖🔫🔥",
          "answer": "Terminator",
          "textRu": "🤖🔫🔥",
          "answerRu": "Терминатор"
        }
      ]
    },
    {
      "name": "Hardcore Emoji Challenge",
      "nameRu": "Сложный раунд по эмодзи",
      "questions": [
        {
          "text": "🛳️🐯🌊",
          "answer": "Life of Pi",
          "textRu": "🛳️🐯🌊",
          "answerRu": "Жизнь Пи"
        },
        {
          "text": "🧠🧼📦",
          "answer": "Fight Club",
          "textRu": "🧠🧼📦",
          "answerRu": "Бойцовский клуб"
        },
        {
          "text": "🎩🧪👨",
          "answer": "The Prestige",
          "textRu": "🎩🧪👨",
          "answerRu": "Престиж"
        },
        {
          "text": "🪓🏨❄️",
          "answer": "The Shining",
          "textRu": "🪓🏨❄️",
          "answerRu": "Сияние"
        },
        {
          "text": "🕳️🐇⏳",
          "answer": "Donnie Darko",
          "textRu": "🕳️🐇⏳",
          "answerRu": "Донни Дарко"
        }
      ]
    }
  ],
  "catInBagQuestions": [
    {
      "topic": "Classic Movies",
      "topicRu": "Классика кино",
      "text": "🛳️👫🧊",
      "answer": "Titanic",
      "textRu": "🛳️👫🧊",
      "answerRu": "Титаник"
    },
    {
      "topic": "Oscar Winners",
      "topicRu": "Оскароносные фильмы",
      "text": "🚢🪖🌊",
      "answer": "Saving Private Ryan",
      "textRu": "🚢🪖🌊",
      "answerRu": "Спасти рядового Райана"
    },
    {
      "topic": "Villains",
      "topicRu": "Злодеи",
      "text": "🃏🤡",
      "answer": "Joker",
      "textRu": "🃏🤡",
      "answerRu": "Джокер"
    },
    {
      "topic": "Space Movies",
      "topicRu": "Фильмы про космос",
      "text": "🚀🌌🪐",
      "answer": "Interstellar",
      "textRu": "🚀🌌🪐",
      "answerRu": "Интерстеллар"
    }
  ],
  "finalRound": {
    "topic": "Legendary Movies",
    "topicRu": "Легендарные фильмы",
    "question": {
      "text": "👨‍🚀🦍🗽",
      "answer": "Planet of the Apes",
      "textRu": "👨‍🚀🦍🗽",
      "answerRu": "Планета обезьян"
    }
  }
}
```

</details>

<details><summary>broken-package-test.json — пакет с намеренными ошибками (для проверки валидации при импорте)</summary>

Намеренные ошибки в файле:

- Тема `Ancient History` (round2) не имеет поля `nameRu`
- Вопрос в теме `Mythology` имеет пустое поле `answer` и `topicRu`
- У вопроса по химии поле `media.alt` — число вместо строки
- Финальный раунд: пустое поле `topic` и пустой `answerRu`

```json
{
  "id": "default",
  "name": "Broken Test Package",
  "version": "",
  "createdAt": "2026-02-21T20:58:15.604Z",
  "updatedAt": "2026-02-21T21:00:09.013Z",
  "round1Topics": [
    {
      "name": "Space",
      "nameRu": "Космос",
      "questions": [
        {
          "text": "What planet is known as the Red Planet?",
          "answer": "Mars",
          "textRu": "Какую планету называют красной планетой?",
          "answerRu": "Марс"
        },
        {
          "text": "What is the closest star to Earth?",
          "answer": "Sun",
          "textRu": "Какая звезда является ближайшей к Земле?",
          "answerRu": "Солнцеasd"
        },
        {
          "text": "Which planet has the most moons in our solar system?",
          "answer": "Saturn",
          "textRu": "У какой планеты в нашей солнечной системе больше всего спутников?",
          "answerRu": "Сатурн"
        },
        {
          "text": "What year did the Apollo 11 mission land on the Moon?",
          "answer": "1969",
          "textRu": "В каком году миссия Аполлон-11 высадилась на Луну?",
          "answerRu": "1969"
        },
        {
          "text": "What is the name of the largest known structure in the universe?",
          "answer": "Hercules-Corona Borealis Great Wall",
          "textRu": "Как называется крупнейшая из известных структур во Вселенной?",
          "answerRu": "Великая стена Геркулес — Северная Корона"
        }
      ]
    },
    {
      "name": "World Capitals",
      "nameRu": "Столицы мира",
      "questions": [
        {
          "text": "What is the capital of France?",
          "answer": "Paris",
          "textRu": "Какая столица Франции?",
          "answerRu": "Париж"
        },
        {
          "text": "What is the capital of Japan?",
          "answer": "Tokyo",
          "textRu": "Какая столица Японии?",
          "answerRu": "Токио"
        },
        {
          "text": "What is the capital of Brazil?",
          "answer": "Brasilia",
          "textRu": "Какая столица Бразилии?",
          "answerRu": "Бразилиа"
        },
        {
          "text": "What is the capital of Australia?",
          "answer": "Canberra",
          "textRu": "Какая столица Австралии?",
          "answerRu": "Канберра"
        },
        {
          "text": "What is the capital of Myanmar?",
          "answer": "Naypyidaw",
          "textRu": "Какая столица Мьянмы?",
          "answerRu": "Нейпьидо"
        }
      ]
    },
    {
      "name": "Classic Movies",
      "nameRu": "Классика кино",
      "questions": [
        {
          "text": "Which movie features the quote 'I'll be back'?",
          "answer": "The Terminator",
          "textRu": "В каком фильме звучит фраза 'I'll be back'?",
          "answerRu": "Терминатор"
        },
        {
          "text": "Who directed Jurassic Park?",
          "answer": "Steven Spielberg",
          "textRu": "Кто режиссер фильма Парк Юрского периода?",
          "answerRu": "Стивен Спилберг"
        },
        {
          "text": "What was the first fully computer-animated feature film?",
          "answer": "Toy Story",
          "textRu": "Какой был первый полнометражный компьютерный анимационный фильм?",
          "answerRu": "История игрушек"
        },
        {
          "text": "In The Shawshank Redemption, what does Andy Dufresne use to escape?",
          "answer": "Rock hammer",
          "textRu": "В фильме Побег из Шоушенка, что Энди Дюфрейн использует для побега?",
          "answerRu": "Геологический молоток"
        },
        {
          "text": "Which 1941 film's last word is 'Rosebud'?",
          "answer": "Citizen Kane",
          "textRu": "В каком фильме 1941 года последнее слово — 'Rosebud'?",
          "answerRu": "Гражданин Кейн"
        }
      ]
    },
    {
      "name": "Inventions",
      "nameRu": "Изобретения",
      "questions": [
        {
          "text": "Who invented the telephone?",
          "answer": "Alexander Graham Bell",
          "textRu": "Кто изобрел телефон?",
          "answerRu": "Александр Белл"
        },
        {
          "text": "What year was the World Wide Web invented?",
          "answer": "1989",
          "textRu": "В каком году была изобретена Всемирная паутина?",
          "answerRu": "1989"
        },
        {
          "text": "Who invented dynamite?",
          "answer": "Alfred Nobel",
          "textRu": "Кто изобрел динамит?",
          "answerRu": "Альфред Нобель"
        },
        {
          "text": "What device did Blaise Pascal invent to help with calculations?",
          "answer": "Pascaline",
          "textRu": "Какое устройство изобрел Блез Паскаль для помощи в расчетах?",
          "answerRu": "Паскалина"
        },
        {
          "text": "Who invented the first successful printing press with movable type?",
          "answer": "Johannes Gutenberg",
          "textRu": "Кто изобрел первый успешный печатный станок с подвижными литерами?",
          "answerRu": "Иоганн Гутенберг"
        }
      ]
    },
    {
      "name": "Animals",
      "nameRu": "Животные",
      "questions": [
        {
          "text": "What is the largest land animal?",
          "answer": "African elephant",
          "textRu": "Какое самое крупное наземное животное?",
          "answerRu": "Африканский слон"
        },
        {
          "text": "How many hearts does an octopus have?",
          "answer": "3",
          "textRu": "Сколько сердец у осьминога?",
          "answerRu": "3"
        },
        {
          "text": "What animal can sleep for up to 3 years?",
          "answer": "Snail",
          "textRu": "Какое животное может спать до 3 лет?",
          "answerRu": "Улитка"
        },
        {
          "text": "What is the fastest bird in the world?",
          "answer": "Peregrine falcon",
          "textRu": "Какая самая быстрая птица в мире?",
          "answerRu": "Сапсан"
        },
        {
          "text": "What is the only mammal capable of true flight?",
          "answer": "Bat",
          "textRu": "Какое единственное млекопитающее способно к настоящему полету?",
          "answerRu": "Летучая мышь"
        }
      ]
    }
  ],
  "round2Topics": [
    {
      "name": "Ancient History",
      "questions": [
        {
          "text": "What ancient civilization built Machu Picchu?",
          "answer": "Inca",
          "textRu": "Какая древняя цивилизация построила Мачу-Пикчу?",
          "answerRu": "Инки"
        },
        {
          "text": "Who was the first Emperor of Rome?",
          "answer": "Augustus",
          "textRu": "Кто был первым императором Рима?",
          "answerRu": "Август"
        },
        {
          "text": "What writing system did the ancient Sumerians develop?",
          "answer": "Cuneiform",
          "textRu": "Какую систему письма разработали древние шумеры?",
          "answerRu": "Клинопись"
        },
        {
          "text": "In what year was the Great Library of Alexandria believed to have been destroyed?",
          "answer": "48 BC",
          "textRu": "В каком году, как полагают, была разрушена Александрийская библиотека?",
          "answerRu": "48 до н.э."
        }
      ]
    },
    {
      "name": "Chemistry",
      "nameRu": "Химия",
      "questions": [
        {
          "text": "What is the chemical symbol for gold?",
          "answer": "Au",
          "textRu": "Какой химический символ золота?",
          "answerRu": "Au",
          "media": { "type": "video", "src": "not-a-url", "alt": 123 }
        },
        {
          "text": "What element has the atomic number 1?",
          "answer": "Hydrogen",
          "textRu": "У какого элемента атомный номер 1?",
          "answerRu": "Водород"
        },
        {
          "text": "What is the pH of pure water?",
          "answer": "7",
          "textRu": "Какой pH у чистой воды?",
          "answerRu": "7"
        },
        {
          "text": "What scientist created the first periodic table?",
          "answer": "Mendeleev",
          "textRu": "Какой ученый создал первую периодическую таблицу?",
          "answerRu": "Менделеев"
        },
        {
          "text": "What is the heaviest naturally occurring element?",
          "answer": "Uranium",
          "textRu": "Какой самый тяжелый природный элемент?",
          "answerRu": "Уран"
        }
      ]
    },
    {
      "name": "Literature",
      "nameRu": "Литература",
      "questions": [
        {
          "text": "Who wrote Romeo and Juliet?",
          "answer": "Shakespeare",
          "textRu": "Кто написал Ромео и Джульетту?",
          "answerRu": "Шекспир"
        },
        {
          "text": "What is the longest novel ever written by word count?",
          "answer": "In Search of Lost Time",
          "textRu": "Какой самый длинный роман по количеству слов?",
          "answerRu": "В поисках утраченного времени"
        },
        {
          "text": "Which Russian author wrote War and Peace?",
          "answer": "Leo Tolstoy",
          "textRu": "Какой русский автор написал Войну и мир?",
          "answerRu": "Лев Толстой"
        },
        {
          "text": "What fictional detective lived at 221B Baker Street?",
          "answer": "Sherlock Holmes",
          "textRu": "Какой вымышленный детектив жил на Бейкер-стрит 221Б?",
          "answerRu": "Шерлок Холмс"
        },
        {
          "text": "Who wrote One Hundred Years of Solitude?",
          "answer": "Gabriel Garcia Marquez",
          "textRu": "Кто написал Сто лет одиночества?",
          "answerRu": "Габриэль Гарсиа Маркес"
        }
      ]
    },
    {
      "name": "Olympic Games",
      "nameRu": "Олимпийские игры",
      "questions": [
        {
          "text": "Where were the first modern Olympic Games held?",
          "answer": "Athens",
          "textRu": "Где прошли первые современные Олимпийские игры?",
          "answerRu": "Афины"
        },
        {
          "text": "Which swimmer has won the most Olympic gold medals?",
          "answer": "Michael Phelps",
          "textRu": "Какой пловец выиграл больше всего олимпийских золотых медалей?",
          "answerRu": "Майкл Фелпс"
        },
        {
          "text": "What do the five Olympic rings represent?",
          "answer": "Continents",
          "textRu": "Что представляют собой пять олимпийских колец?",
          "answerRu": "Континенты"
        },
        {
          "text": "Which country has hosted the most Summer Olympics?",
          "answer": "United States",
          "textRu": "Какая страна принимала больше всего летних Олимпийских игр?",
          "answerRu": "США"
        },
        {
          "text": "What sport was added to the Olympics in Tokyo 2020 for the first time?",
          "answer": "Skateboarding",
          "textRu": "Какой вид спорта был впервые добавлен на Олимпиаде в Токио-2020?",
          "answerRu": "Скейтбординг"
        }
      ]
    },
    {
      "name": "World Cuisine",
      "nameRu": "Кухни мира",
      "questions": [
        {
          "text": "What country does sushi originate from?",
          "answer": "Japan",
          "textRu": "Из какой страны родом суши?",
          "answerRu": "Япония"
        },
        {
          "text": "What spice gives curry its yellow color?",
          "answer": "Turmeric",
          "textRu": "Какая специя придает карри желтый цвет?",
          "answerRu": "Куркума"
        },
        {
          "text": "What Italian city is famous for its pizza?",
          "answer": "Naples",
          "textRu": "Какой итальянский город знаменит своей пиццей?",
          "answerRu": "Неаполь"
        },
        {
          "text": "What grain is used to make traditional Japanese sake?",
          "answer": "Rice",
          "textRu": "Какое зерно используется для приготовления традиционного японского саке?",
          "answerRu": "Рис"
        },
        {
          "text": "What French cooking technique involves cooking food slowly in fat at low temperature?",
          "answer": "Confit",
          "textRu": "Какая французская техника приготовления включает медленное приготовление пищи в жире при низкой температуре?",
          "answerRu": "Конфи"
        }
      ]
    },
    {
      "name": "Video Games",
      "nameRu": "Видеоигры",
      "questions": [
        {
          "text": "What is the best-selling video game of all time?",
          "answer": "Minecraft",
          "textRu": "Какая видеоигра самая продаваемая за все время?",
          "answerRu": "Minecraft"
        },
        {
          "text": "What company created Mario?",
          "answer": "Nintendo",
          "textRu": "Какая компания создала Марио?",
          "answerRu": "Nintendo"
        },
        {
          "text": "In what year was the first PlayStation released?",
          "answer": "1994",
          "textRu": "В каком году была выпущена первая PlayStation?",
          "answerRu": "1994"
        },
        {
          "text": "What game popularized the battle royale genre?",
          "answer": "PUBG",
          "textRu": "Какая игра популяризировала жанр королевской битвы?",
          "answerRu": "PUBG"
        },
        {
          "text": "What is the name of the protagonist in The Legend of Zelda?",
          "answer": "Link",
          "textRu": "Как зовут главного героя в The Legend of Zelda?",
          "answerRu": "Линк"
        }
      ]
    }
  ],
  "catInBagQuestions": [
    {
      "topic": "Mythology",
      "topicRu": "",
      "text": "Who is the Greek god of the sea?",
      "answer": "",
      "textRu": "Кто греческий бог моря?",
      "answerRu": "Посейдон"
    },
    {
      "topic": "Fashion",
      "topicRu": "Мода",
      "text": "Which French fashion house's logo features interlocking C's?",
      "answer": "Chanel",
      "textRu": "Логотип какого французского дома моды украшен переплетенными буквами С?",
      "answerRu": "Chanel"
    },
    {
      "topic": "Board Games",
      "topicRu": "Настольные игры",
      "text": "How many squares are on a standard chess board?",
      "answer": "64",
      "textRu": "Сколько клеток на стандартной шахматной доске?",
      "answerRu": "64"
    }
  ],
  "finalRound": {
    "topic": "",
    "topicRu": "Знаменитые открытия",
    "question": {
      "text": "Who was the first person to reach the South Pole?",
      "answer": "Roald Amundsen",
      "textRu": "Кто был первым человеком, достигшим Южного полюса?",
      "answerRu": ""
    }
  }
}
```

</details>

---

### 🎬 Генератор мемов по итогам игры (3 балла)

После завершения игры показываются анимированные финальные титры в стиле фильма: имена игроков прокручиваются на экране с шуточными комментариями, сформированными на основе статистики (рекорды по ошибкам, рискованные ставки, неожиданные успехи и т. д.).

**Как использовать:**

1. Доиграйте партию до экрана результатов — финальные титры запускаются автоматически.

**Как быстро протестировать:**
Раунды можно пропускать с помощью **Dev Tools**. Для этого включите инструменты разработчика в настройках игры.

В настройках игры появятся кнопки быстрого пропуска раундов — доберитесь до экрана `gameOver`, чтобы увидеть генератор мемов.

---

### 🔍 Улучшенная проверка ответа (3 балла)

Система проверки реализована с учётом опечаток, разного регистра и разных формулировок. Используется многоуровневый fuzzy-matching.

```mermaid
flowchart TD
    A["Ответ игрока"] --> B["normalizeAnswer: lower + trim + strip punct"]
    B --> C{Exact match?}
    C -->|да| D["correct ✅ isExact: true"]
    C -->|нет| E{Numeric match?}
    E -->|да| F["correct ✅ isExact: false"]
    E -->|нет| G{Substring match? len >= 50%}
    G -->|да| F
    G -->|нет| H{"Levenshtein dist <= len/5"}
    H -->|да| F
    H -->|нет| I["incorrect ❌"]
```

| Правильный ответ | Введённый ответ | Результат        |
| :--------------- | :-------------- | :--------------- |
| Евгений Онегин   | Онегин          | ✅ substring     |
| 1812             | 1812 год        | ✅ numeric       |
| Шекспир          | Шаксипр         | ✅ Levenshtein 2 |
| Наполеон         | 2022            | ❌               |

Реализация: `src/lib/answerCheck.ts`

---

### 🔊 Звуки (3 балла)

Ключевые события игры сопровождаются звуками: правильный/неправильный ответ, срабатывание таймера, аукцион, «кот в мешке», переход раунда. Поддерживается настройка громкости и возможность отключить звук.

**Как использовать:**
Нажмите иконку **⚙️** в правом верхнем углу — откроется панель настроек со слайдером громкости и переключателем звука.

---

### 🔈 Озвучка вопросов (2 балла)

При открытии вопроса текст зачитывается голосом через Web Speech API (TTS). Озвучку можно отключить в панели настроек.

**Как использовать:**
Откройте любой вопрос на игровом поле. Текст зачитывается автоматически с учётом текущего языка интерфейса. Для отключения — **⚙️ → переключатель «Озвучка»**.

---

### 👥 Настройка числа игроков (3 балла)

Перед началом игры можно настроить количество участников от 2 до 6. Список игроков корректно связывается с профилями, аватарами и статистикой.

**Как использовать:**
На странице `/setup` используйте кнопки **«+»** и **«−»** для добавления или удаления слотов игроков.

---

### 🎙️ Голосовое распознавание ответов (4 балла)

Игрок может отвечать голосом — текст автоматически распознаётся и подставляется в поле ответа через Web Speech API.

**Как использовать:**
При открытии вопроса нажмите кнопку 🎙️ рядом с полем ввода ответа. Система начнёт слушать; скажите ответ — он автоматически появится в поле. HTTPS обязателен (используйте `npm run dev:mobile` для локального HTTPS).

---

### 🖼️ Поддержка вопросов с фото и видео (3 балла)

Вопросы могут содержать медиа: изображение или видео, которые показываются при открытии вопроса. Поддерживается в редакторе вопросов и при импорте/экспорте пакетов.

**Как использовать:**

1. Перейдите в **Редактор** (`/setup/questions`).
2. Откройте любой вопрос — нажмите кнопку добавления медиа.
3. Введите URL изображения или видео и при желании — подпись.
4. Вопрос с медиа отобразит изображение/видео поверх текста при открытии на игровом поле.

---

### 🧭 Онбординг в игре (3 балла)

При первом запуске показывается интерактивный онбординг на основе `driver.js`, который пошагово знакомит с интерфейсом: настройкой игроков, навигацией по сайдбару, запуском и механикой игры, а также редактором вопросов.

**Как использовать:**
Онбординг запускается автоматически при первом визите.

---

### 🌙 Тёмная тема и смена тем оформления (1 балл)

Интерфейс поддерживает светлую и тёмную темы с мгновенным переключением.

**Как использовать:**
Нажмите **⚙️** → переключатель 🌙/☀️.

---

### ✨ Анимации (2 балла)

Плавные анимации выбора ячейки, открытия вопроса, переходов экранов и микро-анимации элементов интерфейса реализованы через **Framer Motion**.

---

### 🌐 Поддержка перевода интерфейса (2 балла)

Полное переключение языка интерфейса между **русским** и **английским** без перезагрузки страницы. Реализовано через `i18next` + `react-i18next`.

**Как использовать:**
**⚙️ → переключатель RU / EN**. Все тексты, включая темы и вопросы на доске, переключаются мгновенно.

---

### 🎤 Реакция ведущего на ответы (2 балла)

Виртуальный ведущий реагирует репликами на ключевые события: начало игры, правильный и неправильный ответ, затянувшуюся паузу, аукцион, «кота в мешке», смену раунда, финал. Для каждой ситуации предусмотрен набор из 5+ разнообразных фраз.

Реализация: `src/hooks/useHostReactions/`, `src/lib/hostReactions/`, `src/components/game/HostOverlay.tsx`.

---

### 🗂️ Редактор тем и вопросов (5 баллов)

Встроенный редактор позволяет добавлять, редактировать и удалять темы и вопросы, устанавливать медиа-вложения, управлять кот-в-мешке и финальным раундом.

**Как использовать:**

1. Перейдите в **Пакеты** (`/setup/packages`) и выберите пакет.
2. Нажмите **«Редактировать»** — откроется редактор (`/setup/questions`).
3. Добавляйте темы, вопросы, редактируйте текст и ответы. Сохранение: `Ctrl+S` или кнопка «Сохранить».

---

## Дополнительно реализованные возможности

| Фича                                        | Описание                                                                                                                                       |
| :------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| Полная поддержка мобильных устройств        | Адаптивная вёрстка работает на телефонах. Запустите `npm run dev:mobile` для получения QR-кода                                                 |
| Быстрое копирование правильного ответа      | Во время вопроса ведущий может скопировать правильный ответ одним кликом для удобства проверки                                                 |
| Импорт пакета из буфера обмена              | В менеджере пакетов доступна кнопка «Вставить из буфера» — не нужно выбирать файл                                                              |
| Пропуск раундов через Dev Tools             | В режиме devMode (см. скрипт выше) на доске появляются кнопки быстрого перехода к следующему раунду                                            |
| Сохранение вопросов по Ctrl/Cmd+S           | В редакторе вопросов поддерживается горячая клавиша Ctrl+S (Cmd+S на Mac) для быстрого сохранения                                              |
| Клавиши buzz-in работают на любой раскладке | Клавиши для начала ответа определяются по коду клавиши (event.code), а не символу — работают корректно при любой языковой раскладке клавиатуры |

---

## Технические критерии

> [!note]
> За реализацию технических критериев начисляются дополнительные баллы. Ниже описано, какими инструментами обеспечивается каждый критерий.

---

### 🎨 Дизайн-система

Все цвета, шрифты и отступы описаны через CSS-переменные в `src/index.css`. Tailwind CSS 3 настроен на использование этих переменных, что обеспечивает единообразие и лёгкую смену темы. Переменные разделены на семантические группы: `--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent` и т. д.

---

### 🏗️ Корректная вёрстка

- Семантические HTML5-теги: `<header>`, `<nav>`, `<main>`, `<aside>`, `<article>`, `<footer>`.
- Атрибут `alt` у всех значимых изображений.
- Контраст и читаемость обеспечиваются CSS-переменными темы.
- Доступность (a11y): Radix UI примитивы с ARIA-атрибутами, плагин `eslint-plugin-jsx-a11y`.

---

### ✅ Валидация данных

- Форма настройки игроков: имена не могут быть пустыми, клавиши не должны дублироваться.
- Редактор вопросов: поля текста и ответа обязательны, ставки аукциона и «кота в мешке» ограничены допустимым диапазоном.
- Импорт пакетов: полная схемная валидация JSON с детальными сообщениями об ошибках.

---

### 📐 Архитектурная документация

Структура приложения описана в [`architecture.md`](architecture.md). Там же содержатся:

- Диаграммы слоёв, роутинга, стейт-машины и потоков данных (Mermaid).
- Описание всех ключей `localStorage`.
- Таблица маршрутов React Router.

---

### 🧪 Тестирование

| Уровень            | Инструмент               | Директория        |
| :----------------- | :----------------------- | :---------------- |
| Unit / Integration | Vitest + Testing Library | `src/test/`       |
| End-to-End         | Playwright               | `tests/*.spec.ts` |

**Запуск тестов:**

```bash
npm run test        # unit / integration
npm run test:e2e    # e2e (Playwright headless)
npm run test:e2e:ui # e2e с UI
```

**Покрытие e2e — каждая из основных фич охвачена отдельным spec-файлом:**

```
tests/
├── game-mechanics.spec.ts        # основные механики доски
├── regular-question.spec.ts      # вопросы, buzz-in, таймер
├── auction.spec.ts               # аукцион
├── cat-in-the-bag.spec.ts        # «Кот в мешке»
├── final-round.core.spec.ts      # финальный раунд (корневые механики)
├── final-round.flow.spec.ts      # финальный раунд (полный флоу)
├── profiles.basic.spec.ts        # профили (базовые)
├── profiles.advanced.spec.ts     # профили (расширенные)
├── localization.spec.ts          # переключение языка
├── routing-sidebar.spec.ts       # навигация, сайдбар
├── settings-control.spec.ts      # звук, тема
├── onboarding.spec.ts            # онбординг (driver.js)
├── host-reactions.spec.ts        # реакции ведущего
├── fuzzy-pronunciation.spec.ts   # fuzzy-matching ответов
├── media-questions.spec.ts       # медиа-вопросы
├── preloaded-content.spec.ts     # встроенный контент
└── theme-switching.spec.ts       # тёмная/светлая тема
```

---

### 📝 Качественные коммиты

Коммиты соответствуют стандарту **Conventional Commits**, что обеспечивается через:

- `commitlint` (`@commitlint/cli` + `@commitlint/config-conventional`) — валидация сообщений;
- `husky` — git-хуки, запускающие commitlint перед каждым коммитом;
- `lint-staged` — форматирование staged-файлов через `prettier` перед коммитом.

Примеры: `feat: add profile manager`, `fix: prevent duplicate player keys`, `test: add onboarding e2e spec`.

---

### 🧹 Нет неиспользуемого кода

Используется [`knip`](https://knip.dev) для обнаружения неиспользуемых файлов, экспортов и зависимостей:

```bash
npm run knip
```

Дополнительно — `eslint-plugin-unused-imports` для удаления неиспользуемых импортов на уровне ESLint.

---

### 🔁 Нет дублирования кода

Контролируется плагином **`eslint-plugin-sonarjs`** (правило `no-duplicate-string`, `no-identical-functions`). Общая логика вынесена в хуки (`hooks/`) и утилитные модули (`lib/`).

---

### 📏 Длина файлов и цикломатическая сложность

- Граница длины файла — **150 строк** — контролируется кастомным правилом ESLint `max-lines`.
- Граница цикломатической сложности — **10** — контролируется правилом ESLint `complexity`.

Полная конфигурация: `eslint.config.js`. Код форматируется автоматически через `prettier` (`npm run format`).

---

## Использование ИИ

При разработке проекта активно использовалась помощь ИИ-инструментов. Реализация каждой фичи велась по заранее продуманному плану: архитектура, структура данных и подход к решению определялись самостоятельно, после чего сгенерированный код проходил обязательное ревью и при необходимости дорабатывался вручную.
