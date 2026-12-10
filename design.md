# Portafolio de Jose Antonio — Dirección visual y de interacción

## Propósito

Presentar a Jose Antonio como diseñador y desarrollador independiente en Aguascalientes, explicar en pocos segundos qué tipo de páginas crea y mostrar proyectos reales con una interacción memorable. La página debe sentirse como un portafolio editorial cuidado: tipografía grande, navegación discreta y proyectos presentados como un índice que responde al cursor.

La dirección toma como referencia estructural la página de Jean-Christophe Suzanne (`https://jcsuzanne.com/?ref=landing.love#bio`), especialmente el índice de trabajos: una lista tipográfica alineada frente a una vista previa amplia que cambia al seleccionar cada proyecto. La identidad, las imágenes, los textos y los datos de Jose Antonio son propios. No se copia texto, marca, fotografía ni contenido del sitio de referencia.

## Objetivos de experiencia

- Hacer que el nombre y el retrato de Jose Antonio sean lo primero que se recuerde.
- Describir con lenguaje directo los dos tipos principales de trabajo: menús digitales para iniciar pedidos por WhatsApp y páginas de servicios para agendar o solicitar cotizaciones.
- Presentar los trabajos en un índice editorial con una vista previa visual inmediata.
- En escritorio, dar vida a cada proyecto con un clip breve, silencioso y en bucle mientras su fila está activa.
- En móvil, mantener una lista legible y liviana, sin reproducir clips automáticamente.
- Facilitar el contacto mediante un formulario que prepara un mensaje de WhatsApp; el visitante revisa y decide si lo envía.
- Conservar accesibilidad de teclado, foco visible, enlaces reales y respeto por `prefers-reduced-motion`.

## Estructura de la página

1. **Navegación superior**
   - Barra sencilla y de poca altura sobre fondo negro, con una línea inferior fina.
   - La firma blanca de Jose Antonio ocupa la izquierda, sin texto de marca; sobre fondo negro con una linea inferior fina.
   - Anclas “Sobre mí”, “Proyectos” y “Contacto” a la derecha.
   - Se mantiene visible durante el desplazamiento sin convertirse en menú tipo píldora ni en navegación lateral.
   - En móvil, `StaggeredMenu` muestra únicamente la firma blanca y el icono hamburguesa. El panel escalonado usa capas rojas; abre los enlaces Sobre mí, Proyectos y Contacto. En escritorio se conserva la navegación horizontal oscura.

2. **Hero personal**
   - Hero propio de marca personal: video cinematográfico persistente detrás de toda la página, copy editorial a la izquierda y retrato fotográfico cercano a la derecha. El video queda fijo al viewport mientras el contenido avanza.
   - El retrato `public/hero/jose-antonio-portrait.png` parte de la foto reciente `image00009.jpeg`: se conserva su pose y mirada, se elimina el bosque y se adapta al traje azul marino aprobado.
   - El video fuente local se comprime a H.264 960×540, 24 fps, sin audio y con inicio rápido por `faststart`. Se reproduce muteado, en loop y en línea; el archivo optimizado pesa aproximadamente 24 MB frente a los 121 MB del original.
   - En las secciones negras, una intersección de sección cambia gradualmente el video a monocromo con menor exposición. Las superficies usan negro translúcido para dejar percibir movimiento sin competir con el texto.
   - Titular: “Jose Antonio”. Apoyo: “Diseño web independiente · Aguascalientes, MX”. La bajada presenta ambos servicios con el mismo peso: menús digitales para recibir pedidos por WhatsApp y páginas para agendar citas o solicitar cotizaciones. El enlace de desplazamiento muestra solo una flecha con nombre accesible.
   - Acciones visibles: “Ver proyectos” y “Hablemos”.
   - En móvil se conserva la imagen del retrato y el video usa el encuadre central. Con `prefers-reduced-motion` o un fallo de reproducción, se muestra la portada fija `public/hero/enjoy-the-silence-poster.jpg` detrás de toda la página.

