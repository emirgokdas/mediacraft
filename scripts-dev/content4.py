# Profil fotoğrafı sayfaları: genel araç + 6 platform, 6 dil.
PLAT = ['instagram', 'whatsapp', 'x', 'linkedin', 'tiktok', 'youtube']
NAME = {'instagram': 'Instagram', 'whatsapp': 'WhatsApp', 'x': 'X (Twitter)', 'linkedin': 'LinkedIn', 'tiktok': 'TikTok', 'youtube': 'YouTube'}
SIZE = {'instagram': '320 × 320', 'whatsapp': '500 × 500', 'x': '400 × 400', 'linkedin': '400 × 400', 'tiktok': '200 × 200', 'youtube': '800 × 800'}
OUT = {'instagram': 1080, 'whatsapp': 1080, 'x': 800, 'linkedin': 800, 'tiktok': 720, 'youtube': 800}

SLUGS = {
 'en': dict(pfp='profile-picture-maker', instagram='instagram-profile-picture-size', whatsapp='whatsapp-profile-picture-fit', x='x-profile-picture-size', linkedin='linkedin-profile-picture-size', tiktok='tiktok-profile-picture-size', youtube='youtube-profile-picture-size'),
 'tr': dict(pfp='profil-fotografi-yapma', instagram='instagram-profil-fotografi-boyutu', whatsapp='whatsapp-profil-fotografi-tam-sigdirma', x='x-profil-fotografi-boyutu', linkedin='linkedin-profil-fotografi-boyutu', tiktok='tiktok-profil-fotografi-boyutu', youtube='youtube-profil-fotografi-boyutu'),
 'de': dict(pfp='profilbild-erstellen', instagram='instagram-profilbild-groesse', whatsapp='whatsapp-profilbild-ohne-zuschneiden', x='x-profilbild-groesse', linkedin='linkedin-profilbild-groesse', tiktok='tiktok-profilbild-groesse', youtube='youtube-profilbild-groesse'),
 'es': dict(pfp='crear-foto-de-perfil', instagram='tamano-foto-perfil-instagram', whatsapp='foto-perfil-whatsapp-sin-recortar', x='tamano-foto-perfil-x', linkedin='tamano-foto-perfil-linkedin', tiktok='tamano-foto-perfil-tiktok', youtube='tamano-foto-perfil-youtube'),
 'fr': dict(pfp='creer-photo-de-profil', instagram='taille-photo-profil-instagram', whatsapp='photo-profil-whatsapp-sans-recadrer', x='taille-photo-profil-x', linkedin='taille-photo-profil-linkedin', tiktok='taille-photo-profil-tiktok', youtube='taille-photo-profil-youtube'),
 'pt': dict(pfp='criar-foto-de-perfil', instagram='tamanho-foto-perfil-instagram', whatsapp='foto-perfil-whatsapp-sem-cortar', x='tamanho-foto-perfil-x', linkedin='tamanho-foto-perfil-linkedin', tiktok='tamanho-foto-perfil-tiktok', youtube='tamanho-foto-perfil-youtube'),
}

