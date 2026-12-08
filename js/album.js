/* ==========================================================================
   Álbum de fotos estilo Polaroid + visor ampliado con deslizamiento.
   ========================================================================== */
'use strict';

const Album = (function () {
  const { datos, el, $ } = U;
  const GIROS = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5, -2];

  function render() {
    const caja = $('#album');
    caja.innerHTML = '';
    if (!datos.galeria.length) {
      caja.appendChild(el('p', { class: 'nota', text: 'Añade fotos en contenido/galeria.js' }));
      return;
    }
    datos.galeria.forEach((f, i) => {
      const b = el('button', { class: 'polaroid', style: '--giro:' + GIROS[i % GIROS.length] + 'deg',
                               'aria-label': 'Ampliar: ' + (f.titulo || 'foto') },
        el('span', { class: 'polaroid-foto' }, U.imagen(f.foto, f.titulo || '')),
        el('span', { class: 'polaroid-pie', text: f.titulo || '' }));
      b.addEventListener('click', () => abrir(i));
      caja.appendChild(b);
    });
  }

  function abrir(inicio) {
    let i = inicio;
    const fig = el('figure', { class: 'visor' });
    const marco = el('div', { class: 'visor-marco' });
    const pie = el('figcaption', { class: 'visor-pie' });
    const contador = el('span', { class: 'visor-contador' });
    const ant = el('button', { class: 'visor-flecha ant', 'aria-label': 'Foto anterior', html: '&#8249;' });
    const sig = el('button', { class: 'visor-flecha sig', 'aria-label': 'Foto siguiente', html: '&#8250;' });
    fig.append(marco, pie, ant, sig, contador);

    function pintar(dir) {
      const f = datos.galeria[i];
      marco.innerHTML = '';
      const img = U.imagen(f.foto, f.titulo || '');
      img.loading = 'eager';
      if (dir) img.classList.add(dir > 0 ? 'entra-der' : 'entra-izq');
      marco.appendChild(img);
      pie.innerHTML = '';
      pie.append(
        el('span', { class: 'visor-titulo', text: f.titulo || '' }),
        f.fecha ? el('span', { class: 'visor-fecha', text: U.fechaLarga(f.fecha) }) : null,
        f.descripcion ? el('span', { class: 'visor-desc', text: f.descripcion }) : null);
      contador.textContent = (i + 1) + ' / ' + datos.galeria.length;
    }
    function mover(d) {
      i = (i + d + datos.galeria.length) % datos.galeria.length;
      pintar(d);
    }
    ant.addEventListener('click', () => mover(-1));
    sig.addEventListener('click', () => mover(1));

    // Deslizar con el dedo
    let x0 = null, y0 = null;
    marco.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    marco.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 1 : -1);
      x0 = null;
    });

    pintar(0);
    U.modal(fig, { clase: 'modal-visor', titulo: 'Foto ampliada',
      teclas: e => { if (e.key === 'ArrowLeft') mover(-1); if (e.key === 'ArrowRight') mover(1); } });
  }

  return { render };
})();
