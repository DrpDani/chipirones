/* ==========================================================================
   SORPRESAS Y FECHAS ESPECIALES  ✏️
   --------------------------------------------------------------------------
   Cada regalo aparece cerrado con un candado y se abre solo a partir de su
   fecha (00:00, hora de Canarias).
   - Campos comunes:
       titulo  → nombre del regalo.
       fecha   → "AAAA-MM-DD", día en que se desbloquea.
       icono   → un emoji para el paquete.
       pista   → (opcional) texto que se ve mientras está cerrado.
       tipo    → "carta", "foto", "video" o "sorpresa".
   - Según el tipo:
       carta    → texto
       foto     → foto, texto (opcional, como pie de foto)
       video    → video: puede ser un archivo ("assets/videos/nuestro.mp4")
                  o un enlace de YouTube con formato EMBED:
                  "https://www.youtube.com/embed/CODIGO"
                  texto (opcional)
       sorpresa → texto (p. ej. un vale, un plan, una pista para buscar algo
                  en casa). Al abrirla llueven corazones.
   ========================================================================== */

const SORPRESAS = [
  {
    titulo: "Un regalo por abrir esto",
    fecha: "2026-12-05",
    icono: "🎁",
    tipo: "sorpresa",
    pista: "Para el primer día",
    texto: "Vale por un desayuno en la cama, con zumo recién exprimido y sin prisas. Válido cualquier domingo.",
  },
  {
    titulo: "Nochebuena",
    fecha: "2026-12-24",
    icono: "🎄",
    tipo: "carta",
    pista: "Se abre en Nochebuena",
    texto: `Feliz Nochebuena, mi amor.

Este año el mejor regalo ya lo tengo. Pero mira debajo del árbol, por si acaso.`,
  },
  {
    titulo: "Para empezar el año",
    fecha: "2027-01-01",
    icono: "🥂",
    tipo: "foto",
    pista: "Ábrelo en Año Nuevo",
    foto: "assets/fotos/foto-07.jpg",
    texto: "Que este año tenga más noches como esta.",
  },
  {
    titulo: "Un vídeo para ti",
    fecha: "2027-01-06",
    icono: "🎬",
    tipo: "video",
    pista: "Los Reyes también traen cosas",
    video: "", // ← pon aquí la ruta o el enlace "embed" de YouTube
    texto: "Lo grabé pensando en ti.",
  },
  {
    titulo: "Tres años",
    fecha: "2027-02-14",
    icono: "💝",
    tipo: "carta",
    pista: "Nuestro aniversario",
    texto: `Tres años.

Y si me preguntas, todavía me parece que fue ayer cuando me pillaste fingiendo haber leído aquel libro.`,
  },
];