# Arayüz metinleri
UI = {
 'en': dict(drop='Choose a photo or drop it here', hint='JPG, PNG, WebP or HEIC · you can also paste with Ctrl+V', choose='Choose photo', privacy='Your photo is edited on your device and never uploaded.',
  platform='Platform', preview='Profile photo preview', howItLooks='How it will look', profileSize='Profile', feedSize='Feed', commentSize='Comments',
  zoom='Zoom', fitWhole='Fit whole photo', fillCircle='Fill the circle', rotate='Rotate', background='Background', bgBlur='Blurred', bgWhite='White', bgBlack='Black', bgCustom='Custom colour',
  dragTip='Drag to move, pinch or scroll to zoom. Keep the face inside the circle.', newPhoto='New photo', saveShare='Save to Photos', download='Download JPG', failed='This photo could not be opened.',
  spec_instagram='Instagram stores profile photos at 320 × 320 and shows them as a circle. You get a sharp {s} × {s} JPG, so Instagram only scales it down from a clean source.',
  spec_whatsapp='WhatsApp crops profile photos to a circle. Use “Fit whole photo” to keep the entire picture. You get a {s} × {s} JPG.',
  spec_x='X recommends 400 × 400 and shows a circle. You get a sharp {s} × {s} JPG.', spec_linkedin='LinkedIn recommends 400 × 400 and shows a circle. You get a sharp {s} × {s} JPG.',
  spec_tiktok='TikTok recommends at least 200 × 200 and shows a circle. You get a sharp {s} × {s} JPG.', spec_youtube='YouTube recommends 800 × 800 and shows a circle. You get a sharp {s} × {s} JPG.'),
 'tr': dict(drop='Bir fotoğraf seçin ya da buraya bırakın', hint='JPG, PNG, WebP veya HEIC · Ctrl+V ile yapıştırabilirsiniz de', choose='Fotoğraf seç', privacy='Fotoğrafınız cihazınızda düzenlenir, hiçbir yere yüklenmez.',
  platform='Platform', preview='Profil fotoğrafı önizlemesi', howItLooks='Nasıl görünecek', profileSize='Profil', feedSize='Akış', commentSize='Yorumlar',
  zoom='Yakınlaştır', fitWhole='Tamamını sığdır', fillCircle='Daireyi doldur', rotate='Döndür', background='Arka plan', bgBlur='Bulanık', bgWhite='Beyaz', bgBlack='Siyah', bgCustom='Özel renk',
  dragTip='Kaydırmak için sürükleyin, yakınlaştırmak için iki parmakla açın. Yüzü dairenin içinde tutun.', newPhoto='Yeni fotoğraf', saveShare='Fotoğraflara kaydet', download='JPG indir', failed='Bu fotoğraf açılamadı.',
  spec_instagram='Instagram profil fotoğraflarını 320 × 320 olarak saklar ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız; Instagram onu temiz bir kaynaktan küçültür.',
  spec_whatsapp='WhatsApp profil fotoğrafını daire şeklinde kırpar. Fotoğrafın tamamını korumak için “Tamamını sığdır”ı kullanın. {s} × {s} JPG alırsınız.',
  spec_x='X 400 × 400 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız.', spec_linkedin='LinkedIn 400 × 400 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız.',
  spec_tiktok='TikTok en az 200 × 200 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız.', spec_youtube='YouTube 800 × 800 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız.'),
 'de': dict(drop='Foto auswählen oder hier ablegen', hint='JPG, PNG, WebP oder HEIC · auch per Strg+V einfügen', choose='Foto auswählen', privacy='Ihr Foto wird auf Ihrem Gerät bearbeitet und nie hochgeladen.',
  platform='Plattform', preview='Profilbild-Vorschau', howItLooks='So wird es aussehen', profileSize='Profil', feedSize='Feed', commentSize='Kommentare',
  zoom='Zoom', fitWhole='Ganzes Foto einpassen', fillCircle='Kreis füllen', rotate='Drehen', background='Hintergrund', bgBlur='Unscharf', bgWhite='Weiß', bgBlack='Schwarz', bgCustom='Eigene Farbe',
  dragTip='Zum Verschieben ziehen, zum Zoomen mit zwei Fingern spreizen oder scrollen. Das Gesicht im Kreis halten.', newPhoto='Neues Foto', saveShare='In Fotos sichern', download='JPG herunterladen', failed='Dieses Foto konnte nicht geöffnet werden.',
  spec_instagram='Instagram speichert Profilbilder mit 320 × 320 und zeigt sie als Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}, das Instagram aus einer sauberen Quelle verkleinert.',
  spec_whatsapp='WhatsApp schneidet Profilbilder kreisförmig zu. Mit „Ganzes Foto einpassen“ bleibt das ganze Bild erhalten. Sie erhalten ein JPG mit {s} × {s}.',
  spec_x='X empfiehlt 400 × 400 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}.', spec_linkedin='LinkedIn empfiehlt 400 × 400 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}.',
  spec_tiktok='TikTok empfiehlt mindestens 200 × 200 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}.', spec_youtube='YouTube empfiehlt 800 × 800 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}.'),
 'es': dict(drop='Elige una foto o suéltala aquí', hint='JPG, PNG, WebP o HEIC · también puedes pegar con Ctrl+V', choose='Elegir foto', privacy='Tu foto se edita en tu dispositivo y nunca se sube.',
  platform='Plataforma', preview='Vista previa de la foto de perfil', howItLooks='Cómo se verá', profileSize='Perfil', feedSize='Feed', commentSize='Comentarios',
  zoom='Zoom', fitWhole='Encajar foto entera', fillCircle='Llenar el círculo', rotate='Girar', background='Fondo', bgBlur='Desenfocado', bgWhite='Blanco', bgBlack='Negro', bgCustom='Color personalizado',
  dragTip='Arrastra para mover; pellizca o usa la rueda para hacer zoom. Mantén la cara dentro del círculo.', newPhoto='Nueva foto', saveShare='Guardar en Fotos', download='Descargar JPG', failed='No se pudo abrir esta foto.',
  spec_instagram='Instagram guarda las fotos de perfil a 320 × 320 y las muestra en un círculo. Obtienes un JPG nítido de {s} × {s}, así Instagram solo lo reduce desde una fuente limpia.',
  spec_whatsapp='WhatsApp recorta la foto de perfil en un círculo. Usa “Encajar foto entera” para conservar la imagen completa. Obtienes un JPG de {s} × {s}.',
  spec_x='X recomienda 400 × 400 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}.', spec_linkedin='LinkedIn recomienda 400 × 400 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}.',
  spec_tiktok='TikTok recomienda al menos 200 × 200 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}.', spec_youtube='YouTube recomienda 800 × 800 y muestra un círculo. Obtienes un JPG nítido de {s} × {s}.'),
 'fr': dict(drop='Choisissez une photo ou déposez-la ici', hint='JPG, PNG, WebP ou HEIC · vous pouvez aussi coller avec Ctrl+V', choose='Choisir une photo', privacy='Votre photo est modifiée sur votre appareil et n’est jamais envoyée.',
  platform='Plateforme', preview='Aperçu de la photo de profil', howItLooks='Rendu final', profileSize='Profil', feedSize='Fil', commentSize='Commentaires',
  zoom='Zoom', fitWhole='Photo entière', fillCircle='Remplir le cercle', rotate='Pivoter', background='Arrière-plan', bgBlur='Flou', bgWhite='Blanc', bgBlack='Noir', bgCustom='Couleur personnalisée',
  dragTip='Faites glisser pour déplacer, pincez ou utilisez la molette pour zoomer. Gardez le visage dans le cercle.', newPhoto='Nouvelle photo', saveShare='Enregistrer dans Photos', download='Télécharger le JPG', failed='Impossible d’ouvrir cette photo.',
  spec_instagram='Instagram stocke les photos de profil en 320 × 320 et les affiche en cercle. Vous obtenez un JPG net de {s} × {s} : Instagram le réduit à partir d’une source propre.',
  spec_whatsapp='WhatsApp recadre la photo de profil en cercle. Utilisez « Photo entière » pour garder toute l’image. Vous obtenez un JPG de {s} × {s}.',
  spec_x='X recommande 400 × 400 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}.', spec_linkedin='LinkedIn recommande 400 × 400 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}.',
  spec_tiktok='TikTok recommande au moins 200 × 200 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}.', spec_youtube='YouTube recommande 800 × 800 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}.'),
 'pt': dict(drop='Escolha uma foto ou solte-a aqui', hint='JPG, PNG, WebP ou HEIC · também dá para colar com Ctrl+V', choose='Escolher foto', privacy='Sua foto é editada no seu aparelho e nunca é enviada.',
  platform='Plataforma', preview='Prévia da foto de perfil', howItLooks='Como vai ficar', profileSize='Perfil', feedSize='Feed', commentSize='Comentários',
  zoom='Zoom', fitWhole='Caber foto inteira', fillCircle='Preencher o círculo', rotate='Girar', background='Fundo', bgBlur='Desfocado', bgWhite='Branco', bgBlack='Preto', bgCustom='Cor personalizada',
  dragTip='Arraste para mover; faça pinça ou role para dar zoom. Mantenha o rosto dentro do círculo.', newPhoto='Nova foto', saveShare='Salvar em Fotos', download='Baixar JPG', failed='Não foi possível abrir esta foto.',
  spec_instagram='O Instagram guarda fotos de perfil em 320 × 320 e mostra em círculo. Você recebe um JPG nítido de {s} × {s}, e o Instagram só reduz a partir de uma fonte limpa.',
  spec_whatsapp='O WhatsApp corta a foto de perfil em círculo. Use “Caber foto inteira” para manter a imagem completa. Você recebe um JPG de {s} × {s}.',
  spec_x='O X recomenda 400 × 400 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}.', spec_linkedin='O LinkedIn recomenda 400 × 400 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}.',
  spec_tiktok='O TikTok recomenda pelo menos 200 × 200 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}.', spec_youtube='O YouTube recomenda 800 × 800 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}.'),
}

