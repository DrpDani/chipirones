# 💌 Nuestra pequeña historia

Una web-regalo personal que crece un poquito cada día: cartas diarias, vuestra historia, un álbum, minijuegos y sorpresas con fecha.
Está hecha con HTML, CSS y JavaScript sin dependencias ni servidores, y lista para publicarse gratis en GitHub Pages.

---

## 📁 Estructura

```
nuestro-regalo/
├── index.html              ← estructura de la página (no hace falta tocarla)
├── contenido/              ← ✏️ AQUÍ VA TODO LO PERSONAL
│   ├── config.js           ← nombres, fechas, textos, música, secretos, modo prueba
│   ├── cartas.js           ← cartas diarias
│   ├── historia.js         ← momentos de la línea temporal
│   ├── galeria.js          ← fotos del álbum
│   ├── juegos.js           ← preguntas del cuestionario, fotos de memoria y puzle
│   └── sorpresas.js        ← regalos que se desbloquean en fechas concretas
├── css/estilos.css         ← diseño (colores y tipografías arriba del todo, en :root)
├── js/                     ← lógica (no hace falta tocarla)
├── assets/
│   ├── fotos/              ← tus fotos (ahora hay 9 ilustraciones de ejemplo)
│   ├── musica/             ← tus canciones .mp3 (incluye una melodía original de caja de música)
│   └── fuentes/            ← tipografías incluidas (funcionan sin conexión)
├── manifest.webmanifest    ← permite "Añadir a pantalla de inicio" en el móvil
└── .nojekyll               ← necesario para GitHub Pages
```

Diseño (`css/`), lógica (`js/`) y contenido (`contenido/`) están separados: para personalizar, en principio **solo tocas `contenido/` y `assets/`**.

---

## ▶️ Verlo en tu ordenador

**Opción rápida:** haz doble clic en `index.html`. Funciona directamente en el navegador.

**Opción recomendada** (más parecida a cómo se verá publicada): abre una terminal dentro de la carpeta y ejecuta

```bash
python3 -m http.server 8000
```

y entra en <http://localhost:8000>. (Con VS Code también sirve la extensión *Live Server*.)

Para ver cómo queda en móvil desde el ordenador: en Chrome pulsa `F12` y luego el icono del móvil (Ctrl+Shift+M).

---

## ✏️ Personalizarlo

Todos los archivos de `contenido/` llevan instrucciones dentro. Lo más importante:

| Qué | Dónde |
|---|---|
| Vuestros nombres | `config.js` → `nombres` |
| Inicio de la relación (contador) | `config.js` → `inicioRelacion: "AAAA-MM-DD HH:MM"` |
| Día de entrega del regalo (carta nº 1) | `config.js` → `inicioRegalo: "AAAA-MM-DD"` |
| Textos de portada, contador y fin de cartas | `config.js` → `mensajes` |
| Cartas | `cartas.js` (el orden de la lista es el calendario) |
| Momentos de vuestra historia | `historia.js` (se ordenan solos por fecha) |
| Fotos del álbum | `galeria.js` + archivos en `assets/fotos/` |
| Preguntas, memoria y puzle | `juegos.js` |
| Regalos con fecha | `sorpresas.js` |
| Música | `config.js` → `musica` + archivos en `assets/musica/` |
| Textos de los 4 secretos | `config.js` → `secretos` |

**Reglas para no romper nada:**
- Los textos van entre comillas `"..."`. Si un texto tiene varias líneas o párrafos, usa comillas invertidas `` `...` `` (como en los ejemplos de `cartas.js`), y deja una línea en blanco entre párrafos.
- Cada bloque `{ ... }` termina con una coma.
- Si se te olvida una coma o unas comillas, la página te muestra arriba un aviso naranja diciendo **en qué archivo y en qué línea** está el error. El resto sigue funcionando.

