


const servicios = [
    {
        nombre: "Corte de cabello",
        descripcion: "Renueva tu estilo con un corte personalizado.",
        precio: "Consultar precio"
    },
    {
        nombre: "Tinte y coloración",
        descripcion: "Dale vida y personalidad a tu cabello.",
        precio: "Consultar precio"
    },
    {
        nombre: "Peinados",
        descripcion: "Luce espectacular en cualquier ocasión.",
        precio: "Consultar precio"
    },
    {
        nombre: "Manicure",
        descripcion: "Cuida tus uñas y luce unas manos hermosas.",
        precio: "Consultar precio"
    },
    {
        nombre: "Pedicure",
        descripcion: "Un momento de cuidado y relajación.",
        precio: "Consultar precio"
    },
    {
        nombre: "Tratamientos capilares",
        descripcion: "Nutrición y cuidado para tu cabello.",
        precio: "Consultar precio"
    }
];



const contenedor = document.getElementById("servicios");

const titulo = contenedor.querySelector("h2");

const tarjetas = document.createElement("div");
tarjetas.classList.add("servicios-container");

servicios.forEach(servicio => {

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("servicio-card");

    tarjeta.innerHTML = `
        <h3>${servicio.nombre}</h3>
        <p>${servicio.descripcion}</p>
        <span>${servicio.precio}</span>
    `;

    tarjetas.appendChild(tarjeta);
});

contenedor.appendChild(tarjetas);



document.querySelector("footer p").textContent =
    `© ${new Date().getFullYear()} Peluquería. Todos los derechos reservados.`;

// =================================
// SISTEMA DE RESERVAS
// =================================

const fechaInput = document.getElementById("fecha");
const horariosContainer = document.getElementById("horarios");
const formularioReserva = document.getElementById("form-reserva");

let horarioSeleccionado = "";

// Horarios de atención
const horariosDisponibles = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM"
];

// Evitar fechas anteriores a hoy
const hoy = new Date();
const fechaHoy = [
    hoy.getFullYear(),
    String(hoy.getMonth() + 1).padStart(2, "0"),
    String(hoy.getDate()).padStart(2, "0")
].join("-");

fechaInput.min = fechaHoy;

// CALENDARIO PERSONALIZADO ROSA ❄️

const calendario = document.getElementById("calendario");

let mesActual = hoy.getMonth();
let anioActual = hoy.getFullYear();

const nombresMeses = [
    "Enero", "Febrero", "Marzo", "Abril",
    "Mayo", "Junio", "Julio", "Agosto",
    "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

function dibujarCalendario() {

    const primerDia = new Date(anioActual, mesActual, 1);
    const ultimoDia = new Date(anioActual, mesActual + 1, 0);

    // Ajustar para que la semana empiece en lunes
    let espacios = (primerDia.getDay() + 6) % 7;

    let html = `
        <div class="calendario-cabecera">
            <button type="button" id="mes-anterior">❮</button>
            <h3>❄ ${nombresMeses[mesActual]} ${anioActual} ❄</h3>
            <button type="button" id="mes-siguiente">❯</button>
        </div>

        <div class="calendario-dias">
            ${["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"]
                .map(d => `<div class="dia-semana">${d}</div>`)
                .join("")}
    `;

    for (let i = 0; i < espacios; i++) {
        html += `<div class="dia-vacio"></div>`;
    }

    for (let dia = 1; dia <= ultimoDia.getDate(); dia++) {

        const fecha = new Date(anioActual, mesActual, dia);

        const valorFecha = [
            anioActual,
            String(mesActual + 1).padStart(2, "0"),
            String(dia).padStart(2, "0")
        ].join("-");

        const esPasado = valorFecha < fechaHoy;
        const esSeleccionado = fechaInput.value === valorFecha;

        html += `
            <button
                type="button"
                class="dia-calendario
                ${esPasado ? "dia-pasado" : ""}
                ${esSeleccionado ? "dia-seleccionado" : ""}"
                data-fecha="${valorFecha}"
                ${esPasado ? "disabled" : ""}
            >
                ${dia}
            </button>
        `;
    }

    html += `</div>`;

    calendario.innerHTML = html;

    document.getElementById("mes-anterior").addEventListener("click", () => {
        if (mesActual === hoy.getMonth() && anioActual === hoy.getFullYear()) return;

        mesActual--;

        if (mesActual < 0) {
            mesActual = 11;
            anioActual--;
        }

        dibujarCalendario();
    });

    document.getElementById("mes-siguiente").addEventListener("click", () => {
        mesActual++;

        if (mesActual > 11) {
            mesActual = 0;
            anioActual++;
        }

        dibujarCalendario();
    });

    calendario.querySelectorAll(".dia-calendario:not(:disabled)")
        .forEach(boton => {

            boton.addEventListener("click", () => {

                fechaInput.value = boton.dataset.fecha;

                dibujarCalendario();
                mostrarHorarios();
            });
        });
}

// Dibujar calendario al abrir la página
dibujarCalendario();


// Crear los botones de horarios
function mostrarHorarios() {

    horariosContainer.innerHTML = "";
    horarioSeleccionado = "";

    horariosDisponibles.forEach(horario => {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = horario;
        boton.classList.add("horario");

        boton.addEventListener("click", () => {

            document.querySelectorAll(".horario")
                .forEach(b => b.classList.remove("seleccionado"));

            boton.classList.add("seleccionado");

            horarioSeleccionado = horario;
        });

        horariosContainer.appendChild(boton);
    });
}

// Mostrar horarios cuando se elige una fecha
fechaInput.addEventListener("change", mostrarHorarios);

// Confirmar formulario (prueba visual)
formularioReserva.addEventListener("submit", function(e) {

    e.preventDefault();

    if (!fechaInput.value) {
        alert("Selecciona una fecha.");
        return;
    }

    if (!horarioSeleccionado) {
        alert("Selecciona un horario.");
        return;
    }

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const servicio = document.getElementById("servicio").value;

    alert(
        "¡Datos de la cita listos!\n\n" +
        "Nombre: " + nombre +
        "\nTeléfono: " + telefono +
        "\nServicio: " + servicio +
        "\nFecha: " + fechaInput.value +
        "\nHora: " + horarioSeleccionado
    );
});
