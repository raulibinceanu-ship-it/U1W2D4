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

//altro esempio

const sommaConParametri = function (n1, n2) {
  // const n1 = 3;
  // const n2 = 77;
  const result = n1 + n2;
  console.log("SOMMA RESULT", result);
};
sommaConParametri(90, 9);
sommaConParametri(82, 4);
sommaConParametri(13, 5);
sommaConParametri(9343, 56765);

//funzione con valori di default per i parametri
const sommaConParametriDiDefalut = function (n1, n2 = 0) {
  const risultato = n1 + n2;
  console.log(risultato);
};
sommaConParametriDiDefalut(2, 6);
sommaConParametriDiDefalut(7);

const salutaConDefault = function (nome = "caro") {
  console.log("Ciao," + nome);
};
salutaConDefault("Gigio");
salutaConDefault("Michael");

//a
const salutaConGestioneErrore = function (nome) {
  if (typeof nome === "undefined") {
    console.log("ERRORE! NON HO RICEVUTO IL NOME DA SALUTARE");
  } else {
    console.log("Ciao,", nome);
  }
};
salutaConGestioneErrore("Raul");
salutaConGestioneErrore();

const names = ["Stefano", "Gianni", "Roberto", "Maria"];
const removeElementFromArray = function (arr, indexToDelete) {
  arr.splice(indexToDelete, 1);
};
removeElementFromArray(names, 0);
console.log(names);
removeElementFromArray(names, 2);
console.log(names);

//Valori di ritorno OUTPUT:
const calcoloComplesso = function (partenza) {
  let risultato = 0;
  // step 1:
  risultato = partenza * partenza;
  // step 2:
  risultato = risultato + 10;
  // step 3:
  risultato = risultato % 5;
  //alert(risultato);
};
calcoloComplesso(4);

const elevaAlQuadrato = function (valoreIniziale) {
  let risultato = 0;
  risultato = valoreIniziale * valoreIniziale;
  return risultato;
  //la funzione terminerà e ritornerà il valore dopo la parola return
};

const aggiugici10 = function (valoreIniziale) {
  let risultato = 0;
  risultato = valoreIniziale + 10;
  return risultato;
};

const modulo5 = function (valoreIniziale) {
  let risultato = 0;
  risultato = valoreIniziale % 5;
  return risultato;
};
// ora l'invocazione di elevaAlQuadrato(4) vale 16.
const step1 = elevaAlQuadrato(4);
console.log("STEP1 VALE", step1);

const step2 = aggiugici10(step1);

const step3 = modulo5(step2);

console.log("STEP3", step3);

modulo5(aggiugici10(elevaAlQuadrato(4)));
