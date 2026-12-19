var formulario = document.getElementById("formulario");
var campo = document.getElementById("busqueda");
var lista = document.getElementById("resultados");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
});

campo.addEventListener("input", () => {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            mostrarPersonas(this);
        }
    };
    xhttp.open("GET", "personal.xml", true);
    xhttp.send();
});

lista.addEventListener("dblclick", (event) => {
    if (event.target.tagName == "OPTION") {
        campo.value = event.target.text;
        lista.style.display = "none";
    }
});

function mostrarPersonas(xml) {
    var i;
    var xmlDoc = xml.responseXML;
    var texto = campo.value.trim().toLowerCase();
    var opciones = "";
    var x = xmlDoc.getElementsByTagName("persona");
    for (i = 0; i < x.length; i++) {
        var dni = x[i].getAttribute("dni");
        var nombre = x[i].getElementsByTagName("nombre")[0].childNodes[0].nodeValue;
        var apellido1 = x[i].getElementsByTagName("apellido1")[0].childNodes[0].nodeValue;
        var apellido2 = x[i].getElementsByTagName("apellido2")[0].childNodes[0].nodeValue;

        if (texto != "" &&
            (dni.toLowerCase().includes(texto) ||
            nombre.toLowerCase().includes(texto) ||
            apellido1.toLowerCase().includes(texto) ||
            apellido2.toLowerCase().includes(texto))) {
            opciones += "<option>" + dni + " - " + nombre + " " + apellido1 + " " + apellido2 + "</option>";
        }
    }
    lista.innerHTML = opciones;

    if (opciones == "") {
        lista.style.display = "none";
    } else {
        lista.style.display = "block";
    }
}
