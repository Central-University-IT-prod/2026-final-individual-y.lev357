import type { HostReactionEvent } from "@/types/game";

export const HOST_PHRASES: Record<
  "en" | "ru",
  Record<HostReactionEvent, string[]>
> = {
  en: {
    gameStart: [
      "Welcome to the show. Let the game begin!",
      "Lights on, scores at zero. We are live!",
      "Contestants ready? Your Game starts now!",
      "A new match is on. Choose the first question.",
      "Great to have you here. Let us open Round 1.",
    ],
    correctAnswer: [
      "Excellent answer!",
      "Sharp and accurate. Points awarded.",
      "That is correct. Strong play!",
      "Right on target!",
      "Beautifully done. Keep that momentum.",
    ],
    incorrectAnswer: [
      "Not this time.",
      "That answer misses the mark.",
      "Incorrect. Stay focused for the next one.",
      "No points there.",
      "Close, but not correct.",
    ],
    longPause: [
      "Time is running. We need an answer.",
      "Do not freeze now, make your move.",
      "The clock is unforgiving. Decide quickly.",
      "Long pause at the table. Any ideas?",
      "Half the time is gone. Commit to an answer.",
    ],
    auction: [
      "Auction on the board. Place your bids.",
      "A risky one: auction question!",
      "Bidding war starts now.",
      "Who is ready to pay for control?",
      "Auction time. Courage and math both matter.",
    ],
    catInBag: [
      "Cat in the Bag appears!",
      "A surprise question enters the game.",
      "Cat in the Bag. Someone is getting this one.",
      "Special round twist: Cat in the Bag.",
      "A mystery gift from the board.",
    ],
    roundTransition: [
      "Round status locked. Let us move on.",
      "Round complete. New dynamics ahead.",
      "Scores updated. Prepare for the next stage.",
      "Transition time. Reset and refocus.",
      "That round is done. Next chapter begins.",
    ],
    finalRound: [
      "Welcome to the Final Round.",
      "Final stakes are on the table.",
      "This is it. One last decisive round.",
      "Final Round begins. No easy points here.",
      "Everything comes down to this final phase.",
    ],
  },
  ru: {
    gameStart: [
      "Добро пожаловать в игру. Начинаем!",
      "Свет включен, счет нулевой. Поехали!",
      "Игроки готовы? Стартуем прямо сейчас!",
      "Новый матч начался. Выбирайте первый вопрос.",
      "Отлично, начинаем первый раунд.",
    ],
    correctAnswer: [
      "Отличный ответ!",
      "Точно и уверенно. Очки начислены.",
      "Верно. Сильный ход!",
      "Точное попадание!",
      "Прекрасно сыграно. Так держать.",
    ],
    incorrectAnswer: [
      "В этот раз неверно.",
      "Ответ мимо.",
      "Неправильно. Соберитесь на следующий вопрос.",
      "Без очков в этой попытке.",
      "Почти, но нет.",
    ],
    longPause: [
      "Время уходит, нужен ответ.",
      "Не замирайте, принимайте решение.",
      "Часы не ждут. Отвечайте быстрее.",
      "Слишком длинная пауза за столом.",
      "Половина времени прошла. Нужен выбор.",
    ],
    auction: [
      "На табло аукцион. Делаем ставки.",
      "Рискованный момент: аукцион!",
      "Борьба ставок начинается.",
      "Кто готов заплатить за право ответа?",
      "Время аукциона: смелость и расчет.",
    ],
    catInBag: [
      "Появился Кот в мешке!",
      "В игре сюрпризный вопрос.",
      "Кот в мешке. Кому он достанется?",
      "Особый поворот раунда: Кот в мешке.",
      "Неожиданный подарок с игрового поля.",
    ],
    roundTransition: [
      "Итоги раунда зафиксированы. Двигаемся дальше.",
      "Раунд завершен, впереди новый этап.",
      "Счет обновлен. Готовимся к продолжению.",
      "Время перехода. Перестраиваемся.",
      "Этот раунд закрыт. Начинаем следующий.",
    ],
    finalRound: [
      "Добро пожаловать в финальный раунд.",
      "Финальные ставки на столе.",
      "Решающий момент. Последний раунд.",
      "Финал начинается. Легких очков не будет.",
      "Сейчас решится исход всей игры.",
    ],
  },
};
