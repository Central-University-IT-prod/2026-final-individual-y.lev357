# Обзор архитектуры — Your Game

Документация архитектуры React/TypeScript приложения **Your Game**:  
слои, роутинг, стейт-машина игры и взаимодействие компонентов.

[[_TOC_]]

# Обзор архитектуры

> [!note] Этот документ описывает архитектуру фронтенд-приложения Your Game — браузерной интерактивной викторины в стиле «Своя игра», построенной на React + TypeScript + Vite.

---

## Стек технологий

| Категория                       | Технология                                                         |
| :------------------------------ | :----------------------------------------------------------------- |
| **Сборщик**                     | Vite 6 + `@vitejs/plugin-react-swc`                                |
| **UI-фреймворк**                | React 18                                                           |
| **Типизация**                   | TypeScript 5                                                       |
| **Роутинг**                     | React Router DOM 6                                                 |
| **Стили**                       | Tailwind CSS 3 + `tailwind-merge` + `class-variance-authority`     |
| **Анимации**                    | Framer Motion                                                      |
| **UI-примитивы**                | Radix UI (`@radix-ui/*`)                                           |
| **Интернационализация**         | i18next + react-i18next                                            |
| **Тема**                        | next-themes (dark/light)                                           |
| **Данные/кэш (инфраструктура)** | TanStack Query v5 (`QueryClientProvider`, без активных `useQuery`) |
| **Тесты (unit/integration)**    | Vitest + Testing Library                                           |
| **Тесты (e2e)**                 | Playwright                                                         |
| **Онбординг**                   | driver.js                                                          |
| **Звук**                        | Web Audio API (обёртка `soundManager`)                             |
| **Хранилище**                   | `localStorage` (5 раздельных ключей)                               |

---

## Высокоуровневая архитектура

```mermaid
graph TB
    subgraph Browser["🌐 Browser"]
        direction TB
        subgraph Providers["Providers (App.tsx)"]
            QC[QueryClientProvider]
            TP[ThemeProvider]
            TTP[TooltipProvider]
            BR[BrowserRouter]
            GSP[GameStateProvider]
        end

        subgraph Shell["AppShell"]
            SC[SettingsControl]
            HO[HostOverlay]
            Outlet["&lt;Outlet /&gt;"]
        end

        subgraph Routes["Pages / Routes"]
            RR[RootRedirect /]
            GP[GamePage /game]
            SL[SetupLayout /setup/*]
        end
    end

    subgraph Storage["💾 localStorage"]
        LS1["quiz-show-game-state"]
        LS2["quiz-show-wallets"]
        LS3["quiz-show-profiles"]
        LS4["quiz-show-custom-photos"]
        LS5["quiz-show-stats"]
    end

    Providers --> Shell
    Shell --> Routes
    GSP -->|state + dispatch| Shell
    GSP <-->|saveState / loadState| LS1
```

> [!note] QueryClientProvider подключён в App.tsx как инфраструктурный слой на будущее; в текущей версии игры серверный стейт и API-запросы не используются.

---

## Слои приложения

```mermaid
graph LR
    direction LR
    A["🖥️ Pages\n(pages/)"] --> B["🧩 Components\n(components/)"]
    B --> C["🪝 Hooks\n(hooks/)"]
    C --> D["⚙️ Lib / Business Logic\n(lib/)"]
    D --> E["🗂️ Types\n(types/)"]
    D --> F["📦 Data\n(data/)"]
    D -->|read/write| G["💾 localStorage"]
```

| Слой           | Директория        | Назначение                                             |
| :------------- | :---------------- | :----------------------------------------------------- |
| **Pages**      | `src/pages/`      | Страницы-маршруты, «умные» компоненты, читают контекст |
| **Components** | `src/components/` | UI-компоненты (`game/`, `layout/`, `ui/`)              |
| **Hooks**      | `src/hooks/`      | Хуки состояния, голос, реакции хоста                   |
| **Lib**        | `src/lib/`        | Бизнес-логика, хранилища, утилиты                      |
| **Types**      | `src/types/game/` | Центральные TypeScript-типы                            |
| **Data**       | `src/data/`       | Встроенные вопросы, константы раундов                  |
| **Context**    | `src/context/`    | React Context для глобального состояния игры           |

