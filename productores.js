// Los cinco productores: la lista de la entrada, una pantalla ligera para cada uno y la ficha que se abre con «Conocer la finca».
// Todo sale de config.js, y lo que ahí no está no se pinta.
const cifra = n => n.toLocaleString('en-US');
// La cifra no se separa de lo que cuenta al cambiar de renglón: «48 h», «18 °C», «3 Vientos», «puesto 14»
const juntar = texto => texto
  .replace(/(\d) (?=(h|°C|horas|días|metros|hectáreas|puntos|Vientos)(?![\wáéíóú]))/g, '$1&nbsp;')
  .replace(/(puestos?) (?=\d)/g, '$1&nbsp;');

const fichas = PUNTO.productores.map(p => {
  const cafe = buscarCafe(p.cafe);
  const suyos = [cafe, ...PUNTO.cafes.filter(c => c.quien === cafe.quien && c !== cafe)];      // la familia Solórzano tiene dos
  return { ...p, cafe, suyos };
}).sort((a, b) => b.cafe.altura - a.cafe.altura);

// El apellido Huillca se escribía «Huilca», y así se llamaba también su pantalla: quien llega con la dirección vieja va a la nueva.
// Corre antes de que comun.js lea la dirección.
function corregirDireccion() {
  if (location.hash === '#juan-jose-huilca') history.replaceState(history.state, '', '#juan-jose-huillca');
}
corregirDireccion();
addEventListener('popstate', corregirDireccion);

/* 1. La entrada: los cinco, de la finca más alta a la más baja. Cada renglón lleva a su pantalla. La unidad va solo en el primero. */
$('.por-altura').innerHTML = fichas.map((p, i) => `
  <li class="de-color" style="--c:${colorDe(p.cafe)}"><a href="#${p.id}">
    ${gotaColor(p.cafe)}
    <span class="renglon-quien"><b>${p.cafe.quien}</b> <span class="mono">${p.cafe.lugar}</span></span>
    <span class="renglon-altura">${cifra(p.cafe.altura)}<small class="mono u${i ? ' oculto' : ''}"> msnm</small></span>
  </a></li>`).join('');

/* 2 a 6. Una pantalla por productor: la foto y un grupo de texto con su café y una sola acción */
const direccionDe = p => `#ficha-${p.id}`;
// El empaque se pide al llegar a su pantalla; en el celular, donde está escondido, el navegador no lo descarga
const empaqueDiferido = c => empaque(c).replace('<img', '<img loading="lazy"');
// Si el pie repite el lugar o el café, que ya van en el texto, queda solo para el lector de pantalla
const pieRepite = ({ foto: { pie = '' }, cafe }) => [cafe.nombre, cafe.lugar.split(',')[0]].some(t => t && pie.includes(t));
const suFoto = p => (p.foto ? foto(p.foto, { ocupa: p.foto.apaisada ? '104vw' : '48vw' })
  .replace('class="foto"', 'class="foto sangre-izq"')
  .replace('<figcaption>', pieRepite(p) ? '<figcaption class="oculto">' : '<figcaption>') : '');
const suCafe = ({ suyos: [c, ...otros], sinEmpaque }) => `
        <div class="su-cafe aparte${sinEmpaque ? ' solo-texto' : ''}">
          <a class="su-cafe-enlace" href="cafes.html#cafe-${c.id}">
            ${sinEmpaque ? '' : `<span class="con-sombra">${empaqueDiferido(c)}</span>`}
            <span class="su-cafe-cual"><span class="su-cafe-nombre">${gotaColor(c)}<b>${c.nombre}</b></span> <span class="separa" aria-hidden="true">·</span> <span class="precio">${gramosYPrecio(c)}</span></span>
          </a>${otros.map(o => `
          <a class="enlace tambien" href="cafes.html#cafe-${o.id}">También: ${o.nombre}</a>`).join('')}
        </div>`;

$('#indice').insertAdjacentHTML('afterend', fichas.map(p => `
  <section class="pantalla productor de-color con-entrada" id="${p.id}" data-tono="claro" style="--c:${colorDe(p.cafe)}" aria-labelledby="t-${p.id}">
    <div class="productor-partes${!p.foto ? ' sin-foto' : p.foto.apaisada ? ' apaisada' : ''}">
      ${suFoto(p)}
      <div class="grupo productor-texto">
        <p class="mono productor-lugar">${lugarYAltura(p.cafe)}</p>
        <h2 class="titular" id="t-${p.id}">${p.cafe.quien}</h2>
        ${p.frase ? `<p>${juntar(p.frase)}</p>` : ''}${suCafe(p)}
        <a class="enlace conocer" href="${direccionDe(p)}" data-productor="${p.id}" aria-haspopup="dialog">Conocer la finca<span class="oculto">: ${p.cafe.quien}</span></a>
      </div>
    </div>
  </section>`).join(''));

/* La ficha: a pantalla completa, sobre el color de su café, con todo lo que se sabe de él. Se desplaza por dentro.
   Cada una tiene su dirección: productores.html#ficha-familia-solorzano. */
