// El pedido se arma aquí y se envía como mensaje de WhatsApp. La web no cobra ni guarda datos de quien pide.
// Se carga después del JS de la página, en Cafés y en la portada: las dos tienen un estante (.estante) de donde se agrega.

// El panel. No está escrito en ninguna página: lo pone este archivo.
document.body.insertAdjacentHTML('beforeend', `
  <dialog class="pedido" aria-labelledby="t-pedido">
    <div class="pedido-cabeza">
      <h2 id="t-pedido">Tu pedido</h2>
      <button class="cerrar mono" type="button">Cerrar</button>
    </div>
    <p class="oculto" id="pedido-dice" aria-live="polite"></p>
    <div class="pedido-vacio">
      <p>Todavía no eliges ningún café.</p>
      <button class="boton" type="button" id="ir-a-cafes">Ver los cafés</button>
    </div>
    <form id="form-pedido" novalidate>
      <ul class="pedido-lista"></ul>
      <p class="pedido-total"><span>Total</span> <b></b></p>
      <fieldset>
        <legend>¿Cómo lo recibes?</legend>
        <label class="opcion"><input type="radio" name="entrega" value="recojo" checked> Lo recojo en ${PUNTO.locales[0].calle}, ${PUNTO.locales[0].distrito}</label>
        <label class="opcion"><input type="radio" name="entrega" value="envio"> Envío a domicilio</label>
      </fieldset>
      <label class="campo" id="campo-distrito" hidden>Distrito
        <input type="text" name="distrito" autocomplete="address-level2" required>
      </label>
      <p class="nota" id="nota-envio" hidden>El costo del envío te lo confirmamos en el chat.</p>
      <label class="campo">Tu nombre
        <input type="text" name="nombre" autocomplete="name" required>
      </label>
      <p class="aviso-error" id="falta-pedido" role="alert" hidden></p>
      <button class="boton ancho" type="submit">Enviar pedido por WhatsApp</button>
      <button class="enlace" type="button" id="copiar-pedido">Copiar el pedido</button>
    </form>
  </dialog>`);

// En las demás páginas «Pedido» es un enlace a cafes.html#pedido. Aquí abre el panel: pasa a ser un botón.
{
  const enlace = $('.abrir-pedido', cabecera), boton = document.createElement('button');
  boton.type = 'button';
  boton.className = enlace.className;
  boton.setAttribute('aria-haspopup', 'dialog');
  boton.append(...enlace.childNodes);
  enlace.replaceWith(boton);
}
const TOPE = 20;      // unidades de cada café en un pedido; contarPedido(), de comun.js, usa el mismo
const abrirWhatsapp = texto => window.open(enlaceWhatsapp(texto), '_blank', 'noopener');

const pedido = {
  panel: $('dialog.pedido'),
  form: $('#form-pedido'),
  items: {},
  leer() {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE_PEDIDO)) || {};
      this.items = {};
      for (const [id, n] of Object.entries(guardado)) if (buscarCafe(id)?.precio && n > 0) this.items[id] = Math.min(TOPE, Math.floor(n));
    } catch { /* sin almacenamiento, el pedido dura lo que dure la visita */ }
  },
  guardar() {
    try { localStorage.setItem(CLAVE_PEDIDO, JSON.stringify(this.items)); } catch { /* ídem */ }
  },
  filas() { return PUNTO.cafes.filter(c => this.items[c.id]).map(c => ({ cafe: c, n: this.items[c.id] })); },
  total() { return this.filas().reduce((suma, f) => suma + f.cafe.precio * f.n, 0); },
};

function pintarPedido() {
  const filas = pedido.filas();
  pintarCuentaPedido(filas.reduce((s, f) => s + f.n, 0));
  $('.pedido-vacio').hidden = filas.length > 0;
  pedido.form.hidden = filas.length === 0;
  $('.pedido-lista').innerHTML = filas.map(({ cafe: c, n }) => `
    <li style="--c:${colorDe(c)}"><i></i>
      <div><span>${c.quien}</span><b>${c.nombre}</b><small class="precio">${precioCon(c)}</small></div>
      <div class="cantidad">
        <button type="button" data-cambio="-1" data-id="${c.id}" aria-label="Quitar uno de ${c.nombre}">−</button>
        <span>${n}</span>
        <button type="button" data-cambio="1" data-id="${c.id}" aria-label="Agregar uno más de ${c.nombre}"${n >= TOPE ? ' aria-disabled="true"' : ''}>+</button>
      </div>
      ${n > 1 ? `<p class="pedido-suma mono">${n} × ${soles(c.precio)} = ${soles(c.precio * n)}</p>` : ''}
      ${n >= TOPE ? `<p class="pedido-tope">Hasta ${TOPE} de cada café. Si necesitas más, <a href="${enlaceWhatsapp(`Hola, Punto. Quiero pedir más de ${TOPE} de ${c.nombre}.`)}" ${externo}>escríbenos</a>.</p>` : ''}
    </li>`).join('');
  $('.pedido-total b').textContent = soles(pedido.total());
}

// Lo que cambia en el panel, dicho a los lectores de pantalla
const decir = texto => { $('#pedido-dice').textContent = texto; };