---

## Роутинг

```mermaid
graph TD
    Root["/"] -->|RootRedirect| Check{phase === 'setup'?}
    Check -->|да| Setup["/setup"]
    Check -->|нет| Game["/game"]

    Setup --> SetupLayout["SetupLayout\n(Sidebar + Outlet)"]
    SetupLayout --> S1["/setup — GameSetup"]
    SetupLayout --> S2["/setup/shop — ShopPage"]
    SetupLayout --> S3["/setup/stats — StatsPage"]
    SetupLayout --> S4["/setup/packages — PackageManagerPage"]
    SetupLayout --> S5["/setup/questions — QuestionEditorPage"]

    Game --> GamePage["GamePage\nфаза-роутер"]

    Catch["'*'"] --> NotFound["NotFound 404"]
```

> [!tip] Навигация не зависит от URL вручную — переходы управляются фазой GameState.phase. Это позволяет восстановить игру после перезагрузки страницы из localStorage.

### Таблица маршрутов

| Путь               | Компонент            | Описание                                         |
| :----------------- | :------------------- | :----------------------------------------------- |
| `/`                | `RootRedirect`       | Перенаправляет в `/setup` или `/game` по фазе    |
| `/setup`           | `SetupPage`          | Форма настройки игроков и старт игры             |
| `/setup/shop`      | `ShopPage`           | Магазин кастомизации (монеты → предметы)         |
| `/setup/stats`     | `StatsPage`          | История матчей                                   |
| `/setup/packages`  | `PackageManagerPage` | Управление пакетами вопросов                     |
| `/setup/questions` | `QuestionEditorPage` | Редактор вопросов внутри пакета                  |
| `/game`            | `GamePage`           | Основной игровой экран (фазово-маршрутизируемый) |
| `*`                | `NotFound`           | 404                                              |

---

## Стейт-машина игры

> [!important] Всё состояние игры хранится в одном иммутабельном объекте GameState, управляемом через useReducer. Изменения происходят только через dispatch(action).

### Фазы и переходы

```mermaid
stateDiagram-v2
    [*] --> setup : initialState()
    setup --> board : START_GAME

    board --> question : SELECT_CELL (regular)
    board --> catInBag : SELECT_CELL (catInBag)
    board --> auction : SELECT_CELL (auction)

    question --> board : RETURN_TO_BOARD
    question --> question : BUZZ_IN / SUBMIT_ANSWER / TIMER_EXPIRED

    catInBag --> catInBag : CAT_SELECT_PLAYER / CAT_SHOW_TOPIC\nCAT_PLACE_BET
    catInBag --> board : RETURN_TO_BOARD

    auction --> auction : AUCTION_BID / AUCTION_PASS
    auction --> board : RETURN_TO_BOARD

    board --> roundSummary : все клетки сыграны (round 1)
    roundSummary --> board : NEXT_ROUND (round 2)
    board --> finalTopic : START_FINAL

    finalTopic --> finalBets : FINAL_READY
    finalBets --> finalQuestion : все FINAL_PLACE_BET
    finalQuestion --> finalReveal : FINAL_SUBMIT_ANSWER × N
    finalReveal --> finalReveal : FINAL_NEXT_PLAYER
    finalReveal --> gameOver : все игроки раскрыты

    gameOver --> setup : NEW_GAME
    gameOver --> [*]
```

### Структура `GameState`

```typescript
interface GameState {
  phase: GamePhase; // текущая фаза (11 значений)
  players: Player[]; // 2–6 игроков
  playerStats: PlayerMemeStats[];
  currentRound: 1 | 2;
  currentSelector: number; // индекс выбирающего игрока
  boards: BoardCell[][][]; // boards[round][row][col]
  topics: string[][]; // названия тем (EN)
  topicsRu: string[][]; // названия тем (RU)
  questionState: QuestionState | null;
  catInBagState: CatInBagState | null;
  auctionState: AuctionState | null;
  finalRoundState: FinalRoundState | null;
  devMode: boolean;
  language: "en" | "ru";
}
```

