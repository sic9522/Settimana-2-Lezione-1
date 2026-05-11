/*
REGOLE
- Le risposte vanno scritte in JavaScript sotto ogni commento.
- Puoi testare aprendo index.html nel browser e guardando la console (DevTools).
- In alternativa: nel terminale, `node script.js`.
- Cerca nei motori di ricerca solo cose non viste a lezione. Tutto il necessario è già stato spiegato stamattina.
*/

/* ESERCIZIO 1 — Saluto personalizzato
   Crea due const "nome" e "cognome".
   Stampa con un template literal: "Ciao, mi chiamo Mario Rossi."
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const name = 'Simone'
const cognome = 'Pierantozzi'

console.log(`Ciao, mi chiamo ${name} ${cognome}`)


/* ESERCIZIO 2 — Calcolatrice base
   Due numeri "a" e "b".
   Stampa le 6 operazioni nel formato "10 + 3 = 13":
   somma, differenza, prodotto, divisione, resto (%), elevamento (**).
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let a = 12
let b = 7

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);


/* ESERCIZIO 3 — Età nel tempo
   const annoNascita (scegli un anno).
   const annoCorrente = 2026.
   Stampa: età oggi, età tra 10 anni, età 5 anni fa.
   Formato: "Tra 10 anni avrai 35 anni."
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const annoNascita = 1995;
const annoCorrente = 2026;
let x;
x = annoCorrente - annoNascita;

console.log(`Età oggi ${x}`);
console.log(`Età tra 10 anni ${x + 10}`);
console.log(`Età 5 anni fa ${x - 5}`);

/* ESERCIZIO 4 — Maggiorenne?
   Variabile "eta".
   Calcola "maggiorenne" come "eta >= 18".
   Stampa: "Età: 25 — Maggiorenne: true"
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let eta = 30;
let maggiorenne = 18;

console.log(`Età ${eta} - Maggiorenne: ${eta >= maggiorenne}`);


/* ESERCIZIO 5 — Tipo del valore
   Cinque variabili: una string, una number, una boolean, una null, una undefined.
   Stampa per ognuna: "nome è di tipo: string" usando typeof.
   In commento sopra la variabile null: spiega cosa ritorna typeof null e perché.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let nameDue = 'Simone'; //string
let number = 22; //number
let terza = true;
let quarta = null; // valore ancora non definito
let quinta = undefined; // valore 

console.log(`Nome è di tipo: ${typeof nameDue}`);
console.log(`Number è di tipo: ${typeof number}`);
console.log(`Terza è di tipo: ${typeof terza}`);
console.log(`Quarta è di tipo: ${typeof quarta}`);
console.log(`Quinta è di tipo: ${typeof quinta}`);

/* ESERCIZIO 6 — === vs ==
   numero = 5
   stringa = "5"
   Stampa il risultato di "numero == stringa" e "numero === stringa".
   In commento, una riga: spiega la differenza.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let numeberDue = 5;//numero
let stringa = '5';//tipo

console.log(numeberDue == stringa);//valore o tipo sono uguali
console.log(numeberDue === stringa);// valore e tipo sono uguali
    
/* ESERCIZIO 7 — Conversioni implicite
   Senza eseguire il codice, prevedi in commento il risultato di queste 4 espressioni.
   Poi stampale per verificare.
   - "5" + 3 53
   - "5" - 3 2
   - true + 1 2
   - "10" * "2" Nan
*/

/* SCRIVI QUI LA TUA RISPOSTA */

console.log("5" + 3);
console.log("5" - 3);
console.log(true + 1);
console.log("10" * "2");//sbagliata

/* ESERCIZIO 8 — Classificazione numero
   Variabile "n".
   Usando % e operatori logici, stampa tre righe:
   "n è pari: true/false"
   "n è divisibile per 3: true/false"
   "n è pari E divisibile per 3: true/false"
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let n = 15;


console.log(`n è pari :${n % 2 === 0}`);
console.log(`è divisibile per tre? ${n % 3 === 0}`);
console.log(`n è pari e divisibile per tre? ${n % 2 === 0 && n % 3 === 0}`);


/* --EXTRA-- ESERCIZIO 9 — Triangolo
   Tre const "a", "b", "c" (lunghezze dei lati).
   Calcola perimetro.
   Determina il tipo: "equilatero", "isoscele", "scaleno".
   Stampa: "Triangolo isoscele, perimetro 15"
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let latoa = 10;
let latob = 20;
let latoc = 10;
let triangolo;

if (latoa === latob && latob === latoc && latoc === latoa) {
   triangolo = "equilatero";
}

else if (latoa === latob || latob === latoc || latoc === latoa ) {
   triangolo = "isoscele";
}

else {
   triangolo = "scaleno";
}

console.log(`Il perimetro è ${latoa + latob + latoc} ed è un triangolo ${triangolo}`);
