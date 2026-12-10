import EventEmitter from 'node:events';

const sklep = new EventEmitter();

sklep.on('zamowienie', (produkt) => {
  console.log(`  [magazyn] zamówienie: ${produkt}`);
});

sklep.on('zamowienie', (produkt) => {
  console.log(`  [fabryka] zamówienie: ${produkt}`);
});

console.log('przed emit');
sklep.emit('zamowienie', 'kawa');
console.log('po emit');




// ❯ node cwiczenia/5-zdarzenia.js
// przed emit
//   [magazyn] zamówienie: kawa
//   [fabryka] zamówienie: kawa
// po emit

// ~/Pulpit/szkoła/SEM5/fullstack/node-sentencje lab5*
// ❯ 
