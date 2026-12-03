/****** Exercici 5.1 ******/
// a.	Número d'enllaços que hi ha a la pàgina
function e51a(){
	let enllacos = document.getElementsByTagName("a");
	alert("Hi ha " + enllacos.length + " enllaços a la pàgina");
}
// b.	Adreça (URL) del penúltim enllaç
function e51b(){
	let enllacos = document.getElementsByTagName("a");
	let penultim = enllacos[enllacos.length - 2];
	alert("El penúltim enllaç va a: " + penultim.getAttribute("href"));
}
//c.	Numero d'enllaços que ho fan a http://www.uab.cat
// Fem servir getAttribute("href") perquè la propietat .href hi afegeix una "/" al final
function e51c(){
	let enllacos = document.getElementsByTagName("a");
	let comptador = 0;
	for (let i = 0; i < enllacos.length; i++) {
		if (enllacos[i].getAttribute("href") == "http://www.uab.cat") {
			comptador++;
		}
	}
	alert("Hi ha " + comptador + " enllaç/os a http://www.uab.cat");
}
//d.	Número d'enllaços al tercer paràgraf.
function e51d(){
	let parrafs = document.getElementsByTagName("p");
	let enllacos = parrafs[2].getElementsByTagName("a");
	alert("El tercer paràgraf té " + enllacos.length + " enllaços");
}

/****** Exercici 5.2 ******/
// Funció que crea un paràgraf nou amb el text "Hola món!"
function nouParraf(){
	let p = document.createElement("p");
	let text = document.createTextNode("Hola món!");
	p.appendChild(text);
	return p;
}
// a. Al final de dels paràgrafs existents.
// L'inserim just abans del títol "Llista", que és el que ve després de l'últim paràgraf
function e52a(){
	let titols = document.getElementsByTagName("h2");
	let titolLlista = titols[1];
	titolLlista.parentNode.insertBefore(nouParraf(), titolLlista);
}
// b. Entre el segon i el tercer paràgraf.
function e52b(){
	let parrafs = document.getElementsByTagName("p");
	let tercer = parrafs[2];
	tercer.parentNode.insertBefore(nouParraf(), tercer);
}


/****** Exercici 5.3 ******/
// Afegir "Salve Mundi!" a la llista en penúltima posició.
function e53a(){
	let llista = document.getElementById("llista");
	let elements = llista.getElementsByTagName("li");
	let ultim = elements[elements.length - 1];

	let nou = document.createElement("li");
	nou.appendChild(document.createTextNode("Salve Mundi!"));
	llista.insertBefore(nou, ultim);
}
// Canviar l'estil de la llista (treure els puntets)
function e53b(){
	let llista = document.getElementById("llista");
	llista.style.listStyleType = "none";
}
// Llistar els elements de la llista
function e53c(){
	let elements = document.getElementById("llista").getElementsByTagName("li");
	let text = "";
	for (let i = 0; i < elements.length; i++) {
		text = text + elements[i].textContent + "\n";
	}
	alert(text);
}


/****** Exercici 5.4 ******/
// Amagar / mostrar el 2on paràgraf
function e54(){
	let parraf2 = document.getElementsByTagName("p")[1];
	let boto = document.getElementById("mostraAmaga");
	if (parraf2.style.display == "none") {
		parraf2.style.display = "block";
		boto.textContent = "Amagar paràgraf";
	} else {
		parraf2.style.display = "none";
		boto.textContent = "Mostrar paràgraf";
	}
}
