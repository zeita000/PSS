"use strict";

// Фабрика объекта экологической акции
function createAction14(id, title, stock, active) {
  return {
    id,
    title,
    stock,
    active,
    reserve(amount) {
      if (
        !Number.isInteger(amount) ||
        amount < 1 ||
        amount > this.stock ||
        !this.active
      ) {
        return false;
      }
      this.stock -= amount;
      return true;
    },
    describe() {
      return `${this.title}. Свободных мест: ${this.stock}. ${this.active ? "Набор открыт" : "Набор закрыт"}`;
    }
  };
}

// Три независимых объекта акций
const actions14 = [
  createAction14("garden", "Сбор вторсырья в ботаническом саду", 3, true),
  createAction14("birds", "Установка скворечников", 2, true),
  createAction14("lecture", "Лекция о переработке", 1, false)
];

const cards14 = document.querySelector("#cards14");
const select14 = document.querySelector("#select14");
const entries14 = document.querySelector("#entries14");
const meta14 = document.querySelector("#meta14");
const message14 = document.querySelector("#message14");

// Отдельная функция описания для call / apply / bind
function describeAction14(prefix) {
  return `${prefix}: ${this.title} (мест: ${this.stock})`;
}

// Перерисовка карточек и списка выбора
function render14() {
  cards14.replaceChildren();
  select14.replaceChildren();

  actions14.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = item.describe();

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Забронировать 1";
    button.addEventListener("click", () => {
      const ok = item.reserve(1);
      message14.textContent = ok
        ? `Место на акции «${item.title}» забронировано.`
        : `На акции «${item.title}» нет свободных мест или набор закрыт.`;
      render14();
    });

    card.append(title, button);
    cards14.appendChild(card);

    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.title;
    select14.appendChild(option);
  });

  renderEntries14();
  renderMeta14();
}

// Характеристики выбранного объекта через Object.entries
function renderEntries14() {
  const selected = actions14.find(x => x.id === select14.value) || actions14[0];
  const rows = Object.entries(selected)
    .filter(([key]) => key !== "reserve" && key !== "describe")
    .map(([key, value]) => `${key}: ${value}`);

  entries14.textContent = rows.join("\n");
}

// Служебные сведения: дата, максимальный остаток, JSON
function renderMeta14() {
  const date = new Date().toLocaleDateString("ru-RU");
  const stocks = actions14.map(x => x.stock);
  const maxStock = Math.max(...stocks);

  const dataOnly = actions14.map(({ id, title, stock, active }) => ({
    id,
    title,
    stock,
    active
  }));
  const json = JSON.stringify(dataOnly);

  meta14.textContent =
    `Дата обновления: ${date}\n` +
    `Максимальный остаток: ${maxStock}\n` +
    `JSON: ${json}`;
}

// Редактирование названия выбранной акции
document.querySelector("#form14").addEventListener("submit", function (event) {
  event.preventDefault();

  const selected = actions14.find(x => x.id === select14.value);
  const input = document.querySelector("#newTitle14");
  const newTitle = input.value.trim();

  if (!selected) {
    message14.textContent = "Сначала выберите акцию.";
    return;
  }

  if (newTitle === "") {
    message14.textContent = "Название не может быть пустым.";
    return;
  }

  selected.title = newTitle;
  input.value = "";
  message14.textContent = "Название обновлено.";
  render14();
});

select14.addEventListener("change", renderEntries14);

// Демонстрация временного свойства note
const sample14 = actions14[0];
sample14.note = "Временная заметка";
const hasNote = Object.hasOwn(sample14, "note");
delete sample14.note;
const stillHasNote = Object.hasOwn(sample14, "note");

// Демонстрация call, apply, bind на отдельной функции
const viaCall = describeAction14.call(actions14[0], "call");
const viaApply = describeAction14.apply(actions14[1], ["apply"]);
const boundDescribe = describeAction14.bind(actions14[2], "bind");
const viaBind = boundDescribe();

console.log(viaCall);
console.log(viaApply);
console.log(viaBind);
console.log("note до delete:", hasNote, "после delete:", stillHasNote);

render14();