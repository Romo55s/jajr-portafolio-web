# Portafolio de Tony Romo — especificación de diseño

**Estado:** listo para revisión del usuario  
**Fecha:** 2026-12-04  
**Composición aprobada:** Muro de trabajo  
**Fidelidad de movimiento:** motion-faithful con respecto a la referencia indicada; identidad, layout, copy y contenido propios.

## Objetivo

Reemplazar la portada actual por una experiencia de portafolio con layout completamente nuevo. La portada existente es una anti-referencia visual: se conservan los hechos y ejemplos que sean correctos, pero no su hero con retrato, secuencia de tres capítulos ni orden de secciones.

La página debe explicar primero el menú digital para negocios de comida que ya reciben pedidos por WhatsApp en Aguascalientes. También debe mostrar la landing para negocios de servicios y la opción de impresión personalizada QR/NFC. Cada muestra conduce a una siguiente acción clara.

## Dirección aprobada: Muro de trabajo

La página usa una secuencia vertical de escenas multimedia. Cada escena ocupa aproximadamente un viewport y presenta un servicio o caso. En desktop, un rail discreto a la derecha nombra y enlaza directamente cada escena; su estado activo sigue la posición de scroll. En móvil, el rail pasa a controles compactos fijados abajo. No hay scroll-snap obligatorio.

La primera escena presenta una muestra de menú digital. La imagen o preview domina el centro; título, contexto honesto y acción aparecen en el borde inferior. Las escenas siguientes explican una landing de servicio, el stand personalizado QR/NFC y una selección de proyectos con los permisos indicados. La biografía y el formulario cierran la secuencia. La composición conserva el espacio abierto y la paleta aprobada sin copiar la página de referencia.

La comparativa visual final está en `.impeccable/mocks/decision/board.png`; el Muro de trabajo es la opción 01, elegida por el usuario.

## Flujo de servicios y contacto

- **Menú digital:** categorías, productos, cantidades, carrito simple y subtotal. El comensal revisa el pedido y abre WhatsApp con el mensaje preparado; debe tocar Enviar y el negocio confirma por su cuenta. No mostrar “Pedido enviado” ni almacenar órdenes.
- **Landing para negocio de servicios:** botón de cita y ruta a Cal.com. El enlace de agenda debe salir de configuración verificada; no inventar una URL personal.
- **Menú + impresión:** durante la consulta se ofrece el stand impreso personalizado como una opción clara, sí/no. Una vista 3D se rotula como ejemplo ilustrativo, no como producto final confirmado.
- **Formulario de consulta:** primero pregunta qué necesita: menú digital, landing de servicios, impresión QR/NFC, o combinación/otro. Después pregunta solo los datos relevantes (por ejemplo, nombre del negocio, giro y una breve descripción). Antes de continuar anuncia si la acción abre WhatsApp o Cal.com.
- **Handoff:** las solicitudes de menú/impresión preparan el mensaje para el WhatsApp de Tony, `+52 333 189 0526` (`wa.me/52333189526`). Las solicitudes de landing con agenda llevan a Cal.com, sujeto a que se confirme la URL.
- La consulta queda en el navegador hasta preparar el enlace; no se agrega base de datos ni analytics.

## Casos, assets y afirmaciones

Los ejemplos disponibles incluyen IBSA Nutrición, Total Property Builders y Kuni. No se presentan como testimonios, avales ni resultados. Antes de publicar nombres o capturas se verifica el permiso correspondiente. La demo de Casa del Borrego es un concepto no oficial y lleva esa aclaración visible junto al contenido. No inventar precios, métricas, reseñas, costos de impresión, alcance del servicio ni resultados.

## Identidad visual

`design.md` es la fuente canónica de color, tipografía, composición, accesibilidad y tono. La paleta usa rojo señal, tinta, papel y un neutral gris frío; evita negro/blanco puros, grandes bloques rojos, gradientes y sombras decorativas. La tipografía utiliza Space Grotesk para display, Manrope para lectura y formularios, e IBM Plex Mono solo para metadatos compactos y marca. El rojo señala estado, acción primaria o guía, sin desplazar al papel/tinta.

## Stack y componentes

