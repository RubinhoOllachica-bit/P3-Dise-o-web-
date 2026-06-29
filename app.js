let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
let cursos = JSON.parse(localStorage.getItem("cursos")) || [];

// ===================== NAVEGACIÓN =====================

function mostrarSeccion(seccion) {

    document.getElementById("estudiantes").classList.add("oculto");
    document.getElementById("cursos").classList.add("oculto");

    document.getElementById(seccion).classList.remove("oculto");
}

// ===================== ESTUDIANTES =====================

function guardarEstudiante() {

    let id = document.getElementById("idEstudiante").value;

    let estudiante = {

        id: id || Date.now(),

        codigo: document.getElementById("codigoEst").value,
        nombres: document.getElementById("nombreEst").value,
        apellidos: document.getElementById("apellidoEst").value,
        correo: document.getElementById("correoEst").value,
        carrera: document.getElementById("carreraEst").value
    };

    if (id == "") {

        estudiantes.push(estudiante);

    } else {

        let indice =
        estudiantes.findIndex(e => e.id == id);

        estudiantes[indice] = estudiante;
    }

    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );

    limpiarEstudiante();
    listarEstudiantes();
}

function listarEstudiantes() {

    let texto =
    document.getElementById("buscarEstudiante").value.toLowerCase();

    let tabla =
    document.getElementById("tablaEstudiantes");

    tabla.innerHTML = "";

    estudiantes
    .filter(e =>
        e.nombres.toLowerCase().includes(texto) ||
        e.codigo.toLowerCase().includes(texto))
    .forEach(e => {

        tabla.innerHTML += `
        <tr>
            <td>${e.id}</td>
            <td>${e.codigo}</td>
            <td>${e.nombres}</td>
            <td>${e.apellidos}</td>
            <td>${e.correo}</td>
            <td>${e.carrera}</td>

            <td>
                <button onclick="editarEstudiante(${e.id})">
                    Editar
                </button>

                <button class="eliminar"
                        onclick="eliminarEstudiante(${e.id})">
                    Eliminar
                </button>
            </td>
        </tr>`;
    });
}

function editarEstudiante(id) {

    let e =
    estudiantes.find(est => est.id == id);

    document.getElementById("idEstudiante").value = e.id;
    document.getElementById("codigoEst").value = e.codigo;
    document.getElementById("nombreEst").value = e.nombres;
    document.getElementById("apellidoEst").value = e.apellidos;
    document.getElementById("correoEst").value = e.correo;
    document.getElementById("carreraEst").value = e.carrera;
}

function eliminarEstudiante(id) {

    estudiantes =
    estudiantes.filter(e => e.id != id);

    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );

    listarEstudiantes();
}

function limpiarEstudiante() {

    document.getElementById("idEstudiante").value = "";
    document.getElementById("codigoEst").value = "";
    document.getElementById("nombreEst").value = "";
    document.getElementById("apellidoEst").value = "";
    document.getElementById("correoEst").value = "";
    document.getElementById("carreraEst").value = "";
}

// ===================== CURSOS =====================

function guardarCurso() {

    let id = document.getElementById("idCurso").value;

    let curso = {

        id: id || Date.now(),

        codigo: document.getElementById("codigoCurso").value,
        nombre: document.getElementById("nombreCurso").value,
        creditos: document.getElementById("creditosCurso").value,
        docente: document.getElementById("docenteCurso").value
    };

    if (id == "") {

        cursos.push(curso);

    } else {

        let indice =
        cursos.findIndex(c => c.id == id);

        cursos[indice] = curso;
    }

    localStorage.setItem(
        "cursos",
        JSON.stringify(cursos)
    );

    limpiarCurso();
    listarCursos();
}

function listarCursos() {

    let texto =
    document.getElementById("buscarCurso").value.toLowerCase();

    let tabla =
    document.getElementById("tablaCursos");

    tabla.innerHTML = "";

    cursos
    .filter(c =>
        c.nombre.toLowerCase().includes(texto) ||
        c.codigo.toLowerCase().includes(texto))
    .forEach(c => {

        tabla.innerHTML += `
        <tr>
            <td>${c.id}</td>
            <td>${c.codigo}</td>
            <td>${c.nombre}</td>
            <td>${c.creditos}</td>
            <td>${c.docente}</td>

            <td>
                <button onclick="editarCurso(${c.id})">
                    Editar
                </button>

                <button class="eliminar"
                        onclick="eliminarCurso(${c.id})">
                    Eliminar
                </button>
            </td>
        </tr>`;
    });
}

function editarCurso(id) {

    let c = cursos.find(cur => cur.id == id);

    document.getElementById("idCurso").value = c.id;
    document.getElementById("codigoCurso").value = c.codigo;
    document.getElementById("nombreCurso").value = c.nombre;
    document.getElementById("creditosCurso").value = c.creditos;
    document.getElementById("docenteCurso").value = c.docente;
}

function eliminarCurso(id) {

    cursos = cursos.filter(c => c.id != id);

    localStorage.setItem(
        "cursos",
        JSON.stringify(cursos)
    );

    listarCursos();
}

function limpiarCurso() {

    document.getElementById("idCurso").value = "";
    document.getElementById("codigoCurso").value = "";
    document.getElementById("nombreCurso").value = "";
    document.getElementById("creditosCurso").value = "";
    document.getElementById("docenteCurso").value = "";
}

listarEstudiantes();
listarCursos();