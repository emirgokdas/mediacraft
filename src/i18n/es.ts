import type { Dict } from './types';

const es: Dict = {
  lang: 'es',
  htmlLang: 'es',
  nativeName: 'Español',
  whisperLang: 'spanish',
  meta: {
    homeTitle: 'Herramientas online gratis y privadas',
    homeDescription: 'Herramientas gratuitas que funcionan en tu navegador. Tus archivos nunca salen de tu dispositivo. Convierte audio a texto, crea subtítulos y más. Sin registro.',
  },
  nav: { tools: 'Herramientas', about: 'Acerca de', language: 'Idioma' , tabs: { home: "Herramientas", transcribe: "Transcribir", live: "En directo", photo: "Fotos" } },
  footer: { about: 'Acerca de', privacy: 'Privacidad', terms: 'Términos', contact: 'Contacto' },
  badges: ['🔒 Sin subidas', '♾️ Sin límites', '💸 100 % gratis', '🙅 Sin registro'],
  common: { faq: 'Preguntas frecuentes', related: 'Otras herramientas', comingSoon: 'Próximamente', photoTools: "Herramientas de fotos" },
  banner: { text: 'Esta página también está disponible en español.', action: 'Ver en español', dismiss: 'Cerrar' },
  home: {
    h1: 'Herramientas gratis que nunca suben tus archivos',
    lead: 'Todas las herramientas de {site} funcionan íntegramente en tu navegador gracias a tecnología web moderna (WebGPU y WebAssembly). Tu audio, tus vídeos y tus fotos se quedan en tu dispositivo: sin subidas, sin cuentas, sin límites.',
    sections: [
      {
        h2: 'Por qué importa que todo ocurra “en tu dispositivo”',
        p: ['Los conversores online habituales suben tus archivos a un servidor remoto, los procesan allí y te devuelven el resultado. Eso es lento con archivos grandes, suele estar limitado por créditos o tamaño, y deja una copia de tus datos en el servidor de un desconocido. Nuestras herramientas, en cambio, envían el código de procesamiento a tu navegador. Tus archivos se leen localmente y el resultado se crea en tu propio ordenador.'],
      },
      {
        h2: '¿Cómo puede ser gratis?',
        p: ['Como el trabajo pesado lo hace tu dispositivo, mantener estas herramientas nos cuesta muy poco. Cubrimos el alojamiento con unos pocos anuncios y nunca vendemos tus archivos; ni siquiera los vemos.'],
      },
    ],
  },
  upcoming: [],
  tools: {
    audio: {
      slug: 'convertir-audio-a-texto',
      title: 'Convertir audio a texto gratis – privado y sin subir archivos',
      h1: 'Convertir audio a texto gratis',
      description: 'Transcribe MP3, WAV, M4A y vídeos a texto con la IA Whisper. Gratis, ilimitado y privado: todo funciona en tu navegador y no se sube nada.',
      lead: 'Convierte entrevistas, clases, notas de voz y pódcasts en texto con el modelo Whisper de OpenAI, ejecutándose por completo en tu navegador. Sin cuenta, sin límites, y tu audio nunca sale de tu dispositivo.',
      card: { icon: '🎙️', title: 'Audio a texto', description: 'Transcribe audio y vídeo con la IA Whisper. Gratis, ilimitado, sin subidas.' },
      sections: [
        {
          h2: 'Cómo convertir audio a texto',
          ol: [
            '**Elige “Subir un archivo”** y suelta tu audio o vídeo, o elige “Grabar en vivo” para usar tu micrófono o una reunión.',
            '**Elige la precisión y el idioma.** “Equilibrado” va bien para casi todo; “Preciso” y “Máxima” manejan mejor los acentos y el ruido.',
            '**Empieza.** La primera vez se descarga el modelo de voz; después queda guardado en tu navegador.',
            '**Copia o descarga** el texto, o cambia a SRT/VTT para subtítulos. Si quieres, conviértelo en tareas, un resumen ejecutivo o un acta.',
          ],
        },
        {
          h2: '¿Por qué transcribir en el navegador?',
          p: ['La mayoría de los servicios de transcripción online suben tu grabación a sus servidores, cobran por minuto o limitan la versión gratuita a unos pocos minutos. Esta herramienta funciona de otra manera: el modelo de reconocimiento de voz Whisper se descarga en tu navegador y se ejecuta localmente con WebGPU o WebAssembly. Así, reuniones confidenciales, dictados médicos o notas de voz personales se quedan en tu equipo, y puedes transcribir todo lo que quieras.'],
        },
        {
          h2: 'Consejos para una mayor precisión',
          ul: [
            'Si conoces el idioma hablado, selecciónalo en lugar de “Detectar automáticamente”.',
            'Usa “Preciso” o “Máxima” para acentos, vocabulario técnico o grabaciones con ruido.',
            'Las grabaciones con una sola persona cerca del micrófono dan los resultados más limpios.',
            '¿Necesitas el texto en inglés? Pon la salida en “Traducir al inglés” y Whisper traducirá mientras transcribe.',
          ],
        },
      ],
      faq: [
        { q: '¿Este conversor de audio a texto es realmente gratis?', a: 'Sí. Sin créditos, sin límite de minutos y sin registro. La transcripción se hace en tu propio dispositivo, así que procesar tu archivo no nos cuesta nada; mantenemos la herramienta gratis con algunos anuncios.' },
        { q: '¿Mis archivos de audio se suben a un servidor?', a: 'En el ordenador, no: el archivo se decodifica y transcribe dentro de tu navegador, y solo el modelo de IA se descarga una vez de un repositorio público. En el móvil el navegador no puede ejecutar el modelo, así que el audio se envía en fragmentos cortos a Cloudflare Workers AI, se transcribe y no se guarda.' },
        { q: '¿Qué idiomas admite?', a: 'Whisper entiende unos 100 idiomas, entre ellos español, inglés, portugués, francés, alemán, italiano y catalán. Deja el idioma en “Detectar automáticamente” o elígelo tú para una precisión algo mayor.' },
        { q: '¿Cuánto puede durar mi grabación?', a: 'No hay un límite artificial. Las grabaciones de una hora funcionan bien en la mayoría de los portátiles. Los archivos muy largos necesitan sobre todo más memoria y tiempo; en móviles u ordenadores antiguos, empieza con “Rápido” o “Equilibrado”.' },
        { q: '¿Por qué va lento en mi ordenador?', a: 'La velocidad depende de tu hardware. Chrome y Edge de escritorio pueden usar tu tarjeta gráfica (WebGPU), mucho más rápida que la CPU. Si no hay aceleración por GPU, “Rápido” es la opción más ágil.' },
        { q: '¿Qué formatos de archivo puedo usar?', a: 'Todo lo que tu navegador pueda reproducir: MP3, WAV, M4A, AAC, OGG, OPUS, FLAC y la pista de audio de vídeos MP4, MOV y WebM. Si un archivo falla, conviértelo primero a MP3 o WAV.' },
      ],
    },
    video: {
      slug: 'convertir-video-a-texto',
      title: 'Convertir vídeo a texto – transcribe MP4, MOV y WebM gratis',
      h1: 'Convertir vídeo a texto',
      description: 'Convierte vídeo a texto online gratis. Transcribe grabaciones MP4, MOV y WebM con la IA Whisper directamente en tu navegador. Sin subidas, sin límites.',
      lead: 'Obtén la transcripción escrita de grabaciones de Zoom, clases, webinars o vlogs. Tu vídeo se procesa localmente con la IA Whisper, así que sigue siendo privado y no hay límite de duración.',
      card: { icon: '🎬', title: 'Vídeo a texto', description: 'Convierte vídeos MP4, MOV y WebM en una transcripción.' },
      sections: [
        {
          h2: 'Cómo transcribir un vídeo',
          ol: [
            '**Selecciona el archivo de vídeo** desde tu ordenador o móvil.',
            '**Elige la precisión y el idioma.** “Equilibrado” funciona bien con voz clara; para audio difícil, “Preciso” o “Máxima”.',
            '**Pulsa empezar** y mira cómo aparece la transcripción mientras se procesa.',
            '**Copia el texto** o descárgalo como TXT, SRT o VTT, y si quieres crea un resumen.',
          ],
        },
        {
          h2: 'Para qué se usan las transcripciones de vídeo',
          ul: [
            '**Notas de reuniones:** convierte grabaciones de Zoom, Teams o Meet en texto buscable.',
            '**Estudiar:** transcribe clases grabadas y repásalas sin volver a verlas.',
            '**Reutilizar contenido:** convierte un vídeo en un artículo, un boletín o textos para redes.',
            '**Entrevistas de investigación:** transcribe entrevistas sensibles sin enviarlas a terceros.',
          ],
        },
      ],
      faq: [
        { q: '¿Puedo convertir un vídeo MP4 a texto?', a: 'Sí. Suelta el MP4 en la herramienta; tu navegador extrae la pista de audio y Whisper la transcribe. También funcionan archivos MOV, WebM y MKV con códecs de audio habituales.' },
        { q: '¿Puedo transcribir un vídeo de YouTube?', a: 'Esta herramienta trabaja con archivos de tu dispositivo. Si el vídeo es tuyo o tienes permiso para usarlo, descárgalo primero y luego suéltalo aquí.' },
        { q: '¿Funcionan los vídeos grandes?', a: 'Sí, pero tu navegador tiene que cargar el archivo entero en memoria para extraer el audio. Con vídeos de varios gigas, es más rápido y ligero exportar primero solo el audio (por ejemplo, en MP3).' },
        { q: '¿La transcripción es lo bastante precisa para actas de reuniones?', a: 'Whisper es uno de los modelos abiertos de reconocimiento de voz más precisos. Para reuniones con varias personas, usa “Preciso” o “Máxima”. Los nombres de los participantes no se detectan automáticamente.' },
        { q: '¿Guardáis mis vídeos?', a: 'No. Tu vídeo nunca nos llega. Todo el procesamiento ocurre localmente en tu navegador, y al cerrar la pestaña todo se borra de la memoria.' },
      ],
    },
    srt: {
      slug: 'generador-de-subtitulos',
      title: 'Generador de subtítulos SRT gratis – subtítulos automáticos',
      h1: 'Generador de subtítulos SRT gratis',
      description: 'Genera subtítulos SRT y VTT automáticamente desde cualquier vídeo o audio con la IA Whisper. Gratis, sin marca de agua y sin subidas: funciona en tu navegador.',
      lead: 'Crea subtítulos precisos y sincronizados para YouTube, TikTok, Reels o tu editor de vídeo. Suelta un vídeo y obtén un archivo .srt. Sin marca de agua, sin registro, y tu vídeo nunca sale de tu ordenador.',
      card: { icon: '💬', title: 'Generador de subtítulos', description: 'Crea subtítulos SRT o VTT automáticamente para cualquier vídeo.' },
      sections: [
        {
          h2: 'Cómo crear subtítulos automáticamente',
          ol: [
            '**Añade tu vídeo.** Funcionan MP4, MOV, WebM y la mayoría de formatos de audio.',
            '**Elige el idioma.** El idioma hablado, o “Traducir al inglés” para subtítulos en inglés.',
            '**Genera.** La herramienta escucha el audio y lo divide en líneas de subtítulo con tiempos.',
            '**Descarga SRT o VTT.** Súbelo a YouTube o impórtalo en Premiere Pro, DaVinci Resolve, Final Cut o CapCut.',
          ],
        },
        {
          h2: '¿Por qué añadir subtítulos a tus vídeos?',
          p: ['Gran parte del vídeo en redes se ve sin sonido, y los subtítulos mantienen a la audiencia. Además, hacen tu contenido accesible para personas sordas o con pérdida auditiva, ayudan a quien no habla el idioma y dan a los buscadores texto que pueden indexar, lo que ayuda a que tus vídeos se descubran.'],
        },
        {
          h2: 'Para conseguir la mejor sincronización',
          ul: [
            '“Preciso” y “Máxima” producen cortes de frase más limpios.',
            'La música de fondo puede confundir al reconocimiento de voz. Si tienes una pista de voz separada, úsala.',
            'Revisa nombres y marcas: el reconocimiento de voz a veces los escribe tal como suenan.',
          ],
        },
      ],
      faq: [
        { q: '¿Qué es un archivo SRT?', a: 'SRT (SubRip Subtitle) es el formato de subtítulos más compatible: un archivo de texto con líneas numeradas, cada una con su tiempo de inicio y fin. YouTube, Vimeo, Premiere Pro, DaVinci Resolve, CapCut y VLC lo aceptan.' },
        { q: '¿Qué diferencia hay entre SRT y VTT?', a: 'Son casi idénticos. VTT (WebVTT) es el formato de los reproductores HTML5 en la web, mientras que SRT lo prefieren los editores de vídeo y la mayoría de plataformas. Esta herramienta genera ambos desde la misma transcripción.' },
        { q: '¿Puedo generar subtítulos en inglés para un vídeo en otro idioma?', a: 'Sí. Pon la salida en “Traducir al inglés”. Whisper escuchará el idioma original y creará subtítulos en inglés con tiempos.' },
        { q: '¿Se sube mi vídeo a algún sitio?', a: 'No. Tu navegador extrae y procesa la pista de audio. Tu vídeo se queda en tu dispositivo todo el tiempo.' },
        { q: '¿Cómo añado el archivo SRT a YouTube?', a: 'En YouTube Studio abre tu vídeo, ve a Subtítulos, elige el idioma, pulsa “Subir archivo”, selecciona “Con sincronización” y elige el .srt que descargaste aquí.' },
        { q: '¿Puedo editar los subtítulos antes de descargarlos?', a: 'El cuadro de texto muestra el contenido exacto del archivo; puedes copiarlo en cualquier editor, corregir nombres o palabras y guardarlo con la extensión .srt. La mayoría de editores de vídeo también permiten editar subtítulos tras importarlos.' },
      ],
    },
    live: {
      slug: 'transcripcion-en-vivo',
      title: 'Transcripción en vivo con resumen por IA – gratis y privada',
      h1: 'Transcripción en vivo y resumen por IA',
      description: 'Transcribe tu micrófono, una reunión de Teams o Zoom o cualquier app en tiempo real con Whisper y obtén tareas o un resumen. Gratis, privado, en tu navegador.',
      lead: 'Habla o captura el audio de una llamada de Teams, Zoom o Meet y mira cómo aparece la transcripción mientras se habla. Al terminar, conviértela en tareas, un acta o un resumen para el cliente con un clic. Todo en tu dispositivo: sin subidas, sin registro.',
      card: { icon: '⚡', title: 'Transcripción en vivo + IA', description: 'Transcribe tu micrófono, una reunión o cualquier app en tiempo real y obtén tareas y resúmenes.' },
      sections: [
        {
          h2: 'Cómo transcribir audio en vivo',
          ol: [
            '**Elige la fuente.** Tu micrófono, el sonido de todo el ordenador (apps de escritorio como Teams o Zoom), una pestaña del navegador o el modo reunión, que combina el audio del ordenador con tu micrófono.',
            '**Elige precisión e idioma y pulsa “Empezar a grabar”**; permite el acceso cuando el navegador lo pida. El modelo de voz se descarga una vez y queda guardado.',
            '**Habla con normalidad.** Cada frase aparece con su marca de tiempo poco después de terminarla. Puedes pausar y continuar cuando quieras.',
            '**Detén y resume.** Descarga la transcripción en TXT o SRT y elige un formato de resumen: tareas, resumen ejecutivo o resumen para el cliente.',
          ],
        },
        {
          h2: 'Ideal para',
          ul: [
            '**Notas de reuniones:** captura una llamada de Zoom, Meet o Teams y obtén un resumen con tareas al terminar.',
            '**Clases:** sigue la clase en texto y repasa los puntos clave después.',
            '**Dictado:** redacta correos, notas o artículos hablando.',
            '**Accesibilidad:** subtítulos en directo para personas sordas o con pérdida auditiva.',
            '**Entrevistas:** mantén privadas las conversaciones sensibles, porque nada sale de tu ordenador.',
          ],
        },
        {
          h2: 'Consejos para una transcripción en vivo precisa',
          ul: [
            'Usa auriculares con micrófono o un micrófono cerca de quien habla, y reduce el ruido de fondo.',
            'Elige el idioma hablado en lugar de “Detectar automáticamente”; las frases cortas se reconocen mejor cuando se conoce el idioma.',
            'Las pausas breves entre frases ayudan a dividir el habla en líneas limpias.',
          ],
        },
      ],
      faq: [
        { q: '¿El audio de mi micrófono se envía a un servidor?', a: 'No. El audio se captura y se transcribe dentro de tu navegador con el modelo Whisper. No se sube ni se graba nada en un servidor, y el audio se descarta en cuanto cada frase se convierte en texto.' },
        { q: '¿Puedo transcribir una llamada de Zoom, Teams o Google Meet?', a: 'Sí. Elige “Reunión online” para capturar ambos lados de la llamada: cuando el navegador pregunte qué compartir, elige “Toda la pantalla” y activa “Compartir también el audio del sistema”. Funciona con apps de escritorio como Zoom, Teams y Discord en Windows y ChromeOS. Para reuniones en una pestaña también puedes elegir “Pestaña del navegador”. Avisa siempre a los demás participantes de que estás transcribiendo.' },
        { q: '¿Puede escuchar el audio de otras apps de mi ordenador?', a: 'Sí. “Audio del ordenador” captura todo lo que suena en tu equipo, desde Teams y Zoom hasta Spotify o un reproductor de vídeo. En Chrome o Edge en Windows, elige “Toda la pantalla” y activa “Compartir también el audio del sistema”. En macOS, los navegadores normalmente solo pueden capturar el sonido de una pestaña.' },
        { q: '¿Cómo funciona el resumen por IA?', a: 'Al detener la grabación eliges un formato: tareas, resumen ejecutivo, resumen para el cliente, acta, apuntes de estudio y más. En versiones recientes de Chrome puede usarse la IA integrada del navegador; si no, un modelo de lenguaje se ejecuta en tu tarjeta gráfica. En ambos casos el texto se queda en tu dispositivo.' },
        { q: '¿Qué tan “en vivo” es la transcripción?', a: 'La herramienta detecta las pausas naturales y transcribe cada frase justo al terminarla, normalmente en uno o dos segundos en un ordenador con GPU.' },
        { q: '¿Hay límite de tiempo?', a: 'No. Puedes grabar todo lo que quieras. Las sesiones muy largas dependen sobre todo de que tu dispositivo siga el ritmo; si ves el aviso de que se está quedando atrás, cambia a “Rápido”.' },
        { q: '¿Qué navegadores son compatibles?', a: 'Chrome y Edge de escritorio dan los mejores resultados gracias a WebGPU. Firefox y Safari también funcionan usando la CPU, pero más despacio. Capturar el audio del ordenador o de una pestaña funciona mejor en Chrome y Edge.' },
      ],
    },
    bgremove: {
      "slug": "quitar-fondo",
      "title": "Quitar fondo de imagen – gratis, resolución completa, sin subir",
      "h1": "Quitar el fondo de una imagen",
      "description": "Quita el fondo de cualquier foto en segundos con IA. Gratis, en resolución completa, sin marca de agua y sin subir nada: la imagen se procesa en tu navegador.",
      "lead": "Recorta personas, productos, mascotas y objetos automáticamente y descarga un PNG transparente en resolución completa. Sin registro, sin créditos, sin marca de agua, y tu foto nunca sale de tu dispositivo.",
      "card": {
        "icon": "🖼️",
        "title": "Quitar fondo",
        "description": "Recorta cualquier objeto y obtén un PNG transparente en resolución completa."
      },
      "sections": [
        {
          "h2": "Cómo quitar el fondo",
          "ol": [
            "**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone. También puedes pegar una imagen con Ctrl+V.",
            "**Espera unos segundos.** Un modelo de IA encuentra el objeto principal y lo separa del fondo. La primera vez se descarga el modelo (unos 45–90 MB) y queda guardado.",
            "**Elige un fondo.** Déjalo transparente o rellénalo de blanco o del color que quieras. Arrastra el control para comparar antes y después.",
            "**Descarga.** Los resultados transparentes se guardan en PNG y los fondos de color en JPG, ambos en la resolución original."
          ]
        },
        {
          "h2": "Para qué sirve mejor",
          "ul": [
            "Fotos de producto para tiendas online y marketplaces que exigen fondo blanco.",
            "Fotos de perfil, retratos tipo carné y fotos de equipo.",
            "Stickers, miniaturas, presentaciones y maquetas de diseño.",
            "Mascotas, coches, muebles y la mayoría de objetos con un contorno claro."
          ]
        },
        {
          "h2": "Consejos para un recorte más limpio",
          "p": [
            "El modelo funciona mejor cuando el objeto está enfocado y se distingue del fondo. Los detalles muy finos, como pelos sueltos o vidrio transparente, son lo más difícil; una buena iluminación y un fondo sencillo ayudan. Para el resultado más nítido, parte de la versión más grande de la foto: la máscara se escala al tamaño original y no se pierde resolución."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Es realmente gratis? ¿Tiene marca de agua?",
          "a": "Sí, es totalmente gratis, sin marca de agua, sin registro y sin límite de imágenes. El procesamiento se hace en tu propio dispositivo, por eso no necesitamos cobrar."
        },
        {
          "q": "¿Se sube mi foto a un servidor?",
          "a": "No. El modelo de IA se descarga en tu navegador y la imagen se procesa localmente. Tu foto nunca se envía a nosotros ni a nadie."
        },
        {
          "q": "¿Qué resolución tiene el resultado?",
          "a": "La misma que tu foto original. Muchas herramientas gratuitas reducen la imagen si no pagas; aquí la descarga siempre tiene la resolución completa."
        },
        {
          "q": "¿Por qué la primera imagen tarda más?",
          "a": "La primera vez, tu navegador descarga el modelo y lo guarda en caché. Después, cada imagen nueva tarda solo unos segundos, incluso sin conexión."
        },
        {
          "q": "¿Funciona en el móvil?",
          "a": "Sí, en navegadores móviles actuales. En el móvil el modelo se ejecuta en el procesador, así que puede tardar algo más que en un ordenador con tarjeta gráfica."
        },
        {
          "q": "¿Qué modelo de IA se usa?",
          "a": "Usamos ORMBG, un modelo abierto para quitar fondos publicado bajo licencia Apache 2.0, que se ejecuta con ONNX Runtime en tu navegador."
        }
      ]
    },
    metadata: {
      "slug": "eliminar-metadatos-foto",
      "title": "Eliminar datos EXIF y ubicación GPS de fotos – gratis, sin subir",
      "h1": "Eliminar metadatos de fotos (EXIF, GPS)",
      "description": "Ve y elimina los datos EXIF ocultos de tus fotos: ubicación GPS, cámara, fecha, software y más. Sin pérdida de calidad, gratis y privado: no se sube nada.",
      "lead": "Cada foto guarda información oculta: dónde se tomó, con qué móvil, cuándo y con qué apps se editó. Mira exactamente qué contiene y elimínalo antes de compartir, sin perder ni un píxel de calidad.",
      "card": {
        "icon": "📍",
        "title": "Eliminar metadatos",
        "description": "Borra la ubicación GPS y los datos EXIF de tus fotos antes de compartirlas."
      },
      "sections": [
        {
          "h2": "Cómo eliminar los datos EXIF",
          "ol": [
            "**Añade tus fotos.** Selecciona o arrastra uno o varios archivos JPG, PNG, WebP o HEIC.",
            "**Revisa lo encontrado.** Cada foto muestra los datos ocultos que contiene, con la ubicación GPS resaltada.",
            "**Descarga las copias limpias.** Guárdalas una a una o todas juntas en un ZIP."
          ]
        },
        {
          "h2": "Qué se elimina y qué se conserva",
          "p": [
            "La herramienta elimina EXIF (cámara, ajustes, fecha y ubicación GPS), los bloques XMP e IPTC (historial de edición, software, autor y palabras clave), los comentarios incrustados y las imágenes adicionales que los móviles esconden dentro del archivo. Los datos de la imagen se copian byte a byte, así que las fotos JPG **no se vuelven a comprimir** y se ven exactamente igual. Se conservan dos cosas a propósito: el perfil de color, para que los colores sean exactos, y la orientación, para que la foto no aparezca girada."
          ]
        },
        {
          "h2": "Por qué importa",
          "ul": [
            "**Ubicación:** una foto tomada en casa puede revelar tu dirección a quien la descargue.",
            "**Rutinas:** fechas y horas muestran cuándo estás en un lugar concreto.",
            "**Dispositivo:** el modelo del móvil y datos similares pueden vincular las fotos contigo.",
            "Muchas webs eliminan los metadatos al subir, pero el correo, los enlaces en la nube, los portales de anuncios y los mensajes enviados como “archivo” o “documento” suelen conservarlos."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué son los datos EXIF?",
          "a": "EXIF es la información que una cámara o un móvil escribe en el archivo de la foto: modelo del dispositivo, objetivo, velocidad de obturación, fecha y hora y, a menudo, las coordenadas GPS exactas del lugar."
        },
        {
          "q": "¿Eliminar los metadatos reduce la calidad?",
          "a": "No. En JPG, PNG y WebP la herramienta solo elimina los bloques de información y deja intactos los datos de imagen, sin pérdida de calidad. Las fotos HEIC se convierten a un JPG de alta calidad, lo que también elimina todos los metadatos."
        },
        {
          "q": "¿Se suben mis fotos?",
          "a": "No. Todo ocurre en tu navegador. Las fotos se leen y se limpian en tu dispositivo y nunca se envían a un servidor."
        },
        {
          "q": "¿WhatsApp o Instagram eliminan la ubicación?",
          "a": "La mayoría de redes sociales eliminan los metadatos al publicar. Pero cuando envías una foto como archivo o documento, por correo, mediante un enlace en la nube o en muchos portales de anuncios, normalmente se comparte el archivo original con sus metadatos."
        },
        {
          "q": "¿Cómo evito que mi móvil añada la ubicación a las fotos?",
          "a": "En iPhone ve a Ajustes → Privacidad y seguridad → Localización → Cámara y elige “Nunca”. En Android abre los ajustes de la app Cámara y desactiva “Etiquetas de ubicación” o “Guardar ubicación”."
        }
      ]
    },
    heic: {
      "slug": "heic-a-jpg",
      "title": "Convertir HEIC a JPG – gratis, por lotes, sin subir",
      "h1": "Convertir HEIC a JPG",
      "description": "Convierte fotos HEIC de iPhone a JPG, PNG o WebP en tu navegador. Conversión por lotes, calidad ajustable, gratis y privado: tus fotos nunca se suben.",
      "lead": "Las fotos del iPhone se guardan en HEIC, un formato que muchos programas de Windows, webs y formularios no aceptan. Conviértelas a JPG en lote, directamente en tu navegador. Sin subir nada, sin límites, sin registro.",
      "card": {
        "icon": "📱",
        "title": "HEIC a JPG",
        "description": "Convierte fotos HEIC de iPhone a JPG o PNG en lote y sin subirlas."
      },
      "sections": [
        {
          "h2": "Cómo convertir HEIC a JPG",
          "ol": [
            "**Selecciona tus archivos HEIC.** Elige todos los que quieras o arrástralos.",
            "**Elige formato y calidad.** JPG al 90 % es un buen equilibrio entre tamaño y calidad. PNG no pierde calidad pero ocupa más.",
            "**Descarga.** Guarda cada foto por separado o todas en un único archivo ZIP."
          ]
        },
        {
          "h2": "¿Qué es HEIC?",
          "p": [
            "HEIC (High Efficiency Image Container) es el formato de foto predeterminado del iPhone desde iOS 11. Guarda las fotos con una calidad similar y aproximadamente la mitad de tamaño que un JPG. El inconveniente es la compatibilidad: versiones antiguas de Windows, muchos formularios web, servicios de impresión y algunas apps de edición no abren HEIC. JPG funciona en todas partes."
          ]
        },
        {
          "h2": "Un extra de privacidad",
          "p": [
            "Las fotos convertidas no conservan la información EXIF original, así que la ubicación GPS y los datos del dispositivo de tus fotos de iPhone no pasan al JPG. Si quieres ver qué contiene una foto, usa nuestra herramienta para [eliminar metadatos](/es/eliminar-metadatos-foto/)."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿El conversor de HEIC a JPG es gratis?",
          "a": "Sí, es gratis, sin límite de fotos y sin marca de agua."
        },
        {
          "q": "¿Se suben mis fotos?",
          "a": "No. La conversión se hace en tu navegador con una versión WebAssembly del decodificador libheif. Tus fotos nunca salen de tu dispositivo."
        },
        {
          "q": "¿Pierdo calidad?",
          "a": "JPG es un formato comprimido, pero con una calidad del 90–100 % la diferencia no se nota. Si necesitas un resultado sin pérdida, elige PNG."
        },
        {
          "q": "¿Puedo convertir muchas fotos a la vez?",
          "a": "Sí. Selecciona todos los archivos HEIC que quieras; se convierten uno tras otro y puedes descargarlos todos en un ZIP."
        },
        {
          "q": "¿Cómo hago que mi iPhone guarde las fotos en JPG?",
          "a": "Ve a Ajustes → Cámara → Formatos y elige “Más compatible”. Las fotos nuevas se guardarán en JPG en lugar de HEIC."
        }
      ]
    },
    whatsapp: {
      "slug": "nota-de-voz-whatsapp-a-texto",
      "title": "Pasar notas de voz de WhatsApp a texto – gratis y privado",
      "h1": "Pasar notas de voz de WhatsApp a texto",
      "description": "Convierte notas de voz de WhatsApp (.opus) en texto en segundos. Gratis, sin registro; en el ordenador el audio nunca sale de tu dispositivo. 99 idiomas.",
      "lead": "¿Te llegó una nota de voz larga que ahora no puedes escuchar? Guárdala desde WhatsApp, ábrela aquí y léela como texto. Funciona con .opus, .ogg, .m4a y .mp3, en 99 idiomas.",
      "card": {
        "icon": "💬",
        "title": "Notas de voz de WhatsApp a texto",
        "description": "Lee las notas de voz de WhatsApp en lugar de escucharlas."
      },
      "sections": [
        {
          "h2": "Cómo guardar una nota de voz de WhatsApp",
          "ol": [
            "**Android:** mantén pulsada la nota de voz, toca **Compartir** (o ⋮ → Compartir) y elige **Guardar en Archivos** o Google Drive. Las notas de voz también están en la carpeta *WhatsApp/Media/WhatsApp Voice Notes*.",
            "**iPhone:** mantén pulsada la nota de voz, toca **Reenviar**, luego el icono de compartir abajo y elige **Guardar en Archivos**.",
            "**WhatsApp Web / Escritorio:** pasa el ratón sobre la nota, abre el menú y elige **Descargar**."
          ]
        },
        {
          "h2": "Cómo convertirla en texto",
          "ol": [
            "**Elige el archivo** que guardaste. Las notas de voz de WhatsApp suelen terminar en .opus.",
            "**Revisa el idioma.** Está ajustado al idioma de la página; para conversaciones mixtas elige “Detectar automáticamente”.",
            "**Lee, copia o comparte** el texto, o crea un resumen de un mensaje largo."
          ]
        },
        {
          "h2": "La privacidad primero",
          "p": [
            "Las notas de voz suelen ser personales. En el ordenador, el modelo de voz funciona por completo en tu navegador y la grabación nunca se sube. En móviles, cuyo navegador no puede ejecutar el modelo, el audio se envía en fragmentos cortos a Cloudflare Workers AI, se transcribe y no se guarda."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué formatos se admiten?",
          "a": "Notas de voz de WhatsApp (.opus y .ogg), además de .m4a, .mp3, .wav y la mayoría de archivos de audio y vídeo."
        },
        {
          "q": "¿Es gratis?",
          "a": "Sí. Sin registro, sin marca de agua y sin límite de mensajes."
        },
        {
          "q": "¿Funciona con mensajes en árabe, turco u otros idiomas?",
          "a": "Sí. El modelo Whisper entiende 99 idiomas. También puedes traducir el mensaje al inglés."
        },
        {
          "q": "¿WhatsApp no tiene su propia transcripción?",
          "a": "WhatsApp ofrece transcripciones en algunos idiomas y dispositivos. Si tu idioma o tu móvil no son compatibles, o quieres copiar, guardar o resumir el texto, esta herramienta funciona con cualquier nota de voz."
        }
      ]
    },
    mp3: {
      "slug": "mp3-a-texto",
      "title": "Convertir MP3 a texto – gratis, preciso, sin subir archivos",
      "h1": "Convertir MP3 a texto",
      "description": "Transcribe archivos MP3 a texto con el modelo Whisper de OpenAI. Gratis, 99 idiomas y exportación a TXT, SRT y VTT. Funciona en tu navegador.",
      "lead": "Convierte grabaciones MP3, podcasts y entrevistas en texto editable. La transcripción conserva las marcas de tiempo, así que también puedes exportarla como subtítulos SRT o VTT.",
      "card": {
        "icon": "🎵",
        "title": "MP3 a texto",
        "description": "Transcribe grabaciones MP3 y podcasts a texto editable."
      },
      "sections": [
        {
          "h2": "Cómo convertir MP3 a texto",
          "ol": [
            "**Elige tu archivo MP3.** Los archivos largos no son problema: el audio se lee por partes.",
            "**Elige modelo e idioma.** En ordenadores con tarjeta gráfica se selecciona automáticamente el modelo más preciso.",
            "**Descarga el resultado** como texto, SRT o VTT, o crea un resumen."
          ]
        },
        {
          "h2": "Consejos para más precisión",
          "ul": [
            "Si conoces el idioma, selecciónalo en lugar de la detección automática.",
            "Las grabaciones con una sola persona cerca del micrófono dan el resultado más limpio.",
            "La música de fondo y muchas personas hablando a la vez reducen la precisión."
          ]
        },
        {
          "h2": "¿Por qué no subirlo a otro sitio?",
          "p": [
            "La mayoría de conversores de MP3 suben tu archivo a un servidor y limitan la duración si no pagas. Aquí, en el ordenador, el modelo de voz funciona en tu navegador: sin subidas y sin límite de duración."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Hay límite de tamaño o duración?",
          "a": "No hay un límite fijo. Las grabaciones largas solo tardan más; una hora de audio suele tardar unos minutos en un ordenador con tarjeta gráfica."
        },
        {
          "q": "¿Puedo sacar subtítulos de un MP3?",
          "a": "Sí. Cada línea tiene marcas de tiempo, así que puedes descargar la transcripción como SRT o VTT."
        },
        {
          "q": "¿Qué otros formatos funcionan?",
          "a": "Además de MP3: WAV, M4A, AAC, OGG, OPUS, FLAC y vídeos como MP4 y MOV."
        },
        {
          "q": "¿Es gratis?",
          "a": "Sí, totalmente gratis y sin registro."
        }
      ]
    },
    meeting: {
      "slug": "transcribir-reuniones",
      "title": "Transcribir reuniones y resumirlas – gratis, sin bots",
      "h1": "Transcribir reuniones y obtener un resumen",
      "description": "Graba una reunión en directo o sube la grabación y obtén transcripción, lista de tareas y resumen. Funciona con Zoom, Teams y Google Meet. Ningún bot entra en la llamada.",
      "lead": "Captura la reunión en directo desde el micrófono o la app de videollamadas, o sube la grabación, y obtén la transcripción con una lista de tareas y un resumen para compartir.",
      "card": {
        "icon": "👥",
        "title": "Transcribir reuniones",
        "description": "Transcribe reuniones y conviértelas en tareas y resúmenes."
      },
      "sections": [
        {
          "h2": "Dos formas de usarlo",
          "ul": [
            "**En directo:** elige “Grabar en directo” y comparte tu micrófono o la pestaña o app de la reunión con audio. El texto aparece mientras se habla.",
            "**Desde una grabación:** sube el archivo que guardó Zoom, Teams o Google Meet (MP4 o M4A) y obtén la transcripción en minutos."
          ]
        },
        {
          "h2": "De la transcripción al acta",
          "p": [
            "Tras la transcripción, elige un estilo de resumen: **lista de tareas** con responsables y plazos, **resumen ejecutivo**, **acta de reunión** o un mensaje listo para el cliente. El resumen conserva los nombres y fechas que realmente se dijeron."
          ]
        },
        {
          "h2": "Ningún bot en tu reunión",
          "p": [
            "Muchos asistentes de reuniones entran en tu llamada como participante y guardan la grabación en sus servidores. Aquí no entra nadie: el audio lo captura tu propio navegador y, en el ordenador, se transcribe en tu propio dispositivo."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Funciona con Zoom, Teams y Google Meet?",
          "a": "Sí. Para capturar en directo, comparte la pestaña o app de la reunión con audio. Para grabaciones, sube el archivo MP4 o M4A que guardó la app."
        },
        {
          "q": "¿Distingue quién habla?",
          "a": "Todavía no. La transcripción es un texto continuo con marcas de tiempo; aun así, el resumen recoge los nombres mencionados."
        },
        {
          "q": "¿Debo avisar a los participantes?",
          "a": "Sí. Avisa siempre antes de grabar o transcribir una reunión; en muchos lugares es obligatorio por ley."
        },
        {
          "q": "¿Es gratis?",
          "a": "Sí, sin registro y sin límite de duración."
        }
      ]
    },
    lecture: {
      "slug": "transcribir-clases",
      "title": "Transcribir clases – convierte tus clases en apuntes gratis",
      "h1": "Transcribir clases y convertirlas en apuntes",
      "description": "Transcribe grabaciones de clases o graba una clase en directo y obtén un resumen y apuntes de estudio. Gratis, 99 idiomas, en tu navegador.",
      "lead": "Graba la clase en directo o sube la grabación y obtén el texto completo y un resumen claro para estudiar. Ideal para clases online, seminarios y lecciones grabadas.",
      "card": {
        "icon": "🎓",
        "title": "Transcribir clases",
        "description": "Convierte clases y seminarios en texto buscable y apuntes."
      },
      "sections": [
        {
          "h2": "Cómo funciona",
          "ol": [
            "**Graba en directo** con tu micrófono o compartiendo la pestaña de la clase online con audio. O **sube** una grabación que ya tengas.",
            "**Lee a la vez** que aparece el texto. Puedes cambiar de pestaña y la grabación sigue.",
            "**Crea apuntes:** elige un estilo de resumen para obtener los puntos clave."
          ]
        },
        {
          "h2": "Consejos de estudio",
          "ul": [
            "Busca en la transcripción (Ctrl+F) para encontrar el momento en que se explicó un tema.",
            "Exporta subtítulos SRT para un vídeo de clase grabado.",
            "Pide permiso antes de grabar a un profesor o a tus compañeros."
          ]
        },
        {
          "h2": "Funciona sin conexión tras el primer uso",
          "p": [
            "En el ordenador, el modelo de voz se guarda en el navegador tras la primera descarga, así que puedes transcribir clases posteriores incluso sin internet."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Cuánto puede durar una clase?",
          "a": "No hay límite. La grabación en directo funciona durante horas; con archivos, el audio largo solo tarda un poco más."
        },
        {
          "q": "¿Qué idiomas admite?",
          "a": "99 idiomas, entre ellos español, inglés, turco, alemán, francés y portugués. También puedes traducir una clase al inglés."
        },
        {
          "q": "¿Es gratis para estudiantes?",
          "a": "Sí, es gratis para todos y sin registro."
        },
        {
          "q": "¿Puedo usarlo en el móvil?",
          "a": "Sí. En el móvil, la grabación en directo usa el reconocimiento de voz del navegador y los archivos subidos se transcriben en la nube."
        }
      ]
    },
    compress: {
      "slug": "comprimir-imagen",
      "title": "Comprimir imágenes online – reduce el peso de JPG, PNG y WebP gratis",
      "h1": "Comprimir imágenes",
      "description": "Reduce el peso de imágenes JPG, PNG, WebP y HEIC en tu navegador. Compresión por lotes, control de calidad, sin subir archivos y sin límites.",
      "lead": "Haz que tus fotos pesen lo justo para correos, formularios y webs sin pérdida de calidad visible. Comprime muchas imágenes a la vez; no se sube nada.",
      "card": {
        "icon": "🗜️",
        "title": "Comprimir imágenes",
        "description": "Reduce el peso de JPG, PNG y WebP sin pérdida de calidad visible."
      },
      "sections": [
        {
          "h2": "Cómo comprimir una imagen",
          "ol": [
            "**Añade tus imágenes.** Elige o suelta todos los JPG, PNG, WebP o HEIC que quieras.",
            "**Ajusta la calidad.** El 75 % es un buen equilibrio; valores más bajos dan archivos más pequeños. También puedes limitar el tamaño, por ejemplo a 1920 px.",
            "**Descarga** cada imagen o todas en un ZIP. El ahorro total aparece bajo la lista."
          ]
        },
        {
          "h2": "¿Qué formato elijo?",
          "ul": [
            "**Automático** elige JPG para fotos y WebP para imágenes con transparencia (PNG donde WebP no está disponible).",
            "**WebP** suele pesar un 25–35 % menos que JPG con la misma calidad y funciona en todos los navegadores actuales.",
            "**Igual que el original** mantiene el formato, por ejemplo si un formulario solo acepta JPG."
          ]
        },
        {
          "h2": "Privado y sin límites",
          "p": [
            "La compresión se hace en tu navegador con su codificador de imágenes, así que tus fotos nunca se suben. Los datos EXIF ocultos, como la ubicación GPS, se eliminan en el proceso, lo que reduce un poco más el peso."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Comprimir reduce la calidad?",
          "a": "JPG y WebP son formatos con pérdida, pero con un 70–85 % de calidad la diferencia apenas se nota. Si ves defectos, sube la calidad."
        },
        {
          "q": "¿Cómo dejo una imagen por debajo de 100 KB o 1 MB?",
          "a": "Baja la calidad y, si hace falta, elige un tamaño máximo menor como 1280 px. Las dimensiones son lo que más influye en el peso."
        },
        {
          "q": "¿Por qué una imagen no cambió?",
          "a": "Si la versión comprimida pesara más que la original, se conserva la original. Suele indicar que ya estaba bien optimizada."
        },
        {
          "q": "¿Se suben mis imágenes?",
          "a": "No. Todo ocurre en tu dispositivo; las imágenes no salen de tu navegador."
        }
      ]
    },
    resize: {
      "slug": "redimensionar-imagen",
      "title": "Redimensionar imágenes online – cambia el tamaño en píxeles o porcentaje",
      "h1": "Redimensionar imágenes",
      "description": "Cambia el tamaño de imágenes JPG, PNG, WebP y HEIC a píxeles exactos o por porcentaje, una a una o por lotes. Gratis, alta calidad, sin subir nada.",
      "lead": "Cambia el ancho y el alto de tus imágenes en segundos. Indica píxeles exactos para redes sociales o formularios, o escala por porcentaje, con muchas imágenes a la vez.",
      "card": {
        "icon": "📐",
        "title": "Redimensionar imágenes",
        "description": "Cambia las dimensiones en píxeles o porcentaje, por lotes."
      },
      "sections": [
        {
          "h2": "Cómo redimensionar una imagen",
          "ol": [
            "**Añade tus imágenes.** Se admiten JPG, PNG, WebP y HEIC, y puedes elegir varias a la vez.",
            "**Elige porcentaje o píxeles.** En píxeles, indica ancho, alto o ambos; “Mantener proporción” encaja la imagen sin deformarla.",
            "**Descarga** las imágenes una a una o en un ZIP."
          ]
        },
        {
          "h2": "Tamaños habituales",
          "ul": [
            "Publicación de Instagram: 1080 × 1080 (cuadrada) o 1080 × 1350 (vertical)",
            "Historia de Instagram y TikTok: 1080 × 1920",
            "Miniatura de YouTube: 1280 × 720",
            "Fondo Full HD o cabecera web: 1920 × 1080"
          ]
        },
        {
          "h2": "Escalado de alta calidad",
          "p": [
            "Las imágenes se escalan con el remuestreo de alta calidad del navegador, para que textos y bordes sigan nítidos al reducirlas. Ampliar mucho una imagen no puede añadir detalle, así que se verá más suave."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Cómo redimensiono sin deformar la imagen?",
          "a": "Deja activado “Mantener proporción”. La imagen se ajusta al ancho y alto indicados y el otro lado se calcula solo."
        },
        {
          "q": "¿Puedo redimensionar muchas imágenes a la vez?",
          "a": "Sí. Elige todas las que quieras; usan los mismos ajustes y se pueden descargar juntas en un ZIP."
        },
        {
          "q": "¿Redimensionar reduce el peso?",
          "a": "Sí, menos dimensiones significa menos peso. Para reducir el peso sin cambiar las dimensiones, usa el compresor de imágenes."
        },
        {
          "q": "¿Se suben mis imágenes?",
          "a": "No. El cambio de tamaño se hace en tu navegador y tus imágenes no salen de tu dispositivo."
        }
      ]
    },
    pfp: {
      "slug": "crear-foto-de-perfil",
      "title": "Crear foto de perfil – recorta y encaja para Instagram, WhatsApp, X",
      "h1": "Crear foto de perfil",
      "description": "Crea una foto de perfil nítida para Instagram, WhatsApp, X, LinkedIn, TikTok o YouTube. Vista circular, encajar la foto entera, fondo desenfocado. Gratis, sin subir nada.",
      "lead": "Recorta tu foto en un círculo perfecto, mira cómo se ve en tamaños diminutos y exporta el tamaño correcto para cada plataforma. O encaja la foto entera con un fondo desenfocado para no cortar nada.",
      "card": {
        "icon": "🙂",
        "title": "Crear foto de perfil",
        "description": "Recorta y ajusta fotos de perfil para cada plataforma con vista circular."
      },
      "sections": [
        {
          "h2": "Cómo crear una foto de perfil",
          "ol": [
            "**Elige una foto** del móvil o del ordenador.",
            "**Elige la plataforma** y arrastra o pellizca hasta que tu cara quede en el círculo. “Encajar foto entera” conserva todo.",
            "**Descarga** el JPG o guárdalo en las fotos del móvil y súbelo."
          ]
        },
        {
          "h2": "Por qué las fotos de perfil pierden calidad",
          "p": [
            "Cada plataforma reduce las fotos de perfil, las vuelve a comprimir y las recorta en círculo. Si subes una foto grande y mal recortada, la plataforma decide qué se corta. Partir de una imagen cuadrada, centrada y nítida te da el control."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué tamaños admite?",
          "a": "Instagram, WhatsApp, X, LinkedIn, TikTok y YouTube. Cada ajuste exporta un cuadrado igual o mayor al tamaño recomendado."
        },
        {
          "q": "¿Puedo poner la foto entera sin recortar?",
          "a": "Sí. “Encajar foto entera” reduce la imagen para que quepa en el cuadrado y rellena el resto con una copia desenfocada o un color."
        },
        {
          "q": "¿Se sube mi foto?",
          "a": "No. Todo ocurre en tu navegador."
        }
      ]
    },
    pfp_instagram: {
      "slug": "tamano-foto-perfil-instagram",
      "title": "Tamaño de foto de perfil de Instagram – recorta y ajusta gratis",
      "h1": "Crear foto de perfil para Instagram",
      "description": "Recorta y ajusta tu foto al tamaño de perfil de Instagram (320 × 320) con vista previa circular. Gratis, nítida y sin subir nada.",
      "lead": "Coloca tu cara en el círculo tal como la mostrará Instagram, comprueba cómo se ve en tamaño pequeño y descarga un cuadrado nítido listo para subir.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil de Instagram",
        "description": "Recorta y ajusta tu foto al tamaño de perfil de Instagram (320 × 320) con vista previa circular."
      },
      "sections": [
        {
          "h2": "Cómo crear una foto de perfil para Instagram",
          "ol": [
            "**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone.",
            "**Arrastra y haz zoom** hasta que tu cara quede en el centro del círculo.",
            "**Descarga el JPG de 1080 × 1080** o toca “Guardar en Fotos” en el móvil y súbelo a Instagram."
          ]
        },
        {
          "h2": "Tamaño de la foto de perfil de Instagram",
          "p": [
            "Instagram guarda las fotos de perfil a 320 × 320 píxeles y las muestra en círculo. Esta herramienta exporta un cuadrado más nítido de 1080 × 1080 píxeles en JPG de alta calidad, para que Instagram lo reduzca desde una fuente limpia en lugar de ampliar una imagen pequeña."
          ]
        },
        {
          "h2": "Consejos para una foto de perfil clara",
          "p": [
            "Instagram muestra tu foto a unos 110 px en el feed y 150 px en el perfil, y vuelve a comprimir cada subida. Las caras que llenan casi todo el círculo se reconocen a ese tamaño; los fondos cargados se convierten en ruido."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué tamaño debe tener la foto de perfil de Instagram?",
          "a": "Instagram guarda las fotos de perfil a 320 × 320 píxeles y las muestra en círculo. Sube una imagen cuadrada; esta herramienta te da 1080 × 1080 píxeles."
        },
        {
          "q": "¿Por qué mi foto de perfil de Instagram se ve borrosa?",
          "a": "Las plataformas reducen y vuelven a comprimir las fotos de perfil. Partir de una foto nítida, cuadrada y bien recortada da el mejor resultado; las fotos muy pequeñas o con mucho zoom pierden detalle."
        },
        {
          "q": "¿Se sube mi foto?",
          "a": "No. La foto se edita en tu navegador y no sale de tu dispositivo."
        }
      ]
    },
    pfp_whatsapp: {
      "slug": "foto-perfil-whatsapp-sin-recortar",
      "title": "Foto de perfil de WhatsApp sin recortar – encaja la foto entera",
      "h1": "Foto de perfil de WhatsApp sin recortar",
      "description": "Pon tu foto entera como foto de perfil de WhatsApp sin recortarla, con fondo desenfocado o de color. Gratis, en el navegador, sin subir nada.",
      "lead": "WhatsApp recorta tu foto de perfil en un círculo. Conserva la foto entera, añade un fondo desenfocado detrás y descarga un cuadrado que encaja perfecto.",
      "card": {
        "icon": "🙂",
        "title": "WhatsApp sin recortar",
        "description": "Pon tu foto entera como foto de perfil de WhatsApp sin recortarla, con fondo desenfocado o de color."
      },
      "sections": [
        {
          "h2": "Cómo crear una foto de perfil para WhatsApp",
          "ol": [
            "**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone.",
            "**Toca “Encajar foto entera”** para conservar toda la imagen y elige un fondo desenfocado o de color.",
            "**Descarga el JPG de 1080 × 1080** o toca “Guardar en Fotos” en el móvil y súbelo a WhatsApp."
          ]
        },
        {
          "h2": "Tamaño de la foto de perfil de WhatsApp",
          "p": [
            "WhatsApp no publica un tamaño oficial; un cuadrado nítido de al menos 500 × 500 píxeles funciona bien y se muestra en círculo. Esta herramienta exporta un cuadrado más nítido de 1080 × 1080 píxeles en JPG de alta calidad, para que WhatsApp lo reduzca desde una fuente limpia en lugar de ampliar una imagen pequeña."
          ]
        },
        {
          "h2": "Consejos para una foto de perfil clara",
          "p": [
            "WhatsApp siempre recorta en círculo, así que las fotos de grupo o paisajes pierden los lados. “Encajar foto entera” reduce la imagen y rellena el espacio con una copia desenfocada o un color, para que no se corte nada."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué tamaño debe tener la foto de perfil de WhatsApp?",
          "a": "WhatsApp no publica un tamaño oficial; un cuadrado nítido de al menos 500 × 500 píxeles funciona bien y se muestra en círculo. Sube una imagen cuadrada; esta herramienta te da 1080 × 1080 píxeles."
        },
        {
          "q": "¿Por qué mi foto de perfil de WhatsApp se ve borrosa?",
          "a": "Las plataformas reducen y vuelven a comprimir las fotos de perfil. Partir de una foto nítida, cuadrada y bien recortada da el mejor resultado; las fotos muy pequeñas o con mucho zoom pierden detalle."
        },
        {
          "q": "¿Se sube mi foto?",
          "a": "No. La foto se edita en tu navegador y no sale de tu dispositivo."
        }
      ]
    },
    pfp_x: {
      "slug": "tamano-foto-perfil-x",
      "title": "Tamaño de foto de perfil de X (Twitter) – recorta y ajusta gratis",
      "h1": "Crear foto de perfil para X (Twitter)",
      "description": "Recorta y ajusta tu foto al tamaño de perfil de X (Twitter) (400 × 400) con vista previa circular. Gratis, nítida y sin subir nada.",
      "lead": "Coloca tu cara en el círculo tal como la mostrará X (Twitter), comprueba cómo se ve en tamaño pequeño y descarga un cuadrado nítido listo para subir.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil de X (Twitter)",
        "description": "Recorta y ajusta tu foto al tamaño de perfil de X (Twitter) (400 × 400) con vista previa circular."
      },
      "sections": [
        {
          "h2": "Cómo crear una foto de perfil para X (Twitter)",
          "ol": [
            "**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone.",
            "**Arrastra y haz zoom** hasta que tu cara quede en el centro del círculo.",
            "**Descarga el JPG de 800 × 800** o toca “Guardar en Fotos” en el móvil y súbelo a X (Twitter)."
          ]
        },
        {
          "h2": "Tamaño de la foto de perfil de X (Twitter)",
          "p": [
            "X (Twitter) recomienda 400 × 400 píxeles y muestra un círculo. Esta herramienta exporta un cuadrado más nítido de 800 × 800 píxeles en JPG de alta calidad, para que X (Twitter) lo reduzca desde una fuente limpia en lugar de ampliar una imagen pequeña."
          ]
        },
        {
          "h2": "Consejos para una foto de perfil clara",
          "p": [
            "X muestra la foto de perfil como un círculo junto a cada publicación, a menudo de menos de 50 px. Usa un recorte cercano de tu cara o un logo sencillo; el texto fino no se lee."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué tamaño debe tener la foto de perfil de X (Twitter)?",
          "a": "X (Twitter) recomienda 400 × 400 píxeles y muestra un círculo. Sube una imagen cuadrada; esta herramienta te da 800 × 800 píxeles."
        },
        {
          "q": "¿Por qué mi foto de perfil de X (Twitter) se ve borrosa?",
          "a": "Las plataformas reducen y vuelven a comprimir las fotos de perfil. Partir de una foto nítida, cuadrada y bien recortada da el mejor resultado; las fotos muy pequeñas o con mucho zoom pierden detalle."
        },
        {
          "q": "¿Se sube mi foto?",
          "a": "No. La foto se edita en tu navegador y no sale de tu dispositivo."
        }
      ]
    },
    pfp_linkedin: {
      "slug": "tamano-foto-perfil-linkedin",
      "title": "Tamaño de foto de perfil de LinkedIn – recorta y ajusta gratis",
      "h1": "Crear foto de perfil para LinkedIn",
      "description": "Recorta y ajusta tu foto al tamaño de perfil de LinkedIn (400 × 400) con vista previa circular. Gratis, nítida y sin subir nada.",
      "lead": "Coloca tu cara en el círculo tal como la mostrará LinkedIn, comprueba cómo se ve en tamaño pequeño y descarga un cuadrado nítido listo para subir.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil de LinkedIn",
        "description": "Recorta y ajusta tu foto al tamaño de perfil de LinkedIn (400 × 400) con vista previa circular."
      },
      "sections": [
        {
          "h2": "Cómo crear una foto de perfil para LinkedIn",
          "ol": [
            "**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone.",
            "**Arrastra y haz zoom** hasta que tu cara quede en el centro del círculo.",
            "**Descarga el JPG de 800 × 800** o toca “Guardar en Fotos” en el móvil y súbelo a LinkedIn."
          ]
        },
        {
          "h2": "Tamaño de la foto de perfil de LinkedIn",
          "p": [
            "LinkedIn recomienda 400 × 400 píxeles y muestra un círculo. Esta herramienta exporta un cuadrado más nítido de 800 × 800 píxeles en JPG de alta calidad, para que LinkedIn lo reduzca desde una fuente limpia en lugar de ampliar una imagen pequeña."
          ]
        },
        {
          "h2": "Consejos para una foto de perfil clara",
          "p": [
            "LinkedIn es una red profesional: una foto de cara y hombros, de frente y bien iluminada, con fondo tranquilo funciona mejor. Un fondo blanco liso o de color suave queda limpio en el círculo."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué tamaño debe tener la foto de perfil de LinkedIn?",
          "a": "LinkedIn recomienda 400 × 400 píxeles y muestra un círculo. Sube una imagen cuadrada; esta herramienta te da 800 × 800 píxeles."
        },
        {
          "q": "¿Por qué mi foto de perfil de LinkedIn se ve borrosa?",
          "a": "Las plataformas reducen y vuelven a comprimir las fotos de perfil. Partir de una foto nítida, cuadrada y bien recortada da el mejor resultado; las fotos muy pequeñas o con mucho zoom pierden detalle."
        },
        {
          "q": "¿Se sube mi foto?",
          "a": "No. La foto se edita en tu navegador y no sale de tu dispositivo."
        }
      ]
    },
    pfp_tiktok: {
      "slug": "tamano-foto-perfil-tiktok",
      "title": "Tamaño de foto de perfil de TikTok – recorta y ajusta gratis",
      "h1": "Crear foto de perfil para TikTok",
      "description": "Recorta y ajusta tu foto al tamaño de perfil de TikTok (200 × 200) con vista previa circular. Gratis, nítida y sin subir nada.",
      "lead": "Coloca tu cara en el círculo tal como la mostrará TikTok, comprueba cómo se ve en tamaño pequeño y descarga un cuadrado nítido listo para subir.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil de TikTok",
        "description": "Recorta y ajusta tu foto al tamaño de perfil de TikTok (200 × 200) con vista previa circular."
      },
      "sections": [
        {
          "h2": "Cómo crear una foto de perfil para TikTok",
          "ol": [
            "**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone.",
            "**Arrastra y haz zoom** hasta que tu cara quede en el centro del círculo.",
            "**Descarga el JPG de 720 × 720** o toca “Guardar en Fotos” en el móvil y súbelo a TikTok."
          ]
        },
        {
          "h2": "Tamaño de la foto de perfil de TikTok",
          "p": [
            "TikTok recomienda al menos 200 × 200 píxeles y muestra un círculo. Esta herramienta exporta un cuadrado más nítido de 720 × 720 píxeles en JPG de alta calidad, para que TikTok lo reduzca desde una fuente limpia en lugar de ampliar una imagen pequeña."
          ]
        },
        {
          "h2": "Consejos para una foto de perfil clara",
          "p": [
            "TikTok muestra la foto de perfil en un pequeño círculo en cada vídeo. Un buen contraste entre tú y el fondo ayuda a destacar en el feed."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué tamaño debe tener la foto de perfil de TikTok?",
          "a": "TikTok recomienda al menos 200 × 200 píxeles y muestra un círculo. Sube una imagen cuadrada; esta herramienta te da 720 × 720 píxeles."
        },
        {
          "q": "¿Por qué mi foto de perfil de TikTok se ve borrosa?",
          "a": "Las plataformas reducen y vuelven a comprimir las fotos de perfil. Partir de una foto nítida, cuadrada y bien recortada da el mejor resultado; las fotos muy pequeñas o con mucho zoom pierden detalle."
        },
        {
          "q": "¿Se sube mi foto?",
          "a": "No. La foto se edita en tu navegador y no sale de tu dispositivo."
        }
      ]
    },
    pfp_youtube: {
      "slug": "tamano-foto-perfil-youtube",
      "title": "Tamaño de foto de perfil de YouTube – recorta y ajusta gratis",
      "h1": "Crear foto de perfil para YouTube",
      "description": "Recorta y ajusta tu foto al tamaño de perfil de YouTube (800 × 800) con vista previa circular. Gratis, nítida y sin subir nada.",
      "lead": "Coloca tu cara en el círculo tal como la mostrará YouTube, comprueba cómo se ve en tamaño pequeño y descarga un cuadrado nítido listo para subir.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil de YouTube",
        "description": "Recorta y ajusta tu foto al tamaño de perfil de YouTube (800 × 800) con vista previa circular."
      },
      "sections": [
        {
          "h2": "Cómo crear una foto de perfil para YouTube",
          "ol": [
            "**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone.",
            "**Arrastra y haz zoom** hasta que tu cara quede en el centro del círculo.",
            "**Descarga el JPG de 800 × 800** o toca “Guardar en Fotos” en el móvil y súbelo a YouTube."
          ]
        },
        {
          "h2": "Tamaño de la foto de perfil de YouTube",
          "p": [
            "YouTube recomienda 800 × 800 píxeles y muestra un círculo. Esta herramienta exporta un cuadrado más nítido de 800 × 800 píxeles en JPG de alta calidad, para que YouTube lo reduzca desde una fuente limpia en lugar de ampliar una imagen pequeña."
          ]
        },
        {
          "h2": "Consejos para una foto de perfil clara",
          "p": [
            "YouTube muestra el icono del canal como un círculo bajo cada vídeo y en los comentarios. Un logo marcado o un primer plano con fondo liso se ve mejor en tamaño pequeño."
          ]
        }
      ],
      "faq": [
        {
          "q": "¿Qué tamaño debe tener la foto de perfil de YouTube?",
          "a": "YouTube recomienda 800 × 800 píxeles y muestra un círculo. Sube una imagen cuadrada; esta herramienta te da 800 × 800 píxeles."
        },
        {
          "q": "¿Por qué mi foto de perfil de YouTube se ve borrosa?",
          "a": "Las plataformas reducen y vuelven a comprimir las fotos de perfil. Partir de una foto nítida, cuadrada y bien recortada da el mejor resultado; las fotos muy pequeñas o con mucho zoom pierden detalle."
        },
        {
          "q": "¿Se sube mi foto?",
          "a": "No. La foto se edita en tu navegador y no sale de tu dispositivo."
        }
      ]
    },
  },
  legal: {
    about: {
      slug: 'acerca-de',
      title: 'Acerca de',
      description: 'Acerca de {site}: herramientas gratis y privadas que funcionan en tu navegador.',
      sections: [
        {
          h2: '',
          p: [
            '{site} es una colección de herramientas gratuitas para tareas multimedia del día a día: transcribir audio, generar subtítulos, resumir reuniones y más que están en camino. Todas se basan en un principio: **tus archivos nunca deberían tener que salir de tu dispositivo**.',
            'Los navegadores modernos pueden ejecutar modelos de IA y procesar medios localmente con WebGPU y WebAssembly. Lo aprovechamos para crear herramientas tan capaces como los servicios de pago en la nube, sin subidas, cuentas ni límites de uso.',
            '¿Tienes una idea para una nueva herramienta? [Escríbenos]({contact}).',
          ],
        },
      ],
    },
    privacy: {
      slug: 'privacidad',
      title: 'Política de privacidad',
      description: 'Política de privacidad de {site}.',
      sections: [
        { h2: '', p: ['Última actualización: 13 de noviembre de 2026'] },
        { h2: 'Tus archivos', p: ['Las herramientas de {site} procesan los archivos localmente en tu navegador. El audio, los vídeos, las imágenes y los documentos que abras con ellas **no se suben** a nuestros servidores ni a terceros. No podemos verlos, guardarlos ni acceder a ellos.'] },
        { h2: 'Modelos de IA', p: ['Algunas herramientas descargan modelos de IA de código abierto (por ejemplo, OpenAI Whisper) desde el repositorio de Hugging Face la primera vez que las usas. Tu navegador guarda estos modelos en caché para que carguen más rápido la próxima vez. La solicitud de descarga de un modelo no incluye ninguno de tus archivos.'] },
        { h2: "Móviles y resúmenes en la nube", p: ["En el móvil, la transcripción en directo usa el reconocimiento de voz integrado del navegador. Según tu dispositivo, el audio puede procesarlo el fabricante del teléfono (Apple o Google) según sus políticas de privacidad.", "Si eliges el motor de resumen **en la nube** (el predeterminado en móviles), solo se envía el texto de la transcripción a Cloudflare Workers AI para generar el resumen. No se envía audio. El texto no se guarda, no se registra y no se usa para entrenar modelos.", "En el móvil, los archivos de audio y vídeo se transcriben con Cloudflare Workers AI: el sonido se envía en fragmentos cortos, se transcribe y no se guarda. En ordenadores, la transcripción de archivos siempre se hace en tu dispositivo."] },
        {
          h2: 'Publicidad y cookies',
          p: [
            'Usamos Google AdSense para mostrar anuncios. Proveedores externos, incluido Google, utilizan cookies para mostrar anuncios basados en tus visitas anteriores a este u otros sitios web. Las cookies publicitarias permiten a Google y a sus socios mostrarte anuncios según tus visitas a este sitio y/o a otros sitios de internet.',
            'Puedes desactivar la publicidad personalizada en la [Configuración de anuncios de Google](https://www.google.com/settings/ads) o inhabilitar el uso de cookies de algunos proveedores en [www.aboutads.info](https://www.aboutads.info/choices/). Más información: [cómo usa Google la información de los sitios que utilizan sus servicios](https://policies.google.com/technologies/partner-sites).',
            'A los visitantes del Espacio Económico Europeo, el Reino Unido y Suiza se les muestra un mensaje de consentimiento antes de usar anuncios personalizados o cookies relacionadas.',
          ],
        },
        { h2: 'Estadísticas y registros del servidor', p: ['Podemos usar estadísticas respetuosas con la privacidad que no utilizan cookies (como Cloudflare Web Analytics) para contar visitas. Nuestro proveedor de alojamiento puede conservar registros estándar del servidor (como dirección IP, tipo de navegador y página solicitada) por motivos de seguridad y rendimiento. Estos registros nunca contienen el contenido de tus archivos.'] },
        { h2: 'Preferencia de idioma', p: ['Si eliges un idioma para este sitio, tu elección se guarda en el almacenamiento local de tu navegador para recordarla. Nunca se nos envía.'] },
        { h2: 'Menores', p: ['Este sitio no está dirigido a menores de 13 años y no recopilamos a sabiendas su información personal.'] },
        { h2: 'Cambios', p: ['Podemos actualizar esta política de vez en cuando. Los cambios se publicarán en esta página con una nueva fecha.'] },
        { h2: 'Contacto', p: ['¿Preguntas sobre esta política? Escribe a [{email}](mailto:{email}).'] },
      ],
    },
    terms: {
      slug: 'terminos',
      title: 'Términos de uso',
      description: 'Términos de uso de {site}.',
      sections: [
        { h2: '', p: ['Al usar {site} aceptas estos términos.'] },
        { h2: 'Uso de las herramientas', p: ['Las herramientas se ofrecen gratis, “tal cual” y sin garantía de ningún tipo. Los resultados generados automáticamente, como transcripciones, subtítulos y resúmenes por IA, pueden contener errores; revísalos antes de confiar en ellos.'] },
        { h2: 'Tu contenido', p: ['Eres responsable de los archivos que procesas y debes tener derecho a usarlos. Si grabas una conversación, asegúrate de que todas las personas implicadas están de acuerdo. Como el procesamiento ocurre en tu dispositivo, no recibimos tu contenido ni reclamamos ningún derecho sobre él.'] },
        { h2: 'Modelos de terceros', p: ['Algunas herramientas usan modelos de IA de código abierto distribuidos con sus propias licencias (por ejemplo, OpenAI Whisper con licencia MIT y Meta Llama con la Llama Community License).'] },
        { h2: 'Limitación de responsabilidad', p: ['En la medida máxima permitida por la ley, {site} no se hace responsable de los daños derivados del uso o la imposibilidad de uso de las herramientas.'] },
        { h2: 'Contacto', p: ['[{email}](mailto:{email})'] },
      ],
    },
    contact: {
      slug: 'contacto',
      title: 'Contacto',
      description: 'Contacta con {site}.',
      sections: [
        {
          h2: '',
          p: [
            '¿Has encontrado un error, quieres pedir una función o sugerir una nueva herramienta? Escríbenos a [{email}](mailto:{email}). Leemos todos los mensajes.',
            'Por favor, no nos envíes los archivos con los que estabas trabajando: no los necesitamos, y mantenerlos fuera de nuestros servidores es justo la idea de este sitio. Basta con una breve descripción del problema, tu navegador y tu dispositivo.',
          ],
        },
      ],
    },
  },
  profiles: {
    actions: { title: 'Tareas', description: 'Una lista de pendientes con responsables y plazos cuando se mencionan.' },
    executive: { title: 'Resumen ejecutivo', description: 'Un informe breve para dirección: conclusión, decisiones, riesgos y próximos pasos.' },
    client: { title: 'Resumen para el cliente', description: 'Un mensaje de seguimiento cuidado que puedes enviar a un cliente.' },
    minutes: { title: 'Acta de reunión', description: 'Acta formal: temas, decisiones, tareas y preguntas abiertas.' },
    keypoints: { title: 'Puntos clave', description: 'Las ideas principales en 5–10 viñetas.' },
    study: { title: 'Apuntes de estudio', description: 'Para clases y vídeos: conceptos, términos clave y preguntas de repaso.' },
    tldr: { title: 'En resumen', description: 'Dos o tres frases, nada más.' },
  },
  pfp: {
    "drop": "Elige una foto o suéltala aquí",
    "hint": "JPG, PNG, WebP o HEIC · también puedes pegar con Ctrl+V",
    "choose": "Elegir foto",
    "privacy": "Tu foto se edita en tu dispositivo y nunca se sube.",
    "platform": "Plataforma",
    "preview": "Vista previa de la foto de perfil",
    "howItLooks": "Cómo se verá",
    "profileSize": "Perfil",
    "feedSize": "Feed",
    "commentSize": "Comentarios",
    "zoom": "Zoom",
    "fitWhole": "Encajar foto entera",
    "fillCircle": "Llenar el círculo",
    "rotate": "Girar",
    "background": "Fondo",
    "bgBlur": "Desenfocado",
    "bgWhite": "Blanco",
    "bgBlack": "Negro",
    "bgCustom": "Color personalizado",
    "dragTip": "Arrastra para mover; pellizca o usa la rueda para hacer zoom. Mantén la cara dentro del círculo.",
    "newPhoto": "Nueva foto",
    "saveShare": "Guardar en Fotos",
    "download": "Descargar JPG",
    "failed": "No se pudo abrir esta foto.",
    "spec_instagram": "Instagram guarda las fotos de perfil a 320 × 320 y las muestra en un círculo. Obtienes un JPG nítido de {s} × {s}, así Instagram solo lo reduce desde una fuente limpia.",
    "spec_whatsapp": "WhatsApp recorta la foto de perfil en un círculo. Usa “Encajar foto entera” para conservar la imagen completa. Obtienes un JPG de {s} × {s}.",
    "spec_x": "X recomienda 400 × 400 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}.",
    "spec_linkedin": "LinkedIn recomienda 400 × 400 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}.",
    "spec_tiktok": "TikTok recomienda al menos 200 × 200 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}.",
    "spec_youtube": "YouTube recomienda 800 × 800 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}."
  },
  img: {
    "dropMany": "Elige fotos o suéltalas aquí",
    "dropOne": "Elige una foto o suéltala aquí",
    "hintHeic": "HEIC o HEIF · puedes elegir varias a la vez",
    "hintMeta": "JPG, PNG, WebP o HEIC · puedes elegir varias a la vez",
    "hintBg": "JPG, PNG, WebP o HEIC · también puedes pegar con Ctrl+V",
    "choose": "Elegir archivos",
    "privacy": "Tus fotos se procesan en tu dispositivo y nunca se suben.",
    "format": "Formato",
    "quality": "Calidad",
    "addMore": "Añadir más",
    "downloadAll": "Descargar todo (ZIP)",
    "download": "Descargar",
    "result": "Resultado",
    "compare": "Comparar antes y después",
    "background": "Fondo",
    "bgNone": "Transparente",
    "bgWhite": "Blanco",
    "bgCustom": "Color personalizado",
    "newImage": "Nueva foto",
    "downloadPng": "Descargar PNG",
    "downloadJpg": "Descargar JPG",
    "waiting": "En espera…",
    "working": "Procesando…",
    "failed": "No se pudo procesar este archivo.",
    "notHeic": "No es un archivo HEIC",
    "unsupported": "Tipo de archivo no compatible",
    "gps": "Ubicación",
    "device": "Dispositivo",
    "date": "Tomada",
    "lens": "Objetivo",
    "software": "Software",
    "author": "Autor",
    "otherFields": "+{n} campos más",
    "noneFound": "No se encontraron datos ocultos",
    "cleaned": "{n} bloques de datos eliminados, sin pérdida de calidad",
    "alreadyClean": "nada que eliminar",
    "cleanedHeic": "convertida a JPG, todos los datos eliminados",
    "loadingModel": "Descargando el modelo de IA… {p} % (solo la primera vez)",
    "removing": "Quitando el fondo…",
    "bgDone": "Listo. Arrastra el control para comparar.",
    "crashedBefore": "La página se cerró en el último intento, probablemente porque el dispositivo se quedó sin memoria. Esta vez se usan ajustes más ligeros.",
    "liteModel": "En el móvil se usa un modelo más ligero. Funciona mejor con fotos de personas; para productos y objetos, prueba en un ordenador.",
    "hintCompress": "JPG, PNG, WebP o HEIC · puedes elegir varias a la vez",
    "hintResize": "JPG, PNG, WebP o HEIC · puedes elegir varias a la vez",
    "formatAuto": "Automático (recomendado)",
    "keepFormat": "Igual que el original",
    "maxSize": "Tamaño máx.",
    "original": "Original",
    "resizeBy": "Redimensionar por",
    "byPercent": "Porcentaje",
    "bySize": "Píxeles",
    "percent": "Tamaño",
    "width": "Ancho",
    "height": "Alto",
    "keepRatio": "Mantener proporción",
    "saved": "{p} % más pequeña",
    "keptOriginal": "Ya optimizada, se conserva el original",
    "totalSaved": "Total: {a} → {b} ({p} % menos)",
    "mobileHint": "En el móvil, prueba con una foto más pequeña o cierra otras pestañas."
  },
  wizard: {
    stepSource: 'Fuente', stepSettings: 'Ajustes', stepTranscript: 'Transcripción', stepSummary: 'Resumen',
    modeTitle: '¿Cómo quieres transcribir?',
    modeSub: 'Todo funciona en tu dispositivo. Tu audio nunca se sube.',
    modeFileTitle: 'Subir un archivo',
    modeFileDesc: 'Audio o vídeo de tu dispositivo: MP3, WAV, M4A, MP4, MOV y más.',
    modeLiveTitle: 'Grabar en vivo',
    modeLiveDesc: 'Tu micrófono, una reunión online o el audio de cualquier app.',
    sourceTitle: '¿Qué quieres que escuchemos?',
    sourceSub: 'Elige la fuente de audio. Puedes pausar o detener cuando quieras.',
    srcMicTitle: 'Micrófono', srcMicDesc: 'Dictado, notas de voz, reuniones presenciales o clases.',
    srcMeetingTitle: 'Reunión online', srcMeetingDesc: 'El audio del ordenador más tu micrófono: ambos lados de una llamada de Teams, Zoom o Meet.',
    srcSystemTitle: 'Audio del ordenador', srcSystemDesc: 'Todo lo que suena en tu equipo, incluidas apps de escritorio como Teams, Zoom o Discord.',
    srcTabTitle: 'Pestaña del navegador', srcTabDesc: 'Una reunión, vídeo o pódcast en otra pestaña.',
    hintMeeting: 'A continuación el navegador te preguntará qué compartir: elige **Toda la pantalla** y activa **Compartir también el audio del sistema**; luego permite el micrófono. Usa auriculares para que la otra parte no se capture dos veces.',
    hintSystem: 'A continuación el navegador te preguntará qué compartir: elige **Toda la pantalla** y activa **Compartir también el audio del sistema**. Solo se usa el sonido. Funciona en Chrome o Edge en Windows y ChromeOS.',
    hintTab: 'A continuación elige la pestaña de tu reunión o vídeo y asegúrate de que **Compartir audio de la pestaña** está activado.',
    fileTitle: 'Elige tu archivo',
    fileSub: 'Audio o vídeo. Se procesa en tu dispositivo y nunca se sube.',
    fileDrop: 'Suelta un archivo aquí o haz clic para elegirlo',
    settingsTitle: 'Ajustes', change: 'Cambiar', back: '← Atrás', accuracy: 'Precisión',
    modelFast: 'Rápido', modelFastMeta: 'El más ágil, para voz clara',
    modelBalanced: 'Equilibrado', modelBalancedMeta: 'Recomendado para casi todo',
    modelAccurate: 'Preciso', modelAccurateMeta: 'Mejor con acentos y ruido',
    modelBest: 'Máxima', modelBestMeta: 'Máxima precisión · solo archivos, GPU',
    deviceGpu: '⚡ Se usará tu tarjeta gráfica para procesar rápido.',
    deviceCpu: 'Tu navegador no puede usar la tarjeta gráfica, así que el procesamiento irá por CPU y será más lento. Lo más rápido es Chrome o Edge en un ordenador.',
    spokenLanguage: 'Idioma hablado', autoDetect: 'Detectar automáticamente', output: 'Salida',
    outputSame: 'Texto en el mismo idioma', outputEnglish: 'Traducir al inglés',
    startRecording: '● Empezar a grabar', transcribeFile: 'Transcribir archivo',
    pause: 'Pausar', resume: 'Continuar', stopFinish: 'Detener y terminar',
    liveEmpty: 'El texto aparecerá aquí a medida que se reconozca…',
    listening: 'Escuchando…', paused: 'En pausa',
    finishingOne: 'Terminando la última frase…', finishingMany: 'Terminando las últimas {n} partes…',
    fallingBehind: 'Tu dispositivo se está quedando atrás ({n} partes en espera). “Rápido” podría seguir mejor el ritmo.',
    downloadingSpeech: 'Descargando el modelo de voz… {p} % (solo una vez)',
    preparing: 'Preparando…', readingFile: 'Leyendo el archivo…', transcribing: 'Transcribiendo… {p} %',
    errGeneric: 'Algo ha salido mal: {m}',
    errNoSpeechLive: 'No se ha detectado voz. Comprueba que la fuente de audio es la correcta y vuelve a intentarlo.',
    errNoSpeechFile: 'No se ha encontrado voz en este archivo.',
    errReadFile: 'No se ha podido leer este archivo. Prueba a convertirlo antes a MP3 o WAV.',
    errCrash: 'El modelo de voz se ha bloqueado (quizá falta memoria). Prueba con “Rápido”.',
    errDenied: 'Permiso denegado. Permite el acceso en tu navegador y vuelve a intentarlo.',
    errNoMic: 'No se ha encontrado ningún micrófono.',
    errNoAudioTab: 'No se ha compartido audio. Elige una pestaña y activa “Compartir audio de la pestaña”.',
    errNoAudioSystem: 'No se ha compartido audio. Elige “Toda la pantalla” y activa “Compartir también el audio del sistema”.',
    errNoAudioMac: 'No se ha compartido audio. En Mac, los navegadores normalmente solo pueden capturar el sonido de una pestaña. Prueba la fuente “Pestaña del navegador”.',
    resultTitle: 'Tu transcripción', resultMeta: '{d} de audio · {w} palabras', seconds: '{n} s', minutes: '{n} min',
    share: "Compartir", shareEmail: "Correo", shareCopy: "Copiar texto", shareMore: "Más apps…", shareTrimmed: "Acortado porque el texto es largo; descarga el archivo para verlo completo", sharedWith: "Hecho con MediaCraft:", shareTitleTranscript: "Transcripción",
    crashedBefore: "La página se cerró en el último intento, probablemente porque el dispositivo se quedó sin memoria. Esta vez el archivo se transcribirá en la nube.", cloudFileNote: "En el móvil el modelo de voz es demasiado grande para el navegador, así que el audio se envía en fragmentos cortos a Cloudflare Workers AI (Whisper large-v3-turbo) para transcribirlo. El audio no se guarda.", trCloudBusy: "Se agotó la cuota gratuita de transcripción en la nube de hoy. Inténtalo más tarde o usa un ordenador, donde la transcripción se hace en tu dispositivo.", trCloudFailed: "La transcripción en la nube falló. Inténtalo de nuevo.",
    tabText: 'Texto', copy: 'Copiar', copied: 'Copiado ✓', download: 'Descargar',
    askTitle: '¿Quieres un resumen con IA?',
    askText: 'Convierte esta transcripción en tareas, un resumen ejecutivo, un resumen para el cliente y más. También se hace en tu dispositivo.',
    noThanks: 'No, gracias', yesSummarize: 'Sí, resumir', newTranscription: 'Empezar una nueva transcripción', createSummary: 'Crear resumen',
    profileTitle: '¿Qué tipo de resumen necesitas?', profileSub: 'Elige un formato. Después puedes probar otro.',
    summaryLanguage: 'Idioma del resumen', sumLangSame: 'El mismo que la transcripción', sumLangEnglish: 'Inglés',
    engine: 'Motor de IA', backToTranscript: '← Volver a la transcripción',
    engCloud: "IA en la nube (Cloudflare)", engHintCloud: "Solo se envía el texto de la transcripción a Cloudflare para escribir el resumen; no se envía audio y el texto no se guarda. No requiere descarga y funciona en el móvil.", sumCloudBusy: "Se agotó la cuota gratuita de resúmenes en la nube de hoy. Inténtalo más tarde o usa el motor local en un ordenador.", sumCloudFailed: "No se pudo crear el resumen en la nube ahora. Inténtalo de nuevo.", sumCloudOffline: "Los resúmenes en la nube necesitan conexión a internet.", 
    engPrompt: 'IA integrada de Chrome', engLlm: 'Modelo de IA local (en tu GPU)', engSummarizer: 'Resumidor integrado de Chrome (básico)',
    engHintLlm: 'El primer resumen descarga un modelo de IA (unos 2 GB), lo que puede tardar unos minutos. Después queda guardado en tu navegador y arranca en segundos.',
    engHintSummarizer: 'Este motor crea resúmenes más sencillos y escribe en inglés.',
    engNone: 'Los resúmenes con IA necesitan Chrome o Edge en un ordenador con una tarjeta gráfica compatible con WebGPU, o Chrome con IA integrada. Tu transcripción sigue disponible en el paso anterior.',
    showTranscript: 'Mostrar transcripción', tryAnother: '← Probar otro formato', starting: 'Iniciando…',
    errSummary: 'No se ha podido crear el resumen: {m}',
    sumPreparingChrome: 'Preparando la IA integrada de Chrome…',
    sumChromeDownloading: 'Chrome está descargando su modelo de IA… {p} % (solo una vez)',
    sumDownloadingModel: 'Descargando el modelo de IA… {p} % (solo una vez)',
    sumReadingPart: 'Leyendo la parte {i} de {n}…',
    sumWriting: 'Escribiendo…',
    sumSwitching: 'Cambiando a otro modelo de IA que funciona mejor en este dispositivo…',
    sumNoModel: 'Ninguno de los modelos de IA locales funciona en este dispositivo. Prueba Chrome con IA integrada u otro ordenador.',
    readingFileP: "Leyendo el archivo… {p} %",
    errNoAudioTrack: "Este archivo no tiene pista de audio, así que no hay nada que transcribir.",
    errCodec: "Tu navegador no puede decodificar el audio de este archivo ({c}). Prueba con Chrome o Edge, o convierte antes el archivo a MP3.",
    interruptedMic: "El micrófono se ha interrumpido. La grabación continuará sola cuando vuelvas a esta pestaña.",
    shareEnded: "Se ha dejado de compartir la pantalla. Vuelve a compartirla para continuar o termina la grabación.",
    shareAgain: "Volver a compartir",
    keepOpen: "Puedes cambiar de pestaña o minimizar el navegador; la grabación sigue mientras esta pestaña esté abierta.",
    nativeSpeechNote: "En el móvil se usa el reconocimiento de voz integrado del navegador para que la página no se quede sin memoria. Mantén esta pantalla abierta. Según tu dispositivo, el audio puede procesarlo el fabricante del teléfono (Apple o Google).",
    pipOpen: "Ventana flotante",
    pipHint: "Abre la ventana flotante para seguir el texto mientras trabajas en otras apps.",
    draftFound: "Tienes una transcripción sin guardar del {t}.",
    draftRestore: "Recuperar",
    draftDiscard: "Descartar",
  },
};

export default es;
