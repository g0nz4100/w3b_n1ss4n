# NissanNote - Ejemplo de página web

Estructura del proyecto actualizada para cumplir con el diseño solicitado.

## Carpetas principales

- `static/`
  - `css/`
    - `global/` — estilos base y variables generales.
    - `components/` — estilos para cabecera, pie de página y otros bloques reutilizables.
    - `pages/` — estilos específicos de secciones o páginas.
  - `js/`
    - `global/` — scripts generales.
    - `components/` — scripts de componentes reutilizables.
    - `pages/` — scripts vinculados a páginas específicas.
  - `cjs/`
    - `global/`
    - `components/`
    - `pages/`
  - `icon/`
    - `global/` — iconos de marca y logo.
    - `components/` — iconos de UI.
    - `pages/` — iconos de páginas específicas.
  - `images/`
    - `background/` — imágenes de fondo e ilustraciones grandes.
    - `icons/` — imágenes de iconos adicionales.
    - `components/` — imágenes usadas dentro de componentes.
- `templates/`
  - `components/` — fragmentos HTML de cabecera y pie de página.
  - `pages/` — plantillas de páginas como `home.html` y `about.html`.

## Archivos principales

- `index.html`: página de inicio en el directorio raíz.
- `templates/pages/about.html`: página de información dentro de `templates/`.
- `templates/pages/base.html`: plantilla base con estructura común.

## Cómo usar

1. Abre `index.html` en el navegador.
2. Usa los archivos en `static/css/` y `static/js/` para personalizar el estilo y comportamiento.
3. Edita los componentes en `templates/components/`.
4. Añade nuevas páginas en `templates/pages/`.
