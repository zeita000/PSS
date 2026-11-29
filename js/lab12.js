"use strict";

// Исходный массив акций
const initial12 = [
  "Сбор вторсырья в ботаническом саду",
  "Установка скворечников",
  "Лекция о переработке",
  "Мастер-класс по компосту",
  "Уборка парка «Курасовщина»",
  "Озеленение школьного двора"
];

let items12 = [...initial12];

// Масса собранного материала по акциям, кг
const weights12 = [120, 45, 30, 25, 80, 60];

const list12 = document.querySelector("#list12");
const search12 = document.querySelector("#search12");
const message12 = document.querySelector("#message12");
const summary12 = document.querySelector("#summary12");

// Перерисовка списка с учётом поиска
function render12() {
  const query = search12.value.trim().toLowerCase();
  const shown = items12.filter(x => x.toLowerCase().includes(query));

  list12.replaceChildren();
  shown.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    list12.appendChild(li);
  });

  message12.textContent = `Найдено: ${shown.length}`;
}

// Сводка по числовому массиву
function renderSummary12() {
  const total = weights12.reduce((sum, x) => sum + x, 0);
  const average = weights12.length > 0 ? total / weights12.length : 0;

  const sorted = [...weights12].sort((a, b) => a - b);
  const withUnits = weights12.map(x => `${x} кг`);
  const firstAbove = weights12.find(x => x > average);
  const firstAboveIndex = weights12.findIndex(x => x > average);

  summary12.textContent =
    `Всего собрано: ${total} кг\n` +
    `Среднее: ${average.toFixed(2)} кг\n` +
    `По возрастанию: ${sorted.join(", ")}\n` +
    `С единицами: ${withUnits.join("; ")}\n` +
    `Первый выше среднего: ${firstAbove ?? "нет"} (индекс ${firstAboveIndex})`;
}

// Добавление акции
document.querySelector("#form12").addEventListener("submit", function (event) {
  event.preventDefault();

  const input = document.querySelector("#name12");
  const name = input.value.trim();

  if (!name || items12.includes(name)) {
    message12.textContent = "Пустое или повторяющееся название.";
    return;
  }

  items12.push(name);
  input.value = "";
  render12();
});

// Удаление последнего
document.querySelector("#remove12").addEventListener("click", function () {
  if (items12.length === 0) {
    message12.textContent = "Список пуст.";
    return;
  }
  items12.pop();
  render12();
});

// Удаление по индексу
document.querySelector("#removeByIndex12").addEventListener("click", function () {
  const raw = document.querySelector("#index12").value.trim();
  const index = Number(raw);

  if (raw === "" || !Number.isInteger(index) || index < 0 || index >= items12.length) {
    message12.textContent = "Введите целый индекс от 0 до " + (items12.length - 1) + ".";
    return;
  }

  items12.splice(index, 1);
  render12();
});

// Сортировка по алфавиту
document.querySelector("#sort12").addEventListener("click", function () {
  items12.sort((a, b) => a.localeCompare(b, "ru"));
  render12();
});

// Возврат исходного порядка
document.querySelector("#resetOrder12").addEventListener("click", function () {
  items12 = [...initial12];
  render12();
});

// Поиск по вводу
search12.addEventListener("input", render12);

render12();
renderSummary12();