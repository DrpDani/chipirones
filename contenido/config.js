/* ==========================================================================
   CONFIGURACIÓN PRINCIPAL  ✏️  (este es el archivo que más vas a tocar)
   --------------------------------------------------------------------------
   - Todas las fechas se interpretan en hora de Canarias (Atlantic/Canary).
   - Formato de fecha:        "AAAA-MM-DD"          → "2026-12-24"
   - Formato de fecha y hora: "AAAA-MM-DD HH:MM"    → "2024-02-14 21:30"
   - Los textos van entre comillas. Si dentro necesitas comillas, usa « ».
   - No borres las comas del final de cada línea.
   ========================================================================== */

const CONFIG = {

  /* ---------- Vosotros ---------- */
  nombres: {
    ella: "Lucía",          // ← su nombre
    el: "Álex",             // ← tu nombre
    // Cómo aparecen juntos en la portada (puedes usar "&", "y", "+"...)
    separador: "&",
  },

  /* ---------- Fechas importantes ---------- */
  // Momento exacto en que empezasteis (para el contador en tiempo real)
  inicioRelacion: "2024-02-14 21:30",

  // Día en que le entregas el regalo: ese día se desbloquea la carta nº 1,
  // al día siguiente la nº 2, y así sucesivamente (a las 00:00 de Canarias).
  inicioRegalo: "2026-12-05",

  /* ---------- Textos generales ---------- */
  mensajes: {
    // Portada (pantalla de bienvenida)
    bienvenidaTitulo: "Para ti, que lo haces todo más bonito",
    bienvenidaTexto:
      "He guardado aquí pequeños trozos de nosotros. Algunos ya los conoces; otros irán apareciendo poco a poco, un día cada vez.",
    botonEntrar: "Entra en nuestra pequeña historia",
    // Lo que se ve las siguientes veces que entra (más breve)
    bienvenidaDeNuevo: "Qué bien que vuelvas",

    // Contador
    contadorTitulo: "Llevamos juntos",
    contadorFrase: "Y esto solo acaba de empezar",

    // Cartas
    cartasAntesDeEmpezar: "Tu primera carta todavía está en camino…",
    cartaDisponible: "Hoy te ha llegado una carta",
    cartaYaLeida: "Ya has abierto la carta de hoy",
    // Se muestra cuando ya se han abierto todas las cartas escritas
    sinCartas:
      "Se me han acabado las cartas escritas… pero no las cosas que quiero decirte. A partir de ahora, te las diré en persona. Te quiero.",

    // Pie de página
    pie: "Hecho a mano, línea a línea, para ti",
  },

  /* ---------- Música ---------- */
  // Nunca suena sola: solo cuando ella pulsa el botón de la nota musical.
  // Pon tus archivos .mp3 en assets/musica/ y añádelos aquí.
  musica: {
    activada: true,
    volumen: 0.5, // de 0 a 1
    canciones: [
      { titulo: "Caja de música", archivo: "assets/musica/caja-de-musica.mp3" },
      // { titulo: "Nuestra canción", archivo: "assets/musica/nuestra-cancion.mp3" },
    ],
  },

  /* ---------- Secretos (easter eggs) ---------- */
  // Hay 4 secretos escondidos por la página. Aquí decides qué dice cada uno.
  secretos: {
    corazonPie:  "Has pulsado 7 veces el corazón. Yo pensé en ti bastantes más veces hoy.",
    nombres:     "Si dices mi nombre cinco veces, aparezco. (Pruébalo en la vida real, funciona).",
    sello:       "Los sellos de cera son para cosas importantes. Por eso todas tus cartas llevan uno.",
    estrella:    "Encontraste la estrella escondida. Como yo te encontré a ti: sin buscarla y de casualidad.",
    // Mensaje cuando encuentra los 4
    todos:       "¡Los has encontrado todos! Te has ganado un abrazo largo. Canjeable cuando quieras, no caduca.",
  },

  /* ---------- Opciones avanzadas ---------- */
  opciones: {
    // true = muestra un selector de día para que TÚ puedas probar cómo se ven
    // las cartas y sorpresas futuras. ¡Ponlo en false antes de enviárselo!
    modoPrueba: false,
    zonaHoraria: "Atlantic/Canary",
  },
};
