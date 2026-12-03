// Exercici 19.1
function quadrat(n) {
  return n * n;
}
console.log(quadrat(5)); // 25

// Exercici 19.2
function cub(n) {
  return n * n * n;
}
console.log(cub(3)); // 27

// Exercici 19.3
function potencia(base, exponent) {
  let resultat = 1;
  for (let i = 0; i < exponent; i++) {
    resultat = resultat * base;
  }
  return resultat;
}
console.log(potencia(2, 10)); // 1024

// Exercici 19.4
// 1 milla (nàutica) = 1852 metres
function millesAMetres(milles) {
  return milles * 1852;
}
console.log(millesAMetres(3)); // 5556

// Exercici 19.5
function nomNumero(n) {
  let noms = ["zero", "un", "dos", "tres", "quatre", "cinc", "sis", "set", "vuit", "nou", "deu"];
  if (n >= 0 && n <= 10) {
    return noms[n];
  } else {
    return "Número fora de rang";
  }
}
console.log(nomNumero(7)); // set

// Exercici 19.6
function segonsAHores(segons) {
  let hores = Math.floor(segons / 3600);
  let minuts = Math.floor((segons % 3600) / 60);
  let seg = segons % 60;
  return hores + " hores, " + minuts + " minuts i " + seg + " segons";
}
console.log(segonsAHores(3725)); // 1 hores, 2 minuts i 5 segons

// Exercici 19.7
// Les hores per sobre de 40 es paguen un 50% més cares
function salari(hores, preuHora) {
  if (hores <= 40) {
    return hores * preuHora;
  } else {
    let extres = hores - 40;
    return 40 * preuHora + extres * preuHora * 1.5;
  }
}
console.log(salari(38, 10)); // 380
console.log(salari(45, 10)); // 400 + 75 = 475

// Exercici 19.8
// Retorna true si l'any és de traspàs i false si no
function esTraspas(any) {
  return (any % 4 == 0 && any % 100 != 0) || any % 400 == 0;
}
console.log(esTraspas(1900)); // false
console.log(esTraspas(2000)); // true
console.log(esTraspas(1904)); // true

