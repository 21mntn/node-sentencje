import fs from 'node:fs';

// const PLIK = 'dane/sentencje.json';
const PLIK = 'dane/brak.json';

console.log('B. start');
fs.readFile(PLIK, 'utf8', (err, tekst) => {
  if (err) {
    console.error('B. błąd:', err.message);
    return;
  }
  console.log(`B. wczytano ${tekst.length} znaków`);
});
console.log('B. koniec');



// oskargora@MacBook-Pro-Oskar node-sentencje % node cwiczenia/3-odczyt-b.js  
// B. start
// B. koniec
// B. błąd: ENOENT: no such file or directory, open 'dane/brak.json'
// oskargora@MacBook-Pro-Oskar node-sentencje % 

























