// Додаткові завдання~~~~~~~~~~~~~~~~
// task 3
// Напишіть скрипт який:
// Просить користувача ввести дані за допомогою prompt та зберігає їх в масив.
// Закінчує робити запити в користувача після того, як введено не числове значення, порожня строка або натиснуто “відмінити”.
// Підраховує та повертає суму елементів масиву.
// P.S. Нуль 0 це – валідне число, будь ласка, не зупиняйте скрипт при введені 0.
const num = [];
let sum = 0;
while (true) {
  const input = prompt("Введіть число");
  if (input === null || input.trim() === "") {
    break;
  }
  const value = Number(input);

  if (isNaN(input)) {
    break;
  }
  num.push(value);
  sum += value;
}
console.log("Числа:", num);
console.log("Сума чисел:", sum);

// ~~~~~~~~~~~~~~~скрипти по факту однакові, але перший зроблено через брейк, а другий зі змінною умовою цикла
// const num = [];
// let sum = 0;
// const condition = true;
// while (condition) {
//   const input = prompt("Введіть число");
//   if (input === null || input.trim() === "") {
//     condition = false;
//   }
//   const value = Number(input);

//   if (isNaN(input)) {
//     condition = false;
//   }
//   num.push(value);
//   sum += value;
// }
// console.log("Числа:", num);
// console.log("Сума чисел:", sum);