# Platforma özel ipuçları (her dilde)
TIP = {
 'en': {
  'instagram': 'Instagram shows your photo at about 110 px in the feed and 150 px on your profile, and re-compresses every upload. Faces that fill most of the circle stay recognisable at that size; busy backgrounds turn into noise.',
  'whatsapp': 'WhatsApp always crops to a circle, so wide group or landscape photos lose their sides. “Fit whole photo” shrinks the picture to fit and fills the empty space with a blurred copy or a colour, so nothing is cut off.',
  'x': 'X shows the profile photo as a circle next to every post, often at less than 50 px. Use a close crop of your face or a simple logo; fine text will not be readable.',
  'linkedin': 'LinkedIn is a professional network: a well-lit, front-facing head-and-shoulders photo with a calm background works best. A plain white or soft-colour background looks clean in the circle.',
  'tiktok': 'TikTok shows the profile photo in a small circle on every video. High contrast between you and the background helps it stand out on a busy feed.',
  'youtube': 'YouTube shows the channel icon as a circle under every video and in comments. A bold logo or a close face crop with a solid background reads best at small sizes.',
 },
 'tr': {
  'instagram': 'Instagram fotoğrafınızı akışta yaklaşık 110 piksel, profilde 150 piksel gösterir ve her yüklemeyi yeniden sıkıştırır. Dairenin çoğunu dolduran yüzler bu boyutta da tanınır; kalabalık arka planlar ise karmaşaya dönüşür.',
  'whatsapp': 'WhatsApp her zaman daire şeklinde kırpar; geniş grup ya da manzara fotoğraflarının kenarları gider. “Tamamını sığdır” fotoğrafı küçültüp kalan boşluğu bulanık bir kopyayla ya da bir renkle doldurur, böylece hiçbir yer kesilmez.',
  'x': 'X profil fotoğrafını her gönderinin yanında, çoğu zaman 50 pikselden küçük bir daire olarak gösterir. Yüzünüzü yakın kırpın ya da sade bir logo kullanın; ince yazılar okunmaz.',
  'linkedin': 'LinkedIn profesyonel bir ağdır: iyi ışıklı, karşıdan çekilmiş, baş ve omuzları gösteren bir fotoğraf en iyisidir. Düz beyaz ya da yumuşak renkli bir arka plan dairede temiz görünür.',
  'tiktok': 'TikTok profil fotoğrafını her videoda küçük bir daire içinde gösterir. Sizinle arka plan arasındaki güçlü kontrast, kalabalık akışta öne çıkmanızı sağlar.',
  'youtube': 'YouTube kanal simgesini her videonun altında ve yorumlarda daire olarak gösterir. Düz arka planlı belirgin bir logo ya da yakın kırpılmış bir yüz küçük boyutta en iyi okunur.',
 },
 'de': {
  'instagram': 'Instagram zeigt Ihr Foto im Feed mit etwa 110 px und im Profil mit 150 px und komprimiert jeden Upload neu. Gesichter, die den Kreis gut füllen, bleiben erkennbar; unruhige Hintergründe werden zu Rauschen.',
  'whatsapp': 'WhatsApp schneidet immer kreisförmig zu, breite Gruppen- oder Landschaftsfotos verlieren ihre Seiten. „Ganzes Foto einpassen“ verkleinert das Bild und füllt den Rest mit einer unscharfen Kopie oder einer Farbe, nichts wird abgeschnitten.',
  'x': 'X zeigt das Profilbild als Kreis neben jedem Beitrag, oft kleiner als 50 px. Nutzen Sie einen engen Ausschnitt Ihres Gesichts oder ein schlichtes Logo; feiner Text ist nicht lesbar.',
  'linkedin': 'LinkedIn ist ein berufliches Netzwerk: Ein gut ausgeleuchtetes Porträt von vorn mit ruhigem Hintergrund wirkt am besten. Ein schlichter weißer oder sanft farbiger Hintergrund sieht im Kreis sauber aus.',
  'tiktok': 'TikTok zeigt das Profilbild in einem kleinen Kreis auf jedem Video. Starker Kontrast zwischen Ihnen und dem Hintergrund hilft, im Feed aufzufallen.',
  'youtube': 'YouTube zeigt das Kanalsymbol als Kreis unter jedem Video und in Kommentaren. Ein markantes Logo oder ein enger Gesichtsausschnitt mit einfarbigem Hintergrund ist klein am besten lesbar.',
 },
 'es': {
  'instagram': 'Instagram muestra tu foto a unos 110 px en el feed y 150 px en el perfil, y vuelve a comprimir cada subida. Las caras que llenan casi todo el círculo se reconocen a ese tamaño; los fondos cargados se convierten en ruido.',
  'whatsapp': 'WhatsApp siempre recorta en círculo, así que las fotos de grupo o paisajes pierden los lados. “Encajar foto entera” reduce la imagen y rellena el espacio con una copia desenfocada o un color, para que no se corte nada.',
  'x': 'X muestra la foto de perfil como un círculo junto a cada publicación, a menudo de menos de 50 px. Usa un recorte cercano de tu cara o un logo sencillo; el texto fino no se lee.',
  'linkedin': 'LinkedIn es una red profesional: una foto de cara y hombros, de frente y bien iluminada, con fondo tranquilo funciona mejor. Un fondo blanco liso o de color suave queda limpio en el círculo.',
  'tiktok': 'TikTok muestra la foto de perfil en un pequeño círculo en cada vídeo. Un buen contraste entre tú y el fondo ayuda a destacar en el feed.',
  'youtube': 'YouTube muestra el icono del canal como un círculo bajo cada vídeo y en los comentarios. Un logo marcado o un primer plano con fondo liso se ve mejor en tamaño pequeño.',
 },
 'fr': {
  'instagram': 'Instagram affiche votre photo à environ 110 px dans le fil et 150 px sur le profil, et recompresse chaque envoi. Un visage qui remplit bien le cercle reste reconnaissable à cette taille ; un fond chargé devient du bruit.',
  'whatsapp': 'WhatsApp recadre toujours en cercle : les photos de groupe ou de paysage perdent leurs côtés. « Photo entière » réduit l’image et remplit l’espace avec une copie floue ou une couleur, rien n’est coupé.',
  'x': 'X affiche la photo de profil en cercle à côté de chaque post, souvent à moins de 50 px. Cadrez serré sur votre visage ou utilisez un logo simple ; un texte fin ne sera pas lisible.',
  'linkedin': 'LinkedIn est un réseau professionnel : un portrait de face, bien éclairé, avec un fond calme fonctionne le mieux. Un fond blanc uni ou de couleur douce rend bien dans le cercle.',
  'tiktok': 'TikTok affiche la photo de profil dans un petit cercle sur chaque vidéo. Un fort contraste entre vous et le fond aide à se démarquer dans le fil.',
  'youtube': 'YouTube affiche l’icône de chaîne en cercle sous chaque vidéo et dans les commentaires. Un logo marqué ou un visage cadré serré sur fond uni se lit le mieux en petit.',
 },
 'pt': {
  'instagram': 'O Instagram mostra sua foto com cerca de 110 px no feed e 150 px no perfil, e recomprime cada envio. Rostos que ocupam quase todo o círculo continuam reconhecíveis nesse tamanho; fundos poluídos viram ruído.',
  'whatsapp': 'O WhatsApp sempre corta em círculo, então fotos de grupo ou paisagens perdem as laterais. “Caber foto inteira” reduz a imagem e preenche o espaço com uma cópia desfocada ou uma cor, sem cortar nada.',
  'x': 'O X mostra a foto de perfil em círculo ao lado de cada post, muitas vezes com menos de 50 px. Use um recorte próximo do rosto ou um logo simples; texto fino não fica legível.',
  'linkedin': 'O LinkedIn é uma rede profissional: uma foto de rosto e ombros, de frente, bem iluminada e com fundo calmo funciona melhor. Um fundo branco liso ou de cor suave fica limpo no círculo.',
  'tiktok': 'O TikTok mostra a foto de perfil num círculo pequeno em cada vídeo. Um bom contraste entre você e o fundo ajuda a se destacar no feed.',
  'youtube': 'O YouTube mostra o ícone do canal em círculo abaixo de cada vídeo e nos comentários. Um logo marcante ou um rosto em close com fundo liso fica melhor em tamanho pequeno.',
 },
}