**Fotos:** cópialas en `assets/fotos/` y pon su ruta (`"assets/fotos/playa.jpg"`). Ojo con mayúsculas y minúsculas: en GitHub Pages `Foto.JPG` y `foto.jpg` **no** son lo mismo. Para que cargue rápido en el móvil, procura que cada foto pese menos de unos 500 KB (puedes comprimirlas gratis en <https://squoosh.app>).

**Música:** pon tu `.mp3` en `assets/musica/` y añádelo a la lista en `config.js`. La música nunca suena sola: solo cuando ella pulsa la nota musical de arriba a la derecha.

**Vídeos de las sorpresas:** usa un archivo propio (`"assets/videos/nuestro.mp4"`, idealmente de pocos MB) o un enlace de YouTube con formato *embed*: `https://www.youtube.com/embed/CODIGO` (en YouTube: Compartir → Insertar).

---

## 🧪 Modo prueba (solo para ti)

En `config.js` → `opciones.modoPrueba: true` aparece arriba una barra para **simular otro día** (−1 día / +1 día), así puedes ver cómo se ven las cartas y las sorpresas futuras, el mensaje de cartas agotadas, etc. También tiene un botón para borrar el progreso guardado en ese dispositivo.

⚠️ **Ponlo en `false` antes de enviárselo.**

---

## 🌍 Publicarlo gratis en GitHub Pages

1. Créate una cuenta en <https://github.com> si no la tienes.
2. Pulsa **New repository**. Ponle un nombre discreto (p. ej. `nuestra-historia`), déjalo en **Public** (GitHub Pages gratis requiere repositorio público) y crea el repositorio.
3. En el repositorio, pulsa **Add file → Upload files** y arrastra **el contenido** de la carpeta `nuestro-regalo` (no la carpeta en sí: `index.html` tiene que quedar en la raíz). Pulsa **Commit changes**.
   - Si arrastras desde el navegador, el archivo oculto `.nojekyll` a veces no se sube. No pasa nada grave, pero puedes crearlo con **Add file → Create new file**, nombre `.nojekyll`, vacío.
4. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y pulsa **Save**.
5. En uno o dos minutos tendrás la web en `https://TU-USUARIO.github.io/nuestra-historia/`.

**Para actualizarla** (añadir cartas, fotos…): entra en el archivo en GitHub, pulsa el lápiz ✏️, edita y **Commit changes**. En un par de minutos se actualiza. Si en su móvil no ve el cambio, que recargue la página.

**Consejo:** cuando la abra en el móvil, puede usar *Compartir → Añadir a pantalla de inicio* y tendrá un icono con un corazón como si fuera una app.

---

## 🔒 Sobre la privacidad (léelo)

- Las cartas futuras no se pueden abrir **desde la interfaz** antes de su día, y la página nunca las muestra. Pero todo el contenido está en los archivos `.js`, así que **alguien que mire el código fuente o el repositorio podría leerlo**. Esto es una forma bonita de dosificar sorpresas, **no un sistema de seguridad**.
- `localStorage` solo guarda en *su* dispositivo qué cartas ha abierto, los récords y los secretos encontrados. Tampoco es seguridad: si cambia de móvil o borra los datos del navegador, el progreso empieza de cero (las cartas siguen ahí, simplemente aparecen como "sin abrir").
- En GitHub Pages gratis el repositorio es **público**. No pongas nada que no quieras que pueda ver alguien que encuentre el enlace o tu perfil de GitHub. La página incluye `noindex` para que Google no la muestre en búsquedas, pero eso no la hace privada.
- La fecha del dispositivo cuenta: si alguien cambia la hora del móvil, podría adelantar cartas. Es parte del juego de confianza 🙂

---

## 🥚 Secretos escondidos

Hay 4 (el pie de página va diciendo cuántos lleva encontrados):

1. Pulsar **7 veces** el corazón del pie de página.
2. Pulsar **5 veces** las iniciales de arriba a la izquierda.
3. **Mantener pulsado** el sello de cera del sobre.
4. Una **estrellita** muy discreta junto al título del álbum.

Extra en ordenador: escribir `tequiero` con el teclado en cualquier momento.

---

## ⏰ Cómo funciona el calendario

- Todo usa la hora de **Canarias** (`Atlantic/Canary`), con el horario de verano incluido.
- El día `inicioRegalo` se desbloquea la carta nº 1; cada medianoche (00:00 en Canarias), la siguiente. Si la página está abierta a medianoche, la carta nueva aparece sola.
- Si un día no entra, no pierde nada: las cartas pasadas quedan en el **Archivo de recuerdos** como "sin abrir".
- Cuando se acaban las cartas, aparece el mensaje `sinCartas` de `config.js`. Puedes seguir añadiendo cartas al final de `cartas.js` cuando quieras y aparecerán en su día correspondiente.

---

Tipografías: Parisienne, Cormorant Garamond, Caveat y Jost (licencia SIL Open Font License), incluidas en `assets/fuentes/`. La melodía de ejemplo es original y de uso libre.
