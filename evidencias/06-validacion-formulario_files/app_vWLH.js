
// =====================================
// FITLIFE - FUNCIONES GENERALES
// =====================================

// Mostrar y ocultar contraseña
const botonMostrar = document.getElementById("mostrarContrasena");

if (botonMostrar) {
    botonMostrar.addEventListener("click", function () {

        const campo = document.getElementById("contrasena");

        const estaOculta = campo.type === "password";

        campo.type = estaOculta ? "text" : "password";

        botonMostrar.textContent = estaOculta ? "Ocultar" : "Mostrar";

        botonMostrar.setAttribute(
            "aria-label",
            estaOculta ? "Ocultar contraseña" : "Mostrar contraseña"
        );

        botonMostrar.setAttribute(
            "aria-pressed",
            String(estaOculta)
        );
    });
}


// =====================================
// VALIDACIÓN DEL INICIO DE SESIÓN
// =====================================

const formulario = document.getElementById("loginForm");

if (formulario) {

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const correo = document.getElementById("correo");
        const contrasena = document.getElementById("contrasena");

        const errorCorreo = document.getElementById("errorCorreo");
        const errorContrasena = document.getElementById("errorContrasena");
        const mensaje = document.getElementById("mensajeLogin");

        errorCorreo.textContent = "";
        errorContrasena.textContent = "";
        mensaje.textContent = "";

        if (!correo.validity.valid) {

            if (correo.validity.valueMissing) {
                errorCorreo.textContent = "Ingresa tu correo electrónico.";
            } else {
                errorCorreo.textContent = "Escribe un correo electrónico válido.";
            }

            correo.focus();
            return;
        }

        if (!contrasena.validity.valid) {

            if (contrasena.validity.valueMissing) {
                errorContrasena.textContent = "Ingresa tu contraseña.";
            } else {
                errorContrasena.textContent =
                    "La contraseña debe tener al menos 6 caracteres.";
            }

            contrasena.focus();
            return;
        }

        mensaje.textContent =
            "¡Validación correcta! Este es un inicio de sesión de demostración.";

    });

}

// =====================================
// FITLIFE - REGISTRO DE HIDRATACIÓN
// =====================================

const botonAgua = document.getElementById("agregarAgua");

if (botonAgua) {

    let aguaConsumida = 1000;

    botonAgua.addEventListener("click", function () {

        const cantidadAgua = document.getElementById("cantidadAgua");
        const porcentajeAgua = document.getElementById("porcentajeAgua");
        const rellenoAgua = document.getElementById("rellenoAgua");
        const barraAgua = document.getElementById("barraAgua");
        const mensajeAgua = document.getElementById("mensajeAgua");

        if (aguaConsumida >= 2000) {
            mensajeAgua.textContent =
                "¡Has alcanzado tu objetivo de hidratación!";
            return;
        }

        aguaConsumida += 250;

        if (aguaConsumida > 2000) {
            aguaConsumida = 2000;
        }

        const porcentaje = (aguaConsumida / 2000) * 100;

        cantidadAgua.textContent = aguaConsumida + " ml";

        porcentajeAgua.textContent = porcentaje + "%";

        rellenoAgua.style.width = porcentaje + "%";

        barraAgua.setAttribute("aria-valuenow", porcentaje);

        mensajeAgua.textContent =
            "¡Muy bien! Has registrado " + aguaConsumida +
            " ml de agua.";

    });

}

// =====================================
// FITLIFE - MODO CLARO Y OSCURO
// =====================================

const botonTema = document.getElementById("cambiarTema");

// Recuperar el tema guardado
let temaActual = localStorage.getItem("temaFitLife") || "light";

// Aplicar el tema
function aplicarTema(tema) {

    document.documentElement.setAttribute("data-theme", tema);

    const esOscuro = tema === "dark";

    if (botonTema) {
        botonTema.textContent = esOscuro ? "Modo claro" : "Modo oscuro";

        botonTema.setAttribute(
            "aria-label",
            esOscuro ? "Activar modo claro" : "Activar modo oscuro"
        );

        botonTema.setAttribute(
            "aria-pressed",
            String(esOscuro)
        );
    }
}

// Mostrar el tema al abrir cada página
aplicarTema(temaActual);

// Cambiar el tema al presionar el botón
if (botonTema) {

    botonTema.addEventListener("click", function () {

        temaActual = temaActual === "light" ? "dark" : "light";

        localStorage.setItem("temaFitLife", temaActual);

        aplicarTema(temaActual);

    });

}
