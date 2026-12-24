// La portada: al señalar una puerta cambian la línea, la foto de la ventana y su pie.
// Las líneas y los pies están puestos desde el inicio, uno sobre otro, y solo cambia cuál se ve: nada se mueve de sitio.
// La primera línea dice qué es Punto: está puesta al entrar y vuelve al salir de las puertas.
const fotosPortada = [...new Map(PUNTO.capitulos.map(c => [c.foto.archivo, c.foto])).values()];   // Portada y Nosotros comparten foto
const gota = $('.ventana-gota'), puertas = $('.portada-puertas');

$('.portada-lineas').innerHTML = PUNTO.capitulos.map((c, i) => `<p id="linea-${i}">${c.linea}</p>`).join('');
$('.portada-pie').innerHTML = fotosPortada.map(f => `<span>${f.pie.replace(/ · (.+)/, '<span class="separa"> · </span><span class="junto">$1</span>')}</span>`).join('');   // si no caben juntos, el lugar baja entero y el punto que los separa se esconde
$('ol', puertas).innerHTML = capitulos.map((c, i) => `
  <li><a href="${c.archivo}" aria-describedby="linea-${i + 1}"><span class="mono">${c.numero}</span><b>${c.nombre}</b><i>${c.frase}</i></a></li>`).join('');

// Una imagen por archivo: se crea la primera vez que hace falta
const enVentana = new Map();
function ponerFoto(f) {
  if (!enVentana.has(f)) {
    const img = Object.assign(new Image(), { alt: f.alt });
    if (f === fotosPortada[0]) {
      // Es la misma del fondo, en el mismo tamaño: se descarga una sola vez
      const { sizes, srcset, src } = $('.portada-fondo img');
      Object.assign(img, { className: 'del-fondo', sizes, srcset, src });
    } else {
      const foco = `${f.foco[0]}% ${f.foco[1]}%`, acerca = f.acerca || 1;
      Object.assign(img.style, { objectPosition: foco, transformOrigin: foco, scale: acerca });
      if (f.menor) Object.assign(img, { sizes: `${16 * acerca}vw`, srcset: [f.menor, f.archivo].map(a => `${FOTOS + a} ${medida(a)[0]}w`).join(', ') });
      img.src = FOTOS + f.archivo;
    }
    enVentana.set(f, img);
  }
  return enVentana.get(f);
}

const mostrar = (lista, i) => [...lista].forEach((e, n) => e.classList.toggle('puesta', n === i));
let puesta;
async function senalar(c) {
  if (c === puesta) return;
  puesta = c;
  mostrar($('.portada-lineas').children, PUNTO.capitulos.indexOf(c));
  const nFoto = fotosPortada.findIndex(f => f.archivo === c.foto.archivo), img = ponerFoto(fotosPortada[nFoto]);
  await img.decode().catch(() => {});      // si no carga, queda el fondo con su pie
  if (c !== puesta || img === gota.lastElementChild) return;      // mientras cargaba se señaló otra puerta, o ya es la que está
  const primera = !gota.childElementCount;
  // La foto nueva cae sobre la anterior, como una gota: sale con decisión y se asienta despacio
  gota.append(img);
  if (!primera && !sinMovimiento.matches) img.animate({ transform: ['translateY(-101%)', 'none'] }, { duration: 850, easing: 'cubic-bezier(.22, 1, .36, 1)' });
  mostrar($('.portada-pie').children, nFoto);
  $('.portada').classList.toggle('con-fondo', nFoto === 0);
}

// Pasar de largo por la lista no dispara nada: hay que quedarse un instante en una puerta
let quieto;
const senalarPronto = c => { clearTimeout(quieto); quieto = setTimeout(senalar, 90, c); };
$$('a', puertas).forEach((a, i) => {
  a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') senalarPronto(capitulos[i]); });
  a.addEventListener('focus', () => senalarPronto(capitulos[i]));
});
puertas.addEventListener('pointerleave', () => senalarPronto(portada));
puertas.addEventListener('focusout', e => { if (!puertas.contains(e.relatedTarget)) senalarPronto(portada); });
// Las demás fotos se piden cuando el cursor o el foco llegan a la lista
['pointerover', 'focusin'].forEach(cuando => puertas.addEventListener(cuando, e => { if (e.pointerType !== 'touch') fotosPortada.forEach(ponerFoto); }, { once: true }));
senalar(portada);
