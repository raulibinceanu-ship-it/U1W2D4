//OGGI PARLIAMO DELLE FUNZIONI

//una funzione è un blocco di istruzioni dotato di NOME.
//di solito serve a risolvere un problema specifico in un modo MANTENIBILE
//e RIUTILIZZABILE.

//in JS una funzione prima si dichiara con un NOME.
//dopodichè questo blocco di codice si può invocare quante volte si vuole.

const bark = function () {
  // qui dentro ci andrà il nostro codice
  console.log("BAU");
};

bark(); // un console.log() come risultato
console.log("ORA COMINCIO UN CICLO DA 5 ITERAZIONI");

for (let i = 0; i < 5; i++) {
  bark(); // 5 esecuzionzi di bark in totale, 5 console.log()
}
//altro esempio
const sayHelloToStefano = function () {
  let message = "Ciao Stefano!";
  message = message.toUpperCase();
  message = message.slice(0, 4);
  console.log(message);
};

sayHelloToStefano(); // LE TONDE DOPO IL NOME SONO FUNZIONI FONDAMENTALI

// ALTRI ESEMPI :)
const somma = function () {
  const n1 = 6;
  const n2 = 23;
  const result = n1 + n2;
  // alert("il risultato è" + result); fastidioso :)
};
somma();

const somma2 = function () {
  const n1 = 3;
  const n2 = 18;
  const result = n1 + n2;
  console.log("RESULT 3+18", result);
};
somma2();

// le nostre somme funzionano, però i valori di n1 e n2 sono FISSI
//Vedremo un modo per scrivere una funzione somma UNA SOLA VOLTA
// e permetterle di sommare due numeri QUALSIASI.

const greet = function () {
  console.log("Ciao Giorgio!");
};

const greetMario = function () {
  console.log("Ciao Mario");
};

// il segreto per rendere queste funzioni più versatili in grado di
// sommare due numeri qualsiasi, salutare una persona qualunquw
// senza il bisogno di duplicare le funzioni, sono i:
//Parametri

const smartGreet = function (nomeDaSalutare) {
  console.log("Ciao,", nomeDaSalutare);
};
//scrivere una funzione con uno o più parametri significa che la funzione
// si aspetterà questi dati durante la sua invocazione
smartGreet("Riccardo");
smartGreet("Raul");
