"""Genera las páginas de contenido (guía, ideas, preguntas, privacidad) en inglés y español.
Uso: python3 herramientas/paginas.py"""
from html import escape
from pathlib import Path
from urllib.parse import urlencode
import re
ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://phonemarquee.com'
CONTACT = 'https://github.com/mauricio135/marquesina-en-fila/issues'
URL = {'guide': {'en': '/guide/', 'es': '/es/guia/'}, 'ideas': {'en': '/ideas/', 'es': '/es/ideas/'},
       'faq': {'en': '/faq/', 'es': '/es/preguntas/'}, 'privacy': {'en': '/privacy/', 'es': '/es/privacidad/'}}
NAV = {'en': {'guide': 'Guide', 'ideas': 'Sign ideas', 'faq': 'FAQ', 'privacy': 'Privacy'},
       'es': {'guide': 'Guía', 'ideas': 'Ideas de carteles', 'faq': 'Preguntas', 'privacy': 'Privacidad'}}
CTA = {'en': 'Make a marquee', 'es': 'Armar una marquesina'}
OTHER = {'en': ('es', 'Español'), 'es': ('en', 'English')}
HOME = {'en': '/#edit&l=en', 'es': '/#edit&l=es'}

def ideas(lang, groups):
    out = ''
    for title, intro, items in groups:
        out += f'<h2>{title}</h2><p>{intro}</p><ul class="ideas">'
        for text, n, speed, color in items:
            q = urlencode({'t': text, 'n': n, 'v': speed, 'c': color, 'l': lang})
            out += f'<li><a href="/#edit&amp;{escape(q)}">{escape(text, quote=False)}</a></li>'
        out += '</ul>'
    return out

def faq(items):
    return ''.join(f'<h2>{q}</h2>{a}' for q, a in items)