const ficha = $('.ficha-productor');
const fila = (rotulo, valor, explica) => `
          <div><dt class="mono">${rotulo}</dt><dd>${juntar(valor)}</dd>${explica ? `<dd class="explica">${explica}</dd>` : ''}</div>`;
// Cada parte baja entera al renglón siguiente; el punto se queda con la que termina
const enPartes = partes => partes.map((t, i) => `<span class="parte">${t}${i < partes.length - 1 ? '&nbsp;·' : ''}</span>`).join(' ');

function pintarFicha(p) {
  const { concursos: c } = p;
  ficha.dataset.cual = p.id;
  ficha.style.setProperty('--c', colorDe(p.cafe));
  document.documentElement.style.setProperty('--color-ficha', colorDe(p.cafe));
  $('.ficha-cuerpo').innerHTML = `
    <header class="ficha-quien">
      <h2 class="titular-portada" id="ficha-nombre" tabindex="-1">${p.cafe.quien}</h2>
      <p class="mono">${enPartes([p.lugar || p.cafe.lugar, metros(p.cafe.altura)].filter(Boolean))}</p>
      ${p.finca ? `<p class="ficha-finca">${p.finca}</p>` : ''}
    </header>
    ${p.destacado || p.relato ? `<div class="ficha-relato">
      ${p.destacado ? `<p class="ficha-destacado">${juntar(p.destacado)}</p>` : ''}
      ${p.relato ? `<p>${juntar(p.relato)}</p>` : ''}
    </div>` : ''}
    ${p.datos?.length ? `<dl class="ficha-tabla">${p.datos.map(d => fila(d.rotulo, d.valor, d.explica)).join('')}
    </dl>` : ''}
    ${c ? `<section class="ficha-concursos" aria-labelledby="t-concursos">
      <h3 id="t-concursos">En concursos</h3>
      ${c.de ? `<p>${c.de}</p>` : ''}
      <dl class="ficha-tabla">${c.lista.map(({ anio, partes: [primera, ...resto] }) => fila(anio, enPartes([primera[0].toUpperCase() + primera.slice(1), ...resto]))).join('')}
      </dl>
      ${c.nota ? `<p class="explica">${c.nota}</p>` : ''}
    </section>` : ''}
    <ul class="ficha-cafes">${p.suyos.map(s => `
      <li><a href="cafes.html#cafe-${s.id}">
        <span class="con-sombra">${empaque(s, s.packGrande || s.pack)}</span>
        <b>${s.nombre}</b>
        <span class="precio">${gramosYPrecio(s)}</span>
        <span class="ver">Ver el café</span>
      </a></li>`).join('')}
    </ul>
    ${p.fuentes?.length ? `<p class="ficha-fuentes explica">Fuentes: ${enPartes(p.fuentes)}</p>` : ''}`;
}
function abrirFicha(p) {
  pintarFicha(p);
  if (!ficha.open) ficha.showModal();
  ficha.scrollTop = 0;
  $('#ficha-nombre').focus({ preventScroll: true });
}
/* La misma lógica que la ficha de un café (cafes.js): abrirla suma un paso al historial, para que «atrás» la cierre; cerrarla con el
   botón o con Esc lo deshace. Si se entró directo por su dirección no hay paso que deshacer: queda la de su pantalla. */
let deshaciendo = false;
document.addEventListener('click', e => {
  const enlace = e.target.closest('[data-productor]');
  if (!enlace || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  history.pushState({ desdeSuPantalla: true }, '', enlace.hash);
  abrirFicha(fichas.find(p => p.id === enlace.dataset.productor));
});
ficha.addEventListener('close', () => {
  const { cual } = ficha.dataset;
  if (location.hash.startsWith('#ficha-')) {
    if (history.state?.desdeSuPantalla) { deshaciendo = true; history.back(); }
    else history.replaceState(null, '', `#${cual}`);
  }
  devolverFoco();
});
// El foco vuelve al enlace que la abre, también si se entró por la dirección. Se repite después de hashchange: al volver a la dirección de
// una pantalla, el navegador puede llevarle el foco a ella.
function devolverFoco() { $(`[data-productor="${ficha.dataset.cual}"]`).focus({ preventScroll: true }); }
// Al cerrarla, la pantalla de atrás no se mueve: comun.js no tiene que responder a ese paso. Este archivo escucha primero que él
addEventListener('popstate', e => {
  if (deshaciendo || (ficha.open && ['', `#${ficha.dataset.cual}`].includes(location.hash))) e.stopImmediatePropagation();
});
function abrirDesdeDireccion() {
  if (deshaciendo) { deshaciendo = false; devolverFoco(); return; }
  const p = fichas.find(f => direccionDe(f) === location.hash);
  if (p) {
    $(`#${p.id}`).scrollIntoView({ behavior: 'instant' });      // detrás queda su pantalla
    abrirFicha(p);
  } else if (ficha.open) ficha.close();
}
addEventListener('hashchange', abrirDesdeDireccion);
addEventListener('DOMContentLoaded', abrirDesdeDireccion);