SIZE_NOTE = {
 'en': {'instagram': 'stores profile photos at 320 × 320 pixels and shows them as a circle', 'whatsapp': 'does not publish an official size; a sharp square of at least 500 × 500 pixels works well, and the photo is shown as a circle', 'x': 'recommends 400 × 400 pixels and shows a circle', 'linkedin': 'recommends 400 × 400 pixels and shows a circle', 'tiktok': 'recommends at least 200 × 200 pixels and shows a circle', 'youtube': 'recommends 800 × 800 pixels and shows a circle'},
 'tr': {'instagram': 'profil fotoğraflarını 320 × 320 piksel olarak saklar ve daire şeklinde gösterir', 'whatsapp': 'resmî bir boyut açıklamaz; en az 500 × 500 piksellik keskin bir kare iyi sonuç verir ve fotoğraf daire şeklinde gösterilir', 'x': '400 × 400 piksel önerir ve daire şeklinde gösterir', 'linkedin': '400 × 400 piksel önerir ve daire şeklinde gösterir', 'tiktok': 'en az 200 × 200 piksel önerir ve daire şeklinde gösterir', 'youtube': '800 × 800 piksel önerir ve daire şeklinde gösterir'},
 'de': {'instagram': 'speichert Profilbilder mit 320 × 320 Pixeln und zeigt sie als Kreis', 'whatsapp': 'nennt keine offizielle Größe; ein scharfes Quadrat ab 500 × 500 Pixeln funktioniert gut, angezeigt wird ein Kreis', 'x': 'empfiehlt 400 × 400 Pixel und zeigt einen Kreis', 'linkedin': 'empfiehlt 400 × 400 Pixel und zeigt einen Kreis', 'tiktok': 'empfiehlt mindestens 200 × 200 Pixel und zeigt einen Kreis', 'youtube': 'empfiehlt 800 × 800 Pixel und zeigt einen Kreis'},
 'es': {'instagram': 'guarda las fotos de perfil a 320 × 320 píxeles y las muestra en círculo', 'whatsapp': 'no publica un tamaño oficial; un cuadrado nítido de al menos 500 × 500 píxeles funciona bien y se muestra en círculo', 'x': 'recomienda 400 × 400 píxeles y muestra un círculo', 'linkedin': 'recomienda 400 × 400 píxeles y muestra un círculo', 'tiktok': 'recomienda al menos 200 × 200 píxeles y muestra un círculo', 'youtube': 'recomienda 800 × 800 píxeles y muestra un círculo'},
 'fr': {'instagram': 'stocke les photos de profil en 320 × 320 pixels et les affiche en cercle', 'whatsapp': 'ne publie pas de taille officielle ; un carré net d’au moins 500 × 500 pixels convient, affiché en cercle', 'x': 'recommande 400 × 400 pixels et affiche un cercle', 'linkedin': 'recommande 400 × 400 pixels et affiche un cercle', 'tiktok': 'recommande au moins 200 × 200 pixels et affiche un cercle', 'youtube': 'recommande 800 × 800 pixels et affiche un cercle'},
 'pt': {'instagram': 'guarda fotos de perfil em 320 × 320 pixels e mostra em círculo', 'whatsapp': 'não divulga um tamanho oficial; um quadrado nítido de pelo menos 500 × 500 pixels funciona bem e aparece em círculo', 'x': 'recomenda 400 × 400 pixels e mostra um círculo', 'linkedin': 'recomenda 400 × 400 pixels e mostra um círculo', 'tiktok': 'recomenda pelo menos 200 × 200 pixels e mostra um círculo', 'youtube': 'recomenda 800 × 800 pixels e mostra um círculo'},
}