P = {}
P['guide', 'en'] = ('How to make an LED marquee with several phones', 'Step by step: set up one LED sign across a row of phones, line them up and fix any jump between screens.', '''
<p>You need two or more phones with a browser and an internet connection. It takes about a minute to set up.</p>
<h2>1. Write the sign</h2>
<p>Open Phone Marquee on one phone and type your text, up to 80 characters. Choose how many phones will be in the row, from 2 to 20, then the speed and the color. The preview shows how it will look.</p>
<h2>2. Get everyone in</h2>
<p>Tap <strong>Create marquee</strong>. The others scan the QR code with their camera, or open the link if you send it to the group chat. You don't have to be in the same place to share it.</p>
<h2>3. Pick your spots</h2>
<p>Each person taps a different number. Number 1 is the far left <em>as seen by the people reading the sign</em>. If you are holding the phones up towards a stage, that is your own right-hand side. This is the most common mix-up, so check it first if the words come out in the wrong order.</p>
<h2>4. Line up the phones</h2>
<p>Turn the phones sideways and hold them edge to edge at the same height. Rotation lock can stay on. If your phone is upright, the sign is drawn sideways for you, with the top of the text towards the right-hand edge.</p>
<h2>If the text jumps between two phones</h2>
<p>Every phone works out what to show from the time of day, so a clock that is slightly off makes the text arrive early or late. The page corrects this when it loads. If you still see a jump:</p>
<ol><li>Tap the screen of the phone that looks wrong.</li><li>If its text is behind the others, tap <strong>Advance</strong>. If it is ahead, tap <strong>Delay</strong>.</li><li>Each tap moves it by 0.05 seconds. Tap the sign again to hide the controls.</li></ol>
<h2>Tips for a sign people can read</h2>
<ul><li>Turn the brightness all the way up.</li><li>Keep it short. Three or four words are read at a glance.</li><li>Use Slow when the audience is far away or the row is short.</li><li>Phones of a similar size look best, because the text fills each screen from side to side.</li><li>Thick cases leave a gap between screens. Taking them off helps.</li><li>Open the link before you go in: signal is often poor in crowded venues.</li></ul>''')
P['guide', 'es'] = ('Cómo hacer una marquesina LED con varios celulares', 'Paso a paso: armá un cartel LED en una fila de celulares, alinealos y corregí los saltos entre pantallas.', '''
<p>Necesitás dos o más celulares con navegador y conexión a internet. Se arma en un minuto.</p>
<h2>1. Escribí el cartel</h2>
<p>Abrí Phone Marquee en un celular y escribí el texto, de hasta 80 caracteres. Elegí cuántos celulares van en la fila, de 2 a 20, la velocidad y el color. La vista previa muestra cómo queda.</p>
<h2>2. Sumá a los demás</h2>
<p>Tocá <strong>Crear marquesina</strong>. Los demás escanean el QR con la cámara, o abren el link si lo mandás al grupo. No hace falta estar en el mismo lugar para compartirlo.</p>
<h2>3. Elijan su lugar</h2>
<p>Cada persona toca un número distinto. El 1 es el de más a la izquierda <em>visto por quien lee el cartel</em>. Si levantan los celulares hacia un escenario, ese lado es la derecha de ustedes. Es la confusión más común: si las palabras salen en otro orden, revisá esto primero.</p>
<h2>4. Alineen los celulares</h2>
<p>Pongan los celulares acostados, borde con borde y a la misma altura. El giro automático puede estar bloqueado: si el celular está parado, el cartel se dibuja de costado, con la parte de arriba del texto hacia el borde derecho.</p>
<h2>Si el texto salta entre dos celulares</h2>
<p>Cada celular calcula qué mostrar según la hora, así que un reloj apenas corrido hace que el texto llegue antes o después. La página lo corrige al abrirse. Si igual ves un salto:</p>
<ol><li>Tocá la pantalla del celular que está corrido.</li><li>Si su texto va atrasado, tocá <strong>Adelantar</strong>. Si va adelantado, tocá <strong>Atrasar</strong>.</li><li>Cada toque lo mueve 0,05 segundos. Tocá el cartel de nuevo para esconder los controles.</li></ol>
<h2>Consejos para que se lea bien</h2>
<ul><li>Subí el brillo al máximo.</li><li>Que sea corto. Tres o cuatro palabras se leen de un vistazo.</li><li>Usá la velocidad lenta si el público está lejos o la fila es corta.</li><li>Queda mejor con celulares de tamaño parecido, porque el texto ocupa todo el ancho de cada pantalla.</li><li>Las fundas gruesas dejan un hueco entre pantallas. Conviene sacarlas.</li><li>Abran el link antes de entrar: en los lugares llenos suele haber mala señal.</li></ul>''')
en_i = [
 ('Concerts', 'Short lines work best from the crowd. Add the name of the artist or the song you want to hear.', [('Play one more song!', 5, 'media', 'rosa'), ('We came from far away ♥', 6, 'media', 'celeste'), ('Best night ever', 4, 'media', 'ambar'), ("It's my birthday, sing to me!", 6, 'media', 'verde')]),
 ('Birthdays', 'Stand in a row when the cake comes out, with the lights off.', [('Happy birthday, Ana! ♥', 5, 'media', 'rosa'), ('Make a wish', 3, 'lenta', 'ambar'), ('30 and still dancing', 5, 'media', 'celeste')]),
 ('Weddings and proposals', 'Use Slow, and rehearse once so nobody mixes up their spot.', [('Will you marry me? ♥', 5, 'lenta', 'rojo'), ('Just married!', 4, 'media', 'blanco'), ('Long live the couple!', 5, 'media', 'rosa')]),
 ('Airport arrivals', 'Hard to miss at the arrivals gate.', [('Welcome home, Dad! ♥', 5, 'media', 'ambar'), ('We missed you', 4, 'lenta', 'celeste'), ('Over here!', 3, 'rapida', 'verde')]),
 ('Sports', 'Pick the color closest to your team.', [("Let's go, team!", 4, 'rapida', 'rojo'), ('We believe', 4, 'media', 'celeste'), ('Defense! Defense!', 5, 'rapida', 'blanco')]),
 ('Shops, fairs and parties', 'Old phones standing in a row on a counter work too. Keep them plugged in.', [('Open - come on in', 4, 'lenta', 'verde'), ('2 for 1 until 8 PM', 4, 'media', 'ambar'), ('Dance floor this way', 5, 'media', 'rosa')])]
