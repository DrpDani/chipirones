/* ==========================================================================
   Sorpresas con fecha: paquetes cerrados que se abren solos en su día.
   El contenido de un regalo bloqueado nunca se pinta en la página.
   ========================================================================== */
'use strict';

const Sorpresas = (function () {
  const { datos, el, $, guardado } = U;

  function lista() {
    const hoy = U.hoyNum();
    const abiertas = guardado.get('sorpresasAbiertas', []);
    return datos.sorpresas
      .map((s, i) => {
        const dia = U.textoANum(s.fecha);
        return { s, i, dia, desbloqueada: dia !== null && hoy >= dia, abierta: abiertas.indexOf(i) !== -1 };
      })
      .sort((a, b) => (a.dia || 0) - (b.dia || 0));
  }

  function pendientes() { return lista().filter(x => x.desbloqueada && !x.abierta).length; }

  /** La próxima sorpresa aún cerrada (para la pantalla de inicio). */
  function proxima() { return lista().find(x => !x.desbloqueada) || null; }

  function render() {
    const caja = $('#sorpresas');
    caja.innerHTML = '';
    const items = lista();
    if (!items.length) { caja.appendChild(el('p', { class: 'nota', text: 'Añade sorpresas en contenido/sorpresas.js' })); return; }

    items.forEach(x => {
      const { s } = x;
      const estado = x.desbloqueada ? (x.abierta ? 'abierta' : 'lista') : 'cerrada';
      const b = el('button', { class: 'paquete ' + estado },
        el('span', { class: 'paquete-icono', 'aria-hidden': 'true', text: s.icono || '🎁' }),
        x.desbloqueada ? null : el('span', { class: 'paquete-candado', 'aria-hidden': 'true',
          html: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' }),
        el('span', { class: 'paquete-titulo', text: s.titulo || 'Sorpresa' }),
        el('span', { class: 'paquete-pista', text: x.desbloqueada ? (x.abierta ? 'Abierta · toca para verla' : '¡Ya puedes abrirla!') : (s.pista || '') }),
        x.desbloqueada ? null : el('span', { class: 'paquete-fecha' },
          U.fechaLarga(s.fecha), el('br'), el('small', { 'data-sorpresa': x.dia })));
      b.addEventListener('click', () => {
        if (!x.desbloqueada) {
          b.classList.remove('sacudir'); void b.offsetWidth; b.classList.add('sacudir');
          U.toast('Todavía no… cada cosa a su tiempo');
          return;
        }
        abrir(x, b);
      });
      caja.appendChild(b);
    });
    tic();
  }

  function abrir(x, boton) {
    // Comprobación doble: nunca abrir algo que aún no toca
    if (U.hoyNum() < x.dia) return;
    const s = x.s;
    if (!x.abierta) {
      const a = guardado.get('sorpresasAbiertas', []);
      a.push(x.i);
      guardado.set('sorpresasAbiertas', a);
      document.dispatchEvent(new CustomEvent('sorpresas-cambiadas'));
    }
    const cont = el('div', { class: 'regalo-abierto' },
      el('span', { class: 'regalo-abierto-icono', 'aria-hidden': 'true', text: s.icono || '🎁' }),
      el('h3', { class: 'regalo-abierto-titulo', text: s.titulo || 'Sorpresa' }));

    if (s.tipo === 'foto' && s.foto) {
      cont.appendChild(el('figure', { class: 'regalo-foto' }, U.imagen(s.foto, s.titulo || '')));
    } else if (s.tipo === 'video') {
      if (!s.video) {
        cont.appendChild(el('p', { class: 'nota', text: 'Aquí irá un vídeo muy pronto.' }));
      } else if (/youtube\.com|youtu\.be|vimeo\.com/.test(s.video)) {
        cont.appendChild(el('div', { class: 'regalo-video' },
          el('iframe', { src: s.video, title: s.titulo || 'Vídeo', loading: 'lazy', allowfullscreen: true,
            allow: 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture' })));
      } else {
        cont.appendChild(el('div', { class: 'regalo-video' },
          el('video', { src: s.video, controls: true, playsinline: true, preload: 'metadata' })));
      }
    }
    if (s.texto) cont.appendChild(el('div', { class: 'carta-texto' }, U.parrafos(s.texto)));

    U.modal(cont, { clase: 'modal-regalo', titulo: s.titulo || 'Sorpresa', alCerrar: render });
    const [px, py] = U.centroDe(boton);
    U.estallido(px, py, 14);
    if (!x.abierta || s.tipo === 'sorpresa') setTimeout(() => U.lluvia(s.tipo === 'sorpresa' ? 40 : 20), 250);
  }

  function tic() {
    document.querySelectorAll('[data-sorpresa]').forEach(n => {
      const ms = U.msHastaDia(parseInt(n.dataset.sorpresa, 10));
      n.textContent = ms > 0 ? 'faltan ' + U.cuentaAtras(ms) : '';
    });
  }

  return { render, tic, pendientes, proxima };
})();