def platform_page(lang, p):
    n = NAME[p]; o = OUT[p]; sz = SIZE[p]; note = SIZE_NOTE[lang][p]; tip = TIP[lang][p]; slug = SLUGS[lang][p]
    wa = p == 'whatsapp'
    if lang == 'en':
        title = 'WhatsApp Profile Picture Without Cropping – Fit the Whole Photo' if wa else f'{n} Profile Picture Size – Crop & Resize for Free'
        h1 = 'Fit Your Whole Photo as a WhatsApp Profile Picture' if wa else f'{n} Profile Picture Maker'
        desc = ('Make your whole photo fit as a WhatsApp profile picture without cropping, with a blurred or coloured background. Free, in your browser, no upload.' if wa
                else f'Crop and resize your photo to the right {n} profile picture size ({sz}) with a live circle preview. Free, sharp, and nothing is uploaded.')
        lead = ('WhatsApp cuts your profile picture into a circle. Keep the entire photo, add a blurred background behind it and download a square that fits perfectly.' if wa
                else f'Position your face in the circle exactly as {n} will show it, see how it looks at small sizes, and download a sharp square ready to upload.')
        sec = [
          dict(h2=f'How to make a {n} profile picture', ol=['**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos work.',
             ('**Tap “Fit whole photo”** to keep the entire picture, then choose a blurred or coloured background.' if wa else '**Drag and zoom** until your face sits in the middle of the circle.'),
             f'**Download** the {o} × {o} JPG, or tap “Save to Photos” on your phone, then upload it in {n}.']),
          dict(h2=f'{n} profile picture size', p=[f'{n} {note}. This tool exports a sharper {o} × {o} pixel square in high-quality JPG, so {n} scales it down from a clean source instead of enlarging a small or badly cropped picture.']),
          dict(h2='Tips for a clear profile picture', p=[tip]),
        ]
        faq = [dict(q=f'What size should a {n} profile picture be?', a=f'{n} {note}. Upload a square image; this tool gives you {o} × {o} pixels.'),
               dict(q=f'Why does my {n} profile picture look blurry?', a='Platforms shrink and re-compress profile photos. Starting from a sharp, square, correctly cropped photo gives the best result; very small or heavily zoomed photos lose detail.'),
               dict(q='Is my photo uploaded?', a='No. The photo is edited in your browser and never leaves your device.')]
    elif lang == 'tr':
        title = 'WhatsApp Profil Fotoğrafı Tam Sığdırma – Kırpmadan Koyma' if wa else f'{n} Profil Fotoğrafı Boyutu – Ücretsiz Kırpma ve Boyutlandırma'
        h1 = 'WhatsApp Profil Fotoğrafını Tam Sığdırma' if wa else f'{n} Profil Fotoğrafı Hazırlama'
        desc = ('Fotoğrafınızın tamamını kırpmadan WhatsApp profil fotoğrafı yapın; boşluklar bulanık ya da renkli arka planla dolsun. Ücretsiz, tarayıcıda, yüklemesiz.' if wa
                else f'Fotoğrafınızı {n} profil fotoğrafı boyutuna ({sz}) daire önizlemesiyle kırpın ve boyutlandırın. Ücretsiz, keskin, hiçbir şey yüklenmez.')
        lead = ('WhatsApp profil fotoğrafınızı daire şeklinde keser. Fotoğrafın tamamını koruyun, arkasına bulanık bir arka plan ekleyin ve tam sığan bir kare indirin.' if wa
                else f'Yüzünüzü {n}’ın göstereceği daireye tam yerleştirin, küçük boyutlarda nasıl göründüğünü kontrol edin ve yüklemeye hazır keskin bir kare indirin.')
        sec = [
          dict(h2=f'{n} profil fotoğrafı nasıl hazırlanır?', ol=['**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir.',
             ('**“Tamamını sığdır”a dokunun**, fotoğrafın tamamı kalsın; sonra bulanık ya da renkli bir arka plan seçin.' if wa else '**Sürükleyip yakınlaştırın**, yüzünüz dairenin ortasına gelsin.'),
             f'**{o} × {o} JPG’yi indirin** ya da telefonda “Fotoğraflara kaydet”e dokunun, sonra {n}’a yükleyin.']),
          dict(h2=f'{n} profil fotoğrafı boyutu', p=[f'{n} {note}. Bu araç {o} × {o} piksellik daha keskin bir kareyi yüksek kaliteli JPG olarak verir; böylece {n} küçük ya da kötü kırpılmış bir resmi büyütmek yerine temiz bir kaynaktan küçültür.']),
          dict(h2='Net bir profil fotoğrafı için ipuçları', p=[tip]),
        ]
        faq = [dict(q=f'{n} profil fotoğrafı kaç piksel olmalı?', a=f'{n} {note}. Kare bir görsel yükleyin; bu araç size {o} × {o} piksel verir.'),
               dict(q=f'{n} profil fotoğrafım neden bulanık görünüyor?', a='Platformlar profil fotoğraflarını küçültür ve yeniden sıkıştırır. Keskin, kare ve doğru kırpılmış bir fotoğrafla başlamak en iyi sonucu verir; çok küçük ya da aşırı yakınlaştırılmış fotoğraflar ayrıntı kaybeder.'),
               dict(q='Fotoğrafım yükleniyor mu?', a='Hayır. Fotoğraf tarayıcınızda düzenlenir, cihazınızdan çıkmaz.')]
        if wa:
            faq.insert(0, dict(q='WhatsApp profil fotoğrafı kırpılmadan nasıl konur?', a='WhatsApp her zaman kare ve daire şeklinde kırpar. Fotoğrafı bu araçta “Tamamını sığdır” ile kareye sığdırıp boşlukları bulanık arka planla doldurursanız, WhatsApp kırptığında fotoğrafınızın tamamı görünür kalır.'))
    elif lang == 'de':
        title = 'WhatsApp-Profilbild ohne Zuschneiden – ganzes Foto einpassen' if wa else f'{n}-Profilbild Größe – kostenlos zuschneiden und anpassen'
        h1 = 'Ganzes Foto als WhatsApp-Profilbild' if wa else f'{n}-Profilbild erstellen'
        desc = ('Machen Sie Ihr ganzes Foto ohne Zuschneiden zum WhatsApp-Profilbild, mit unscharfem oder farbigem Hintergrund. Kostenlos, im Browser, ohne Upload.' if wa
                else f'Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige {n}-Profilbildgröße ({sz}) zu. Kostenlos, scharf, ohne Upload.')
        lead = ('WhatsApp schneidet Ihr Profilbild kreisförmig zu. Behalten Sie das ganze Foto, legen Sie einen unscharfen Hintergrund dahinter und laden Sie ein perfekt passendes Quadrat herunter.' if wa
                else f'Platzieren Sie Ihr Gesicht genau so im Kreis, wie {n} es zeigt, prüfen Sie die Wirkung in kleinen Größen und laden Sie ein scharfes Quadrat herunter.')
        sec = [
          dict(h2=f'So erstellen Sie ein {n}-Profilbild', ol=['**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC funktionieren.',
             ('**„Ganzes Foto einpassen“ antippen** und einen unscharfen oder farbigen Hintergrund wählen.' if wa else '**Ziehen und zoomen**, bis Ihr Gesicht in der Kreismitte sitzt.'),
             f'**Das {o} × {o} JPG herunterladen** oder am Handy „In Fotos sichern“ antippen und dann in {n} hochladen.']),
          dict(h2=f'{n}-Profilbildgröße', p=[f'{n} {note}. Dieses Tool exportiert ein schärferes Quadrat mit {o} × {o} Pixeln als hochwertiges JPG, damit {n} aus einer sauberen Quelle verkleinert statt ein kleines Bild zu vergrößern.']),
          dict(h2='Tipps für ein klares Profilbild', p=[tip]),
        ]
        faq = [dict(q=f'Welche Größe sollte ein {n}-Profilbild haben?', a=f'{n} {note}. Laden Sie ein quadratisches Bild hoch; dieses Tool liefert {o} × {o} Pixel.'),
               dict(q=f'Warum sieht mein {n}-Profilbild unscharf aus?', a='Plattformen verkleinern und komprimieren Profilbilder neu. Ein scharfes, quadratisches, richtig zugeschnittenes Foto liefert das beste Ergebnis; sehr kleine oder stark gezoomte Fotos verlieren Details.'),
               dict(q='Wird mein Foto hochgeladen?', a='Nein. Das Foto wird in Ihrem Browser bearbeitet und verlässt Ihr Gerät nicht.')]
    elif lang == 'es':
        title = 'Foto de perfil de WhatsApp sin recortar – encaja la foto entera' if wa else f'Tamaño de foto de perfil de {n} – recorta y ajusta gratis'
        h1 = 'Foto de perfil de WhatsApp sin recortar' if wa else f'Crear foto de perfil para {n}'
        desc = ('Pon tu foto entera como foto de perfil de WhatsApp sin recortarla, con fondo desenfocado o de color. Gratis, en el navegador, sin subir nada.' if wa
                else f'Recorta y ajusta tu foto al tamaño de perfil de {n} ({sz}) con vista previa circular. Gratis, nítida y sin subir nada.')
        lead = ('WhatsApp recorta tu foto de perfil en un círculo. Conserva la foto entera, añade un fondo desenfocado detrás y descarga un cuadrado que encaja perfecto.' if wa
                else f'Coloca tu cara en el círculo tal como la mostrará {n}, comprueba cómo se ve en tamaño pequeño y descarga un cuadrado nítido listo para subir.')
        sec = [
          dict(h2=f'Cómo crear una foto de perfil para {n}', ol=['**Elige una foto.** Funcionan JPG, PNG, WebP y fotos HEIC de iPhone.',
             ('**Toca “Encajar foto entera”** para conservar toda la imagen y elige un fondo desenfocado o de color.' if wa else '**Arrastra y haz zoom** hasta que tu cara quede en el centro del círculo.'),
             f'**Descarga el JPG de {o} × {o}** o toca “Guardar en Fotos” en el móvil y súbelo a {n}.']),
          dict(h2=f'Tamaño de la foto de perfil de {n}', p=[f'{n} {note}. Esta herramienta exporta un cuadrado más nítido de {o} × {o} píxeles en JPG de alta calidad, para que {n} lo reduzca desde una fuente limpia en lugar de ampliar una imagen pequeña.']),
          dict(h2='Consejos para una foto de perfil clara', p=[tip]),
        ]
        faq = [dict(q=f'¿Qué tamaño debe tener la foto de perfil de {n}?', a=f'{n} {note}. Sube una imagen cuadrada; esta herramienta te da {o} × {o} píxeles.'),
               dict(q=f'¿Por qué mi foto de perfil de {n} se ve borrosa?', a='Las plataformas reducen y vuelven a comprimir las fotos de perfil. Partir de una foto nítida, cuadrada y bien recortada da el mejor resultado; las fotos muy pequeñas o con mucho zoom pierden detalle.'),
               dict(q='¿Se sube mi foto?', a='No. La foto se edita en tu navegador y no sale de tu dispositivo.')]
    elif lang == 'fr':
        title = 'Photo de profil WhatsApp sans recadrer – toute la photo' if wa else f'Taille de photo de profil {n} – recadrer et redimensionner gratuitement'
        h1 = 'Photo de profil WhatsApp sans recadrage' if wa else f'Créer une photo de profil {n}'
        desc = ('Mettez toute votre photo en photo de profil WhatsApp sans la recadrer, avec un fond flou ou coloré. Gratuit, dans le navigateur, sans envoi.' if wa
                else f'Recadrez et redimensionnez votre photo à la bonne taille de profil {n} ({sz}) avec un aperçu en cercle. Gratuit, net, sans envoi.')
        lead = ('WhatsApp recadre votre photo de profil en cercle. Gardez toute la photo, ajoutez un fond flou derrière et téléchargez un carré qui s’adapte parfaitement.' if wa
                else f'Placez votre visage dans le cercle tel que {n} l’affichera, vérifiez le rendu en petit et téléchargez un carré net prêt à envoyer.')
        sec = [
          dict(h2=f'Comment créer une photo de profil {n}', ol=['**Choisissez une photo.** JPG, PNG, WebP et HEIC d’iPhone sont acceptés.',
             ('**Touchez « Photo entière »** pour garder toute l’image, puis choisissez un fond flou ou coloré.' if wa else '**Faites glisser et zoomez** jusqu’à ce que votre visage soit au centre du cercle.'),
             f'**Téléchargez le JPG de {o} × {o}** ou touchez « Enregistrer dans Photos » sur téléphone, puis envoyez-le sur {n}.']),
          dict(h2=f'Taille de la photo de profil {n}', p=[f'{n} {note}. Cet outil exporte un carré plus net de {o} × {o} pixels en JPG de haute qualité : {n} le réduit à partir d’une source propre au lieu d’agrandir une petite image.']),
          dict(h2='Conseils pour une photo de profil nette', p=[tip]),
        ]
        faq = [dict(q=f'Quelle taille pour une photo de profil {n} ?', a=f'{n} {note}. Envoyez une image carrée ; cet outil vous donne {o} × {o} pixels.'),
               dict(q=f'Pourquoi ma photo de profil {n} est-elle floue ?', a='Les plateformes réduisent et recompressent les photos de profil. Partir d’une photo nette, carrée et bien cadrée donne le meilleur résultat ; les photos très petites ou très zoomées perdent des détails.'),
               dict(q='Ma photo est-elle envoyée ?', a='Non. La photo est modifiée dans votre navigateur et ne quitte pas votre appareil.')]
    else:
        title = 'Foto de perfil do WhatsApp sem cortar – caber a foto inteira' if wa else f'Tamanho da foto de perfil do {n} – corte e redimensione grátis'
        h1 = 'Foto de perfil do WhatsApp sem cortar' if wa else f'Criar foto de perfil para o {n}'
        desc = ('Coloque a foto inteira como foto de perfil do WhatsApp sem cortar, com fundo desfocado ou colorido. Grátis, no navegador, sem upload.' if wa
                else f'Corte e redimensione sua foto no tamanho de perfil do {n} ({sz}) com prévia em círculo. Grátis, nítida e sem upload.')
        lead = ('O WhatsApp corta sua foto de perfil em círculo. Mantenha a foto inteira, coloque um fundo desfocado atrás e baixe um quadrado que encaixa perfeitamente.' if wa
                else f'Posicione o rosto no círculo do jeito que o {n} vai mostrar, veja como fica em tamanho pequeno e baixe um quadrado nítido pronto para enviar.')
        sec = [
          dict(h2=f'Como criar uma foto de perfil para o {n}', ol=['**Escolha uma foto.** JPG, PNG, WebP e fotos HEIC do iPhone funcionam.',
             ('**Toque em “Caber foto inteira”** para manter a imagem toda e escolha um fundo desfocado ou colorido.' if wa else '**Arraste e dê zoom** até o rosto ficar no centro do círculo.'),
             f'**Baixe o JPG de {o} × {o}** ou toque em “Salvar em Fotos” no celular e envie para o {n}.']),
          dict(h2=f'Tamanho da foto de perfil do {n}', p=[f'O {n} {note}. Esta ferramenta exporta um quadrado mais nítido de {o} × {o} pixels em JPG de alta qualidade, para que o {n} reduza a partir de uma fonte limpa em vez de ampliar uma imagem pequena.']),
          dict(h2='Dicas para uma foto de perfil nítida', p=[tip]),
        ]
        faq = [dict(q=f'Qual o tamanho da foto de perfil do {n}?', a=f'O {n} {note}. Envie uma imagem quadrada; esta ferramenta entrega {o} × {o} pixels.'),
               dict(q=f'Por que minha foto de perfil do {n} fica borrada?', a='As plataformas reduzem e recomprimem as fotos de perfil. Começar de uma foto nítida, quadrada e bem cortada dá o melhor resultado; fotos muito pequenas ou com muito zoom perdem detalhes.'),
               dict(q='Minha foto é enviada?', a='Não. A foto é editada no navegador e não sai do seu aparelho.')]
    card_title = {'en': f'{n} Profile Picture', 'tr': f'{n} Profil Fotoğrafı', 'de': f'{n}-Profilbild', 'es': f'Foto de perfil de {n}', 'fr': f'Photo de profil {n}', 'pt': f'Foto de perfil do {n}'}[lang]
    if wa:
        card_title = {'en': 'WhatsApp Photo Without Cropping', 'tr': 'WhatsApp Fotoğrafı Tam Sığdırma', 'de': 'WhatsApp-Bild ohne Zuschnitt', 'es': 'WhatsApp sin recortar', 'fr': 'WhatsApp sans recadrer', 'pt': 'WhatsApp sem cortar'}[lang]
    return dict(slug=slug, title=title, h1=h1, description=desc, lead=lead, card=dict(icon='🙂', title=card_title, description=desc.split('. ')[0] + '.'), sections=sec, faq=faq)


