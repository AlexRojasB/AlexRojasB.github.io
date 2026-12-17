# alexrojasb.github.io

Portafolio personal de Alexander Rojas, hecho con [Astro](https://astro.build) y publicado en GitHub Pages.

## Agregar un proyecto

1. Copia un archivo de `src/content/projects/` (por ejemplo `game-library.md`) con un nombre nuevo.
   El nombre del archivo es la URL: `mi-proyecto.md` → `/proyectos/mi-proyecto/`.
2. Cambia el frontmatter:
   - `title`, `summary`, `icon` (emoji) y `accent` (color).
   - `status`: `produccion`, `en-desarrollo`, `beta`, `pausado` o `proximamente`. `statusNote` es opcional.
   - `stack`, `category`, `order` (menor sale primero) y `highlights`.
   - `links.live`, `links.repo` y `links.docs` son opcionales. Deja fuera los repos privados.
   - `draft: true` lo oculta sin borrarlo.
3. Escribe la descripción en Markdown debajo del frontmatter.

Los datos generales (nombre, texto de "Sobre mí", redes) están en `src/site.ts`. Lo que quede vacío no se muestra.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # genera dist/
```

## Publicación

Cada push a `master` construye y publica el sitio con `.github/workflows/deploy.yml`.
En **Settings → Pages**, el origen debe ser **GitHub Actions**.