- **Base:** conservar Astro 7 como capa de rutas, metadata y entrega estática; el nuevo portafolio se construye con React 19, TypeScript y Tailwind CSS. GSAP ya está presente.
- **React Bits es la biblioteca primaria de componentes.** Adaptar las fuentes locales licenciadas en `src/components/react-bits/`: SplitText para una frase de entrada breve, AnimatedContent para revelados de escena/caption, GlareHover para media real, SpotlightCard si una elección de servicio necesita un contenedor visual, y Magnet solo para el contacto principal. No se tienen que usar todos si uno añade ruido.
- **Fancy Components:** usar Vertical Cut Reveal en etiquetas editoriales, con el texto estático como contenido accesible.
- **Vengeance UI:** adaptar Image Reveal List al índice secundario de proyectos, con equivalente de teclado y touch.
- **Aceternity UI:** adaptar Sticky Scroll Reveal dentro de la escena del menú para explicar menú → carrito → WhatsApp; en móvil, mostrar los pasos en flujo normal.
- **Canvas UI:** Particle Reveal solo en un media secundario. El contenido subyacente permanece como HTML real y el efecto tiene fallback; nunca usar canvas para copy o formularios.
- **GSAP + ScrollTrigger:** coordinar la secuencia y el estado activo del rail según las medidas del estudio de movimiento.
- **Lenis:** suavizar el scroll de escenas en escritorio y sincronizarlo con ScrollTrigger. Anclas, teclado, touch y `prefers-reduced-motion` conservan un comportamiento directo.
- **Three.js + React Three Fiber:** una vista pequeña e interactiva del stand QR/NFC ilustrativo en su escena, no un fondo ornamental ni una promesa de forma/material final.
- **shadcn/ui:** copiar y adaptar los controles accesibles mínimos del formulario, sin su tema visual por defecto.

No instalar efectos duplicados para el mismo trabajo. Antes de sumar dependencias, el plan verificará compatibilidad con Astro, licencia, soporte de navegador, peso y alternativa reducida.

## Movimiento de referencia

Playwright midió la referencia a 1440 × 900, DPR 1, 25 fps. Los registros están en `.reanimate/tony-portfolio/`; el detalle reproducible y la tabla de timings están en `.reanimate/tony-portfolio/spec.md`.

Se trasladan estos comportamientos a elementos equivalentes, no el layout ni la identidad originales:

- Línea de encabezado y texto: revelado desde recorte vertical/horizontal, 700 ms, `cubic-bezier(0.83, 0, 0.17, 1)`, con entradas escalonadas.
- Navegación: subida de 15 px en 700 ms con easing igual y retrasos 300/350 ms; color de enlace en hover, 500 ms, `cubic-bezier(0.33, 1, 0.68, 1)`.
- Media: revelado desde máscara y asentamiento de escala 1.1 → 1 en 1200 ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
- El intro fijado de la referencia recorre 495 px de scroll. Se adapta como una transición/progreso de sección del Muro; no se reutiliza el monograma gigante ni su composición.
- La entrada bio usa regla horizontal 0 → 1 en 700 ms y bloques de texto con translateY 15 px → 0, duración 700 ms y retrasos escalonados de 0 a 350 ms.
- `prefers-reduced-motion` elimina pinning, parallax, scale y reveals temporizados; ninguna escena o campo depende de que termine una animación para aparecer.

## Accesibilidad y adaptación

Mantener landmarks y jerarquía de encabezados semántica, navegación accesible por teclado, estados activos que no dependan solo del color, foco visible, etiquetas claras y descripciones de medios. El rail funciona con teclado y touch. En móvil los controles no tapan captions ni CTA. La página evita overflow horizontal, permite flujo vertical normal y expone todo el contenido si falla JavaScript.

## Límites de alcance

- Rediseñar `/` con el Muro de trabajo y el formulario de consulta.
- No cambiar demos, rutas de conceptos ni sitios de clientes fuera de este portafolio.
- No agregar backend, cobros, almacenamiento de pedidos, panel de administración, precios ni claims no documentados.
- Para la agenda falta confirmar el enlace real de Cal.com antes de publicar.

## Revisión

El usuario aprobó la paleta, React Bits adaptado, uso de Playwright y composición Muro de trabajo. Esta especificación se entrega ahora para revisar contenido, componentes, alcance y reglas de movimiento. Después de su aprobación se redactará el plan de implementación; todavía no se modifica la interfaz del producto.
