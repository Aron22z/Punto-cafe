// La frase que se completa y las tres bolsas. Todo sale de config.js.
const enVenta = PUNTO.cafes.filter(c => c.precio);      // un café sin precio se acabó: aquí no se ofrece

/* Las bolsas de 250 g, juntas y sin datos encima: cada una lleva a su ficha. Debajo, una línea para las tres. La última es la que se
   ve cuando solo cabe una (suscripcion.css); las demás llevan loading="lazy" para que ahí, escondidas, no se descarguen. */
const bolsas = ['aya', 'miski', 'vidurrizaga'].map(buscarCafe).filter(c => enVenta.includes(c));
$('.bolsas ul').innerHTML = bolsas.map(c => `
  <li><a class="con-sombra" href="cafes.html#cafe-${c.id}" aria-label="${c.nombre}, ver el café">${c === bolsas.at(-1) ? empaque(c) : empaque(c).replace('<img ', '<img loading="lazy" ')}</a></li>`).join('');
// El precio se dice una vez si es el mismo para todas; si no, cada una lleva el suyo. Donde no cabe en un renglón, .cuanto baja al
// siguiente y .separa se esconde (suscripcion.css).
const enLista = new Intl.ListFormat('es', { type: 'conjunction' });
const mismoPrecio = new Set(bolsas.map(gramosYPrecio)).size === 1;
$('.bolsas figcaption').innerHTML = mismoPrecio
  ? `${enLista.format(bolsas.map(c => c.nombre)).replaceAll(' ', '&nbsp;')}<span class="separa">&nbsp;· </span><span class="cuanto">${gramosYPrecio(bolsas[0])}</span>`
  : bolsas.map(c => `${c.nombre}&nbsp;· ${gramosYPrecio(c)}`).join('<br>');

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
