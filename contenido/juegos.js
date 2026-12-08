/* ==========================================================================
   MINIJUEGOS  ✏️
   ========================================================================== */

const JUEGOS = {

  /* ---------- ¿Cuánto sabes de nosotros? ---------- */
  // correcta → posición de la respuesta buena, empezando a contar en 0
  //            (0 = primera opción, 1 = segunda, 2 = tercera, 3 = cuarta).
  // Las opciones se barajan solas al jugar.
  cuestionario: {
    titulo: "¿Cuánto sabes de nosotros?",
    preguntas: [
      {
        pregunta: "¿Dónde nos conocimos?",
        opciones: ["En una fiesta", "En la universidad", "En el súper", "Por una app"],
        correcta: 0,
        acierto: "¡Exacto! Y casi no voy…",
        fallo: "Nope. Fue en aquella fiesta a la que casi no voy.",
      },
      {
        pregunta: "¿Qué pedimos en nuestra primera cita?",
        opciones: ["Dos cervezas", "Dos cafés iguales", "Un batido para compartir", "Agua, por nervios"],
        correcta: 1,
        acierto: "Dos cafés iguales. Y desde entonces, siempre.",
        fallo: "Casi… fueron dos cafés iguales (pediste lo mismo que yo).",
      },
      {
        pregunta: "¿Cuántas estrellas fugaces contamos aquella noche?",
        opciones: ["Siete", "Once", "Trece", "Depende de a quién preguntes"],
        correcta: 3,
        acierto: "¡Correcto! Yo digo once, tú dices trece. Empate técnico.",
        fallo: "La respuesta correcta es: depende de a quién preguntes 😄",
      },
      {
        pregunta: "¿Qué es lo que más me gusta de ti?",
        opciones: ["Tu risa", "Tu forma de mirar", "Que me aguantes", "Todas son correctas"],
        correcta: 3,
        acierto: "Pregunta trampa superada. Todas, obviamente.",
        fallo: "Era una pregunta trampa: la respuesta es «todas».",
      },
      {
        pregunta: "¿Qué nos pasó en el primer viaje?",
        opciones: ["Perdimos el tren", "Nos perdimos en el bosque", "Llovió todo el rato", "Nada, fue perfecto"],
        correcta: 0,
        acierto: "¡Sí! Y gracias a eso encontramos aquel restaurante.",
        fallo: "Perdimos el tren… pero encontramos aquel restaurante.",
      },
    ],
    // Mensaje final según el resultado
    finalPerfecto: "¡Pleno! Nos conoces mejor que nadie. Te mereces un premio (pídemelo).",
    finalBien: "¡Muy bien! Casi perfecto. Tendremos que crear más recuerdos para practicar.",
    finalRegular: "Bueno… esto se arregla con una cita para repasar. ¿Este finde?",
  },

  /* ---------- Juego de memoria ---------- */
  // Pon 6 fotos (se duplican solas para formar 12 cartas).
  memoria: {
    titulo: "Juego de memoria",
    fotos: [
      "assets/fotos/foto-01.jpg",
      "assets/fotos/foto-02.jpg",
      "assets/fotos/foto-03.jpg",
      "assets/fotos/foto-05.jpg",
      "assets/fotos/foto-07.jpg",
      "assets/fotos/foto-09.jpg",
    ],
    mensajeVictoria: "¡Todas las parejas encontradas! Como nosotros: hechos para estar juntos.",
  },

  /* ---------- Puzle ---------- */
  // Mejor una foto cuadrada o casi cuadrada.
  puzle: {
    titulo: "Puzle de una foto",
    foto: "assets/fotos/foto-04.jpg",
    tamano: 3, // 3 = 3×3 piezas (fácil), 4 = 4×4 (más difícil)
    mensaje: "Pieza a pieza, como lo nuestro. Esta foto es de nuestro primer 14 de febrero.",
  },
};
