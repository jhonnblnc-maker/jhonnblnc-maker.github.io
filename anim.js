// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "FELIZ CUMPLEAÑOS , querida monita ", time: 2 },
  { text: "celebremos no solo tuvida , sino la gran persona que eres ", time: 5 },
  { text: "orgulloso de ti siempre cada dia", time: 8 },
  { text: "de la mujer fuerte y valiosa en la que te estas convirtiendo", time: 10 },
  { text: "quiero que sepas lo mucho que te quiero", time: 13 },
  { text: "Aunque a veces no lo diga , te llevo siempre preesente ", time: 16 },
  { text: "eres una bendicion en la vida de todas las personas que conoces", time: 19 },
  { text: "y agradezco a DIOS por tenerte en mi vida...", time: 21 },
  { text: "deseo que este año te traiga mucha alegria", time: 24 },
  { text: "que encuentres motivos para no dejaar de sonreir", time: 27 },
  { text: "y que tus sueños ya empiecen a cumplirse", time: 30 },
  { text: "tienes un gran corazon MONITA", time: 33 },
  { text: "jamas dudes de tu VALOR", time: 36 },
  { text: "ni de lo que eres capaz de lograr", time: 39 },
  { text: "yo estare apoyandote siempre", time: 42 },
  { text: "para esucharte o cuidaarte", time: 45 },
  { text: "por que eres tu y te quiero mucho", time: 48 },
  { text: "mas de lo que podrias imaginar", time: 50 },
  { text: "que DIOS siempre te acompañe en cada paso", time: 53 },
  { text: "que te llene de paz , fuerza y cuide de ti y todas las personas que estimas", time: 57 },
  { text: "HOY QUIERO QUE TODOS TE VEAN FELIZ", time: 60 },
  { text: "disfruta tu DIA al maximo", time: 62 },
  { text: "recuerda lo especial que eres para mi", time: 64 },
  { text: "gracias por ser la mejor", time: 66 },
  { text: "algun dia volveremos a vernos ", time: 68 },
  { text: "estoy seguro", time: 70 },
  { text: "FELIZ CUMPLEAÑOS, MONITA LINDA .", time: 72 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);