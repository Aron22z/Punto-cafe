// Lo que comparten las siete páginas: modo de color, cabecera, índice, «Pedido», paso entre pantallas, cierre, estado de la barra y WhatsApp.
// Se carga después de config.js y antes del JS de la página. Cada página dice cuál es en <body data-capitulo="2">.
//
// LO QUE UNA PÁGINA PUEDE USAR. Lo que dice «HTML» trae etiquetas: va en innerHTML, no en textContent.
//   Buscar      $(selector, raiz) el primero · $$(selector, raiz) todos, en una lista
//   Datos       buscarCafe(id) · capitulo, el de esta página · siguienteCapitulo · portada y capitulos (los seis) · LOGO, su archivo
//   Escribir    soles(1800) «S/ 1,800» · metros(1910) HTML, «1,910 msnm» · lugarYAltura(cafe) HTML, «Ocobamba, Cusco · 1,910 msnm»
//               gramosYPrecio(cafe) HTML, «100 g · S/ 90», sin que parta de renglón: es lo que va a la vista, junto a un café
//               presentacion(cafe) HTML, «Caja de 100 g» · precioCon(cafe) HTML, «Caja de 100 g · S/ 90»: para las fichas
//               Las dos con precio devuelven AGOTADO, «Se acabó esta cosecha», si el café no tiene precio en config.js
//               enDoce('20:00') «8:00 pm» · Sin el dato, soles() y metros() devuelven un texto vacío
//   Color       gotaColor(cafe) HTML, la gota de su color, que se ve solo en modo «papel» · la clase .de-color, el fondo, que se pinta
//               solo en modo «etiqueta» (base.css, sección 8) · colorDe(cafe) «var(--aya)»
//   Fotos       foto({ archivo, menor, foco, alt, pie }, { carga, ocupa }) HTML, la <figure class="foto">; sin pie, no lo pinta · tamanos(foto, ocupa) los
//               atributos src, srcset y medidas · medida(archivo) [ancho, alto] · empaque(cafe, archivo, alt) HTML, el empaque recortado
//   Estante     piezaCafe(cafe, n, { pagina, atributos, accion }) HTML, el <li> de un café · prepararEstante() mueve la fila; devuelve
//               { situarFlecha, traer }
//   Video       prepararTomas(pantalla) pone los videos de sus .toma y el botón que los pausa
//   Pie         htmlPie() HTML, los enlaces y la nota de propuesta. En un capítulo ya va en el cierre
//   Pedido      contarPedido() unidades guardadas · pintarCuentaPedido(n) pone el número en la cabecera
//   La barra    estadoBarra(fecha) { abierta, texto } · pintarEstadoBarra() escribe en cada .estado-barra. Ya corre sola al cargar y
//               cada minuto: a la página le basta con poner el elemento
//   WhatsApp    enlaceWhatsapp(texto) la dirección · data-whatsapp="mensaje" en un <a> se la pone solo
//   Formularios revisar(form, ['nombre', 'distrito']) marca y avisa lo que falta; true si está completo · marcar y avisar, sus partes
//   Otros       externo, los atributos de un enlace a otra web · sinMovimiento.matches · celular.matches (760 px o menos)
//               cabecera, el elemento · .cerrar dentro de un <dialog> lo cierra · data-aparte="id" (más abajo)
const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

/* El modo de color, en <html data-color>: «papel», o «etiqueta» si la dirección lo pide con ?color=etiqueta. Se recuerda mientras dure
   la pestaña; ?color=papel lo devuelve. Va primero para que nada se pinte en el otro modo. */
{
  const CLAVE = 'punto-color', modos = ['papel', 'etiqueta'];
  let modo = new URLSearchParams(location.search).get('color');
  try {
    if (modos.includes(modo)) sessionStorage.setItem(CLAVE, modo); else modo = sessionStorage.getItem(CLAVE);
  } catch { /* sin almacenamiento, vale solo para esta página */ }
  document.documentElement.dataset.color = modos.includes(modo) ? modo : 'papel';
}

