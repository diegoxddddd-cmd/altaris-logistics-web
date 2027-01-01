(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Datos de la empresa ---------- */
  for (const k of ['marca', 'telefono', 'correo', 'oficina']) {
    $$(`[data-${k}]`).forEach(el => { el.textContent = EMPRESA[k]; });
  }
  $('#anio').textContent = new Date().getFullYear();

  /* ---------- Menú en celular ---------- */
  const btnMenu = $('.cabecera__menu'), menu = $('#menu');
  const abrirMenu = abierto => {
    menu.classList.toggle('abierto', abierto);
    btnMenu.setAttribute('aria-expanded', abierto);
    btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    $('use', btnMenu).setAttribute('href', abierto ? '#i-cerrar' : '#i-menu');
  };
  btnMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); btnMenu.focus(); }
  });

  /* ---------- La ruta: perfil de altitud ----------
     alt = metros sobre el nivel del mar (aproximados) */
  const RUTAS = {
    maritimo: {
      nota: 'Tiempo total aproximado: 45 a 60 días. Según el destino y la época, también usamos Iquique u otros puertos.',
      paradas: [
        { nombre: 'Fábrica', lugar: 'China', alt: 10, titulo: 'Recojo en fábrica', texto: 'Coordinamos con tu proveedor la fecha, el embalaje y el recojo. Aquí revisamos la factura y la lista de empaque, cuando corregir todavía es fácil.', papeles: ['Factura comercial', 'Lista de empaque'] },
        { nombre: 'Puerto de salida', lugar: 'Shanghái, Ningbo o Shenzhen', alt: 5, titulo: 'Embarque en China', texto: 'La carga pasa la aduana de exportación y sube al buque. Desde aquí son unos 30 a 45 días de mar, según la naviera.', papeles: ['Conocimiento de embarque (B/L)', 'Póliza de seguro'] },
        { nombre: 'Arica', lugar: 'Chile', alt: 5, titulo: 'Llegada al Pacífico', texto: 'El contenedor se descarga en Arica en tránsito hacia Bolivia. Coordinamos el retiro para reducir los días de almacenaje.', papeles: ['MIC/DTA', 'Carta de porte (CRT)'] },
        { nombre: 'Tambo Quemado', lugar: 'Frontera', alt: 4680, titulo: 'Cruce de la cordillera', texto: 'El camión sube del mar a la frontera y presenta los documentos de tránsito en el control de ambos países.', papeles: ['MIC/DTA', 'Carta de porte (CRT)'] },
        { nombre: 'Aduana', lugar: 'El Alto', alt: 4060, titulo: 'Nacionalización', texto: 'Se presenta la declaración, se pagan los tributos y la aduana autoriza la salida. Puede pedir una revisión física o de documentos.', papeles: ['Declaración de importación (DIM)', 'Permisos previos, si aplican'] },
        { nombre: 'Tu almacén', lugar: 'La Paz', alt: 3640, titulo: 'Entrega', texto: 'Descargamos en tu dirección y te entregamos la carpeta completa de la importación para tu contabilidad.', papeles: ['Carpeta de importación completa'] }
      ]
    },
    aereo: {
      nota: 'Tiempo total aproximado: 7 a 12 días. La carga también puede llegar por Viru Viru, en Santa Cruz.',
      paradas: [
        { nombre: 'Fábrica', lugar: 'China', alt: 10, titulo: 'Recojo en fábrica', texto: 'Pesamos y medimos los bultos: en avión se cobra por peso o por volumen, el que resulte mayor.', papeles: ['Factura comercial', 'Lista de empaque'] },
        { nombre: 'Aeropuerto de salida', lugar: 'Shanghái o Guangzhou', alt: 5, titulo: 'Embarque aéreo', texto: 'Pasa el control de seguridad y sale en el vuelo reservado. Las baterías y los líquidos necesitan una declaración especial.', papeles: ['Guía aérea (AWB)', 'Póliza de seguro'], aire: true },
        { nombre: 'Aeropuerto', lugar: 'El Alto', alt: 4060, titulo: 'Llegada a Bolivia', texto: 'Después de una o más escalas, la carga llega a El Alto y pasa al recinto aduanero del aeropuerto.', papeles: ['Guía aérea (AWB)'] },
        { nombre: 'Aduana', lugar: 'Aeropuerto', alt: 4060, titulo: 'Nacionalización', texto: 'Presentamos la declaración con los documentos ya revisados, para que la carga pase el menor tiempo posible en depósito.', papeles: ['Declaración de importación (DIM)', 'Permisos previos, si aplican'] },
        { nombre: 'Tu almacén', lugar: 'La Paz', alt: 3640, titulo: 'Entrega', texto: 'Llevamos los bultos a tu dirección o los despachamos a otra ciudad del país.', papeles: ['Carpeta de importación completa'] }
      ]
    },
    terrestre: {
      nota: 'Tiempo total aproximado: 3 a 5 días hasta Oruro, más la entrega. Consúltanos por cargas desde otros países vecinos.',
      paradas: [
        { nombre: 'Origen', lugar: 'Iquique', alt: 5, titulo: 'Carga en Iquique', texto: 'Recogemos mercancía que ya está en la costa: en la zona franca, en puerto o en el depósito de tu proveedor.', papeles: ['Factura comercial', 'Lista de empaque'] },
        { nombre: 'Pisiga', lugar: 'Frontera', alt: 3700, titulo: 'Cruce de frontera', texto: 'El camión cruza por Colchane y Pisiga con los documentos de tránsito ya emitidos.', papeles: ['MIC/DTA', 'Carta de porte (CRT)'] },
        { nombre: 'Aduana', lugar: 'Oruro', alt: 3735, titulo: 'Nacionalización', texto: 'Se presenta la declaración, se pagan los tributos y se libera la carga.', papeles: ['Declaración de importación (DIM)', 'Permisos previos, si aplican'] },
        { nombre: 'Tu almacén', lugar: 'Cochabamba', alt: 2560, titulo: 'Entrega', texto: 'El último tramo por carretera hasta tu almacén o tienda.', papeles: ['Carpeta de importación completa'] }
      ]
    }
  };

  const MAX = 4680, dibujo = $('#perfil svg');
  let ANCHO = 1200, ALTO = 300;   // píxeles reales: así la línea llega exacta a cada parada
  const y = alt => ALTO * (.87 - (alt / MAX) * .67);
  const lista = $('#paradas'), avance = $('#p-avance');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let via = 'maritimo', actual = 0;

  /* Une dos paradas: por tierra sigue el relieve, por aire hace un arco */
  const tramo = (a, b) => a.aire
    ? `C${a.x + (b.x - a.x) * .3} 8 ${a.x + (b.x - a.x) * .6} 8 ${b.x} ${b.y}`
    : `C${(a.x + b.x) / 2} ${a.y} ${(a.x + b.x) / 2} ${b.y} ${b.x} ${b.y}`;

  function pintarVia(nueva, parada = 0) {
    via = nueva;
    const ps = RUTAS[via].paradas;
    ANCHO = dibujo.clientWidth; ALTO = dibujo.clientHeight;
    dibujo.setAttribute('viewBox', `0 0 ${ANCHO} ${ALTO}`);
    const pts = ps.map((p, i) => ({ x: (i + .5) / ps.length * ANCHO, y: y(p.alt), aire: p.aire }));
    const inicio = `M${pts[0].x} ${pts[0].y}`;
    const linea = inicio + pts.slice(1).map((p, i) => tramo(pts[i], p)).join('');
    const relieve = pts.slice(1).map((p, i) => tramo({ ...pts[i], aire: false }, p)).join('');
    const fin = pts[pts.length - 1];
    $('#p-suelo').setAttribute('d', `M0 ${ALTO}V${pts[0].y}H${pts[0].x}${relieve}H${ANCHO}V${ALTO}Z`);
    $('#p-base').setAttribute('d', linea);
    avance.setAttribute('d', linea);

    // cuánto del recorrido hay hasta cada parada
    const medir = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    medir.setAttribute('d', linea);
    const total = medir.getTotalLength();
    pts.forEach((p, i) => {
      medir.setAttribute('d', inicio + pts.slice(1, i + 1).map((q, j) => tramo(pts[j], q)).join(''));
      ps[i].tramo = i ? medir.getTotalLength() / total : 0;
    });

    lista.style.setProperty('--n', ps.length);
    lista.innerHTML = '';
    ps.forEach((p, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--x', (pts[i].x / ANCHO * 100) + '%');
      li.style.setProperty('--y', pts[i].y / ALTO);
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<i class="punto"></i><span class="parada__nombre"></span><span class="parada__lugar"></span><span class="parada__alt"></span>';
      $('.parada__nombre', b).textContent = p.nombre;
      $('.parada__lugar', b).textContent = p.lugar;
      $('.parada__alt', b).textContent = p.alt < 100 ? 'nivel del mar' : p.alt.toLocaleString('de-DE') + ' m';
      b.addEventListener('click', () => pintarParada(i));
      li.append(b); lista.append(li);
    });
    $$('.pestanas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.via === via));
    $('#ruta-nota').textContent = RUTAS[via].nota;
    if (!quieto) { avance.style.transition = 'none'; avance.style.strokeDashoffset = 1; avance.getBoundingClientRect(); avance.style.transition = ''; }
    pintarParada(parada);
  }

  function pintarParada(i) {
    actual = i;
    const ps = RUTAS[via].paradas, p = ps[i];
    avance.style.strokeDashoffset = 1 - p.tramo;
    $$('li', lista).forEach((li, k) => {
      li.classList.toggle('pasada', k < i);
      li.classList.toggle('activa', k === i);
      $('button', li).setAttribute('aria-current', k === i ? 'step' : 'false');
    });
    $('#e-paso').textContent = `Parada ${i + 1} de ${ps.length}`;
    $('#e-lugar').textContent = `${p.nombre}, ${p.lugar}`;
    $('#anterior').disabled = i === 0;
    $('#siguiente').disabled = i === ps.length - 1;
    $('#e-titulo').textContent = p.titulo;
    $('#e-texto').textContent = p.texto;
    $('#e-papeles').replaceChildren(...p.papeles.map(t => Object.assign(document.createElement('li'), { textContent: t })));
  }

  $('#anterior').addEventListener('click', () => pintarParada(actual - 1));
  $('#siguiente').addEventListener('click', () => pintarParada(actual + 1));
  $$('.pestanas button').forEach(b => b.addEventListener('click', () => pintarVia(b.dataset.via)));
  $$('[data-ver-via]').forEach(a => a.addEventListener('click', () => pintarVia(a.dataset.verVia)));
  pintarVia('maritimo');
  new ResizeObserver(() => { if (dibujo.clientWidth !== ANCHO || dibujo.clientHeight !== ALTO) pintarVia(via, actual); }).observe(dibujo);

  // la primera vez que se ve, la ruta avanza sola hasta la frontera
  if ('IntersectionObserver' in window && !quieto) {
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      if (via === 'maritimo' && actual === 0) pintarParada(3);
    }, { threshold: .6 });
    io.observe($('#perfil'));
  }

  /* ---------- Cotización: arma el mensaje y abre WhatsApp ---------- */
  const form = $('#formulario'), aviso = $('#aviso');
  const revisar = campo => {
    const caja = campo.closest('label');
    let msg = '';
    if (campo.validity.valueMissing || (campo.required && !campo.value.trim())) msg = campo.tagName === 'SELECT' ? 'Elige una opción.' : 'Completa este dato.';
    else if (!campo.validity.valid) msg = campo.dataset.error || 'Revisa este dato.';
    $('.error', caja)?.remove();
    campo.toggleAttribute('aria-invalid', !!msg);
    if (msg) {
      campo.setAttribute('aria-invalid', 'true');
      caja.append(Object.assign(document.createElement('em'), { className: 'error', textContent: msg }));
    }
    return !msg;
  };
  form.addEventListener('input', e => { if (e.target.hasAttribute('aria-invalid')) revisar(e.target); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const malos = $$('input, select, textarea', form).filter(c => !revisar(c));
    if (malos.length) { malos[0].focus(); aviso.textContent = 'Faltan datos: revisa los campos marcados.'; return; }
    const d = Object.fromEntries(new FormData(form));
    const texto = ['Hola, quiero cotizar una importación.', '',
      ['Nombre', d.nombre], ['Empresa', d.empresa], ['Celular', d.celular], ['Correo', d.correo],
      ['Mercancía', d.mercancia], ['Origen', d.origen], ['Destino', d.destino], ['Vía', d.via],
      ['Peso o volumen', d.volumen], ['Detalle', d.detalle]
    ].filter(l => !Array.isArray(l) || l[1].trim()).map(l => Array.isArray(l) ? `${l[0]}: ${l[1].trim()}` : l).join('\n');
    if (!EMPRESA.whatsapp) {
      aviso.textContent = 'El formulario funciona, pero falta poner el número de WhatsApp de la empresa en js/config.js.';
      return;
    }
    window.open(`https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    aviso.textContent = 'Abrimos WhatsApp con tu mensaje. Si no se abrió, permite las ventanas emergentes e inténtalo otra vez.';
  });
})();
