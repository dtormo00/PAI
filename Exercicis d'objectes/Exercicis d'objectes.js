/****** 1. Definició de les classes ******/
class Empresa {
  constructor(nom, adreca) {
    this.nom = nom;
    this.adreca = adreca;
    this.deute = 0; // Quan creem l'empresa té deute 0
  }
  incrementaDeute(n) {
    this.deute += n;
  }
  totPagat() {
    this.deute = 0;
  }
}

class Paquet {
  constructor(origen, destinacio, cost) {
    this.origen = origen;         // objecte Empresa
    this.destinacio = destinacio; // objecte Empresa
    this.cost = cost;
    this.lliurat = false;
  }
  lliuramentFet() {
    this.origen.incrementaDeute(this.cost);
    this.lliurat = true;
  }
}

/****** 2. Funcions per llistar ******/
function llistaEmpreses(empreses) {
  for (let i = 0; i < empreses.length; i++) {
    let e = empreses[i];
    console.log(e.nom + " - " + e.adreca + " - Deute: " + e.deute + " €");
  }
}

function llistaPaquets(paquets) {
  for (let i = 0; i < paquets.length; i++) {
    let p = paquets[i];
    console.log(p.origen.nom + " -> " + p.destinacio.nom + " - Cost: " + p.cost + " € - Lliurat: " + p.lliurat);
  }
}

/****** 3. Dades ******/
let empreses = [
  new Empresa("Transports Vallès", "C/ Major 1, Sabadell"),
  new Empresa("Fruites Pi", "C/ Nou 23, Terrassa"),
  new Empresa("Llibreria Sol", "Pl. Catalunya 5, Barcelona")
];

let paquets = [
  new Paquet(empreses[0], empreses[1], 12),
  new Paquet(empreses[1], empreses[2], 8),
  new Paquet(empreses[2], empreses[0], 15),
  new Paquet(empreses[0], empreses[2], 20)
];

/****** 4. Programa ******/
console.log("--- Empreses ---");
llistaEmpreses(empreses);
console.log("--- Paquets ---");
llistaPaquets(paquets);

// Lliurem dos paquets
paquets[0].lliuramentFet();
paquets[2].lliuramentFet();

console.log("--- Empreses després dels lliuraments ---");
llistaEmpreses(empreses);

/****** Exercicis ******/

// Exercici 1: llistat de les empreses que tenen deutes pendents
function empresesAmbDeute(empreses) {
  console.log("--- Empreses amb deutes pendents ---");
  for (let i = 0; i < empreses.length; i++) {
    if (empreses[i].deute > 0) {
      console.log(empreses[i].nom + " deu " + empreses[i].deute + " €");
    }
  }
}
empresesAmbDeute(empreses);

// Exercici 2: llistat dels paquets pendents de ser lliurats
// (nom de l'empresa origen, nom de l'empresa destinació i cost)
function paquetsPendents(paquets) {
  console.log("--- Paquets pendents de lliurar ---");
  for (let i = 0; i < paquets.length; i++) {
    let p = paquets[i];
    if (!p.lliurat) {
      console.log("Origen: " + p.origen.nom + " | Destinació: " + p.destinacio.nom + " | Cost: " + p.cost + " €");
    }
  }
}
paquetsPendents(paquets);
