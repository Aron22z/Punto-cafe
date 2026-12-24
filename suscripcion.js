// La frase que se completa, las tres bolsas y los cafés de cada forma de preparar. Todo sale de config.js.
const fichaDe = c => `cafes.html#cafe-${c.id}`;
const enVenta = PUNTO.cafes.filter(c => c.precio);      // un café sin precio se acabó: aquí no se ofrece

/* Las bolsas de 250 g: primero quién y de dónde, como en la etiqueta */
$('.bolsas ul').innerHTML = ['aya', 'miski', 'vidurrizaga'].map(buscarCafe).filter(c => enVenta.includes(c)).map(c => `
  <li style="--c:${colorDe(c)}"><a class="pieza" href="${fichaDe(c)}">
    <span class="pieza-quien">${c.quien}${c.lugar && ` <small class="mono">${c.lugar}</small>`}</span>
    <span class="pieza-pack con-sombra">${empaque(c)}</span>
    <span><b>${c.nombre}</b> <span class="precio">${soles(c.precio).replace(' ', '&nbsp;')}</span></span>
  </a></li>`).join('');

/* Una columna por forma de preparar, dos en cada par. Cada café lleva su empaque en pequeño, sobre su color. */
const columna = m => `
  <section aria-labelledby="m-${m.id}">
    <h3 id="m-${m.id}">${m.nombre}</h3>
    <ul>${enVenta.filter(c => c.metodos.includes(m.id)).map(c => `
      <li><a href="${fichaDe(c)}"><i style="--c:${colorDe(c)}">${empaque(c).replace('<img ', '<img loading="lazy" ')}</i><b>${c.nombre}</b> <span class="precio">${soles(c.precio).replace(' ', '&nbsp;')}</span></a></li>`).join('')}
    </ul>
  </section>`;
$$('.par').forEach((par, i) => { par.innerHTML = PUNTO.metodos.slice(i * 2, i * 2 + 2).map(columna).join(''); });

/* La frase. Se envía como mensaje de WhatsApp: la web no guarda estos datos. */
const suscripcion = $('#form-suscripcion');
suscripcion.cafe.innerHTML = '<option>el que me recomienden</option>' + enVenta.map(c => `<option>${c.nombre}</option>`).join('');
suscripcion.metodo.innerHTML = PUNTO.metodos.map(m => `<option>${m.frase}</option>`).join('');

suscripcion.addEventListener('submit', e => {
  e.preventDefault();
  if (!revisar(suscripcion, ['nombre', 'distrito'])) return;      // avisa lo que falta: comun.js
  const { cafe, metodo, nombre, distrito } = suscripcion;
  const texto = `Hola, Punto. Quiero recibir ${cafe.value} en casa. Lo preparo en ${metodo.value}. Me llamo ${nombre.value.trim()} y vivo en ${distrito.value.trim()}.`;
  window.open(enlaceWhatsapp(texto), '_blank', 'noopener');
});
