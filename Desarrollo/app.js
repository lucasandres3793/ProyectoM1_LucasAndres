// --- Selectores del DOM ---
const btnGenerar = document.getElementById("btnGenerar");
const selectTamano = document.getElementById("tamano");
const contenedorPaleta = document.getElementById("paleta");
const toast = document.getElementById("toast");

// --- Generar color HEX aleatorio ---
function generarColorHex() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}

// --- Generar color HSL aleatorio ---
function generarColorHSL() {
  const h = Math.floor(Math.random() * 360);
  const s = Math.floor(Math.random() * 40) + 40; // 40-80%
  const l = Math.floor(Math.random() * 30) + 35; // 35-65%
  return `hsl(${h}, ${s}%, ${l}%)`;
}

// --- Mostrar toast de feedback ---
function mostrarToast(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add("visible");
  setTimeout(() => toast.classList.remove("visible"), 2000);
}

// --- Renderizar paleta en el DOM ---
function renderizarPaleta(colores) {
  contenedorPaleta.innerHTML = "";
  colores.forEach(color => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-color");
    tarjeta.style.backgroundColor = color.hsl;

    const codigoHex = document.createElement("p");
    codigoHex.textContent = color.hex;
    codigoHex.classList.add("codigo-hex");

    tarjeta.appendChild(codigoHex);
    contenedorPaleta.appendChild(tarjeta);
  });
}

// --- Evento principal ---
btnGenerar.addEventListener("click", function () {
  const cantidad = parseInt(selectTamano.value);
  const colores = [];

  for (let i = 0; i < cantidad; i++) {
    colores.push({
      hex: generarColorHex(),
      hsl: generarColorHSL()
    });
  }

  renderizarPaleta(colores);
  mostrarToast("¡Paleta generada!");
  console.log("Paleta generada:", colores);
});