es_i = [
 ('Recitales', 'Desde el público funcionan mejor las frases cortas. Sumale el nombre del artista o del tema que querés escuchar.', [('¡Otra, otra, otra!', 5, 'media', 'rosa'), ('Vinimos de lejos ♥', 5, 'media', 'celeste'), ('La mejor noche', 4, 'media', 'ambar'), ('¡Es mi cumple, cantame!', 5, 'media', 'verde')]),
 ('Cumpleaños', 'Pónganse en fila cuando sale la torta, con la luz apagada.', [('¡Feliz cumple, Ana! ♥', 5, 'media', 'rosa'), ('Pedí tres deseos', 4, 'lenta', 'ambar'), ('30 y sigue bailando', 5, 'media', 'celeste')]),
 ('Casamientos y propuestas', 'Usá la velocidad lenta y ensayen una vez, así nadie se confunde de lugar.', [('¿Te casás conmigo? ♥', 5, 'lenta', 'rojo'), ('¡Recién casados!', 4, 'media', 'blanco'), ('¡Vivan los novios!', 5, 'media', 'rosa')]),
 ('Recibir a alguien en el aeropuerto', 'En la puerta de llegadas no pasa desapercibido.', [('¡Bienvenido, papá! ♥', 5, 'media', 'ambar'), ('Te extrañamos', 4, 'lenta', 'celeste'), ('¡Acá estamos!', 3, 'rapida', 'verde')]),
 ('Deportes', 'Elegí el color más parecido al de tu cuadro.', [('¡Vamos, equipo!', 4, 'rapida', 'rojo'), ('Hoy se gana', 4, 'media', 'celeste'), ('¡Dale campeón!', 5, 'rapida', 'blanco')]),
 ('Comercios, ferias y fiestas', 'También sirven celulares viejos parados en fila sobre un mostrador. Dejalos enchufados.', [('Abierto - pasá', 4, 'lenta', 'verde'), ('2x1 hasta las 20', 4, 'media', 'ambar'), ('La pista es por acá', 5, 'media', 'rosa')])]
P['ideas', 'en'] = ('LED sign ideas for concerts, birthdays and more', 'Ready-made texts for a phone marquee: concerts, birthdays, weddings, airports, sports and shops. Tap one to open it.', '<p>Tap any sign to open it in the editor, already set up. Change the name, the color or the number of phones, and share it.</p>' + ideas('en', en_i))
P['ideas', 'es'] = ('Ideas de carteles LED para recitales, cumpleaños y más', 'Textos listos para tu marquesina de celulares: recitales, cumpleaños, casamientos, aeropuertos, deportes y comercios.', '<p>Tocá un cartel y se abre en el editor, ya armado. Cambiale el nombre, el color o la cantidad de celulares y compartilo.</p>' + ideas('es', es_i))
P['faq', 'en'] = ('Frequently asked questions', 'Answers about Phone Marquee: how many phones, iPhone and Android, sync problems, emoji, price and privacy.', faq([
 ('Is it free?', '<p>Yes. There is no account and no sign-up.</p>'),
 ('Do I need to install an app?', '<p>No. It is a web page. The others only need to scan the QR code or open the link.</p>'),
 ('Does it work on both iPhone and Android?', '<p>Yes, and you can mix them in the same row. It needs an up-to-date browser. On an iPhone, the browser bars may stay visible, because full screen is not available there in every version.</p>'),
 ('How many phones can I use?', '<p>From 2 to 20 in one row. If you have more people, make two signs and stand in two rows.</p>'),
 ('How do the phones stay in sync?', '<p>They are not connected to each other. The link carries the text, speed, color and number of phones, and each phone uses the time of day to work out which part to show. That is why nobody has to press start.</p>'),
 ('One phone is ahead of or behind the others. What do I do?', '<p>Tap its screen and use <strong>Advance</strong> or <strong>Delay</strong> until it matches. The <a href="/guide/">guide</a> explains it step by step.</p>'),
 ('The words come out in the wrong order', '<p>Number 1 must be on the left of the person <em>reading</em> the sign, not of the people holding the phones. Also check that two people did not pick the same number.</p>'),
 ('Can someone join late?', '<p>Yes. They open the link, tap their number and the text shows up in the right place.</p>'),
 ('Can I change the text once it is running?', '<p>You need to make a new sign and share it again, because the text travels inside the link.</p>'),
 ('Which characters can I use?', '<p>Letters, including accents and ñ, numbers, common punctuation and the ♥ heart. Everything is shown in capitals. Other emoji are left out, and the editor tells you which ones.</p>'),
 ('Does it use a lot of data?', '<p>No. The page is small, and once the sign is running it does not need the connection. Do open it before you lose signal.</p>'),
 ('Does it drain the battery?', '<p>The screen stays on at high brightness, so it uses more than normal browsing. For something that lasts hours, keep the phones plugged in.</p>'),
 ('Can other people see what I write?', '<p>Only people who have your link. Your text is not sent to our server. See the <a href="/privacy/">privacy policy</a>.</p>')]))
