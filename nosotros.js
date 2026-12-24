// La historia de Punto y las cajas de La Margarita y Cedruyoc, con los datos de config.js.
$('.hitos').innerHTML = PUNTO.hitos.map(h => `<li><b>${h.anio}</b><p>${h.texto}</p></li>`).join('');
// Cada caja, con su nombre y nada más: sus datos están en su ficha
$('.cajas').innerHTML = ['la-margarita', 'cedruyoc'].map(buscarCafe).map(c => `
  <li class="de-color" style="--c:${colorDe(c)}"><a class="caja-cafe" href="cafes.html#cafe-${c.id}">
    <span class="con-sombra">${empaque(c)}</span>
    <span class="caja-nombre">${gotaColor(c)}<b>${c.nombre}</b></span>
  </a></li>`).join('');
