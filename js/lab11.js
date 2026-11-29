"use strict";

// Форма с названием акции, числом и checkbox
const form11 = document.querySelector("#form11");
const result11 = document.querySelector("#result11");

form11.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.querySelector("#title11").value.trim();
  const raw = document.querySelector("#value11").value.trim();
  const value = Number(raw);
  const active = document.querySelector("#active11").checked;

  // Проверка: название не пустое, число конечное и в диапазоне 0–1000
  if (title === "" || raw === "" || !Number.isFinite(value) || value < 0 || value > 1000) {
    result11.textContent = "Введите название и число от 0 до 1000.";
    return;
  }

  result11.textContent =
    `${title}\n` +
    `План сбора: ${value.toFixed(2)} кг\n` +
    `Идёт набор: ${active ? "да" : "нет"}\n` +
    `Типы: ${typeof title}, ${typeof value}, ${typeof active}`;
});

// Set: метки материалов с повторами
const tags11 = new Set(["бумага", "пластик", "стекло", "металл", "бумага", "пластик"]);
document.querySelector("#tags11").textContent =
  `Всего меток: ${tags11.size}. Уникальные: ${[...tags11].join(", ")}.`;

// Map: коды площадок и их названия
const places11 = new Map([
  ["garden", "Ботанический сад"],
  ["park", "Парк «Курасовщина»"],
  ["school", "Школа № 5"]
]);

const placeCode11 = document.querySelector("#placeCode11");
const placeName11 = document.querySelector("#placeName11");

placeCode11.addEventListener("change", function () {
  const code = placeCode11.value;
  placeName11.textContent = places11.has(code)
    ? "Площадка: " + places11.get(code)
    : "";
});