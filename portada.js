// La portada: los videos del local, los cuatro cafés para empezar y el índice de la última pantalla.
prepararTomas($('#inicio'));

/* 2. «Ver la carta». En el celular los renglones de la carta forman su propia pantalla en Punto Café, después de la foto: lleva a ellos. */
const carta = $('a[href$="#la-carta"]');
const apuntarCarta = () => { carta.hash = celular.matches ? 'lo-que-se-sirve' : 'la-carta'; };
celular.addEventListener('change', apuntarCarta);
apuntarCarta();

/* 3. Para llevar. Las piezas son las del estante de Cafés, y cada una abre allá su ficha. «Agregar» usa el pedido de siempre (pedido.js).
   Un café sin precio ya dice «Se acabó esta cosecha» y no lleva botón. */
const elegidos = (PUNTO.destacados ?? []).map(buscarCafe).filter(Boolean);
const destacados = elegidos.length ? elegidos : PUNTO.cafes.slice(0, 4);      // sin la lista, o si ninguno de sus id existe
$('.estante').innerHTML = destacados.map((c, i) => piezaCafe(c, i, {
  pagina: 'cafes.html',
  accion: c.precio ? `<button class="boton agregar" type="button" data-agregar="${c.id}" aria-label="Agregar ${c.nombre} al pedido">Agregar</button>` : '',
})).join('');
prepararEstante();
$('.estante').addEventListener('click', e => {
  const boton = e.target.closest('[data-agregar]');
  if (boton) agregarAlPedido(boton.dataset.agregar);
});

/* 4. El índice: al señalar una puerta cambian la línea, la foto de la gota y su pie.
   Las líneas y los pies están puestos desde el inicio, uno sobre otro, y solo cambia cuál se ve: nada se mueve de sitio.
   La primera línea y la primera foto están en index.html: se ven al entrar y vuelven al salir de las puertas. */
const fotosPortada = [...new Map(PUNTO.capitulos.map(c => [c.foto.archivo, c.foto])).values()];   // una por archivo
const indice = $('#todo-punto'), gota = $('.ventana-gota'), puertas = $('.puertas-lista');

indice.insertAdjacentHTML('beforeend', htmlPie());
$('.pie', indice).dataset.aparte = 'puertas';      // en el celular va con las seis puertas, en la última pantalla
$('.puertas-lineas').insertAdjacentHTML('beforeend', capitulos.map((c, i) => `<p id="linea-${i + 1}">${c.linea}</p>`).join(''));
$('.puertas-lugar').innerHTML = fotosPortada.map((f, i) => `<span${i ? '' : ' class="puesta"'}>${f.pie}</span>`).join('');
$('ol', puertas).innerHTML = capitulos.map((c, i) => `
  <li><a href="${c.archivo}" aria-describedby="linea-${i + 1}">${c.nombre}</a></li>`).join('');

// Una imagen por archivo: la primera es la que ya está en la gota; las demás se crean la primera vez que hacen falta
const enVentana = new Map([[fotosPortada[0], $('img', gota)]]);
function ponerFoto(f) {
  if (!enVentana.has(f)) {
    const img = Object.assign(new Image(), { alt: f.alt });
    const foco = `${f.foco[0]}% ${f.foco[1]}%`, acerca = f.acerca || 1;
    Object.assign(img.style, { objectPosition: foco, transformOrigin: foco, scale: acerca });
    if (f.menor) Object.assign(img, { sizes: `${16 * acerca}vw`, srcset: [f.menor, f.archivo].map(a => `${FOTOS + a} ${medida(a)[0]}w`).join(', ') });
    img.src = FOTOS + f.archivo;
    enVentana.set(f, img);
  }
  return enVentana.get(f);
}

const mostrar = (lista, i) => [...lista].forEach((e, n) => e.classList.toggle('puesta', n === i));
let puesta = portada;
async function senalar(c) {
  if (c === puesta) return;
  puesta = c;
  mostrar($('.puertas-lineas').children, PUNTO.capitulos.indexOf(c));
  const nFoto = fotosPortada.findIndex(f => f.archivo === c.foto.archivo), img = ponerFoto(fotosPortada[nFoto]);
  await img.decode().catch(() => {});      // si no carga, queda el fondo con su pie
  if (c !== puesta || img === gota.lastElementChild) return;      // mientras cargaba se señaló otra puerta, o ya es la que está
  // La foto nueva cae sobre la anterior, como una gota: sale con decisión y se asienta despacio
  gota.append(img);
  if (!sinMovimiento.matches) img.animate({ transform: ['translateY(-101%)', 'none'] }, { duration: 850, easing: 'cubic-bezier(.22, 1, .36, 1)' });
  mostrar($('.puertas-lugar').children, nFoto);
  indice.classList.toggle('con-fondo', nFoto === 0);
}

// Pasar de largo por la lista no dispara nada: hay que quedarse un instante en una puerta
let quieto;
const senalarPronto = c => { clearTimeout(quieto); quieto = setTimeout(senalar, 90, c); };
$$('a', puertas).forEach((a, i) => {
  a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') senalarPronto(capitulos[i]); });
  a.addEventListener('focus', () => { if (!celular.matches) senalarPronto(capitulos[i]); });      // en el celular la gota está en otra pantalla
});
puertas.addEventListener('pointerleave', () => senalarPronto(portada));
puertas.addEventListener('focusout', e => { if (!puertas.contains(e.relatedTarget)) senalarPronto(portada); });
// Las demás fotos se piden cuando el cursor o el foco llegan a la lista
['pointerover', 'focusin'].forEach(cuando => puertas.addEventListener(cuando, e => { if (e.pointerType !== 'touch' && !celular.matches) fotosPortada.forEach(ponerFoto); }, { once: true }));
