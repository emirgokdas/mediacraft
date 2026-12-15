import type { Dict } from './types';

const fr: Dict = {
  lang: 'fr',
  htmlLang: 'fr',
  nativeName: 'Français',
  whisperLang: 'french',
  meta: {
    homeTitle: 'Outils en ligne gratuits et privés',
    homeDescription: 'Des outils gratuits qui fonctionnent dans votre navigateur. Vos fichiers ne quittent jamais votre appareil. Transcrivez l’audio, créez des sous-titres et plus. Sans inscription.',
  },
  nav: { tools: 'Outils', about: 'À propos', language: 'Langue' , tabs: { home: "Outils", transcribe: "Transcrire", live: "En direct", photo: "Photos" } },
  footer: { about: 'À propos', privacy: 'Confidentialité', terms: 'Conditions', contact: 'Contact' },
  badges: ['🔒 Aucun envoi', '♾️ Sans limite', '💸 100 % gratuit', '🙅 Sans inscription'],
  common: { faq: 'Questions fréquentes', related: 'Autres outils', comingSoon: 'Bientôt', photoTools: "Outils photo" },
  banner: { text: 'Cette page existe aussi en français.', action: 'Passer en français', dismiss: 'Fermer' },
  home: {
    h1: 'Des outils gratuits qui n’envoient jamais vos fichiers',
    lead: 'Chaque outil de {site} fonctionne entièrement dans votre navigateur grâce aux technologies web modernes (WebGPU et WebAssembly). Votre audio, vos vidéos et vos photos restent sur votre appareil : aucun envoi, aucun compte, aucune limite.',
    sections: [
      {
        h2: 'Pourquoi le traitement « sur l’appareil » compte',
        p: ['Les convertisseurs en ligne classiques envoient vos fichiers sur un serveur distant, les traitent là-bas et vous renvoient le résultat. C’est lent pour les gros fichiers, souvent limité par des crédits ou une taille maximale, et une copie de vos données reste sur le serveur d’un inconnu. Nos outils envoient plutôt le code de traitement dans votre navigateur. Vos fichiers sont lus localement et le résultat est créé sur votre propre ordinateur.'],
      },
      {
        h2: 'Comment est-ce gratuit ?',
        p: ['Comme le travail lourd se fait sur votre appareil, faire tourner ces outils ne nous coûte presque rien. Nous couvrons l’hébergement avec quelques publicités, et nous ne vendons jamais vos fichiers – nous ne les voyons même pas.'],
      },
    ],
  },
  upcoming: [],
  tools: {
    audio: {
      slug: 'convertir-audio-en-texte',
      title: 'Convertir un audio en texte gratuitement – privé, sans envoi',
      h1: 'Convertir un audio en texte gratuitement',
      description: 'Transcrivez MP3, WAV, M4A et vidéos en texte avec l’IA Whisper. Gratuit, illimité et privé : tout fonctionne dans votre navigateur, rien n’est envoyé.',
      lead: 'Transformez interviews, cours, mémos vocaux et podcasts en texte avec le modèle Whisper d’OpenAI, exécuté entièrement dans votre navigateur. Sans compte, sans limite, et votre audio ne quitte jamais votre appareil.',
      card: { icon: '🎙️', title: 'Audio en texte', description: 'Transcrivez audio et vidéo avec l’IA Whisper. Gratuit, illimité, sans envoi.' },
      sections: [
        {
          h2: 'Comment convertir un audio en texte',
          ol: [
            '**Choisissez « Importer un fichier »** et déposez votre audio ou vidéo, ou « Enregistrer en direct » pour utiliser votre micro ou une réunion.',
            '**Choisissez la précision et la langue.** « Équilibré » convient à la plupart des enregistrements ; « Précis » et « Optimal » gèrent mieux les accents et le bruit.',
            '**Lancez.** La première fois, le modèle vocal est téléchargé ; ensuite il reste en cache dans votre navigateur.',
            '**Copiez ou téléchargez** le texte, ou passez en SRT/VTT pour des sous-titres. Vous pouvez aussi en faire une liste d’actions, une synthèse pour la direction ou un compte rendu.',
          ],
        },
        {
          h2: 'Pourquoi transcrire dans le navigateur ?',
          p: ['La plupart des services de transcription en ligne envoient votre enregistrement sur leurs serveurs, facturent à la minute ou limitent la version gratuite à quelques minutes. Cet outil fonctionne autrement : le modèle de reconnaissance vocale Whisper est téléchargé dans votre navigateur et s’exécute localement avec WebGPU ou WebAssembly. Réunions confidentielles, dictées médicales ou notes vocales personnelles restent ainsi sur votre machine, et vous pouvez transcrire autant que vous le voulez.'],
        },
        {
          h2: 'Conseils pour une meilleure précision',
          ul: [
            'Si vous connaissez la langue parlée, sélectionnez-la plutôt que « Détection automatique ».',
            'Utilisez « Précis » ou « Optimal » pour les accents, le vocabulaire technique ou les enregistrements bruyants.',
            'Les enregistrements avec une seule personne proche du micro donnent les résultats les plus propres.',
            'Besoin du texte en anglais ? Réglez la sortie sur « Traduire en anglais » : Whisper traduit pendant la transcription.',
          ],
        },
      ],
      faq: [
        { q: 'Ce convertisseur audio en texte est-il vraiment gratuit ?', a: 'Oui. Pas de crédits, pas de limite de minutes, pas d’inscription. La transcription se fait sur votre propre appareil, donc traiter votre fichier ne nous coûte rien ; quelques publicités suffisent à garder l’outil gratuit.' },
        { q: 'Mes fichiers audio sont-ils envoyés sur un serveur ?', a: 'Sur ordinateur, non : le fichier est décodé et transcrit dans votre navigateur, et seul le modèle d’IA est téléchargé une fois depuis un dépôt public. Sur téléphone, le navigateur ne peut pas exécuter le modèle : l’audio est envoyé par courts morceaux à Cloudflare Workers AI, transcrit et non conservé.' },
        { q: 'Quelles langues sont prises en charge ?', a: 'Whisper comprend une centaine de langues, dont le français, l’anglais, l’espagnol, l’allemand, l’italien, le portugais et l’arabe. Laissez « Détection automatique » ou choisissez la langue vous-même pour un peu plus de précision.' },
        { q: 'Quelle durée peut avoir mon enregistrement ?', a: 'Il n’y a pas de limite artificielle. Une heure d’enregistrement passe sans problème sur la plupart des ordinateurs portables. Les fichiers très longs demandent surtout plus de mémoire et de temps ; sur mobile ou sur un vieil ordinateur, commencez par « Rapide » ou « Équilibré ».' },
        { q: 'Pourquoi est-ce lent sur mon ordinateur ?', a: 'La vitesse dépend de votre matériel. Chrome et Edge sur ordinateur peuvent utiliser votre carte graphique (WebGPU), bien plus rapide que le processeur. Sans accélération GPU, « Rapide » est l’option la plus véloce.' },
        { q: 'Quels formats de fichier puis-je utiliser ?', a: 'Tout ce que votre navigateur sait lire : MP3, WAV, M4A, AAC, OGG, OPUS, FLAC, ainsi que la piste audio des vidéos MP4, MOV et WebM. Si un fichier ne passe pas, convertissez-le d’abord en MP3 ou WAV.' },
      ],
    },
    video: {
      slug: 'convertir-video-en-texte',
      title: 'Convertir une vidéo en texte – MP4, MOV et WebM gratuit',
      h1: 'Convertir une vidéo en texte',
      description: 'Convertissez une vidéo en texte gratuitement. Transcrivez vos enregistrements MP4, MOV et WebM avec l’IA Whisper directement dans le navigateur. Sans envoi, sans limite.',
      lead: 'Obtenez la transcription écrite d’enregistrements Zoom, de cours, de webinaires ou de vlogs. Votre vidéo est traitée localement par l’IA Whisper : elle reste privée et sans limite de durée.',
      card: { icon: '🎬', title: 'Vidéo en texte', description: 'Transformez vos vidéos MP4, MOV et WebM en transcription.' },
      sections: [
        {
          h2: 'Comment transcrire une vidéo',
          ol: [
            '**Sélectionnez le fichier vidéo** depuis votre ordinateur ou votre téléphone.',
            '**Choisissez la précision et la langue.** « Équilibré » suffit pour une voix claire ; « Précis » ou « Optimal » pour un son difficile.',
            '**Lancez** et regardez la transcription apparaître au fil du traitement.',
            '**Copiez le texte** ou téléchargez-le en TXT, SRT ou VTT, et créez un résumé si besoin.',
          ],
        },
        {
          h2: 'À quoi servent les transcriptions vidéo',
          ul: [
            '**Notes de réunion :** transformez vos enregistrements Zoom, Teams ou Meet en texte consultable.',
            '**Révisions :** transcrivez des cours enregistrés et parcourez-les au lieu de les revoir.',
            '**Recyclage de contenu :** faites d’une vidéo un article de blog, une newsletter ou des textes pour les réseaux.',
            '**Entretiens de recherche :** transcrivez des entretiens sensibles sans les confier à un tiers.',
          ],
        },
      ],
      faq: [
        { q: 'Puis-je convertir une vidéo MP4 en texte ?', a: 'Oui. Déposez le MP4 dans l’outil ; votre navigateur extrait la piste audio et Whisper la transcrit. Les fichiers MOV, WebM et MKV avec des codecs audio courants fonctionnent aussi.' },
        { q: 'Puis-je transcrire une vidéo YouTube ?', a: 'Cet outil fonctionne avec les fichiers de votre appareil. Si la vidéo vous appartient ou si vous avez le droit de l’utiliser, téléchargez d’abord le fichier puis déposez-le ici.' },
        { q: 'Les gros fichiers vidéo fonctionnent-ils ?', a: 'Oui, mais votre navigateur doit charger tout le fichier en mémoire pour extraire l’audio. Pour des vidéos de plusieurs gigaoctets, exporter d’abord uniquement l’audio (en MP3 par exemple) est plus rapide et plus léger.' },
        { q: 'La transcription est-elle assez précise pour des notes de réunion ?', a: 'Whisper est l’un des modèles ouverts de reconnaissance vocale les plus précis. Pour les réunions à plusieurs, utilisez « Précis » ou « Optimal ». Les noms des intervenants ne sont pas détectés automatiquement.' },
        { q: 'Conservez-vous mes vidéos ?', a: 'Non. Votre vidéo ne nous parvient jamais. Tout le traitement se fait localement dans votre navigateur, et fermer l’onglet efface tout de la mémoire.' },
      ],
    },
    srt: {
      slug: 'generateur-de-sous-titres',
      title: 'Générateur de sous-titres SRT gratuit – sous-titres automatiques',
      h1: 'Générateur de sous-titres SRT gratuit',
      description: 'Générez automatiquement des sous-titres SRT et VTT à partir de n’importe quelle vidéo ou audio avec l’IA Whisper. Gratuit, sans filigrane, sans envoi : dans votre navigateur.',
      lead: 'Créez des sous-titres précis et synchronisés pour YouTube, TikTok, Reels ou votre logiciel de montage. Déposez une vidéo, récupérez un fichier .srt. Sans filigrane, sans inscription, et votre vidéo ne quitte jamais votre ordinateur.',
      card: { icon: '💬', title: 'Générateur de sous-titres', description: 'Créez automatiquement des sous-titres SRT ou VTT pour n’importe quelle vidéo.' },
      sections: [
        {
          h2: 'Comment créer des sous-titres automatiquement',
          ol: [
            '**Ajoutez votre vidéo.** MP4, MOV, WebM et la plupart des formats audio fonctionnent.',
            '**Choisissez la langue.** La langue parlée, ou « Traduire en anglais » pour des sous-titres en anglais.',
            '**Générez.** L’outil écoute l’audio et le découpe en lignes de sous-titres minutées.',
            '**Téléchargez le SRT ou le VTT.** Importez-le sur YouTube ou dans Premiere Pro, DaVinci Resolve, Final Cut ou CapCut.',
          ],
        },
        {
          h2: 'Pourquoi sous-titrer vos vidéos ?',
          p: ['Une grande partie des vidéos sur les réseaux est regardée sans le son : les sous-titres retiennent l’audience. Ils rendent aussi vos contenus accessibles aux personnes sourdes et malentendantes, aident les non-natifs à suivre et offrent aux moteurs de recherche du texte à indexer, ce qui aide vos vidéos à être découvertes.'],
        },
        {
          h2: 'Pour un minutage optimal',
          ul: [
            '« Précis » et « Optimal » produisent des coupures de phrase plus nettes.',
            'La musique de fond peut perturber la reconnaissance vocale. Si vous avez une piste voix séparée, utilisez-la.',
            'Relisez les noms et les marques : la reconnaissance vocale les écrit parfois comme ils se prononcent.',
          ],
        },
      ],
      faq: [
        { q: 'Qu’est-ce qu’un fichier SRT ?', a: 'Le SRT (SubRip Subtitle) est le format de sous-titres le plus répandu : un fichier texte avec des lignes numérotées, chacune avec une heure de début et de fin. YouTube, Vimeo, Premiere Pro, DaVinci Resolve, CapCut et VLC l’acceptent.' },
        { q: 'Quelle différence entre SRT et VTT ?', a: 'Ils sont presque identiques. Le VTT (WebVTT) est utilisé par les lecteurs vidéo HTML5 sur le web, tandis que le SRT est privilégié par les logiciels de montage et la plupart des plateformes. Cet outil génère les deux à partir de la même transcription.' },
        { q: 'Puis-je générer des sous-titres anglais pour une vidéo dans une autre langue ?', a: 'Oui. Réglez la sortie sur « Traduire en anglais ». Whisper écoute la langue d’origine et produit des sous-titres anglais minutés.' },
        { q: 'Ma vidéo est-elle envoyée quelque part ?', a: 'Non. La piste audio est extraite et traitée par votre navigateur. Votre vidéo reste sur votre appareil du début à la fin.' },
        { q: 'Comment ajouter le fichier SRT sur YouTube ?', a: 'Dans YouTube Studio, ouvrez votre vidéo, allez dans Sous-titres, choisissez la langue, cliquez sur « Importer un fichier », sélectionnez « Avec minutage » puis le fichier .srt téléchargé ici.' },
        { q: 'Puis-je modifier les sous-titres avant de les télécharger ?', a: 'La zone de texte affiche le contenu exact du fichier : copiez-le dans n’importe quel éditeur, corrigez noms ou mots et enregistrez-le avec l’extension .srt. La plupart des logiciels de montage permettent aussi de modifier les sous-titres après import.' },
      ],
    },
    live: {
      slug: 'transcription-en-direct',
      title: 'Transcription en direct avec résumé IA – gratuite et privée',
      h1: 'Transcription en direct et résumé IA',
      description: 'Transcrivez votre micro, une réunion Teams ou Zoom ou n’importe quelle appli en temps réel avec Whisper, puis obtenez des actions ou un résumé. Gratuit, privé, dans le navigateur.',
      lead: 'Parlez, ou capturez le son d’un appel Teams, Zoom ou Meet, et la transcription s’affiche au fil de la conversation. À la fin, transformez-la en liste d’actions, compte rendu ou récapitulatif client en un clic. Tout reste sur votre appareil : aucun envoi, aucune inscription.',
      card: { icon: '⚡', title: 'Transcription en direct + IA', description: 'Transcrivez micro, réunions ou applis en temps réel, puis obtenez actions et résumés.' },
      sections: [
        {
          h2: 'Comment transcrire en direct',
          ol: [
            '**Choisissez une source.** Votre micro, le son de tout l’ordinateur (applis comme Teams ou Zoom), un onglet du navigateur, ou le mode réunion qui combine le son de l’ordinateur et votre micro.',
            '**Choisissez la précision et la langue, puis « Démarrer l’enregistrement »** et autorisez l’accès quand le navigateur le demande. Le modèle vocal est téléchargé une fois puis mis en cache.',
            '**Parlez normalement.** Chaque phrase apparaît avec un horodatage peu après la fin. Vous pouvez mettre en pause et reprendre à tout moment.',
            '**Arrêtez et résumez.** Téléchargez la transcription en TXT ou SRT, puis choisissez un format : liste d’actions, synthèse pour la direction ou récapitulatif client.',
          ],
        },
        {
          h2: 'Idéal pour',
          ul: [
            '**Notes de réunion :** capturez un appel Zoom, Meet ou Teams et obtenez à la fin un résumé avec les actions.',
            '**Cours :** suivez en texte et révisez les points clés ensuite.',
            '**Dictée :** rédigez e-mails, notes ou articles à la voix.',
            '**Accessibilité :** sous-titres en direct pour les personnes sourdes et malentendantes.',
            '**Entretiens :** les conversations sensibles restent privées, car rien ne quitte votre ordinateur.',
          ],
        },
        {
          h2: 'Conseils pour une transcription en direct précise',
          ul: [
            'Utilisez un casque-micro ou un micro proche de la personne qui parle, et limitez le bruit de fond.',
            'Choisissez la langue parlée plutôt que « Détection automatique » : les phrases courtes sont mieux reconnues.',
            'De courtes pauses entre les phrases aident l’outil à découper la parole en lignes nettes.',
          ],
        },
      ],
      faq: [
        { q: 'Le son de mon micro est-il envoyé sur un serveur ?', a: 'Non. Le son est capté et transcrit dans votre navigateur par le modèle Whisper. Rien n’est envoyé ni enregistré sur un serveur, et l’audio est supprimé dès que chaque phrase est transformée en texte.' },
        { q: 'Puis-je transcrire un appel Zoom, Teams ou Google Meet ?', a: 'Oui. Choisissez « Réunion en ligne » pour capter les deux côtés de l’appel : quand le navigateur demande quoi partager, choisissez « Écran entier » et activez « Partager aussi l’audio du système ». Cela fonctionne avec les applis Zoom, Teams et Discord sous Windows et ChromeOS. Pour une réunion dans un onglet, vous pouvez aussi choisir « Onglet du navigateur ». Prévenez toujours les autres participants que vous transcrivez.' },
        { q: 'Peut-il écouter le son d’autres applis de mon ordinateur ?', a: 'Oui. « Son de l’ordinateur » capte tout ce que joue votre ordinateur, de Teams et Zoom à Spotify ou un lecteur vidéo. Dans Chrome ou Edge sous Windows, choisissez « Écran entier » et activez « Partager aussi l’audio du système ». Sur macOS, les navigateurs ne peuvent généralement capter que le son d’un onglet.' },
        { q: 'Comment fonctionne le résumé IA ?', a: 'À l’arrêt, vous choisissez un format : liste d’actions, synthèse pour la direction, récapitulatif client, compte rendu, fiches de révision et plus. Dans les versions récentes de Chrome, l’IA intégrée au navigateur peut être utilisée ; sinon un modèle de langage tourne sur votre carte graphique. Dans les deux cas, le texte reste sur votre appareil.' },
        { q: 'À quel point est-ce « en direct » ?', a: 'L’outil repère les pauses naturelles et transcrit chaque phrase juste après, en général en une ou deux secondes sur un ordinateur avec GPU.' },
        { q: 'Y a-t-il une limite de temps ?', a: 'Non. Vous pouvez enregistrer aussi longtemps que vous le souhaitez. Les très longues sessions dépendent surtout de la capacité de votre appareil à suivre ; si un message indique qu’il prend du retard, passez sur « Rapide ».' },
        { q: 'Quels navigateurs sont compatibles ?', a: 'Chrome et Edge sur ordinateur donnent les meilleurs résultats grâce à WebGPU. Firefox et Safari fonctionnent aussi via le processeur, mais plus lentement. La capture du son de l’ordinateur ou d’un onglet est actuellement mieux prise en charge par Chrome et Edge.' },
      ],
    },
    bgremove: {
      "slug": "supprimer-arriere-plan",
      "title": "Supprimer l’arrière-plan d’une image – gratuit, pleine résolution, sans envoi",
      "h1": "Supprimer l’arrière-plan d’une image",
      "description": "Supprimez l’arrière-plan de n’importe quelle photo en quelques secondes grâce à l’IA. Gratuit, pleine résolution, sans filigrane ni envoi : l’image est traitée dans votre navigateur.",
      "lead": "Détourez automatiquement personnes, produits, animaux et objets, puis téléchargez un PNG transparent en pleine résolution. Sans inscription, sans crédits, sans filigrane, et votre photo ne quitte jamais votre appareil.",
      "card": {
        "icon": "🖼️",
        "title": "Supprimer l’arrière-plan",
        "description": "Détourez n’importe quel sujet et obtenez un PNG transparent en pleine résolution."
      },
      "sections": [
        {
          "h2": "Comment supprimer un arrière-plan",
          "ol": [
            "**Choisissez une photo.** JPG, PNG, WebP et photos HEIC d’iPhone sont acceptés. Vous pouvez aussi coller une image avec Ctrl+V.",
            "**Patientez quelques secondes.** Un modèle d’IA repère le sujet principal et le sépare de l’arrière-plan. La première fois, le modèle (environ 45 à 90 Mo) est téléchargé puis mis en cache.",
            "**Choisissez un fond.** Gardez-le transparent ou remplissez-le de blanc ou de la couleur de votre choix. Faites glisser le curseur pour comparer avant et après.",
            "**Téléchargez.** Les résultats transparents sont enregistrés en PNG, les fonds colorés en JPG, en résolution d’origine."
          ]
        },
        {
          "h2": "Ce qu’il fait le mieux",
          "ul": [
            "Photos produits pour boutiques en ligne et marketplaces qui exigent un fond blanc.",
            "Photos de profil, portraits type photo d’identité et photos d’équipe.",
            "Stickers, miniatures, présentations et maquettes.",
            "Animaux, voitures, meubles et la plupart des objets aux contours nets."
          ]
        },
        {
          "h2": "Conseils pour un détourage plus net",
          "p": [
            "Le modèle donne les meilleurs résultats quand le sujet est net et se distingue du fond. Les détails très fins, comme les cheveux qui volent ou le verre transparent, sont les plus difficiles ; un bon éclairage et un fond simple aident. Pour un résultat plus net, partez de la plus grande version de la photo : le masque est mis à l’échelle de l’original, aucune résolution n’est perdue."
          ]
        }
      ],
      "faq": [
        {
          "q": "Est-ce vraiment gratuit ? Y a-t-il un filigrane ?",
          "a": "Oui, c’est entièrement gratuit, sans filigrane, sans inscription et sans limite d’images. Le traitement se fait sur votre propre appareil, c’est pourquoi nous n’avons rien à facturer."
        },
        {
          "q": "Ma photo est-elle envoyée sur un serveur ?",
          "a": "Non. Le modèle d’IA est téléchargé dans votre navigateur et l’image est traitée localement. Votre photo n’est jamais envoyée ni à nous ni à personne."
        },
        {
          "q": "Quelle est la résolution du résultat ?",
          "a": "La même que votre photo d’origine. Beaucoup d’outils gratuits réduisent l’image si vous ne payez pas ; ici, le téléchargement est toujours en pleine résolution."
        },
        {
          "q": "Pourquoi la première image est-elle plus lente ?",
          "a": "La première fois, votre navigateur télécharge le modèle et le garde en cache. Ensuite, chaque nouvelle image ne prend que quelques secondes, même hors ligne."
        },
        {
          "q": "Est-ce que ça marche sur téléphone ?",
          "a": "Oui, dans les navigateurs mobiles récents. Sur téléphone, le modèle tourne sur le processeur et peut donc prendre un peu plus de temps que sur un ordinateur équipé d’une carte graphique."
        },
        {
          "q": "Quel modèle d’IA est utilisé ?",
          "a": "Nous utilisons ORMBG, un modèle ouvert de suppression d’arrière-plan sous licence Apache 2.0, exécuté avec ONNX Runtime dans votre navigateur."
        }
      ]
    },
    metadata: {
      "slug": "supprimer-metadonnees-photo",
      "title": "Supprimer les données EXIF et la position GPS des photos – gratuit, sans envoi",
      "h1": "Supprimer les métadonnées des photos (EXIF, GPS)",
      "description": "Affichez et supprimez les données EXIF cachées de vos photos : position GPS, appareil, date, logiciel et plus. Sans perte, gratuit et privé : rien n’est envoyé.",
      "lead": "Chaque photo contient des informations cachées : où elle a été prise, avec quel téléphone, quand, et avec quelles applis elle a été retouchée. Voyez exactement ce qu’elle contient et supprimez-le avant de la partager, sans perdre un seul pixel de qualité.",
      "card": {
        "icon": "📍",
        "title": "Supprimer les métadonnées",
        "description": "Effacez la position GPS et les données EXIF de vos photos avant de les partager."
      },
      "sections": [
        {
          "h2": "Comment supprimer les données EXIF",
          "ol": [
            "**Ajoutez vos photos.** Sélectionnez ou glissez un ou plusieurs fichiers JPG, PNG, WebP ou HEIC.",
            "**Vérifiez ce qui a été trouvé.** Chaque photo affiche les informations cachées qu’elle contient, la position GPS étant mise en évidence.",
            "**Téléchargez les copies nettoyées.** Une par une ou toutes ensemble dans un fichier ZIP."
          ]
        },
        {
          "h2": "Ce qui est supprimé, ce qui est conservé",
          "p": [
            "L’outil supprime les données EXIF (appareil, réglages, date et position GPS), les blocs XMP et IPTC (historique de retouche, logiciel, auteur et mots-clés), les commentaires intégrés et les images supplémentaires que les téléphones cachent dans le fichier. Les données de l’image sont copiées octet par octet : les photos JPG ne sont **pas recompressées** et restent identiques. Deux éléments sont volontairement conservés : le profil colorimétrique, pour des couleurs justes, et l’orientation, pour que la photo ne s’affiche pas de travers."
          ]
        },
        {
          "h2": "Pourquoi c’est important",
          "ul": [
            "**Position :** une photo prise chez vous peut révéler votre adresse à quiconque la télécharge.",
            "**Habitudes :** dates et heures indiquent quand vous êtes à un endroit précis.",
            "**Appareil :** le modèle de téléphone et des informations similaires peuvent relier des photos à vous.",
            "Beaucoup de sites suppriment les métadonnées à l’envoi, mais les e-mails, liens cloud, sites d’annonces et messages envoyés comme « fichier » ou « document » les conservent souvent."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que sont les données EXIF ?",
          "a": "Les données EXIF sont des informations qu’un appareil photo ou un téléphone écrit dans le fichier : modèle d’appareil, objectif, vitesse d’obturation, date et heure, et souvent les coordonnées GPS exactes de la prise de vue."
        },
        {
          "q": "Supprimer les métadonnées réduit-il la qualité ?",
          "a": "Non. Pour les JPG, PNG et WebP, l’outil retire seulement les blocs d’information et laisse les données d’image intactes : aucune perte de qualité. Les photos HEIC sont converties en JPG de haute qualité, ce qui supprime aussi toutes les métadonnées."
        },
        {
          "q": "Mes photos sont-elles envoyées ?",
          "a": "Non. Tout se passe dans votre navigateur. Les photos sont lues et nettoyées sur votre appareil et ne sont jamais envoyées à un serveur."
        },
        {
          "q": "WhatsApp ou Instagram suppriment-ils la position ?",
          "a": "La plupart des réseaux sociaux suppriment les métadonnées à la publication. Mais quand vous envoyez une photo comme fichier ou document, par e-mail, via un lien cloud ou sur de nombreux sites d’annonces, le fichier original et ses métadonnées sont généralement partagés."
        },
        {
          "q": "Comment empêcher mon téléphone d’ajouter la position aux photos ?",
          "a": "Sur iPhone, allez dans Réglages → Confidentialité et sécurité → Service de localisation → Appareil photo et choisissez « Jamais ». Sur Android, ouvrez les réglages de l’appli Appareil photo et désactivez « Tags de localisation » ou « Enregistrer la position »."
        }
      ]
    },
    heic: {
      "slug": "heic-en-jpg",
      "title": "Convertir HEIC en JPG – gratuit, par lots, sans envoi",
      "h1": "Convertir HEIC en JPG",
      "description": "Convertissez les photos HEIC d’iPhone en JPG, PNG ou WebP dans votre navigateur. Conversion par lots, qualité réglable, gratuit et privé : vos photos ne sont jamais envoyées.",
      "lead": "Les photos d’iPhone sont enregistrées en HEIC, un format que beaucoup de logiciels Windows, de sites et de formulaires refusent. Convertissez-les en JPG par lots, directement dans votre navigateur. Sans envoi, sans limite, sans inscription.",
      "card": {
        "icon": "📱",
        "title": "HEIC en JPG",
        "description": "Convertissez des photos HEIC d’iPhone en JPG ou PNG par lots, sans envoi."
      },
      "sections": [
        {
          "h2": "Comment convertir HEIC en JPG",
          "ol": [
            "**Sélectionnez vos fichiers HEIC.** Autant que vous voulez, ou glissez-les directement.",
            "**Choisissez le format et la qualité.** Le JPG à 90 % offre un bon équilibre entre taille et qualité. Le PNG est sans perte mais plus lourd.",
            "**Téléchargez.** Enregistrez chaque photo ou téléchargez-les toutes dans un seul fichier ZIP."
          ]
        },
        {
          "h2": "Qu’est-ce que le HEIC ?",
          "p": [
            "Le HEIC (High Efficiency Image Container) est le format photo par défaut de l’iPhone depuis iOS 11. Il stocke les photos avec une qualité comparable, pour environ la moitié de la taille d’un JPG. L’inconvénient est la compatibilité : d’anciennes versions de Windows, de nombreux formulaires web, des services d’impression et certaines applis de retouche ne savent pas ouvrir le HEIC. Le JPG fonctionne partout."
          ]
        },
        {
          "h2": "Un plus pour la confidentialité",
          "p": [
            "Les photos converties ne conservent pas les données EXIF d’origine : la position GPS et les informations de l’appareil de vos photos iPhone ne sont pas reprises dans le JPG. Pour voir ce que contient une photo, utilisez notre outil de [suppression des métadonnées](/fr/supprimer-metadonnees-photo/)."
          ]
        }
      ],
      "faq": [
        {
          "q": "Le convertisseur HEIC en JPG est-il gratuit ?",
          "a": "Oui, gratuit, sans limite de photos et sans filigrane."
        },
        {
          "q": "Mes photos sont-elles envoyées ?",
          "a": "Non. La conversion s’exécute dans votre navigateur grâce à une version WebAssembly du décodeur libheif. Vos photos ne quittent jamais votre appareil."
        },
        {
          "q": "Vais-je perdre en qualité ?",
          "a": "Le JPG est un format compressé, mais à 90–100 % de qualité la différence ne se voit pas. Si vous voulez un résultat sans perte, choisissez PNG."
        },
        {
          "q": "Puis-je convertir beaucoup de photos à la fois ?",
          "a": "Oui. Sélectionnez autant de fichiers HEIC que vous voulez ; ils sont convertis l’un après l’autre et vous pouvez tous les télécharger dans un ZIP."
        },
        {
          "q": "Comment faire pour que mon iPhone enregistre en JPG ?",
          "a": "Allez dans Réglages → Appareil photo → Formats et choisissez « Le plus compatible ». Les nouvelles photos seront alors enregistrées en JPG au lieu de HEIC."
        }
      ]
    },
    whatsapp: {
      "slug": "message-vocal-whatsapp-en-texte",
      "title": "Convertir un message vocal WhatsApp en texte – gratuit et privé",
      "h1": "Convertir les messages vocaux WhatsApp en texte",
      "description": "Transformez les messages vocaux WhatsApp (.opus) en texte en quelques secondes. Gratuit, sans inscription ; sur ordinateur, l’audio ne quitte jamais votre appareil. 99 langues.",
      "lead": "Un long message vocal que vous ne pouvez pas écouter maintenant ? Enregistrez-le depuis WhatsApp, ouvrez-le ici et lisez-le comme un texte. Fonctionne avec .opus, .ogg, .m4a et .mp3, dans 99 langues.",
      "card": {
        "icon": "💬",
        "title": "Vocal WhatsApp en texte",
        "description": "Lisez les messages vocaux WhatsApp au lieu de les écouter."
      },
      "sections": [
        {
          "h2": "Comment enregistrer un message vocal WhatsApp",
          "ol": [
            "**Android :** appuyez longuement sur le message vocal, touchez **Partager** (ou ⋮ → Partager) et choisissez **Enregistrer dans Fichiers** ou Google Drive. Les vocaux se trouvent aussi dans le dossier *WhatsApp/Media/WhatsApp Voice Notes*.",
            "**iPhone :** appuyez longuement sur le message vocal, touchez **Transférer**, puis l’icône de partage en bas et choisissez **Enregistrer dans Fichiers**.",
            "**WhatsApp Web / Bureau :** survolez le message, ouvrez le menu et choisissez **Télécharger**."
          ]
        },
        {
          "h2": "Comment le convertir en texte",
          "ol": [
            "**Choisissez le fichier** enregistré. Les vocaux WhatsApp se terminent généralement par .opus.",
            "**Vérifiez la langue.** Elle correspond à la langue de la page ; pour une conversation mixte, choisissez « Détecter automatiquement ».",
            "**Lisez, copiez ou partagez** le texte, ou obtenez un résumé d’un long message."
          ]
        },
        {
          "h2": "La confidentialité d’abord",
          "p": [
            "Les messages vocaux sont souvent personnels. Sur ordinateur, le modèle vocal tourne entièrement dans votre navigateur et l’enregistrement n’est jamais envoyé. Sur téléphone, où le navigateur ne peut pas exécuter le modèle, l’audio est envoyé par courts morceaux à Cloudflare Workers AI, transcrit et non conservé."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quels formats sont pris en charge ?",
          "a": "Les vocaux WhatsApp (.opus et .ogg), ainsi que .m4a, .mp3, .wav et la plupart des fichiers audio et vidéo."
        },
        {
          "q": "Est-ce gratuit ?",
          "a": "Oui. Sans inscription, sans filigrane et sans limite de messages."
        },
        {
          "q": "Fonctionne-t-il pour l’arabe, le turc ou d’autres langues ?",
          "a": "Oui. Le modèle Whisper comprend 99 langues. Vous pouvez aussi traduire le message en anglais."
        },
        {
          "q": "WhatsApp n’a-t-il pas sa propre transcription ?",
          "a": "WhatsApp propose des transcriptions pour certaines langues et certains appareils. Si votre langue ou votre téléphone n’est pas pris en charge, ou si vous voulez copier, garder ou résumer le texte, cet outil fonctionne avec tous les vocaux."
        }
      ]
    },
    mp3: {
      "slug": "mp3-en-texte",
      "title": "Convertir un MP3 en texte – gratuit, précis, sans envoi",
      "h1": "Convertir un MP3 en texte",
      "description": "Transcrivez des fichiers MP3 en texte avec le modèle Whisper d’OpenAI. Gratuit, 99 langues, export TXT, SRT et VTT. Fonctionne dans votre navigateur.",
      "lead": "Transformez enregistrements MP3, podcasts et interviews en texte modifiable. La transcription garde les horodatages : vous pouvez aussi l’exporter en sous-titres SRT ou VTT.",
      "card": {
        "icon": "🎵",
        "title": "MP3 en texte",
        "description": "Transcrivez enregistrements MP3 et podcasts en texte modifiable."
      },
      "sections": [
        {
          "h2": "Comment convertir un MP3 en texte",
          "ol": [
            "**Choisissez votre fichier MP3.** Les longs fichiers ne posent pas de problème : l’audio est lu par morceaux.",
            "**Choisissez le modèle et la langue.** Sur un ordinateur avec carte graphique, le modèle le plus précis est choisi automatiquement.",
            "**Téléchargez le résultat** en texte, SRT ou VTT, ou créez un résumé."
          ]
        },
        {
          "h2": "Conseils pour plus de précision",
          "ul": [
            "Indiquez la langue parlée au lieu de la détection automatique si vous la connaissez.",
            "Un seul locuteur proche du micro donne le résultat le plus propre.",
            "La musique de fond et plusieurs personnes parlant en même temps réduisent la précision."
          ]
        },
        {
          "h2": "Pourquoi ne pas l’envoyer ailleurs ?",
          "p": [
            "La plupart des convertisseurs MP3 envoient votre fichier sur un serveur et limitent la durée si vous ne payez pas. Ici, sur ordinateur, le modèle vocal tourne dans votre navigateur : pas d’envoi et pas de limite de durée."
          ]
        }
      ],
      "faq": [
        {
          "q": "Y a-t-il une limite de taille ou de durée ?",
          "a": "Pas de limite fixe. Les longs enregistrements prennent simplement plus de temps ; une heure d’audio prend en général quelques minutes sur un ordinateur avec carte graphique."
        },
        {
          "q": "Puis-je obtenir des sous-titres à partir d’un MP3 ?",
          "a": "Oui. Chaque ligne est horodatée : vous pouvez télécharger la transcription en SRT ou VTT."
        },
        {
          "q": "Quels autres formats fonctionnent ?",
          "a": "En plus du MP3 : WAV, M4A, AAC, OGG, OPUS, FLAC et les vidéos MP4 ou MOV."
        },
        {
          "q": "Est-ce gratuit ?",
          "a": "Oui, entièrement gratuit et sans inscription."
        }
      ]
    },
    meeting: {
      "slug": "transcription-reunion",
      "title": "Transcription de réunion et résumé – gratuit, sans bot",
      "h1": "Transcrire une réunion et obtenir un résumé",
      "description": "Enregistrez une réunion en direct ou importez l’enregistrement et obtenez transcription, liste d’actions et résumé. Pour Zoom, Teams et Google Meet. Aucun bot dans l’appel.",
      "lead": "Capturez la réunion en direct depuis le micro ou l’appli de visioconférence, ou importez l’enregistrement, et obtenez la transcription avec une liste d’actions et un résumé à partager.",
      "card": {
        "icon": "👥",
        "title": "Transcription de réunion",
        "description": "Transcrivez vos réunions et transformez-les en actions et résumés."
      },
      "sections": [
        {
          "h2": "Deux façons de l’utiliser",
          "ul": [
            "**En direct :** choisissez « Enregistrer en direct », puis partagez votre micro ou l’onglet ou l’appli de la réunion avec le son. Le texte s’affiche pendant que l’on parle.",
            "**À partir d’un enregistrement :** importez le fichier enregistré par Zoom, Teams ou Google Meet (MP4 ou M4A) et obtenez la transcription en quelques minutes."
          ]
        },
        {
          "h2": "De la transcription au compte rendu",
          "p": [
            "Après la transcription, choisissez un style de résumé : **liste d’actions** avec responsables et échéances, **synthèse pour la direction**, **compte rendu** ou message prêt à envoyer au client. Le résumé reprend les noms et dates réellement cités."
          ]
        },
        {
          "h2": "Aucun bot dans votre réunion",
          "p": [
            "Beaucoup d’assistants de réunion rejoignent votre appel comme participant et stockent l’enregistrement sur leurs serveurs. Ici, personne ne rejoint : l’audio est capturé par votre propre navigateur et, sur ordinateur, transcrit sur votre propre appareil."
          ]
        }
      ],
      "faq": [
        {
          "q": "Est-ce compatible avec Zoom, Teams et Google Meet ?",
          "a": "Oui. Pour le direct, partagez l’onglet ou l’appli de la réunion avec le son. Pour les enregistrements, importez le fichier MP4 ou M4A enregistré par l’appli."
        },
        {
          "q": "Sait-il qui parle ?",
          "a": "Pas encore. La transcription est un texte continu horodaté ; le résumé reprend tout de même les noms cités."
        },
        {
          "q": "Dois-je prévenir les participants ?",
          "a": "Oui. Prévenez toujours avant d’enregistrer ou de transcrire une réunion ; c’est souvent une obligation légale."
        },
        {
          "q": "Est-ce gratuit ?",
          "a": "Oui, sans inscription et sans limite de durée."
        }
      ]
    },
    lecture: {
      "slug": "transcrire-cours",
      "title": "Transcrire un cours – transformez vos cours en notes gratuitement",
      "h1": "Transcrire des cours en notes",
      "description": "Transcrivez des enregistrements de cours ou enregistrez un cours en direct, puis obtenez un résumé et des notes de révision. Gratuit, 99 langues, dans le navigateur.",
      "lead": "Enregistrez le cours en direct ou importez l’enregistrement, et obtenez le texte complet ainsi qu’un résumé clair pour réviser. Idéal pour les cours en ligne, séminaires et leçons enregistrées.",
      "card": {
        "icon": "🎓",
        "title": "Transcrire des cours",
        "description": "Transformez cours et séminaires en texte consultable et notes de révision."
      },
      "sections": [
        {
          "h2": "Comment ça marche",
          "ol": [
            "**Enregistrez en direct** avec votre micro ou en partageant l’onglet du cours en ligne avec le son. Ou **importez** un enregistrement existant.",
            "**Suivez le texte** au fur et à mesure. Vous pouvez changer d’onglet, l’enregistrement continue.",
            "**Créez des notes :** choisissez un style de résumé pour obtenir les points clés."
          ]
        },
        {
          "h2": "Conseils pour réviser",
          "ul": [
            "Recherchez dans la transcription (Ctrl+F) le moment où un sujet a été expliqué.",
            "Exportez des sous-titres SRT pour une vidéo de cours enregistrée.",
            "Demandez l’autorisation avant d’enregistrer un enseignant ou des camarades."
          ]
        },
        {
          "h2": "Fonctionne hors ligne après la première utilisation",
          "p": [
            "Sur ordinateur, le modèle vocal est conservé dans le navigateur après le premier téléchargement : vous pouvez transcrire les cours suivants même sans connexion."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle peut être la durée d’un cours ?",
          "a": "Il n’y a pas de limite. L’enregistrement en direct fonctionne pendant des heures ; pour les fichiers, un audio plus long prend juste un peu plus de temps."
        },
        {
          "q": "Quelles langues sont prises en charge ?",
          "a": "99 langues, dont le français, l’anglais, le turc, l’allemand, l’espagnol et le portugais. Vous pouvez aussi traduire un cours en anglais."
        },
        {
          "q": "Est-ce gratuit pour les étudiants ?",
          "a": "Oui, gratuit pour tous et sans inscription."
        },
        {
          "q": "Puis-je l’utiliser sur mon téléphone ?",
          "a": "Oui. Sur téléphone, l’enregistrement en direct utilise la reconnaissance vocale du navigateur et les fichiers importés sont transcrits dans le cloud."
        }
      ]
    },
    compress: {
      "slug": "compresser-image",
      "title": "Compresser une image en ligne – réduire JPG, PNG et WebP gratuitement",
      "h1": "Compresser des images",
      "description": "Réduisez le poids des images JPG, PNG, WebP et HEIC dans votre navigateur. Compression par lots, qualité réglable, sans envoi et sans limite.",
      "lead": "Rendez vos photos assez légères pour les e-mails, formulaires et sites web, sans perte de qualité visible. Compressez plusieurs images à la fois ; rien n’est envoyé.",
      "card": {
        "icon": "🗜️",
        "title": "Compresser des images",
        "description": "Allégez vos JPG, PNG et WebP sans perte de qualité visible."
      },
      "sections": [
        {
          "h2": "Comment compresser une image",
          "ol": [
            "**Ajoutez vos images.** Choisissez ou déposez autant de JPG, PNG, WebP ou HEIC que vous voulez.",
            "**Réglez la qualité.** 75 % est un bon compromis ; des valeurs plus basses donnent des fichiers plus légers. Vous pouvez aussi limiter la taille, par exemple à 1920 px.",
            "**Téléchargez** chaque image ou toutes dans un ZIP. Le gain total s’affiche sous la liste."
          ]
        },
        {
          "h2": "Quel format choisir ?",
          "ul": [
            "**Automatique** choisit JPG pour les photos et WebP pour les images avec transparence (PNG si WebP n’est pas pris en charge).",
            "**WebP** est en général 25 à 35 % plus léger que JPG à qualité égale et fonctionne dans tous les navigateurs récents.",
            "**Identique à l’original** garde le format, par exemple si un formulaire n’accepte que le JPG."
          ]
        },
        {
          "h2": "Privé et illimité",
          "p": [
            "La compression se fait dans votre navigateur avec son encodeur d’images : vos photos ne sont jamais envoyées. Les données EXIF cachées, comme la position GPS, sont supprimées au passage, ce qui allège encore un peu les fichiers."
          ]
        }
      ],
      "faq": [
        {
          "q": "La compression réduit-elle la qualité ?",
          "a": "JPG et WebP sont des formats avec perte, mais entre 70 et 85 % la différence se voit à peine. Augmentez la qualité si vous remarquez des défauts."
        },
        {
          "q": "Comment passer une image sous 100 Ko ou 1 Mo ?",
          "a": "Baissez la qualité et, si besoin, choisissez une taille max. plus petite comme 1280 px. Les dimensions influencent le plus le poids."
        },
        {
          "q": "Pourquoi une image n’a-t-elle pas changé ?",
          "a": "Si la version compressée était plus lourde que l’originale, l’originale est conservée. Le fichier était sans doute déjà bien optimisé."
        },
        {
          "q": "Mes images sont-elles envoyées ?",
          "a": "Non. Tout se passe sur votre appareil ; les images ne quittent pas votre navigateur."
        }
      ]
    },
    resize: {
      "slug": "redimensionner-image",
      "title": "Redimensionner une image en ligne – en pixels ou en pourcentage",
      "h1": "Redimensionner des images",
      "description": "Redimensionnez des images JPG, PNG, WebP et HEIC en pixels exacts ou en pourcentage, une par une ou par lots. Gratuit, haute qualité, sans envoi.",
      "lead": "Changez la largeur et la hauteur de vos images en quelques secondes. Indiquez des pixels exacts pour les réseaux sociaux ou les formulaires, ou un pourcentage, pour plusieurs images à la fois.",
      "card": {
        "icon": "📐",
        "title": "Redimensionner des images",
        "description": "Changez les dimensions en pixels ou en pourcentage, par lots."
      },
      "sections": [
        {
          "h2": "Comment redimensionner une image",
          "ol": [
            "**Ajoutez vos images.** JPG, PNG, WebP et HEIC sont acceptés, plusieurs à la fois.",
            "**Choisissez pourcentage ou pixels.** En pixels, indiquez la largeur, la hauteur ou les deux ; « Conserver les proportions » ajuste l’image sans la déformer.",
            "**Téléchargez** les images une par une ou dans un ZIP."
          ]
        },
        {
          "h2": "Tailles courantes",
          "ul": [
            "Publication Instagram : 1080 × 1080 (carré) ou 1080 × 1350 (portrait)",
            "Story Instagram et TikTok : 1080 × 1920",
            "Miniature YouTube : 1280 × 720",
            "Fond d’écran Full HD ou bannière de site : 1920 × 1080"
          ]
        },
        {
          "h2": "Redimensionnement de qualité",
          "p": [
            "Les images sont redimensionnées avec le rééchantillonnage haute qualité du navigateur, pour que textes et contours restent nets en réduction. Agrandir fortement une image ne peut pas ajouter de détails : elle paraîtra plus floue."
          ]
        }
      ],
      "faq": [
        {
          "q": "Comment redimensionner sans déformer l’image ?",
          "a": "Laissez « Conserver les proportions » activé. L’image est ajustée à la largeur et à la hauteur indiquées, l’autre côté est calculé automatiquement."
        },
        {
          "q": "Puis-je redimensionner plusieurs images à la fois ?",
          "a": "Oui. Choisissez autant d’images que vous voulez ; elles utilisent les mêmes réglages et se téléchargent ensemble dans un ZIP."
        },
        {
          "q": "Redimensionner réduit-il le poids ?",
          "a": "Oui, des dimensions plus petites donnent un fichier plus léger. Pour alléger sans changer les dimensions, utilisez le compresseur d’images."
        },
        {
          "q": "Mes images sont-elles envoyées ?",
          "a": "Non. Le redimensionnement se fait dans votre navigateur et vos images ne quittent pas votre appareil."
        }
      ]
    },
    pfp: {
      "slug": "creer-photo-de-profil",
      "title": "Créer une photo de profil – recadrer et ajuster pour Instagram, WhatsApp, X",
      "h1": "Créer une photo de profil",
      "description": "Créez une photo de profil nette pour Instagram, WhatsApp, X, LinkedIn, TikTok ou YouTube. Aperçu en cercle, photo entière, fond flou. Gratuit, sans envoi.",
      "lead": "Recadrez votre photo en un cercle parfait, vérifiez le rendu en très petit et exportez la bonne taille pour chaque plateforme. Ou gardez toute la photo avec un fond flou pour ne rien couper.",
      "card": {
        "icon": "🙂",
        "title": "Créer une photo de profil",
        "description": "Recadrez et dimensionnez vos photos de profil pour chaque plateforme."
      },
      "sections": [
        {
          "h2": "Comment créer une photo de profil",
          "ol": [
            "**Choisissez une photo** sur votre téléphone ou ordinateur.",
            "**Choisissez la plateforme** et faites glisser ou pincez jusqu’à placer votre visage dans le cercle. « Photo entière » garde tout.",
            "**Téléchargez** le JPG ou enregistrez-le dans vos photos, puis envoyez-le."
          ]
        },
        {
          "h2": "Pourquoi les photos de profil perdent en qualité",
          "p": [
            "Chaque plateforme réduit les photos de profil, les recompresse et les recadre en cercle. Avec une grande photo mal cadrée, c’est la plateforme qui décide de ce qui est coupé. Une image carrée, bien centrée et nette vous redonne le contrôle."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelles tailles sont prises en charge ?",
          "a": "Instagram, WhatsApp, X, LinkedIn, TikTok et YouTube. Chaque préréglage exporte un carré égal ou supérieur à la taille recommandée."
        },
        {
          "q": "Puis-je garder toute la photo sans recadrer ?",
          "a": "Oui. « Photo entière » réduit l’image pour qu’elle tienne dans le carré et remplit le reste avec une copie floue ou une couleur."
        },
        {
          "q": "Ma photo est-elle envoyée ?",
          "a": "Non. Tout se passe dans votre navigateur."
        }
      ]
    },
    pfp_instagram: {
      "slug": "taille-photo-profil-instagram",
      "title": "Taille de photo de profil Instagram – recadrer et redimensionner gratuitement",
      "h1": "Créer une photo de profil Instagram",
      "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil Instagram (320 × 320) avec un aperçu en cercle. Gratuit, net, sans envoi.",
      "lead": "Placez votre visage dans le cercle tel que Instagram l’affichera, vérifiez le rendu en petit et téléchargez un carré net prêt à envoyer.",
      "card": {
        "icon": "🙂",
        "title": "Photo de profil Instagram",
        "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil Instagram (320 × 320) avec un aperçu en cercle."
      },
      "sections": [
        {
          "h2": "Comment créer une photo de profil Instagram",
          "ol": [
            "**Choisissez une photo.** JPG, PNG, WebP et HEIC d’iPhone sont acceptés.",
            "**Faites glisser et zoomez** jusqu’à ce que votre visage soit au centre du cercle.",
            "**Téléchargez le JPG de 1080 × 1080** ou touchez « Enregistrer dans Photos » sur téléphone, puis envoyez-le sur Instagram."
          ]
        },
        {
          "h2": "Taille de la photo de profil Instagram",
          "p": [
            "Instagram stocke les photos de profil en 320 × 320 pixels et les affiche en cercle. Cet outil exporte un carré plus net de 1080 × 1080 pixels en JPG de haute qualité : Instagram le réduit à partir d’une source propre au lieu d’agrandir une petite image."
          ]
        },
        {
          "h2": "Conseils pour une photo de profil nette",
          "p": [
            "Instagram affiche votre photo à environ 110 px dans le fil et 150 px sur le profil, et recompresse chaque envoi. Un visage qui remplit bien le cercle reste reconnaissable à cette taille ; un fond chargé devient du bruit."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle taille pour une photo de profil Instagram ?",
          "a": "Instagram stocke les photos de profil en 320 × 320 pixels et les affiche en cercle. Envoyez une image carrée ; cet outil vous donne 1080 × 1080 pixels."
        },
        {
          "q": "Pourquoi ma photo de profil Instagram est-elle floue ?",
          "a": "Les plateformes réduisent et recompressent les photos de profil. Partir d’une photo nette, carrée et bien cadrée donne le meilleur résultat ; les photos très petites ou très zoomées perdent des détails."
        },
        {
          "q": "Ma photo est-elle envoyée ?",
          "a": "Non. La photo est modifiée dans votre navigateur et ne quitte pas votre appareil."
        }
      ]
    },
    pfp_whatsapp: {
      "slug": "photo-profil-whatsapp-sans-recadrer",
      "title": "Photo de profil WhatsApp sans recadrer – toute la photo",
      "h1": "Photo de profil WhatsApp sans recadrage",
      "description": "Mettez toute votre photo en photo de profil WhatsApp sans la recadrer, avec un fond flou ou coloré. Gratuit, dans le navigateur, sans envoi.",
      "lead": "WhatsApp recadre votre photo de profil en cercle. Gardez toute la photo, ajoutez un fond flou derrière et téléchargez un carré qui s’adapte parfaitement.",
      "card": {
        "icon": "🙂",
        "title": "WhatsApp sans recadrer",
        "description": "Mettez toute votre photo en photo de profil WhatsApp sans la recadrer, avec un fond flou ou coloré."
      },
      "sections": [
        {
          "h2": "Comment créer une photo de profil WhatsApp",
          "ol": [
            "**Choisissez une photo.** JPG, PNG, WebP et HEIC d’iPhone sont acceptés.",
            "**Touchez « Photo entière »** pour garder toute l’image, puis choisissez un fond flou ou coloré.",
            "**Téléchargez le JPG de 1080 × 1080** ou touchez « Enregistrer dans Photos » sur téléphone, puis envoyez-le sur WhatsApp."
          ]
        },
        {
          "h2": "Taille de la photo de profil WhatsApp",
          "p": [
            "WhatsApp ne publie pas de taille officielle ; un carré net d’au moins 500 × 500 pixels convient, affiché en cercle. Cet outil exporte un carré plus net de 1080 × 1080 pixels en JPG de haute qualité : WhatsApp le réduit à partir d’une source propre au lieu d’agrandir une petite image."
          ]
        },
        {
          "h2": "Conseils pour une photo de profil nette",
          "p": [
            "WhatsApp recadre toujours en cercle : les photos de groupe ou de paysage perdent leurs côtés. « Photo entière » réduit l’image et remplit l’espace avec une copie floue ou une couleur, rien n’est coupé."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle taille pour une photo de profil WhatsApp ?",
          "a": "WhatsApp ne publie pas de taille officielle ; un carré net d’au moins 500 × 500 pixels convient, affiché en cercle. Envoyez une image carrée ; cet outil vous donne 1080 × 1080 pixels."
        },
        {
          "q": "Pourquoi ma photo de profil WhatsApp est-elle floue ?",
          "a": "Les plateformes réduisent et recompressent les photos de profil. Partir d’une photo nette, carrée et bien cadrée donne le meilleur résultat ; les photos très petites ou très zoomées perdent des détails."
        },
        {
          "q": "Ma photo est-elle envoyée ?",
          "a": "Non. La photo est modifiée dans votre navigateur et ne quitte pas votre appareil."
        }
      ]
    },
    pfp_x: {
      "slug": "taille-photo-profil-x",
      "title": "Taille de photo de profil X (Twitter) – recadrer et redimensionner gratuitement",
      "h1": "Créer une photo de profil X (Twitter)",
      "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil X (Twitter) (400 × 400) avec un aperçu en cercle. Gratuit, net, sans envoi.",
      "lead": "Placez votre visage dans le cercle tel que X (Twitter) l’affichera, vérifiez le rendu en petit et téléchargez un carré net prêt à envoyer.",
      "card": {
        "icon": "🙂",
        "title": "Photo de profil X (Twitter)",
        "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil X (Twitter) (400 × 400) avec un aperçu en cercle."
      },
      "sections": [
        {
          "h2": "Comment créer une photo de profil X (Twitter)",
          "ol": [
            "**Choisissez une photo.** JPG, PNG, WebP et HEIC d’iPhone sont acceptés.",
            "**Faites glisser et zoomez** jusqu’à ce que votre visage soit au centre du cercle.",
            "**Téléchargez le JPG de 800 × 800** ou touchez « Enregistrer dans Photos » sur téléphone, puis envoyez-le sur X (Twitter)."
          ]
        },
        {
          "h2": "Taille de la photo de profil X (Twitter)",
          "p": [
            "X (Twitter) recommande 400 × 400 pixels et affiche un cercle. Cet outil exporte un carré plus net de 800 × 800 pixels en JPG de haute qualité : X (Twitter) le réduit à partir d’une source propre au lieu d’agrandir une petite image."
          ]
        },
        {
          "h2": "Conseils pour une photo de profil nette",
          "p": [
            "X affiche la photo de profil en cercle à côté de chaque post, souvent à moins de 50 px. Cadrez serré sur votre visage ou utilisez un logo simple ; un texte fin ne sera pas lisible."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle taille pour une photo de profil X (Twitter) ?",
          "a": "X (Twitter) recommande 400 × 400 pixels et affiche un cercle. Envoyez une image carrée ; cet outil vous donne 800 × 800 pixels."
        },
        {
          "q": "Pourquoi ma photo de profil X (Twitter) est-elle floue ?",
          "a": "Les plateformes réduisent et recompressent les photos de profil. Partir d’une photo nette, carrée et bien cadrée donne le meilleur résultat ; les photos très petites ou très zoomées perdent des détails."
        },
        {
          "q": "Ma photo est-elle envoyée ?",
          "a": "Non. La photo est modifiée dans votre navigateur et ne quitte pas votre appareil."
        }
      ]
    },
    pfp_linkedin: {
      "slug": "taille-photo-profil-linkedin",
      "title": "Taille de photo de profil LinkedIn – recadrer et redimensionner gratuitement",
      "h1": "Créer une photo de profil LinkedIn",
      "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil LinkedIn (400 × 400) avec un aperçu en cercle. Gratuit, net, sans envoi.",
      "lead": "Placez votre visage dans le cercle tel que LinkedIn l’affichera, vérifiez le rendu en petit et téléchargez un carré net prêt à envoyer.",
      "card": {
        "icon": "🙂",
        "title": "Photo de profil LinkedIn",
        "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil LinkedIn (400 × 400) avec un aperçu en cercle."
      },
      "sections": [
        {
          "h2": "Comment créer une photo de profil LinkedIn",
          "ol": [
            "**Choisissez une photo.** JPG, PNG, WebP et HEIC d’iPhone sont acceptés.",
            "**Faites glisser et zoomez** jusqu’à ce que votre visage soit au centre du cercle.",
            "**Téléchargez le JPG de 800 × 800** ou touchez « Enregistrer dans Photos » sur téléphone, puis envoyez-le sur LinkedIn."
          ]
        },
        {
          "h2": "Taille de la photo de profil LinkedIn",
          "p": [
            "LinkedIn recommande 400 × 400 pixels et affiche un cercle. Cet outil exporte un carré plus net de 800 × 800 pixels en JPG de haute qualité : LinkedIn le réduit à partir d’une source propre au lieu d’agrandir une petite image."
          ]
        },
        {
          "h2": "Conseils pour une photo de profil nette",
          "p": [
            "LinkedIn est un réseau professionnel : un portrait de face, bien éclairé, avec un fond calme fonctionne le mieux. Un fond blanc uni ou de couleur douce rend bien dans le cercle."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle taille pour une photo de profil LinkedIn ?",
          "a": "LinkedIn recommande 400 × 400 pixels et affiche un cercle. Envoyez une image carrée ; cet outil vous donne 800 × 800 pixels."
        },
        {
          "q": "Pourquoi ma photo de profil LinkedIn est-elle floue ?",
          "a": "Les plateformes réduisent et recompressent les photos de profil. Partir d’une photo nette, carrée et bien cadrée donne le meilleur résultat ; les photos très petites ou très zoomées perdent des détails."
        },
        {
          "q": "Ma photo est-elle envoyée ?",
          "a": "Non. La photo est modifiée dans votre navigateur et ne quitte pas votre appareil."
        }
      ]
    },
    pfp_tiktok: {
      "slug": "taille-photo-profil-tiktok",
      "title": "Taille de photo de profil TikTok – recadrer et redimensionner gratuitement",
      "h1": "Créer une photo de profil TikTok",
      "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil TikTok (200 × 200) avec un aperçu en cercle. Gratuit, net, sans envoi.",
      "lead": "Placez votre visage dans le cercle tel que TikTok l’affichera, vérifiez le rendu en petit et téléchargez un carré net prêt à envoyer.",
      "card": {
        "icon": "🙂",
        "title": "Photo de profil TikTok",
        "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil TikTok (200 × 200) avec un aperçu en cercle."
      },
      "sections": [
        {
          "h2": "Comment créer une photo de profil TikTok",
          "ol": [
            "**Choisissez une photo.** JPG, PNG, WebP et HEIC d’iPhone sont acceptés.",
            "**Faites glisser et zoomez** jusqu’à ce que votre visage soit au centre du cercle.",
            "**Téléchargez le JPG de 720 × 720** ou touchez « Enregistrer dans Photos » sur téléphone, puis envoyez-le sur TikTok."
          ]
        },
        {
          "h2": "Taille de la photo de profil TikTok",
          "p": [
            "TikTok recommande au moins 200 × 200 pixels et affiche un cercle. Cet outil exporte un carré plus net de 720 × 720 pixels en JPG de haute qualité : TikTok le réduit à partir d’une source propre au lieu d’agrandir une petite image."
          ]
        },
        {
          "h2": "Conseils pour une photo de profil nette",
          "p": [
            "TikTok affiche la photo de profil dans un petit cercle sur chaque vidéo. Un fort contraste entre vous et le fond aide à se démarquer dans le fil."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle taille pour une photo de profil TikTok ?",
          "a": "TikTok recommande au moins 200 × 200 pixels et affiche un cercle. Envoyez une image carrée ; cet outil vous donne 720 × 720 pixels."
        },
        {
          "q": "Pourquoi ma photo de profil TikTok est-elle floue ?",
          "a": "Les plateformes réduisent et recompressent les photos de profil. Partir d’une photo nette, carrée et bien cadrée donne le meilleur résultat ; les photos très petites ou très zoomées perdent des détails."
        },
        {
          "q": "Ma photo est-elle envoyée ?",
          "a": "Non. La photo est modifiée dans votre navigateur et ne quitte pas votre appareil."
        }
      ]
    },
    pfp_youtube: {
      "slug": "taille-photo-profil-youtube",
      "title": "Taille de photo de profil YouTube – recadrer et redimensionner gratuitement",
      "h1": "Créer une photo de profil YouTube",
      "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil YouTube (800 × 800) avec un aperçu en cercle. Gratuit, net, sans envoi.",
      "lead": "Placez votre visage dans le cercle tel que YouTube l’affichera, vérifiez le rendu en petit et téléchargez un carré net prêt à envoyer.",
      "card": {
        "icon": "🙂",
        "title": "Photo de profil YouTube",
        "description": "Recadrez et redimensionnez votre photo à la bonne taille de profil YouTube (800 × 800) avec un aperçu en cercle."
      },
      "sections": [
        {
          "h2": "Comment créer une photo de profil YouTube",
          "ol": [
            "**Choisissez une photo.** JPG, PNG, WebP et HEIC d’iPhone sont acceptés.",
            "**Faites glisser et zoomez** jusqu’à ce que votre visage soit au centre du cercle.",
            "**Téléchargez le JPG de 800 × 800** ou touchez « Enregistrer dans Photos » sur téléphone, puis envoyez-le sur YouTube."
          ]
        },
        {
          "h2": "Taille de la photo de profil YouTube",
          "p": [
            "YouTube recommande 800 × 800 pixels et affiche un cercle. Cet outil exporte un carré plus net de 800 × 800 pixels en JPG de haute qualité : YouTube le réduit à partir d’une source propre au lieu d’agrandir une petite image."
          ]
        },
        {
          "h2": "Conseils pour une photo de profil nette",
          "p": [
            "YouTube affiche l’icône de chaîne en cercle sous chaque vidéo et dans les commentaires. Un logo marqué ou un visage cadré serré sur fond uni se lit le mieux en petit."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle taille pour une photo de profil YouTube ?",
          "a": "YouTube recommande 800 × 800 pixels et affiche un cercle. Envoyez une image carrée ; cet outil vous donne 800 × 800 pixels."
        },
        {
          "q": "Pourquoi ma photo de profil YouTube est-elle floue ?",
          "a": "Les plateformes réduisent et recompressent les photos de profil. Partir d’une photo nette, carrée et bien cadrée donne le meilleur résultat ; les photos très petites ou très zoomées perdent des détails."
        },
        {
          "q": "Ma photo est-elle envoyée ?",
          "a": "Non. La photo est modifiée dans votre navigateur et ne quitte pas votre appareil."
        }
      ]
    },
  },
  legal: {
    about: {
      slug: 'a-propos',
      title: 'À propos',
      description: 'À propos de {site} : des outils gratuits et privés qui fonctionnent dans votre navigateur.',
      sections: [
        {
          h2: '',
          p: [
            '{site} est une collection d’outils gratuits pour les tâches multimédias du quotidien : transcrire l’audio, générer des sous-titres, résumer des réunions, et d’autres à venir. Tous reposent sur un principe : **vos fichiers ne devraient jamais avoir à quitter votre appareil**.',
            'Les navigateurs modernes savent exécuter des modèles d’IA et traiter des médias localement grâce à WebGPU et WebAssembly. Nous en profitons pour créer des outils aussi performants que les services cloud payants, sans envoi, sans compte et sans limite d’usage.',
            'Une idée de nouvel outil ? [Écrivez-nous]({contact}).',
          ],
        },
      ],
    },
    privacy: {
      slug: 'confidentialite',
      title: 'Politique de confidentialité',
      description: 'Politique de confidentialité de {site}.',
      sections: [
        { h2: '', p: ['Dernière mise à jour : 13 novembre 2026'] },
        { h2: 'Vos fichiers', p: ['Les outils de {site} traitent les fichiers localement dans votre navigateur. Les fichiers audio, vidéo, images et documents que vous ouvrez avec nos outils **ne sont pas envoyés** sur nos serveurs ni à des tiers. Nous ne pouvons ni les voir, ni les stocker, ni y accéder.'] },
        { h2: 'Modèles d’IA', p: ['Certains outils téléchargent, lors de leur première utilisation, des modèles d’IA open source (par exemple OpenAI Whisper) depuis le dépôt de modèles Hugging Face. Votre navigateur les garde en cache pour qu’ils se chargent plus vite la fois suivante. La requête de téléchargement d’un modèle ne contient aucun de vos fichiers.'] },
        { h2: "Téléphones et résumés dans le cloud", p: ["Sur téléphone, la transcription en direct utilise la reconnaissance vocale intégrée du navigateur. Selon votre appareil, l’audio peut être traité par le fabricant du téléphone (Apple ou Google) selon ses règles de confidentialité.", "Si vous choisissez le moteur de résumé **Cloud** (par défaut sur téléphone), seul le texte de la transcription est envoyé à Cloudflare Workers AI pour produire le résumé. Aucun audio n’est envoyé. Le texte n’est ni conservé, ni journalisé, ni utilisé pour l’entraînement.", "Sur téléphone, les fichiers audio et vidéo sont transcrits par Cloudflare Workers AI : le son est envoyé par courts morceaux, transcrit et non conservé. Sur ordinateur, la transcription de fichiers se fait toujours sur votre appareil."] },
        {
          h2: 'Publicité et cookies',
          p: [
            'Nous utilisons Google AdSense pour afficher des annonces. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites précédentes sur ce site ou d’autres sites. Les cookies publicitaires permettent à Google et à ses partenaires de vous proposer des annonces en fonction de vos visites sur ce site et/ou d’autres sites internet.',
            'Vous pouvez désactiver la publicité personnalisée dans les [Paramètres des annonces Google](https://www.google.com/settings/ads), ou refuser l’utilisation de cookies par certains fournisseurs tiers sur [www.aboutads.info](https://www.aboutads.info/choices/). Pour en savoir plus : [comment Google utilise les informations des sites qui utilisent ses services](https://policies.google.com/technologies/partner-sites).',
            'Les visiteurs de l’Espace économique européen, du Royaume-Uni et de la Suisse voient un message de consentement avant toute publicité personnalisée ou tout cookie associé.',
          ],
        },
        { h2: 'Statistiques et journaux serveur', p: ['Nous pouvons utiliser des statistiques respectueuses de la vie privée, sans cookies (comme Cloudflare Web Analytics), pour compter les visites. Notre hébergeur peut conserver des journaux serveur standard (adresse IP, type de navigateur, page demandée) à des fins de sécurité et de performance. Ces journaux ne contiennent jamais le contenu de vos fichiers.'] },
        { h2: 'Préférence de langue', p: ['Si vous choisissez une langue pour ce site, votre choix est enregistré dans le stockage local de votre navigateur afin de s’en souvenir. Il ne nous est jamais transmis.'] },
        { h2: 'Enfants', p: ['Ce site ne s’adresse pas aux enfants de moins de 13 ans et nous ne collectons pas sciemment leurs données personnelles.'] },
        { h2: 'Modifications', p: ['Nous pouvons mettre à jour cette politique de temps en temps. Les changements seront publiés sur cette page avec une nouvelle date.'] },
        { h2: 'Contact', p: ['Une question sur cette politique ? Écrivez à [{email}](mailto:{email}).'] },
      ],
    },
    terms: {
      slug: 'conditions',
      title: 'Conditions d’utilisation',
      description: 'Conditions d’utilisation de {site}.',
      sections: [
        { h2: '', p: ['En utilisant {site}, vous acceptez ces conditions.'] },
        { h2: 'Utilisation des outils', p: ['Les outils sont fournis gratuitement, « en l’état », sans garantie d’aucune sorte. Les résultats générés automatiquement, comme les transcriptions, sous-titres et résumés IA, peuvent contenir des erreurs ; vérifiez-les avant de vous y fier.'] },
        { h2: 'Vos contenus', p: ['Vous êtes responsable des fichiers que vous traitez et devez avoir le droit de les utiliser. Si vous enregistrez une conversation, assurez-vous que toutes les personnes concernées sont d’accord. Le traitement ayant lieu sur votre appareil, nous ne recevons pas vos contenus et ne revendiquons aucun droit sur eux.'] },
        { h2: 'Modèles tiers', p: ['Certains outils utilisent des modèles d’IA open source distribués sous leurs propres licences (par exemple OpenAI Whisper sous licence MIT et Meta Llama sous la Llama Community License).'] },
        { h2: 'Limitation de responsabilité', p: ['Dans toute la mesure permise par la loi, {site} n’est pas responsable des dommages résultant de l’utilisation ou de l’impossibilité d’utiliser les outils.'] },
        { h2: 'Contact', p: ['[{email}](mailto:{email})'] },
      ],
    },
    contact: {
      slug: 'contact',
      title: 'Contact',
      description: 'Contacter {site}.',
      sections: [
        {
          h2: '',
          p: [
            'Vous avez trouvé un bug, souhaitez une fonctionnalité ou voulez proposer un nouvel outil ? Écrivez-nous à [{email}](mailto:{email}). Nous lisons chaque message.',
            'Merci de ne pas nous envoyer les fichiers sur lesquels vous travailliez : nous n’en avons pas besoin, et les garder loin de nos serveurs est précisément le but de ce site. Une courte description du problème, avec votre navigateur et votre appareil, suffit.',
          ],
        },
      ],
    },
  },
  profiles: {
    actions: { title: 'Liste d’actions', description: 'Une check-list avec responsables et échéances quand ils sont mentionnés.' },
    executive: { title: 'Synthèse pour la direction', description: 'Un brief court : conclusion, décisions, risques et prochaines étapes.' },
    client: { title: 'Récapitulatif client', description: 'Un message de suivi soigné que vous pouvez envoyer à un client.' },
    minutes: { title: 'Compte rendu', description: 'Compte rendu formel : sujets, décisions, actions et questions ouvertes.' },
    keypoints: { title: 'Points clés', description: 'Les idées principales en 5 à 10 puces.' },
    study: { title: 'Fiches de révision', description: 'Pour cours et vidéos : notions, termes clés et questions de révision.' },
    tldr: { title: 'En bref', description: 'Deux ou trois phrases, pas plus.' },
  },
  pfp: {
    "drop": "Choisissez une photo ou déposez-la ici",
    "hint": "JPG, PNG, WebP ou HEIC · vous pouvez aussi coller avec Ctrl+V",
    "choose": "Choisir une photo",
    "privacy": "Votre photo est modifiée sur votre appareil et n’est jamais envoyée.",
    "platform": "Plateforme",
    "preview": "Aperçu de la photo de profil",
    "howItLooks": "Rendu final",
    "profileSize": "Profil",
    "feedSize": "Fil",
    "commentSize": "Commentaires",
    "zoom": "Zoom",
    "fitWhole": "Photo entière",
    "fillCircle": "Remplir le cercle",
    "rotate": "Pivoter",
    "background": "Arrière-plan",
    "bgBlur": "Flou",
    "bgWhite": "Blanc",
    "bgBlack": "Noir",
    "bgCustom": "Couleur personnalisée",
    "dragTip": "Faites glisser pour déplacer, pincez ou utilisez la molette pour zoomer. Gardez le visage dans le cercle.",
    "newPhoto": "Nouvelle photo",
    "saveShare": "Enregistrer dans Photos",
    "download": "Télécharger le JPG",
    "failed": "Impossible d’ouvrir cette photo.",
    "spec_instagram": "Instagram stocke les photos de profil en 320 × 320 et les affiche en cercle. Vous obtenez un JPG net de {s} × {s} : Instagram le réduit à partir d’une source propre.",
    "spec_whatsapp": "WhatsApp recadre la photo de profil en cercle. Utilisez « Photo entière » pour garder toute l’image. Vous obtenez un JPG de {s} × {s}.",
    "spec_x": "X recommande 400 × 400 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}.",
    "spec_linkedin": "LinkedIn recommande 400 × 400 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}.",
    "spec_tiktok": "TikTok recommande au moins 200 × 200 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}.",
    "spec_youtube": "YouTube recommande 800 × 800 et affiche un cercle. Vous obtenez un JPG net de {s} × {s}."
  },
  img: {
    "dropMany": "Choisissez des photos ou déposez-les ici",
    "dropOne": "Choisissez une photo ou déposez-la ici",
    "hintHeic": "HEIC ou HEIF · plusieurs fichiers à la fois",
    "hintMeta": "JPG, PNG, WebP ou HEIC · plusieurs fichiers à la fois",
    "hintBg": "JPG, PNG, WebP ou HEIC · vous pouvez aussi coller avec Ctrl+V",
    "choose": "Choisir des fichiers",
    "privacy": "Vos photos sont traitées sur votre appareil et ne sont jamais envoyées.",
    "format": "Format",
    "quality": "Qualité",
    "addMore": "Ajouter",
    "downloadAll": "Tout télécharger (ZIP)",
    "download": "Télécharger",
    "result": "Résultat",
    "compare": "Comparer avant et après",
    "background": "Arrière-plan",
    "bgNone": "Transparent",
    "bgWhite": "Blanc",
    "bgCustom": "Couleur personnalisée",
    "newImage": "Nouvelle photo",
    "downloadPng": "Télécharger en PNG",
    "downloadJpg": "Télécharger en JPG",
    "waiting": "En attente…",
    "working": "Traitement…",
    "failed": "Ce fichier n’a pas pu être traité.",
    "notHeic": "Ce n’est pas un fichier HEIC",
    "unsupported": "Type de fichier non pris en charge",
    "gps": "Position",
    "device": "Appareil",
    "date": "Prise le",
    "lens": "Objectif",
    "software": "Logiciel",
    "author": "Auteur",
    "otherFields": "+{n} autres champs",
    "noneFound": "Aucune donnée cachée trouvée",
    "cleaned": "{n} blocs de données supprimés, sans perte de qualité",
    "alreadyClean": "rien à supprimer",
    "cleanedHeic": "convertie en JPG, toutes les données supprimées",
    "loadingModel": "Téléchargement du modèle d’IA… {p} % (la première fois seulement)",
    "removing": "Suppression de l’arrière-plan…",
    "bgDone": "Terminé. Faites glisser le curseur pour comparer.",
    "crashedBefore": "La page s’est fermée lors du dernier essai, probablement faute de mémoire sur l’appareil. Des réglages plus légers sont utilisés cette fois.",
    "liteModel": "Sur téléphone, un modèle plus léger est utilisé. Il fonctionne mieux sur les photos de personnes ; pour les produits et objets, utilisez un ordinateur.",
    "hintCompress": "JPG, PNG, WebP ou HEIC · plusieurs fichiers à la fois",
    "hintResize": "JPG, PNG, WebP ou HEIC · plusieurs fichiers à la fois",
    "formatAuto": "Automatique (recommandé)",
    "keepFormat": "Identique à l’original",
    "maxSize": "Taille max.",
    "original": "Originale",
    "resizeBy": "Redimensionner par",
    "byPercent": "Pourcentage",
    "bySize": "Pixels",
    "percent": "Taille",
    "width": "Largeur",
    "height": "Hauteur",
    "keepRatio": "Conserver les proportions",
    "saved": "{p} % plus légère",
    "keptOriginal": "Déjà optimisée, original conservé",
    "totalSaved": "Total : {a} → {b} ({p} % en moins)",
    "mobileHint": "Sur téléphone, essayez une photo plus petite ou fermez d’autres onglets."
  },
  wizard: {
    stepSource: 'Source', stepSettings: 'Réglages', stepTranscript: 'Transcription', stepSummary: 'Résumé',
    modeTitle: 'Comment voulez-vous transcrire ?',
    modeSub: 'Tout se passe sur votre appareil. Votre audio n’est jamais envoyé.',
    modeFileTitle: 'Importer un fichier',
    modeFileDesc: 'Audio ou vidéo de votre appareil : MP3, WAV, M4A, MP4, MOV et plus.',
    modeLiveTitle: 'Enregistrer en direct',
    modeLiveDesc: 'Votre micro, une réunion en ligne ou le son de n’importe quelle appli.',
    sourceTitle: 'Que faut-il écouter ?',
    sourceSub: 'Choisissez la source audio. Vous pouvez mettre en pause ou arrêter à tout moment.',
    srcMicTitle: 'Micro', srcMicDesc: 'Dictée, notes vocales, réunions en présentiel ou cours.',
    srcMeetingTitle: 'Réunion en ligne', srcMeetingDesc: 'Le son de l’ordinateur plus votre micro : les deux côtés d’un appel Teams, Zoom ou Meet.',
    srcSystemTitle: 'Son de l’ordinateur', srcSystemDesc: 'Tout ce que joue votre ordinateur, y compris les applis comme Teams, Zoom ou Discord.',
    srcTabTitle: 'Onglet du navigateur', srcTabDesc: 'Une réunion, une vidéo ou un podcast dans un autre onglet.',
    hintMeeting: 'Le navigateur va vous demander quoi partager : choisissez **Écran entier** et activez **Partager aussi l’audio du système**, puis autorisez le micro. Utilisez un casque pour que l’autre côté ne soit pas capté deux fois.',
    hintSystem: 'Le navigateur va vous demander quoi partager : choisissez **Écran entier** et activez **Partager aussi l’audio du système**. Seul le son est utilisé. Fonctionne dans Chrome ou Edge sous Windows et ChromeOS.',
    hintTab: 'Choisissez ensuite l’onglet de votre réunion ou vidéo et vérifiez que **Partager l’audio de l’onglet** est activé.',
    fileTitle: 'Choisissez votre fichier',
    fileSub: 'Audio ou vidéo. Il est traité sur votre appareil et jamais envoyé.',
    fileDrop: 'Déposez un fichier ici ou cliquez pour parcourir',
    settingsTitle: 'Réglages', change: 'Modifier', back: '← Retour', accuracy: 'Précision',
    modelFast: 'Rapide', modelFastMeta: 'Le plus véloce, pour une voix claire',
    modelBalanced: 'Équilibré', modelBalancedMeta: 'Recommandé dans la plupart des cas',
    modelAccurate: 'Précis', modelAccurateMeta: 'Meilleur avec accents et bruit',
    modelBest: 'Optimal', modelBestMeta: 'Précision maximale · fichiers uniquement, GPU',
    deviceGpu: '⚡ Votre carte graphique sera utilisée pour un traitement rapide.',
    deviceCpu: 'Votre navigateur ne peut pas utiliser la carte graphique : le traitement se fera sur le processeur, plus lentement. Chrome ou Edge sur ordinateur est le plus rapide.',
    spokenLanguage: 'Langue parlée', autoDetect: 'Détection automatique', output: 'Sortie',
    outputSame: 'Texte dans la même langue', outputEnglish: 'Traduire en anglais',
    startRecording: '● Démarrer l’enregistrement', transcribeFile: 'Transcrire le fichier',
    pause: 'Pause', resume: 'Reprendre', stopFinish: 'Arrêter et terminer',
    liveEmpty: 'Le texte apparaîtra ici au fur et à mesure…',
    listening: 'À l’écoute…', paused: 'En pause',
    finishingOne: 'Finalisation de la dernière phrase…', finishingMany: 'Finalisation des {n} dernières parties…',
    fallingBehind: 'Votre appareil prend du retard ({n} parties en attente). Le réglage « Rapide » suivra peut-être mieux.',
    downloadingSpeech: 'Téléchargement du modèle vocal… {p} % (une seule fois)',
    preparing: 'Préparation…', readingFile: 'Lecture du fichier…', transcribing: 'Transcription… {p} %',
    errGeneric: 'Un problème est survenu : {m}',
    errNoSpeechLive: 'Aucune parole détectée. Vérifiez que la bonne source audio est sélectionnée et réessayez.',
    errNoSpeechFile: 'Aucune parole trouvée dans ce fichier.',
    errReadFile: 'Impossible de lire ce fichier. Essayez de le convertir d’abord en MP3 ou WAV.',
    errCrash: 'Le modèle vocal a planté (mémoire insuffisante ?). Essayez le réglage « Rapide ».',
    errDenied: 'Autorisation refusée. Autorisez l’accès dans votre navigateur et réessayez.',
    errNoMic: 'Aucun micro trouvé.',
    errNoAudioTab: 'Aucun son partagé. Choisissez un onglet et activez « Partager l’audio de l’onglet ».',
    errNoAudioSystem: 'Aucun son partagé. Choisissez « Écran entier » et activez « Partager aussi l’audio du système ».',
    errNoAudioMac: 'Aucun son partagé. Sur Mac, les navigateurs ne peuvent généralement capter que le son d’un onglet. Essayez la source « Onglet du navigateur ».',
    resultTitle: 'Votre transcription', resultMeta: '{d} d’audio · {w} mots', seconds: '{n} s', minutes: '{n} min',
    share: "Partager", shareEmail: "E-mail", shareCopy: "Copier le texte", shareMore: "Autres applis…", shareTrimmed: "Raccourci car le texte est long ; téléchargez le fichier pour la version complète", sharedWith: "Créé avec MediaCraft :", shareTitleTranscript: "Transcription",
    crashedBefore: "La page s’est fermée lors du dernier essai, probablement faute de mémoire sur l’appareil. Cette fois, le fichier sera transcrit dans le cloud.", cloudFileNote: "Sur téléphone, le modèle vocal est trop lourd pour le navigateur : l’audio est donc envoyé par courts morceaux à Cloudflare Workers AI (Whisper large-v3-turbo) pour être transcrit. L’audio n’est pas conservé.", trCloudBusy: "Le quota gratuit de transcription cloud du jour est épuisé. Réessayez plus tard ou utilisez un ordinateur, où la transcription se fait sur votre appareil.", trCloudFailed: "La transcription dans le cloud a échoué. Veuillez réessayer.",
    tabText: 'Texte', copy: 'Copier', copied: 'Copié ✓', download: 'Télécharger',
    askTitle: 'Voulez-vous un résumé par IA ?',
    askText: 'Transformez cette transcription en liste d’actions, synthèse pour la direction, récapitulatif client et plus. Cela se fait aussi sur votre appareil.',
    noThanks: 'Non merci', yesSummarize: 'Oui, résumer', newTranscription: 'Nouvelle transcription', createSummary: 'Créer un résumé',
    profileTitle: 'Quel type de résumé vous faut-il ?', profileSub: 'Choisissez un format. Vous pourrez en essayer un autre ensuite.',
    summaryLanguage: 'Langue du résumé', sumLangSame: 'Identique à la transcription', sumLangEnglish: 'Anglais',
    engine: 'Moteur IA', backToTranscript: '← Retour à la transcription',
    engCloud: "IA dans le cloud (Cloudflare)", engHintCloud: "Seul le texte de la transcription est envoyé à Cloudflare pour rédiger le résumé ; aucun audio, et le texte n’est pas conservé. Aucun téléchargement, fonctionne aussi sur téléphone.", sumCloudBusy: "Le quota gratuit de résumés cloud du jour est épuisé. Réessayez plus tard ou utilisez le moteur local sur un ordinateur.", sumCloudFailed: "Le résumé cloud n’a pas pu être créé pour le moment. Veuillez réessayer.", sumCloudOffline: "Les résumés cloud nécessitent une connexion internet.", 
    engPrompt: 'IA intégrée de Chrome', engLlm: 'Modèle IA local (sur votre GPU)', engSummarizer: 'Résumeur intégré de Chrome (basique)',
    engHintLlm: 'Le premier résumé télécharge un modèle d’IA (environ 2 Go), ce qui peut prendre quelques minutes. Ensuite il reste en cache et démarre en quelques secondes.',
    engHintSummarizer: 'Ce moteur crée des résumés plus simples et écrit en anglais.',
    engNone: 'Les résumés IA nécessitent Chrome ou Edge sur un ordinateur avec une carte graphique compatible WebGPU, ou Chrome avec l’IA intégrée. Votre transcription reste disponible à l’étape précédente.',
    showTranscript: 'Afficher la transcription', tryAnother: '← Essayer un autre format', starting: 'Démarrage…',
    errSummary: 'Impossible de créer le résumé : {m}',
    sumPreparingChrome: 'Préparation de l’IA intégrée de Chrome…',
    sumChromeDownloading: 'Chrome télécharge son modèle d’IA… {p} % (une seule fois)',
    sumDownloadingModel: 'Téléchargement du modèle d’IA… {p} % (une seule fois)',
    sumReadingPart: 'Lecture de la partie {i} sur {n}…',
    sumWriting: 'Rédaction…',
    sumSwitching: 'Passage à un autre modèle d’IA qui fonctionne mieux sur cet appareil…',
    sumNoModel: 'Aucun modèle d’IA local ne fonctionne sur cet appareil. Essayez Chrome avec l’IA intégrée ou un autre ordinateur.',
    readingFileP: "Lecture du fichier… {p} %",
    errNoAudioTrack: "Ce fichier n’a pas de piste audio : il n’y a rien à transcrire.",
    errCodec: "Votre navigateur ne sait pas décoder l’audio de ce fichier ({c}). Essayez Chrome ou Edge, ou convertissez d’abord le fichier en MP3.",
    interruptedMic: "Le micro a été interrompu. L’enregistrement reprendra tout seul quand vous reviendrez sur cet onglet.",
    shareEnded: "Le partage d’écran a été arrêté. Partagez à nouveau pour continuer, ou terminez l’enregistrement.",
    shareAgain: "Partager à nouveau",
    keepOpen: "Vous pouvez changer d’onglet ou réduire le navigateur : l’enregistrement continue tant que cet onglet reste ouvert.",
    nativeSpeechNote: "Sur téléphone, la reconnaissance vocale intégrée du navigateur est utilisée pour que la page ne manque pas de mémoire. Gardez cet écran ouvert. Selon votre appareil, l’audio peut être traité par le fabricant du téléphone (Apple ou Google).",
    pipOpen: "Fenêtre flottante",
    pipHint: "Ouvrez la fenêtre flottante pour suivre le texte pendant que vous travaillez dans d’autres applis.",
    draftFound: "Vous avez une transcription non enregistrée du {t}.",
    draftRestore: "Restaurer",
    draftDiscard: "Supprimer",
  },
};

export default fr;
