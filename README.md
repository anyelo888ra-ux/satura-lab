# Satura Lab

Laboratorio educativo de audio en el navegador para visualizar y experimentar con distorsión controlada usando Web Audio API.

## Módulos

- **Micrófono** — visualización de onda en tiempo real y efecto moderado.
- **MP3 Lab** — comparación entre audio original y procesado.
- **Game Audio** — captura de audio de una pestaña o juego compatible.
- **YouTube Viewer** — reproductor incrustado para vídeos de YouTube. Por las restricciones del navegador, el audio incrustado no se procesa.
- **Video Lab** — procesa el audio de archivos de vídeo locales compatibles durante la reproducción.
- **Documentación** — permisos, privacidad y uso responsable.

## Estructura

```
satura-lab/
├── index.html
├── doc.html
├── mic.html
├── mp3.html
├── game.html
├── youtube.html
├── video.html
├── LICENSE
├── README.md
└── assets/
    ├── css/style.css
    ├── js/
    │   ├── mic.js
    │   ├── audio.js
    │   ├── mp3.js
    │   ├── game.js
    │   └── video.js
    └── img/logo.svg
```

## Ejecutar

Abre el sitio publicado por GitHub Pages o sirve la carpeta con un servidor local. Los permisos de micrófono y captura suelen requerir HTTPS o localhost.

## Privacidad y seguridad

El procesamiento de archivos ocurre localmente en el navegador. Los archivos locales no se suben a un servidor. El micrófono y la captura de pestaña solo se solicitan después de pulsar el botón correspondiente. Detén la sesión para liberar los dispositivos.

La distorsión puede resultar molesta. Mantén el volumen bajo, no intentes conseguir efectos extremos aumentando el volumen y detén la reproducción si resulta incómoda. Se incorpora atenuación y un limitador, pero ningún procesamiento garantiza seguridad auditiva a cualquier volumen o equipo.

El reproductor de YouTube solo muestra el vídeo; no procesa su audio. La captura de audio de juegos depende de las capacidades y permisos del navegador.

## Licencia

MIT. Consulta [LICENSE](LICENSE).
