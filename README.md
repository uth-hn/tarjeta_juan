# 🎉 Tarjeta de cumpleaños interactiva — Juan

Aplicación web estática (HTML5, CSS3 y JavaScript puro) con sobre animado, fotografía, dedicatoria, confeti, globos, destellos y música de fondo.

## Estructura

```
Tarjeta cumpleanera/
├── index.html   → estructura de la tarjeta
├── style.css    → diseño, animaciones y adaptación móvil
├── script.js    → interacción, confeti, globos, música y compartir
├── juan.png     → fotografía (original, sin modificar)
├── Rey.mp3      → música de fondo (original, sin modificar)
└── README.md    → este documento
```

Todas las referencias son relativas (`./juan.png`, `./Rey.mp3`, `./style.css`, `./script.js`). No hay recursos externos, CDNs, fuentes web ni Base64.

## Uso local

1. Abra `index.html` con doble clic en Chrome, Edge, Firefox o Safari.
2. Presione **💌 Abrir mi sorpresa** (o haga clic en el sobre, o use Enter/Espacio con el teclado).
3. Si el navegador bloquea el audio, presione **▶️** en el reproductor.

> Al abrir el archivo localmente (`file://`), el botón **Compartir** muestra un aviso de que primero debe publicarse la tarjeta.

## Funcionalidades

- Escena inicial con fondo degradado animado, partículas, sobre con brillo y reacción al pasar el cursor o tocarlo.
- Apertura animada del sobre y transición sin recargar la página.
- Fotografía con proporciones originales dentro de un marco decorativo.
- Dedicatoria que aparece línea por línea.
- Confeti (Canvas), globos flotantes (CSS) y destellos.
- Reproductor: reproducir, pausar, silenciar, indicador visual de estado y manejo de errores. La canción se repite mientras la tarjeta esté abierta.
- **Repetir sorpresa**: reinicia la experiencia sin recargar.
- **Compartir tarjeta**: usa la API de compartir del navegador o copia el enlace.
- Diseño adaptable, navegación por teclado y respeto de la preferencia de “movimiento reducido”.

## Publicación en GitHub Pages

> ⚠️ Antes de publicar, confirme que cuenta con autorización para difundir públicamente la fotografía de Juan y los derechos para distribuir la canción `Rey.mp3`. Un repositorio público permite que cualquiera descargue ambos archivos.

1. Inicie sesión en [github.com](https://github.com) y cree un repositorio nuevo (por ejemplo, `tarjeta-juan`), marcado como **Public** (GitHub Pages gratuito requiere repositorio público).
2. En el repositorio, elija **Add file → Upload files** y arrastre **los seis archivos** de esta carpeta (no la carpeta en sí, para que `index.html` quede en la raíz).
3. Verifique que `juan.png` y `Rey.mp3` aparecen en la lista y presione **Commit changes**.
4. Vaya a **Settings → Pages**.
5. En **Build and deployment → Source**, seleccione **Deploy from a branch**; en **Branch**, elija `main` y la carpeta `/ (root)`. Presione **Save**.
6. Espere uno o dos minutos y recargue la página: aparecerá el enlace público, con el formato `https://SU-USUARIO.github.io/tarjeta-juan/`.
7. Abra el enlace y compruebe la fotografía, la música, las animaciones y los botones (incluido **Compartir**).
8. Comparta el enlace.

### Notas

- GitHub distingue mayúsculas y minúsculas: los archivos deben llamarse exactamente `juan.png` y `Rey.mp3`.
- Si cambia algún archivo, súbalo de nuevo; la página se actualiza en uno o dos minutos.
- Los navegadores pueden bloquear la reproducción automática; por eso la música inicia con el clic en “Abrir mi sorpresa” y existe el botón ▶️ como respaldo.
