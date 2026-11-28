# Versión móvil (.apk) de Papu no Filosophy The Game

El .apk lleva el juego dentro. El modo online (PeerJS), el cooperativo y el resto de modos funcionan igual
que en la versión de PC, pero necesitan internet. La música y las imágenes se empaquetan desde tus carpetas.

## Cómo generar el .apk (sin instalar nada en el PC)
1. Copia estas dos carpetas dentro de la carpeta de tu juego (la que tiene `juego.html`):
   - `movil/`
   - `.github/`
2. Crea un repositorio en GitHub (puede ser privado) y sube TODA la carpeta del juego.
3. En GitHub entra en la pestaña **Actions** → **Compilar APK** → **Run workflow**.
4. Espera unos 5-10 minutos. Al terminar, abre la ejecución y descarga **papu-no-filosophy-apk**
   (es un .zip con `app-debug.apk` dentro).
5. Pasa el .apk al móvil e instálalo (hay que permitir «instalar apps de origen desconocido»).

Cada vez que cambies el juego y subas los cambios, vuelve a ejecutar el workflow para un .apk nuevo.

## Qué se adapta al móvil
- Pantalla completa respetando muescas y barras del sistema; sin zoom con pellizco.
- Botones táctiles de al menos 44 px y campos sin zoom automático.
- En horizontal: la arena a la izquierda y los controles a la derecha, para combatir sin desplazarse.
- Botón «atrás» de Android: cierra ventanas, vuelve al menú y, desde el menú, sale de la app.
- La pantalla no se apaga durante la partida.

## Cambiar nombre o paquete
Edita `movil/capacitor.config.json` (`appName` y `appId`).

## Icono
Por defecto usa el icono de Capacitor. Para uno propio, añade `movil/resources/icon.png` (1024×1024) y
pídeme que deje el workflow configurado para generarlo.

## Nota
El .apk generado es de depuración: sirve para instalar y jugar, pero no para subirlo a Google Play
(para eso hace falta firmarlo).
