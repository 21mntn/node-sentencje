import fs from 'node:fs';
import path from 'node:path';

const PLIK = path.join(import.meta.dirname, '..', 'dane', 'sentencje.json');

console.log('A. start');
const tekst = fs.readFileSync(PLIK, 'utf8');
console.log(`A. wczytano ${tekst.length} znakow`);
console.log('A. koniec');
