// Напиши скрипт, який об'єднує всі елементи массива в один рядок. Елементів може бути довільна кількість. Нехай елементи массива в рядку будут розділені комою.
//  Спочатку через for
//  Потім через join()

const fruits = ["apple", "banana", "orange", "grape", "mango"];
let combFruits = "";
// 01
for (let i = 0; i <= fruits.length - 1; i++) {
  combFruits += fruits[i];
  if (i < fruits.length - 1) {
    combFruits += ",";
  }
}
console.log(combFruits);
// 02
const joinFruits = fruits.join(",");
console.log(joinFruits);