### Поток обработки действия

```mermaid
sequenceDiagram
    participant C as Component
    participant CTX as GameStateContext
    participant H as useGameState (hook)
    participant R as gameReducer
    participant AH as actionHandlers
    participant LS as localStorage

    C->>CTX: dispatch(action)
    CTX->>H: rawDispatch(action)
    H->>R: gameReducer(state, action)
    R->>AH: dispatchAction(state, action)
    AH-->>R: newState
    R-->>H: newState
    H->>LS: saveState(newState) [если phase ≠ 'setup']
    H-->>CTX: { state: newState, dispatch }
    CTX-->>C: re-render
```

---

## Компоненты GamePage — фазовый роутер

`GamePage` не использует вложенные маршруты React Router — он сам маршрутизирует компоненты по значению `state.phase`:

```mermaid
graph TD
    GamePage --> check{isFinalPhase?}
    check -->|да| FR[FinalRound]
    check -->|нет| lookup[DIRECT_PHASE_COMPONENTS]
    lookup -->|board| GB[GameBoard]
    lookup -->|question| RQ[RegularQuestion]
    lookup -->|catInBag| CIB[CatInBagView]
    lookup -->|auction| AV[AuctionView]
    lookup -->|roundSummary| RS[RoundSummary]
    lookup -->|gameOver| GR[GameResults]
    lookup -->|нет совпадений| Nav["Navigate /setup"]
```

---

## Структура директорий

<details><summary><strong>src/</strong> — полное дерево</summary>

```
src/
├── App.tsx                      # Корень приложения, провайдеры, маршруты
├── main.tsx                     # Точка входа React
├── index.css                    # Глобальные стили, CSS-переменные
│
├── pages/                       # Страницы-маршруты
│   ├── RootRedirect.tsx
│   ├── NotFound.tsx
│   ├── game/
│   │   └── GamePage.tsx         # Фазовый роутер игры
│   └── setup/
│       ├── SetupPage.tsx
│       ├── ShopPage.tsx
│       ├── StatsPage.tsx
│       ├── PackageManagerPage.tsx
│       └── QuestionEditorPage.tsx
│
├── components/
│   ├── NavLink.tsx
│   ├── layout/
│   │   └── SetupLayout.tsx      # Sidebar-обёртка для /setup/*
│   ├── ui/                      # shadcn/ui примитивы (Radix-based)
│   └── game/                    # Игровые компоненты (15 директорий)
│       ├── GameBoard/           # Игровое табло с клетками
│       ├── RegularQuestion/     # Обычный вопрос
│       ├── CatInBagView/        # Кот в мешке
│       ├── AuctionView/         # Аукцион
│       ├── FinalRound/          # Финальный раунд
│       ├── GameSetup/           # Форма настройки игроков
│       ├── GameStats/           # Статистика во время игры
│       ├── GameResults.tsx      # Экран результатов
│       ├── RoundSummary.tsx     # Итог раунда
│       ├── HostOverlay.tsx      # Реакции ведущего
│       ├── InGameOnboarding/    # Онбординг (driver.js)
│       ├── PackageManager/      # Управление пакетами
│       ├── QuestionEditor/      # Редактор вопросов
│       ├── Shop/                # Магазин кастомизации
│       ├── ProfileManager/      # Менеджер профилей
│       ├── SettingsControl.tsx  # Панель настроек (звук, тема)
│       ├── SettingsPanelContent/
│       ├── TimerBar.tsx         # Таймер
│       ├── PlayerPanel/         # Карточка игрока
│       ├── PlayerAvatar.tsx     # Аватар + кастомизация
│       ├── AvatarCustomizer/    # Настройка внешности
│       └── VoiceAnswerInput.tsx # Голосовой ввод ответа
│
├── context/
│   ├── game-state-context.ts    # createContext
│   ├── GameStateContext.tsx     # Provider
│   └── useGameStateContext.ts   # useContext-хук
│
├── hooks/
│   ├── useGameState.ts          # useReducer + localStorage sync
│   ├── useHostReactions/        # Фразы ведущего по событиям
│   ├── useSpeechRecognition/    # Web Speech API
│   ├── use-mobile.tsx           # Брейкпоинт-детектор
│   └── use-toast.ts             # Toast-уведомления
│
├── lib/
│   ├── gameLogic/               # Редьюсер + все обработчики действий
│   │   ├── reducer.ts
│   │   ├── actionHandlers.ts    # Реестр всех action → handler
│   │   ├── basicHandlers.ts
│   │   ├── catAuctionHandlers.ts
│   │   ├── finalHandlers.ts / finalHandlers2.ts
│   │   ├── submitAnswer.ts
│   │   ├── selectCell.ts
│   │   └── initialState.ts
│   ├── answerCheck.ts           # Fuzzy-matching: exact / Levenshtein
│   ├── boardBuilder.ts          # Сборка доски + расстановка CatInBag/Auction
│   ├── storage.ts               # game-state в localStorage
│   ├── wallet.ts                # Монеты + инвентарь игрока
│   ├── profileStorage.ts        # Профили + custom-фото
│   ├── statsStorage.ts          # История матчей
│   ├── packageStorage/          # CRUD для пакетов вопросов
│   ├── shopData/                # Каталог предметов магазина
│   ├── soundManager/            # Web Audio API обёртка
│   ├── hostReactions/           # Фразы реакций ведущего
│   ├── postGameMeme/            # Мем-генератор пост-игры
│   ├── translations/            # EN / RU строки
│   ├── voiceoverManager/        # TTS-менеджер
│   └── i18n.ts                  # Инициализация i18next
│
├── types/
│   └── game/
│       ├── index.ts
│       ├── actions.ts           # GameState + GameAction
│       ├── phases.ts            # GamePhase + sub-state типы
│       ├── player.ts            # Player + PlayerCustomization
│       ├── board.ts             # BoardCell
│       ├── question.ts          # Question
│       └── stats.ts             # MatchRecord / PlayerMemeStats
│
└── data/
    └── questions/               # Встроенные топики и ROUND_VALUES
```

