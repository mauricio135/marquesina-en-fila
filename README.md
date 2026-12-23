# Phone Marquee

Un cartel LED que pasa de un celular al otro. Se arma el texto, se comparte un QR y cada persona elige su lugar en la fila.

## Cómo funciona

No hay servidor ni sesión. El link lleva el texto, la cantidad de celulares, la velocidad y el color. Cada celular calcula qué parte mostrar según la hora.

La hora se corrige al abrir la página con el encabezado `Date` del hosting. Si queda un salto entre dos celulares, se toca la pantalla y se ajusta de a 50 ms.

## Idiomas

La página abre en inglés y tiene un selector para pasar a español. Los textos están en `idiomas.js`. El link compartido lleva el idioma elegido.

## Probar en la computadora

    python3 -m http.server 8000

Y abrir http://localhost:8000. Las pruebas corren con `node --test`.

## Publicar

En GitHub: Settings → Pages → Deploy from a branch → `main`, carpeta `/ (root)`.

## Anuncios

El lugar está marcado con un comentario `ANUNCIOS` en `index.html`, en la pantalla donde se arma el cartel.

## Créditos

El QR usa [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) de Kazuhiko Arase, licencia MIT.
