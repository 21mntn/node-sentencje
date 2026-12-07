import fs from 'node:fs/promises';

// const PLIK = 'dane/sentencje.json';
const PLIK = 'dane/brak.json';

async function wczytaj() {
  console.log('C. start');
  try {
    const tekst = await fs.readFile(PLIK, 'utf8');
    const sentencje = JSON.parse(tekst);
    console.log(`C. wczytano ${sentencje.length} sentencji`);
    console.log(`C. pierwsza: ${sentencje[0]}`);
  } catch (err) {
    console.error('C. błąd:', err.message);
  }
}

wczytaj();
console.log('C. koniec');


// oskargora@MacBook-Pro-Oskar node-sentencje % node cwiczenia/3-odczyt-c.js  
// C. start
// C. koniec
// C. błąd: ENOENT: no such file or directory, open 'dane/brak.json'
// oskargora@MacBook-Pro-Oskar node-sentencje % 










