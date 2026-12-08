/* ==========================================================================
   Utilidades compartidas: datos, fechas en Atlantic/Canary, almacenamiento,
   ventanas modales, avisos y animaciones de corazones.
   ========================================================================== */
'use strict';

const U = (function () {

  /* ---------- Contenido (con valores seguros si falta algo) ---------- */
  // Si un archivo de /contenido tiene un error, su constante no existe:
  // usamos un valor vacío para que el resto de la página siga funcionando.
  const lista = v => (Array.isArray(v) ? v : []);
  const datos = {
    config: typeof CONFIG !== 'undefined' && CONFIG ? CONFIG : {},
    cartas: lista(typeof CARTAS !== 'undefined' ? CARTAS : []),
    historia: lista(typeof HISTORIA !== 'undefined' ? HISTORIA : []),
    galeria: lista(typeof GALERIA !== 'undefined' ? GALERIA : []),
    juegos: typeof JUEGOS !== 'undefined' && JUEGOS ? JUEGOS : {},
    sorpresas: lista(typeof SORPRESAS !== 'undefined' ? SORPRESAS : []),
  };
  const C = datos.config;
  C.nombres = C.nombres || { ella: 'Tú', el: 'Yo', separador: '&' };
  C.mensajes = C.mensajes || {};
  C.opciones = C.opciones || {};
  C.musica = C.musica || { activada: false, canciones: [] };
  C.secretos = C.secretos || {};
  const TZ = C.opciones.zonaHoraria || 'Atlantic/Canary';

  /* ---------- DOM ---------- */
  const $ = (sel, raiz) => (raiz || document).querySelector(sel);
  const $$ = (sel, raiz) => Array.from((raiz || document).querySelectorAll(sel));

  function el(tag, attrs, ...hijos) {
    const n = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k === 'html') n.innerHTML = v;
        else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : v);
      }
    }
    hijos.flat().forEach(h => {
      if (h === null || h === undefined || h === false) return;
      n.appendChild(typeof h === 'string' || typeof h === 'number' ? document.createTextNode(String(h)) : h);
    });
    return n;
  }

  /** Convierte un texto con líneas en blanco en párrafos <p> (seguro: sin HTML). */
  function parrafos(texto) {
    const frag = document.createDocumentFragment();
    String(texto || '').trim().split(/\n\s*\n/).forEach(bloque => {
      const p = document.createElement('p');
      bloque.split('\n').forEach((linea, i) => {
        if (i) p.appendChild(document.createElement('br'));
        p.appendChild(document.createTextNode(linea.trim()));
      });
      frag.appendChild(p);
    });
    return frag;
  }

  /* ---------- Almacenamiento local (solo comodidad, NO seguridad) ---------- */
  const PREFIJO = 'nuestroRegalo:';
  const memoria = {};
  const guardado = {
    get(clave, porDefecto) {
      try {
        const v = localStorage.getItem(PREFIJO + clave);
        return v === null ? porDefecto : JSON.parse(v);
      } catch (e) { return clave in memoria ? memoria[clave] : porDefecto; }
    },
    set(clave, valor) {
      memoria[clave] = valor;
      try { localStorage.setItem(PREFIJO + clave, JSON.stringify(valor)); } catch (e) { /* modo privado */ }
    },
    borrarTodo() {
      try {
        Object.keys(localStorage).filter(k => k.startsWith(PREFIJO)).forEach(k => localStorage.removeItem(k));
      } catch (e) { /* nada */ }
    },
  };

  /* ---------- Fechas en la zona horaria de Canarias ---------- */
  const DIA = 86400000;
  let formateador = null;
  try {
    formateador = new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
  } catch (e) { formateador = null; }

  /** Partes de fecha/hora de un instante, vistas desde Canarias. */
  function partes(fecha) {
    if (!formateador) {
      return { y: fecha.getFullYear(), m: fecha.getMonth() + 1, d: fecha.getDate(),
               h: fecha.getHours(), mi: fecha.getMinutes(), s: fecha.getSeconds() };
    }
    const p = {};
    formateador.formatToParts(fecha).forEach(x => { p[x.type] = parseInt(x.value, 10); });
    return { y: p.year, m: p.month, d: p.day, h: p.hour % 24, mi: p.minute, s: p.second };
  }

  function desfase(fecha) {
    const p = partes(fecha);
    return Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s) - Math.floor(fecha.getTime() / 1000) * 1000;
  }

  /** Hora "de pared" de Canarias → instante real (Date). */
  function canariasADate(y, m, d, h, mi) {
    const supuesto = Date.UTC(y, m - 1, d, h || 0, mi || 0);
    const d1 = desfase(new Date(supuesto));
    let res = supuesto - d1;
    const d2 = desfase(new Date(res));
    if (d2 !== d1) res = supuesto - d2;
    return new Date(res);
  }

  /** "2024-02-14" o "2024-02-14 21:30" → {y,m,d,h,mi} */
  function parsear(texto) {
    const m = String(texto || '').trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/);
    if (!m) return null;
    return { y: +m[1], m: +m[2], d: +m[3], h: m[4] ? +m[4] : 0, mi: m[5] ? +m[5] : 0 };
  }

  function textoADate(texto) {
    const p = parsear(texto);
    return p ? canariasADate(p.y, p.m, p.d, p.h, p.mi) : null;
  }

  /** Número de día "absoluto" (sirve para restar fechas sin líos de horario de verano). */
  function numDia(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / DIA); }

  /* Modo prueba: permite simular otro día */
  const modoPrueba = !!C.opciones.modoPrueba;
  function desfasePrueba() { return modoPrueba ? (guardado.get('pruebaDias', 0) * DIA) : 0; }
  function ahora() { return new Date(Date.now() + desfasePrueba()); }

  function hoyNum() { const p = partes(ahora()); return numDia(p.y, p.m, p.d); }
  function textoANum(texto) { const p = parsear(texto); return p ? numDia(p.y, p.m, p.d) : null; }

  /** Instante de las 00:00 (Canarias) del día con número n. */
  function inicioDeDia(n) {
    const f = new Date(n * DIA);
    return canariasADate(f.getUTCFullYear(), f.getUTCMonth() + 1, f.getUTCDate(), 0, 0);
  }
  /** Milisegundos (reales) hasta las 00:00 del día n en Canarias. */
  function msHastaDia(n) { return inicioDeDia(n).getTime() - ahora().getTime(); }

  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
                 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function fechaLarga(texto) {
    const p = parsear(texto);
    if (!p) return '';
    return p.d + ' de ' + MESES[p.m - 1] + ' de ' + p.y;
  }
  function fechaCorta(texto) {
    const p = parsear(texto);
    return p ? p.d + ' de ' + MESES[p.m - 1] : '';
  }
  function numATexto(n) {
    const f = new Date(n * DIA);
    return f.getUTCFullYear() + '-' + String(f.getUTCMonth() + 1).padStart(2, '0') + '-' + String(f.getUTCDate()).padStart(2, '0');
  }

  function duracion(ms) {
    ms = Math.max(0, ms);
    const s = Math.floor(ms / 1000);
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  const dos = n => String(n).padStart(2, '0');
  function cuentaAtras(ms) {
    const t = duracion(ms);
    if (t.d > 1) return t.d + ' días y ' + t.h + ' h';
    if (t.d === 1) return '1 día y ' + t.h + ' h';
    return dos(t.h) + ':' + dos(t.m) + ':' + dos(t.s);
  }

  /* ---------- Movimiento reducido ---------- */
  const sinMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esperar = ms => new Promise(r => setTimeout(r, sinMovimiento ? Math.min(ms, 30) : ms));

  /* ---------- Aviso breve (toast) ---------- */
  let toastT = null;
  function toast(texto, ms) {
    const t = $('#toast');
    t.textContent = texto;
    t.classList.add('visible');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('visible'), ms || 2800);
  }

  /* ---------- Ventana modal ---------- */
  let cerrarActual = null;
  function modal(contenido, opciones) {
    opciones = opciones || {};
    if (cerrarActual) cerrarActual(true);
    const capa = $('#capa-modal');
    const anterior = document.activeElement;
    const caja = el('div', { class: 'modal ' + (opciones.clase || ''), role: 'dialog', 'aria-modal': 'true',
                             'aria-label': opciones.titulo || 'Ventana' });
    const cerrarBtn = el('button', { class: 'modal-cerrar', 'aria-label': 'Cerrar', html: '&times;' });
    caja.appendChild(cerrarBtn);
    caja.appendChild(contenido);
    capa.innerHTML = '';
    capa.appendChild(caja);
    capa.hidden = false;
    document.body.classList.add('sin-scroll');
    requestAnimationFrame(() => capa.classList.add('abierta'));

    function cerrar(inmediato) {
      if (!capa.contains(caja)) return;
      document.removeEventListener('keydown', teclas);
      capa.classList.remove('abierta');
      cerrarActual = null;
      const fin = () => {
        if (capa.contains(caja)) { capa.hidden = true; capa.innerHTML = ''; }
        document.body.classList.remove('sin-scroll');
        if (opciones.alCerrar) opciones.alCerrar();
        if (anterior && anterior.focus) anterior.focus({ preventScroll: true });
      };
      if (inmediato === true) fin(); else setTimeout(fin, sinMovimiento ? 0 : 280);
    }
    function teclas(e) {
      if (e.key === 'Escape') cerrar();
      if (opciones.teclas) opciones.teclas(e);
    }
    cerrarBtn.addEventListener('click', () => cerrar());
    capa.onclick = e => { if (e.target === capa) cerrar(); };
    document.addEventListener('keydown', teclas);
    setTimeout(() => cerrarBtn.focus({ preventScroll: true }), 50);
    cerrarActual = cerrar;
    return cerrar;
  }

  /* ---------- Corazones ---------- */
  const capaCorazones = () => $('#corazones');
  const TONOS = ['#e8a0a8', '#d9737f', '#b8333e', '#f2c4c8', '#c97b84'];

  /** Pequeña explosión de corazones en un punto (x, y en píxeles de pantalla). */
  function estallido(x, y, n) {
    if (sinMovimiento) return;
    const capa = capaCorazones();
    for (let i = 0; i < (n || 10); i++) {
      const c = el('span', { class: 'corazon-volador', text: '♥' });
      const ang = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 70;
      c.style.left = x + 'px';
      c.style.top = y + 'px';
      c.style.color = TONOS[i % TONOS.length];
      c.style.fontSize = (10 + Math.random() * 14) + 'px';
      c.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      c.style.setProperty('--dy', (Math.sin(ang) * dist - 40) + 'px');
      c.style.setProperty('--r', (Math.random() * 60 - 30) + 'deg');
      capa.appendChild(c);
      setTimeout(() => c.remove(), 1300);
    }
  }

  /** Lluvia suave de corazones por toda la pantalla. */
  function lluvia(n) {
    if (sinMovimiento) return;
    const capa = capaCorazones();
    for (let i = 0; i < (n || 30); i++) {
      const c = el('span', { class: 'corazon-lluvia', text: '♥' });
      c.style.left = Math.random() * 100 + 'vw';
      c.style.color = TONOS[i % TONOS.length];
      c.style.fontSize = (12 + Math.random() * 18) + 'px';
      c.style.animationDuration = (2.8 + Math.random() * 2.4) + 's';
      c.style.animationDelay = (Math.random() * 1.2) + 's';
      c.style.setProperty('--vaiven', (Math.random() * 60 - 30) + 'px');
      capa.appendChild(c);
      setTimeout(() => c.remove(), 6500);
    }
  }

  function centroDe(nodo) {
    const r = nodo.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  }

  /* ---------- Varios ---------- */
  function barajar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Imagen con alternativa amable si la ruta no existe. */
  function imagen(src, alt, clase) {
    const img = el('img', { src: src, alt: alt || '', class: clase || null, loading: 'lazy', decoding: 'async' });
    img.addEventListener('error', () => {
      img.classList.add('img-rota');
      img.removeAttribute('src');
      img.alt = 'No se encontró la foto: ' + src;
    }, { once: true });
    return img;
  }

  /* ---------- Secretos (easter eggs) ---------- */
  const SECRETOS = ['corazonPie', 'nombres', 'sello', 'estrella'];
  function encontrarSecreto(id) {
    const hallados = guardado.get('secretos', []);
    const nuevo = hallados.indexOf(id) === -1;
    if (nuevo) { hallados.push(id); guardado.set('secretos', hallados); }
    const texto = C.secretos[id] || '¡Has encontrado un secreto!';
    const cont = el('div', { class: 'secreto' },
      el('p', { class: 'secreto-ante', text: 'Secreto ' + (nuevo ? 'encontrado' : 'ya descubierto') +
        ' · ' + hallados.length + '/' + SECRETOS.length }),
      el('p', { class: 'secreto-texto', text: texto }));
    if (hallados.length === SECRETOS.length && nuevo && C.secretos.todos) {
      cont.appendChild(el('p', { class: 'secreto-todos', text: C.secretos.todos }));
      lluvia(45);
    } else {
      lluvia(14);
    }
    modal(cont, { clase: 'modal-secreto', titulo: 'Secreto' });
    document.dispatchEvent(new CustomEvent('secretos-cambiados'));
  }

  return {
    datos, C, TZ, $, $$, el, parrafos, guardado,
    partes, textoADate, textoANum, hoyNum, inicioDeDia, msHastaDia, numATexto, ahora, modoPrueba,
    fechaLarga, fechaCorta, duracion, cuentaAtras, dos, DIA,
    sinMovimiento, esperar, toast, modal, estallido, lluvia, centroDe, barajar, imagen,
    SECRETOS, encontrarSecreto,
  };
})();
