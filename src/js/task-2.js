// Працюємо з колекцією карток в trello. Метод splice() (можна використати інші методи)
const cards = [
  "Карточка-1",
  "Карточка-2",
  "Карточка-3",
  "Карточка-4",
  "Карточка-5",
];
// Видалити
const cardToRemove = "Карточка-3";
const indexCartToRemove = cards.indexOf(cardToRemove);
if (indexCartToRemove !== -1) {
  cards.splice(indexCartToRemove, 1);
}
console.log(cards);
// Додати
const cardToInset = "Карточка-6";
const indexCardToInset = cards.length;
cards.splice(indexCardToInset, 0, cardToInset);
console.log(cards);
// Оновити
const cardToUpdate = "Карточка-4";
const newCard = "Карточка-9";
const indexCardToUpdate = cards.indexOf(cardToUpdate);
cards.splice(indexCardToUpdate, 1, newCard);
console.log(cards);