</details>

---

## Система хранилища (localStorage)

```mermaid
graph LR
    subgraph LocalStorage["💾 localStorage"]
        K1["quiz-show-game-state\n(GameState)"]
        K2["quiz-show-wallets\n(coins + owned items)"]
        K3["quiz-show-profiles\n(PlayerProfile[])"]
        K4["quiz-show-custom-photos\n(base64 dataUrl)"]
        K5["quiz-show-stats\n(MatchRecord[])"]
        K6["quiz-show-sound-settings\n(volume + muted)"]
    end

    storage.ts -->|saveState / loadState| K1
    wallet.ts -->|getWallet / addCoins / purchaseItem| K2
    profileStorage.ts -->|getAllProfiles / createProfile| K3
    profileStorage.ts -->|saveCustomPhoto / getCustomPhoto| K4
    statsStorage.ts -->|saveMatch / getHistory| K5
    soundManager/storage.ts -->|SoundSettings| K6
```

> [!caution] Всё состояние хранится только в браузере. При очистке localStorage прогресс, профили, монеты и история игр будут потеряны.

---

## Интернационализация (i18n)

```mermaid
sequenceDiagram
    participant GS as GameState
    participant I18N as i18next
    participant Comp as Component

    GS->>GS: language: 'en' | 'ru'
    Comp->>I18N: useTranslation({ lng: state.language })
    I18N-->>Comp: t(() => $.key)
    Note over Comp: Board topics тоже билингвальны: topics[] / topicsRu[]
```

> [!tip] Язык переключается через dispatch({ type: 'TOGGLE_LANGUAGE' }) и применяется ко всем компонентам немедленно — без перезагрузки страницы.

---

## Пакеты вопросов (`QuestionPackage`)

