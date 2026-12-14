const form = document.getElementById('formulario');
form.action;
form.method;
const nombre = form.elements['nombre'];
const boton = form.elements['saludar'];
const sexos = form.elements['sexo'];

boton.addEventListener("click", function() {
    for (const s of sexos) {
        if (s.checked) {
            alert("Eres " + s.value);
        }
    }
    
    alert("Hola " + nombre.value);
});

sexos[0].addEventListener("change", function() {
    alert("has cambiado de sexo a hombre");
});

sexos[1].addEventListener("change", function() {
    alert("has cambiado de sexo a mujer");
});

const cNuevoSexo = document.getElementById('nuevoSexo');
const bNuevoSexo = document.getElementById('BaddSexo');
const cajaSexo = document.getElementById('cajaBotones');

bNuevoSexo.addEventListener("click", function(event) {
    event.preventDefault();
    cajaSexo.innerHTML += "<input type='radio' name='sexo' id='o' value='otro'>" + cNuevoSexo.value;
});

const bEnviar = document.getElementById('bEnviar');
const aficion = form.elements['aficion'];

bEnviar.addEventListener("click", function(event) {
    event.preventDefault();
    let respuesta = false;

    for (const a of aficion) {
        if (a.checked) {
            respuesta = true;
        }
    }
    
    if (respuesta) {
        alert("has seleccionado una");
        form.submit();
    } else {
        alert("seleciona una opcion");
    }
});







