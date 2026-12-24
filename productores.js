// Los cinco productores: el índice de la primera pantalla, la escalera de alturas y una pantalla para cada uno.
const conCafe = PUNTO.productores.map(p => ({ ...p, cafe: buscarCafe(p.cafe) }));

/* 1. El índice */
$('.nombres').innerHTML = conCafe.map(p => `
  <li style="--c:${colorDe(p.cafe)}"><a href="#${p.id}"><b>${p.cafe.quien}</b><span class="mono">${p.cafe.lugar}</span></a></li>`).join('');

/* 2. La escalera: una regla de 2,200 a 1,400 msnm y cada café puesto a su altura exacta.
   Los dos cafés de una misma finca van en una sola etiqueta. */
const TOPE = 2200, BASE = 1400;
const bajada = altura => (TOPE - altura) / (TOPE - BASE);       // 0 arriba, 1 abajo

const enAltura = PUNTO.cafes
  .filter(c => c.altura)                                        // sin el dato no hay dónde ponerlo
  .filter((c, i, todos) => todos.findIndex(o => o.quien === c.quien) === i)
  .sort((a, b) => b.altura - a.altura);
// La mezcla de la casa no tiene un productor: su etiqueta lleva a la ficha
function destinoDe(c) {
  const productor = conCafe.find(p => p.cafe.quien === c.quien);
  return productor ? `#${productor.id}` : `cafes.html#cafe-${c.id}`;
}

// En el celular las etiquetas van una debajo de otra y tres cafés crecen casi a la misma altura. Cada etiqueta se corre lo justo
// para no pisar a la de al lado, y un hilo la une a su punto en la regla. FILAS es cuántas etiquetas caben en el alto.
const FILAS = 7.2, paso = 1 / (FILAS - 1);
function separar(alturas) {
  const grupos = [];
  alturas.forEach((a, i) => {
    let g = { suma: a - i * paso, n: 1 };
    while (grupos.length && grupos.at(-1).suma / grupos.at(-1).n > g.suma / g.n) {
      const previo = grupos.pop();
      g = { suma: g.suma + previo.suma, n: g.n + previo.n };
    }
    grupos.push(g);
  });
  return grupos.flatMap(g => Array(g.n).fill(g.suma / g.n)).map((libre, i) => libre + i * paso);
}
const corridas = separar(enAltura.map(c => bajada(c.altura)));
const enRegla = y => (.5 + y * (FILAS - 1)) / FILAS * 100;      // de 0 a 1, al % del alto donde queda el centro de la etiqueta

const marcas = Array.from({ length: (TOPE - BASE) / 50 + 1 }, (_, i) => TOPE - i * 50);
$('.escalera').innerHTML = `
  <div class="regla mono" aria-hidden="true">
    <em class="unidad u">msnm</em>
    ${marcas.map(m => `<span class="${m % 200 ? (m % 100 ? '' : 'cien') : 'doscientos'}" style="--y:${bajada(m)}">${m % 200 ? '' : `<i>${metros(m)}</i>`}</span>`).join('')}
    ${enAltura.map(c => `<b style="--y:${bajada(c.altura)}">${c.altura.toLocaleString('en-US')}</b>`).join('')}
  </div>
  <svg class="hilos" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    ${enAltura.map((c, i) => `<path d="M0 ${enRegla(bajada(c.altura))}L100 ${enRegla(corridas[i])}"/>`).join('')}
  </svg>
  <ol class="etiquetas">${enAltura.map((c, i) => `
    <li style="--y:${bajada(c.altura)};--yc:${corridas[i]};--n:${i};--c:${colorDe(c)}">
      <a href="${destinoDe(c)}" data-cafe="${c.id}">
        <span class="de-quien">${c.quien}</span>
        <span class="lugar-cafe mono">${c.lugar}</span>
        <span class="altura mono">${metros(c.altura)}</span>
        <b>${c.nombre}</b>
      </a>
    </li>`).join('')}</ol>`;

/* 3 a 7. Una pantalla por productor */
// Quien cultiva dos cafés los enlaza a los dos. Si se venden igual, el precio se escribe una sola vez.
function suCafe(p) {
  const suyos = PUNTO.cafes.filter(c => c.quien === p.cafe.quien);
  const enlace = c => `<a class="enlace" href="cafes.html#cafe-${c.id}">${c.nombre}</a>`;
  const precio = (c, cola = '') => `<span class="precio">${precioCon(c)}${cola}</span>`;
  const juntos = suyos.length > 1 && new Set(suyos.map(c => precioCon(c))).size === 1;
  return `
        <div class="su-cafe">
          <p class="mono">${suyos.length > 1 ? 'Sus cafés' : 'Su café'}</p>
          ${juntos
    ? `<p><span>${suyos.map(enlace).join(' y ')}</span> ${precio(suyos[0], suyos[0].precio ? ' cada una' : '')}</p>`
    : suyos.map(c => `<p>${enlace(c)} ${precio(c)}</p>`).join('')}
        </div>`;
}

$('.capitulo').insertAdjacentHTML('beforeend', conCafe.map(p => `
  <section class="pantalla productor con-entrada" id="${p.id}" data-tono="claro" style="--c:${colorDe(p.cafe)}" aria-labelledby="t-${p.id}">
    <div class="ficha-productor${p.foto.apaisada ? ' apaisada' : ''}">
      <div class="quien">
        <p class="mono">${lugarYAltura(p.cafe)}</p>
        <h2 class="titular-portada" id="t-${p.id}">${p.cafe.quien}</h2>
      </div>
      ${foto(p.foto, { ocupa: p.foto.apaisada ? '53vw' : '41vw' })}
      <div class="relato">
        <p class="texto">${textoConEnlace(p)}</p>${suCafe(p)}
      </div>
    </div>
  </section>`).join(''));
