# Atmósfera Demo

Sitio Astro estático para https://demo.atmosferastudio.cl. No necesita API, base de datos ni secretos. Node 24 y npm. En un clon Git, inicializar primero el submódulo con `git submodule update --init`. El ZIP incluye sus fuentes.

```sh
npm ci
npm run build
npm test
npm run preview
```

Usar la preview del build para probar los menús. El servidor de desarrollo de Astro solo sirve el catálogo.

## Índice de menús

`src/pages/menus.astro` y el alias existente `src/pages/menú.astro` sirven el mismo índice. Ambos usan enlaces locales para que la revisión se mantenga en la preview. El botón inferior lleva a la raíz del dominio actual.

La plantilla `src/layouts/Catalog.astro` comparte el encabezado, la identidad, las capas de color, el menú, las tarjetas y el botón. El modo category aplica `src/category.css` al índice. Para crear otra sección, reutilizar la plantilla con el título, la descripción, los elementos y el destino del botón. Para incorporar un menú, fijar la revisión del submódulo que lo incluya y registrar su slug, nombre y descripción en `menus` dentro de `src/categories.js`. Actualizar las comprobaciones del listado en `scripts/check.js`.

## Estructura

- `src/pages/index.astro` genera la portada. La tarjeta enlaza a /menus en el mismo dominio para poder revisar la integración sin salir de la preview.
- Para añadir una categoría, agregar un objeto con title, description y href en `src/categories.js`. Verificar primero que exista el destino. Para un proyecto independiente bajo una ruta local, incluir su compilación en dist bajo esa ruta y comprobar los enlaces, fuentes e imágenes antes de habilitar la tarjeta.
- `src/brand.css`, `src/interaction.js` y `public/favicon.svg` reutilizan partes de Valethya/atmosfera en 6e26b34. Se usa la escena home de landing-v2, sus cuatro capas, el velo de lectura, la navegación, el botón y Bricolage Grotesque 5.3.0. Al haber una sola sección se omite la interpolación entre secciones. El espaciado, la escala y la tilde del nombre siguen la referencia móvil. El contacto usa el correo del cierre comercial.
- `menus` apunta a Valethya/atmosfera-menu-demos en 70813b1. El script scripts/menus.js compila una copia temporal con Astro 5, monta solo las dos demos y adapta enlaces y recursos en dist. Bruma Café corresponde a /menú/bruma-cafe/ y Fuego & Mesa a /menú/fuego-y-mesa/. Los recursos conservan /menu/images/ y /menu/_astro/. Las rutas antiguas y las variantes sin tilde redirigen mediante public/_redirects. El original genera dos veces bruma-cafe. Prevalece su página editorial con imagen optimizada. Revisar ambas páginas al cambiar la revisión del submódulo.
- Para actualizar los menús, seleccionar la revisión aprobada en menus, repetir build, pruebas y revisión visual y confirmar el nuevo puntero Git. No editar su diseño aquí.

## Cloudflare

Workers Static Assets sirve únicamente dist. El archivo wrangler.toml reserva la ruta de producción para demo.atmosferastudio.cl mediante Custom Domain. La URL de producción workers.dev permanece desactivada. Las previews se sirven aparte.

- Compilación en Workers Builds con `npm run build && npm test`.
- Para revisar main sin actualizar producción usar `npx wrangler@latest preview --name revision` como Deploy command. Para otras ramas usar `npx wrangler@latest preview` como Preview command.
- Para publicar una revisión aprobada usar `npx wrangler@latest deploy` en Deploy command y ejecutar el build aprobado. Reponer el comando de revisión después si se quieren revisar los cambios futuros antes de publicarlos.
- Si Cloudflare informa de un conflicto DNS, detenerse y revisar el registro exacto antes de autorizar cualquier sustitución. No eliminar el comodín ni cambiar otros subdominios.
- Comprobar HTTPS, la portada, los enlaces de /menú/ y los recursos estáticos. Para revertir una actualización, seleccionar la versión anterior del mismo Worker en Deployments.
