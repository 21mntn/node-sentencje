import fs from 'node:fs/promises';
import path from 'node:path';

const PLIK = path.join(import.meta.dirname, '..', 'dane', 'sentencje.json');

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
