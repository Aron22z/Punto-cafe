// Los locales, el horario, la carta y el contacto, con los datos de config.js. Si está abierto o no lo escribe comun.js en .estado-barra.
const comoLlegar = l => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Punto Café, ${l.calle}, ${l.distrito}, Lima`)}`;
$('.locales').innerHTML = PUNTO.locales.map(l => `
  <li><b>${l.distrito}</b>
    <span>${l.calle}</span>
    <a class="enlace" href="${comoLlegar(l)}" ${externo}>Cómo llegar<span class="oculto"> al local de ${l.distrito}</span></a>
  </li>`).join('');
$('.horario').innerHTML = [['Lunes a sábado', 'semana'], ['Domingos', 'domingo'], ['Feriados', 'feriado']].map(([dia, clave]) =>
  `<div class="dato"><dt>${dia}</dt><dd>${PUNTO.horario[clave].map(enDoce).join(' a ')}</dd></div>`).join('');
// En esos dos días el horario de feriados no vale: se pide confirmar
$('.fiestas').innerHTML = `Navidad y Año Nuevo: <a href="${enlaceWhatsapp('Hola, Punto. ¿Abren en Navidad o Año Nuevo?')}" ${externo}>confirma por WhatsApp</a>`;
$('.ver-horario').addEventListener('click', () => $('.ventana-horario').showModal());      // la cierran «Cerrar», Esc o tocar fuera: comun.js
$('.renglones').innerHTML = PUNTO.carta.map(({ rotulo, texto, enlace }) =>
  `<div><dt class="mono">${rotulo}</dt><dd>${texto}${enlace ? ` <a class="enlace" href="${enlace.url}">${enlace.texto}</a>` : ''}</dd></div>`).join('');
$('.contacto').innerHTML = `
  <li><a class="enlace" href="${enlaceWhatsapp('Hola, Punto.')}" ${externo}>WhatsApp ${PUNTO.telefono}</a></li>
  <li><a class="enlace" href="mailto:${PUNTO.correo}">${PUNTO.correo}</a></li>
  <li><a class="enlace" href="${PUNTO.instagram}" ${externo}>@puntocafe_pe</a></li>`;
