"use strict";

// Функция чтения и проверки числа: возвращает число или null
function readCount13(raw) {
  const value = Number(raw);
  if (raw.trim() === "" || !Number.isInteger(value) || value < 1 || value > 10) {
    return null;
  }
  return value;
}

// Проверка плана сбора: 1–100, если не задан — значение по умолчанию
function readPlan13(raw) {
  if (raw.trim() === "") {
    return 10;
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    return null;
  }
  return value;
}

// Тематический расчёт: число групп × план сбора на группу
function calculate13(count, plan = 10) {
  return count * plan;
}

// Форматирование результата
const format13 = (total, count, plan) =>
  `Итого: ${total} кг (${count} групп × ${plan} кг)`;

// Вывод текста на страницу
function show13(text) {
  document.querySelector("#result13").textContent = text;
}

// Счётчик успешных расчётов через замыкание
function makeCounter13() {
  let count = 0;
  return () => ++count;
}

const nextCalculation13 = makeCounter13();

// Rest-параметр: сумма тематических показателей
function sum13(...values) {
  return values.reduce((sum, x) => sum + x, 0);
}

// Callback в map(): добавляет подпись к каждому числу
function toKg13(x) {
  return `${x} кг`;
}

// Обработчик формы
document.querySelector("#form13").addEventListener("submit", function (event) {
  event.preventDefault();

  const count = readCount13(document.querySelector("#count13").value);
  if (count === null) {
    show13("Введите целое число групп от 1 до 10.");
    return;
  }

  const plan = readPlan13(document.querySelector("#plan13").value);
  if (plan === null) {
    show13("План сбора должен быть целым числом от 1 до 100.");
    return;
  }

  const total = calculate13(count, plan);
  show13(format13(total, count, plan) + ` Расчёт № ${nextCalculation13()}`);
});

// Демонстрация rest и map: собранные килограммы по группам
const parts13 = [12, 8, 15];
document.querySelector("#counter13").textContent =
  `Пример rest: сумма ${sum13(12, 8, 15)} кг; ` +
  `сумма через spread: ${sum13(...parts13)} кг; ` +
  `с подписями: ${parts13.map(toKg13).join(", ")}.`;