3. **Sobre mí**
   - Sección factual, breve y personal. Explica quién es Jose Antonio, dónde trabaja y cómo piensa los sitios alrededor del siguiente paso que debe dar el cliente.
   - No usa estadísticas, resultados comerciales, testimonios, años de experiencia ni afirmaciones que no estén comprobados.
   - Mantiene una columna de rótulos pequeños y otra de texto grande, siguiendo el ritmo editorial del resto de la página.

4. **Proyectos seleccionados**
   - Última sección de contenido de portafolio y pieza visual principal después de la sección “Sobre mí”.
   - Encabezado discreto con “TRABAJO SELECCIONADO” y una descripción corta. No se inventan años ni se numeran las filas.
   - Diseño de escritorio en dos columnas: lista enlazada a la izquierda y vista previa grande a la derecha, siguiendo la composición del bloque Showcase 1.
   - Cada fila informa nombre, categoría y tipo de pieza. El título y la categoría se pueden leer de un vistazo, sin tarjetas de métricas ni bloques de texto largos.
   - Al entrar con puntero o enfocar con teclado, la franja de fondo activa se desplaza con resorte y la vista previa cambia al proyecto activo. Cada fila completa es un enlace que abre ese proyecto en una pestaña nueva; al presionarla, el enlace y la flecha hacen un movimiento breve.
   - La vista previa conserva su portada fija y precarga los cuatro clips en segundo plano cuando el visitante se acerca a la sección (solo escritorio). El video activo usa `preload="auto"`; al cambiar de proyecto, la imagen sigue visible mientras el clip entra con un fundido breve. En móvil y con movimiento reducido se conserva la portada.
   - Al respetar `prefers-reduced-motion`, se muestra la portada fija. La interacción no depende solo del color ni del hover.
   - En móvil, la imagen de portada aparece sobre la lista compacta; los clips no se insertan ni se descargan. Las filas completas permanecen disponibles como enlaces para toque.
   - Las filas son enlaces accesibles con foco visible y `rel="noopener noreferrer"`. El foco actualiza la vista previa; al activar una fila se abre el destino en otra pestaña, incluido Casa del Borrego, cuya demo ya está publicada.

   ### Proyectos y contenido verificado

   | Índice | Proyecto | Categoría | Destino | Portada local |
   | --- | --- | --- | --- | --- |
   | 01 | Kuni Cocinas y Closets | Catálogo + contacto | `https://kuni-rho.vercel.app/` | `/cases/kuni.webp` |
   | 02 | IBSA Nutrición | Servicios + agenda | `https://www.ibsa-nutricion.com/` | `/cases/ibsa.webp` |
   | 03 | Total Property Builders | Landing + agenda | `https://totalpropertybuildersnvmx.com/?lang=en` | `/cases/total.webp` |
   | 04 | Casa del Borrego | Concepto no oficial · menú digital | `https://casa-del-borrego.vercel.app/` | `/cases/casa-del-borrego.webp` |

   Los clips se guardan junto a las portadas en `public/cases/`: `kuni-preview.webm`, `ibsa-preview.webm`, `total-preview.webm` y `borrego-preview.webm`. Se grabaron con Playwright desde los sitios públicos vinculados y recorren la página desde el hero hasta el pie. No se debe declarar un video si solo existe una imagen; si falta un clip, la portada sigue siendo una vista previa completa.

5. **Contacto**
   - Cierre claro y sereno, con el título “¿Qué quieres que hagan tus clientes?” y una frase de contexto.
   - Formulario con servicio, nombre del negocio y descripción obligatorios. El botón permanece desactivado hasta que los tres campos tengan contenido. La selección y los textos se convierten en un mensaje de WhatsApp, sin abrir WhatsApp si falta algún dato ni enviar nada automáticamente.
   - Botón con acción explícita: “Preparar mensaje en WhatsApp”.
   - Campos con etiquetas persistentes, contraste suficiente, foco visible y aviso de que WhatsApp abrirá el mensaje para revisión.

