// Tema claro u oscuro: se recuerda en el navegador
const botonTema = document.querySelector("#btnTema");

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema);
  if (botonTema) {
    botonTema.textContent = tema === "dark" ? "Modo claro" : "Modo oscuro";
  }
}

let temaGuardado = "light";
try {
  temaGuardado = localStorage.getItem("tema") || "light";
} catch (error) {
  temaGuardado = "light";
}
aplicarTema(temaGuardado);

if (botonTema) {
  botonTema.addEventListener("click", function () {
    const actual = document.documentElement.getAttribute("data-bs-theme");
    const nuevo = actual === "dark" ? "light" : "dark";
    aplicarTema(nuevo);
    try {
      localStorage.setItem("tema", nuevo);
    } catch (error) {
      console.log("No se pudo guardar el tema");
    }
  });
}

// Filtro y buscador de actividades
const proyectos = document.querySelectorAll("[data-tipo]");
const filtros = document.querySelectorAll(".filtro");
const buscador = document.querySelector("#buscador");
const conteo = document.querySelector("#conteo");
let tipoActual = "todos";

function mostrarActividades() {
  const texto = buscador.value.trim().toLowerCase();
  let visibles = 0;
  proyectos.forEach(function (proyecto) {
    const porTipo = tipoActual === "todos" || proyecto.dataset.tipo === tipoActual;
    const porTexto = proyecto.textContent.toLowerCase().includes(texto);
    proyecto.classList.toggle("d-none", !(porTipo && porTexto));
    if (porTipo && porTexto) {
      visibles++;
    }
  });
  // Oculta el titulo de la unidad si no tiene actividades visibles
  document.querySelectorAll(".unidad").forEach(function (unidad) {
    const hay = unidad.querySelector("[data-tipo]:not(.d-none)");
    unidad.classList.toggle("d-none", !hay);
  });
  conteo.textContent = visibles === 0
    ? "Ninguna actividad coincide."
    : "Mostrando " + visibles + " de " + proyectos.length + " actividades";
}

if (buscador) {
  buscador.addEventListener("input", mostrarActividades);
  filtros.forEach(function (filtro) {
    filtro.addEventListener("click", function () {
      filtros.forEach(function (otro) {
        otro.classList.remove("active");
        otro.setAttribute("aria-pressed", "false");
      });
      filtro.classList.add("active");
      filtro.setAttribute("aria-pressed", "true");
      tipoActual = filtro.dataset.filtro;
      mostrarActividades();
    });
  });
  mostrarActividades();
}

const anio = document.querySelector("#anio");
if (anio) {
  anio.textContent = new Date().getFullYear();
}