const soles = n => (n || n === 0 ? `S/ ${n.toLocaleString('en-US')}` : '');
const metros = n => (n ? `${n.toLocaleString('en-US')}&nbsp;<span class="u">msnm</span>` : '');
const lugarYAltura = c => [c.lugar, metros(c.altura)].filter(Boolean).join(' · ');
const buscarCafe = id => PUNTO.cafes.find(c => c.id === id);
const colorDe = cafe => `var(--${cafe.id})`;
// Los atributos de tamaño de una foto. Su ancho y su alto están en el nombre (…-1024x576.webp) y se declaran para que nada salte al
// cargar. Si tiene "menor", el navegador elige entre las dos según "ocupa", lo que mide en pantalla. En el celular se dice 45vw
// aunque ocupe casi todo el ancho: así su pantalla de triple densidad no pide la más pesada, que ahí no se nota.
const medida = archivo => archivo.match(/-(\d+)x(\d+)\.\w+$/).slice(1);
function tamanos({ archivo, menor }, ocupa) {
  const [ancho, alto] = medida(archivo);
  const elegir = menor ? ` srcset="${FOTOS + menor} ${medida(menor)[0]}w, ${FOTOS + archivo} ${ancho}w" sizes="(max-width: 760px) 45vw, ${ocupa}"` : '';
  return `src="${FOTOS + archivo}"${elegir} width="${ancho}" height="${alto}"`;
}
const foto = (f, { carga = 'lazy', ocupa = '41vw' } = {}) => {
  const { foco, alt, pie } = f;
  return `
  <figure class="foto"><img loading="${carga}" ${tamanos(f, ocupa)} alt="${alt}"${foco ? ` style="--foco:${foco[0]}% ${foco[1]}%"` : ''}>${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;
};
// Cómo se vende, para el estante, los productores y la suscripción. La cifra no se separa de su unidad; si no cabe, parte antes.
// Un café sin precio en config.js es uno que se acabó: en lugar de cómo se vende, se dice eso.
const AGOTADO = 'Se acabó esta cosecha';
const presentacion = c => `${c.envase} de ${c.gramos}&nbsp;<span class="u">g</span>`;
// El punto que los separa va en .separa: donde la cifra pasa a su propio renglón, la página lo esconde
const precioCon = c => (c.precio ? `${presentacion(c)}<span class="separa">&nbsp;·</span> <span class="cifra">${soles(c.precio).replace(' ', '&nbsp;')}</span>` : AGOTADO);
// A la vista, junto a un café, van solo los gramos y el precio, en un renglón que no se parte
const gramosYPrecio = c => (c.precio ? `${c.gramos}&nbsp;<span class="u">g</span>&nbsp;·&nbsp;${soles(c.precio).replace(' ', '&nbsp;')}` : AGOTADO);
// La gota del color de un café. Es la misma forma del recorte. Si el color es casi blanco lleva filo: sobre papel no se vería.
const FORMA_GOTA = 'M1 .6008C1 .3772.89.3114.5 0C.11.3114 0 .3772 0 .6008A.5.3992 0 0 0 1 .6008Z';
function esCasiBlanco(cafe) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(`--${cafe.id}`).trim();
  const [r, g, b] = [1, 3, 5].map(i => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
  return .2126 * r + .7152 * g + .0722 * b > .74;
}
const gotaColor = c => `<svg class="gota-color${esCasiBlanco(c) ? ' con-filo' : ''}" style="--c:${colorDe(c)}" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${FORMA_GOTA}"/></svg>`;
// La flecha hacia abajo de «Siguiente» y de la primera pantalla en el celular; en la puerta, base.css la gira
const FLECHA = '<svg class="flecha" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1v13M1 9l5 5 5-5"/></svg>';
// El empaque recortado de su foto, para que se vea con su color verdadero sobre el del café. El recorte está en base.css (.envase);
// el de Mamaruntu es distinto, y por eso cada empaque dice de qué café es.
const empaque = (c, archivo = c.pack, alt = '') => `<span class="envase ${c.envase.toLowerCase()}" data-pack="${c.id}"><img ${tamanos({ archivo })} alt="${alt}"></span>`;
// La pieza de un café en el estante: primero quién, después el empaque, el nombre, a qué sabe y, al pie, los gramos con el precio. Toda
// ella es un enlace a su ficha, que vive en Cafés: desde otra página, "pagina" dice en qué archivo. "accion" va debajo, fuera del enlace.
const piezaCafe = (c, n, { pagina = '', atributos = '', accion = '' } = {}) => `
  <li class="de-color" style="--c:${colorDe(c)};--n:${n}"><a class="cafe" href="${pagina}#cafe-${c.id}" data-cafe="${c.id}"${atributos}>
    <span class="cafe-quien">${c.quien}</span>
    <span class="cafe-pack con-sombra">${empaque(c)}</span>
    <span class="cafe-pie"><b class="cafe-nombre">${gotaColor(c)}${c.nombre}</b> <span class="cafe-sabe">${c.sabe}</span> <span class="precio">${gramosYPrecio(c)}</span></span>
  </a>${accion}</li>`;
const enlaceWhatsapp = texto => `https://wa.me/${PUNTO.whatsapp}?text=${encodeURIComponent(texto)}`;
const externo = 'target="_blank" rel="noopener"';

const capitulo = PUNTO.capitulos[Number(document.body.dataset.capitulo)];
const aqui = c => (c === capitulo ? ' aria-current="page"' : '');
const LOGO = `${FOTOS}2024/04/punto-logo@4x.png`;

/* Cabecera, índice y el recorte de la gota */
const [portada, ...capitulos] = PUNTO.capitulos;
const siguienteCapitulo = capitulos[(capitulos.indexOf(capitulo) + 1) % capitulos.length];      // el último lleva al primero, no a la portada
const logo = `<a class="logo" href="${portada.archivo}" aria-label="Punto, ir a la portada"><img src="${LOGO}" width="414" height="139" alt="punto"></a>`;
document.body.insertAdjacentHTML('afterbegin', `
  <a class="saltar" href="#contenido">Ir al contenido</a>
  <header class="cabecera">
    ${logo}
    <nav class="indice" aria-label="Índice">${capitulos.map(c => `<a href="${c.archivo}"${aqui(c)}><span>${c.nombre}</span></a>`).join('')}</nav>
    <button class="abrir-indice" type="button" aria-haspopup="dialog">Índice</button>
    <a class="abrir-pedido" href="${PUNTO.capitulos.find(c => c.nombre === 'Cafés').archivo}#pedido">Pedido <span class="cuenta" hidden>0</span></a>
  </header>`);
document.body.insertAdjacentHTML('beforeend', `
  <dialog class="ventana-indice" aria-label="Índice">
    <div class="ventana-indice-cabeza">${logo}<button class="cerrar mono" type="button">Cerrar</button></div>
    <nav aria-label="Capítulos" class="medio">
      <a class="mono enlace portada-enlace" href="${portada.archivo}"${aqui(portada)}>${portada.numero} ${portada.nombre}</a>
      <ol>${capitulos.map(c => `<li><a href="${c.archivo}"${aqui(c)}><span class="mono">${c.numero}</span><b>${c.nombre}</b><i>${c.frase}</i></a></li>`).join('')}</ol>
    </nav>
  </dialog>
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="recorte-gota" clipPathUnits="objectBoundingBox"><path d="${FORMA_GOTA}"/></clipPath></svg>`);
const cabecera = $('.cabecera');
$('.abrir-indice').addEventListener('click', () => $('.ventana-indice').showModal());

/* «Pedido», en la cabecera de todas las páginas. El pedido lo arma pedido.js, en Cafés y en la portada; aquí solo se cuenta lo guardado,
   con sus mismas reglas: cafés que se venden y hasta 20 de cada uno. */
const CLAVE_PEDIDO = 'punto-pedido';
function contarPedido() {
  try {
    return Object.entries(JSON.parse(localStorage.getItem(CLAVE_PEDIDO)) || {})
      .reduce((suma, [id, n]) => suma + (buscarCafe(id)?.precio && n > 0 ? Math.min(20, Math.floor(n)) : 0), 0);
  } catch { return 0; }                      // sin almacenamiento, o con algo que no se entiende
}
// pedido.js le pasa su propio total: si el navegador no deja guardar, el número sigue siendo el del panel
function pintarCuentaPedido(n = contarPedido()) {
  $$('.abrir-pedido').forEach(boton => {
    $('.cuenta', boton).textContent = n;
    $('.cuenta', boton).hidden = n === 0;
    boton.setAttribute('aria-label', `Pedido: ${n} ${n === 1 ? 'café' : 'cafés'}`);
  });
}
pintarCuentaPedido();
addEventListener('storage', e => { if (e.key === CLAVE_PEDIDO || e.key === null) pintarCuentaPedido(); });      // cambió en otra pestaña
addEventListener('pageshow', e => { if (e.persisted) pintarCuentaPedido(); });      // se volvió con «atrás» a una página guardada

/* Las ventanas emergentes se cierran con su botón, con Esc o tocando fuera de ellas */
document.addEventListener('click', e => {
  const ventana = e.target.closest('dialog');
  if (!ventana) return;
  const r = ventana.getBoundingClientRect();
  const fuera = e.target === ventana && e.detail && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  if (fuera || e.target.closest('.cerrar')) ventana.close();
});

/* El pie de la página, en su última pantalla: el cierre de un capítulo o el índice de la portada. Va dentro de una pantalla: ahí un
   <footer> no cuenta como pie de página para los lectores de pantalla, y por eso es una <section> con nombre. */
const htmlPie = () => `
    <section class="pie" aria-label="Pie de página">
      <ul>
        <li><a href="${PUNTO.instagram}" ${externo}>Instagram</a></li>
        <li><a href="${PUNTO.facebook}" ${externo}>Facebook</a></li>
        <li><a href="mailto:${PUNTO.correo}">${PUNTO.correo}</a></li>
        <li><a href="mailto:${PUNTO.correo}?subject=Quiero%20recibir%20el%20bolet%C3%ADn">Boletín</a></li>
        <li><a href="${PUNTO.privacidad}" ${externo}>Privacidad</a></li>
      </ul>
      <p class="pie-nota">Propuesta de Folio. No es la web oficial de Punto Café.</p>
    </section>`;

/* El cierre de cada capítulo, siempre en su propia pantalla: la puerta al siguiente, sobre su foto, y el pie.
   La foto es "puerta", en config.js, o si no la tiene, "foto". Llena la ventana: si tiene "grande", el navegador puede elegirla. Con
   "dePie" lleva otra para la ventana más alta que ancha, con su propio foco: una foto apaisada ahí se quedaría en una franja. */
function htmlCierre({ archivo, nombre, frase, foto, puerta: f = foto }) {
  const juego = f => [f.menor, f.archivo, f.grande].filter(Boolean).map(a => `${FOTOS + a} ${medida(a)[0]}w`).join(', ');
  const foco = f => `${f.foco[0]}% ${f.foco[1]}%`, ocupa = 'sizes="(max-width: 760px) 60vw, 100vw"', { dePie } = f;
  const [ancho, alto] = medida(f.archivo);
  // --acerca se usa solo con la ventana de pie: es la de la foto que se ve ahí
  const img = `<img src="${FOTOS + f.archivo}" srcset="${juego(f)}" ${ocupa} width="${ancho}" height="${alto}" loading="lazy" alt="" style="--foco:${foco(f)};${dePie ? `--foco-de-pie:${foco(dePie)};` : ''}--acerca:${(dePie || f).acerca || 1}">`;
  return `
  <section class="pantalla cierre" id="lo-que-sigue" data-tono="oscuro" aria-label="Siguiente capítulo">
    <a class="puerta" href="${archivo}">${dePie ? `<picture><source media="(orientation: portrait)" srcset="${juego(dePie)}" ${ocupa}>${img}</picture>` : img}<b>${nombre}</b> <span><i>${frase}</i>${FLECHA}</span></a>${htmlPie()}
  </section>`;
}

/* En el celular, lo que no entra en una pantalla pasa a la suya. Las piezas con data-aparte="id" salen de su pantalla y forman otra
   con esa dirección, justo después; en un ancho mayor vuelven a su sitio.
   La pantalla nueva se llama como dice la primera pieza, con aria-labelledby o con data-aparte-nombre.
   Las piezas quedan como están escritas; si ahí deben leerse en otro orden, data-aparte-orden="1" (2, 3…) la pone detrás de las que no
   lo llevan. Así Tab y el lector de pantalla siguen lo que se ve, cosa que «order», en CSS, no hace. */
const celular = matchMedia('(max-width: 760px)');
const apartes = new Map();       // id → la pantalla nueva, la pantalla de donde salen sus piezas, y cada pieza con la marca de su sitio
function anotarApartes() {
  $$('[data-aparte]').forEach(pieza => {
    const id = pieza.dataset.aparte, madre = pieza.closest('.pantalla');
    if (!apartes.has(id)) {
      const seccion = madre.cloneNode(false);
      seccion.id = id;
      const titulo = pieza.getAttribute('aria-labelledby'), nombre = pieza.dataset.aparteNombre;
      if (titulo) seccion.setAttribute('aria-labelledby', titulo); else seccion.removeAttribute('aria-labelledby');
      if (nombre) seccion.setAttribute('aria-label', nombre);
      apartes.set(id, { seccion, madre, piezas: [] });
    }
    const marca = document.createComment(id);
    pieza.before(marca);
    apartes.get(id).piezas.push({ pieza, marca });
  });
  const orden = ({ pieza }) => Number(pieza.dataset.aparteOrden) || 0;
  apartes.forEach(({ piezas }) => piezas.sort((a, b) => orden(a) - orden(b)));
}
function repartir() {
  // Al revés: cada una se pone justo detrás de su madre, y así quedan en el orden en que están escritas
  [...apartes.values()].reverse().forEach(({ seccion, madre, piezas }) => {
    if (celular.matches) { seccion.append(...piezas.map(p => p.pieza)); madre.after(seccion); }
    else { piezas.forEach(({ pieza, marca }) => marca.after(pieza)); seccion.remove(); }
  });
}

/* El paso entre pantallas. Lo hace el navegador con scroll-snap; aquí van «Siguiente», los puntos, el teclado y una ayuda para la
   rueda (acompanar). Cómo funciona todo junto está al inicio de base.css.
   La portada no lleva cierre: su última pantalla ya es el índice de los seis capítulos. */
function prepararPantallas() {
  const conAjuste = matchMedia('(min-height: 560px)');
  const dos = n => String(n).padStart(2, '0');
  let pantallas, ultima, actual = 0, pendiente = false;

  if (capitulo !== portada) $('main').insertAdjacentHTML('beforeend', htmlCierre(siguienteCapitulo));
  anotarApartes();
  // Antes de <main>: así Tab llega a «Siguiente» al salir de la cabecera. Al final no se alcanzaría: en la última está escondido
  $('main').insertAdjacentHTML('beforebegin', `
    <nav class="avance" aria-label="Pantallas de ${capitulo === portada ? 'la portada' : 'este capítulo'}">
      <a class="siguiente" href="#">Siguiente ${FLECHA}</a>
      <div class="contador"></div>
    </nav>`);
  const avance = $('.avance');
  montar();
  function montar() {
    repartir();
    pantallas = $$('.pantalla');
    ultima = pantallas.length - 1;
    pantallas.forEach(p => { p.tabIndex = -1; });
    $('.contador', avance).innerHTML = `
      <p class="oculto">Pantalla <span class="numero"></span> / ${dos(pantallas.length)}</p>
      <div class="puntos">${pantallas.map((p, i) => `<a href="#${p.id}" aria-label="Pantalla ${i + 1} de ${pantallas.length}"></a>`).join('')}</div>`;
    // Donde no hay barra, la flecha de la primera pantalla (base.css la muestra solo ahí)
    $('.hay-mas')?.remove();
    pantallas[0].insertAdjacentHTML('beforeend', `<a class="hay-mas" href="#${pantallas[1].id}" aria-label="Pantalla siguiente">${FLECHA}</a>`);
  }

  // Las pantallas con entrada (base.css, sección 8) esperan a que se llegue a ellas y a que su foto haya cargado
  if (!sinMovimiento.matches) $$('.con-entrada').forEach(p => p.classList.add('espera'));
  const entrando = new WeakSet();
  async function entrar(p) {
    if (!p.classList.contains('espera') || entrando.has(p)) return;
    entrando.add(p);
    const cargadas = Promise.all($$('.foto img, .ventana img', p).map(img => img.decode().catch(() => {})));
    await Promise.race([cargadas, new Promise(listo => setTimeout(listo, 2500))]);
    p.classList.remove('espera');
  }

  // Ir a una pantalla. Mientras dura el paso, "destino" es la pantalla a la que va y "meta" la altura exacta donde termina.
  let destino = null, meta = 0, reloj, insistio = false;
  const caja = i => pantallas[i].getBoundingClientRect();
  const enMeta = () => Math.abs(scrollY - meta) <= 1;
  const deslizar = (top, comoVa = 'smooth') => scrollTo({ top, behavior: sinMovimiento.matches ? 'instant' : comoVa });
  function irA(i, top = caja(i).top + scrollY) {
    destino = i;
    meta = Math.max(0, Math.min(top, document.documentElement.scrollHeight - innerHeight));
    clearTimeout(reloj);
    reloj = setTimeout(reposar, 1200);       // por si nunca llega
    deslizar(meta);
    if (enMeta()) llegar();
  }
  function llegar() { clearTimeout(reloj); actual = partida = destino; reposo = meta; destino = null; insistio = false; }
  const irAnterior = i => irA(i, Math.max(caja(i).top, caja(i).bottom - innerHeight) + scrollY);   // si es larga, se llega a su final

  // Si la pantalla es más alta que la ventana, primero se termina de leer y después se pasa a la otra.
  function avanzar() {
    if (destino !== null) { if (destino < ultima) irA(destino + 1); return; }
    const resto = caja(actual).bottom - innerHeight;
    if (resto > 8) deslizar(scrollY + Math.min(resto, innerHeight * .8));
    else if (actual < ultima) irA(actual + 1);
  }
  function retroceder() {
    if (destino !== null) return irA(Math.max(0, destino - 1));
    const resto = -caja(actual).top;
    if (resto > 8) deslizar(scrollY - Math.min(resto, innerHeight * .8));
    else if (actual > 0) irA(actual - 1);
  }

  // Un gesto, una pantalla. scroll-snap elige siempre el borde más cercano: con unas muescas de rueda es el mismo del que se salió,
  // y la página regresa. Por eso, si desde el reposo empieza a moverse en un sentido, aquí se completa ese paso ("partida" es la
  // pantalla de donde sale y "reposo", la altura en que estaba). Después se sostiene: la inercia del mismo gesto no se la lleva más
  // allá. Da otro paso si, ya en su sitio, la página estuvo quieta un instante y la vuelven a empujar (otra muesca de la rueda), o si
  // pasado un segundo la siguen empujando con fuerza. No se escucha la rueda ni se frena nada: solo se mira hacia dónde va la página.
  // Con el dedo o arrastrando la barra de desplazamiento no hace falta y no actúa.
  const OTRO_PASO = 1000;                    // ms entre un paso y otro mientras el gesto no termina
  const QUIETA = 40;                         // ms sin moverse para dar por terminado el gesto: la inercia empuja en cada cuadro
  let partida = 0, reposo = 0, paso = null, dedos = 0, aMano = false, calma, ultimoMovimiento = 0;
  function darPaso(sentido) {
    const r = caja(partida), techo = r.top + scrollY, fondo = Math.max(techo, r.bottom + scrollY - innerHeight);
    paso = { desde: performance.now() };
    // Si la pantalla es más alta que la ventana, primero se llega a su borde
    if (sentido > 0 && reposo < fondo - 8) irA(partida, fondo);
    else if (sentido < 0 && reposo > techo + 8) irA(partida, techo);
    else if (sentido > 0 && partida < ultima) irA(partida + 1);
    else if (sentido < 0 && partida > 0) irAnterior(partida - 1);
    else paso = null;
  }
  function acompanar() {
    const ahora = performance.now(), hueco = ahora - ultimoMovimiento;
    ultimoMovimiento = ahora;
    if (paso && destino === null && hueco > QUIETA) paso.libre = true;
    clearTimeout(calma);
    calma = setTimeout(reposar, 140);
    if (destino !== null) { if (enMeta()) llegar(); return; }
    if (aMano || !conAjuste.matches) return;
    if (paso) {
      const corrida = scrollY - meta;
      if (Math.abs(corrida) < 2) return;
      if (paso.libre) { if (Math.abs(corrida) > 40) darPaso(Math.sign(corrida)); return; }      // menos que eso es la cola de la inercia
      if (Math.abs(corrida) > 14 && performance.now() - paso.desde > OTRO_PASO) darPaso(Math.sign(corrida));
      else irA(partida, meta);
      return;
    }
    const r = caja(partida), poco = d => d > 16 && d < innerHeight / 2;
    if (poco(innerHeight - r.bottom)) darPaso(1);
    else if (poco(r.top)) darPaso(-1);
  }
  // La página lleva un instante quieta: terminó el gesto
  function reposar() {
    if (dedos) return;
    if (destino !== null) {                  // el paso se quedó a medias: se termina
      if (!enMeta() && !insistio) { insistio = true; return irA(destino, meta); }
      deslizar(meta, 'instant');
      llegar();
    }
    paso = null;
    aMano = false;
    situar();
    const r = caja(actual);
    const alTope = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    const aMedias = r.top > 1 ? !alTope : r.top < -1 && r.bottom < innerHeight - 1;
    partida = actual;
    reposo = scrollY;
    if (conAjuste.matches && aMedias) irA(actual);
    // Si se entró por la dirección de una pantalla, la dirección sigue a la que se está viendo
    if (enDireccion(location.hash) >= 0) history.replaceState(history.state, '', `#${pantallas[actual].id}`);
  }
  // Qué pantalla corresponde a una dirección. Una pieza apartada responde a la suya aunque esté dentro de otra pantalla.
  function enDireccion(direccion) {
    const id = direccion.slice(1);
    if (!id) return -1;
    const pieza = document.getElementById(id) || $$('[data-aparte]').find(p => p.dataset.aparte === id);
    return pantallas.indexOf(pieza?.closest('.pantalla'));
  }

  // Cabecera y avance toman el tono de la pantalla que tienen detrás, y su color de fondo si les pasa texto por debajo
  function vestir(barra, y, arriba) {
    const p = pantallas.findLast(q => q.getBoundingClientRect().top <= y) || pantallas[0];
    const r = p.getBoundingClientRect();
    const larga = !conAjuste.matches || r.height > innerHeight + 8;
    barra.dataset.tono = p.dataset.tono;
    barra.style.setProperty('--fondo', getComputedStyle(p).backgroundColor);
    barra.classList.toggle('con-fondo', larga && (arriba ? r.top < -4 : r.bottom > innerHeight + 4));
  }
  function situar() { actual = Math.max(0, pantallas.findLastIndex((p, i) => caja(i).top <= innerHeight / 2)); }
  function actualizar() {
    pendiente = false;
    vestir(cabecera, cabecera.offsetHeight / 2, true);
    // En una ventana baja la primera pantalla pasa del borde: ahí la flecha quedaría cortada, y sobra
    const flecha = $('.hay-mas');
    if (flecha) flecha.hidden = pantallas[0].offsetHeight > innerHeight + 4;
    vestir(avance, innerHeight - 28, false);      // a media barra
    situar();
    if (destino === null || destino === actual) entrar(pantallas[actual]);       // no las que solo se cruzan de camino a otra
    $('.numero', avance).textContent = dos(actual + 1);
    $$('.puntos a', avance).forEach((a, i) => { if (i === actual) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    // En la pantalla del pie ya no hay otra después: «Siguiente» se esconde y los puntos suben sobre él
    const pie = $('.pie', pantallas[actual]), boton = $('.siguiente', avance);
    if (pie) avance.style.setProperty('--alto-pie', `${pie.offsetHeight}px`);
    avance.classList.toggle('en-cierre', !!pie);
    if (pie && document.activeElement === boton) pantallas[actual].focus({ preventScroll: true });
    boton.hidden = !!pie;
    boton.href = `#${pantallas[Math.min(actual + 1, ultima)].id}`;
  }
  const pedirCuadro = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } };
  addEventListener('scroll', pedirCuadro, { passive: true });
  addEventListener('resize', pedirCuadro);
  addEventListener('load', pedirCuadro);
  actualizar();
  partida = actual;                          // al recargar, el navegador vuelve a donde se estaba
  reposo = scrollY;

  addEventListener('scroll', acompanar, { passive: true });
  addEventListener('touchstart', e => { dedos = e.touches.length; aMano = true; destino = null; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(fin => addEventListener(fin, e => { dedos = e.touches.length; clearTimeout(calma); calma = setTimeout(reposar, 140); }, { passive: true }));
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.clientX >= document.documentElement.clientWidth) aMano = true; });

  // Al girar el celular o cambiar el ancho de la ventana se reparte de nuevo, sin moverse de lo que se estaba viendo
  celular.addEventListener('change', () => {
    const { id } = pantallas[actual];
    montar();
    destino = paso = null;
    actual = partida = Math.max(0, enDireccion(`#${id}`));
    deslizar(caja(actual).top + scrollY, 'instant');
    reposo = scrollY;
    actualizar();
  });

  // Se puede entrar por la dirección de una pantalla: productores.html#familia-solorzano
  const pedida = enDireccion(location.hash);
  if (pedida > 0) { partida = pedida; deslizar(caja(pedida).top + scrollY, 'instant'); reposo = scrollY; }

  // Con el teclado, el foco acompaña a la pantalla: así Tab sigue desde ella y el lector de pantalla dice su título. Si ya está
  // dentro (la tecla solo bajó un tramo de una pantalla larga), se queda donde estaba.
  function enfocar(p = pantallas[destino ?? actual]) { if (!p.contains(document.activeElement)) p.focus({ preventScroll: true }); }
  const conTeclado = clic => clic.detail === 0;

  $('.siguiente', avance).addEventListener('click', e => {
    const antes = actual;
    e.preventDefault();
    avanzar();
    if (conTeclado(e) && (destino ?? actual) !== antes) enfocar();
  });
  // Con «atrás» se vuelve a la pantalla que dice la dirección; sin ninguna, a la primera
  addEventListener('popstate', () => {
    const i = location.hash ? enDireccion(location.hash) : 0;
    if (i < 0) return;
    irA(i);
    enfocar(pantallas[i]);
  });
  // Los enlaces a una pantalla de la misma página (los puntos, la flecha del celular, los nombres de Productores)
  document.addEventListener('click', e => {
    const enlace = e.target.closest('a[href^="#"]:not(.siguiente)');
    if (!enlace) return;
    if (enlace.hash === '#contenido') { e.preventDefault(); pantallas[actual].focus({ preventScroll: true }); return; }
    const i = enDireccion(enlace.hash);
    if (i < 0) return;
    e.preventDefault();
    if (!enlace.closest('.avance, .hay-mas')) { history.pushState(null, '', enlace.hash); pantallas[i].focus({ preventScroll: true }); }
    irA(i);
    if (conTeclado(e)) enfocar(pantallas[i]);
  });

  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return;
    if (e.target.closest('input, select, textarea, [contenteditable]')) {
      // En un campo de texto, AvPág y RePág no hacen nada: el navegador movería la página y el campo quedaría fuera de la vista
      if (e.target.matches('input') && (e.key === 'PageDown' || e.key === 'PageUp')) e.preventDefault();
      return;
    }
    if (e.key === ' ' && e.target.closest('button')) return;       // en un botón, la barra espaciadora lo pulsa
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) avanzar();
    else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === ' ') retroceder();
    else if (e.key === 'Home') irA(0);
    else if (e.key === 'End') irA(ultima, document.documentElement.scrollHeight);
    else return;
    e.preventDefault();
    enfocar();
  });
}

