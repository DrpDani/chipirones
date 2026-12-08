/* ==========================================================================
   Línea temporal interactiva.
   ========================================================================== */
'use strict';

const Historia = (function () {
  const { datos, el, $ } = U;

  function render() {
    const ol = $('#linea-tiempo');
    ol.innerHTML = '';
    const items = datos.historia.slice().sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
    if (!items.length) {
      ol.appendChild(el('li', { class: 'nota', text: 'Añade momentos en contenido/historia.js' }));
      return;
    }

    items.forEach((m, i) => {
      const detalle = el('div', { class: 'hito-detalle' },
        el('div', { class: 'hito-detalle-dentro' },
          m.foto ? el('figure', { class: 'hito-foto' }, U.imagen(m.foto, m.titulo || '')) : null,
          el('div', { class: 'hito-texto' }, U.parrafos(m.descripcion))));
      const boton = el('button', { class: 'hito-boton', 'aria-expanded': 'false' },
        el('span', { class: 'hito-fecha', text: U.fechaLarga(m.fecha) }),
        el('span', { class: 'hito-titulo', text: m.titulo || '' }),
        el('span', { class: 'hito-mas', 'aria-hidden': 'true' }));
      const li = el('li', { class: 'hito', style: '--i:' + i },
        el('span', { class: 'hito-punto', 'aria-hidden': 'true', text: m.icono || '♥' }),
        el('div', { class: 'hito-tarjeta' }, boton, detalle));
      boton.addEventListener('click', () => {
        const abierto = li.classList.toggle('abierto');
        boton.setAttribute('aria-expanded', String(abierto));
      });
      ol.appendChild(li);
    });
    ol.appendChild(el('li', { class: 'hito-final' },
      el('span', { class: 'hito-punto', 'aria-hidden': 'true', text: '…' }),
      el('p', { text: 'Continuará' })));

    // Aparición suave al hacer scroll
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(ents => ents.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      }), { threshold: 0.15 });
      U.$$('.hito, .hito-final', ol).forEach(n => io.observe(n));
    } else {
      U.$$('.hito, .hito-final', ol).forEach(n => n.classList.add('visible'));
    }
  }

  return { render };
})();
