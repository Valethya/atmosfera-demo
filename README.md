# Atmósfera Demo

Sitio Astro estático para https://demo.atmosferastudio.cl. No necesita API, base de datos ni secretos. Node 24 y npm. En un clon Git, inicializar primero el submódulo con `git submodule update --init`. El ZIP incluye sus fuentes.

```sh
npm ci
npm run build
npm test
npm run preview
```

Usar la preview del build para probar los menús. El servidor de desarrollo de Astro solo sirve el catálogo.

## Estructura

- `src/pages/index.astro` genera la portada. La tarjeta enlaza a /menú en el mismo dominio para poder revisar la integración sin salir de la preview.
- Para añadir una categoría, agregar un objeto con title, description y href en `src/categories.js`. Verificar primero que exista el destino. Para un proyecto independiente bajo una ruta local, incluir su compilación en dist bajo esa ruta y comprobar los enlaces, fuentes e imágenes antes de habilitar la tarjeta.
- `src/brand.css`, `src/interaction.js` y `public/favicon.svg` reutilizan partes de Valethya/atmosfera en 6e26b34. Se usa la escena home de landing-v2, sus cuatro capas, el velo de lectura, la navegación, el botón y Bricolage Grotesque 5.3.0. Al haber una sola sección se omite la interpolación entre secciones. El espaciado, la escala y la tilde del nombre siguen la referencia móvil. El contacto usa el correo del cierre comercial.
- `menus` apunta a Valethya/atmosfera-menu-demos en 70813b1. El script scripts/menus.js compila una copia temporal con Astro 5, monta el índice en /menú/ y adapta enlaces y recursos en dist. Bruma Café corresponde a /menú/bruma-cafe/ y Fuego y Brasas a /menú/fuego-y-brasas/. El nombre Fuego & Mesa se adapta solo en el HTML compilado. Los recursos conservan /menu/images/ y /menu/_astro/. Las rutas antiguas y las variantes sin tilde redirigen mediante public/_redirects. El original genera dos veces bruma-cafe. Prevalece su página editorial con imagen optimizada. Revisar ambas páginas al cambiar la revisión del submódulo.
- Para actualizar los menús, seleccionar la revisión aprobada en menus, repetir build, pruebas y revisión visual y confirmar el nuevo puntero Git. No editar su diseño aquí.

## Cloudflare

wrangler.toml configura Workers Static Assets sin funciones, rutas de dominio ni workers.dev de producción. Solo se entrega dist. El modo auto-trailing-slash normaliza las rutas de directorio. No activar despliegue automático a producción.

1. En la cuenta correcta, verificar la zona, los registros DNS de demo, los dominios personalizados y las rutas de Workers y Pages. Revisar la asociación en Vercel y conservar la configuración anterior para reversión. El DNS público observado devolvió 64.29.17.1 y 216.198.79.65. El 503 observado no identifica el origen. El repositorio de menús contiene configuración de Workers y una guía de Pages, sin confirmación del despliegue activo.
2. Con acceso autorizado y tras comprobar que el nombre está libre, preparar una versión de prueba con Wrangler 4 y un proyecto independiente. Para un Worker ya inicializado usar `npx wrangler@4 versions upload`. Si el alta exige un primer despliegue, esperar aprobación. No incluir secretos en Git. No contratar servicios adicionales.
3. Probar las cuatro rutas con y sin barra, imágenes responsivas, CSS y enlaces de retorno en la versión de prueba. Comprobar Safari y Chrome en dispositivos reales. Tras aprobación visual, promover únicamente la versión revisada y asociar exclusivamente demo.atmosferastudio.cl cuando se hayan resuelto las dependencias. No borrar registros a ciegas. Ante errores, revertir a la versión y asociación anteriores.
