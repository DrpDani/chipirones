/* ==========================================================================
   Arranque: bienvenida, navegación, contador, música, secretos y avisos.
   ========================================================================== */
'use strict';

(function () {
  const { C, el, $, $$, guardado } = U;
  const M = C.mensajes;
  const N = C.nombres;

  /* ------------------------------------------------------------------
     0. Aviso si al editar /contenido algo se ha roto
     ------------------------------------------------------------------ */
  (function avisoErrores() {
    const faltan = [];
    const comprobar = { 'config.js': typeof CONFIG, 'cartas.js': typeof CARTAS, 'historia.js': typeof HISTORIA,
                        'galeria.js': typeof GALERIA, 'juegos.js': typeof JUEGOS, 'sorpresas.js': typeof SORPRESAS };
    Object.keys(comprobar).forEach(k => { if (comprobar[k] === 'undefined') faltan.push(k); });
    const errores = window.__erroresContenido || [];
    if (!faltan.length && !errores.length) return;
    const caja = $('#aviso-error');
    caja.hidden = false;
    const detalles = errores.length
      ? errores.map(e => e.archivo + ' (línea ' + e.linea + ')').join(', ')
      : faltan.map(f => 'contenido/' + f).join(', ');
    caja.textContent = '⚠️ Hay un error de escritura en: ' + detalles +
      '. Suele ser una coma o unas comillas que faltan. El resto de la página sigue funcionando.';
  })();

  /* ------------------------------------------------------------------
     1. Modo prueba (solo para ti)
     ------------------------------------------------------------------ */
  if (U.modoPrueba) {
    const barra = $('#barra-prueba');
    barra.hidden = false;
    const desfase = guardado.get('pruebaDias', 0);
    const e = Cartas.estado();
    const cambiar = d => { guardado.set('pruebaDias', d); location.reload(); };
    barra.append(
      el('span', { text: 'Modo prueba · día ' + e.dia + ' (' + U.fechaCorta(U.numATexto(e.hoy)) + ')' }),
      el('button', { text: '−1 día', onclick: () => cambiar(desfase - 1) }),
      el('button', { text: '+1 día', onclick: () => cambiar(desfase + 1) }),
      el('button', { text: 'Hoy real', onclick: () => cambiar(0) }),
      el('button', { text: 'Borrar progreso', onclick: () => {
        if (confirm('¿Borrar cartas abiertas, récords y secretos de este dispositivo?')) {
          guardado.borrarTodo(); try { sessionStorage.clear(); } catch (x) { /* nada */ } location.reload();
        } } }));
  }

  /* ------------------------------------------------------------------
     2. Bienvenida
     ------------------------------------------------------------------ */
  const nombresJuntos = (N.ella || '') + ' ' + (N.separador || '&') + ' ' + (N.el || '');
  const primeraVez = !guardado.get('regaloAbierto', false);
  let yaDentro = false;
  try { yaDentro = sessionStorage.getItem('nuestroRegalo:dentro') === '1'; } catch (x) { /* nada */ }

  function prepararBienvenida() {
    $('#bienvenida-nombres').textContent = nombresJuntos;
    $('#bienvenida-titulo').textContent = M.bienvenidaTitulo || '';
    $('#bienvenida-texto').textContent = M.bienvenidaTexto || '';
    $('#boton-entrar-texto').textContent = M.botonEntrar || 'Entra en nuestra pequeña historia';
    $('#bienvenida-sobre').textContent = primeraVez
      ? 'Para ' + (N.ella || 'ti')
      : (M.bienvenidaDeNuevo || 'Hola de nuevo') + ', ' + (N.ella || '');
    if (!primeraVez) {
      $('#bienvenida-texto').hidden = true;
      if (Cartas.hayNueva()) {
        const nov = $('#bienvenida-novedad');
        nov.hidden = false;
        nov.textContent = '✉ Tienes una carta nueva esperándote';
      }
    }
    // Corazones flotando de fondo
    const fondo = $('.bienvenida-fondo');
    if (!U.sinMovimiento) {
      for (let i = 0; i < 14; i++) {
        fondo.appendChild(el('span', { text: '♥', style:
          'left:' + (Math.random() * 100) + '%;animation-delay:' + (-Math.random() * 14) + 's;' +
          'animation-duration:' + (11 + Math.random() * 8) + 's;font-size:' + (10 + Math.random() * 16) + 'px' }));
      }
    }
  }

  function mostrarContenidoBienvenida() {
    const c = $('#bienvenida-contenido');
    c.hidden = false;
    requestAnimationFrame(() => c.classList.add('visible'));
  }

  function entrar() {
    guardado.set('regaloAbierto', true);
    try { sessionStorage.setItem('nuestroRegalo:dentro', '1'); } catch (x) { /* nada */ }
    const b = $('#bienvenida');
    b.classList.add('saliendo');
    const [x, y] = U.centroDe($('#boton-entrar'));
    U.estallido(x, y, 16);
    setTimeout(() => {
      b.hidden = true;
      mostrarApp();
    }, U.sinMovimiento ? 0 : 750);
  }

  function mostrarApp() {
    const app = $('#app');
    app.hidden = false;
    requestAnimationFrame(() => app.classList.add('visible'));
    irA(vistaDesdeHash(), true);
  }

  /* ------------------------------------------------------------------
     3. Navegación por secciones (#cartas, #album, ...)
     ------------------------------------------------------------------ */
  const VISTAS = ['inicio', 'cartas', 'historia', 'album', 'juegos', 'sorpresas'];
  function vistaDesdeHash() {
    const h = (location.hash || '').replace('#', '');
    return VISTAS.indexOf(h) !== -1 ? h : 'inicio';
  }
  function irA(v, sinScroll) {
    if (v === 'cartas') Cartas.render();
    if (v === 'sorpresas') Sorpresas.render();
    if (v === 'inicio') renderAccesos();
    $$('.vista').forEach(s => {
      const activa = s.dataset.vista === v;
      s.hidden = !activa;
      s.classList.toggle('activa', activa);
    });
    $$('.nav a').forEach(a => {
      if (a.dataset.ir === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (!sinScroll) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', () => { if (!$('#app').hidden) irA(vistaDesdeHash()); });

  /* ------------------------------------------------------------------
     4. Contador de la relación
     ------------------------------------------------------------------ */
  const inicioRel = U.textoADate(C.inicioRelacion);
  function renderContador() {
    const caja = $('#contador');
    caja.innerHTML = '';
    const unidad = (clave, etiqueta, grande) => el('div', { class: 'cifra' + (grande ? ' grande' : '') },
      el('span', { class: 'cifra-num', 'data-c': clave, text: '0' }),
      el('span', { class: 'cifra-etq', 'data-e': clave, text: etiqueta }));
    caja.append(
      el('p', { class: 'contador-ante', text: M.contadorTitulo || 'Llevamos juntos' }),
      unidad('d', 'días', true),
      el('div', { class: 'contador-fila' }, unidad('h', 'horas'), unidad('m', 'minutos'), unidad('s', 'segundos')),
      inicioRel ? el('p', { class: 'contador-desde', text: 'desde el ' + U.fechaLarga(C.inicioRelacion) }) : null,
      el('p', { class: 'contador-frase', text: M.contadorFrase || 'Y esto solo acaba de empezar' }));
    ticContador();
  }
  const prev = {};
  function ticContador() {
    if (!inicioRel) return;
    const t = U.duracion(U.ahora().getTime() - inicioRel.getTime());
    const valores = { d: t.d.toLocaleString('es-ES'), h: U.dos(t.h), m: U.dos(t.m), s: U.dos(t.s) };
    const singular = { d: t.d === 1 ? 'día' : 'días', h: t.h === 1 ? 'hora' : 'horas', m: t.m === 1 ? 'minuto' : 'minutos', s: t.s === 1 ? 'segundo' : 'segundos' };
    Object.keys(valores).forEach(k => {
      const n = document.querySelector('[data-c="' + k + '"]');
      if (!n) return;
      if (prev[k] !== valores[k]) {
        n.textContent = valores[k];
        n.classList.remove('cambio'); void n.offsetWidth; n.classList.add('cambio');
        prev[k] = valores[k];
      }
      const e = document.querySelector('[data-e="' + k + '"]');
      if (e) e.textContent = singular[k];
    });
  }

  /* ------------------------------------------------------------------
     5. Accesos de la pantalla de inicio
     ------------------------------------------------------------------ */
  function renderAccesos() {
    const caja = $('#accesos');
    caja.innerHTML = '';
    const e = Cartas.estado();

    // Carta de hoy
    let textoCarta, subCarta = null;
    if (e.dia < 1) { textoCarta = 'Tu primera carta está en camino'; subCarta = el('span', null, 'Llega en ', el('strong', { 'data-cuenta': 'inicio' })); }
    else if (Cartas.hayNueva()) { textoCarta = 'Tienes una carta nueva'; subCarta = el('span', { text: 'Toca para abrirla' }); }
    else if (e.indiceHoy !== null && e.indiceHoy < e.total - 1) { textoCarta = 'Carta de hoy leída'; subCarta = el('span', null, 'La siguiente en ', el('strong', { 'data-cuenta': 'manana' })); }
    else { textoCarta = 'Tus cartas'; subCarta = el('span', { text: 'Vuelve a leerlas cuando quieras' }); }
    caja.appendChild(el('a', { href: '#cartas', class: 'acceso acceso-carta tarjeta' + (Cartas.hayNueva() ? ' nueva' : '') },
      el('span', { class: 'acceso-sobre', 'aria-hidden': 'true' }),
      el('span', { class: 'acceso-txt' }, el('strong', { text: textoCarta }), subCarta)));

    // Sorpresas
    const pend = Sorpresas.pendientes();
    const prox = Sorpresas.proxima();
    if (pend || prox) {
      caja.appendChild(el('a', { href: '#sorpresas', class: 'acceso tarjeta' + (pend ? ' nueva' : '') },
        el('span', { class: 'acceso-emoji', 'aria-hidden': 'true', text: pend ? '🎁' : (prox.s.icono || '🎁') }),
        el('span', { class: 'acceso-txt' },
          el('strong', { text: pend ? (pend === 1 ? 'Tienes una sorpresa por abrir' : 'Tienes ' + pend + ' sorpresas por abrir') : 'Próxima sorpresa' }),
          pend ? el('span', { text: 'Ve a abrirla' }) : el('span', null, prox.s.pista || prox.s.titulo || '', ' · ', el('strong', { 'data-sorpresa': prox.dia })))));
    }

    // Accesos pequeños
    caja.appendChild(el('div', { class: 'accesos-mini' },
      el('a', { href: '#historia', class: 'mini tarjeta' }, el('span', { text: '⟡' }), 'Nuestra historia'),
      el('a', { href: '#album', class: 'mini tarjeta' }, el('span', { text: '▣' }), 'Álbum'),
      el('a', { href: '#juegos', class: 'mini tarjeta' }, el('span', { text: '✿' }), 'Juegos')));
    Cartas.tic(); Sorpresas.tic();
  }

  function puntosNav() {
    $('#nav-punto-cartas').hidden = !Cartas.hayNueva();
    $('#nav-punto-sorpresas').hidden = !Sorpresas.pendientes();
  }

  /* ------------------------------------------------------------------
     6. Música (nunca automática)
     ------------------------------------------------------------------ */
  (function musica() {
    const btn = $('#boton-musica');
    const canciones = (C.musica.canciones || []).filter(c => c && c.archivo);
    if (!C.musica.activada || !canciones.length) { btn.hidden = true; return; }
    const audio = $('#audio');
    audio.volume = typeof C.musica.volumen === 'number' ? Math.max(0, Math.min(1, C.musica.volumen)) : 0.5;
    audio.loop = canciones.length === 1;
    let i = 0, cargada = false;
    function cargar() { audio.src = canciones[i].archivo; cargada = true; }
    function estado(sonando) {
      btn.classList.toggle('sonando', sonando);
      btn.setAttribute('aria-pressed', String(sonando));
      btn.setAttribute('aria-label', sonando ? 'Pausar música' : 'Activar música');
    }
    btn.addEventListener('click', () => {
      if (audio.paused) {
        if (!cargada) cargar();
        audio.play().then(() => { estado(true); U.toast('♪ ' + (canciones[i].titulo || 'Música')); })
          .catch(() => { estado(false); U.toast('No he podido reproducir la canción'); });
      } else { audio.pause(); estado(false); }
    });
    audio.addEventListener('ended', () => { if (canciones.length > 1) { i = (i + 1) % canciones.length; cargar(); audio.play().catch(() => estado(false)); } });
    audio.addEventListener('error', () => { if (cargada) { estado(false); U.toast('No encuentro el archivo: ' + canciones[i].archivo); } });
  })();

  /* ------------------------------------------------------------------
     7. Secretos escondidos
     ------------------------------------------------------------------ */
  function contadorToques(nodo, veces, id) {
    let n = 0, t = null;
    nodo.addEventListener('click', ev => {
      n++;
      clearTimeout(t);
      t = setTimeout(() => { n = 0; }, 2500);
      U.estallido(ev.clientX || U.centroDe(nodo)[0], ev.clientY || U.centroDe(nodo)[1], 4);
      if (n >= veces) { n = 0; U.encontrarSecreto(id); }
    });
  }
  function renderPieSecretos() {
    const h = guardado.get('secretos', []).length;
    $('#pie-secretos').textContent = h
      ? 'Secretos encontrados: ' + h + ' de ' + U.SECRETOS.length
      : 'Hay ' + U.SECRETOS.length + ' secretos escondidos por aquí…';
  }
  $('#monograma').textContent = (N.ella || ' ')[0] + ' ' + (N.separador || '&') + ' ' + (N.el || ' ')[0];
  $('#pie-texto').textContent = M.pie || '';
  contadorToques($('#pie-corazon'), 7, 'corazonPie');
  contadorToques($('#monograma'), 5, 'nombres');
  $('#estrella-oculta').addEventListener('click', () => U.encontrarSecreto('estrella'));
  document.addEventListener('secretos-cambiados', renderPieSecretos);

  // Extra para ordenador: escribir «tequiero» en cualquier momento
  let tecleado = '';
  document.addEventListener('keydown', e => {
    if (e.key.length !== 1 || /input|textarea/i.test((e.target.tagName || ''))) return;
    tecleado = (tecleado + e.key.toLowerCase()).slice(-8);
    if (tecleado === 'tequiero') { U.lluvia(50); U.toast('Y yo a ti. Más.'); tecleado = ''; }
  });

  /* ------------------------------------------------------------------
     8. Reloj general (cada segundo) y cambio de día
     ------------------------------------------------------------------ */
  let diaActual = U.hoyNum();
  setInterval(() => {
    ticContador();
    Cartas.tic();
    Sorpresas.tic();
    const d = U.hoyNum();
    if (d !== diaActual) {          // ¡Ha pasado la medianoche en Canarias!
      diaActual = d;
      Cartas.render(); Sorpresas.render(); renderAccesos(); puntosNav();
      if (Cartas.hayNueva()) U.toast('✉ Acaba de llegarte una carta nueva', 5000);
    }
  }, 1000);

  document.addEventListener('cartas-cambiadas', () => { puntosNav(); });
  document.addEventListener('sorpresas-cambiadas', () => { puntosNav(); renderAccesos(); });

  /* ------------------------------------------------------------------
     9. ¡Arrancamos!
     ------------------------------------------------------------------ */
  renderContador();
  renderAccesos();
  Cartas.render();
  Historia.render();
  Album.render();
  Juegos.render();
  Sorpresas.render();
  renderPieSecretos();
  puntosNav();

  prepararBienvenida();
  $('#boton-entrar').addEventListener('click', entrar);

  if (yaDentro && !primeraVez) {
    $('#bienvenida').hidden = true;
    mostrarApp();
  } else if (primeraVez) {
    $('#regalo').hidden = false;
    $('#regalo-caja').addEventListener('click', function abrirRegalo() {
      const caja = $('#regalo-caja');
      if (caja.classList.contains('abierta')) return;
      caja.classList.add('abierta');
      const [x, y] = U.centroDe(caja);
      U.estallido(x, y - 30, 22);
      setTimeout(() => U.lluvia(30), 250);
      setTimeout(() => {
        $('#regalo').classList.add('oculto');
        setTimeout(() => { $('#regalo').hidden = true; mostrarContenidoBienvenida(); }, U.sinMovimiento ? 0 : 500);
      }, U.sinMovimiento ? 0 : 1100);
    });
  } else {
    mostrarContenidoBienvenida();
  }
})();
