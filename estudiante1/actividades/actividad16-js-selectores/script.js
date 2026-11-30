// ===== 1. getElementById =====
var titulo = document.getElementById("titulo");
var mensaje1 = document.getElementById("mensaje1");

document.getElementById("btnTitulo").onclick = function () {
    titulo.innerText = "El Rey de la Sabana";
    titulo.style.color = "#3b1d00";
    mensaje1.innerText = "Se cambio el titulo usando getElementById.";
};

document.getElementById("btnRestaurar").onclick = function () {
    titulo.innerText = "El Leon (Panthera leo)";
    titulo.style.color = "white";
    mensaje1.innerText = "Titulo restaurado.";
};

// ===== 2. getElementsByClassName =====
var datos = document.getElementsByClassName("dato");
var mensaje2 = document.getElementById("mensaje2");

document.getElementById("btnResaltar").onclick = function () {
    for (var i = 0; i < datos.length; i++) {
        datos[i].classList.add("resaltado");
    }
    mensaje2.innerText = "Se resaltaron " + datos.length + " datos con la clase 'dato'.";
};

document.getElementById("btnQuitar").onclick = function () {
    for (var i = 0; i < datos.length; i++) {
        datos[i].classList.remove("resaltado");
    }
    mensaje2.innerText = "Se quito el resaltado.";
};

// ===== 3. getElementsByTagName =====
var mensaje3 = document.getElementById("mensaje3");

document.getElementById("btnContar").onclick = function () {
    var items = document.getElementsByTagName("li");
    var imagenes = document.getElementsByTagName("img");
    mensaje3.innerText = "La pagina tiene " + items.length + " etiquetas <li> y " +
                         imagenes.length + " imagenes <img>.";
};

document.getElementById("btnNumerar").onclick = function () {
    var items = document.getElementsByTagName("li");
    for (var i = 0; i < items.length; i++) {
        items[i].innerText = (i + 1) + ". " + items[i].innerText.replace(/^\d+\. /, "");
    }
    mensaje3.innerText = "Lista numerada con getElementsByTagName.";
};

// ===== 4. getElementsByName =====
var mensaje4 = document.getElementById("mensaje4");

document.getElementById("btnHabitat").onclick = function () {
    var habitats = document.getElementsByName("habitat");
    var elegidos = [];
    for (var i = 0; i < habitats.length; i++) {
        if (habitats[i].checked) {
            elegidos.push(habitats[i].value);
        }
    }
    if (elegidos.length == 0) {
        mensaje4.innerText = "No marcaste ningun habitat.";
    } else {
        mensaje4.innerText = "Marcaste: " + elegidos.join(", ") + ".";
        if (elegidos.indexOf("Polo Norte") != -1 || elegidos.indexOf("Selva densa") != -1) {
            mensaje4.innerText += " Ojo: el leon no vive en el Polo Norte ni en selva densa.";
        }
    }
};

document.getElementById("btnLimpiar").onclick = function () {
    var habitats = document.getElementsByName("habitat");
    for (var i = 0; i < habitats.length; i++) {
        habitats[i].checked = false;
    }
    mensaje4.innerText = "";
};
