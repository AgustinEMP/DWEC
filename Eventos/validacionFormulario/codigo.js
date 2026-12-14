
class Empleado {
    constructor(dni, nombre, apellidos, edad, fechaNaci, tipoEmpleado, departamento) {
        this.dni = dni;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.fechaNaci = fechaNaci;
        this.tipoEmpleado = tipoEmpleado;
        this.departamento = departamento;
    }

    get getDni() {
        return this.dni;
    }

    get getNombre() {
        return this.nombre;
    }

    get getApellidos() {
        return this.apellidos;
    }

    get getEdad() {
        return this.edad;
    }

    get getFechaNaci() {
        return this.fechaNaci;
    }

    get getTipoEmpleado() {
        return this.tipoEmpleado;
    }

    get getDepartamento() {
        return this.departamento;
    }

    toString() {
        return "<td>" + this.dni + "</td>" +
            "<td>" + this.nombre + "</td>" +
            "<td>" + this.apellidos + "</td>" +
            "<td>" + this.edad + "</td>" +
            "<td>" + this.fechaNaci + "</td>" +
            "<td>" + this.tipoEmpleado + "</td>" +
            "<td>" + this.departamento + "</td>";
    }
}

class Empresa {
    constructor() {
        this.empleados = [];
    }

    get getEmpleados() {
        return this.empleados;
    }

    agregarEmpleados(empleado) {
        this.empleados.push(empleado);
    }
}

const errores = document.getElementById('errores');
const form = document.getElementById('formEmpleados');
const bEnviar = form.elements['bEnviar'];
const dni = form.elements['dni'];
const nombre = form.elements['nombre'];
const apellidos = form.elements['apellidos'];
const edad = form.elements['edad'];
const fechaNaci = form.elements['fechaNacimiento'];
const tipoEmpleado = form.elements['tipoEmpleado'];
const departamento = form.elements['departamento'];
const empleados = document.getElementById('empleados');
const empresa = new Empresa();

const letrasDNI = [
    "T", "R", "W", "A", "G", "M", "Y", "F",
    "P", "D", "X", "B", "N", "J", "Z", "S",
    "Q", "V", "H", "L", "C", "K", "E"
];

bEnviar.addEventListener("click", function (event) {
    event.preventDefault();

    let listaErrores = [];

    if (!comprobarDNI()) {
        listaErrores.push("El DNI no es correcto");
    }

    if (!comprobarNombre()) {
        listaErrores.push("El nombre y los apellidos deben tener más de 3 caracteres");
    }

    if (!comprobarEdad()) {
        listaErrores.push("La edad debe estar entre 18 y 65 años");
    }

    if (!comprobarFecha()) {
        listaErrores.push("La fecha de nacimiento no es correcta");
    }

    if (!comprobarEmpleado()) {
        listaErrores.push("Debes seleccionar un tipo de empleado");
    }

    if (!comprobarDepartamento()) {
        listaErrores.push("Debes seleccionar al menos un departamento");
    }

    if (listaErrores.length > 0) {
        errores.innerHTML = listaErrores.join("<br>");
    } else {
        errores.innerHTML = "Formulario correcto";

        let tipoSeleccionado = "";

        for (const opcion of tipoEmpleado) {
            if (opcion.checked) {
                tipoSeleccionado = opcion.value;
            }
        }

        let departamentosSeleccionados = [];

        for (const d of departamento) {
            if (d.checked) {
                departamentosSeleccionados.push(d.value);
            }
        }

        let empleado = new Empleado(
            dni.value,
            nombre.value,
            apellidos.value,
            edad.value,
            fechaNaci.value,
            tipoSeleccionado,
            departamentosSeleccionados
        );

        empresa.agregarEmpleados(empleado);

        empleados.innerHTML = "";

        for (const e of empresa.getEmpleados) {
            empleados.innerHTML += e.toString();
        }

        form.reset();
    }
});

function comprobarDNI() {
    let respuesta = false;

    let numero = parseInt(dni.value.slice(0, 8));
    let letra = dni.value.slice(8).toUpperCase();
    let resto = numero % 23;
    let letraCorrecta = letrasDNI[resto];

    if (dni.value.length === 9 && !isNaN(numero) && letra === letraCorrecta) {
        respuesta = true;
    }

    return respuesta;
}

function comprobarNombre() {
    let respuesta = false;

    if (nombre.value.trim().length > 3 &&
        apellidos.value.trim().length > 3) {
        respuesta = true;
    }

    return respuesta;
}

function comprobarEdad() {
    let edadValor = parseInt(edad.value);
    let respuesta = false;

    if (edad.value !== "" && edadValor >= 18 && edadValor <= 65) {
        respuesta = true;
    }

    return respuesta;
}

function comprobarFecha() {
    let fecha = new Date(fechaNaci.value);
    let respuesta = false;

    if (fechaNaci.value !== "" && !isNaN(fecha.getTime())) {
        respuesta = true;
    }

    return respuesta;
}

function comprobarEmpleado() {
    let respuesta = false;

    for (const opcion of tipoEmpleado) {
        if (opcion.checked) {
            respuesta = true;
        }
    }

    return respuesta;
}

function comprobarDepartamento() {
    let respuesta = false;

    for (const d of departamento) {
        if (d.checked) {
            respuesta = true;
        }
    }

    return respuesta;
}