```mermaid
erDiagram
    QuestionPackage {
        string id
        string name
        string version
        string createdAt
        string updatedAt
    }
    TopicData {
        string name
        string nameRu
    }
    Question {
        string text
        string textRu
        string answer
        string answerRu
        string media
    }
    FinalRoundData {
        string topic
        string topicRu
    }
    CatInBagQuestion {
        string topic
        string topicRu
    }

    QuestionPackage ||--o{ TopicData : "round1Topics / round2Topics"
    QuestionPackage ||--o{ CatInBagQuestion : "catInBagQuestions"
    QuestionPackage ||--|| FinalRoundData : "finalRound"
    TopicData ||--|{ Question : "questions[5]"
    FinalRoundData ||--|| Question : "question"
    CatInBagQuestion ||--|| Question : extends
```

---

## Кастомизация игрока и магазин

```mermaid
graph TD
    WL["wallet.ts\nMonеты + Инвентарь"]
    SH["shopData/catalog.ts\nКаталог предметов"]
    PR["profileStorage.ts\nПрофили"]

    SH -->|список предметов| Shop["Shop Component"]
    WL -->|coins / owned| Shop
    Shop -->|purchaseItem| WL
    PR -->|PlayerCustomization| AvatarCustomizer
    AvatarCustomizer -->|avatar / frame / bg / accessory| PlayerAvatar

    subgraph PlayerCustomization
        AV["avatar (emoji/custom-photo)"]
        FS["frameStyle: gold/silver/neon/…"]
        BG["cardBg: nebula/ocean/…"]
        ACC["accessory: crown/glasses/…"]
    end
```

---

## Диаграмма взаимодействия подсистем (сводная)

```mermaid
graph TB
    subgraph UI["UI Layer"]
        Pages["Pages\n/setup/* /game"]
        Comps["Game Components\n25+ компонентов"]
        UIKit["shadcn/ui primitives\n(Radix + Tailwind)"]
    end

    subgraph State["State Layer"]
        CTX["GameStateContext\n(React Context)"]
        Hook["useGameState\n(useReducer)"]
        Reducer["gameReducer\n→ actionHandlers"]
    end

    subgraph Logic["Business Logic Layer"]
        GL["gameLogic/\nbasic / catAuction\nfinal / submit"]
        AC["answerCheck.ts\nFuzzy matching"]
        BB["boardBuilder.ts\nДоска + расстановка"]
    end

    subgraph Services["Service Layer"]
        SM["soundManager/\nWeb Audio API"]
        VM["voiceoverManager/\nTTS"]
        HR["hostReactions/\nФразы ведущего"]
        SR["useSpeechRecognition\nWeb Speech API"]
        PGM["postGameMeme/\nМем-генератор"]
    end

    subgraph Persistence["Persistence Layer"]
        ST["storage.ts\nGameState"]
        WL["wallet.ts\nМонеты"]
        PS["profileStorage.ts\nПрофили"]
        SS["statsStorage.ts\nИстория"]
        PKG["packageStorage/\nПакеты вопросов"]
        SND["soundManager/storage.ts\nНастройки звука"]
    end

    Pages --> CTX
    Comps --> CTX
    CTX --> Hook
    Hook --> Reducer
    Reducer --> GL
    GL --> AC
    GL --> BB
    GL --> PKG

    Comps --> SM
    Comps --> VM
    Comps --> SR
    Hook --> HR
    Pages --> PGM

    Hook --> ST
    Pages --> WL
    Pages --> PS
    Pages --> SS
    Pages --> PKG
```

---

## Ключевые архитектурные решения

> [!important] Единый источник истины — весь игровой процесс живёт в одном GameState. Компоненты не имеют собственного «игрового» стейта.

> [!note] Фазово-ориентированная архитектура — GamePage рендерит компонент исключительно по state.phase, а не по URL. Это гарантирует корректное восстановление игры из localStorage.

> [!tip] Иммутабельные обновления — все обработчики в gameLogic/ возвращают новый объект состояния, не мутируя предыдущий.

> [!note] Изолированные хранилища — каждый домен (игра, кошельки, профили, статистика, пакеты) имеет отдельный ключ в localStorage и отдельный модуль. Это предотвращает коллизии и упрощает тестирование.

> [!tip] Билингвальные данные на уровне типов — все строки, которые отображаются пользователю (темы, вопросы, ответы), хранятся дублированно в english и russian полях прямо в BoardCell/Question, а не через i18n-ключи. i18next используется только для UI-строк.