6. **Pie de página**
   - Renglón final de baja altura con nombre, “Diseño + desarrollo”, enlaces de navegación y regreso al inicio.
   - No queda fijo sobre la ventana ni oculta contenido al final del recorrido.

## Lenguaje visual

### Color

- Negro tinta: `#080808`, fondo principal.
- Negro elevado: `#111111`, superficies pequeñas como el formulario o la vista previa.
- Blanco cálido: `#F4F3EF`, texto principal.
- Gris niebla: `#A3A3A0`, texto secundario.
- Regla: `rgba(244, 243, 239, 0.18)`, divisores y bordes finos.
- El retrato de `public/tony-second.jpg` inicia en blanco y negro y recupera color al pasar el cursor o recibir foco; en pantallas táctiles se muestra a color.

### Tipografía

- **Space Grotesk** para titulares y títulos de proyecto: grande, compacto y de peso moderado.
- **Manrope** para lectura, navegación, descripción y controles.
- **IBM Plex Mono** para índices, categorías, metadatos y rótulos breves.
- Usar mayúsculas solo en rótulos pequeños. Los títulos y el texto normal usan capitalización natural en español.

### Composición

- Ancho máximo cercano a `1440px`, márgenes amplios y consistentes, sin una cuadrícula decorativa.
- Separadores horizontales de un píxel para marcar cambios de sección y filas.
- Esquinas cuadradas o apenas redondeadas; el índice no usa tarjetas flotantes ni sombras.
- Hero y sección de proyectos con asimetría intencional; texto y medios mantienen una relación clara.
- Contraste fuerte entre tipografía blanca y fondo negro; los grises reservados para información secundaria.

## Sistema de movimiento

- En cada carga completa, una cortinilla negra dibuja la firma blanca con sus trazos SVG y se retira hacia arriba con GSAP. La secuencia dura unos tres segundos; con `prefers-reduced-motion` se omite y el contenido aparece de inmediato.

- El movimiento ambiental protagonista es el video persistente del hero; al entrar a las secciones de contenido se oscurece y pasa a monocromo. El movimiento de interacción ocurre en el índice de proyectos: cambio de portada y reproducción del clip seleccionado.
- La transición de entrada del titular sucede una vez y dura menos de un segundo.
- Los enlaces reciben una subrayado fino o un cambio de opacidad; el cursor personalizado de burbuja de Kuni puede reaccionar a texto y controles sin ocultar el cursor del sistema.
- No añadir carruseles automáticos, parallax continuo ni varios efectos compitiendo entre sí. El único video ambiental es la capa fija de fondo de la página y debe permanecer muteado.
- Con `prefers-reduced-motion`, se eliminan desplazamientos y reproducción de clips; el contenido queda estático y disponible.

## Integración de React Bits Pro

La conexión React Bits Pro fue verificada como **Pro**. Se integran bloques como código fuente editable, armonizados con el sistema de arriba y sin conservar los textos o recursos de demostración:

- **Hero personalizado** (`PersonalVideoHero`): reemplaza Hero 53 porque el bloque genérico no comunica la identidad personal solicitada. Usa video local optimizado, retrato recortado, fallback estático, controles semánticos y movimiento reducido.
- **Navigation 13** (`navigation-13`): base de navegación superior y menú compacto en móvil. Se reemplaza la marca y los enlaces de agencia por Jose Antonio y anclas reales de la página.
- **Team 2** (`team-2`): base de la sección “Sobre mí”, con el retrato optimizado `public/tony-second.jpg`; inicia monocromo, recupera color con hover o foco y se muestra a color en pantallas táctiles.
- **Showcase 1** (`showcase-1`): base para seleccionar cuatro proyectos sobre una franja animada y cambiar la vista previa amplia. Se reemplazan datos, enlaces e imágenes de demostración; se amplía la vista previa con clips locales al activar un proyecto.
- **Contact 7** (`contact-7`): base del ritmo y los controles de contacto. Se conserva la lógica ya existente que arma el mensaje de WhatsApp y se eliminan los campos de muestra que no pertenecen al negocio.
- **Footer 14** (`footer-14`): base del pie de una línea y el subrayado animado; se cambian marca, navegación y enlaces.