/* El estado de la barra. Hora de Lima: siempre UTC-5, no cambia en el año. La fecha se maneja como si Lima fuera UTC. */
{
  const UN_DIA = 864e5;
  const enLima = fecha => new Date(fecha.getTime() - 5 * 3600e3);
  const aMinutos = hora => hora.split(':').reduce((h, m) => h * 60 + Number(m), 0);
  const enDoce = hora => {
    const [h, m] = hora.split(':').map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, '0')}\u00a0${h < 12 ? 'am' : 'pm'}`;   // la hora no se separa de su am o pm
  };
  const viernesSanto = anio => {
    // Algoritmo de Meeus para el domingo de Pascua
    const a = anio % 19, b = Math.floor(anio / 100), c = anio % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = (h + l - 7 * m + 114) % 31 + 1;
    return new Date(Date.UTC(anio, mes - 1, dia - 2));
  };
  const horarioDe = fecha => {
    const clave = `${fecha.getUTCDate()}/${fecha.getUTCMonth() + 1}`;
    const viernes = viernesSanto(fecha.getUTCFullYear());
    const santo = [0, 1].some(d => Math.floor((viernes - d * UN_DIA) / UN_DIA) === Math.floor(fecha / UN_DIA));      // jueves o viernes
    const { semana, domingo, feriado } = PUNTO.horario;
    return {
      porConfirmar: PUNTO.porConfirmar.includes(clave),
      horas: santo || PUNTO.feriados.includes(clave) ? feriado : fecha.getUTCDay() === 0 ? domingo : semana,
    };
  };
  const estadoBarra = (fecha = new Date()) => {
    const hoy = enLima(fecha), minuto = hoy.getUTCHours() * 60 + hoy.getUTCMinutes();
    const { porConfirmar, horas: [abre, cierra] } = horarioDe(hoy);
    if (porConfirmar && minuto < aMinutos(cierra)) return { abierta: false, texto: 'Hoy es feriado: confirma por WhatsApp antes de venir' };
    if (minuto < aMinutos(abre)) return { abierta: false, texto: `Hoy abrimos a las ${enDoce(abre)}` };
    if (minuto < aMinutos(cierra)) return { abierta: true, texto: `Abierto ahora, hasta las ${enDoce(cierra)}` };
    const manana = horarioDe(new Date(hoy.getTime() + UN_DIA));
    const yaCerramos = porConfirmar ? '' : 'Ya cerramos. ';      // en un día por confirmar no consta que se haya abierto
    return { abierta: false, texto: yaCerramos + (manana.porConfirmar ? 'Mañana es feriado: confirma por WhatsApp' : `Mañana abrimos a las ${enDoce(manana.horas[0])}`) };
  };
  // La portada y Punto Café dicen lo mismo porque lo escribe esta función en las dos
  const pintarEstadoBarra = () => {
    const { abierta, texto } = estadoBarra();
    $$('.estado-barra').forEach(e => {
      if (e.textContent !== texto) e.textContent = texto;
      e.classList.toggle('abierta', abierta);
    });
  };
  Object.assign(window, { enDoce, estadoBarra, pintarEstadoBarra });
  setInterval(pintarEstadoBarra, 60000);
}

/* El estante: .estante-marco con la fila (.estante) y su flecha (.mover). La página pinta antes las piezas, con piezaCafe(). */
function prepararEstante() {
  const fila = $('.estante'), mover = $('.mover');
  const margen = () => parseFloat(getComputedStyle(fila).paddingLeft);

  // De la pieza que asoma por el borde se ve solo su empaque: sus textos aparecen cuando la pieza entra (.asoma, en base.css)
  const vista = new IntersectionObserver(piezas => piezas.forEach(({ target, intersectionRatio }) =>
    target.classList.toggle('asoma', intersectionRatio < .8)), { root: fila, threshold: .8 });
  $$('li', fila).forEach(li => vista.observe(li));

  // La flecha trae las que faltan, desde la primera que no se ve entera; al llegar al final, vuelve al inicio
  mover.innerHTML = FLECHA;
  const alFinal = () => fila.scrollLeft + fila.clientWidth >= fila.scrollWidth - 2;
  function situarFlecha() {
    const final = alFinal();
    mover.hidden = fila.scrollWidth <= fila.clientWidth + 2;
    mover.classList.toggle('al-inicio', final);
    mover.setAttribute('aria-label', final ? 'Volver al primer café' : 'Ver más cafés');
  }
  mover.addEventListener('click', () => {
    const f = fila.getBoundingClientRect();
    const siguiente = $$('li:not([hidden])', fila).find(li => li.getBoundingClientRect().right > f.right + 2);
    const left = alFinal() || !siguiente ? 0 : fila.scrollLeft + siguiente.getBoundingClientRect().left - f.left - margen();
    fila.scrollTo({ left, behavior: sinMovimiento.matches ? 'instant' : 'smooth' });
  });
  fila.addEventListener('scroll', situarFlecha, { passive: true });
  new ResizeObserver(situarFlecha).observe(fila);

  // Donde la fila se desliza de lado, Tab puede dejar una pieza cortada por el borde: la fila la trae entera. Solo se mueve la fila, no
  // la pantalla.
  function traer(dentro) {
    const r = dentro.closest('li').getBoundingClientRect(), f = fila.getBoundingClientRect();
    if (r.left < f.left || r.right > f.right) fila.scrollTo({ left: fila.scrollLeft + r.left - f.left - margen(), behavior: 'instant' });
  }
  fila.addEventListener('focusin', e => {
    if (e.target.matches(':focus-visible')) requestAnimationFrame(() => traer(e.target));      // después del ajuste que hace el navegador
  });
  return { situarFlecha, traer };
}

/* Los videos de una pantalla. Cada uno es una .toma con su foto fija, que es su primer cuadro:
     <div class="toma" data-video="folio/fachada-900x900.mp4" data-video-menor="folio/fachada-600x600.mp4"><img …></div>
   El <video> y el botón que los pausa a todos se crean aquí: quien pide menos movimiento o ahorra datos se queda con las fotos, sin pedir
   ningún video y sin botón. Corren solo mientras su pantalla se ve y la pestaña está delante. La pausa se recuerda en la pestaña. */
function prepararTomas(pantalla) {
  if (sinMovimiento.matches || navigator.connection?.saveData) return;
  const CLAVE = 'punto-video';
  let enPausa = false, aLaVista = false, bloqueado = false;
  try { enPausa = sessionStorage.getItem(CLAVE) === 'pausa'; } catch { /* sin almacenamiento, vale solo para esta página */ }

  let videos = $$('.toma[data-video]', pantalla).map(toma => {
    const video = document.createElement('video');
    // Sin sonido, y dicho antes de darle el archivo: es lo que el navegador exige para que corra solo
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto', disablePictureInPicture: true, tabIndex: -1 });
    video.setAttribute('aria-hidden', 'true');      // lo que se ve ya lo dice el alt de la foto
    video.dataset.src = FOTOS + (celular.matches ? toma.dataset.videoMenor : toma.dataset.video);
    // Se ve cuando ya bajó lo suficiente para correr sin cortes; hasta entonces queda la foto. Se pide que corra desde antes porque hay
    // navegadores que no bajan el video hasta ese momento, y por eso, al aparecer, vuelve a su primer cuadro: el de la foto.
    const asomar = () => {
      if (video.paused || video.readyState < HTMLMediaElement.HAVE_ENOUGH_DATA || video.classList.contains('corre')) return;
      if (video.currentTime > .1) video.currentTime = 0;
      video.classList.add('corre');
    };
    ['playing', 'canplaythrough'].forEach(cuando => video.addEventListener(cuando, asomar));
    video.addEventListener('error', () => quitar(video));      // no está o no se puede leer: queda la foto
    toma.append(video);
    return video;
  });
  if (!videos.length) return;

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'mando-tomas';
  boton.addEventListener('click', () => {
    if (bloqueado) bloqueado = false; else enPausa = !enPausa;
    try { sessionStorage.setItem(CLAVE, enPausa ? 'pausa' : 'corre'); } catch { /* ídem */ }
    aplicar();
  });
  pantalla.append(boton);

  function quitar(video) {
    video.remove();
    videos = videos.filter(v => v !== video);
    if (!videos.length) boton.remove();
  }
  function rotular() {
    boton.textContent = bloqueado ? 'Reproducir' : enPausa ? 'Reanudar' : 'Pausa';
    boton.setAttribute('aria-label', bloqueado ? 'Reproducir los videos' : enPausa ? 'Reanudar los videos' : 'Pausa de los videos');
    boton.setAttribute('aria-pressed', enPausa || bloqueado);
  }
  function aplicar() {
    const corren = !enPausa && !bloqueado && aLaVista && !document.hidden;
    videos.forEach(video => {
      if (!corren) return video.pause();
      if (!video.src) video.src = video.dataset.src;      // se pide la primera vez que va a correr, no antes
      // Si el navegador no deja que corra solo, lo ofrece el botón. Cualquier otro rechazo es una pausa a medio cargar o un archivo que
      // falló, y de eso ya se encarga «error».
      video.play().catch(e => { if (e.name === 'NotAllowedError') { bloqueado = true; aplicar(); } });
    });
    rotular();
  }
  // El margen de -1 px: la pantalla de al lado toca el borde de la ventana y no cuenta como vista
  new IntersectionObserver(([{ isIntersecting }]) => { aLaVista = isIntersecting; aplicar(); }, { rootMargin: '-1px' }).observe(pantalla);
  document.addEventListener('visibilitychange', aplicar);
  addEventListener('pageshow', e => { if (e.persisted) aplicar(); });      // se volvió con «atrás» a una página guardada
  sinMovimiento.addEventListener('change', () => { if (sinMovimiento.matches) [...videos].forEach(quitar); });
  rotular();
}

/* Los campos que faltan en un formulario (el pedido y la suscripción). Cada uno se marca y queda unido al .aviso-error de su
   formulario; al escribir en él deja de estar marcado. */
const ROTULOS = { nombre: 'tu nombre', distrito: 'tu distrito' };
const marcados = form => $$('[aria-invalid]', form);
function marcar(campo, falta) {
  if (falta) {
    campo.setAttribute('aria-invalid', 'true');
    campo.setAttribute('aria-describedby', $('.aviso-error', campo.form).id);
  } else ['aria-invalid', 'aria-describedby'].forEach(a => campo.removeAttribute(a));
}
function avisar(form) {
  const aviso = $('.aviso-error', form), faltan = marcados(form);
  aviso.hidden = !faltan.length;
  if (faltan.length) aviso.textContent = `${faltan.length > 1 ? 'Faltan' : 'Falta'} ${faltan.map(c => ROTULOS[c.name]).join(' y ')}.`;
}
// Marca los que faltan y lleva el foco al primero. Devuelve true si está completo.
function revisar(form, nombres) {
  nombres.forEach(n => marcar(form[n], !form[n].value.trim()));
  avisar(form);
  marcados(form)[0]?.focus();
  return !marcados(form).length;
}
document.addEventListener('input', e => {
  if (!e.target.matches('[aria-invalid]') || !e.target.value.trim()) return;
  marcar(e.target, false);
  avisar(e.target.form);
});

/* Enlaces que abren un chat con el mensaje ya empezado */
function prepararWhatsapp() {
  $$('[data-whatsapp]').forEach(a => { a.href = enlaceWhatsapp(a.dataset.whatsapp); a.target = '_blank'; a.rel = 'noopener'; });
}

// Se espera al JS de la página, que puede pintar pantallas y enlaces
addEventListener('DOMContentLoaded', () => { pintarEstadoBarra(); prepararPantallas(); prepararWhatsapp(); });
