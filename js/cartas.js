/* ==========================================================================
   Cartas diarias: sobre animado, lector de cartas y archivo de recuerdos.
   Las cartas futuras nunca se pintan en la página: solo se cuenta cuántas
   quedan. (Recuerda: el texto sigue estando en contenido/cartas.js, así que
   alguien que mire el código fuente podría leerlo. No es un sistema de
   seguridad, solo una forma bonita de dosificar las sorpresas.)
   ========================================================================== */
'use strict';

const Cartas = (function () {
  const { C, datos, el, $, guardado } = U;
  const M = C.mensajes;
  const ICONOS = { amor: '♥', recuerdo: '✦', broma: '☺', promesa: '∞' };

  function estado() {
    const total = datos.cartas.length;
    const hoy = U.hoyNum();
    let inicio = U.textoANum(C.inicioRegalo);
    if (inicio === null) inicio = hoy;
    const dia = hoy - inicio + 1;                       // 1 = día de entrega
    const disponibles = Math.max(0, Math.min(dia, total));
    const abiertas = guardado.get('cartasAbiertas', []);
    const indiceHoy = dia >= 1 && dia <= total ? dia - 1 : null;
    return { total, hoy, inicio, dia, disponibles, abiertas, indiceHoy };
  }

  function hayNueva() {
    const e = estado();
    return e.indiceHoy !== null && e.abiertas.indexOf(e.indiceHoy) === -1;
  }

  function marcarAbierta(i) {
    const a = guardado.get('cartasAbiertas', []);
    if (a.indexOf(i) === -1) { a.push(i); guardado.set('cartasAbiertas', a); }
    document.dispatchEvent(new CustomEvent('cartas-cambiadas'));
  }

  /* ---------- Sobre ---------- */
  function sobre(modo) {
    const s = el('div', { class: 'sobre ' + modo },
      el('div', { class: 'sobre-trasera' }),
      el('div', { class: 'sobre-carta' }, el('span'), el('span'), el('span')),
      el('div', { class: 'sobre-frente' }),
      el('div', { class: 'sobre-solapa' }),
      el('button', { class: 'sobre-sello', 'aria-label': 'Sello de cera',
        html: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27s-10-6.2-10-13.3A5.6 5.6 0 0 1 16 10.3a5.6 5.6 0 0 1 10 3.4C26 20.8 16 27 16 27z"/></svg>' })
    );
    return s;
  }

  /** Mantener pulsado el sello revela un secreto. */
  function activarSecretoSello(s) {
    const sello = $('.sobre-sello', s);
    let t = null;
    s.dataset.largo = '';
    const cancelar = () => clearTimeout(t);
    sello.addEventListener('pointerdown', () => {
      s.dataset.largo = '';
      t = setTimeout(() => { s.dataset.largo = '1'; U.encontrarSecreto('sello'); }, 900);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => sello.addEventListener(ev, cancelar));
    sello.addEventListener('contextmenu', e => e.preventDefault());
  }

  async function abrirSobre(s, i) {
    if (s.classList.contains('abriendo')) return;
    s.classList.add('abriendo');
    const [x, y] = U.centroDe($('.sobre-sello', s));
    U.estallido(x, y, 12);
    await U.esperar(380);
    s.classList.add('solapa-abierta');
    await U.esperar(560);
    s.classList.add('solapa-detras', 'carta-fuera');
    await U.esperar(900);
    marcarAbierta(i);
    leer(i, true);
  }

  /* ---------- Lector ---------- */
  function leer(i, recienAbierta) {
    const carta = datos.cartas[i];
    const e = estado();
    if (!carta || i >= e.disponibles) return; // nunca mostrar cartas futuras
    const fecha = U.numATexto(e.inicio + i);
    const papel = el('article', { class: 'carta-papel' + (recienAbierta ? ' recien' : '') },
      el('header', { class: 'carta-cabecera' },
        el('span', { class: 'carta-numero', text: 'Carta nº ' + (i + 1) }),
        el('span', { class: 'carta-fecha', text: U.fechaLarga(fecha) })),
      el('span', { class: 'carta-adorno', 'aria-hidden': 'true', text: ICONOS[carta.tipo] || '♥' }),
      el('h3', { class: 'carta-titulo', text: carta.titulo || '' }),
      carta.foto ? el('figure', { class: 'carta-foto' }, U.imagen(carta.foto, carta.titulo || '')) : null,
      el('div', { class: 'carta-texto' }, U.parrafos(carta.texto)),
      el('p', { class: 'carta-firma', text: carta.firma || ('Con amor, ' + C.nombres.el) })
    );
    U.modal(papel, { clase: 'modal-carta', titulo: carta.titulo || 'Carta', alCerrar: render });
  }

  /* ---------- Render ---------- */
  function render() {
    const e = estado();
    const hoy = $('#cartas-hoy');
    hoy.innerHTML = '';

    if (e.dia < 1) {
      const s = sobre('cerrado bloqueado');
      hoy.append(s,
        el('p', { class: 'cartas-estado', text: M.cartasAntesDeEmpezar || 'Tu primera carta está en camino…' }),
        el('p', { class: 'cartas-cuenta' }, 'Llega en ', el('strong', { 'data-cuenta': 'inicio' })));
    } else if (e.indiceHoy !== null && e.abiertas.indexOf(e.indiceHoy) === -1) {
      const s = sobre('cerrado disponible');
      s.setAttribute('role', 'button');
      s.setAttribute('tabindex', '0');
      s.setAttribute('aria-label', 'Abrir la carta de hoy');
      activarSecretoSello(s);
      const abrir = ev => {
        if (s.dataset.largo === '1') { s.dataset.largo = ''; return; }
        if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return;
        ev.preventDefault();
        abrirSobre(s, e.indiceHoy);
      };
      s.addEventListener('click', abrir);
      s.addEventListener('keydown', abrir);
      hoy.append(s,
        el('p', { class: 'cartas-estado', text: M.cartaDisponible || 'Hoy te ha llegado una carta' }),
        el('p', { class: 'cartas-pista', text: 'Toca el sobre para abrirlo' }));
    } else if (e.indiceHoy !== null) {
      const s = sobre('abierto');
      activarSecretoSello(s);
      hoy.append(s,
        el('p', { class: 'cartas-estado', text: M.cartaYaLeida || 'Ya has abierto la carta de hoy' }),
        el('button', { class: 'boton-suave', text: 'Volver a leerla', onclick: () => leer(e.indiceHoy) }),
        e.indiceHoy < e.total - 1
          ? el('p', { class: 'cartas-cuenta' }, 'La siguiente llega en ', el('strong', { 'data-cuenta': 'manana' }))
          : el('p', { class: 'cartas-cuenta', text: 'Esta era la última carta escrita… por ahora.' }));
    } else {
      // Se acabaron las cartas
      hoy.append(el('div', { class: 'cartas-fin tarjeta' },
        el('span', { class: 'cartas-fin-icono', 'aria-hidden': 'true', text: '∞' }),
        el('div', { class: 'carta-texto' }, U.parrafos(M.sinCartas ||
          'Se han acabado las cartas escritas, pero no lo que siento por ti.'))));
    }

    renderArchivo(e);
    tic();
  }

  function renderArchivo(e) {
    const caja = $('#cartas-archivo');
    caja.innerHTML = '';
    const indices = [];
    for (let i = e.disponibles - 1; i >= 0; i--) {
      if (i === e.indiceHoy && e.abiertas.indexOf(i) === -1) continue;
      indices.push(i);
    }
    const quedan = e.total - e.disponibles;
    if (!indices.length && !quedan) return;

    caja.appendChild(el('h3', { class: 'subtitulo', text: 'Archivo de recuerdos' }));
    if (indices.length) {
      const ul = el('ul', { class: 'archivo-lista' });
      indices.forEach(i => {
        const abierta = e.abiertas.indexOf(i) !== -1;
        const carta = datos.cartas[i];
        ul.appendChild(el('li', null, el('button', {
          class: 'archivo-item' + (abierta ? '' : ' sin-abrir'),
          onclick: () => { marcarAbierta(i); leer(i); },
        },
          el('span', { class: 'archivo-icono', 'aria-hidden': 'true' }),
          el('span', { class: 'archivo-info' },
            el('span', { class: 'archivo-meta', text: 'Nº ' + (i + 1) + ' · ' + U.fechaCorta(U.numATexto(e.inicio + i)) }),
            el('span', { class: 'archivo-titulo', text: abierta ? (carta.titulo || 'Carta') : 'Sin abrir todavía' })))));
      });
      caja.appendChild(ul);
    } else {
      caja.appendChild(el('p', { class: 'nota', text: 'Aquí se irán guardando las cartas que abras.' }));
    }
    if (quedan > 0) {
      caja.appendChild(el('p', { class: 'archivo-quedan' },
        el('span', { class: 'mini-sobres', 'aria-hidden': 'true' },
          ...Array.from({ length: Math.min(quedan, 5) }, () => el('i'))),
        quedan === 1 ? 'Queda 1 carta esperando su día' : 'Quedan ' + quedan + ' cartas esperando su día'));
    }
  }

  /** Actualiza las cuentas atrás (se llama cada segundo). */
  function tic() {
    const e = estado();
    document.querySelectorAll('[data-cuenta="inicio"]').forEach(n => { n.textContent = U.cuentaAtras(U.msHastaDia(e.inicio)); });
    document.querySelectorAll('[data-cuenta="manana"]').forEach(n => { n.textContent = U.cuentaAtras(U.msHastaDia(e.hoy + 1)); });
  }

  return { render, tic, estado, hayNueva };
})();
