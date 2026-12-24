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

Cloudflare Workers publica solo cada cambio que llega a `main`, en https://phonemarquee.com. La configuración está en `wrangler.jsonc`, y `.assetsignore` lista lo que no se publica. El dominio se renueva en Porkbun; los DNS están en Cloudflare.

## Páginas de contenido

La guía, las ideas, las preguntas y la privacidad se escriben en `herramientas/paginas.py`. Después de editarlo: `python3 herramientas/paginas.py`.

## Anuncios

Se activan en `ads.js` con los números de los bloques de AdSense (`SLOTS`). Mientras estén vacíos no se carga nada de Google. El sitio se verifica con `ads.txt` y con la etiqueta `google-adsense-account` de cada página. Nunca van en la sala ni en la marquesina: por eso los anuncios automáticos tienen que quedar apagados en AdSense.

## Créditos

El QR usa [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) de Kazuhiko Arase, licencia MIT.
