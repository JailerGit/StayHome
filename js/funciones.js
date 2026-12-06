
/* ========================================
   1. INICIO DE SESIÓN
======================================== */

const formularioLogin = document.getElementById("formLogin");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        const usuario = document.getElementById("usuario").value.trim();
        const contrasena = document.getElementById("contrasena").value.trim();

        if (usuario === "" || contrasena === "") {
            alert("Por favor, completa todos los campos.");
            return;
        }

        // Redirigir al listado de usuarios
        window.location.href = "usuarios.html";
    });
}


/* ========================================
   2. REGISTRO DE USUARIOS
======================================== */

const formularioRegistro = document.getElementById("formRegistro");

if (formularioRegistro) {
    formularioRegistro.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombreCompleto").value.trim();
        const documento = document.getElementById("documento").value.trim();
        const correo = document.getElementById("correoRegistro").value.trim();
        const usuario = document.getElementById("usuarioRegistro").value.trim();
        const contrasena = document.getElementById("contrasenaRegistro").value;
        const confirmarContrasena = document.getElementById("confirmarContrasena").value;

        if (
            nombre === "" ||
            documento === "" ||
            correo === "" ||
            usuario === "" ||
            contrasena === "" ||
            confirmarContrasena === ""
        ) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        if (contrasena !== confirmarContrasena) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        alert("Registro validado correctamente. Esta es una demostración; los datos no se guardaron.");

        formularioRegistro.reset();
    });
}


/* ========================================
   3. FORMULARIO DE CONTACTO
======================================== */

const formularioContacto = document.getElementById("formContacto");

if (formularioContacto) {
    formularioContacto.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombreContacto").value.trim();
        const correo = document.getElementById("correoContacto").value.trim();
        const asunto = document.getElementById("asuntoContacto").value;
        const mensaje = document.getElementById("mensajeContacto").value.trim();

        if (
            nombre === "" ||
            correo === "" ||
            asunto === "" ||
            mensaje === ""
        ) {
            alert("Por favor, completa los campos obligatorios.");
            return;
        }

        alert("Tu mensaje ha sido validado correctamente. Esta es una demostración; no se ha enviado.");

        formularioContacto.reset();
    });
}
