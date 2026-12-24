// La historia de Punto, las dos cajas que fueron al mundial y los tres valores, con los datos de config.js.
$('.hitos').innerHTML = PUNTO.hitos.map(h => `<li><b>${h.anio}</b><p>${h.texto}</p></li>`).join('');
// Cada caja en el orden de la etiqueta: quién, dónde, el café y cómo se vende. Lugar y altura van en dos renglones.
$('.cajas').innerHTML = ['la-margarita', 'cedruyoc'].map(buscarCafe).map(c => `
  <li style="--c:${colorDe(c)}"><a class="caja-cafe" href="cafes.html#cafe-${c.id}">
    <span><span class="caja-quien">${c.quien}</span> <span class="mono">${c.lugar}</span> <span class="mono">${metros(c.altura)}</span></span>
    <span class="caja-pack con-sombra">${empaque(c)}</span>
    <span><b>${c.nombre}</b> <span class="precio">${precioCon(c)}</span></span>
  </a></li>`).join('');
$('.valores').innerHTML = PUNTO.valores.map(v => `<li><h3>${v.nombre}</h3><p>${v.texto}</p></li>`).join('');
