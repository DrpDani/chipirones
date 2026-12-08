/* ==========================================================================
   CARTAS DIARIAS  ✏️
   --------------------------------------------------------------------------
   - La primera carta de la lista se abre el día "inicioRegalo" (config.js),
     la segunda al día siguiente, etc. El orden de la lista ES el calendario.
   - Puedes añadir tantas como quieras: copia un bloque { ... }, pégalo al
     final y cambia el texto. No olvides la coma entre bloques.
   - Para separar párrafos, deja una línea en blanco dentro del texto
     (usa las comillas invertidas ` ` como en los ejemplos).
   - Campos:
       titulo  → aparece arriba de la carta y en el archivo de recuerdos.
       texto   → el contenido.
       firma   → (opcional) cómo firmas esa carta.
       tipo    → (opcional) "amor", "recuerdo", "broma" o "promesa".
                 Solo cambia el pequeño adorno de la carta.
       foto    → (opcional) ruta a una foto que se muestra dentro.
   ========================================================================== */

const CARTAS = [
  {
    titulo: "La primera de muchas",
    tipo: "amor",
    texto: `Si estás leyendo esto, es que has abierto tu primer sobre. Bienvenida.

Llevo días pensando cómo darte algo que no se acabe en cuanto lo desenvuelves. Y se me ocurrió esto: un rincón que crece un poquito cada día, como lo nuestro.

Mañana habrá otra carta. Y pasado, otra. No hagas trampas (sé que lo estás pensando).`,
    firma: "Tuyo, desde el primer café",
  },
  {
    titulo: "Lo que vi aquel día",
    tipo: "recuerdo",
    texto: `¿Te acuerdas de lo primero que me dijiste? Yo sí. Fue algo completamente normal, nada especial… y aun así me pasé el resto de la tarde repitiéndolo en la cabeza.

Ahí ya debí sospechar que estaba perdido.`,
  },
  {
    titulo: "Aviso importante",
    tipo: "broma",
    texto: `Por la presente se comunica que la señorita destinataria de esta carta sigue debiéndome la mitad de aquella pizza.

No lo olvido. No lo perdono. Pero te quiero igual.`,
    firma: "El departamento de reclamaciones",
  },
  {
    titulo: "Una lista corta",
    tipo: "amor",
    texto: `Cosas que me gustan de ti, versión resumida:

Cómo te ríes antes de terminar de contar algo gracioso. Que siempre sepas qué canción poner. Que me mires cuando crees que no me doy cuenta (me doy cuenta).

La versión completa no cabe en un sobre.`,
  },
  {
    titulo: "El Teide",
    tipo: "recuerdo",
    foto: "assets/fotos/foto-03.jpg",
    texto: `Hacía un frío horrible, se nos olvidó la chaqueta buena y llegamos tarde al atardecer.

Y aun así es de mis días favoritos. Creo que es porque contigo hasta lo que sale mal sale bien.`,
  },
  {
    titulo: "Una promesa pequeña",
    tipo: "promesa",
    texto: `Prometo dejarte el lado bueno del sofá al menos tres veces por semana.

Prometo aprender a doblar las sábanas bien (algún día).

Y prometo, sobre todo, seguir eligiéndote. Todos los días. También los grises.`,
  },
  {
    titulo: "Para un día cualquiera",
    tipo: "amor",
    texto: `Puede que hoy sea un día normal. Puede que estés cansada, o con prisa, o pensando en mil cosas.

Solo quería recordarte que en algún sitio hay alguien que sonríe como un tonto cuando le llega un mensaje tuyo.`,
  },
  {
    titulo: "Nuestra palabra",
    tipo: "broma",
    texto: `Aquí iría nuestra broma interna. Ya sabes cuál.

(Nota para ti: sustituye este texto por esa frase que solo entendéis vosotros dos 😉)`,
  },
  {
    titulo: "Lo que todavía no hemos hecho",
    tipo: "promesa",
    texto: `Tengo una lista mental de cosas pendientes contigo: un viaje sin planear, aprender a cocinar algo difícil, ver amanecer a propósito y no por accidente.

No hay prisa. Tenemos tiempo. Eso es lo mejor.`,
  },
  {
    titulo: "Gracias",
    tipo: "amor",
    texto: `Por la paciencia. Por las risas. Por quedarte.

Gracias por ser exactamente tú.`,
    firma: "Siempre tuyo",
  },
];