// Exercici 19.9
// Número aleatori entre min i max (tots dos inclosos)
function aleatori(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(aleatori(1, 6));

// Exercici 19.10
// Treiem els espais i comparem el text amb el text girat
function esPalindrom(text) {
  let net = "";
  for (let i = 0; i < text.length; i++) {
    if (text[i] != " ") {
      net = net + text[i].toLowerCase();
    }
  }
  let girat = "";
  for (let i = net.length - 1; i >= 0; i--) {
    girat = girat + net[i];
  }
  return net == girat;
}
console.log(esPalindrom("amad a la dama")); // true
console.log(esPalindrom("anna"));           // true
console.log(esPalindrom("1001001"));        // true
console.log(esPalindrom("hola"));           // false

// Exercici 19.11
// Girar tota la frase fa les dues coses alhora: les paraules queden en
// ordre invers i les lletres de cada paraula també queden girades.
// Després canviem les vocals pel seu número.
function codifica(frase) {
  let resultat = "";
  for (let i = frase.length - 1; i >= 0; i--) {
    let c = frase[i];
    switch (c) {
      case "a": c = "1"; break;
      case "e": c = "2"; break;
      case "i": c = "3"; break;
      case "o": c = "4"; break;
      case "u": c = "5"; break;
    }
    resultat = resultat + c;
  }
  return resultat;
}
console.log(codifica("The cat is in the roof.")); // .f44r 2ht n3 s3 t1c 2hT

// Exercici 19.12
function calculadora(a, b, operacio) {
  let resultat;
  switch (operacio) {
    case "+":
      resultat = a + b;
      break;
    case "-":
      resultat = a - b;
      break;
    case "*":
      resultat = a * b;
      break;
    case "/":
      resultat = a / b;
      break;
    case "%":
      resultat = a % b;
      break;
    case "pot":
      resultat = potencia(a, b);
      break;
    default:
      resultat = "Operació no vàlida";
  }
  return resultat;
}
console.log(calculadora(8, 3, "+"));   // 11
console.log(calculadora(8, 3, "%"));   // 2
console.log(calculadora(2, 3, "pot")); // 8

// Exercici 19.13
// Només cal mirar els divisors fins a n/2
function esPrimer(n) {
  if (n < 2) {
    return false;
  }
  for (let i = 2; i <= n / 2; i++) {
    if (n % i == 0) {
      return false;
    }
  }
  return true;
}
console.log(esPrimer(11)); // true
console.log(esPrimer(12)); // false

// Exercici 19.14
function primersFins(N) {
  let primers = [];
  for (let i = 1; i <= N; i++) {
    if (esPrimer(i)) {
      primers.push(i);
    }
  }
  return primers;
}
console.log(primersFins(30)); // [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

// Exercici 19.15
function comptaPrimers(taula) {
  let comptador = 0;
  for (let i = 0; i < taula.length; i++) {
    if (esPrimer(taula[i])) {
      comptador++;
    }
  }
  return comptador;
}
console.log(comptaPrimers([4, 7, 9, 11, 13, 20])); // 3

// Exercici 19.16
// Recorrem la cadena fins arribar al punt
function comptaA(cadena) {
  let comptador = 0;
  let i = 0;
  while (cadena[i] != ".") {
    if (cadena[i] == "a") {
      comptador++;
    }
    i++;
  }
  return comptador;
}
console.log(comptaA("abracadabra.")); // 5

// Exercici 19.17
// Comptem els espais i hi sumem 1
function comptaParaules(frase) {
  let espais = 0;
  for (let i = 0; i < frase.length; i++) {
    if (frase[i] == " ") {
      espais++;
    }
  }
  return espais + 1;
}
console.log(comptaParaules("Avui fa molt de sol.")); // 5

// Exercici 19.18
// Quan acaba una paraula (espai o punt) mirem si tenia alguna ç
function paraulesAmbC(frase) {
  let comptador = 0;
  let teC = false;
  for (let i = 0; i < frase.length; i++) {
    if (frase[i] == " " || frase[i] == ".") {
      if (teC) {
        comptador++;
      }
      teC = false;
    } else if (frase[i] == "ç") {
      teC = true;
    }
  }
  return comptador;
}
console.log(paraulesAmbC("La plaça de França té una caça de dolç.")); // 4

// Exercici 19.19
// Taula de 100 posicions on cada posició guarda quantes vegades surt aquell número
function frequencies(taula) {
  let resultat = [];
  for (let i = 0; i < 100; i++) {
    resultat[i] = 0;
  }
  for (let i = 0; i < taula.length; i++) {
    resultat[taula[i]]++;
  }
  return resultat;
}
let freq = frequencies([2, 3, 4, 5, 3, 2, 3, 4, 5, 6, 8, 6, 5, 2, 3, 4, 5, 6, 0]);
console.log(freq.slice(0, 10)); // [1, 0, 3, 4, 3, 4, 3, 0, 1, 0]

// Exercici 19.20
function paraules5(frase) {
  let comptador = 0;
  let lletres = 0;
  for (let i = 0; i < frase.length; i++) {
    if (frase[i] == " " || frase[i] == ".") {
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
console.log(paraules5("Les nenes juguen sempre al parc.")); // nenes -> 1

// Exercici 19.21
// Ara hi pot haver més d'un espai seguit. Com que només comptem
// les paraules de N lletres, els "buits" de 0 lletres no afecten.
function paraulesN(frase, N) {
  let comptador = 0;
  let lletres = 0;
  for (let i = 0; i < frase.length; i++) {
    if (frase[i] == " " || frase[i] == ".") {
      if (lletres == N && lletres > 0) {
        comptador++;
      }
      lletres = 0;
    } else {
      lletres++;
    }
  }
  return comptador;
}
console.log(paraulesN("El   gat  menja   peix.", 4)); // peix -> 1

// Exercici 19.22
// Separadors: espai, coma, punt i coma, dos punts i el punt final.
// Comptem una paraula cada cop que acaba una paraula amb alguna lletra.
function totalParaules(frase) {
  let comptador = 0;
  let lletres = 0;
  for (let i = 0; i < frase.length; i++) {
    let c = frase[i];
    if (c == " " || c == "," || c == ";" || c == ":" || c == ".") {
      if (lletres > 0) {
        comptador++;
      }
      lletres = 0;
    } else {
      lletres++;
    }
  }
  return comptador;
}
console.log(totalParaules("Hola,  com estàs; jo bé: gràcies.")); // 6

// Exercici 20.1
// Fem servir el paràmetre rest (...nums) per rebre tants números com vulguem
function suma(...nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total = total + nums[i];
  }
  return total;
}
console.log(suma(1));          // 1
console.log(suma(1, 2, 3));    // 6
console.log(suma(1, 2, 3, 4)); // 10

// Exercici 20.2
// Si no passem el paràmetre, max val 100 per defecte
function aleatoriFins(max = 100) {
  return Math.floor(Math.random() * (max + 1));
}
console.log(aleatoriFins());   // entre 0 i 100
console.log(aleatoriFins(10)); // entre 0 i 10

// Exercici 20.3
// Les taules es passen per referència, per això la funció pot
// modificar la taula original sense retornar res
function perDeu(taula) {
  for (let i = 0; i < taula.length; i++) {
    taula[i] = taula[i] * 10;
  }
}
let valors = [1, 2, 3, 4];
perDeu(valors);
console.log(valors); // [10, 20, 30, 40]

// Exercici 20.4
// Copiem un per un tots els atributs de l'objecte en un objecte nou
function copiaObjecte(obj) {
  let copia = {};
  for (let atribut in obj) {
    copia[atribut] = obj[atribut];
  }
  return copia;
}
let persona = { nom: "Anna", edat: 20 };
let copiaPersona = copiaObjecte(persona);
copiaPersona.nom = "Joan";
console.log(persona);      // { nom: 'Anna', edat: 20 } (l'original no canvia)
console.log(copiaPersona); // { nom: 'Joan', edat: 20 }
