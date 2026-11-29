"use strict";

const form10 = document.querySelector("#form10");
const result10 = document.querySelector("#result10");

form10.addEventListener("submit", function (event) {
  event.preventDefault();

  const raw = document.querySelector("#count10").value.trim();
  const count = Number(raw);

  // Проверка: пусто, не целое, вне диапазона 1–10
  if (raw === "" || !Number.isInteger(count) || count < 1 || count > 10) {
    result10.textContent = "Введите целое число групп от 1 до 10.";
    return;
  }

  const mode = document.querySelector("#mode10").value;
  let kg;
  let modeName;

  // Выбор режима: разный план сбора для бумаги, пластика и металла
  switch (mode) {
    case "paper":
      kg = 5;
      modeName = "Бумага";
      break;
    case "plastic":
      kg = 3;
      modeName = "Пластик";
      break;
    case "metal":
      kg = 4;
      modeName = "Металл";
      break;
    default:
      result10.textContent = "Неизвестный вид вторсырья.";
      return;
  }

  // Характеристика по числу групп
  let size;
  if (count <= 3) {
    size = "малая группа";
  } else if (count <= 7) {
    size = "средняя группа";
  } else {
    size = "большая группа";
  }

  let text = `Вид вторсырья: ${modeName}\n`;
  text += `Число групп: ${count} (${size})\n`;
  text += `План сбора на группу: ${kg} кг\n`;
  text += `Итого: ${count * kg} кг\n\n`;

  // Нумерованный список по каждой группе
  for (let i = 1; i <= count; i++) {
    text += `Группа ${i}: ${kg} кг\n`;
  }

  result10.textContent = text;
});