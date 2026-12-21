# SILENT NIGHT — Portal institucional

Frontend estático para SILENT NIGHT, organización ficticia de roleplay de GTAHUB. Incluye una web pública y un Control Center navegable en modo demostración.

## Qué contiene

- `index.html`: portal público, identidad, crónica, jerarquía, departamentos, comunicados, admisión y contacto.
- `control-center.html`: maqueta navegable del panel administrativo.
- `assets/styles.css`: diseño responsive Luxury Noir.
- `assets/site.js`: navegación móvil, animaciones de entrada y enlace Discord configurable.
- `assets/control.js`: navegación y filtros locales de demostración.
- `assets/config.js`: configuración pública del enlace de invitación.

## Ejecutar en local

No necesita Node, Python ni instalación de dependencias. Abre `index.html` en un navegador o utiliza la extensión Live Server de Visual Studio Code.

## Configuración antes de publicar

Abre `assets/config.js` y añade el enlace de invitación real de Discord en `discordInvite`.

```js
window.SN_CONFIG = {
  discordInvite: "https://discord.gg/TU_CODIGO",
  portalName: "SILENT NIGHT",
  demoMode: true
};
```

No añadas tokens de bot, claves privadas, OAuth Client Secret ni contraseñas a este archivo. Todo lo que está dentro de un frontend publicado es visible para cualquier visitante.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo `silent-night-web`.
2. Sube el contenido de esta carpeta a la raíz del repositorio. `index.html` debe quedar en la raíz, no dentro de otra carpeta.
3. En GitHub entra en **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)` y guarda.
6. Espera a que termine el despliegue de GitHub Pages y abre la URL que aparece en esa página de configuración.

## Estado funcional

El portal público es frontend estático y sus elementos de navegación funcionan. El Control Center es una maqueta interactiva: permite cambiar entre módulos y aplicar filtros a datos de muestra. No autentica usuarios, no consulta Discord, no escribe en SQLite, no envía candidaturas ni modifica tickets o rangos.

La integración real se desarrollará después en un backend privado, por ejemplo FastAPI, conectado a Discord OAuth2, al bot y a `tickets.sqlite3`. No se deben incluir credenciales ni bases de datos privadas en el repositorio estático.

## Identidad de marca

- Nombre: SILENT NIGHT
- Lema: WE MOVE IN SILENCE.
- Contexto: organización ficticia de roleplay en GTAHUB
- Valores: lealtad, disciplina, discreción, respeto y calidad de roleplay
- Color institucional: `#641D2B`
- Roles narrativos: FOUNDER, UNDERBOSS, CONSIGLIERE, CAPOREGIME, SOLDIER, ASSOCIATE, RECRUIT
- Roles técnicos: STAFF y BOTS

## Licencia

No se concede una licencia de redistribución. Todos los derechos reservados por defecto.