P['faq', 'es'] = ('Preguntas frecuentes', 'Respuestas sobre Phone Marquee: cuántos celulares, iPhone y Android, problemas de sincronización, emojis, precio y privacidad.', faq([
 ('¿Es gratis?', '<p>Sí. No hay cuentas ni registro.</p>'),
 ('¿Hay que instalar una app?', '<p>No, es una página web. Los demás solo escanean el QR o abren el link.</p>'),
 ('¿Funciona en iPhone y en Android?', '<p>Sí, y se pueden mezclar en la misma fila. Hace falta un navegador actualizado. En iPhone pueden quedar visibles las barras del navegador, porque no todas las versiones permiten la pantalla completa.</p>'),
 ('¿Cuántos celulares puedo usar?', '<p>De 2 a 20 en una fila. Si son más, armen dos carteles y pónganse en dos filas.</p>'),
 ('¿Cómo se sincronizan los celulares?', '<p>No están conectados entre sí. El link lleva el texto, la velocidad, el color y la cantidad de celulares, y cada uno usa la hora para saber qué parte mostrar. Por eso nadie tiene que tocar «empezar».</p>'),
 ('Un celular va adelantado o atrasado. ¿Qué hago?', '<p>Tocá su pantalla y usá <strong>Adelantar</strong> o <strong>Atrasar</strong> hasta que coincida. En la <a href="/es/guia/">guía</a> está paso a paso.</p>'),
 ('Las palabras salen en otro orden', '<p>El 1 va a la izquierda de quien <em>lee</em> el cartel, no de quienes sostienen los celulares. Fijate también que dos personas no hayan elegido el mismo número.</p>'),
 ('¿Alguien se puede sumar tarde?', '<p>Sí. Abre el link, toca su número y el texto aparece en el lugar justo.</p>'),
 ('¿Puedo cambiar el texto cuando ya está andando?', '<p>Hay que armar otro cartel y volver a compartirlo, porque el texto viaja dentro del link.</p>'),
 ('¿Qué caracteres puedo usar?', '<p>Letras, con tildes y ñ, números, los signos más comunes y el corazón ♥. Todo se muestra en mayúsculas. Los demás emojis no salen, y el editor te avisa cuáles.</p>'),
 ('¿Gasta muchos datos?', '<p>No. La página es liviana y, con el cartel andando, no necesita conexión. Eso sí: abrila antes de quedarte sin señal.</p>'),
 ('¿Gasta mucha batería?', '<p>La pantalla queda prendida y con mucho brillo, así que gasta más que navegar. Si va a estar horas, dejá los celulares enchufados.</p>'),
 ('¿Otros pueden ver lo que escribo?', '<p>Solo quienes tengan tu link. El texto no se manda a nuestro servidor. Más detalles en la <a href="/es/privacidad/">política de privacidad</a>.</p>')]))
