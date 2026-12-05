# Portafolio de Jose Antonio

Portafolio de Jose Antonio en Astro + React. Usa la composición aprobada **Muro de trabajo** y los tokens en `design.md`.

## Desarrollo

```powershell
npm ci
npm run dev
```

## Rutas

- `/` — Portafolio.
- `/conceptos/` — Exploraciones visuales anteriores.
- `/demo-birria/` — Vista estática de la demo independiente de Casa del Borrego.

El código fuente de la demo vive en la carpeta hermana `Demo Casa del Borrego`. La propuesta es privada, no oficial y no debe presentarse como trabajo de un cliente.

Para actualizar la vista estática del portafolio después de editar la demo:

1. En `Demo Casa del Borrego`, ejecuta `npm run build`.
2. En `Portafolio Jose Antonio`, ejecuta `npm run sync:borrego-demo` y luego `npm run build`.

La portada usa los componentes React Bits ya disponibles localmente. Para agregar bloques Pro del catálogo, inicializa el registro dentro de esta carpeta; el archivo `.env.local` con la clave no se comparte ni se versiona.

Las capturas de otros sitios se muestran como muestras de trabajo; confirmar permisos antes de publicar nombres o imágenes.
