// Lógica principal de la app: pestañas, frase del día, consejos y registro de calorías.

const usaFirebase = FIREBASE_CONFIG.apiKey !== "TU_API_KEY";
let db = null;

if (usaFirebase) {
  firebase.initializeApp(FIREBASE_CONFIG);
  db = firebase.firestore();
}

function obtenerFechaHoyStr(fecha = new Date()) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

async function obtenerEntradasDeHoy() {
  const fechaStr = obtenerFechaHoyStr();
  if (usaFirebase) {
    const doc = await db.collection("registros").doc(fechaStr).get();
    return doc.exists && doc.data().entradas ? doc.data().entradas : [];
  }
  const guardado = localStorage.getItem(`florece_${fechaStr}`);
  return guardado ? JSON.parse(guardado) : [];
}

async function guardarEntradasDeHoy(entradas) {
  const fechaStr = obtenerFechaHoyStr();
  if (usaFirebase) {
    await db.collection("registros").doc(fechaStr).set({ entradas });
  } else {
    localStorage.setItem(`florece_${fechaStr}`, JSON.stringify(entradas));
  }
}

// --- Pestañas ---
function inicializarTabs() {
  const botones = document.querySelectorAll(".tab-btn");
  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      botones.forEach((b) => b.classList.remove("active"));
      boton.classList.add("active");
      document.querySelectorAll(".tab-content").forEach((sec) => sec.classList.remove("active"));
      document.getElementById(`tab-${boton.dataset.tab}`).classList.add("active");
    });
  });
}

// --- Pestaña Hoy ---
function renderTabHoy() {
  const nombre = CONFIG.nombre && CONFIG.nombre !== "mi amor" ? CONFIG.nombre : "ti";
  document.getElementById("subtitulo").textContent = `para ${nombre}`;
  document.getElementById("frase-del-dia").textContent = obtenerFraseDelDia();

  const tip = obtenerConsejoDelDia();
  document.getElementById("tip-categoria").textContent = tip.categoria;
  document.getElementById("tip-del-dia").textContent = tip.texto;

  const hoy = new Date();
  const cumple = new Date(CONFIG.fechaCumple + "T00:00:00");
  const diasFaltantes = Math.max(0, Math.ceil((cumple - hoy) / (1000 * 60 * 60 * 24)));
  const kilosFaltantes = Math.max(0, (CONFIG.pesoInicial - CONFIG.pesoMeta).toFixed(1));
  document.getElementById("meta-info").textContent =
    `Faltan ${diasFaltantes} días para tu cumpleaños. Tu meta es bajar ${kilosFaltantes} kg de forma saludable, a tu ritmo.`;
}

// --- Pestaña Calorías ---
let entradasHoy = [];

function calcularTotalCalorias() {
  return entradasHoy.reduce((suma, e) => suma + e.calorias, 0);
}

function renderRegistro() {
  const total = calcularTotalCalorias();
  document.getElementById("total-calorias").textContent = `${total} kcal`;

  const porcentaje = Math.min(100, Math.round((total / CONFIG.metaCaloriasDiarias) * 100));
  document.getElementById("barra-progreso-fill").style.width = `${porcentaje}%`;
  document.getElementById("meta-texto").textContent = `Meta del día: ${CONFIG.metaCaloriasDiarias} kcal (${porcentaje}%)`;

  const lista = document.getElementById("lista-registro");
  const vacio = document.getElementById("registro-vacio");
  lista.innerHTML = "";

  if (entradasHoy.length === 0) {
    vacio.style.display = "block";
  } else {
    vacio.style.display = "none";
    entradasHoy.forEach((entrada, indice) => {
      const li = document.createElement("li");
      const cantidadTexto =
        entrada.unidad === "platos" ? `${entrada.cantidad} ${entrada.cantidad === 1 ? "plato" : "platos"}` : `${entrada.cantidad} g`;
      li.innerHTML = `
        <div class="info">
          <span>${entrada.alimento}</span>
          <small>${cantidadTexto} · ${entrada.hora}</small>
        </div>
        <span>${entrada.calorias} kcal</span>
      `;
      const btnEliminar = document.createElement("button");
      btnEliminar.className = "btn-eliminar";
      btnEliminar.textContent = "✕";
      btnEliminar.addEventListener("click", () => eliminarEntrada(indice));
      li.appendChild(btnEliminar);
      lista.appendChild(li);
    });
  }
}

async function eliminarEntrada(indice) {
  entradasHoy.splice(indice, 1);
  await guardarEntradasDeHoy(entradasHoy);
  renderRegistro();
}

