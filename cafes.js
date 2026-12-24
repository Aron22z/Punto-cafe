// El estante, el filtro y la ficha de cada café.
const enLista = partes => new Intl.ListFormat('es', { type: 'conjunction' }).format(partes);

/* Estante: primero quién y dónde, después el empaque, el nombre, a qué sabe y, al pie, cómo viene y cuánto cuesta. */
$('.estante').innerHTML = PUNTO.cafes.map((c, i) => `
  <li style="--c:${colorDe(c)};--n:${i}"><a class="cafe" href="#cafe-${c.id}" data-cafe="${c.id}" aria-haspopup="dialog">
    <span><span class="cafe-quien">${c.quien}</span> <span class="cafe-lugar mono">${[c.lugar, metros(c.altura)].filter(Boolean).join('<br>')}</span></span>
    <span class="cafe-pack con-sombra">${empaque(c)}</span>
    <span class="cafe-pie"><b class="cafe-nombre">${c.nombre}</b> <span class="cafe-sabe">${c.sabe}</span> <span class="precio">${precioCon(c)}</span></span>
  </a></li>`).join('');

/* Filtro */
$('.filtro-opciones').innerHTML = [{ id: '', nombre: 'Todos' }, ...PUNTO.metodos].map(m =>
  `<button type="button" data-metodo="${m.id}" aria-pressed="${!m.id}">${m.nombre}</button>`).join('');
$('.filtro-opciones').addEventListener('click', e => {
  const boton = e.target.closest('button');
  if (!boton) return;
  const { metodo } = boton.dataset;
  $$('.filtro-opciones button').forEach(b => b.setAttribute('aria-pressed', b === boton));
  $('.estante').classList.add('visto');
  let cuantos = 0;
  $$('.cafe').forEach(a => {
    const va = !metodo || buscarCafe(a.dataset.cafe).metodos.includes(metodo);
    a.parentElement.hidden = !va;
    cuantos += va;
  });
  $('.estante').scrollLeft = 0;
  $('#resultado-filtro').textContent = metodo ? `${cuantos} cafés para ${boton.textContent.toLowerCase()}` : 'Se muestran los siete cafés';
});

/* Donde las filas se deslizan de lado, Tab puede dejar una pieza cortada por el borde: la fila la trae entera. Solo se mueve la fila,
   no la pantalla. */
function traer(pieza) {
  const fila = pieza.closest('.estante, .filtro-opciones'), r = pieza.getBoundingClientRect(), f = fila.getBoundingClientRect();
  const margen = parseFloat(getComputedStyle(fila).paddingLeft);
  if (r.left < f.left || r.right > f.right) fila.scrollTo({ left: fila.scrollLeft + r.left - f.left - margen, behavior: 'instant' });
}
['.estante', '.filtro-opciones'].forEach(fila => $(fila).addEventListener('focusin', e => {
  if (e.target.matches(':focus-visible')) requestAnimationFrame(() => traer(e.target));      // después del ajuste que hace el navegador
}));

/* Ficha: ocupa toda la pantalla, sobre el color del café. Cada una tiene su dirección propia: cafes.html#cafe-cedruyoc.
   La compra va después de a qué sabe, antes del empaque y la historia: así se ve al abrir, también en el celular. */
