// Textos de la página. Para sumar un idioma: copiar un bloque y agregar la opción en index.html.
window.IDIOMAS = {
  en: {
    pageTitle: 'LED marquee across multiple phones | Phone Marquee',
    pageDesc: 'Line up your phones and scroll one LED sign across all of them. Free, no app needed: share it with a QR code.',
    sample: "Let's go!", title: 'One LED sign across all your phones',
    intro: 'Type your text, share the QR code and line up. No app to install.',
    preview: 'Preview: the text scrolls across a row of phones', text: 'Sign text', phones: 'Phones in the row',
    less: 'One phone fewer', more: 'One phone more', speed: 'Speed', slow: 'Slow', medium: 'Medium', fast: 'Fast',
    color: 'Color', amber: 'Amber', red: 'Red', green: 'Green', blue: 'Light blue', pink: 'Pink', white: 'White',
    create: 'Create marquee', unsupported: "These can't be shown in LED: ",
    inviteTitle: 'Get everyone in', joinTitle: "You're in the row", which: 'Which spot is yours?',
    whichHelp: '1 is the far left, as seen by whoever reads the sign. Tap your number and turn your phone sideways.',
    spot: n => 'Spot ' + n, spotOf: (i, n) => `Spot ${i} of ${n}`,
    syncing: 'Syncing the clock…', synced: 'Clock synced. Ready to go.',
    local: "Using this phone's clock. If you see a jump, tap the screen to adjust it.",
    invite: 'Invite with QR or link', qr: 'QR code to join', share: 'Share link', copied: 'Link copied', shareText: 'Join the marquee:',
    link: 'Link to share', another: 'Make another sign', led: 'Marquee running. Tap for controls.',
    slower: 'Delay', faster: 'Advance', exit: 'Exit', lang: 'Language'
  },
  es: {
    pageTitle: 'Marquesina LED en varios celulares | Phone Marquee',
    pageDesc: 'Poné varios celulares en fila y hacé pasar un cartel LED de uno al otro. Gratis, sin instalar nada: se comparte con un QR.',
    sample: '¡Vamos arriba!', title: 'Un cartel que pasa de un celular al otro',
    intro: 'Escribí el texto, pasá el QR y pónganse en fila. No hay que instalar nada.',
    preview: 'Vista previa: el texto pasa por una fila de celulares', text: 'Texto del cartel', phones: 'Celulares en la fila',
    less: 'Un celular menos', more: 'Un celular más', speed: 'Velocidad', slow: 'Lenta', medium: 'Media', fast: 'Rápida',
    color: 'Color', amber: 'Ámbar', red: 'Rojo', green: 'Verde', blue: 'Celeste', pink: 'Rosa', white: 'Blanco',
    create: 'Crear marquesina', unsupported: 'Esto no se puede mostrar en LED: ',
    inviteTitle: 'Sumá a los demás', joinTitle: 'Te sumaste a la fila', which: '¿Qué lugar te toca?',
    whichHelp: 'El 1 es el de más a la izquierda, visto por quien lee el cartel. Tocá tu número y poné el celular acostado.',
    spot: n => 'Lugar ' + n, spotOf: (i, n) => `Lugar ${i} de ${n}`,
    syncing: 'Ajustando la hora…', synced: 'Hora ajustada. Listo para arrancar.',
    local: 'Usando la hora del celular. Si ves un salto, tocá la pantalla y ajustalo.',
    invite: 'Invitar con QR o link', qr: 'Código QR para sumarse', share: 'Compartir link', copied: 'Link copiado', shareText: 'Sumate a la marquesina:',
    link: 'Link para compartir', another: 'Armar otro cartel', led: 'Marquesina en marcha. Tocá para ver los controles.',
    slower: 'Atrasar', faster: 'Adelantar', exit: 'Salir', lang: 'Idioma'
  }
};
