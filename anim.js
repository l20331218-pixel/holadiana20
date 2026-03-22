// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Letras con tiempos ajustados
var lyricsData = [
  { text: "Ha!", time: 14 },
  { text: "Golden, golden, golden as I open my eyes", time: 28 },
  { text: "Hold it, focus, hopin, take me back to the light", time: 35 },
  { text: "I know you were way too bright for me", time: 42.5 },
  { text: "I'm hopeless, broken, so you wait for me in the sky", time: 47 },
  { text: "Browns my skin just right", time: 59.5 },

  { text: "You're so golden", time: 66.5 },
  { text: "You're so golden", time: 70 },
  { text: "I'm out of my head and I know that you're scared", time: 76.5 },
  { text: "because hearts get broken", time: 77.25 },
  { text: "I don't wanna be alone", time: 78.5 },
  { text: "I don't wanna be alone when it ends", time: 84.2 },
  { text: "Don't wanna let you know", time: 87.5 },
  { text: "I don't wanna be alone", time: 88.5 },

  { text: "But I, I can feel it take a hold", time: 94 },
  { text: "I can feel you take control", time: 96.5 },
  { text: "Of who I am and all I've ever known", time: 101 },
  { text: "Loving you's the antidote", time: 104.2 },

  { text: "Golden", time: 106.25 },
  { text: "You're so golden", time: 114.25 },
  { text: "I don't wanna be alone", time: 116.5 },
  { text: "You're so golden", time: 119.5 },
  { text: "You're so golden", time: 127 },

  { text: "I'm out of my head and I know that you're scared", time: 129.14 },
  { text: "because hearts get broken", time: 132.5 },

  { text: "And I know that you're scared because I'm so open", time: 160.5 },

  { text: "You're so golden", time: 168.5 },
  { text: "I don't wanna be alone", time: 171.5 },
  { text: "You're so golden", time: 174.35 },
  { text: "You're so golden", time: 178 },
  { text: "You're so golden", time: 182 },

  { text: "I'm out of my head and I know that you're scared", time: 184.25 },
  { text: "Because hearts get broken", time: 187.5 },
];

// Animar las letras
function updateLyrics() {
  var time = audio.currentTime;

  for (let i = 0; i < lyricsData.length; i++) {
    let current = lyricsData[i];
    let next = lyricsData[i + 1];

    // Mantiene tu lógica de inicio (+6)
    if (time >= current.time && time < current.time + 6) {

      var fadeInDuration = 0.3;
      var opacity = Math.min(1, (time - current.time) / fadeInDuration);

      lyrics.style.opacity = opacity;
      lyrics.innerHTML = current.text;

      return;
    }

    // Mantiene la línea hasta la siguiente
    if (next && time >= current.time + 6 && time < next.time) {
      lyrics.style.opacity = 1;
      lyrics.innerHTML = current.text;
      return;
    }
  }

  lyrics.style.opacity = 0;
  lyrics.innerHTML = "";
}

// Puedes dejar este (como lo tenías)
setInterval(updateLyrics, 1000);

//funcion titulo
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 216000);