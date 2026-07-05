/* =========================================================
   Para Liz — script compartido
   ========================================================= */

// ---------------------------------------------------------
// Pétalos de fondo (aparecen en todas las páginas)
// ---------------------------------------------------------
function crearPetalos(cantidad = 14){
  const contenedor = document.createElement("div");
  contenedor.className = "petalos";
  document.body.prepend(contenedor);

  for(let i = 0; i < cantidad; i++){
    const petalo = document.createElement("span");
    petalo.className = "petalo";

    const tamano = 10 + Math.random() * 14;
    const izquierda = Math.random() * 100;
    const duracionCaida = 10 + Math.random() * 12;
    const duracionGiro = 4 + Math.random() * 6;
    const demora = Math.random() * 12;

    petalo.style.width = `${tamano}px`;
    petalo.style.height = `${tamano}px`;
    petalo.style.left = `${izquierda}vw`;
    petalo.style.animationDuration = `${duracionCaida}s, ${duracionGiro}s`;
    petalo.style.animationDelay = `${-demora}s, ${-demora}s`;

    contenedor.appendChild(petalo);
  }
}
crearPetalos();

// ---------------------------------------------------------
// Navegar a otra página con una pequeña transición de salida
// ---------------------------------------------------------
function irA(destino){
  document.body.classList.add("salir");
  setTimeout(() => { window.location.href = destino; }, 420);
}

// ----------------------
// BOTÓN ABRIR SOBRE (index.html)
// ----------------------
const abrir = document.getElementById("abrir");
if (abrir){
  abrir.onclick = () => irA("carta.html");
}

// ----------------------
// BOTÓN NO / SÍ (pregunta.html)
// ----------------------
const botonNo = document.getElementById("no");
const botonSi = document.getElementById("si");

let escala = 1;
const ESCALA_MAXIMA = 1.6;

const frases = [
  "🙈 No",
  "🤨 ¿Segura?",
  "🥺 Piénsalo mejor",
  "😂 Casi, casi",
  "😜 Inténtalo otra vez",
  "❤️ Mejor dale al Sí",
  "🤭 No me atrapas",
  "😆 Sigue intentando",
  "🌹 Ese botón no es lo tuyo",
  "💫 El Sí te espera"
];
let indice = 0;

function moverBoton(){
  if (!botonNo) return;

  const margen = 16;
  const ancho = window.innerWidth - botonNo.offsetWidth - margen * 2;
  const alto = window.innerHeight - botonNo.offsetHeight - margen * 2;

  const x = margen + Math.random() * ancho;
  const y = margen + Math.random() * alto;

  botonNo.style.position = "fixed";
  botonNo.style.left = `${x}px`;
  botonNo.style.top = `${y}px`;

  indice++;
  botonNo.textContent = frases[indice % frases.length];

  escala = Math.min(escala + 0.08, ESCALA_MAXIMA);
  if (botonSi){
    botonSi.style.transform = `scale(${escala})`;
  }
}

if (botonNo){
  // computador
  botonNo.addEventListener("mouseenter", moverBoton);

  // celulares
  botonNo.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moverBoton();
  }, { passive:false });
}

if (botonSi){
  botonSi.addEventListener("click", () => irA("gracias.html"));
}

// ----------------------
// EFECTO MÁQUINA DE ESCRIBIR (carta.html)
// ----------------------
const texto = document.getElementById("texto");
const continuar = document.getElementById("continuar");

if (texto){
  const mensaje =
`Desde que te vi la primera vez, algo en ti me llamó la atención.

No sé si fue el brillo de tus ojos o lo hermoso de tu sonrisa.

Desde entonces surgió una duda en mí...`;

  let i = 0;
  texto.textContent = "";
  texto.classList.add("escribiendo");

  function escribir(){
    if (i < mensaje.length){
      texto.textContent += mensaje.charAt(i);
      i++;
      setTimeout(escribir, 32);
    } else {
      texto.classList.remove("escribiendo");
      if (continuar) continuar.style.display = "inline-block";
    }
  }

  // permite saltar la animación tocando el texto
  texto.addEventListener("click", () => {
    texto.textContent = mensaje;
    texto.classList.remove("escribiendo");
    i = mensaje.length;
    if (continuar) continuar.style.display = "inline-block";
  });

  setTimeout(escribir, 500);
}

if (continuar){
  continuar.onclick = () => irA("pregunta.html");
}