GENERAL = {
 'en': dict(title='Profile Picture Maker – Crop, Fit & Resize for Instagram, WhatsApp, X', h1='Profile Picture Maker',
  description='Make a sharp profile picture for Instagram, WhatsApp, X, LinkedIn, TikTok or YouTube. Circle preview, fit the whole photo, blurred background. Free, no upload.',
  lead='Crop your photo into a perfect circle, see how it looks at tiny sizes, and export the right size for each platform. Or fit the whole photo with a blurred background so nothing gets cut off.',
  card='Crop and size profile photos for every platform with a circle preview.',
  how=['**Choose a photo** from your phone or computer.', '**Pick the platform** and drag or pinch until your face sits in the circle. Tap “Fit whole photo” to keep everything.', '**Download** the JPG or save it to your phone’s photos, then upload it.'],
  why_h='Why profile photos lose quality', why='Every platform shrinks profile pictures and re-compresses them, and the photo is cut into a circle. If you upload a large, oddly cropped photo, the platform decides what to cut and how to scale it. Starting from a square, well-centred, sharp image gives you control over what people actually see.',
  faq=[('Which sizes does it support?', 'Instagram, WhatsApp, X, LinkedIn, TikTok and YouTube. Each preset exports a square at or above the platform’s recommended size.'),
       ('Can I keep my whole photo without cropping?', 'Yes. “Fit whole photo” shrinks the picture to fit inside the square and fills the rest with a blurred copy or a colour.'),
       ('Is my photo uploaded?', 'No. Everything happens in your browser.')]),
 'tr': dict(title='Profil Fotoğrafı Yapma – Instagram, WhatsApp, X için Kırpma ve Sığdırma', h1='Profil Fotoğrafı Hazırlama',
  description='Instagram, WhatsApp, X, LinkedIn, TikTok ve YouTube için keskin bir profil fotoğrafı hazırlayın. Daire önizlemesi, tamamını sığdırma, bulanık arka plan. Ücretsiz, yüklemesiz.',
  lead='Fotoğrafınızı kusursuz bir daireye kırpın, çok küçük boyutlarda nasıl göründüğünü görün ve her platform için doğru boyutta indirin. Ya da fotoğrafın tamamını bulanık bir arka planla sığdırın, hiçbir yer kesilmesin.',
  card='Her platform için profil fotoğrafını daire önizlemesiyle kırpın ve boyutlandırın.',
  how=['**Telefonunuzdan ya da bilgisayarınızdan bir fotoğraf seçin.**', '**Platformu seçin** ve yüzünüz daireye gelene kadar sürükleyin ya da iki parmakla yakınlaştırın. Her şeyi korumak için “Tamamını sığdır”a dokunun.', '**JPG’yi indirin** ya da telefonunuzun fotoğraflarına kaydedin, sonra yükleyin.'],
  why_h='Profil fotoğrafları neden kalite kaybeder?', why='Her platform profil fotoğraflarını küçültür, yeniden sıkıştırır ve daire şeklinde keser. Büyük ve rastgele kırpılmış bir fotoğraf yüklerseniz neyin kesileceğine ve nasıl ölçekleneceğine platform karar verir. Kare, iyi ortalanmış ve keskin bir görselle başlamak, insanların gerçekte ne göreceğini sizin kontrolünüze bırakır.',
  faq=[('Hangi boyutları destekliyor?', 'Instagram, WhatsApp, X, LinkedIn, TikTok ve YouTube. Her ayar, platformun önerdiği boyutta ya da daha büyük bir kare verir.'),
       ('Fotoğrafımın tamamını kırpmadan koyabilir miyim?', 'Evet. “Tamamını sığdır” fotoğrafı kareye sığacak şekilde küçültür, kalan alanı bulanık bir kopyayla ya da bir renkle doldurur.'),
       ('Fotoğrafım yükleniyor mu?', 'Hayır. Her şey tarayıcınızda gerçekleşir.')]),
 'de': dict(title='Profilbild erstellen – zuschneiden & einpassen für Instagram, WhatsApp, X', h1='Profilbild erstellen',
  description='Erstellen Sie ein scharfes Profilbild für Instagram, WhatsApp, X, LinkedIn, TikTok oder YouTube. Kreisvorschau, ganzes Foto einpassen, unscharfer Hintergrund. Kostenlos, ohne Upload.',
  lead='Schneiden Sie Ihr Foto zu einem perfekten Kreis zu, prüfen Sie es in winzigen Größen und exportieren Sie die passende Größe für jede Plattform. Oder passen Sie das ganze Foto mit unscharfem Hintergrund ein.',
  card='Profilbilder für jede Plattform mit Kreisvorschau zuschneiden.',
  how=['**Foto auswählen**, vom Handy oder Computer.', '**Plattform wählen** und ziehen oder zoomen, bis das Gesicht im Kreis sitzt. „Ganzes Foto einpassen“ behält alles.', '**JPG herunterladen** oder in den Fotos sichern und hochladen.'],
  why_h='Warum Profilbilder an Qualität verlieren', why='Jede Plattform verkleinert Profilbilder, komprimiert sie neu und schneidet sie kreisförmig zu. Bei einem großen, zufällig zugeschnittenen Foto entscheidet die Plattform, was wegfällt. Ein quadratisches, gut zentriertes, scharfes Bild gibt Ihnen die Kontrolle.',
  faq=[('Welche Größen werden unterstützt?', 'Instagram, WhatsApp, X, LinkedIn, TikTok und YouTube. Jede Vorgabe exportiert ein Quadrat in oder über der empfohlenen Größe.'),
       ('Kann ich das ganze Foto ohne Zuschnitt verwenden?', 'Ja. „Ganzes Foto einpassen“ verkleinert das Bild ins Quadrat und füllt den Rest mit einer unscharfen Kopie oder einer Farbe.'),
       ('Wird mein Foto hochgeladen?', 'Nein. Alles geschieht in Ihrem Browser.')]),
 'es': dict(title='Crear foto de perfil – recorta y encaja para Instagram, WhatsApp, X', h1='Crear foto de perfil',
  description='Crea una foto de perfil nítida para Instagram, WhatsApp, X, LinkedIn, TikTok o YouTube. Vista circular, encajar la foto entera, fondo desenfocado. Gratis, sin subir nada.',
  lead='Recorta tu foto en un círculo perfecto, mira cómo se ve en tamaños diminutos y exporta el tamaño correcto para cada plataforma. O encaja la foto entera con un fondo desenfocado para no cortar nada.',
  card='Recorta y ajusta fotos de perfil para cada plataforma con vista circular.',
  how=['**Elige una foto** del móvil o del ordenador.', '**Elige la plataforma** y arrastra o pellizca hasta que tu cara quede en el círculo. “Encajar foto entera” conserva todo.', '**Descarga** el JPG o guárdalo en las fotos del móvil y súbelo.'],
  why_h='Por qué las fotos de perfil pierden calidad', why='Cada plataforma reduce las fotos de perfil, las vuelve a comprimir y las recorta en círculo. Si subes una foto grande y mal recortada, la plataforma decide qué se corta. Partir de una imagen cuadrada, centrada y nítida te da el control.',
  faq=[('¿Qué tamaños admite?', 'Instagram, WhatsApp, X, LinkedIn, TikTok y YouTube. Cada ajuste exporta un cuadrado igual o mayor al tamaño recomendado.'),
       ('¿Puedo poner la foto entera sin recortar?', 'Sí. “Encajar foto entera” reduce la imagen para que quepa en el cuadrado y rellena el resto con una copia desenfocada o un color.'),
       ('¿Se sube mi foto?', 'No. Todo ocurre en tu navegador.')]),
 'fr': dict(title='Créer une photo de profil – recadrer et ajuster pour Instagram, WhatsApp, X', h1='Créer une photo de profil',
  description='Créez une photo de profil nette pour Instagram, WhatsApp, X, LinkedIn, TikTok ou YouTube. Aperçu en cercle, photo entière, fond flou. Gratuit, sans envoi.',
  lead='Recadrez votre photo en un cercle parfait, vérifiez le rendu en très petit et exportez la bonne taille pour chaque plateforme. Ou gardez toute la photo avec un fond flou pour ne rien couper.',
  card='Recadrez et dimensionnez vos photos de profil pour chaque plateforme.',
  how=['**Choisissez une photo** sur votre téléphone ou ordinateur.', '**Choisissez la plateforme** et faites glisser ou pincez jusqu’à placer votre visage dans le cercle. « Photo entière » garde tout.', '**Téléchargez** le JPG ou enregistrez-le dans vos photos, puis envoyez-le.'],
  why_h='Pourquoi les photos de profil perdent en qualité', why='Chaque plateforme réduit les photos de profil, les recompresse et les recadre en cercle. Avec une grande photo mal cadrée, c’est la plateforme qui décide de ce qui est coupé. Une image carrée, bien centrée et nette vous redonne le contrôle.',
  faq=[('Quelles tailles sont prises en charge ?', 'Instagram, WhatsApp, X, LinkedIn, TikTok et YouTube. Chaque préréglage exporte un carré égal ou supérieur à la taille recommandée.'),
       ('Puis-je garder toute la photo sans recadrer ?', 'Oui. « Photo entière » réduit l’image pour qu’elle tienne dans le carré et remplit le reste avec une copie floue ou une couleur.'),
       ('Ma photo est-elle envoyée ?', 'Non. Tout se passe dans votre navigateur.')]),
 'pt': dict(title='Criar foto de perfil – corte e ajuste para Instagram, WhatsApp, X', h1='Criar foto de perfil',
  description='Crie uma foto de perfil nítida para Instagram, WhatsApp, X, LinkedIn, TikTok ou YouTube. Prévia em círculo, caber a foto inteira, fundo desfocado. Grátis, sem upload.',
  lead='Corte sua foto num círculo perfeito, veja como fica em tamanhos minúsculos e exporte o tamanho certo para cada plataforma. Ou mantenha a foto inteira com fundo desfocado, sem cortar nada.',
  card='Corte e ajuste fotos de perfil para cada plataforma com prévia em círculo.',
  how=['**Escolha uma foto** do celular ou do computador.', '**Escolha a plataforma** e arraste ou faça pinça até o rosto ficar no círculo. “Caber foto inteira” mantém tudo.', '**Baixe** o JPG ou salve nas fotos do celular e envie.'],
  why_h='Por que fotos de perfil perdem qualidade', why='Toda plataforma reduz as fotos de perfil, recomprime e corta em círculo. Se você envia uma foto grande e mal cortada, a plataforma decide o que sai. Começar de uma imagem quadrada, centralizada e nítida deixa o controle com você.',
  faq=[('Quais tamanhos são suportados?', 'Instagram, WhatsApp, X, LinkedIn, TikTok e YouTube. Cada predefinição exporta um quadrado igual ou maior que o tamanho recomendado.'),
       ('Posso colocar a foto inteira sem cortar?', 'Sim. “Caber foto inteira” reduz a imagem para caber no quadrado e preenche o resto com uma cópia desfocada ou uma cor.'),
       ('Minha foto é enviada?', 'Não. Tudo acontece no seu navegador.')]),
}
HOW_H = {'en': 'How to make a profile picture', 'tr': 'Profil fotoğrafı nasıl hazırlanır?', 'de': 'So erstellen Sie ein Profilbild', 'es': 'Cómo crear una foto de perfil', 'fr': 'Comment créer une photo de profil', 'pt': 'Como criar uma foto de perfil'}
CARD = {'en': 'Profile Picture Maker', 'tr': 'Profil Fotoğrafı Hazırlama', 'de': 'Profilbild erstellen', 'es': 'Crear foto de perfil', 'fr': 'Créer une photo de profil', 'pt': 'Criar foto de perfil'}


def general_page(lang):
    g = GENERAL[lang]
    return dict(slug=SLUGS[lang]['pfp'], title=g['title'], h1=g['h1'], description=g['description'], lead=g['lead'],
                card=dict(icon='🙂', title=CARD[lang], description=g['card']),
                sections=[dict(h2=HOW_H[lang], ol=g['how']), dict(h2=g['why_h'], p=[g['why']])],
                faq=[dict(q=q, a=a) for q, a in g['faq']])
