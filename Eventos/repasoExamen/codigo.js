// =====================================================================
//  CLASES
// =====================================================================

class Estudiante {
    constructor(nombre, apellidos, email, edad, nivel, tecnologias, modalidad, cursos, descripcion) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.email = email;
        this.edad = edad;
        this.nivel = nivel;
        this.tecnologias = tecnologias;   // array
        this.modalidad = modalidad;
        this.cursos = cursos;             // array
        this.descripcion = descripcion;
    }

    get getNombre() { return this.nombre; }
    get getApellidos() { return this.apellidos; }
    get getEmail() { return this.email; }
    get getEdad() { return this.edad; }
    get getNivel() { return this.nivel; }
    get getTecnologias() { return this.tecnologias; }
    get getModalidad() { return this.modalidad; }
    get getCursos() { return this.cursos; }
    get getDescripcion() { return this.descripcion; }

    // Devuelve una fila completa de la tabla: <tr> con sus <td>
    toString() {
        return "<tr>" +
            "<td>" + this.nombre + "</td>" +
            "<td>" + this.apellidos + "</td>" +
            "<td>" + this.email + "</td>" +
            "<td>" + this.edad + "</td>" +
            "<td>" + this.nivel + "</td>" +
            "<td>" + this.tecnologias.join(", ") + "</td>" +
            "<td>" + this.modalidad + "</td>" +
            "<td>" + this.cursos.join(", ") + "</td>" +
            "<td>" + this.descripcion + "</td>" +
            "</tr>";
    }
}

class Empresa {
    constructor() {
        this.estudiantes = [];            // empieza vacío
    }

    get getEstudiantes() {
        return this.estudiantes;
    }

    agregarEstudiante(estudiante) {
        this.estudiantes.push(estudiante);
    }
}

// =====================================================================
//  REFERENCIAS AL FORMULARIO
// =====================================================================

const form = document.getElementById("registro");
const nombre = form.elements['nombre'];
const apellidos = form.elements['apellidos'];
const email = form.elements['email'];
const edad = form.elements['edad'];
const nivel = form.elements["nivel"];
const tecnologias = form.elements['tec'];
const modalidad = document.getElementById("modalidad");
const cursos = document.getElementById("cursos");
const descripcion = form.elements['descripcion'];
const error = document.getElementById("errores");
const mostrar = document.getElementById("mostrar");
const tabla = document.getElementById("estudiantes");

const empresa = new Empresa();

// =====================================================================
//  SUBMIT
// =====================================================================

form.addEventListener("submit", (event) => {
    event.preventDefault();
    let mensaje = [];
    let lenguajes = [];
    let cursosSeleccionados = [];

    if (nombre.value.trim() === "" || apellidos.value.trim() === "") {
        mensaje.push("El nombre o los apellidos son incorrectos.");
    }

    if (edad.value === "" || edad.value < 0 || edad.value > 120) {
        mensaje.push("La edad introducida no es valida.");
    }

    if (!comprobarCorreo()) {
        mensaje.push("El correo es incorrecto.");
    }

    if (!comprobarNivel()) {
        mensaje.push("No se ha seleccionado ningun nivel.");
    }

    if (descripcion.value.trim().length < 30) {
        mensaje.push("La presentacion debe tener al menos 30 caracteres.");
    }

    for (const t of tecnologias) {
        if (t.checked) {
            lenguajes.push(t.value);
        }
    }

    for (const c of cursos.options) {
        if (c.selected) {
            cursosSeleccionados.push(c.text);
        }
    }

    if (mensaje.length > 0) {
        error.innerHTML = mensaje.join("<br>");
        mostrar.innerHTML = "";
    } else {
        error.innerHTML = "";

        // 1. Crear el estudiante con los datos del formulario
        let estudiante = new Estudiante(
            nombre.value.trim(),
            apellidos.value.trim(),
            email.value.trim(),
            edad.value,
            nivel.value,
            lenguajes,
            modalidad.value,
            cursosSeleccionados,
            descripcion.value.trim()
        );

        // 2. Añadirlo a la empresa
        empresa.agregarEstudiante(estudiante);

        // 3. Repintar la tabla con TODOS los estudiantes de la empresa
        tabla.innerHTML = "";
        for (const e of empresa.getEstudiantes) {
            tabla.innerHTML += e.toString();
        }

        mostrar.innerHTML = "<strong>INSCRIPCIÓN REALIZADA</strong> - Estudiantes inscritos: " +
            empresa.getEstudiantes.length;

        // 4. Limpiar el formulario (al final, cuando ya hemos leído todo)
        form.reset();
    }
});

// =====================================================================
//  FUNCIONES DE VALIDACIÓN
// =====================================================================

function comprobarNivel() {
    let respuesta = false;

    for (const n of nivel) {
        if (n.checked) {
            respuesta = true;
        }
    }

    return respuesta;
}

function comprobarCorreo() {
    let respuesta = true;
    const valor = email.value.trim();

    if (valor === "" || !valor.includes("@") || !valor.includes(".")) {
        respuesta = false;
    }

    return respuesta;
}