Los bloques se importan desde `src/components/`, según las rutas y exportaciones confirmadas por el registro. Sus clases Tailwind y movimiento Motion se ajustan a la estructura del sitio Astro/React y a los tokens locales de SCSS. El hero propio usa Motion, que ya forma parte del proyecto; no se añade otra librería. La navegación superior queda como barra HTML ligera, porque las opciones Pro encontradas añaden menús desplegables o una cápsula animada que no corresponden a esta referencia.

## Reglas de contenido y accesibilidad

- Nombre visible: “Jose Antonio”.
- Mantener texto en español y acentos correctos.
- No inventar fechas, años, métricas, clientes, conversiones, testimonios ni servicios que no estén documentados.
- Cada sección enlazada desde navegación debe tener un `id` único y existente.
- Usar encabezados en orden, etiquetas de formulario asociadas, foco de teclado visible y textos alternativos específicos.
- Los videos son decorativos porque las filas ya nombran cada proyecto; no deben anunciarse repetidamente a lectores de pantalla.
- Las imágenes de portada funcionan como respaldo para carga lenta, móvil, movimiento reducido y proyectos sin clip.

## Alcance de implementación

- Actualizar esta dirección como fuente de verdad del diseño actual.
- Sustituir las filas antiguas de navegación y el esquema claro por la navegación superior y la paleta editorial oscura descritas aquí.
- Incorporar los bloques React Bits Pro indicados, quitando cualquier contenido de catálogo de demostración.
- Construir el índice de proyectos con las cuatro entradas verificadas y estados hover/foco/toque adecuados.
- Conservar el retrato, la sección “Sobre mí” y la interacción de WhatsApp existentes, mejorando su presentación visual.
- Mantener los cambios dentro de la portada; no migrar Astro ni reestructurar la demo independiente de Casa del Borrego.

## Ajustes de interfaz (2026-12-04 y 2026-12-05)

- Los campos de contacto conservan sus superficies neutras; al enfocarse con clic o teclado, su borde se muestra en rojo.
- Una línea divisoria fina, del mismo gris tenue que las demás, separa la parte superior de la sección de contacto.


- El CTA de contacto usa el icono de WhatsApp, el texto â€œEnviar mensajeâ€ y una nota que aclara que el mensaje queda listo para revisar antes de enviarlo.

- Extender la identidad roja de la navegaciÃ³n mÃ³vil a la portada con acentos puntuales en palabras clave y detalles editoriales.
- Mantener las superficies negras y el texto principal claro; usar rojo en frases clave del hero, rÃ³tulos, Ã­ndices e indicadores de interacciÃ³n.
- Evitar contornos de texto y fondos rojos amplios para conservar la lectura y el balance del estilo editorial.

- La barra superior mantiene su apariencia oscura original: fondo negro, enlaces claros y CTA blanco; permanece sticky.
- Navbar y footer muestran solo `firma-logo-navbar.svg` en blanco. El CTA del navbar es transparente con borde claro y relleno claro al pasar el cursor.
- El favicon es `public/favicon.svg`: SVG autocontenido con la firma original en negro sobre un circulo blanco.
- El retrato principal lleva filtro monocromo con CSS.
- El titular principal usa `VerticalCutReveal` de Fancy para revelar las dos lineas verticalmente, respetando movimiento reducido.
- Los cuatro recorridos son VP9 a 25 fps. En escritorio, los clips empiezan a precargarse al acercarse a Proyectos; el panel muestra su portada inmediatamente y cambia al video con un fundido breve. El video activo va a 1.2x. En móvil y con movimiento reducido se conserva la portada fija.

- Los rótulos breves de sección usan Cedarville Cursive en minúsculas, con caligrafía manual enlazada; los párrafos de la sección Sobre mí mantienen 1.5rem de separación vertical.
