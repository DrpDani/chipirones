/* ==========================================================================
   GALERÍA DE RECUERDOS (álbum Polaroid)  ✏️
   --------------------------------------------------------------------------
   - Copia tus fotos en la carpeta assets/fotos/ y escribe aquí su ruta.
   - Consejo: fotos verticales u horizontales valen; se recortan solas.
     Para que la página cargue rápido, que pesen menos de ~500 KB
     (puedes comprimirlas gratis en https://squoosh.app).
   - Campos:
       foto         → ruta de la imagen.
       titulo       → lo que se escribe "a mano" bajo la Polaroid.
       descripcion  → texto que aparece al ampliarla.
       fecha        → (opcional) "AAAA-MM-DD".
   ========================================================================== */

const GALERIA = [
  { foto: "assets/fotos/foto-01.jpg", titulo: "Nuestra playa", fecha: "2024-07-14",
    descripcion: "El día que te empeñaste en que el agua no estaba fría. Estaba helada." },
  { foto: "assets/fotos/foto-02.jpg", titulo: "El primer café", fecha: "2023-11-18",
    descripcion: "Pediste lo mismo que yo para no pensar. Ahora lo pides siempre." },
  { foto: "assets/fotos/foto-03.jpg", titulo: "Arriba del todo", fecha: "2024-09-01",
    descripcion: "Mereció la pena cada minuto de frío." },
  { foto: "assets/fotos/foto-04.jpg", titulo: "Atardecer naranja", fecha: "2024-02-14",
    descripcion: "El cielo se puso de acuerdo con nosotros." },
  { foto: "assets/fotos/foto-05.jpg", titulo: "Cena con velas", fecha: "2025-02-14",
    descripcion: "Casi quemo el mantel. Casi." },
  { foto: "assets/fotos/foto-06.jpg", titulo: "Picnic improvisado", fecha: "2025-05-03",
    descripcion: "Sin plan, sin sombra y con demasiadas fresas. Perfecto." },
  { foto: "assets/fotos/foto-07.jpg", titulo: "Once (o trece)", fecha: "2025-08-10",
    descripcion: "Las estrellas fugaces que seguimos discutiendo." },
  { foto: "assets/fotos/foto-08.jpg", titulo: "Bajo la lluvia", fecha: "2025-11-22",
    descripcion: "Un paraguas para dos y ninguna prisa por llegar." },
  { foto: "assets/fotos/foto-09.jpg", titulo: "Maleta de más", fecha: "2024-06-22",
    descripcion: "Fuimos con una y volvimos con dos. Clásico." },
];
