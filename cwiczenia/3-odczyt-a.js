import fs from 'node:fs';

const PLIK = 'dane/brak.json';
// const PLIK = 'dane/sentencje.json';

console.log('A. start');
const tekst = fs.readFileSync(PLIK, 'utf8');
console.log(`A. wczytano ${tekst.length} znaków`);
console.log('A. Koniec');



// oskargora@MacBook-Pro-Oskar node-sentencje % node cwiczenia/3-odczyt-a.js 
// A. start
// node:fs:436
//     return binding.readFileUtf8(path, stringToFlags(options.flag));
//                    ^

// Error: ENOENT: no such file or directory, open 'dane/brak.json'
//     at Object.readFileSync (node:fs:436:20)
//     at file:///Users/oskargora/Desktop/studia/SEM5/fullstack/lab4/node-sentencje/cwiczenia/3-odczyt-a.js:7:18
//     at ModuleJob.run (node:internal/modules/esm/module_job:437:25)
//     at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:639:26)
//     at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5) {
//   errno: -2,
//   code: 'ENOENT',
//   syscall: 'open',
//   path: 'dane/brak.json'
// }

// Node.js v25.9.0
// oskargora@MacBook-Pro-Oskar node-sentencje % 










