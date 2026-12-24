// Todos los datos de Punto están aquí. Lo demás se calcula con esto.
// Los hechos salen de marca/MARCA.md (secciones 9 a 11) y de marca/WEB.md (sección 8); los textos, de marca/WEB.md (sección 5).
// Las fotos están en fotos/: son copias de las que Punto publica en su web, con las más pesadas pasadas de PNG a WebP.
// Los archivos tal como se descargaron están en fotos/originales/. El color de cada café está en base.css, con su mismo id.
const FOTOS = 'fotos/';

const PUNTO = {
  whatsapp: '51997034552',
  telefono: '(+51) 997 034 552',
  correo: 'hola@puntocafe.pe',
  instagram: 'https://www.instagram.com/puntocafe_pe/',
  facebook: 'https://www.facebook.com/puntocafe.pe/',
  privacidad: 'https://puntocafe.pe/politica-de-privacidad/',

  // Una portada y seis capítulos, en orden: primero los productos, después la cadena y al final la casa. La posición en la lista
  // es el número de capítulo, el mismo que cada página pone en <body data-capitulo="…">.
  // "linea" y "foto" se usan en la portada: cambian al señalar cada puerta. La línea de la propia Portada dice qué es Punto.
  // En las fotos, "foco" mueve la foto dentro de su marco (horizontal y vertical, en %) y "menor" es la misma foto en un tamaño
  // más chico: el navegador pide el que alcanza. El nombre del archivo siempre termina en su medida.
  // "acerca" amplía la foto dentro de la gota, alrededor de su foco. Las puertas 04 y 05 son una excepción de WEB.md a la regla de
  // la gota (MARCA.md, sección 6: un paisaje, una cereza o un color): por eso se encuadran sin letrero ni objeto entero.
  // "fondo" es la clase de su primera pantalla (marmol, papel o carton): en el celular, la puerta que lleva al capítulo ya lo tiene.
  // Si esa pantalla cambia de fondo, se cambia también aquí.
  capitulos: [
    { numero: '00', nombre: 'Portada', archivo: 'index.html', frase: '', fondo: 'marmol',
      linea: 'Punto es una cafetería y tostaduría de Lima. Servimos y vendemos café peruano de especialidad, con el nombre de quien lo cultiva.',
      foto: { archivo: '2026/12/LaMargarita-Foto-1-1024x576.webp', menor: '2026/12/LaMargarita-Foto-1-768x432.webp', foco: [58, 49], alt: 'Cerezas amarillas de geisha en la rama', pie: 'Geisha amarillo · Finca La Margarita, Ocobamba, Cusco' } },
    { numero: '01', nombre: 'Cafés', archivo: 'cafes.html', frase: 'A qué sabe', fondo: 'papel',
      linea: 'Siete cafés peruanos, desde S/ 40. Seis llevan el nombre de quien los cultivó.',
      foto: { archivo: '2026/05/4-8-600x750.webp', menor: '2026/05/4-8-240x300.webp', foco: [50, 50], alt: 'Cerezas rojas de café en la rama', pie: 'Finca Vidurrizaga, Villa Rica, Pasco' } },
    { numero: '02', nombre: 'Productores', archivo: 'productores.html', frase: 'Quién lo cultiva', fondo: 'papel',
      linea: 'Cinco productores de Cusco, Amazonas y Pasco, entre 1,450 y 2,200 metros de altura.',
      foto: { archivo: '2026/05/5-3-600x750.jpg', menor: '2026/05/5-3-240x300.jpg', foco: [50, 60], alt: 'Cafetales con neblina', pie: 'Finca Mamaruntu, Lonya Grande, Amazonas' } },
    { numero: '03', nombre: 'Punto Lab', archivo: 'lab.html', frase: 'Dónde se tuesta', fondo: 'marmol',
      linea: 'Lo tostamos en Lima, en Punto Lab. También tostamos y enseñamos para tu negocio.',
      foto: { archivo: '2026/05/4-1-1-600x750.jpg', menor: '2026/05/4-1-1-240x300.jpg', foco: [50, 50], alt: 'Granos de café secándose en camas', pie: 'Finca Mamaruntu, Lonya Grande, Amazonas' } },
    { numero: '04', nombre: 'Punto Café', archivo: 'cafeteria.html', frase: 'Dónde se toma', fondo: 'papel',
      linea: 'Dos barras: Calle Piura 1251, Miraflores, y Calle Los Pinos 580, San Isidro.',
      foto: { archivo: '2025/02/pun-tie-100-600x778.jpg', menor: '2025/02/pun-tie-100-231x300.jpg', foco: [80, 90], acerca: 1.6, alt: 'La fachada de Punto en Miraflores', pie: 'Calle Piura 1251, Miraflores' } },
    { numero: '05', nombre: 'Suscripción', archivo: 'suscripcion.html', frase: 'En tu casa', fondo: 'carton',
      linea: 'Café recién tostado en tu casa. Se pide por WhatsApp.',
      foto: { archivo: '2024/04/H12A4527-600x900.jpg', foco: [55, 15], acerca: 2, alt: 'Café filtrado cayendo en la jarra', pie: 'En la barra' } },
    { numero: '06', nombre: 'Nosotros', archivo: 'nosotros.html', frase: 'Quiénes somos', fondo: 'marmol',
      linea: 'Nacimos en 2017 y abrimos la primera barra en 2022. Nos dirige Chiara Nicolini, cofundadora.',
      foto: { archivo: '2026/12/LaMargarita-Foto-1-1024x576.webp', menor: '2026/12/LaMargarita-Foto-1-768x432.webp', foco: [58, 49], alt: 'Cerezas amarillas de geisha en la rama', pie: 'Geisha amarillo · Finca La Margarita, Ocobamba, Cusco' } },
  ],

  // El primero es donde se recogen los pedidos.
  locales: [
    { distrito: 'Miraflores', calle: 'Calle Piura 1251' },
    { distrito: 'San Isidro', calle: 'Calle Los Pinos 580' },
  ],

  // Es el horario que publican en Instagram. La web actual de Punto todavía muestra el anterior.
  horario: {
    semana: ['7:00', '20:00'],          // lunes a sábado
    domingo: ['7:00', '19:00'],
    feriado: ['8:30', '18:00'],
  },
  // Feriados con fecha fija, día/mes. Jueves y Viernes Santo se calculan.
  feriados: ['1/1', '1/5', '7/6', '29/6', '23/7', '28/7', '29/7', '6/8', '30/8', '8/10', '1/11', '8/12', '9/12', '25/12'],
  // En estos días no se promete horario: se pide confirmar.
  porConfirmar: ['25/12', '1/1'],

  // Lo que se sirve en la barra, para Punto Café. Sin precios: los de la barra no están publicados.
  carta: [
    { rotulo: 'Espresso', texto: 'Solo o con leche, con Miski, la mezcla de la casa.' },
    { rotulo: 'Filtrados', texto: 'En V60 y en Switch, y el filtrado del día.' },
    { rotulo: 'Fríos', texto: 'Cold brew de naranja clarificado y Mont Blanc.' },
    { rotulo: 'Para acompañar', texto: 'Canelés, croissants, brownies, sándwiches y galletas.' },
    { rotulo: 'Para llevar', texto: 'Café en grano, para preparar en casa.', enlace: { texto: 'Ver los cafés', url: 'cafes.html' } },
  ],

  // La historia y los valores de Punto, para Nosotros. Los hitos son de la cafetería; los logros de Chiara Nicolini no van aquí.
  hitos: [
    { anio: 2017, texto: 'Nace Punto, como plataforma de contenidos y consultoría de café.' },
    { anio: 2022, texto: 'Abre la barra de Calle Piura 1251, en Miraflores.' },
    { anio: 2024, texto: 'Premios Somos, mejor café de especialidad.' },
    { anio: 2025, texto: 'Puesto 43 entre las 100 mejores cafeterías de Sudamérica.' },
    { anio: 2026, texto: 'Primer lugar en cafetería de especialidad, Premios Summum. En diciembre abre la segunda barra, en Calle Los Pinos 580, San Isidro.' },
  ],
  valores: [
    { nombre: 'Calidad', texto: 'Cuidamos cada detalle, de la compra a la taza.' },
    { nombre: 'Hospitalidad', texto: 'Recibimos igual a quien sabe de café y a quien recién empieza.' },
    { nombre: 'Sostenibilidad', texto: 'Compra directa a quien lo cultiva, con su nombre a la vista.' },
  ],

  // "nombre" es el del filtro; "frase", el que completa «Lo preparo en…».
  metodos: [
    { id: 'espresso', nombre: 'Espresso', frase: 'máquina de espresso' },
    { id: 'italiana', nombre: 'Cafetera italiana', frase: 'cafetera italiana' },
    { id: 'prensa', nombre: 'Prensa francesa', frase: 'prensa francesa' },
    { id: 'filtrado', nombre: 'Filtrado', frase: 'filtro o gota a gota' },
  ],

  // Los campos siguen el orden de la etiqueta: quién, lugar, altura, nombre, sabor, variedad, proceso, tueste.
  // Obligatorios: id, quien, nombre, envase, gramos y pack. Si falta otro dato se deja vacío ('' o [], y null en altura y precio) y no
  // se muestra. Un café sin precio es uno que se acabó: en su lugar dice «Se acabó esta cosecha» y no se puede pedir.
  // Este es el orden del estante, de las fichas y del pedido: primero los de caja y al final la mezcla de la casa. Aya no va primero
  // mientras falte confirmar su origen (MARCA.md, sección 10). La escalera de Productores se ordena sola, por altura.
  // "pack" es la foto del empaque en el estante; "packGrande", la misma con más detalle, para la ficha.
  // El recorte de cada empaque está en base.css (.envase) y lo pinta empaque(), de comun.js.
  cafes: [
    {
      id: 'la-margarita', quien: 'Familia Solórzano', lugar: 'Ocobamba, Cusco', altura: 1910,
      nombre: 'La Margarita', sabe: 'Jazmín, pera y miel', variedad: 'Geisha amarillo', proceso: 'Lavado, anaeróbico 48 h', tueste: 'Medio',
      historia: ['Lleva el nombre de la finca, donde trabajan tres generaciones y ocho hermanos.', 'Es el geisha amarillo que Chiara Nicolini, cofundadora de Punto, sirvió en el mundial de barismo de Panamá, en octubre de 2026.'],
      metodos: ['filtrado', 'espresso'],
      envase: 'Caja', gramos: 100, precio: 90,
      pack: '2026/12/Margarita_1-768x881.jpg', packGrande: '2026/12/Margarita_1-1339x1536.jpg',
      fotos: [
        { archivo: '2026/12/DSCF9951-600x750.jpg', alt: 'Etiqueta amarilla de La Margarita sobre mármol oscuro', pie: 'La etiqueta de La Margarita' },
        { archivo: '2026/12/DSCF9953-600x750.jpg', alt: 'La caja vista de cerca, con la gota troquelada', pie: 'La gota, en la caja' },
      ],
    },
    {
      id: 'la-margarita-ox', quien: 'Familia Solórzano', lugar: 'Ocobamba, Cusco', altura: 1910,
      nombre: 'La Margarita OX', sabe: 'Frambuesa, caramelo y granada', variedad: 'Geisha amarillo', proceso: 'Oxidación 72 h, anaeróbico 48 h', tueste: 'Medio',
      historia: ['Es el geisha amarillo de la misma finca, con otro proceso: 72 horas de oxidación y 48 horas sin oxígeno.'],
      metodos: ['filtrado'],
      envase: 'Caja', gramos: 100, precio: 90,
      pack: '2026/12/Margarita_2-768x881.jpg', packGrande: '2026/12/Margarita_2-1339x1536.jpg',
      fotos: [
        { archivo: '2026/12/DSCF9972-600x750.jpg', alt: 'La caja de La Margarita OX con su etiqueta crema', pie: 'La caja de La Margarita OX' },
        { archivo: '2026/12/DSCF9945-600x750.jpg', alt: 'Flor en relieve al reverso de la caja', pie: 'El reverso de la caja' },
      ],
    },
    {
      id: 'cedruyoc', quien: 'Juan José Huilca', lugar: 'Yanatile, Cusco', altura: 1850,
      nombre: 'Cedruyoc', sabe: 'Moras, ciruela y limón dulce', variedad: 'Sidra', proceso: 'Natural, maceración carbónica', tueste: 'Medio',
      historia: ['Es la sidra que Chiara Nicolini, cofundadora de Punto, llevó al mundial de barismo de Panamá, en octubre de 2026.', 'Pasa ocho horas de maceración carbónica a 18 °C y se seca en cámara fría.'],
      metodos: ['filtrado'],
      envase: 'Caja', gramos: 100, precio: 90,
      pack: '2026/12/Cedruyoc_1-768x881.jpg', packGrande: '2026/12/Cedruyoc_1-1339x1536.jpg',
      fotos: [
        { archivo: '2026/12/DSCF9927-1-600x750.jpg', alt: 'Caja de Cedruyoc sobre mármol verde', pie: 'La caja de Cedruyoc' },
        { archivo: '2026/12/DSCF9962-600x900.jpg', alt: 'Etiqueta rosada de Cedruyoc', pie: 'La etiqueta de Cedruyoc' },
      ],
    },
    {
      id: 'mamaruntu', quien: 'Marcos Herrera y Kary Guevara', lugar: 'Lonya Grande, Amazonas', altura: 1800,
      nombre: 'Mamaruntu', sabe: 'Hierbaluisa, durazno y miel de chancaca', variedad: 'Geisha', proceso: 'Anaeróbico 70 h', tueste: '',
      historia: ['Lleva el nombre de la finca, de dos hectáreas y media, en la margen derecha del Marañón. La trabajan en familia.', 'Cosechan solo cerezas maduras y las secan 30 días en secadores solares.'],
      metodos: [],
      envase: 'Bolsa', gramos: 200, precio: 55,
      pack: '2026/05/6-5-600x750.webp', packGrande: '2026/05/6-5-819x1024.webp',
      fotos: [
        { archivo: '2026/05/4-1-1-600x750.jpg', alt: 'Granos secándose en camas dentro de un secador solar', pie: 'Finca Mamaruntu, Lonya Grande' },
        { archivo: '2026/05/5-3-600x750.jpg', alt: 'Cafetales con neblina', pie: 'Finca Mamaruntu, Lonya Grande' },
      ],
    },
    {
      id: 'aya', quien: 'Familia Lizarazo', lugar: 'Cusco', altura: 2200,
      nombre: 'Aya', sabe: 'Cacao y frutos secos', variedad: 'Typica', proceso: 'Lavado', tueste: 'Medio oscuro',
      historia: ['Lo cultiva la familia Lizarazo, en Cusco. Es el que crece a mayor altura de los siete.'],
      metodos: ['espresso', 'italiana', 'prensa', 'filtrado'],
      envase: 'Bolsa', gramos: 250, precio: 40,
      pack: '2025/07/Punto-mock-up-Aya-c-768x1022.jpg', fotos: [],
    },
    {
      id: 'vidurrizaga', quien: 'Bernard y Jhonny Vidurrizaga', lugar: 'Villa Rica, Pasco', altura: 1450,
      nombre: 'Vidurrizaga', sabe: 'Caramelo, ciruela y nibs de cacao', variedad: 'Caturra', proceso: 'Lavado', tueste: 'Medio',
      historia: ['Bernard y Jhonny son hermanos. Su familia cultiva café en Villa Rica desde la década de 1920.'],
      metodos: ['espresso', 'italiana', 'prensa', 'filtrado'],
      envase: 'Bolsa', gramos: 250, precio: 40,
      pack: '2026/05/Punto-mock-up-Vidurrizaga-c-768x1022.jpg', packGrande: '2026/05/Punto-mock-up-Vidurrizaga-c-1155x1536.jpg',
      fotos: [
        { archivo: '2026/05/4-8-600x750.webp', alt: 'Cerezas rojas de café en la rama', pie: 'Finca Vidurrizaga, Villa Rica' },
      ],
    },
    {
      // Es una mezcla: en lugar de una persona se dice de dónde viene. Su historia irá aquí cuando Punto nombre a sus productores.
      id: 'miski', quien: 'Cafés de Pasco y Cusco', lugar: 'Mezcla de la casa', altura: 1650,
      nombre: 'Miski', sabe: 'Cacao y miel', variedad: 'Typica y caturra', proceso: 'Lavado', tueste: 'Medio',
      historia: [],
      metodos: ['espresso', 'italiana', 'prensa'],
      envase: 'Bolsa', gramos: 250, precio: 40,
      pack: '2025/03/Punto-mock-up-Miski-c-768x1022.jpg', packGrande: '2025/03/Punto-mock-up-Miski-c-1155x1536.jpg', fotos: [],
    },
  ],

  // De la finca más alta a la más baja. "id" es la dirección de su pantalla: productores.html#familia-solorzano.
  // "cafe" es el id de su café: de ahí salen su nombre, su lugar, su altura y su color.
  // "texto" es solo texto. Si una parte lleva enlace, "enlace" dice cuál (sus palabras, tal como están en el texto) y a dónde va;
  // se pinta con textoConEnlace(productor), de comun.js. Quien pinte "texto" a secas muestra lo mismo, sin el enlace.
  // "apaisada" marca las fotos horizontales: en su pantalla el nombre va arriba, a todo el ancho.
  productores: [
    { id: 'familia-lizarazo', cafe: 'aya', texto: 'Ninguno de nuestros cafés crece más alto que el suyo.',
      foto: { archivo: '2025/07/Foto-1-1-600x750.webp', foco: [62, 60], alt: 'Un caficultor agachado junto a sus plantas', pie: 'Un caficultor junto a sus plantas, en Cusco' } },
    { id: 'familia-solorzano', cafe: 'la-margarita', texto: 'Ocho hermanos y tres generaciones en la misma finca, La Margarita. Su geisha amarillo se sirvió en el mundial de barismo, en Panamá. Después recibieron cientos de llamadas y correos de compradores, cuenta Saša Šestić.',
      enlace: { texto: 'Saša Šestić', url: 'https://www.instagram.com/sasasestic/p/DhMp-BpikTI/' },
      foto: { archivo: '2026/12/LaMargarita-Foto-1-1024x576.webp', menor: '2026/12/LaMargarita-Foto-1-768x432.webp', apaisada: true, foco: [66, 50], alt: 'Cerezas amarillas de geisha en la rama', pie: 'Geisha amarillo en La Margarita, Ocobamba' } },
    { id: 'juan-jose-huilca', cafe: 'cedruyoc', texto: 'Su sidra también viajó a Panamá. Se seca en cámara fría, después de ocho horas de maceración carbónica a 18 °C.',
      foto: { archivo: '2026/12/JJ-Cedruyoc-Foto-1024x576.webp', menor: '2026/12/JJ-Cedruyoc-Foto-768x432.webp', apaisada: true, foco: [53, 50], alt: 'Tres personas abrazadas en la finca, en blanco y negro', pie: 'En la finca de Juan José Huilca, Yanatile' } },
    { id: 'marcos-herrera-y-kary-guevara', cafe: 'mamaruntu', texto: 'Trabajan en familia dos hectáreas y media, en la margen derecha del Marañón. Cosechan solo las cerezas maduras.',
      foto: { archivo: '2026/05/1-4-819x1024.jpg', menor: '2026/05/1-4-600x750.jpg', foco: [54, 55], alt: 'Un caficultor con sombrero cosecha cerezas de café', pie: 'Cosecha en la finca Mamaruntu, Lonya Grande' } },
    { id: 'bernard-y-jhonny-vidurrizaga', cafe: 'vidurrizaga', texto: 'Son hermanos. Su familia cultiva café en Villa Rica desde la década de 1920.',
      foto: { archivo: '2026/05/1-1-600x750.webp', foco: [40, 17], alt: 'Un caficultor entre cafetos', pie: 'En la finca Vidurrizaga, Villa Rica' } },
  ],
};
