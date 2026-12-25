// Todos los datos de Punto están aquí. Lo demás se calcula con esto.
// Los hechos salen de marca/MARCA.md (secciones 9 a 11) y de marca/WEB.md (secciones 8 y 9); los textos, de marca/WEB.md (sección 5).
// Las fotos están en fotos/. Casi todas son copias de las que Punto publica en su web, con las más pesadas pasadas de PNG a WebP; los
// archivos tal como se descargaron están en fotos/originales/. Las de fotos/folio/ son de Folio: se tomaron en el local de Miraflores el
// 24 de diciembre de 2026, y sus originales están en fotos/originales/folio/. El color de cada café está en base.css, con su mismo id.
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
  // "linea" y "foto" se usan en la portada: cambian al señalar cada puerta. La línea y la foto que se ven al entrar
  // están escritas en index.html: si se cambian aquí, se cambian también ahí.
  // "foto" va dentro de la gota y también, a toda la ventana, en el cierre del capítulo anterior. Si ahí conviene otra foto u otro
  // encuadre, se pone en "puerta"; y si con la ventana de pie conviene otra foto, dentro de ella, en "dePie".
  // En las fotos, "foco" mueve la foto dentro de su marco (horizontal y vertical, en %). "menor" es la misma foto en un tamaño más
  // chico, y "grande", en uno mayor, para el cierre: el navegador pide el que alcanza. El nombre del archivo siempre termina en su medida.
  // "acerca" amplía la foto alrededor de su foco: dentro de la gota y, con la ventana de pie, en el cierre. La gota 05 es una
  // excepción a su regla (MARCA.md, sección 6: un paisaje, una cereza o un color): por eso se encuadra sin mostrar un objeto entero.
  capitulos: [
    { numero: '00', nombre: 'Portada', archivo: 'index.html', frase: '',
      foto: { archivo: '2026/12/LaMargarita-Foto-1-1024x576.webp', menor: '2026/12/LaMargarita-Foto-1-768x432.webp', foco: [58, 49], alt: 'Cerezas amarillas de geisha en la rama', pie: 'Geisha amarillo · Finca La Margarita, Ocobamba, Cusco' } },
    { numero: '01', nombre: 'Cafés', archivo: 'cafes.html', frase: 'A qué sabe',
      linea: 'Siete cafés peruanos, desde S/ 40. Seis llevan el nombre de quien los cultivó.',
      foto: { archivo: '2026/05/4-8-600x750.webp', menor: '2026/05/4-8-240x300.webp', foco: [50, 50], alt: 'Cerezas rojas de café en la rama', pie: 'Finca Vidurrizaga, Villa Rica, Pasco' } },
    { numero: '02', nombre: 'Productores', archivo: 'productores.html', frase: 'Quién lo cultiva',
      linea: 'Cinco productores de Cusco, Amazonas y Pasco, entre 1,450 y 2,200 metros de altura.',
      // En la gota no van personas: ahí solo se ven las cerezas; en el cierre, quien las cosecha
      foto: { archivo: '2026/05/1-4-819x1024.jpg', menor: '2026/05/1-4-600x750.jpg', foco: [92, 38], acerca: 3.4, alt: 'Cerezas de café en la rama', pie: 'Finca Mamaruntu, Lonya Grande, Amazonas' },
      puerta: { archivo: '2026/05/1-4-819x1024.jpg', menor: '2026/05/1-4-600x750.jpg', foco: [54, 79] } },
    { numero: '03', nombre: 'Punto Lab', archivo: 'lab.html', frase: 'Dónde se tuesta',
      linea: 'Lo tostamos en Lima, en Punto Lab. También tostamos y enseñamos para tu negocio.',
      foto: { archivo: '2026/05/4-1-1-600x750.jpg', menor: '2026/05/4-1-1-240x300.jpg', foco: [50, 50], alt: 'Granos de café secándose en camas', pie: 'Finca Mamaruntu, Lonya Grande, Amazonas' },
      puerta: { archivo: '2024/04/capacita-ex-100-600x778.jpg', foco: [50, 31] } },
    { numero: '04', nombre: 'Punto Café', archivo: 'cafeteria.html', frase: 'Dónde se toma',
      linea: 'Dos barras: Calle Piura 1251, Miraflores, y Calle Los Pinos 580, San Isidro.',
      // En la gota, la enredadera de la entrada, sin letrero; en el cierre, la barra o, con la ventana de pie, un rincón con mesas
      foto: { archivo: 'folio/enredadera-900x900.webp', menor: 'folio/enredadera-450x450.webp', foco: [45, 30], acerca: 1.3, alt: 'Enredadera con flores amarillas sobre la reja de la entrada', pie: 'Calle Piura 1251, Miraflores' },
      puerta: { archivo: 'folio/barra-1920x1080.jpg', menor: 'folio/barra-1280x720.jpg', foco: [50, 35],
        dePie: { archivo: 'folio/rincon-1080x1920.jpg', menor: 'folio/rincon-720x1280.jpg', foco: [45, 40] } } },
    { numero: '05', nombre: 'Suscripción', archivo: 'suscripcion.html', frase: 'En tu casa',
      linea: 'Café recién tostado en tu casa. Se pide por WhatsApp.',
      foto: { archivo: '2024/04/H12A4527-600x900.jpg', foco: [55, 15], acerca: 2, alt: 'Café filtrado cayendo en la jarra', pie: 'En la barra' },
      puerta: { archivo: '2026/12/DSCF9953-600x750.jpg', foco: [65, 64], acerca: 1.5 } },      // en el cierre, una caja de cerca: la del filtrado ya sale entera en la portada
    { numero: '06', nombre: 'Nosotros', archivo: 'nosotros.html', frase: 'Quiénes somos',
      linea: 'Nacimos en 2017 y abrimos la primera barra en 2022. Nos dirige Chiara Nicolini, cofundadora.',
      foto: { archivo: '2026/05/5-3-600x750.jpg', menor: '2026/05/5-3-240x300.jpg', grande: '2026/05/5-3-1229x1536.jpg', foco: [50, 60], alt: 'Cafetales con neblina', pie: 'Finca Mamaruntu, Lonya Grande, Amazonas' } },
  ],

  // Los cuatro cafés de «Para llevar a casa», en la portada, con su id y en este orden: del café de todos los días al de caja. Los elige Punto.
  destacados: ['miski', 'vidurrizaga', 'mamaruntu', 'la-margarita'],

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

  // La historia de Punto, para Nosotros. Los hitos son de la cafetería; los logros de Chiara Nicolini no van aquí.
  hitos: [
    { anio: 2017, texto: 'Nace Punto, como plataforma de contenidos y consultoría de café.' },
    { anio: 2022, texto: 'Abre la barra de Calle Piura 1251, en Miraflores.' },
    { anio: 2024, texto: 'Premios Somos, mejor café de especialidad.' },
    { anio: 2025, texto: 'Puesto 43 entre las 100 mejores cafeterías de Sudamérica.' },
    { anio: 2026, texto: 'Primer lugar en cafetería de especialidad, Premios Summum. En diciembre abre la segunda barra, en Calle Los Pinos 580, San Isidro.' },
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
  // se muestra; la altura, eso sí, no puede faltar en un café con productor, porque ordena su capítulo. Un café sin precio es uno que se acabó: en su lugar dice «Se acabó esta cosecha» y no se puede pedir.
  // Este es el orden del estante, de las fichas y del pedido: primero los de caja y al final la mezcla de la casa. Aya no va primero
  // mientras falte confirmar su origen (MARCA.md, sección 10). Productores se ordena solo, por altura.
  // "pack" es la foto del empaque en el estante; "packGrande", la misma con más detalle, para la ficha.
  // El recorte de cada empaque está en base.css (.envase) y lo pinta empaque(), de comun.js.
  cafes: [
    {
      id: 'la-margarita', quien: 'Familia Solórzano', lugar: 'Ocobamba, Cusco', altura: 1910,
      nombre: 'La Margarita', sabe: 'Jazmín, pera y miel', variedad: 'Geisha amarillo', proceso: 'Lavado, anaeróbico 48 h', tueste: 'Medio',
      historia: ['Lleva el nombre de la finca de la familia Solórzano, tercera generación de caficultores.', 'En octubre de 2026, Chiara Nicolini, cofundadora de Punto, llevó un geisha amarillo de esta finca al mundial de barismo de Panamá.'],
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
      id: 'cedruyoc', quien: 'Juan José Huillca', lugar: 'Yanatile, Cusco', altura: 1850,
      nombre: 'Cedruyoc', sabe: 'Moras, ciruela y limón dulce', variedad: 'Sidra', proceso: 'Natural, maceración carbónica', tueste: 'Medio',
      historia: ['En octubre de 2026, Chiara Nicolini, cofundadora de Punto, llevó una sidra de Juan José Huillca al mundial de barismo de Panamá.', 'Pasa ocho horas de maceración carbónica a 18 °C y se seca en cámara fría.'],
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
      id: 'aya', quien: 'Familia Lizarazo', lugar: 'Paucartambo, Cusco', altura: 2200,
      nombre: 'Aya', sabe: 'Cacao y frutos secos', variedad: 'Typica', proceso: 'Lavado', tueste: 'Medio oscuro',
      historia: ['Lo cultiva la familia Lizarazo, en Paucartambo, Cusco. Es el que crece a mayor altura de los siete.'],
      metodos: ['espresso', 'italiana', 'prensa', 'filtrado'],
      envase: 'Bolsa', gramos: 250, precio: 40,
      pack: '2025/07/Punto-mock-up-Aya-c-768x1022.jpg', fotos: [],
    },
    {
      id: 'vidurrizaga', quien: 'Bernard y Jhonny Vidurrizaga', lugar: 'Villa Rica, Pasco', altura: 1450,
      nombre: 'Vidurrizaga', sabe: 'Caramelo, ciruela y nibs de cacao', variedad: 'Caturra', proceso: 'Lavado', tueste: 'Medio',
      historia: ['Bernard y Jhonny son hermanos. Sus antepasados se dedican al café desde la década de 1920.'],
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
  // Cada productor tiene una pantalla ligera y una ficha que se abre con «Conocer la finca». Lo que no se sabe no se escribe y su sitio no
  // se pinta. De "cafe" (el id de su café) salen su nombre, su lugar corto, su altura, su color, el empaque y el precio. Todo es solo texto.
  // En la pantalla:
  //   frase        lo único que se cuenta de él ahí: 25 palabras como máximo.
  //   sinEmpaque   su foto ya es la de su café, así que ahí el café va solo como texto.
  //   foto         él o su tierra, nunca una visita. Va a sangre: "foco" dice qué no se debe cortar. "apaisada" marca la horizontal.
  // En la ficha:
  //   lugar        distrito, provincia y región.
  //   finca        la finca o el lugar exacto, en itálica.
  //   destacado    un solo dato de la familia o de su tierra.
  //   relato       dos o tres frases hechas de hechos.
  //   datos        la tabla, en el orden en que se ve: su rótulo, su valor y, en variedad y proceso, la línea que lo explica. La variedad
  //                y el proceso también están en la ficha del café, más cortos: si cambian, se cambian en los dos sitios.
  //   concursos    los premios de la persona y de su finca, que no son de Punto ni del café que hoy se vende: por eso llevan "nota". Si
  //                todos son del mismo concurso, su nombre va una vez, en "de"; si no, en cada línea de la lista. Una línea es
  //                { anio, partes }, y las partes se escriben en orden: concurso o finca, puesto, puntaje y a nombre de quién.
  //   fuentes      de dónde sale lo que dice su ficha.
  productores: [
    {
      id: 'familia-lizarazo', cafe: 'aya', lugar: 'Paucartambo, Cusco',
      frase: 'Ninguno de nuestros cafés crece más alto que el suyo.',
      relato: 'Cultivan typica a 2,200 metros, en Paucartambo: ninguno de nuestros cafés crece más alto. Lo tostamos un punto más oscuro que los demás, para el café de todos los días: va bien en espresso, en cafetera italiana, en prensa francesa y en filtrado.',
      datos: [
        { rotulo: 'Variedad', valor: 'Typica', explica: 'Una de las variedades más antiguas de América, todavía muy sembrada en el Perú. Da poco fruto y buena taza.' },
        { rotulo: 'Proceso', valor: 'Lavado', explica: 'Se quita la fruta antes de secar el grano: la taza queda limpia y viva.' },
        { rotulo: 'Tueste', valor: 'Medio oscuro' },
      ],
      fuentes: ['Punto Café', 'World Coffee Research'],
      foto: { archivo: '2025/07/Foto-1-1-600x750.webp', foco: [100, 78], alt: 'Un caficultor agachado junto a sus plantas', pie: 'Un caficultor junto a sus plantas, en Cusco' },
    },
    {
      id: 'familia-solorzano', cafe: 'la-margarita', lugar: 'Ocobamba, La Convención, Cusco', finca: 'Finca La Margarita',
      frase: 'Tercera generación de caficultores. En 2026, Chiara Nicolini llevó su geisha amarillo al mundial de barismo.',
      destacado: 'Tercera generación de caficultores',
      relato: 'Marco y Neto Solórzano Vizarreta y su sobrino Iván Salas Solórzano llevan la finca. En 2017 la familia empezó a sembrar geisha rojo, geisha amarillo y sidra; los primeros frutos llegaron en 2021. En 2026, Chiara Nicolini llevó su geisha amarillo al mundial de barismo, en Panamá.',
      datos: [
        { rotulo: 'Variedad', valor: 'Geisha amarillo', explica: 'Una geisha que madura en amarillo; en la finca la reconocen por la forma de la planta.' },
        { rotulo: 'Proceso de La Margarita', valor: 'Lavado, anaeróbico 48 h', explica: 'Fermenta 48 horas en un tanque cerrado, casi sin oxígeno, y después se lava.' },
        { rotulo: 'Proceso de La Margarita OX', valor: 'Oxidación 72 h y anaeróbico 48 h' },
        { rotulo: 'Cultivo', valor: 'Bajo sombra de árboles nativos y sin herbicidas' },
      ],
      concursos: {
        de: 'Taza de Excelencia Perú', nota: 'Con otros lotes y otras fincas de la familia',
        lista: [
          { anio: 2021, partes: ['finca Carmen Alto', 'puesto 6', '89.06 puntos', 'Marco Solórzano Vizarreta'] },
          { anio: 2022, partes: ['La Margarita Coffee Reserve', 'puestos 12 y 23', '88.08 y 87.42 puntos', 'Marco e Iván'] },
          { anio: 2023, partes: ['finca La Curva', 'puesto 17','88.18 puntos', 'Iván Salas Solórzano'] },
        ],
      },
      fuentes: ['Punto Café', 'Alliance for Coffee Excellence, 2021 a 2023', 'Sucafina', 'Terres de Café', 'Perfect Daily Grind, 2026'],
      foto: { archivo: '2026/12/LaMargarita-Foto-1-1024x576.webp', menor: '2026/12/LaMargarita-Foto-1-768x432.webp', apaisada: true, foco: [46, 50], alt: 'Cerezas amarillas de geisha en la rama', pie: 'Geisha amarillo en La Margarita, Ocobamba' },
    },
    {
      // La maceración y el secado de su sidra van a la misma temperatura, 18 °C.
      // Punto, en su tienda, escribe el apellido con una sola ele. Aquí va con doble ele, como figura en la Taza de Excelencia y en sus importadores.
      // La foto es provisional, hasta tener una de él o de su tierra, sin visitas.
      id: 'juan-jose-huillca', cafe: 'cedruyoc', lugar: 'Yanatile, Calca, Cusco', finca: 'Alto Cedruyoc',
      frase: 'Técnico agropecuario: mide sus cerezas con refractómetro, cuenta su importador.', sinEmpaque: true,
      destacado: 'Técnico agropecuario',
      relato: 'Juan José Huillca Singuña trabaja su finca de Alto Cedruyoc con su esposa. Mide sus cerezas con refractómetro y medidor de pH, prepara sus propios abonos y enseña a hacerlos a sus vecinos, cuenta su importador. Su sidra fue uno de los cafés que Chiara Nicolini llevó al mundial de barismo de 2026.',
      datos: [
        { rotulo: 'Variedad', valor: 'Sidra', explica: 'Se hizo conocida en Ecuador; los estudios apuntan a un origen etíope, aunque todavía se discute.' },
        { rotulo: 'Proceso', valor: 'Natural, con maceración carbónica: ocho horas a 18 °C', explica: 'Las cerezas enteras pasan a un tanque lleno de CO₂, una técnica que viene del vino.' },
        { rotulo: 'Secado', valor: 'En cámara fría, a 18 °C' },
        { rotulo: 'Territorio', valor: 'Reserva de Biosfera del Manu: todo el distrito de Yanatile entró en 2017' },
      ],
      concursos: {
        nota: 'Con otros lotes',
        lista: [
          { anio: 2019, partes: ['Taza de Excelencia Perú', 'puesto 20', '87.36 puntos'] },
          { anio: 2026, partes: ['Coffee Fest Yanatile', 'segundo lugar en la subasta', '90.21 puntos'] },
        ],
      },
      fuentes: ['Punto Café', 'Alliance for Coffee Excellence, 2019', 'Agroperú, 2026', 'Sucafina', 'Unesco, 2017'],
      foto: { archivo: '2026/12/DSCF9962-600x900.jpg', foco: [50, 60], alt: 'La etiqueta rosada de Cedruyoc sobre mármol verde', pie: 'La etiqueta de Cedruyoc' },
    },
    {
      id: 'marcos-herrera-y-kary-guevara', cafe: 'mamaruntu', lugar: 'Lonya Grande, Utcubamba, Amazonas', finca: 'Finca Mamaruntu',
      frase: 'Dos hectáreas y media en la margen derecha del Marañón, que trabajan en familia.',
      destacado: '2.5 hectáreas',
      relato: 'Marcos Herrera Bustamante y Kary Guevara trabajan la finca en familia, en la margen derecha del Marañón. Marcos heredó de su padre la finca Oso Perdido, que hoy forma parte de Mamaruntu: su padre la trabajaba solo, y en el pueblo decían que parecía un oso perdido. En 2024 se presentó por primera vez a la Taza de Excelencia y quedó en el puesto 14.',
      datos: [
        { rotulo: 'Variedad', valor: 'Geisha', explica: 'Salió de los bosques de Etiopía en los años treinta y se hizo famosa en Panamá en 2005.' },
        { rotulo: 'Proceso', valor: 'Anaeróbico 70 h', explica: 'Fermenta 70 horas en un tanque cerrado, casi sin oxígeno.' },
        { rotulo: 'Secado', valor: '30 días, en secadores solares' },
        { rotulo: 'Territorio', valor: 'Lonya Grande va del bosque seco del Marañón al bosque montano de yunga' },
      ],
      concursos: { nota: 'Con otro lote', lista: [{ anio: 2024, partes: ['Taza de Excelencia Perú', 'puesto 14', '88.07 puntos', 'geisha natural'] }] },
      fuentes: ['Punto Café', 'Alliance for Coffee Excellence, 2024', 'Khipu Coffee', 'Full Court Press', 'Serfor, 2020', 'World Coffee Research'],
      foto: { archivo: '2026/05/1-4-819x1024.jpg', menor: '2026/05/1-4-600x750.jpg', foco: [54, 82], alt: 'Un caficultor con sombrero cosecha cerezas de café', pie: 'Cosecha en la finca Mamaruntu, Lonya Grande' },
    },
    {
      id: 'bernard-y-jhonny-vidurrizaga', cafe: 'vidurrizaga', lugar: 'Villa Rica, Oxapampa, Pasco', finca: 'Finca Vidurrizaga, valle de Entaz',
      frase: 'Son hermanos. Sus antepasados se dedican al café desde la década de 1920.',
      destacado: '90 hectáreas: 70 de café y 20 de conservación',
      relato: 'Bernard y Jhonny Vidurrizaga son hermanos; sus antepasados se dedican al café desde la década de 1920. La finca son cuatro parcelas con nombre, 3 Vientos, Luana, Ponderosa y Esperanza, entre 1,250 y 1,650 metros. En 2011, Jhonny presidía el Consejo Regulador de la denominación de origen Café Villa Rica.',
      datos: [
        { rotulo: 'Variedad', valor: 'Caturra', explica: 'Un bourbon que nació pequeño: eso quiere decir su nombre en guaraní.' },
        { rotulo: 'Proceso', valor: 'Lavado', explica: 'Se quita la fruta antes de secar el grano: la taza queda limpia y viva.' },
        { rotulo: 'Territorio', valor: 'Reserva de Biosfera Oxapampa-Asháninka-Yánesha, reconocida por la Unesco en 2010' },
        { rotulo: 'Origen', valor: 'Villa Rica tiene denominación de origen para su café desde 2010' },
      ],
      fuentes: ['Finca Vidurrizaga', 'VRH Coffee', 'OMPI, 2011', 'Indecopi, 2010', 'Unesco, 2010', 'World Coffee Research'],
      foto: { archivo: '2026/05/1-1-600x750.webp', foco: [40, 30], alt: 'Un caficultor entre cafetos', pie: 'En la finca Vidurrizaga, Villa Rica' },
    },
  ],
};