function renderResultadosBusqueda(texto) {
  const contenedor = document.getElementById("resultados-busqueda");
  contenedor.innerHTML = "";
  if (!texto.trim()) return;

  const resultados = buscarAlimentos(texto);
  resultados.forEach((alimento) => {
    const li = document.createElement("li");
    const etiqueta = alimento.porPlato ? `${alimento.kcalPlato} kcal/plato` : `${alimento.kcal100} kcal/100g`;
    li.innerHTML = `<span>${alimento.nombre}</span><span class="texto-secundario">${etiqueta}</span>`;
    li.addEventListener("click", () => abrirModalPorcion(alimento));
    contenedor.appendChild(li);
  });
}

let alimentoSeleccionado = null;

function abrirModalPorcion(alimento) {
  alimentoSeleccionado = alimento;
  document.getElementById("modal-alimento-nombre").textContent = alimento.nombre;
  const input = document.getElementById("modal-gramos");
  const label = document.getElementById("modal-gramos-label");

  if (alimento.porPlato) {
    label.textContent = "¿Cuántos platos comiste?";
    input.min = "0.5";
    input.step = "0.5";
    input.value = "1";
    document.getElementById("modal-porcion-sugerida").textContent = alimento.platoTexto;
  } else {
    label.textContent = "Cantidad (gramos)";
    input.min = "1";
    input.step = "1";
    input.value = alimento.porcion;
    document.getElementById("modal-porcion-sugerida").textContent = `Porción común: ${alimento.porcionTexto} (~${alimento.porcion} g)`;
  }

  actualizarPreviewCalorias();
  document.getElementById("modal-porcion").classList.remove("oculto");
}

function cerrarModalPorcion() {
  document.getElementById("modal-porcion").classList.add("oculto");
  alimentoSeleccionado = null;
}

function actualizarPreviewCalorias() {
  if (!alimentoSeleccionado) return;
  const cantidad = parseFloat(document.getElementById("modal-gramos").value) || 0;
  const calorias = alimentoSeleccionado.porPlato
    ? calcularCaloriasPorPlato(alimentoSeleccionado, cantidad)
    : calcularCalorias(alimentoSeleccionado, cantidad);
  document.getElementById("modal-calorias-preview").textContent = `= ${calorias} kcal`;
}

async function confirmarAgregarAlimento() {
  if (!alimentoSeleccionado) return;
  const cantidad = parseFloat(document.getElementById("modal-gramos").value) || 0;
  if (cantidad <= 0) return;

  const esPorPlato = alimentoSeleccionado.porPlato;
  const calorias = esPorPlato
    ? calcularCaloriasPorPlato(alimentoSeleccionado, cantidad)
    : calcularCalorias(alimentoSeleccionado, cantidad);
  const hora = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });

  entradasHoy.push({
    alimento: alimentoSeleccionado.nombre,
    cantidad,
    unidad: esPorPlato ? "platos" : "gramos",
    calorias,
    hora
  });
  await guardarEntradasDeHoy(entradasHoy);
  renderRegistro();
  cerrarModalPorcion();
  document.getElementById("buscador-alimento").value = "";
  document.getElementById("resultados-busqueda").innerHTML = "";
}

function inicializarCalorias() {
  document.getElementById("buscador-alimento").addEventListener("input", (e) => {
    renderResultadosBusqueda(e.target.value);
  });
  document.getElementById("modal-gramos").addEventListener("input", actualizarPreviewCalorias);
  document.getElementById("modal-cancelar").addEventListener("click", cerrarModalPorcion);
  document.getElementById("modal-agregar").addEventListener("click", confirmarAgregarAlimento);
}

// --- Pestaña Consejos ---
function renderConsejosPorCategoria(categoriaId) {
  const contenedor = document.getElementById("lista-consejos");
  contenedor.innerHTML = "";
  const categoria = CATEGORIAS_CONSEJOS.find((c) => c.id === categoriaId);
  if (!categoria) return;

  categoria.consejos.forEach((texto) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<p>${texto}</p>`;
    contenedor.appendChild(div);
  });
}

function inicializarConsejos() {
  const chips = document.getElementById("chips-categorias");
  CATEGORIAS_CONSEJOS.forEach((categoria, indice) => {
    const chip = document.createElement("button");
    chip.className = "chip-categoria" + (indice === 0 ? " active" : "");
    chip.textContent = categoria.nombre;
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip-categoria").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderConsejosPorCategoria(categoria.id);
    });
    chips.appendChild(chip);
  });
  renderConsejosPorCategoria(CATEGORIAS_CONSEJOS[0].id);
}

// --- Inicio ---
async function iniciar() {
  inicializarTabs();
  renderTabHoy();
  inicializarCalorias();
  inicializarConsejos();

  entradasHoy = await obtenerEntradasDeHoy();
  renderRegistro();
}

document.addEventListener("DOMContentLoaded", iniciar);
