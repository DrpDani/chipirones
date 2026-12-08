/* ==========================================================================
   Minijuegos: cuestionario, memoria y puzle. Progreso en localStorage.
   ========================================================================== */
'use strict';

const Juegos = (function () {
  const { datos, el, $, guardado } = U;
  const J = datos.juegos;

  /* ======================= Selector ======================= */
  let selectorListo = false;
  function iniciarSelector() {
    if (selectorListo) return;
    selectorListo = true;
    U.$$('#selector-juego [role="tab"]').forEach(b => b.addEventListener('click', () => {
      U.$$('#selector-juego [role="tab"]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
      U.$$('.juego').forEach(p => { p.hidden = p.dataset.panel !== b.dataset.juego; });
      guardado.set('juegoActivo', b.dataset.juego);
    }));
    const activo = guardado.get('juegoActivo', 'cuestionario');
    const b = $('#selector-juego [data-juego="' + activo + '"]');
    if (b) b.click();
  }

  /* ======================= Cuestionario ======================= */
  function cuestionario() {
    const q = J.cuestionario || {};
    const caja = $('#juego-cuestionario');
    const preguntas = (q.preguntas || []).filter(p => p && Array.isArray(p.opciones) && p.opciones.length);
    caja.innerHTML = '';
    if (!preguntas.length) { caja.appendChild(el('p', { class: 'nota', text: 'Añade preguntas en contenido/juegos.js' })); return; }

    const mejor = guardado.get('quizMejor', null);
    caja.append(
      el('h3', { class: 'juego-titulo', text: q.titulo || '¿Cuánto sabes de nosotros?' }),
      el('p', { class: 'juego-sub', text: preguntas.length + ' preguntas' + (mejor !== null ? ' · Tu mejor resultado: ' + mejor + '/' + preguntas.length : '') }),
      el('button', { class: 'boton-principal pequeno', text: mejor === null ? 'Empezar' : 'Jugar otra vez', onclick: () => jugar() }));

    function jugar() {
      let n = 0, aciertos = 0;
      const orden = U.barajar(preguntas);
      pregunta();

      function pregunta() {
        const p = orden[n];
        const ops = U.barajar(p.opciones.map((t, i) => ({ t, ok: i === p.correcta })));
        caja.innerHTML = '';
        const feedback = el('p', { class: 'quiz-feedback', 'aria-live': 'polite' });
        const siguiente = el('button', { class: 'boton-principal pequeno', hidden: true,
          text: n < orden.length - 1 ? 'Siguiente' : 'Ver resultado', onclick: () => { n++; n < orden.length ? pregunta() : final(); } });
        const lista = el('div', { class: 'quiz-opciones' });
        ops.forEach(o => {
          const b = el('button', { class: 'quiz-opcion', text: o.t });
          b.addEventListener('click', () => {
            U.$$('.quiz-opcion', lista).forEach(x => { x.disabled = true; });
            ops.forEach((oo, k) => { if (oo.ok) lista.children[k].classList.add('correcta'); });
            if (o.ok) {
              aciertos++;
              const [x, y] = U.centroDe(b);
              U.estallido(x, y, 10);
              feedback.textContent = p.acierto || '¡Correcto!';
              feedback.className = 'quiz-feedback bien';
            } else {
              b.classList.add('incorrecta');
              feedback.textContent = p.fallo || 'Casi…';
              feedback.className = 'quiz-feedback mal';
            }
            siguiente.hidden = false;
          });
          lista.appendChild(b);
        });
        caja.append(
          el('div', { class: 'quiz-progreso' }, el('span', { style: 'width:' + (n / orden.length * 100) + '%' })),
          el('p', { class: 'juego-sub', text: 'Pregunta ' + (n + 1) + ' de ' + orden.length }),
          el('h3', { class: 'quiz-pregunta', text: p.pregunta }),
          lista, feedback, siguiente);
      }

      function final() {
        const total = orden.length;
        const prev = guardado.get('quizMejor', null);
        if (prev === null || aciertos > prev) guardado.set('quizMejor', aciertos);
        const msg = aciertos === total ? q.finalPerfecto : aciertos >= total * 0.6 ? q.finalBien : q.finalRegular;
        if (aciertos === total) U.lluvia(40);
        caja.innerHTML = '';
        caja.append(
          el('p', { class: 'juego-resultado' }, el('strong', { text: aciertos }), ' / ' + total),
          el('p', { class: 'juego-mensaje', text: msg || '¡Gracias por jugar!' }),
          el('button', { class: 'boton-principal pequeno', text: 'Jugar otra vez', onclick: () => jugar() }));
      }
    }
  }

  /* ======================= Memoria ======================= */
  function memoria() {
    const m = J.memoria || {};
    const caja = $('#juego-memoria');
    const fotos = (m.fotos || []).slice(0, 8);
    caja.innerHTML = '';
    if (fotos.length < 2) { caja.appendChild(el('p', { class: 'nota', text: 'Añade al menos 2 fotos en contenido/juegos.js' })); return; }

    const mejor = guardado.get('memoriaMejor', null);
    const movTxt = el('span', { text: '0' });
    caja.append(
      el('h3', { class: 'juego-titulo', text: m.titulo || 'Juego de memoria' }),
      el('p', { class: 'juego-sub' }, 'Movimientos: ', movTxt, mejor !== null ? ' · Récord: ' + mejor : ''));

    const tablero = el('div', { class: 'memoria-tablero' + (fotos.length * 2 > 12 ? ' grande' : '') });
    const cartas = U.barajar(fotos.concat(fotos).map((f, k) => ({ f, par: k % fotos.length })));
    let vueltas = [], bloqueo = false, movimientos = 0, parejas = 0;

    cartas.forEach(c => {
      const b = el('button', { class: 'memoria-carta', 'aria-label': 'Carta boca abajo' },
        el('span', { class: 'memoria-dentro' },
          el('span', { class: 'memoria-dorso', 'aria-hidden': 'true', text: '♥' }),
          el('span', { class: 'memoria-cara' }, U.imagen(c.f, ''))));
      b.addEventListener('click', () => {
        if (bloqueo || b.classList.contains('girada') || b.classList.contains('hecha')) return;
        b.classList.add('girada');
        b.setAttribute('aria-label', 'Carta descubierta');
        vueltas.push({ b, c });
        if (vueltas.length < 2) return;
        movimientos++;
        movTxt.textContent = movimientos;
        const [a, z] = vueltas;
        if (a.c.par === z.c.par) {
          a.b.classList.add('hecha'); z.b.classList.add('hecha');
          const [x, y] = U.centroDe(z.b); U.estallido(x, y, 8);
          vueltas = [];
          parejas++;
          if (parejas === fotos.length) ganar();
        } else {
          bloqueo = true;
          setTimeout(() => {
            a.b.classList.remove('girada'); z.b.classList.remove('girada');
            a.b.setAttribute('aria-label', 'Carta boca abajo'); z.b.setAttribute('aria-label', 'Carta boca abajo');
            vueltas = []; bloqueo = false;
          }, 900);
        }
      });
      tablero.appendChild(b);
    });
    caja.appendChild(tablero);
    caja.appendChild(el('button', { class: 'boton-suave', text: 'Barajar de nuevo', onclick: memoria }));

    function ganar() {
      const prev = guardado.get('memoriaMejor', null);
      if (prev === null || movimientos < prev) guardado.set('memoriaMejor', movimientos);
      guardado.set('memoriaCompletada', true);
      setTimeout(() => {
        U.lluvia(35);
        U.modal(el('div', { class: 'juego-victoria' },
          el('p', { class: 'juego-resultado' }, el('strong', { text: movimientos }), ' movimientos'),
          el('p', { class: 'juego-mensaje', text: m.mensajeVictoria || '¡Lo conseguiste!' })),
          { clase: 'modal-pequeno', titulo: '¡Victoria!', alCerrar: memoria });
      }, 500);
    }
  }

  /* ======================= Puzle ======================= */
  function puzle() {
    const p = J.puzle || {};
    const caja = $('#juego-puzle');
    caja.innerHTML = '';
    if (!p.foto) { caja.appendChild(el('p', { class: 'nota', text: 'Elige una foto para el puzle en contenido/juegos.js' })); return; }
    const n = Math.max(2, Math.min(5, parseInt(p.tamano, 10) || 3));
    const completado = guardado.get('puzleCompletado', false);

    caja.append(
      el('h3', { class: 'juego-titulo', text: p.titulo || 'Puzle' }),
      el('p', { class: 'juego-sub', text: 'Toca dos piezas para intercambiarlas' + (completado ? ' · ¡Ya lo resolviste una vez!' : '') }));

    const tablero = el('div', { class: 'puzle-tablero', style: '--n:' + n });
    const final = el('div', { class: 'puzle-final' }, U.imagen(p.foto, ''));
    const marco = el('div', { class: 'puzle-marco' }, tablero, final);
    const mensaje = el('p', { class: 'juego-mensaje puzle-mensaje', hidden: true, text: p.mensaje || '' });
    caja.append(marco, mensaje);

    const img = new Image();
    img.onerror = () => { tablero.replaceWith(el('p', { class: 'nota', text: 'No se encontró la foto del puzle: ' + p.foto })); };
    img.onload = () => montar(img.naturalWidth, img.naturalHeight);
    img.src = p.foto;

    function montar(w, h) {
      const s = Math.min(w, h);
      const cx = (w - s) / 2, cy = (h - s) / 2;
      const bw = n * w / s, bh = n * h / s;   // tamaño del fondo respecto a una pieza
      const total = n * n;
      let orden;
      do { orden = U.barajar([...Array(total).keys()]); } while (orden.every((v, k) => v === k));
      let sel = null;

      function pos(k) {
        const c = k % n, r = Math.floor(k / n);
        const px = bw === 1 ? 0 : (cx * n / s + c) / (bw - 1) * 100;
        const py = bh === 1 ? 0 : (cy * n / s + r) / (bh - 1) * 100;
        return px + '% ' + py + '%';
      }
      function pintar() {
        tablero.innerHTML = '';
        orden.forEach((pieza, k) => {
          const b = el('button', { class: 'puzle-pieza' + (pieza === k ? ' en-sitio' : '') + (sel === k ? ' elegida' : ''),
            'aria-label': 'Pieza ' + (k + 1),
            style: 'background-image:url("' + p.foto + '");background-size:' + (bw * 100) + '% ' + (bh * 100) + '%;background-position:' + pos(pieza) });
          b.addEventListener('click', () => tocar(k));
          tablero.appendChild(b);
        });
      }
      function tocar(k) {
        if (sel === null) { sel = k; pintar(); return; }
        if (sel !== k) { [orden[sel], orden[k]] = [orden[k], orden[sel]]; }
        sel = null;
        pintar();
        if (orden.every((v, i) => v === i)) resuelto();
      }
      function resuelto() {
        guardado.set('puzleCompletado', true);
        marco.classList.add('resuelto');
        mensaje.hidden = false;
        setTimeout(() => U.lluvia(40), 400);
        caja.appendChild(el('button', { class: 'boton-suave', text: 'Volver a jugar', onclick: puzle }));
      }
      pintar();
    }
  }

  function render() { iniciarSelector(); cuestionario(); memoria(); puzle(); }
  return { render };
})();
