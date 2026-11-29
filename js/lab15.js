"use strict";

// Базовый класс экологической акции
class EcoAction {
  constructor(title, places) {
    if (!Number.isInteger(places) || places < 0) {
      throw new Error("Некорректное число мест");
    }
    this.title = title;
    this.places = places;
  }

  reserve() {
    if (this.places === 0) return false;
    this.places -= 1;
    return true;
  }

  describe() {
    return `${this.title}: свободно ${this.places} мест`;
  }
}

// Наследник: уборка территории с указанием участка
class CleanupAction extends EcoAction {
  constructor(title, places, area) {
    super(title, places);
    this.area = area;
  }

  describe() {
    return `${super.describe()} — участок: ${this.area}`;
  }
}

// Три экземпляра, два из них — наследник
const a15 = new EcoAction("Лекция о переработке", 5);
const b15 = new CleanupAction("Уборка парка «Курасовщина»", 2, "Центральная аллея");
const c15 = new CleanupAction("Уборка берега водоёма", 1, "Берег реки Свислочь");

const actions15 = [a15, b15, c15];

const cards15 = document.querySelector("#cards15");
const output15 = document.querySelector("#classes15-output");

// Перерисовка карточек и описаний
function render15() {
  cards15.replaceChildren();

  actions15.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = item.describe();

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Забронировать место";
    button.addEventListener("click", function () {
      const ok = item.reserve();
      if (!ok) {
        output15.textContent = `На акции «${item.title}» мест нет.`;
      } else {
        output15.textContent = `Место на акции «${item.title}» забронировано.`;
      }
      render15();
    });

    card.append(title, button);
    cards15.appendChild(card);
  });

  // Описания всех объектов
  const lines = actions15.map(x => x.describe());
  lines.push("");
  lines.push("Собственные поля и унаследованные методы:");
  lines.push(`b15.places — own: ${Object.hasOwn(b15, "places")}`);
  lines.push(`b15.reserve — own: ${Object.hasOwn(b15, "reserve")}`);
  lines.push(`"reserve" in b15: ${"reserve" in b15}`);
  lines.push(`прототип b15 — это CleanupAction.prototype: ${Object.getPrototypeOf(b15) === CleanupAction.prototype}`);

  // Опыт с Object.create
  const base15 = { category: "Общая акция" };
  const child15 = Object.create(base15);
  lines.push("");
  lines.push("Опыт с Object.create:");
  lines.push(`child15.category до присваивания: ${child15.category}`);

  child15.category = "Особая акция";
  lines.push(`base15.category после присваивания: ${base15.category}`);
  lines.push(`child15.category как own: ${Object.hasOwn(child15, "category")}`);

  delete child15.category;
  lines.push(`child15.category после delete: ${child15.category}`);

  output15.textContent = lines.join("\n");
}

render15();