const abrirPanel = () => { if (!pedido.panel.open) pedido.panel.showModal(); };
function agregarAlPedido(id) {
  const antes = pedido.items[id] || 0;
  pedido.items[id] = Math.min(TOPE, antes + 1);
  pedido.guardar();
  pintarPedido();
  abrirPanel();
  // Un momento después: un aviso escrito mientras el panel se abre no se lee
  const { nombre } = buscarCafe(id);
  setTimeout(() => decir(`${antes < TOPE ? `${nombre}, agregado` : `Ya tienes ${TOPE} de ${nombre}, el máximo por pedido`}. Total ${soles(pedido.total())}`), 400);
}

$('.pedido-lista').addEventListener('click', e => {
  const b = e.target.closest('[data-cambio]');
  if (!b) return;
  const { id, cambio } = b.dataset;
  pedido.items[id] = Math.min(TOPE, (pedido.items[id] || 0) + Number(cambio));
  if (pedido.items[id] <= 0) delete pedido.items[id];
  pedido.guardar();
  pintarPedido();
  decir(`${buscarCafe(id).nombre}: ${pedido.items[id] || 0}${pedido.items[id] === TOPE ? ', el máximo por pedido' : ''}. Total ${soles(pedido.total())}`);
  // La lista se vuelve a pintar: el foco regresa al mismo botón, o al cierre si ya no está
  ($(`[data-id="${id}"][data-cambio="${cambio}"]`) || $('.cerrar', pedido.panel)).focus();
});

$('.abrir-pedido').addEventListener('click', abrirPanel);
// El foco va a la pantalla del estante: si volviera a «Pedido», Tab seguiría desde la cabecera y regresaría a la primera pantalla
$('#ir-a-cafes').addEventListener('click', () => {
  const pantalla = $('.estante').closest('.pantalla');
  pedido.panel.close();
  pantalla.scrollIntoView();
  pantalla.focus({ preventScroll: true });
});

function pintarEntrega() {
  const envio = pedido.form.entrega.value === 'envio';
  $('#campo-distrito').hidden = $('#nota-envio').hidden = !envio;
  if (!envio) { marcar(pedido.form.distrito, false); avisar(pedido.form); }      // para recoger no hace falta el distrito
}
pedido.form.addEventListener('change', pintarEntrega);
// Al volver con «atrás», el navegador repone la opción marcada sin avisar con change, y lo hace después de correr este archivo
addEventListener('pageshow', pintarEntrega);

function mensajePedido() {
  const f = pedido.form;
  const lineas = pedido.filas().map(({ cafe: c, n }) => `• ${n} x ${c.nombre} (${c.gramos} g): ${soles(c.precio * n)}`);
  const entrega = f.entrega.value === 'envio' ? `Envío a domicilio, ${f.distrito.value.trim()}` : `Lo recojo en ${PUNTO.locales[0].calle}, ${PUNTO.locales[0].distrito}`;
  return ['Hola, Punto. Quiero hacer un pedido:', ...lineas, `Total: ${soles(pedido.total())}`, '', entrega, `Nombre: ${f.nombre.value.trim()}`].join('\n');
}

// revisar() marca y avisa lo que falta: está en comun.js, porque la suscripción hace lo mismo
function pedidoCompleto() {
  pintarEntrega();      // lo que se pide tiene que estar a la vista
  return revisar(pedido.form, pedido.form.entrega.value === 'envio' ? ['distrito', 'nombre'] : ['nombre']);
}

pedido.form.addEventListener('submit', e => {
  e.preventDefault();
  if (pedidoCompleto()) abrirWhatsapp(mensajePedido());
});
$('#copiar-pedido').addEventListener('click', async e => {
  if (!pedidoCompleto()) return;
  const boton = e.currentTarget;
  try {
    await navigator.clipboard.writeText(mensajePedido());
    boton.textContent = 'Pedido copiado';
  } catch {
    boton.textContent = 'No se pudo copiar. Usa el botón de WhatsApp.';
  }
  decir(boton.textContent);
  setTimeout(() => { boton.textContent = 'Copiar el pedido'; }, 2600);
});

function releerPedido() { pedido.leer(); pintarPedido(); }
releerPedido();
// Si cambió en otra pestaña, o se volvió con «atrás», el panel se pone al día: si no, al guardar se perdería ese cambio
addEventListener('storage', e => { if (e.key === CLAVE_PEDIDO || e.key === null) releerPedido(); });
addEventListener('pageshow', e => { if (e.persisted) releerPedido(); });

/* cafes.html#pedido abre el panel, aunque esté vacío: así llega «Pedido» desde las páginas que no lo tienen. Al cerrarlo, la dirección vuelve a
   ser la de la página, para que al recargar no se abra otra vez. */
const PANEL = '#pedido';
addEventListener('DOMContentLoaded', () => { if (location.hash === PANEL) abrirPanel(); });
addEventListener('hashchange', () => { if (location.hash === PANEL) abrirPanel(); else pedido.panel.close(); });
pedido.panel.addEventListener('close', () => {
  if (location.hash === PANEL) history.replaceState(null, '', location.pathname + location.search);
  // Si el panel se abrió por la dirección no hay adónde devolver el foco: va al botón que lo abre
  if (document.activeElement === document.body) $('.abrir-pedido').focus({ preventScroll: true });
});
