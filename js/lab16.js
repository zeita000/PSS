"use strict";

// --- Отложенное напоминание с отменой ---
const remind16 = document.querySelector("#remind16");
const cancelRemind16 = document.querySelector("#cancelRemind16");
const reminder16 = document.querySelector("#reminder16");

let reminderTimer16 = null;

remind16.addEventListener("click", function () {
  // Отменяем предыдущий таймер, если он ещё не сработал
  if (reminderTimer16 !== null) {
    clearTimeout(reminderTimer16);
  }

  reminder16.textContent = "Напоминание запланировано.";
  reminderTimer16 = setTimeout(function () {
    reminder16.textContent = "Напоминание: не забудьте про участие в акции!";
    reminderTimer16 = null;
  }, 3000);
});

cancelRemind16.addEventListener("click", function () {
  if (reminderTimer16 !== null) {
    clearTimeout(reminderTimer16);
    reminderTimer16 = null;
    reminder16.textContent = "Напоминание отменено.";
  } else {
    reminder16.textContent = "Активных напоминаний нет.";
  }
});

// --- Callback-версия загрузки списка акций ---
function loadCallback16(done, fail = false) {
  setTimeout(function () {
    if (fail) {
      done(new Error("Данные недоступны"), null);
    } else {
      done(null, ["Сбор вторсырья", "Уборка парка", "Озеленение двора"]);
    }
  }, 800);
}

// --- Promise-версия загрузки ---
function load16(fail = false) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (fail) {
        reject(new Error("Данные недоступны"));
      } else {
        resolve(["Сбор вторсырья", "Уборка парка", "Озеленение двора"]);
      }
    }, 800);
  });
}

const loadButton16 = document.querySelector("#load16");
const fail16 = document.querySelector("#fail16");
const status16 = document.querySelector("#status16");

// Кнопка загрузки через async/await
loadButton16.addEventListener("click", async function () {
  loadButton16.disabled = true;
  status16.textContent = "Загрузка…";

  try {
    const items = await load16(fail16.checked);
    status16.textContent = items.join(", ");
  } catch (error) {
    status16.textContent = error.message;
  } finally {
    loadButton16.disabled = false;
  }
});

// Сравнение callback и Promise в консоли
loadCallback16(function (error, items) {
  if (error) {
    console.log("callback error:", error.message);
  } else {
    console.log("callback items:", items);
  }
});

load16()
  .then(function (items) {
    console.log("promise items:", items);
  })
  .catch(function (error) {
    console.log("promise error:", error.message);
  });

// --- Опыт с порядком A, B, C, D ---
console.log("A");
setTimeout(function () {
  console.log("B");
}, 0);

Promise.resolve().then(function () {
  console.log("C");
});

console.log("D");

// --- Сравнение последовательного ожидания и Promise.all ---
function delay16(ms, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, ms);
  });
}

const compare16 = document.querySelector("#compare16");
const compareOutput16 = document.querySelector("#compare-output16");

compare16.addEventListener("click", async function () {
  compareOutput16.textContent = "Последовательное ожидание…";

  const startSeq = performance.now();
  const first = await delay16(600, "Первая операция");
  const second = await delay16(900, "Вторая операция");
  const seqTime = performance.now() - startSeq;

  compareOutput16.textContent =
    `Последовательно: ${first}, ${second} — ${Math.round(seqTime)} мс\n` +
    "Параллельно…";

  const startPar = performance.now();
  const [a, b] = await Promise.all([
    delay16(600, "Первая операция"),
    delay16(900, "Вторая операция")
  ]);
  const parTime = performance.now() - startPar;

  compareOutput16.textContent =
    `Последовательно: ${first}, ${second} — ${Math.round(seqTime)} мс\n` +
    `Promise.all: ${a}, ${b} — ${Math.round(parTime)} мс`;
});