P['privacy', 'en'] = ('Privacy policy', 'What Phone Marquee stores, what it does not, and how advertising cookies work.', f'''
<p>Last updated: December 24, 2026.</p>
<h2>What you write</h2>
<p>There are no accounts. The text of your sign travels in the part of the link after the # symbol, which browsers do not send to the server. Anyone you give the link to can read it, and so can the service you use to send it.</p>
<h2>What is stored on your device</h2>
<p>If you change the language, your browser remembers that choice. You can delete it by clearing the site data.</p>
<h2>Hosting and visit counts</h2>
<p>The site is hosted by Cloudflare, which processes technical data such as your IP address and browser type to deliver the pages and keep them secure. We also use Cloudflare to count visits and see which pages and countries they come from. That measurement does not use cookies. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>.</p>
<h2>Advertising</h2>
<p>This site may show ads from Google AdSense to cover its costs. When it does:</p>
<ul><li>Third-party vendors, including Google, use cookies to show ads based on your earlier visits to this and other websites.</li><li>Google and its partners may place and read cookies in your browser, or use web beacons and IP addresses to collect information.</li><li>You can turn off personalized ads in <a href="https://adssettings.google.com/">Google's Ads Settings</a>, or opt out of other vendors at <a href="https://www.aboutads.info/">aboutads.info</a>.</li><li>Where the law requires it, you will be asked for consent first.</li></ul>
<p>Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>. No ads are shown while a sign is running.</p>
<h2>Contact</h2>
<p>For questions about this policy, <a href="{CONTACT}">write to us on GitHub</a>. Messages there are public, so leave out personal details.</p>''')
P['privacy', 'es'] = ('Política de privacidad', 'Qué guarda Phone Marquee, qué no, y cómo funcionan las cookies de publicidad.', f'''
<p>Última actualización: 24 de diciembre de 2026.</p>
<h2>Lo que escribís</h2>
<p>No hay cuentas. El texto del cartel viaja en la parte del link que va después del signo #, y los navegadores no mandan esa parte al servidor. Lo puede leer cualquiera a quien le pases el link, y también el servicio que uses para mandarlo.</p>
<h2>Lo que queda en tu dispositivo</h2>
<p>Si cambiás el idioma, tu navegador recuerda la elección. Se borra limpiando los datos del sitio.</p>
<h2>Alojamiento y conteo de visitas</h2>
<p>El sitio está alojado en Cloudflare, que procesa datos técnicos, como tu dirección IP y el tipo de navegador, para mostrar las páginas y mantenerlas seguras. También usamos Cloudflare para contar las visitas y saber qué páginas se ven y desde qué países. Esa medición no usa cookies. Más información en la <a href="https://www.cloudflare.com/privacypolicy/">política de privacidad de Cloudflare</a>.</p>
<h2>Publicidad</h2>
<p>Este sitio puede mostrar anuncios de Google AdSense para cubrir sus costos. En ese caso:</p>
<ul><li>Otros proveedores, incluido Google, usan cookies para mostrar anuncios según tus visitas anteriores a este y otros sitios.</li><li>Google y sus socios pueden guardar y leer cookies en tu navegador, o usar balizas web y direcciones IP para recopilar información.</li><li>Podés desactivar los anuncios personalizados en la <a href="https://adssettings.google.com/">configuración de anuncios de Google</a>, o los de otros proveedores en <a href="https://www.aboutads.info/">aboutads.info</a>.</li><li>Donde la ley lo exige, primero se te pide consentimiento.</li></ul>
<p>Leé <a href="https://policies.google.com/technologies/partner-sites">cómo usa Google la información de los sitios que usan sus servicios</a>. Mientras el cartel está andando no se muestran anuncios.</p>
<h2>Contacto</h2>
<p>Si tenés preguntas sobre esta política, <a href="{CONTACT}">escribinos en GitHub</a>. Los mensajes ahí son públicos, así que no pongas datos personales.</p>''')

ICON = re.search(r'<link rel="icon"[^\n]*', (ROOT / 'index.html').read_text()).group(0)
for (key, lang), (title, desc, body) in P.items():
    other, label = OTHER[lang]
    nav = ''.join(f'<a href="{URL[k][lang]}"{" aria-current=page" if k == key else ""}>{v}</a>' for k, v in NAV[lang].items())
    ad = '' if key == 'privacy' else '\n<div class="ad" data-slot="article"></div>'
    html = f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Phone Marquee</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{SITE}{URL[key][lang]}">
<link rel="alternate" hreflang="en" href="{SITE}{URL[key]['en']}">
<link rel="alternate" hreflang="es" href="{SITE}{URL[key]['es']}">
<link rel="alternate" hreflang="x-default" href="{SITE}{URL[key]['en']}">
<meta name="google-adsense-account" content="ca-pub-3874096224702184">
<meta name="theme-color" content="#121018">
{ICON}
<link rel="stylesheet" href="/paginas.css">
</head>
<body>
<main>
<header><a class="marca" href="{HOME[lang]}">Phone Marquee</a><a href="{URL[key][other]}" lang="{other}" hreflang="{other}">{label}</a></header>
<h1>{title}</h1>
{body}
<p><a class="boton" href="{HOME[lang]}">{CTA[lang]}</a></p>{ad}
<nav>{nav}</nav>
</main>
<script src="/ads.js"></script>
</body>
</html>
'''
    f = ROOT / URL[key][lang].strip('/') / 'index.html'
    f.parent.mkdir(parents=True, exist_ok=True); f.write_text(html)
urls = [SITE + '/'] + [SITE + u for p in URL.values() for u in p.values()]
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{u}</loc></url>\n' for u in urls) + '</urlset>\n')
(ROOT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
