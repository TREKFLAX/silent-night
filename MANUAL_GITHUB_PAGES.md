# Publicar SILENT NIGHT en GitHub Pages

## A. Crear el repositorio

1. Entra en https://github.com/new
2. Nombre: `silent-night-web`
3. Visibilidad: Public si quieres utilizar GitHub Pages gratuito con las opciones habituales.
4. No marques la opción de generar README, `.gitignore` ni licencia si ya vas a subir esta carpeta completa.
5. Crea el repositorio.

## B. Subir los archivos

Puedes utilizar GitHub Desktop o la web de GitHub.

La estructura final debe verse así:

```text
silent-night-web/
├── index.html
├── control-center.html
├── README.md
├── MANUAL_GITHUB_PAGES.md
├── .nojekyll
└── assets/
    ├── config.js
    ├── control.js
    ├── mark.svg
    ├── site.js
    └── styles.css
```

**Importante:** no subas el ZIP dentro del repositorio esperando que GitHub lo publique. Debes subir los archivos ya extraídos.

## C. Activar Pages

1. Abre el repositorio.
2. Entra en `Settings`.
3. Busca `Pages` en el menú lateral.
4. En `Build and deployment`, selecciona `Deploy from a branch`.
5. Elige `main` y `/ (root)`.
6. Pulsa `Save`.
7. Espera a que GitHub complete el despliegue. La URL aparecerá en esa misma sección.

## D. Comprobar

- La URL principal debe abrir `index.html`.
- El botón `Control Center` debe abrir `control-center.html`.
- Comprueba la vista móvil.
- Comprueba los enlaces y el enlace real de Discord.

## E. Qué NO configurar todavía

No configures OAuth Client Secret, bot token ni conexión SQLite en GitHub Pages. GitHub Pages sirve frontend estático y no puede proteger secretos ni ejecutar un backend Python. La integración con Discord se hará después en un VPS/backend y el frontend llamará a esa API.
