function czekaj(ms, nazwa) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`  ${nazwa}: gotowe po ${ms} ms`);
      resolve(nazwa);
    }, ms);
  });
}

async function szeregowo() {
  console.time('szeregowo');
  await czekaj(1000, 'plik');
  await czekaj(1500, 'baza danych');
  await czekaj(500, 'sieć');
  console.timeEnd('szeregowo');
}

async function rownolegle() {
  console.time('równolegle');
  const wyniki = await Promise.all([
    czekaj(1000, 'plik'),
    czekaj(1500, 'baza danych'),
    czekaj(500, 'sieć'),
  ]);
  console.timeEnd('równolegle');
  console.log('  wyniki:', wyniki);
}

async function main() {
  await szeregowo();
  await rownolegle();
}

main();





// PRZED czekaj(500, 'sieć'):

// oskargora@MacBook-Pro-Oskar node-sentencje % node cwiczenia/4-rownolegle.js
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
// szeregowo: 2.530s
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
// równolegle: 1.503s
//   wyniki: [ 'plik', 'baza danych' ]
// oskargora@MacBook-Pro-Oskar node-sentencje % 



// oskargora@MacBook-Pro-Oskar node-sentencje % node cwiczenia/4-rownolegle.js
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
// szeregowo: 2.531s
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
// równolegle: 1.502s
//   wyniki: [ 'plik', 'baza danych' ]
// oskargora@MacBook-Pro-Oskar node-sentencje % 



// PO czekaj(500, 'sieć'):

// oskargora@MacBook-Pro-Oskar node-sentencje % node cwiczenia/4-rownolegle.js
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
//   sieć: gotowe po 500 ms
// szeregowo: 3.032s
//   sieć: gotowe po 500 ms
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
// równolegle: 1.502s
//   wyniki: [ 'plik', 'baza danych', 'sieć' ]
// oskargora@MacBook-Pro-Oskar node-sentencje % 





// oskargora@MacBook-Pro-Oskar node-sentencje % node cwiczenia/4-rownolegle.js
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
//   sieć: gotowe po 500 ms
// szeregowo: 3.033s
//   sieć: gotowe po 500 ms
//   plik: gotowe po 1000 ms
//   baza danych: gotowe po 1500 ms
// równolegle: 1.503s
//   wyniki: [ 'plik', 'baza danych', 'sieć' ]
// oskargora@MacBook-Pro-Oskar node-sentencje % 





// - Szeregowo ≈ 3,0 s — czasy się sumują: 1000 + 1500 + 500 = 3000 ms.
// - Równolegle ≈ 1,5 s — liczy się najdłuższa operacja: max(1000, 1500, 500) = 1500 ms.