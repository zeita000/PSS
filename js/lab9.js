"use strict";

// Раскрывающийся блок «План акции»
const toggle9 = document.querySelector("#toggle9");
const help9 = document.querySelector("#help9");

toggle9.addEventListener("click", function () {
  help9.hidden = !help9.hidden;
  toggle9.setAttribute("aria-expanded", String(!help9.hidden));
});

// Предпросмотр имени
const name9 = document.querySelector("#name9");
const preview9 = document.querySelector("#preview9");

name9.addEventListener("input", function () {
  preview9.textContent = name9.value.trim()
    ? "Участник: " + name9.value.trim()
    : "";
});

// Предпросмотр выбранной площадки
const place9 = document.querySelector("#place9");
const placePreview9 = document.querySelector("#place-preview9");

place9.addEventListener("change", function () {
  const text = place9.options[place9.selectedIndex].text;
  placePreview9.textContent = place9.value
    ? "Площадка: " + text
    : "";
});

// Обработка формы без перезагрузки
const form9 = document.querySelector("#form9");
const message9 = document.querySelector("#message9");

form9.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = name9.value.trim();
  const place = place9.value;

  if (name === "") {
    message9.textContent = "Введите имя, а не пробелы.";
    return;
  }

  if (place === "") {
    message9.textContent = "Выберите площадку.";
    return;
  }

  const placeText = place9.options[place9.selectedIndex].text;
  message9.textContent = "Заявка подготовлена: " + name + ", площадка — " + placeText + ".";
});

// Переключение класса у карточки ближайшей акции
const highlight9 = document.querySelector("#highlight9");
const cardHighlight = document.querySelector("#card-highlight");

highlight9.addEventListener("click", function () {
  cardHighlight.classList.toggle("highlighted");
  highlight9.textContent = cardHighlight.classList.contains("highlighted")
    ? "Снять подсветку"
    : "Подсветить ближайшую акцию";
});