# Letras de la propuesta

Las dos tipografías de la web y del libro de marca, en copias locales. Con ellas la propuesta se ve igual sin internet y no le pide nada a Google.

| Archivo | Letra | Parte | Tamaño | Nombre en Google Fonts |
|---|---|---|---|---|
| `eb-garamond-latino.woff2` | EB Garamond, redonda (variable, grosores 400 a 800) | Latín básico | 44 KB | `ebgaramond/v33/SlGUmQSNjdsmc35JDF1K5GR1SDk.woff2` |
| `eb-garamond-latino-ext.woff2` | EB Garamond, redonda (variable, grosores 400 a 800) | Latín extendido | 114 KB | `ebgaramond/v33/SlGUmQSNjdsmc35JDF1K5GR7SDktYw.woff2` |
| `eb-garamond-italica-latino.woff2` | EB Garamond, itálica 400 | Latín básico | 25 KB | `ebgaramond/v33/SlGFmQSNjdsmc35JDF1K5GRwUjcdlttVFm-rI7e8QL99U6g.woff2` |
| `eb-garamond-italica-latino-ext.woff2` | EB Garamond, itálica 400 | Latín extendido | 45 KB | `ebgaramond/v33/SlGFmQSNjdsmc35JDF1K5GRwUjcdlttVFm-rI7e8QL9zU6ingQ.woff2` |
| `sometype-mono-latino.woff2` | Sometype Mono (variable, grosores 400 a 700) | Latín básico | 17 KB | `sometypemono/v4/70lVu745KGk_R3uxyq0WrROhKpShQQ.woff2` |
| `sometype-mono-latino-ext.woff2` | Sometype Mono (variable, grosores 400 a 700) | Latín extendido | 11 KB | `sometypemono/v4/70lVu745KGk_R3uxyq0WrROhKpqhQXdC.woff2` |

En total, 257 KB.

- **De dónde vienen.** De Google Fonts, carpeta `https://fonts.gstatic.com/s/`. Se descargaron el 23 de diciembre de 2026 con permiso del dueño de la propuesta. Son los archivos que la hoja de Google entrega a un navegador actual, sin modificar: solo cambia el nombre. EB Garamond es la versión 1.003; Sometype Mono, la 1.001.
- **Cómo se usan.** `letras.css` las declara con las mismas reglas que la hoja de Google: EB Garamond 400, 500 e itálica 400, y Sometype Mono 400 y 500. Las siete páginas y el libro (`marca/index.html`) cargan esa hoja.
- **Qué parte se carga.** El navegador baja solo lo que la página necesita. El latín extendido de EB Garamond hace falta para «Saša Šestić», en el Manifiesto y en el libro. Los otros dos archivos de latín extendido hoy no se usan: están para que un nombre así también salga bien en itálica o en un rótulo.
- **Qué no se bajó.** Cirílico, griego y vietnamita: ningún texto de la propuesta los usa.
- **Licencia.** Las dos son de licencia abierta: SIL Open Font License 1.1. Su texto completo, con el aviso de autoría de cada letra, está en esta carpeta: `licencia-eb-garamond.txt` y `licencia-sometype-mono.txt`. Permite usarlas, copiarlas, incrustarlas y redistribuirlas, también en trabajos comerciales; no permite venderlas sueltas. Cada archivo de letra lleva dentro, además, su aviso de autoría y la dirección de la licencia:
  - EB Garamond: Copyright 2017 The EB Garamond Project Authors (`https://github.com/octaviopardo/EBGaramond12`).
  - Sometype Mono: Copyright 2018 The Sometype Mono Project Authors (`https://github.com/googlefonts/sometype-mono`). Dentro lleva la dirección `https://scripts.sil.org/OFL`, que es la misma licencia.
- **Las licencias van con las letras.** Los dos archivos `licencia-…txt` son copias sin modificar de los `OFL.txt` del repositorio de Google Fonts en GitHub (`https://github.com/google/fonts`, carpetas `ofl/ebgaramond` y `ofl/sometypemono`), descargadas el 23 de diciembre de 2026 con permiso del dueño de la propuesta. La licencia pide que cada copia de las letras lleve su aviso de autoría y su texto: si la carpeta `letras` se copia, se entrega o se publica, esos dos archivos van con ella.
- **Para añadir un grosor u otra letra**, primero se pide permiso para descargar el archivo, igual que con las fotos.