const ficha = $('.ficha');
const direccionDe = c => `#cafe-${c.id}`;
// Quien lo cultiva lleva a su pantalla en Productores. Una mezcla no tiene.
function quienLoCultiva(c) {
  const p = PUNTO.productores.find(p => buscarCafe(p.cafe).quien === c.quien);
  return p ? `<a href="productores.html#${p.id}">${c.quien}</a>` : c.quien;
}
function pintarFicha(c) {
  const datos = [['Variedad', c.variedad], ['Proceso', c.proceso], ['Tueste', c.tueste]].filter(d => d[1]);
  const metodos = c.metodos.map(id => PUNTO.metodos.find(m => m.id === id).nombre.toLowerCase());
  const total = PUNTO.cafes.length, i = PUNTO.cafes.indexOf(c);
  ficha.dataset.cual = c.id;
  ficha.style.setProperty('--c', colorDe(c));
  document.documentElement.style.setProperty('--color-ficha', colorDe(c));
  $('.ficha-cual').innerHTML = `<span class="oculto">Café </span>${i + 1} / ${total}<span class="oculto">: ${c.nombre}</span>`;
  [['.ficha-anterior', -1, 'Café anterior'], ['.ficha-siguiente', 1, 'Café siguiente']].forEach(([selector, paso, rotulo]) => {
    const otro = PUNTO.cafes[(i + paso + total) % total];
    $(selector).href = direccionDe(otro);
    $(selector).setAttribute('aria-label', `${rotulo}: ${otro.nombre}`);
  });
  $('.ficha-cuerpo').className = `ficha-cuerpo fotos-${c.fotos.length}`;
  $('.ficha-cuerpo').innerHTML = `
    <header class="ficha-cabeza">
      <p class="ficha-quien">${quienLoCultiva(c)}</p>
      <p class="mono">${lugarYAltura(c)}</p>
      <h2 class="titular-portada" id="ficha-nombre" tabindex="-1">${c.nombre}</h2>
      <p class="ficha-sabe">${c.sabe}</p>
    </header>
    <div class="ficha-pedir">
      ${c.precio ? `<p><span class="mono">${presentacion(c)}</span> <b>${soles(c.precio)}</b></p>
      <button class="boton" type="button" data-agregar="${c.id}">Agregar al pedido</button>` : `<p>${AGOTADO}</p>`}
    </div>
    <div class="ficha-pack con-sombra">${empaque(c, c.packGrande || c.pack, `${c.envase} de ${c.nombre}`)}</div>
    <div class="ficha-detalle">
      <dl class="ficha-datos">${datos.map(([rotulo, valor]) => `<div class="dato"><dt>${rotulo}</dt><dd>${valor.replace(/(\d) h/g, '$1&nbsp;h')}</dd></div>`).join('')}</dl>
      <div class="texto">
        ${c.historia.map(p => `<p>${p}</p>`).join('')}
        <p>${metodos.length ? `Va bien en ${enLista(metodos)}. ` : ''}Pregunta por él en la barra: <a href="cafeteria.html">${enLista(PUNTO.locales.map(l => l.distrito))}</a>.</p>
      </div>
    </div>
    ${c.fotos.length ? `<div class="ficha-fotos">${c.fotos.map(f => foto(f, { carga: 'eager' })).join('')}</div>` : ''}`;
  ficha.scrollTop = 0;
}
function abrirFicha(c) {
  pintarFicha(c);
  if (!ficha.open) ficha.showModal();
  $('#ficha-nombre').focus({ preventScroll: true });
}
// Pasar de un café a otro no suma pasos al historial: «atrás» sale de la ficha
function pasarA(enlace) {
  const enLaFicha = $('.ficha-cuerpo').contains(document.activeElement);
  history.replaceState(history.state, '', enlace.hash);
  pintarFicha(buscarCafe(enlace.hash.slice(6)));
  if (enLaFicha) $('#ficha-nombre').focus({ preventScroll: true });   // lo que tenía el foco se volvió a pintar
}
ficha.addEventListener('click', e => {
  const paso = e.target.closest('.ficha-anterior, .ficha-siguiente');
  if (paso) { e.preventDefault(); pasarA(paso); return; }
  const boton = e.target.closest('[data-agregar]');
  if (!boton) return;
  ficha.close();
  agregarAlPedido(boton.dataset.agregar);
});
ficha.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'ArrowLeft') pasarA($('.ficha-anterior'));
  else if (e.key === 'ArrowRight') pasarA($('.ficha-siguiente'));
});
/* Abrirla desde el estante suma un paso al historial, para que «atrás» la cierre; cerrarla con el botón o con Esc lo deshace, y así no
   quedan pasos de más al salir de Cafés. Si se entró directo por su dirección no hay paso que deshacer: solo se limpia la dirección. */
let deshaciendo = false;
$('.estante').addEventListener('click', e => {
  const cafe = e.target.closest('.cafe');
  if (!cafe || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  history.pushState({ desdeElEstante: true }, '', cafe.hash);
  abrirFicha(buscarCafe(cafe.dataset.cafe));
});
ficha.addEventListener('close', () => {
  if (location.hash.startsWith('#cafe-')) {
    if (history.state?.desdeElEstante) { deshaciendo = true; history.back(); }
    else history.replaceState(null, '', location.pathname + location.search);
  }
  // Si se abrió por la dirección no hay adónde devolver el foco: va a su café en el estante
  if (document.activeElement === document.body) {
    const cafe = $(`[data-cafe="${ficha.dataset.cual}"]`);
    cafe.focus({ preventScroll: true });
    traer(cafe);
  }
});
// Ese paso atrás es solo de la dirección: ni la pantalla (comun.js) ni el panel del pedido (pedido.js) tienen que responder. Con la
// ficha abierta, «atrás» solo la cierra: la pantalla tampoco se mueve. Este archivo escucha primero que ellos
addEventListener('popstate', e => { if (deshaciendo || (ficha.open && !location.hash)) e.stopImmediatePropagation(); });
addEventListener('hashchange', e => { if (deshaciendo) { deshaciendo = false; e.stopImmediatePropagation(); } });

function abrirDesdeDireccion() {
  const c = location.hash.startsWith('#cafe-') && buscarCafe(location.hash.slice(6));
  if (c) abrirFicha(c); else if (ficha.open) ficha.close();
}
addEventListener('hashchange', abrirDesdeDireccion);
addEventListener('DOMContentLoaded', abrirDesdeDireccion);
