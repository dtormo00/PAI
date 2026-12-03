// Exercici 3.1
// Funció que diu si un número és parell o imparell
function parellOImparell(num) {
  if (num % 2 == 0) {
    return "El número " + num + " és parell";
  } else {
    return "El número " + num + " és imparell";
  }
}
console.log(parellOImparell(7));
console.log(parellOImparell(12));

// Exercici 3.2
// Funció que diu si un any és de traspàs
function esTraspas(any) {
  if ((any % 4 == 0 && any % 100 != 0) || any % 400 == 0) {
    return "L'any " + any + " és de traspàs";
  } else {
    return "L'any " + any + " no és de traspàs";
  }
}
console.log(esTraspas(1900)); // no
console.log(esTraspas(2000)); // sí
console.log(esTraspas(2100)); // no
console.log(esTraspas(2024)); // sí

// Exercici 3.3
// Funció que calcula la suma de 1/n² per a 0 < n <= N
function sumaInversos(N) {
  let suma = 0;
  for (let n = 1; n <= N; n++) {
    suma = suma + 1 / (n * n);
  }
  return suma;
}
console.log(sumaInversos(1));    // 1
console.log(sumaInversos(10));   // 1.5497...
console.log(sumaInversos(1000)); // s'apropa a PI²/6 = 1.6449...

// Exercici 3.4
// Funció que calcula la nota final i la nota en lletra
function notaFinal(notaAC, notaPract, notaExamen) {
  let nota;
  if (notaAC >= 5) {
    nota = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;
  } else {
    nota = 0.4 * notaPract + 0.6 * notaExamen;
  }

  let lletra;
  if (nota < 5) {
    lletra = "D";
  } else if (nota < 6.5) {
    lletra = "C";
  } else if (nota < 8) {
    lletra = "B";
  } else if (nota < 10) {
    lletra = "A";
  } else {
    lletra = "H";
  }
  return nota.toFixed(2) + " " + lletra;
}
let notaAC = Number(prompt("Nota d'avaluació continuada"));
let notaPract = Number(prompt("Nota de pràctiques"));
let notaExamen = Number(prompt("Nota d'examen"));
console.log("Nota final: " + notaFinal(notaAC, notaPract, notaExamen));

// Exercici 3.5
// Funció que compta les paraules de 5 caràcters d'una frase.
// Una paraula acaba quan trobem una coma, un espai o el punt final.
function paraules5(frase) {
  let comptador = 0;
  let lletres = 0; // lletres de la paraula que estem llegint
  for (let i = 0; i < frase.length; i++) {
    let c = frase[i];
    if (c == " " || c == "," || c == ".") {
      if (lletres == 5) {
        comptador++;
      }
      lletres = 0;
    } else {
      lletres++;
    }
  }
  return comptador;
}
console.log(paraules5("Hola, menja pomes verdes i fresques."));  // menja, pomes -> 2

// Exercici 3.6
// Per fer servir la mateixa funció cada setmana només cal afegir un
// paràmetre amb el número de lletres que volem comptar i comparar
// amb aquest paràmetre en lloc de comparar amb 5.
function paraulesN(frase, n) {
  let comptador = 0;
  let lletres = 0;
  for (let i = 0; i < frase.length; i++) {
    let c = frase[i];
    if (c == " " || c == "," || c == ".") {
      if (lletres == n) {
        comptador++;
      }
      lletres = 0;
    } else {
      lletres++;
    }
  }
  return comptador;
}
let frase = "El gat menja peix, la gosseta dorm al sofà i el ratolí corre.";
console.log("Paraules de 7 lletres: " + paraulesN(frase, 7));
console.log("Paraules de 4 lletres: " + paraulesN(frase, 4));
console.log("Paraules de 3 lletres: " + paraulesN(frase, 3));

// Exercici 3.7
// Funció que retorna una taula amb quantes paraules hi ha de 1 a 7 lletres.
// La posició 1 de la taula guarda les de 1 lletra, la 2 les de 2 lletres...
// (la posició 0 no la fem servir)
function comptaParaules(frase) {
  let taula = [0, 0, 0, 0, 0, 0, 0, 0];
  let lletres = 0;
  for (let i = 0; i < frase.length; i++) {
    let c = frase[i];
    if (c == " " || c == "," || c == ".") {
      if (lletres >= 1 && lletres <= 7) {
        taula[lletres]++;
      }
      lletres = 0;
    } else {
      lletres++;
    }
  }
  return taula;
}
let resultat = comptaParaules(frase);
for (let i = 1; i <= 7; i++) {
  console.log("Paraules de " + i + " lletres: " + resultat[i]);
}
