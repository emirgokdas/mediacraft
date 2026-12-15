import type { Dict } from './types';

const de: Dict = {
  lang: 'de',
  htmlLang: 'de',
  nativeName: 'Deutsch',
  whisperLang: 'german',
  meta: {
    homeTitle: 'Kostenlose, private Online-Tools',
    homeDescription: 'Kostenlose Tools, die in Ihrem Browser laufen. Ihre Dateien verlassen nie Ihr Gerät. Audio in Text umwandeln, Untertitel erstellen und mehr. Ohne Anmeldung.',
  },
  nav: { tools: 'Tools', about: 'Über uns', language: 'Sprache' , tabs: { home: "Tools", transcribe: "Transkribieren", live: "Live", photo: "Fotos" } },
  footer: { about: 'Über uns', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', contact: 'Kontakt' },
  badges: ['🔒 Kein Upload', '♾️ Keine Limits', '💸 100 % kostenlos', '🙅 Ohne Anmeldung'],
  common: { faq: 'Häufig gestellte Fragen', related: 'Weitere Tools', comingSoon: 'Demnächst', photoTools: "Foto-Tools" },
  banner: { text: 'Diese Seite gibt es auch auf Deutsch.', action: 'Zur deutschen Version', dismiss: 'Schließen' },
  home: {
    h1: 'Kostenlose Tools, die Ihre Dateien nie hochladen',
    lead: 'Jedes Tool auf {site} läuft dank moderner Webtechnik (WebGPU und WebAssembly) vollständig in Ihrem Browser. Audio, Video und Fotos bleiben auf Ihrem Gerät: kein Upload, kein Konto, keine Limits.',
    sections: [
      {
        h2: 'Warum „auf dem Gerät“ wichtig ist',
        p: ['Typische Online-Konverter laden Ihre Dateien auf einen fremden Server, verarbeiten sie dort und schicken das Ergebnis zurück. Das ist bei großen Dateien langsam, oft durch Credits oder Dateigrößen begrenzt, und eine Kopie Ihrer Daten liegt auf dem Server eines Unbekannten. Unsere Tools schicken stattdessen den Verarbeitungscode in Ihren Browser. Ihre Dateien werden lokal gelesen, und das Ergebnis entsteht auf Ihrem eigenen Computer.'],
      },
      {
        h2: 'Warum ist das kostenlos?',
        p: ['Da die rechenintensive Arbeit auf Ihrem Gerät passiert, kostet uns der Betrieb kaum etwas. Das Hosting finanzieren wir mit wenigen Anzeigen, und wir verkaufen Ihre Dateien nie – wir sehen sie nicht einmal.'],
      },
    ],
  },
  upcoming: [],
  tools: {
    audio: {
      slug: 'audio-in-text-umwandeln',
      title: 'Audio in Text umwandeln – kostenlos, privat, ohne Upload',
      h1: 'Audio in Text umwandeln – kostenlos',
      description: 'MP3, WAV, M4A und Videos mit Whisper-KI in Text umwandeln. Kostenlos, unbegrenzt und privat: Alles läuft in Ihrem Browser, nichts wird hochgeladen.',
      lead: 'Verwandeln Sie Interviews, Vorlesungen, Sprachmemos und Podcasts mit dem Whisper-Modell von OpenAI in Text – vollständig in Ihrem Browser. Kein Konto, keine Limits, und Ihre Aufnahme verlässt nie Ihr Gerät.',
      card: { icon: '🎙️', title: 'Audio in Text', description: 'Audio- und Videodateien mit Whisper-KI transkribieren. Kostenlos, unbegrenzt, ohne Upload.' },
      sections: [
        {
          h2: 'So wandeln Sie Audio in Text um',
          ol: [
            '**Wählen Sie „Datei hochladen“** und ziehen Sie Ihre Audio- oder Videodatei hinein – oder „Live aufnehmen“ für Mikrofon oder Meeting.',
            '**Genauigkeit und Sprache wählen.** „Ausgewogen“ passt für die meisten Aufnahmen; „Genau“ und „Beste“ kommen besser mit Akzenten und Lärm zurecht.',
            '**Starten.** Beim ersten Mal wird das Sprachmodell geladen, danach bleibt es im Browser gespeichert.',
            '**Text kopieren oder herunterladen** oder für Untertitel zu SRT/VTT wechseln. Optional daraus Aufgaben, eine Management-Zusammenfassung oder ein Protokoll erstellen.',
          ],
        },
        {
          h2: 'Warum im Browser transkribieren?',
          p: ['Die meisten Online-Transkriptionsdienste laden Ihre Aufnahme auf ihre Server, rechnen pro Minute ab oder begrenzen die Gratisversion auf wenige Minuten. Dieses Tool funktioniert anders: Das Spracherkennungsmodell Whisper wird in Ihren Browser geladen und läuft lokal mit WebGPU oder WebAssembly. So bleiben vertrauliche Meetings, medizinische Diktate oder private Sprachnotizen auf Ihrem Rechner, und Sie können so viel transkribieren, wie Sie möchten.'],
        },
        {
          h2: 'Tipps für bessere Genauigkeit',
          ul: [
            'Wählen Sie die gesprochene Sprache statt „Automatisch erkennen“, wenn Sie sie kennen.',
            'Nutzen Sie „Genau“ oder „Beste“ bei Akzenten, Fachbegriffen oder lauten Aufnahmen.',
            'Aufnahmen mit einer Person nah am Mikrofon liefern die saubersten Ergebnisse.',
            'Text auf Englisch gewünscht? Stellen Sie die Ausgabe auf „Ins Englische übersetzen“ – Whisper übersetzt beim Transkribieren.',
          ],
        },
      ],
      faq: [
        { q: 'Ist dieser Audio-zu-Text-Konverter wirklich kostenlos?', a: 'Ja. Keine Credits, keine Minutenlimits, keine Anmeldung. Die Transkription läuft auf Ihrem eigenen Gerät, daher kostet uns die Verarbeitung nichts; wir finanzieren das Tool mit wenigen Anzeigen.' },
        { q: 'Werden meine Audiodateien auf einen Server hochgeladen?', a: 'Am Computer nicht: Die Datei wird in Ihrem Browser dekodiert und transkribiert; nur das KI-Modell selbst wird einmalig aus einem öffentlichen Modell-Hub geladen. Auf Smartphones kann der Browser das Modell nicht ausführen, daher wird der Ton in kurzen Abschnitten an Cloudflare Workers AI gesendet, transkribiert und nicht gespeichert.' },
        { q: 'Welche Sprachen werden unterstützt?', a: 'Whisper versteht rund 100 Sprachen, darunter Deutsch, Englisch, Französisch, Spanisch, Türkisch, Polnisch und Russisch. Lassen Sie „Automatisch erkennen“ eingestellt oder wählen Sie die Sprache selbst für etwas höhere Genauigkeit.' },
        { q: 'Wie lang darf meine Aufnahme sein?', a: 'Es gibt kein künstliches Limit. Einstündige Aufnahmen funktionieren auf den meisten Laptops problemlos. Sehr lange Dateien brauchen vor allem mehr Speicher und Zeit; auf Smartphones oder älteren Rechnern starten Sie am besten mit „Schnell“ oder „Ausgewogen“.' },
        { q: 'Warum ist es auf meinem Computer langsam?', a: 'Die Geschwindigkeit hängt von Ihrer Hardware ab. Chrome und Edge auf dem Desktop können Ihre Grafikkarte (WebGPU) nutzen, was um ein Vielfaches schneller ist als die CPU. Ohne GPU-Beschleunigung ist „Schnell“ die flotteste Option.' },
        { q: 'Welche Dateiformate kann ich verwenden?', a: 'Alles, was Ihr Browser abspielen kann: MP3, WAV, M4A, AAC, OGG, OPUS, FLAC sowie die Tonspur von MP4-, MOV- und WebM-Videos. Falls eine Datei nicht funktioniert, wandeln Sie sie zuerst in MP3 oder WAV um.' },
      ],
    },
    video: {
      slug: 'video-in-text-umwandeln',
      title: 'Video in Text umwandeln – MP4, MOV & WebM kostenlos',
      h1: 'Video in Text umwandeln',
      description: 'Videos kostenlos online in Text umwandeln. MP4-, MOV- und WebM-Aufnahmen mit Whisper-KI direkt im Browser transkribieren. Kein Upload, keine Limits.',
      lead: 'Erhalten Sie ein schriftliches Transkript von Zoom-Aufzeichnungen, Vorlesungen, Webinaren oder Vlogs. Ihr Video wird lokal von Whisper-KI verarbeitet, bleibt privat, und es gibt kein Längenlimit.',
      card: { icon: '🎬', title: 'Video in Text', description: 'MP4-, MOV- und WebM-Videos in ein Transkript verwandeln.' },
      sections: [
        {
          h2: 'So transkribieren Sie ein Video',
          ol: [
            '**Videodatei auswählen** – vom Computer oder Smartphone.',
            '**Genauigkeit und Sprache wählen.** „Ausgewogen“ reicht für klare Sprache; bei schwierigem Ton „Genau“ oder „Beste“.',
            '**Starten** und zusehen, wie das Transkript während der Verarbeitung erscheint.',
            '**Text kopieren** oder als TXT, SRT oder VTT herunterladen – und optional eine Zusammenfassung erstellen.',
          ],
        },
        {
          h2: 'Wofür Video-Transkripte genutzt werden',
          ul: [
            '**Meeting-Notizen:** Zoom-, Teams- oder Meet-Aufzeichnungen in durchsuchbaren Text verwandeln.',
            '**Lernen:** aufgezeichnete Vorlesungen transkribieren und überfliegen statt erneut ansehen.',
            '**Content-Recycling:** aus einem Video einen Blogartikel, Newsletter oder Social-Media-Text machen.',
            '**Forschungsinterviews:** sensible Interviews transkribieren, ohne sie an Dritte zu senden.',
          ],
        },
      ],
      faq: [
        { q: 'Kann ich ein MP4-Video in Text umwandeln?', a: 'Ja. Ziehen Sie die MP4-Datei ins Tool; Ihr Browser extrahiert die Tonspur und Whisper transkribiert sie. MOV-, WebM- und MKV-Dateien mit gängigen Audio-Codecs funktionieren ebenfalls.' },
        { q: 'Kann ich damit ein YouTube-Video transkribieren?', a: 'Das Tool arbeitet mit Dateien auf Ihrem Gerät. Wenn Ihnen das Video gehört oder Sie es nutzen dürfen, laden Sie die Datei zuerst herunter und ziehen Sie sie dann hierher.' },
        { q: 'Funktionieren große Videodateien?', a: 'Ja, aber Ihr Browser muss die ganze Datei in den Speicher laden, um den Ton zu extrahieren. Bei Videos mit mehreren Gigabyte ist es schneller und sparsamer, zuerst nur die Tonspur (z. B. als MP3) zu exportieren.' },
        { q: 'Ist das Transkript genau genug für Meeting-Notizen?', a: 'Whisper gehört zu den genauesten offenen Spracherkennungsmodellen. Für Meetings mit mehreren Personen nutzen Sie „Genau“ oder „Beste“. Sprechernamen werden nicht automatisch erkannt.' },
        { q: 'Speichern Sie meine Videos?', a: 'Nein. Ihr Video erreicht uns nie. Die gesamte Verarbeitung findet lokal in Ihrem Browser statt, und beim Schließen des Tabs wird alles aus dem Speicher entfernt.' },
      ],
    },
    srt: {
      slug: 'untertitel-generator',
      title: 'Untertitel-Generator – automatische SRT-Untertitel kostenlos',
      h1: 'Kostenloser Untertitel-Generator (SRT)',
      description: 'SRT- und VTT-Untertitel automatisch aus jedem Video oder Audio mit Whisper-KI erstellen. Kostenlos, ohne Wasserzeichen, ohne Upload: läuft in Ihrem Browser.',
      lead: 'Erstellen Sie genaue Untertitel mit Zeitstempeln für YouTube, TikTok, Reels oder Ihren Videoeditor. Video hineinziehen, .srt-Datei erhalten. Kein Wasserzeichen, keine Anmeldung, und Ihr Video verlässt nie Ihren Computer.',
      card: { icon: '💬', title: 'Untertitel-Generator', description: 'Automatisch SRT- oder VTT-Untertitel für jedes Video erstellen.' },
      sections: [
        {
          h2: 'So erstellen Sie Untertitel automatisch',
          ol: [
            '**Video hinzufügen.** MP4, MOV, WebM und die meisten Audioformate funktionieren.',
            '**Sprache wählen.** Die gesprochene Sprache – oder „Ins Englische übersetzen“ für englische Untertitel.',
            '**Erstellen.** Das Tool hört den Ton ab und teilt ihn in getimte Untertitelzeilen.',
            '**SRT oder VTT herunterladen.** Bei YouTube hochladen oder in Premiere Pro, DaVinci Resolve, Final Cut oder CapCut importieren.',
          ],
        },
        {
          h2: 'Warum Untertitel?',
          p: ['Ein großer Teil der Social-Media-Videos wird ohne Ton angesehen – Untertitel halten die Zuschauer im Video. Außerdem machen sie Ihre Inhalte für gehörlose und schwerhörige Menschen zugänglich, helfen Nicht-Muttersprachlern und liefern Suchmaschinen indexierbaren Text, damit Ihre Videos besser gefunden werden.'],
        },
        {
          h2: 'Für das beste Untertitel-Timing',
          ul: [
            '„Genau“ und „Beste“ erzeugen sauberere Satzgrenzen.',
            'Hintergrundmusik kann die Spracherkennung stören. Nutzen Sie eine separate Sprachspur, falls vorhanden.',
            'Prüfen Sie Namen und Markenbegriffe: Die Spracherkennung schreibt sie manchmal lautgetreu.',
          ],
        },
      ],
      faq: [
        { q: 'Was ist eine SRT-Datei?', a: 'SRT (SubRip Subtitle) ist das am weitesten unterstützte Untertitelformat: eine einfache Textdatei mit nummerierten Zeilen, jeweils mit Start- und Endzeit. YouTube, Vimeo, Premiere Pro, DaVinci Resolve, CapCut und VLC akzeptieren es.' },
        { q: 'Was ist der Unterschied zwischen SRT und VTT?', a: 'Sie sind fast identisch. VTT (WebVTT) nutzen HTML5-Videoplayer im Web, SRT bevorzugen Videoeditoren und die meisten Upload-Plattformen. Dieses Tool erzeugt beide aus derselben Transkription.' },
        { q: 'Kann ich englische Untertitel für ein fremdsprachiges Video erstellen?', a: 'Ja. Stellen Sie die Ausgabe auf „Ins Englische übersetzen“. Whisper hört die Originalsprache und erzeugt englische Untertitel mit Zeitstempeln.' },
        { q: 'Wird mein Video irgendwo hochgeladen?', a: 'Nein. Die Tonspur wird von Ihrem Browser extrahiert und verarbeitet. Ihr Video bleibt die ganze Zeit auf Ihrem Gerät.' },
        { q: 'Wie füge ich die SRT-Datei bei YouTube hinzu?', a: 'Öffnen Sie Ihr Video in YouTube Studio, gehen Sie zu „Untertitel“, wählen Sie die Sprache, klicken Sie auf „Datei hochladen“, wählen Sie „Mit Timing“ und dann die hier heruntergeladene .srt-Datei.' },
        { q: 'Kann ich die Untertitel vor dem Herunterladen bearbeiten?', a: 'Das Textfeld zeigt den genauen Dateiinhalt; Sie können ihn in einen beliebigen Texteditor kopieren, Namen oder Wörter korrigieren und mit der Endung .srt speichern. Die meisten Videoeditoren erlauben das Bearbeiten nach dem Import ebenfalls.' },
      ],
    },
    live: {
      slug: 'live-transkription',
      title: 'Live-Transkription mit KI-Zusammenfassung – kostenlos & privat',
      h1: 'Live-Transkription & KI-Zusammenfassung',
      description: 'Mikrofon, Teams- oder Zoom-Meeting oder jede App in Echtzeit mit Whisper-KI transkribieren, dann Aufgaben oder eine Zusammenfassung erhalten. Kostenlos, privat, im Browser.',
      lead: 'Sprechen Sie oder erfassen Sie den Ton eines Teams-, Zoom- oder Meet-Meetings – das Transkript erscheint, während gesprochen wird. Danach wird daraus per Klick eine Aufgabenliste, ein Protokoll oder eine Kunden-Zusammenfassung. Alles auf Ihrem Gerät: kein Upload, keine Anmeldung.',
      card: { icon: '⚡', title: 'Live-Transkription + KI', description: 'Mikrofon, Meetings oder jede App in Echtzeit transkribieren, dann Aufgaben und Zusammenfassungen erhalten.' },
      sections: [
        {
          h2: 'So transkribieren Sie live',
          ol: [
            '**Quelle wählen.** Ihr Mikrofon, der Ton Ihres gesamten Computers (Desktop-Apps wie Teams oder Zoom), ein Browser-Tab oder der Meeting-Modus, der Computerton und Mikrofon kombiniert.',
            '**Genauigkeit und Sprache wählen, dann „Aufnahme starten“** und den Zugriff erlauben, wenn der Browser fragt. Das Sprachmodell wird einmal geladen und dann gespeichert.',
            '**Ganz normal sprechen.** Jeder Satz erscheint kurz nach dem Ende mit Zeitstempel. Sie können jederzeit pausieren und fortsetzen.',
            '**Beenden und zusammenfassen.** Transkript als TXT oder SRT herunterladen und ein Format wählen, etwa Aufgabenliste, Management-Zusammenfassung oder Kunden-Zusammenfassung.',
          ],
        },
        {
          h2: 'Ideal für',
          ul: [
            '**Meeting-Notizen:** Zoom-, Meet- oder Teams-Calls erfassen und am Ende eine Zusammenfassung mit Aufgaben erhalten.',
            '**Vorlesungen und Unterricht:** im Text mitlesen und danach die Kernpunkte wiederholen.',
            '**Diktat:** E-Mails, Notizen oder Blogartikel per Sprache verfassen.',
            '**Barrierefreiheit:** Live-Untertitel für gehörlose und schwerhörige Menschen.',
            '**Interviews:** sensible Gespräche bleiben privat, weil nichts Ihren Computer verlässt.',
          ],
        },
        {
          h2: 'Tipps für genaue Live-Transkription',
          ul: [
            'Nutzen Sie ein Headset oder ein Mikrofon nah am Sprecher und reduzieren Sie Hintergrundgeräusche.',
            'Wählen Sie die gesprochene Sprache statt „Automatisch erkennen“; kurze Sätze werden so besser erkannt.',
            'Kurze Pausen zwischen Sätzen helfen dem Tool, Sprache in saubere Zeilen zu teilen.',
          ],
        },
      ],
      faq: [
        { q: 'Wird mein Mikrofonton an einen Server gesendet?', a: 'Nein. Der Ton wird in Ihrem Browser vom Whisper-Modell erfasst und transkribiert. Nichts wird hochgeladen oder auf einem Server gespeichert, und der Ton wird verworfen, sobald jeder Satz in Text umgewandelt ist.' },
        { q: 'Kann ich ein Zoom-, Teams- oder Google-Meet-Meeting transkribieren?', a: 'Ja. Wählen Sie „Online-Meeting“, um beide Seiten zu erfassen: Wenn der Browser fragt, was geteilt werden soll, wählen Sie „Gesamter Bildschirm“ und aktivieren „Systemaudio teilen“. Das funktioniert mit Desktop-Apps wie Zoom, Teams und Discord unter Windows und ChromeOS. Für Meetings im Browser-Tab können Sie auch „Browser-Tab“ wählen. Informieren Sie die anderen Teilnehmenden immer, dass Sie transkribieren.' },
        { q: 'Kann es den Ton anderer Apps auf meinem Computer erfassen?', a: 'Ja. „Computerton“ erfasst alles, was Ihr Computer abspielt – von Teams und Zoom bis Spotify oder einem Videoplayer. Wählen Sie in Chrome oder Edge unter Windows „Gesamter Bildschirm“ und aktivieren Sie „Systemaudio teilen“. Unter macOS können Browser meist nur den Ton eines Tabs erfassen.' },
        { q: 'Wie funktioniert die KI-Zusammenfassung?', a: 'Nach dem Beenden wählen Sie ein Format: Aufgabenliste, Management-Zusammenfassung, Kunden-Zusammenfassung, Protokoll, Lernnotizen und mehr. In aktuellen Chrome-Versionen kann die integrierte KI des Browsers genutzt werden; sonst läuft ein Sprachmodell auf Ihrer Grafikkarte. In beiden Fällen bleibt der Text auf Ihrem Gerät.' },
        { q: 'Wie „live“ ist die Transkription?', a: 'Das Tool achtet auf natürliche Pausen und transkribiert jeden Satz direkt danach – auf einem Rechner mit GPU meist innerhalb von ein bis zwei Sekunden.' },
        { q: 'Gibt es ein Zeitlimit?', a: 'Nein. Sie können so lange aufnehmen, wie Sie möchten. Bei sehr langen Sitzungen kommt es vor allem darauf an, dass Ihr Gerät mithält; bei der Warnung „Ihr Gerät kommt nicht hinterher“ wechseln Sie zu „Schnell“.' },
        { q: 'Welche Browser werden unterstützt?', a: 'Chrome und Edge auf dem Desktop liefern dank WebGPU die besten Ergebnisse. Firefox und Safari funktionieren ebenfalls über die CPU, aber langsamer. Das Erfassen von Computer- oder Tab-Ton wird derzeit am besten von Chrome und Edge unterstützt.' },
      ],
    },
    bgremove: {
      "slug": "hintergrund-entfernen",
      "title": "Bildhintergrund entfernen – kostenlos, volle Auflösung, ohne Upload",
      "h1": "Hintergrund aus Bildern entfernen",
      "description": "Entfernen Sie den Hintergrund jedes Fotos in Sekunden mit KI. Kostenlos, volle Auflösung, ohne Wasserzeichen und ohne Upload: Das Bild wird im Browser verarbeitet.",
      "lead": "Stellen Sie Personen, Produkte, Haustiere und Objekte automatisch frei und laden Sie ein transparentes PNG in voller Auflösung herunter. Keine Anmeldung, keine Credits, kein Wasserzeichen, und Ihr Foto verlässt nie Ihr Gerät.",
      "card": {
        "icon": "🖼️",
        "title": "Hintergrund entfernen",
        "description": "Motiv freistellen und ein transparentes PNG in voller Auflösung erhalten."
      },
      "sections": [
        {
          "h2": "So entfernen Sie einen Hintergrund",
          "ol": [
            "**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC-Fotos funktionieren. Sie können ein Bild auch mit Strg+V einfügen.",
            "**Ein paar Sekunden warten.** Ein KI-Modell erkennt das Hauptmotiv und trennt es vom Hintergrund. Beim ersten Mal wird das Modell (etwa 45–90 MB) heruntergeladen und anschließend zwischengespeichert.",
            "**Hintergrund wählen.** Transparent lassen oder mit Weiß bzw. einer beliebigen Farbe füllen. Mit dem Schieberegler vergleichen Sie Vorher und Nachher.",
            "**Herunterladen.** Transparente Ergebnisse werden als PNG, farbige Hintergründe als JPG gespeichert, jeweils in Originalauflösung."
          ]
        },
        {
          "h2": "Wofür es sich eignet",
          "ul": [
            "Produktfotos für Onlineshops und Marktplätze, die einen weißen Hintergrund verlangen.",
            "Profilbilder, Porträts im Passbild-Stil und Teamfotos.",
            "Sticker, Thumbnails, Präsentationen und Design-Entwürfe.",
            "Haustiere, Autos, Möbel und die meisten Objekte mit klaren Umrissen."
          ]
        },
        {
          "h2": "Tipps für ein saubereres Ergebnis",
          "p": [
            "Das Modell arbeitet am besten, wenn das Motiv scharf ist und sich vom Hintergrund abhebt. Feine Details wie abstehende Haare oder durchsichtiges Glas sind am schwierigsten; gutes Licht und ein ruhiger Hintergrund helfen. Beginnen Sie für das schärfste Ergebnis mit der größten Version des Fotos: Die Maske wird auf die Originalgröße skaliert, es geht keine Auflösung verloren."
          ]
        }
      ],
      "faq": [
        {
          "q": "Ist es wirklich kostenlos, gibt es ein Wasserzeichen?",
          "a": "Ja, es ist komplett kostenlos, ohne Wasserzeichen, ohne Anmeldung und ohne Begrenzung der Bildanzahl. Die Verarbeitung läuft auf Ihrem eigenen Gerät, deshalb müssen wir nichts berechnen."
        },
        {
          "q": "Wird mein Foto auf einen Server hochgeladen?",
          "a": "Nein. Das KI-Modell wird in Ihren Browser geladen und das Bild lokal verarbeitet. Ihr Foto wird weder an uns noch an Dritte gesendet."
        },
        {
          "q": "Welche Auflösung hat das Ergebnis?",
          "a": "Dieselbe wie Ihr Originalfoto. Viele kostenlose Tools verkleinern das Bild, wenn Sie nicht bezahlen; hier hat der Download immer die volle Auflösung."
        },
        {
          "q": "Warum dauert das erste Bild länger?",
          "a": "Beim ersten Mal lädt Ihr Browser das Modell herunter und speichert es im Cache. Danach dauert jedes neue Bild nur wenige Sekunden, sogar offline."
        },
        {
          "q": "Funktioniert es auf dem Smartphone?",
          "a": "Ja, in aktuellen mobilen Browsern. Auf Smartphones läuft das Modell auf dem Prozessor und kann daher etwas länger brauchen als auf einem Computer mit Grafikkarte."
        },
        {
          "q": "Welches KI-Modell wird verwendet?",
          "a": "Wir nutzen ORMBG, ein offenes Modell zum Entfernen von Hintergründen unter der Apache-2.0-Lizenz, das mit ONNX Runtime in Ihrem Browser läuft."
        }
      ]
    },
    metadata: {
      "slug": "exif-daten-entfernen",
      "title": "EXIF-Daten & GPS-Standort aus Fotos entfernen – kostenlos, ohne Upload",
      "h1": "Foto-Metadaten entfernen (EXIF, GPS)",
      "description": "Versteckte EXIF-Daten in Fotos anzeigen und entfernen: GPS-Standort, Kamera, Datum, Software und mehr. Verlustfrei, kostenlos und privat: nichts wird hochgeladen.",
      "lead": "Jedes Foto enthält versteckte Informationen: wo es aufgenommen wurde, mit welchem Handy, wann und mit welchen Apps es bearbeitet wurde. Sehen Sie genau, was darin steckt, und entfernen Sie es vor dem Teilen, ohne ein einziges Pixel Qualität zu verlieren.",
      "card": {
        "icon": "📍",
        "title": "Foto-Metadaten entfernen",
        "description": "GPS-Standort und EXIF-Daten vor dem Teilen aus Fotos löschen."
      },
      "sections": [
        {
          "h2": "So entfernen Sie EXIF-Daten",
          "ol": [
            "**Fotos hinzufügen.** Wählen Sie eine oder mehrere JPG-, PNG-, WebP- oder HEIC-Dateien aus oder ziehen Sie sie hinein.",
            "**Funde prüfen.** Zu jedem Foto werden die enthaltenen Daten angezeigt, der GPS-Standort ist hervorgehoben.",
            "**Saubere Kopien herunterladen.** Einzeln speichern oder alle zusammen als ZIP-Datei."
          ]
        },
        {
          "h2": "Was entfernt wird und was bleibt",
          "p": [
            "Das Tool entfernt EXIF (Kamera, Einstellungen, Datum und GPS-Standort), XMP- und IPTC-Blöcke (Bearbeitungsverlauf, Software, Autor und Stichwörter), eingebettete Kommentare und zusätzliche Bilder, die Smartphones in der Datei verstecken. Die Bilddaten selbst werden Byte für Byte kopiert, JPG-Fotos werden also **nicht neu komprimiert** und sehen exakt gleich aus. Zwei Dinge bleiben bewusst erhalten: das Farbprofil, damit die Farben stimmen, und die Drehinformation, damit das Foto nicht seitlich angezeigt wird."
          ]
        },
        {
          "h2": "Warum das wichtig ist",
          "ul": [
            "**Standort:** Ein zu Hause aufgenommenes Foto kann jedem, der es herunterlädt, Ihre Adresse verraten.",
            "**Gewohnheiten:** Datum und Uhrzeit zeigen, wann Sie an einem bestimmten Ort sind.",
            "**Gerät:** Handymodell und ähnliche Angaben können Fotos mit Ihnen verknüpfen.",
            "Viele Websites entfernen Metadaten beim Hochladen, aber E-Mails, Cloud-Links, Kleinanzeigen und als „Datei“ oder „Dokument“ gesendete Nachrichten behalten sie oft."
          ]
        }
      ],
      "faq": [
        {
          "q": "Was sind EXIF-Daten?",
          "a": "EXIF sind Informationen, die eine Kamera oder ein Handy in die Fotodatei schreibt: Gerätemodell, Objektiv, Belichtungszeit, Datum und Uhrzeit und oft die genauen GPS-Koordinaten des Aufnahmeorts."
        },
        {
          "q": "Verschlechtert das Entfernen die Qualität?",
          "a": "Nein. Bei JPG, PNG und WebP entfernt das Tool nur die Informationsblöcke und lässt die Bilddaten unverändert, es gibt keinen Qualitätsverlust. HEIC-Fotos werden in ein hochwertiges JPG umgewandelt, wodurch ebenfalls alle Metadaten entfernt werden."
        },
        {
          "q": "Werden meine Fotos hochgeladen?",
          "a": "Nein. Alles geschieht in Ihrem Browser. Die Fotos werden auf Ihrem Gerät gelesen und bereinigt und nie an einen Server gesendet."
        },
        {
          "q": "Entfernen WhatsApp oder Instagram Standortdaten?",
          "a": "Die meisten sozialen Netzwerke entfernen Metadaten beim Posten. Wenn Sie ein Foto jedoch als Datei oder Dokument, per E-Mail, über einen Cloud-Link oder auf vielen Kleinanzeigenportalen senden, wird meist die Originaldatei mit ihren Metadaten geteilt."
        },
        {
          "q": "Wie verhindere ich, dass mein Handy den Standort speichert?",
          "a": "Auf dem iPhone unter Einstellungen → Datenschutz & Sicherheit → Ortungsdienste → Kamera „Nie“ wählen. Unter Android in den Einstellungen der Kamera-App „Standort-Tags“ bzw. „Standort speichern“ deaktivieren."
        }
      ]
    },
    heic: {
      "slug": "heic-in-jpg",
      "title": "HEIC in JPG umwandeln – kostenlos, mehrere Dateien, ohne Upload",
      "h1": "HEIC in JPG umwandeln",
      "description": "iPhone-HEIC-Fotos im Browser in JPG, PNG oder WebP umwandeln. Stapelverarbeitung, einstellbare Qualität, kostenlos und privat: Ihre Fotos werden nie hochgeladen.",
      "lead": "iPhone-Fotos werden als HEIC gespeichert, was viele Windows-Programme, Websites und Formulare nicht akzeptieren. Wandeln Sie sie gesammelt direkt im Browser in JPG um. Kein Upload, keine Limits, keine Anmeldung.",
      "card": {
        "icon": "📱",
        "title": "HEIC in JPG",
        "description": "iPhone-HEIC-Fotos ohne Upload gesammelt in JPG oder PNG umwandeln."
      },
      "sections": [
        {
          "h2": "So wandeln Sie HEIC in JPG um",
          "ol": [
            "**HEIC-Dateien auswählen.** Wählen Sie beliebig viele aus oder ziehen Sie sie hinein.",
            "**Format und Qualität wählen.** JPG mit 90 % ist ein guter Kompromiss aus Größe und Qualität. PNG ist verlustfrei, aber größer.",
            "**Herunterladen.** Jedes Foto einzeln speichern oder alle in einer ZIP-Datei."
          ]
        },
        {
          "h2": "Was ist HEIC?",
          "p": [
            "HEIC (High Efficiency Image Container) ist seit iOS 11 das Standard-Fotoformat auf dem iPhone. Es speichert Fotos bei ähnlicher Qualität in etwa der halben Größe eines JPG. Der Nachteil ist die Kompatibilität: ältere Windows-Versionen, viele Webformulare, Druckdienste und manche Bearbeitungsprogramme können HEIC nicht öffnen. JPG funktioniert überall."
          ]
        },
        {
          "h2": "Bonus für die Privatsphäre",
          "p": [
            "Umgewandelte Fotos übernehmen die ursprünglichen EXIF-Daten nicht, GPS-Standort und Geräteangaben Ihrer iPhone-Fotos landen also nicht im JPG. Wenn Sie prüfen möchten, was ein Foto enthält, nutzen Sie unser Tool zum [Entfernen von Foto-Metadaten](/de/exif-daten-entfernen/)."
          ]
        }
      ],
      "faq": [
        {
          "q": "Ist der HEIC-zu-JPG-Konverter kostenlos?",
          "a": "Ja, kostenlos, ohne Begrenzung der Fotoanzahl und ohne Wasserzeichen."
        },
        {
          "q": "Werden meine Fotos hochgeladen?",
          "a": "Nein. Die Umwandlung läuft in Ihrem Browser mit einer WebAssembly-Version des libheif-Decoders. Ihre Fotos verlassen nie Ihr Gerät."
        },
        {
          "q": "Verliere ich Qualität?",
          "a": "JPG ist ein komprimiertes Format, bei 90–100 % Qualität ist der Unterschied aber nicht sichtbar. Für ein verlustfreies Ergebnis wählen Sie PNG."
        },
        {
          "q": "Kann ich viele Fotos auf einmal umwandeln?",
          "a": "Ja. Wählen Sie beliebig viele HEIC-Dateien aus; sie werden nacheinander umgewandelt und lassen sich zusammen als ZIP herunterladen."
        },
        {
          "q": "Wie speichert mein iPhone Fotos als JPG?",
          "a": "Unter Einstellungen → Kamera → Formate „Maximale Kompatibilität“ wählen. Neue Fotos werden dann als JPG statt HEIC gespeichert."
        }
      ]
    },
    whatsapp: {
      "slug": "whatsapp-sprachnachricht-in-text",
      "title": "WhatsApp-Sprachnachricht in Text umwandeln – kostenlos & privat",
      "h1": "WhatsApp-Sprachnachrichten in Text umwandeln",
      "description": "Wandeln Sie WhatsApp-Sprachnachrichten (.opus) in Sekunden in Text um. Kostenlos, ohne Anmeldung; am Computer verlässt der Ton nie Ihr Gerät. 99 Sprachen.",
      "lead": "Eine lange Sprachnachricht, die Sie gerade nicht anhören können? Speichern Sie sie aus WhatsApp, öffnen Sie sie hier und lesen Sie sie als Text. Funktioniert mit .opus, .ogg, .m4a und .mp3 in 99 Sprachen.",
      "card": {
        "icon": "💬",
        "title": "WhatsApp-Sprachnachricht in Text",
        "description": "WhatsApp-Sprachnachrichten lesen statt anhören."
      },
      "sections": [
        {
          "h2": "So speichern Sie eine WhatsApp-Sprachnachricht",
          "ol": [
            "**Android:** Sprachnachricht gedrückt halten, auf **Teilen** tippen (oder ⋮ → Teilen) und **In Dateien speichern** oder Google Drive wählen. Sprachnachrichten liegen auch im Ordner *WhatsApp/Media/WhatsApp Voice Notes*.",
            "**iPhone:** Sprachnachricht gedrückt halten, **Weiterleiten** antippen, dann unten das Teilen-Symbol und **In Dateien sichern** wählen.",
            "**WhatsApp Web / Desktop:** mit der Maus über die Nachricht fahren, das Menü öffnen und **Herunterladen** wählen."
          ]
        },
        {
          "h2": "So wird daraus Text",
          "ol": [
            "**Gespeicherte Datei auswählen.** WhatsApp-Sprachnachrichten enden meist auf .opus.",
            "**Sprache prüfen.** Sie ist auf die Seitensprache eingestellt; für gemischte Gespräche „Automatisch erkennen“ wählen.",
            "**Lesen, kopieren oder teilen** – oder eine kurze Zusammenfassung langer Nachrichten erstellen."
          ]
        },
        {
          "h2": "Privatsphäre zuerst",
          "p": [
            "Sprachnachrichten sind oft persönlich. Am Computer läuft das Sprachmodell vollständig in Ihrem Browser, die Aufnahme wird nie hochgeladen. Auf Smartphones, deren Browser das Modell nicht ausführen können, wird der Ton in kurzen Abschnitten an Cloudflare Workers AI gesendet, transkribiert und nicht gespeichert."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Dateiformate werden unterstützt?",
          "a": "WhatsApp-Sprachnachrichten (.opus und .ogg) sowie .m4a, .mp3, .wav und die meisten Audio- und Videodateien."
        },
        {
          "q": "Ist es kostenlos?",
          "a": "Ja. Keine Anmeldung, kein Wasserzeichen und keine Begrenzung der Nachrichtenanzahl."
        },
        {
          "q": "Funktioniert es auch für Türkisch, Arabisch oder andere Sprachen?",
          "a": "Ja. Das Whisper-Modell versteht 99 Sprachen. Sie können die Nachricht auch ins Englische übersetzen lassen."
        },
        {
          "q": "Hat WhatsApp keine eigene Transkription?",
          "a": "WhatsApp bietet Transkripte für einige Sprachen und Geräte an. Wenn Ihre Sprache oder Ihr Handy nicht unterstützt wird oder Sie den Text kopieren, speichern oder zusammenfassen möchten, funktioniert dieses Tool mit jeder Sprachnachricht."
        }
      ]
    },
    mp3: {
      "slug": "mp3-in-text",
      "title": "MP3 in Text umwandeln – kostenlos, genau, ohne Upload",
      "h1": "MP3 in Text umwandeln",
      "description": "MP3-Dateien mit OpenAIs Whisper-Modell in Text umwandeln. Kostenlos, 99 Sprachen, Export als TXT, SRT und VTT. Läuft in Ihrem Browser.",
      "lead": "Wandeln Sie MP3-Aufnahmen, Podcasts und Interviews in bearbeitbaren Text um. Die Zeitstempel bleiben erhalten, sodass Sie auch SRT- oder VTT-Untertitel exportieren können.",
      "card": {
        "icon": "🎵",
        "title": "MP3 in Text",
        "description": "MP3-Aufnahmen und Podcasts in bearbeitbaren Text umwandeln."
      },
      "sections": [
        {
          "h2": "So wandeln Sie MP3 in Text um",
          "ol": [
            "**MP3-Datei auswählen.** Lange Dateien sind kein Problem: Der Ton wird abschnittsweise gelesen.",
            "**Modell und Sprache wählen.** Auf Computern mit Grafikkarte wird automatisch das genaueste Modell gewählt.",
            "**Ergebnis herunterladen** als Text, SRT oder VTT – oder eine Zusammenfassung erstellen."
          ]
        },
        {
          "h2": "Tipps für bessere Genauigkeit",
          "ul": [
            "Stellen Sie die Sprache ein, statt sie automatisch erkennen zu lassen, wenn Sie sie kennen.",
            "Aufnahmen mit einer Person nah am Mikrofon liefern das sauberste Ergebnis.",
            "Hintergrundmusik und viele gleichzeitige Sprecher verringern die Genauigkeit."
          ]
        },
        {
          "h2": "Warum nicht irgendwo hochladen?",
          "p": [
            "Die meisten MP3-Konverter laden Ihre Datei auf einen Server und begrenzen die Länge, wenn Sie nicht bezahlen. Hier läuft das Sprachmodell am Computer in Ihrem Browser – ohne Upload und ohne Längenbegrenzung."
          ]
        }
      ],
      "faq": [
        {
          "q": "Gibt es eine Größen- oder Längenbegrenzung?",
          "a": "Es gibt keine feste Grenze. Lange Aufnahmen dauern nur länger; eine Stunde Audio braucht auf einem Computer mit Grafikkarte meist nur wenige Minuten."
        },
        {
          "q": "Kann ich aus einer MP3 Untertitel erstellen?",
          "a": "Ja. Jede Zeile hat Zeitstempel, daher können Sie das Transkript als SRT oder VTT herunterladen."
        },
        {
          "q": "Welche anderen Formate funktionieren?",
          "a": "Neben MP3 auch WAV, M4A, AAC, OGG, OPUS, FLAC sowie Videodateien wie MP4 und MOV."
        },
        {
          "q": "Ist es kostenlos?",
          "a": "Ja, komplett kostenlos und ohne Anmeldung."
        }
      ]
    },
    meeting: {
      "slug": "meeting-transkription",
      "title": "Meeting-Transkription & Zusammenfassung – kostenlos, ohne Bot",
      "h1": "Meetings transkribieren und zusammenfassen",
      "description": "Meeting live aufnehmen oder Aufzeichnung hochladen und Transkript, Aufgabenliste und Zusammenfassung erhalten. Für Zoom, Teams und Google Meet. Kein Bot im Call.",
      "lead": "Erfassen Sie ein Meeting live über Ihr Mikrofon oder die Meeting-App oder laden Sie eine Aufzeichnung hoch – und erhalten Sie Transkript, Aufgabenliste und eine teilbare Zusammenfassung.",
      "card": {
        "icon": "👥",
        "title": "Meeting-Transkription",
        "description": "Meetings transkribieren und in Aufgaben und Zusammenfassungen verwandeln."
      },
      "sections": [
        {
          "h2": "Zwei Möglichkeiten",
          "ul": [
            "**Live:** „Live aufnehmen“ wählen und dann das Mikrofon oder den Meeting-Tab bzw. die App mit Ton teilen. Der Text erscheint während gesprochen wird.",
            "**Aus einer Aufzeichnung:** die von Zoom, Teams oder Google Meet gespeicherte Datei (MP4 oder M4A) hochladen und das Transkript in wenigen Minuten erhalten."
          ]
        },
        {
          "h2": "Vom Transkript zum Protokoll",
          "p": [
            "Wählen Sie nach dem Transkript einen Zusammenfassungsstil: **Aufgabenliste** mit Verantwortlichen und Fristen, **Management-Zusammenfassung**, **Protokoll** oder eine Nachricht an den Kunden. Die Zusammenfassung übernimmt die tatsächlich genannten Namen und Termine."
          ]
        },
        {
          "h2": "Kein Bot in Ihrem Meeting",
          "p": [
            "Viele Meeting-Assistenten treten Ihrem Call als Teilnehmer bei und speichern die Aufnahme auf ihren Servern. Hier tritt niemand bei: Der Ton wird von Ihrem eigenen Browser erfasst und am Computer auf Ihrem eigenen Gerät transkribiert."
          ]
        }
      ],
      "faq": [
        {
          "q": "Funktioniert es mit Zoom, Teams und Google Meet?",
          "a": "Ja. Für Live-Aufnahmen teilen Sie den Meeting-Tab oder die App mit Ton. Für Aufzeichnungen laden Sie die gespeicherte MP4- oder M4A-Datei hoch."
        },
        {
          "q": "Erkennt es, wer spricht?",
          "a": "Noch nicht. Das Transkript ist ein fortlaufender Text mit Zeitstempeln; die Zusammenfassung erfasst dennoch genannte Namen."
        },
        {
          "q": "Muss ich die Teilnehmer informieren?",
          "a": "Ja. Informieren Sie immer alle, bevor Sie ein Meeting aufnehmen oder transkribieren; vielerorts ist das gesetzlich vorgeschrieben."
        },
        {
          "q": "Ist es kostenlos?",
          "a": "Ja, ohne Anmeldung und ohne Begrenzung der Meeting-Länge."
        }
      ]
    },
    lecture: {
      "slug": "vorlesung-transkribieren",
      "title": "Vorlesung transkribieren – Vorlesungen kostenlos in Notizen verwandeln",
      "h1": "Vorlesungen transkribieren",
      "description": "Vorlesungsaufnahmen transkribieren oder eine Veranstaltung live aufnehmen und danach Zusammenfassung und Lernnotizen erhalten. Kostenlos, 99 Sprachen, im Browser.",
      "lead": "Nehmen Sie die Vorlesung live auf oder laden Sie die Aufnahme hoch und erhalten Sie den vollständigen Text plus eine übersichtliche Zusammenfassung zum Lernen. Ideal für Online-Kurse, Seminare und aufgezeichnete Vorlesungen.",
      "card": {
        "icon": "🎓",
        "title": "Vorlesung transkribieren",
        "description": "Vorlesungen und Kurse in durchsuchbaren Text und Lernnotizen verwandeln."
      },
      "sections": [
        {
          "h2": "So funktioniert es",
          "ol": [
            "**Live aufnehmen** über Ihr Mikrofon oder indem Sie den Online-Kurs-Tab mit Ton teilen. Oder eine vorhandene Aufnahme **hochladen**.",
            "**Mitlesen**, während der Text erscheint. Sie können den Tab wechseln, die Aufnahme läuft weiter.",
            "**Notizen erstellen:** einen Zusammenfassungsstil wählen, um die Kernpunkte zu erhalten."
          ]
        },
        {
          "h2": "Lerntipps",
          "ul": [
            "Durchsuchen Sie das Transkript (Strg+F), um die Stelle zu finden, an der ein Thema erklärt wurde.",
            "Exportieren Sie SRT-Untertitel für ein aufgezeichnetes Vorlesungsvideo.",
            "Fragen Sie um Erlaubnis, bevor Sie Lehrende oder Mitstudierende aufnehmen."
          ]
        },
        {
          "h2": "Nach dem ersten Mal auch offline",
          "p": [
            "Am Computer wird das Sprachmodell nach dem ersten Download im Browser gespeichert, sodass Sie spätere Vorlesungen auch ohne Internet transkribieren können."
          ]
        }
      ],
      "faq": [
        {
          "q": "Wie lang darf eine Vorlesung sein?",
          "a": "Es gibt keine Grenze. Live-Aufnahmen funktionieren stundenlang; bei Dateien dauert längeres Audio nur etwas länger."
        },
        {
          "q": "Welche Sprachen werden unterstützt?",
          "a": "99 Sprachen, darunter Deutsch, Englisch, Türkisch, Spanisch, Französisch und Portugiesisch. Eine Vorlesung lässt sich auch ins Englische übersetzen."
        },
        {
          "q": "Ist es für Studierende kostenlos?",
          "a": "Ja, kostenlos für alle und ohne Anmeldung."
        },
        {
          "q": "Kann ich es auf dem Smartphone nutzen?",
          "a": "Ja. Auf Smartphones nutzt die Live-Aufnahme die Spracherkennung des Browsers, hochgeladene Dateien werden in der Cloud transkribiert."
        }
      ]
    },
    compress: {
      "slug": "bild-komprimieren",
      "title": "Bild komprimieren – JPG, PNG & WebP online verkleinern, kostenlos",
      "h1": "Bilder komprimieren",
      "description": "Verkleinern Sie die Dateigröße von JPG-, PNG-, WebP- und HEIC-Bildern im Browser. Stapelverarbeitung, einstellbare Qualität, ohne Upload und ohne Limits.",
      "lead": "Machen Sie Fotos klein genug für E-Mails, Formulare und Websites, ohne sichtbaren Qualitätsverlust. Komprimieren Sie viele Bilder auf einmal; nichts wird hochgeladen.",
      "card": {
        "icon": "🗜️",
        "title": "Bild komprimieren",
        "description": "JPG-, PNG- und WebP-Dateien ohne sichtbaren Qualitätsverlust verkleinern."
      },
      "sections": [
        {
          "h2": "So komprimieren Sie ein Bild",
          "ol": [
            "**Bilder hinzufügen.** Beliebig viele JPG-, PNG-, WebP- oder HEIC-Dateien auswählen oder hineinziehen.",
            "**Qualität einstellen.** 75 % ist ein guter Kompromiss; niedrigere Werte ergeben kleinere Dateien. Sie können auch die Größe begrenzen, etwa auf 1920 px.",
            "**Herunterladen**, einzeln oder alle als ZIP. Die gesamte Ersparnis steht unter der Liste."
          ]
        },
        {
          "h2": "Welches Format soll ich wählen?",
          "ul": [
            "**Automatisch** wählt JPG für Fotos und WebP für Bilder mit Transparenz (PNG, wo WebP nicht unterstützt wird).",
            "**WebP** ist bei gleicher Qualität meist 25–35 % kleiner als JPG und funktioniert in allen aktuellen Browsern.",
            "**Wie Original** behält das Format, etwa wenn ein Formular nur JPG akzeptiert."
          ]
        },
        {
          "h2": "Privat und unbegrenzt",
          "p": [
            "Die Komprimierung läuft mit dem eingebauten Bild-Encoder in Ihrem Browser, Ihre Fotos werden nie hochgeladen. Versteckte EXIF-Daten wie der GPS-Standort werden dabei entfernt, was die Dateien zusätzlich etwas verkleinert."
          ]
        }
      ],
      "faq": [
        {
          "q": "Verschlechtert Komprimieren die Qualität?",
          "a": "JPG und WebP sind verlustbehaftet, aber bei 70–85 % ist der Unterschied kaum sichtbar. Erhöhen Sie die Qualität, wenn Sie Artefakte bemerken."
        },
        {
          "q": "Wie bekomme ich ein Bild unter 100 KB oder 1 MB?",
          "a": "Senken Sie die Qualität und wählen Sie bei Bedarf eine kleinere maximale Größe wie 1280 px. Die Abmessungen haben den größten Einfluss auf die Dateigröße."
        },
        {
          "q": "Warum ist ein Bild gleich geblieben?",
          "a": "Wäre die komprimierte Version größer als das Original, wird das Original behalten. Die Datei war dann meist schon gut optimiert."
        },
        {
          "q": "Werden meine Bilder hochgeladen?",
          "a": "Nein. Alles geschieht auf Ihrem Gerät; die Bilder verlassen Ihren Browser nicht."
        }
      ]
    },
    resize: {
      "slug": "bildgroesse-aendern",
      "title": "Bildgröße ändern – Bilder online in Pixel oder Prozent skalieren",
      "h1": "Bildgröße ändern",
      "description": "Ändern Sie die Größe von JPG-, PNG-, WebP- und HEIC-Bildern auf exakte Pixel oder prozentual, einzeln oder im Stapel. Kostenlos, hochwertig, ohne Upload.",
      "lead": "Ändern Sie Breite und Höhe Ihrer Bilder in Sekunden. Geben Sie exakte Pixel für soziale Medien oder Formulare ein oder skalieren Sie prozentual, auch für viele Bilder gleichzeitig.",
      "card": {
        "icon": "📐",
        "title": "Bildgröße ändern",
        "description": "Bildabmessungen in Pixel oder Prozent ändern, auch im Stapel."
      },
      "sections": [
        {
          "h2": "So ändern Sie die Bildgröße",
          "ol": [
            "**Bilder hinzufügen.** JPG, PNG, WebP und HEIC werden unterstützt, auch mehrere gleichzeitig.",
            "**Prozent oder Pixel wählen.** Bei Pixeln Breite, Höhe oder beides eingeben; „Seitenverhältnis beibehalten“ passt das Bild ein, ohne es zu verzerren.",
            "**Herunterladen**, einzeln oder als ZIP."
          ]
        },
        {
          "h2": "Gängige Größen",
          "ul": [
            "Instagram-Beitrag: 1080 × 1080 (quadratisch) oder 1080 × 1350 (hoch)",
            "Instagram- und TikTok-Story: 1080 × 1920",
            "YouTube-Thumbnail: 1280 × 720",
            "Full-HD-Hintergrund oder Website-Header: 1920 × 1080"
          ]
        },
        {
          "h2": "Hochwertige Skalierung",
          "p": [
            "Bilder werden mit der hochwertigen Neuberechnung des Browsers skaliert, damit Text und Kanten beim Verkleinern scharf bleiben. Ein Bild deutlich größer als das Original zu machen, kann keine Details hinzufügen und wirkt daher weicher."
          ]
        }
      ],
      "faq": [
        {
          "q": "Wie ändere ich die Größe, ohne das Bild zu verzerren?",
          "a": "Lassen Sie „Seitenverhältnis beibehalten“ aktiviert. Das Bild wird in Breite und Höhe eingepasst, die andere Seite wird automatisch berechnet."
        },
        {
          "q": "Kann ich viele Bilder gleichzeitig skalieren?",
          "a": "Ja. Wählen Sie beliebig viele Bilder; alle nutzen dieselben Einstellungen und lassen sich zusammen als ZIP laden."
        },
        {
          "q": "Verringert das Skalieren die Dateigröße?",
          "a": "Ja, kleinere Abmessungen bedeuten eine kleinere Datei. Um die Größe ohne Änderung der Abmessungen zu verringern, nutzen Sie den Bildkomprimierer."
        },
        {
          "q": "Werden meine Bilder hochgeladen?",
          "a": "Nein. Die Größenänderung geschieht in Ihrem Browser; Ihre Bilder verlassen Ihr Gerät nicht."
        }
      ]
    },
    pfp: {
      "slug": "profilbild-erstellen",
      "title": "Profilbild erstellen – zuschneiden & einpassen für Instagram, WhatsApp, X",
      "h1": "Profilbild erstellen",
      "description": "Erstellen Sie ein scharfes Profilbild für Instagram, WhatsApp, X, LinkedIn, TikTok oder YouTube. Kreisvorschau, ganzes Foto einpassen, unscharfer Hintergrund. Kostenlos, ohne Upload.",
      "lead": "Schneiden Sie Ihr Foto zu einem perfekten Kreis zu, prüfen Sie es in winzigen Größen und exportieren Sie die passende Größe für jede Plattform. Oder passen Sie das ganze Foto mit unscharfem Hintergrund ein.",
      "card": {
        "icon": "🙂",
        "title": "Profilbild erstellen",
        "description": "Profilbilder für jede Plattform mit Kreisvorschau zuschneiden."
      },
      "sections": [
        {
          "h2": "So erstellen Sie ein Profilbild",
          "ol": [
            "**Foto auswählen**, vom Handy oder Computer.",
            "**Plattform wählen** und ziehen oder zoomen, bis das Gesicht im Kreis sitzt. „Ganzes Foto einpassen“ behält alles.",
            "**JPG herunterladen** oder in den Fotos sichern und hochladen."
          ]
        },
        {
          "h2": "Warum Profilbilder an Qualität verlieren",
          "p": [
            "Jede Plattform verkleinert Profilbilder, komprimiert sie neu und schneidet sie kreisförmig zu. Bei einem großen, zufällig zugeschnittenen Foto entscheidet die Plattform, was wegfällt. Ein quadratisches, gut zentriertes, scharfes Bild gibt Ihnen die Kontrolle."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Größen werden unterstützt?",
          "a": "Instagram, WhatsApp, X, LinkedIn, TikTok und YouTube. Jede Vorgabe exportiert ein Quadrat in oder über der empfohlenen Größe."
        },
        {
          "q": "Kann ich das ganze Foto ohne Zuschnitt verwenden?",
          "a": "Ja. „Ganzes Foto einpassen“ verkleinert das Bild ins Quadrat und füllt den Rest mit einer unscharfen Kopie oder einer Farbe."
        },
        {
          "q": "Wird mein Foto hochgeladen?",
          "a": "Nein. Alles geschieht in Ihrem Browser."
        }
      ]
    },
    pfp_instagram: {
      "slug": "instagram-profilbild-groesse",
      "title": "Instagram-Profilbild Größe – kostenlos zuschneiden und anpassen",
      "h1": "Instagram-Profilbild erstellen",
      "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige Instagram-Profilbildgröße (320 × 320) zu. Kostenlos, scharf, ohne Upload.",
      "lead": "Platzieren Sie Ihr Gesicht genau so im Kreis, wie Instagram es zeigt, prüfen Sie die Wirkung in kleinen Größen und laden Sie ein scharfes Quadrat herunter.",
      "card": {
        "icon": "🙂",
        "title": "Instagram-Profilbild",
        "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige Instagram-Profilbildgröße (320 × 320) zu."
      },
      "sections": [
        {
          "h2": "So erstellen Sie ein Instagram-Profilbild",
          "ol": [
            "**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC funktionieren.",
            "**Ziehen und zoomen**, bis Ihr Gesicht in der Kreismitte sitzt.",
            "**Das 1080 × 1080 JPG herunterladen** oder am Handy „In Fotos sichern“ antippen und dann in Instagram hochladen."
          ]
        },
        {
          "h2": "Instagram-Profilbildgröße",
          "p": [
            "Instagram speichert Profilbilder mit 320 × 320 Pixeln und zeigt sie als Kreis. Dieses Tool exportiert ein schärferes Quadrat mit 1080 × 1080 Pixeln als hochwertiges JPG, damit Instagram aus einer sauberen Quelle verkleinert statt ein kleines Bild zu vergrößern."
          ]
        },
        {
          "h2": "Tipps für ein klares Profilbild",
          "p": [
            "Instagram zeigt Ihr Foto im Feed mit etwa 110 px und im Profil mit 150 px und komprimiert jeden Upload neu. Gesichter, die den Kreis gut füllen, bleiben erkennbar; unruhige Hintergründe werden zu Rauschen."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Größe sollte ein Instagram-Profilbild haben?",
          "a": "Instagram speichert Profilbilder mit 320 × 320 Pixeln und zeigt sie als Kreis. Laden Sie ein quadratisches Bild hoch; dieses Tool liefert 1080 × 1080 Pixel."
        },
        {
          "q": "Warum sieht mein Instagram-Profilbild unscharf aus?",
          "a": "Plattformen verkleinern und komprimieren Profilbilder neu. Ein scharfes, quadratisches, richtig zugeschnittenes Foto liefert das beste Ergebnis; sehr kleine oder stark gezoomte Fotos verlieren Details."
        },
        {
          "q": "Wird mein Foto hochgeladen?",
          "a": "Nein. Das Foto wird in Ihrem Browser bearbeitet und verlässt Ihr Gerät nicht."
        }
      ]
    },
    pfp_whatsapp: {
      "slug": "whatsapp-profilbild-ohne-zuschneiden",
      "title": "WhatsApp-Profilbild ohne Zuschneiden – ganzes Foto einpassen",
      "h1": "Ganzes Foto als WhatsApp-Profilbild",
      "description": "Machen Sie Ihr ganzes Foto ohne Zuschneiden zum WhatsApp-Profilbild, mit unscharfem oder farbigem Hintergrund. Kostenlos, im Browser, ohne Upload.",
      "lead": "WhatsApp schneidet Ihr Profilbild kreisförmig zu. Behalten Sie das ganze Foto, legen Sie einen unscharfen Hintergrund dahinter und laden Sie ein perfekt passendes Quadrat herunter.",
      "card": {
        "icon": "🙂",
        "title": "WhatsApp-Bild ohne Zuschnitt",
        "description": "Machen Sie Ihr ganzes Foto ohne Zuschneiden zum WhatsApp-Profilbild, mit unscharfem oder farbigem Hintergrund."
      },
      "sections": [
        {
          "h2": "So erstellen Sie ein WhatsApp-Profilbild",
          "ol": [
            "**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC funktionieren.",
            "**„Ganzes Foto einpassen“ antippen** und einen unscharfen oder farbigen Hintergrund wählen.",
            "**Das 1080 × 1080 JPG herunterladen** oder am Handy „In Fotos sichern“ antippen und dann in WhatsApp hochladen."
          ]
        },
        {
          "h2": "WhatsApp-Profilbildgröße",
          "p": [
            "WhatsApp nennt keine offizielle Größe; ein scharfes Quadrat ab 500 × 500 Pixeln funktioniert gut, angezeigt wird ein Kreis. Dieses Tool exportiert ein schärferes Quadrat mit 1080 × 1080 Pixeln als hochwertiges JPG, damit WhatsApp aus einer sauberen Quelle verkleinert statt ein kleines Bild zu vergrößern."
          ]
        },
        {
          "h2": "Tipps für ein klares Profilbild",
          "p": [
            "WhatsApp schneidet immer kreisförmig zu, breite Gruppen- oder Landschaftsfotos verlieren ihre Seiten. „Ganzes Foto einpassen“ verkleinert das Bild und füllt den Rest mit einer unscharfen Kopie oder einer Farbe, nichts wird abgeschnitten."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Größe sollte ein WhatsApp-Profilbild haben?",
          "a": "WhatsApp nennt keine offizielle Größe; ein scharfes Quadrat ab 500 × 500 Pixeln funktioniert gut, angezeigt wird ein Kreis. Laden Sie ein quadratisches Bild hoch; dieses Tool liefert 1080 × 1080 Pixel."
        },
        {
          "q": "Warum sieht mein WhatsApp-Profilbild unscharf aus?",
          "a": "Plattformen verkleinern und komprimieren Profilbilder neu. Ein scharfes, quadratisches, richtig zugeschnittenes Foto liefert das beste Ergebnis; sehr kleine oder stark gezoomte Fotos verlieren Details."
        },
        {
          "q": "Wird mein Foto hochgeladen?",
          "a": "Nein. Das Foto wird in Ihrem Browser bearbeitet und verlässt Ihr Gerät nicht."
        }
      ]
    },
    pfp_x: {
      "slug": "x-profilbild-groesse",
      "title": "X (Twitter)-Profilbild Größe – kostenlos zuschneiden und anpassen",
      "h1": "X (Twitter)-Profilbild erstellen",
      "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige X (Twitter)-Profilbildgröße (400 × 400) zu. Kostenlos, scharf, ohne Upload.",
      "lead": "Platzieren Sie Ihr Gesicht genau so im Kreis, wie X (Twitter) es zeigt, prüfen Sie die Wirkung in kleinen Größen und laden Sie ein scharfes Quadrat herunter.",
      "card": {
        "icon": "🙂",
        "title": "X (Twitter)-Profilbild",
        "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige X (Twitter)-Profilbildgröße (400 × 400) zu."
      },
      "sections": [
        {
          "h2": "So erstellen Sie ein X (Twitter)-Profilbild",
          "ol": [
            "**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC funktionieren.",
            "**Ziehen und zoomen**, bis Ihr Gesicht in der Kreismitte sitzt.",
            "**Das 800 × 800 JPG herunterladen** oder am Handy „In Fotos sichern“ antippen und dann in X (Twitter) hochladen."
          ]
        },
        {
          "h2": "X (Twitter)-Profilbildgröße",
          "p": [
            "X (Twitter) empfiehlt 400 × 400 Pixel und zeigt einen Kreis. Dieses Tool exportiert ein schärferes Quadrat mit 800 × 800 Pixeln als hochwertiges JPG, damit X (Twitter) aus einer sauberen Quelle verkleinert statt ein kleines Bild zu vergrößern."
          ]
        },
        {
          "h2": "Tipps für ein klares Profilbild",
          "p": [
            "X zeigt das Profilbild als Kreis neben jedem Beitrag, oft kleiner als 50 px. Nutzen Sie einen engen Ausschnitt Ihres Gesichts oder ein schlichtes Logo; feiner Text ist nicht lesbar."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Größe sollte ein X (Twitter)-Profilbild haben?",
          "a": "X (Twitter) empfiehlt 400 × 400 Pixel und zeigt einen Kreis. Laden Sie ein quadratisches Bild hoch; dieses Tool liefert 800 × 800 Pixel."
        },
        {
          "q": "Warum sieht mein X (Twitter)-Profilbild unscharf aus?",
          "a": "Plattformen verkleinern und komprimieren Profilbilder neu. Ein scharfes, quadratisches, richtig zugeschnittenes Foto liefert das beste Ergebnis; sehr kleine oder stark gezoomte Fotos verlieren Details."
        },
        {
          "q": "Wird mein Foto hochgeladen?",
          "a": "Nein. Das Foto wird in Ihrem Browser bearbeitet und verlässt Ihr Gerät nicht."
        }
      ]
    },
    pfp_linkedin: {
      "slug": "linkedin-profilbild-groesse",
      "title": "LinkedIn-Profilbild Größe – kostenlos zuschneiden und anpassen",
      "h1": "LinkedIn-Profilbild erstellen",
      "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige LinkedIn-Profilbildgröße (400 × 400) zu. Kostenlos, scharf, ohne Upload.",
      "lead": "Platzieren Sie Ihr Gesicht genau so im Kreis, wie LinkedIn es zeigt, prüfen Sie die Wirkung in kleinen Größen und laden Sie ein scharfes Quadrat herunter.",
      "card": {
        "icon": "🙂",
        "title": "LinkedIn-Profilbild",
        "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige LinkedIn-Profilbildgröße (400 × 400) zu."
      },
      "sections": [
        {
          "h2": "So erstellen Sie ein LinkedIn-Profilbild",
          "ol": [
            "**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC funktionieren.",
            "**Ziehen und zoomen**, bis Ihr Gesicht in der Kreismitte sitzt.",
            "**Das 800 × 800 JPG herunterladen** oder am Handy „In Fotos sichern“ antippen und dann in LinkedIn hochladen."
          ]
        },
        {
          "h2": "LinkedIn-Profilbildgröße",
          "p": [
            "LinkedIn empfiehlt 400 × 400 Pixel und zeigt einen Kreis. Dieses Tool exportiert ein schärferes Quadrat mit 800 × 800 Pixeln als hochwertiges JPG, damit LinkedIn aus einer sauberen Quelle verkleinert statt ein kleines Bild zu vergrößern."
          ]
        },
        {
          "h2": "Tipps für ein klares Profilbild",
          "p": [
            "LinkedIn ist ein berufliches Netzwerk: Ein gut ausgeleuchtetes Porträt von vorn mit ruhigem Hintergrund wirkt am besten. Ein schlichter weißer oder sanft farbiger Hintergrund sieht im Kreis sauber aus."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Größe sollte ein LinkedIn-Profilbild haben?",
          "a": "LinkedIn empfiehlt 400 × 400 Pixel und zeigt einen Kreis. Laden Sie ein quadratisches Bild hoch; dieses Tool liefert 800 × 800 Pixel."
        },
        {
          "q": "Warum sieht mein LinkedIn-Profilbild unscharf aus?",
          "a": "Plattformen verkleinern und komprimieren Profilbilder neu. Ein scharfes, quadratisches, richtig zugeschnittenes Foto liefert das beste Ergebnis; sehr kleine oder stark gezoomte Fotos verlieren Details."
        },
        {
          "q": "Wird mein Foto hochgeladen?",
          "a": "Nein. Das Foto wird in Ihrem Browser bearbeitet und verlässt Ihr Gerät nicht."
        }
      ]
    },
    pfp_tiktok: {
      "slug": "tiktok-profilbild-groesse",
      "title": "TikTok-Profilbild Größe – kostenlos zuschneiden und anpassen",
      "h1": "TikTok-Profilbild erstellen",
      "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige TikTok-Profilbildgröße (200 × 200) zu. Kostenlos, scharf, ohne Upload.",
      "lead": "Platzieren Sie Ihr Gesicht genau so im Kreis, wie TikTok es zeigt, prüfen Sie die Wirkung in kleinen Größen und laden Sie ein scharfes Quadrat herunter.",
      "card": {
        "icon": "🙂",
        "title": "TikTok-Profilbild",
        "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige TikTok-Profilbildgröße (200 × 200) zu."
      },
      "sections": [
        {
          "h2": "So erstellen Sie ein TikTok-Profilbild",
          "ol": [
            "**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC funktionieren.",
            "**Ziehen und zoomen**, bis Ihr Gesicht in der Kreismitte sitzt.",
            "**Das 720 × 720 JPG herunterladen** oder am Handy „In Fotos sichern“ antippen und dann in TikTok hochladen."
          ]
        },
        {
          "h2": "TikTok-Profilbildgröße",
          "p": [
            "TikTok empfiehlt mindestens 200 × 200 Pixel und zeigt einen Kreis. Dieses Tool exportiert ein schärferes Quadrat mit 720 × 720 Pixeln als hochwertiges JPG, damit TikTok aus einer sauberen Quelle verkleinert statt ein kleines Bild zu vergrößern."
          ]
        },
        {
          "h2": "Tipps für ein klares Profilbild",
          "p": [
            "TikTok zeigt das Profilbild in einem kleinen Kreis auf jedem Video. Starker Kontrast zwischen Ihnen und dem Hintergrund hilft, im Feed aufzufallen."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Größe sollte ein TikTok-Profilbild haben?",
          "a": "TikTok empfiehlt mindestens 200 × 200 Pixel und zeigt einen Kreis. Laden Sie ein quadratisches Bild hoch; dieses Tool liefert 720 × 720 Pixel."
        },
        {
          "q": "Warum sieht mein TikTok-Profilbild unscharf aus?",
          "a": "Plattformen verkleinern und komprimieren Profilbilder neu. Ein scharfes, quadratisches, richtig zugeschnittenes Foto liefert das beste Ergebnis; sehr kleine oder stark gezoomte Fotos verlieren Details."
        },
        {
          "q": "Wird mein Foto hochgeladen?",
          "a": "Nein. Das Foto wird in Ihrem Browser bearbeitet und verlässt Ihr Gerät nicht."
        }
      ]
    },
    pfp_youtube: {
      "slug": "youtube-profilbild-groesse",
      "title": "YouTube-Profilbild Größe – kostenlos zuschneiden und anpassen",
      "h1": "YouTube-Profilbild erstellen",
      "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige YouTube-Profilbildgröße (800 × 800) zu. Kostenlos, scharf, ohne Upload.",
      "lead": "Platzieren Sie Ihr Gesicht genau so im Kreis, wie YouTube es zeigt, prüfen Sie die Wirkung in kleinen Größen und laden Sie ein scharfes Quadrat herunter.",
      "card": {
        "icon": "🙂",
        "title": "YouTube-Profilbild",
        "description": "Schneiden Sie Ihr Foto mit Kreisvorschau auf die richtige YouTube-Profilbildgröße (800 × 800) zu."
      },
      "sections": [
        {
          "h2": "So erstellen Sie ein YouTube-Profilbild",
          "ol": [
            "**Foto auswählen.** JPG, PNG, WebP und iPhone-HEIC funktionieren.",
            "**Ziehen und zoomen**, bis Ihr Gesicht in der Kreismitte sitzt.",
            "**Das 800 × 800 JPG herunterladen** oder am Handy „In Fotos sichern“ antippen und dann in YouTube hochladen."
          ]
        },
        {
          "h2": "YouTube-Profilbildgröße",
          "p": [
            "YouTube empfiehlt 800 × 800 Pixel und zeigt einen Kreis. Dieses Tool exportiert ein schärferes Quadrat mit 800 × 800 Pixeln als hochwertiges JPG, damit YouTube aus einer sauberen Quelle verkleinert statt ein kleines Bild zu vergrößern."
          ]
        },
        {
          "h2": "Tipps für ein klares Profilbild",
          "p": [
            "YouTube zeigt das Kanalsymbol als Kreis unter jedem Video und in Kommentaren. Ein markantes Logo oder ein enger Gesichtsausschnitt mit einfarbigem Hintergrund ist klein am besten lesbar."
          ]
        }
      ],
      "faq": [
        {
          "q": "Welche Größe sollte ein YouTube-Profilbild haben?",
          "a": "YouTube empfiehlt 800 × 800 Pixel und zeigt einen Kreis. Laden Sie ein quadratisches Bild hoch; dieses Tool liefert 800 × 800 Pixel."
        },
        {
          "q": "Warum sieht mein YouTube-Profilbild unscharf aus?",
          "a": "Plattformen verkleinern und komprimieren Profilbilder neu. Ein scharfes, quadratisches, richtig zugeschnittenes Foto liefert das beste Ergebnis; sehr kleine oder stark gezoomte Fotos verlieren Details."
        },
        {
          "q": "Wird mein Foto hochgeladen?",
          "a": "Nein. Das Foto wird in Ihrem Browser bearbeitet und verlässt Ihr Gerät nicht."
        }
      ]
    },
  },
  legal: {
    about: {
      slug: 'ueber-uns',
      title: 'Über uns',
      description: 'Über {site}: kostenlose, private Tools, die in Ihrem Browser laufen.',
      sections: [
        {
          h2: '',
          p: [
            '{site} ist eine Sammlung kostenloser Tools für alltägliche Medienaufgaben: Audio transkribieren, Untertitel erstellen, Meetings zusammenfassen – und es kommt noch mehr. Jedes Tool folgt einem Prinzip: **Ihre Dateien sollten Ihr Gerät nie verlassen müssen**.',
            'Moderne Browser können KI-Modelle und Medienverarbeitung mit WebGPU und WebAssembly lokal ausführen. Damit bauen wir Tools, die so leistungsfähig sind wie kostenpflichtige Cloud-Dienste – ohne Upload, Konto oder Nutzungslimits.',
            'Haben Sie eine Idee für ein neues Tool? [Schreiben Sie uns]({contact}).',
          ],
        },
      ],
    },
    privacy: {
      slug: 'datenschutz',
      title: 'Datenschutzerklärung',
      description: 'Datenschutzerklärung von {site}.',
      sections: [
        { h2: '', p: ['Zuletzt aktualisiert: 13. November 2026'] },
        { h2: 'Ihre Dateien', p: ['Die Tools auf {site} verarbeiten Dateien lokal in Ihrem Webbrowser. Audio, Video, Bilder und Dokumente, die Sie mit unseren Tools öffnen, werden **nicht hochgeladen** – weder auf unsere Server noch an Dritte. Wir können sie weder sehen noch speichern oder darauf zugreifen.'] },
        { h2: 'KI-Modelle', p: ['Einige Tools laden beim ersten Gebrauch Open-Source-KI-Modelle (z. B. OpenAI Whisper) aus dem Modell-Hub von Hugging Face. Ihr Browser speichert diese Modelle im Cache, damit sie beim nächsten Mal schneller laden. Die Anfrage zum Laden eines Modells enthält keine Ihrer Dateien.'] },
        { h2: "Smartphones und Cloud-Zusammenfassungen", p: ["Auf Smartphones nutzt die Live-Transkription die integrierte Spracherkennung Ihres Browsers. Je nach Gerät kann der Ton vom Hersteller Ihres Telefons (Apple oder Google) gemäß dessen Datenschutzrichtlinien verarbeitet werden.", "Wenn Sie die **Cloud**-Zusammenfassung wählen (auf Smartphones Standard), wird nur der Transkripttext an Cloudflare Workers AI gesendet, um die Zusammenfassung zu erstellen. Es wird kein Ton gesendet. Der Text wird nicht gespeichert, protokolliert oder zum Training verwendet.", "Auf Smartphones werden Audio- und Videodateien von Cloudflare Workers AI transkribiert: Der Ton wird in kurzen Abschnitten gesendet, transkribiert und nicht gespeichert. Auf Computern läuft die Datei-Transkription immer auf Ihrem Gerät."] },
        {
          h2: 'Werbung und Cookies',
          p: [
            'Wir nutzen Google AdSense, um Anzeigen einzublenden. Drittanbieter, einschließlich Google, verwenden Cookies, um Anzeigen auf Grundlage Ihrer früheren Besuche auf dieser oder anderen Websites auszuliefern. Durch die Werbe-Cookies können Google und seine Partner Ihnen Anzeigen auf Basis Ihrer Besuche auf dieser und/oder anderen Websites im Internet präsentieren.',
            'Sie können personalisierte Werbung in den [Google-Anzeigeneinstellungen](https://www.google.com/settings/ads) deaktivieren oder die Cookie-Nutzung einiger Drittanbieter unter [www.aboutads.info](https://www.aboutads.info/choices/) ablehnen. Weitere Informationen: [Wie Google Daten von Websites nutzt, die Google-Dienste verwenden](https://policies.google.com/technologies/partner-sites).',
            'Besuchern aus dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich und der Schweiz wird vor dem Einsatz personalisierter Werbung oder entsprechender Cookies eine Einwilligungsabfrage angezeigt.',
          ],
        },
        { h2: 'Statistik und Server-Logs', p: ['Wir können datenschutzfreundliche Statistik ohne Cookies (z. B. Cloudflare Web Analytics) nutzen, um Besuche zu zählen. Unser Hosting-Anbieter kann übliche Server-Logs (etwa IP-Adresse, Browsertyp und aufgerufene Seite) zu Sicherheits- und Leistungszwecken speichern. Diese Logs enthalten nie den Inhalt Ihrer Dateien.'] },
        { h2: 'Spracheinstellung', p: ['Wenn Sie eine Sprache für diese Website wählen, wird Ihre Wahl im lokalen Speicher Ihres Browsers abgelegt, damit wir sie uns merken können. Sie wird nie an uns übertragen.'] },
        { h2: 'Kinder', p: ['Diese Website richtet sich nicht an Kinder unter 13 Jahren, und wir erheben wissentlich keine personenbezogenen Daten von ihnen.'] },
        { h2: 'Änderungen', p: ['Wir können diese Erklärung von Zeit zu Zeit aktualisieren. Änderungen werden auf dieser Seite mit neuem Datum veröffentlicht.'] },
        { h2: 'Kontakt', p: ['Fragen zu dieser Erklärung? Schreiben Sie an [{email}](mailto:{email}).'] },
      ],
    },
    terms: {
      slug: 'nutzungsbedingungen',
      title: 'Nutzungsbedingungen',
      description: 'Nutzungsbedingungen von {site}.',
      sections: [
        { h2: '', p: ['Mit der Nutzung von {site} stimmen Sie diesen Bedingungen zu.'] },
        { h2: 'Nutzung der Tools', p: ['Die Tools werden kostenlos und „wie besehen“ ohne jegliche Gewährleistung bereitgestellt. Automatisch erzeugte Ergebnisse wie Transkripte, Untertitel und KI-Zusammenfassungen können Fehler enthalten; bitte prüfen Sie sie, bevor Sie sich darauf verlassen.'] },
        { h2: 'Ihre Inhalte', p: ['Sie sind für die verarbeiteten Dateien verantwortlich und müssen berechtigt sein, sie zu nutzen. Wenn Sie ein Gespräch aufnehmen, stellen Sie sicher, dass alle Beteiligten einverstanden sind. Da die Verarbeitung auf Ihrem Gerät erfolgt, erhalten wir Ihre Inhalte nicht und beanspruchen keinerlei Rechte daran.'] },
        { h2: 'Modelle von Drittanbietern', p: ['Einige Tools nutzen Open-Source-KI-Modelle mit eigenen Lizenzen (z. B. OpenAI Whisper unter der MIT-Lizenz und Meta Llama unter der Llama Community License).'] },
        { h2: 'Haftungsbeschränkung', p: ['Soweit gesetzlich zulässig, haftet {site} nicht für Schäden, die aus der Nutzung oder Nichtnutzbarkeit der Tools entstehen.'] },
        { h2: 'Kontakt', p: ['[{email}](mailto:{email})'] },
      ],
    },
    contact: {
      slug: 'kontakt',
      title: 'Kontakt',
      description: 'Kontakt zu {site}.',
      sections: [
        {
          h2: '',
          p: [
            'Einen Fehler gefunden, einen Funktionswunsch oder eine Idee für ein neues Tool? Schreiben Sie uns an [{email}](mailto:{email}). Wir lesen jede Nachricht.',
            'Bitte senden Sie uns nicht die Dateien, an denen Sie gearbeitet haben: Wir brauchen sie nicht, und sie von unseren Servern fernzuhalten ist genau der Sinn dieser Website. Eine kurze Beschreibung des Problems sowie Browser und Gerät reichen aus.',
          ],
        },
      ],
    },
  },
  profiles: {
    actions: { title: 'Aufgabenliste', description: 'Eine Checkliste mit Verantwortlichen und Fristen, sofern genannt.' },
    executive: { title: 'Management-Zusammenfassung', description: 'Kurzes Briefing für die Führung: Fazit, Entscheidungen, Risiken, nächste Schritte.' },
    client: { title: 'Kunden-Zusammenfassung', description: 'Eine saubere Follow-up-Nachricht, die Sie Kunden schicken können.' },
    minutes: { title: 'Protokoll', description: 'Formelles Protokoll: Themen, Entscheidungen, Aufgaben und offene Fragen.' },
    keypoints: { title: 'Kernpunkte', description: 'Die wichtigsten Gedanken in 5–10 Stichpunkten.' },
    study: { title: 'Lernnotizen', description: 'Für Vorlesungen und Videos: Konzepte, Begriffe und Wiederholungsfragen.' },
    tldr: { title: 'Kurzfassung', description: 'Zwei, drei Sätze – mehr nicht.' },
  },
  pfp: {
    "drop": "Foto auswählen oder hier ablegen",
    "hint": "JPG, PNG, WebP oder HEIC · auch per Strg+V einfügen",
    "choose": "Foto auswählen",
    "privacy": "Ihr Foto wird auf Ihrem Gerät bearbeitet und nie hochgeladen.",
    "platform": "Plattform",
    "preview": "Profilbild-Vorschau",
    "howItLooks": "So wird es aussehen",
    "profileSize": "Profil",
    "feedSize": "Feed",
    "commentSize": "Kommentare",
    "zoom": "Zoom",
    "fitWhole": "Ganzes Foto einpassen",
    "fillCircle": "Kreis füllen",
    "rotate": "Drehen",
    "background": "Hintergrund",
    "bgBlur": "Unscharf",
    "bgWhite": "Weiß",
    "bgBlack": "Schwarz",
    "bgCustom": "Eigene Farbe",
    "dragTip": "Zum Verschieben ziehen, zum Zoomen mit zwei Fingern spreizen oder scrollen. Das Gesicht im Kreis halten.",
    "newPhoto": "Neues Foto",
    "saveShare": "In Fotos sichern",
    "download": "JPG herunterladen",
    "failed": "Dieses Foto konnte nicht geöffnet werden.",
    "spec_instagram": "Instagram speichert Profilbilder mit 320 × 320 und zeigt sie als Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}, das Instagram aus einer sauberen Quelle verkleinert.",
    "spec_whatsapp": "WhatsApp schneidet Profilbilder kreisförmig zu. Mit „Ganzes Foto einpassen“ bleibt das ganze Bild erhalten. Sie erhalten ein JPG mit {s} × {s}.",
    "spec_x": "X empfiehlt 400 × 400 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}.",
    "spec_linkedin": "LinkedIn empfiehlt 400 × 400 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}.",
    "spec_tiktok": "TikTok empfiehlt mindestens 200 × 200 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}.",
    "spec_youtube": "YouTube empfiehlt 800 × 800 und zeigt einen Kreis. Sie erhalten ein scharfes JPG mit {s} × {s}."
  },
  img: {
    "dropMany": "Fotos auswählen oder hier ablegen",
    "dropOne": "Foto auswählen oder hier ablegen",
    "hintHeic": "HEIC oder HEIF · mehrere Dateien gleichzeitig möglich",
    "hintMeta": "JPG, PNG, WebP oder HEIC · mehrere Dateien gleichzeitig möglich",
    "hintBg": "JPG, PNG, WebP oder HEIC · auch per Strg+V einfügen",
    "choose": "Dateien auswählen",
    "privacy": "Ihre Fotos werden auf Ihrem Gerät verarbeitet und nie hochgeladen.",
    "format": "Format",
    "quality": "Qualität",
    "addMore": "Weitere hinzufügen",
    "downloadAll": "Alle herunterladen (ZIP)",
    "download": "Herunterladen",
    "result": "Ergebnis",
    "compare": "Vorher und nachher vergleichen",
    "background": "Hintergrund",
    "bgNone": "Transparent",
    "bgWhite": "Weiß",
    "bgCustom": "Eigene Farbe",
    "newImage": "Neues Foto",
    "downloadPng": "PNG herunterladen",
    "downloadJpg": "JPG herunterladen",
    "waiting": "Wartet…",
    "working": "Wird verarbeitet…",
    "failed": "Diese Datei konnte nicht verarbeitet werden.",
    "notHeic": "Keine HEIC-Datei",
    "unsupported": "Dateityp nicht unterstützt",
    "gps": "Standort",
    "device": "Gerät",
    "date": "Aufgenommen",
    "lens": "Objektiv",
    "software": "Software",
    "author": "Autor",
    "otherFields": "+{n} weitere Felder",
    "noneFound": "Keine versteckten Daten gefunden",
    "cleaned": "{n} Datenblöcke entfernt, kein Qualitätsverlust",
    "alreadyClean": "nichts zu entfernen",
    "cleanedHeic": "in JPG umgewandelt, alle Daten entfernt",
    "loadingModel": "KI-Modell wird geladen… {p} % (nur beim ersten Mal)",
    "removing": "Hintergrund wird entfernt…",
    "bgDone": "Fertig. Schieberegler zum Vergleichen ziehen.",
    "crashedBefore": "Beim letzten Versuch wurde die Seite geschlossen, vermutlich weil der Speicher des Geräts nicht ausreichte. Diesmal werden leichtere Einstellungen verwendet.",
    "liteModel": "Auf Smartphones wird ein leichteres Modell verwendet. Es eignet sich am besten für Fotos von Personen; für Produkte und Objekte nutzen Sie einen Computer.",
    "hintCompress": "JPG, PNG, WebP oder HEIC · mehrere Dateien gleichzeitig möglich",
    "hintResize": "JPG, PNG, WebP oder HEIC · mehrere Dateien gleichzeitig möglich",
    "formatAuto": "Automatisch (empfohlen)",
    "keepFormat": "Wie Original",
    "maxSize": "Max. Größe",
    "original": "Original",
    "resizeBy": "Größe ändern nach",
    "byPercent": "Prozent",
    "bySize": "Pixel",
    "percent": "Größe",
    "width": "Breite",
    "height": "Höhe",
    "keepRatio": "Seitenverhältnis beibehalten",
    "saved": "{p} % kleiner",
    "keptOriginal": "Bereits optimiert, Original behalten",
    "totalSaved": "Gesamt: {a} → {b} ({p} % kleiner)",
    "mobileHint": "Auf dem Smartphone ein kleineres Foto versuchen oder andere Tabs schließen."
  },
  wizard: {
    stepSource: 'Quelle', stepSettings: 'Einstellungen', stepTranscript: 'Transkript', stepSummary: 'Zusammenfassung',
    modeTitle: 'Wie möchten Sie transkribieren?',
    modeSub: 'Alles läuft auf Ihrem Gerät. Ihre Aufnahme wird nie hochgeladen.',
    modeFileTitle: 'Datei hochladen',
    modeFileDesc: 'Audio oder Video von Ihrem Gerät: MP3, WAV, M4A, MP4, MOV und mehr.',
    modeLiveTitle: 'Live aufnehmen',
    modeLiveDesc: 'Ihr Mikrofon, ein Online-Meeting oder der Ton einer beliebigen App.',
    sourceTitle: 'Was sollen wir mithören?',
    sourceSub: 'Wählen Sie die Audioquelle. Sie können jederzeit pausieren oder beenden.',
    srcMicTitle: 'Mikrofon', srcMicDesc: 'Diktat, Sprachnotizen, Präsenz-Meetings oder Vorlesungen.',
    srcMeetingTitle: 'Online-Meeting', srcMeetingDesc: 'Computerton plus Mikrofon: beide Seiten eines Teams-, Zoom- oder Meet-Calls.',
    srcSystemTitle: 'Computerton', srcSystemDesc: 'Alles, was Ihr Computer abspielt, auch Desktop-Apps wie Teams, Zoom oder Discord.',
    srcTabTitle: 'Browser-Tab', srcTabDesc: 'Ein Meeting, Video oder Podcast in einem anderen Tab.',
    hintMeeting: 'Gleich fragt der Browser, was geteilt werden soll: Wählen Sie **Gesamter Bildschirm** und aktivieren Sie **Systemaudio teilen**, dann erlauben Sie das Mikrofon. Nutzen Sie Kopfhörer, damit die Gegenseite nicht doppelt aufgenommen wird.',
    hintSystem: 'Gleich fragt der Browser, was geteilt werden soll: Wählen Sie **Gesamter Bildschirm** und aktivieren Sie **Systemaudio teilen**. Nur der Ton wird verwendet. Funktioniert in Chrome oder Edge unter Windows und ChromeOS.',
    hintTab: 'Wählen Sie gleich den Tab mit Ihrem Meeting oder Video und achten Sie darauf, dass **Tab-Audio teilen** aktiviert ist.',
    fileTitle: 'Datei auswählen',
    fileSub: 'Audio oder Video. Die Verarbeitung erfolgt auf Ihrem Gerät, ohne Upload.',
    fileDrop: 'Datei hierher ziehen oder klicken zum Auswählen',
    settingsTitle: 'Einstellungen', change: 'Ändern', back: '← Zurück', accuracy: 'Genauigkeit',
    modelFast: 'Schnell', modelFastMeta: 'Am flottesten, für klare Sprache',
    modelBalanced: 'Ausgewogen', modelBalancedMeta: 'Empfohlen für die meisten Aufnahmen',
    modelAccurate: 'Genau', modelAccurateMeta: 'Besser bei Akzenten und Lärm',
    modelBest: 'Beste', modelBestMeta: 'Höchste Genauigkeit · nur Dateien, GPU',
    deviceGpu: '⚡ Ihre Grafikkarte wird für schnelle Verarbeitung genutzt.',
    deviceCpu: 'Ihr Browser kann die Grafikkarte nicht nutzen; die Verarbeitung läuft auf der CPU und ist langsamer. Am schnellsten ist Chrome oder Edge auf einem Computer.',
    spokenLanguage: 'Gesprochene Sprache', autoDetect: 'Automatisch erkennen', output: 'Ausgabe',
    outputSame: 'Text in derselben Sprache', outputEnglish: 'Ins Englische übersetzen',
    startRecording: '● Aufnahme starten', transcribeFile: 'Datei transkribieren',
    pause: 'Pause', resume: 'Fortsetzen', stopFinish: 'Beenden',
    liveEmpty: 'Der Text erscheint hier, sobald er erkannt wird…',
    listening: 'Hört zu…', paused: 'Pausiert',
    finishingOne: 'Letzter Satz wird abgeschlossen…', finishingMany: 'Die letzten {n} Abschnitte werden abgeschlossen…',
    fallingBehind: 'Ihr Gerät kommt nicht hinterher ({n} Abschnitte warten). „Schnell“ hält eventuell besser mit.',
    downloadingSpeech: 'Sprachmodell wird geladen… {p} % (einmalig, dann gespeichert)',
    preparing: 'Wird vorbereitet…', readingFile: 'Datei wird gelesen…', transcribing: 'Wird transkribiert… {p} %',
    errGeneric: 'Etwas ist schiefgelaufen: {m}',
    errNoSpeechLive: 'Keine Sprache erkannt. Prüfen Sie, ob die richtige Audioquelle gewählt ist, und versuchen Sie es erneut.',
    errNoSpeechFile: 'In dieser Datei wurde keine Sprache gefunden.',
    errReadFile: 'Diese Datei konnte nicht gelesen werden. Wandeln Sie sie zuerst in MP3 oder WAV um.',
    errCrash: 'Das Sprachmodell ist abgestürzt (evtl. zu wenig Speicher). Versuchen Sie „Schnell“.',
    errDenied: 'Zugriff verweigert. Erlauben Sie den Zugriff im Browser und versuchen Sie es erneut.',
    errNoMic: 'Kein Mikrofon gefunden.',
    errNoAudioTab: 'Es wurde kein Ton geteilt. Wählen Sie einen Browser-Tab und aktivieren Sie „Tab-Audio teilen“.',
    errNoAudioSystem: 'Es wurde kein Ton geteilt. Wählen Sie „Gesamter Bildschirm“ und aktivieren Sie „Systemaudio teilen“.',
    errNoAudioMac: 'Es wurde kein Ton geteilt. Auf dem Mac können Browser meist nur den Ton eines Tabs erfassen. Versuchen Sie die Quelle „Browser-Tab“.',
    resultTitle: 'Ihr Transkript', resultMeta: '{d} Audio · {w} Wörter', seconds: '{n} Sek.', minutes: '{n} Min.',
    share: "Teilen", shareEmail: "E-Mail", shareCopy: "Text kopieren", shareMore: "Weitere Apps…", shareTrimmed: "Gekürzt, da der Text lang ist; laden Sie die Datei für die vollständige Version herunter", sharedWith: "Erstellt mit MediaCraft:", shareTitleTranscript: "Transkript",
    crashedBefore: "Beim letzten Versuch wurde die Seite geschlossen, vermutlich weil der Speicher des Geräts nicht ausreichte. Diesmal wird die Datei in der Cloud transkribiert.", cloudFileNote: "Auf Smartphones ist das Sprachmodell zu groß für den Browser. Der Ton wird daher in kurzen Abschnitten an Cloudflare Workers AI (Whisper large-v3-turbo) gesendet und transkribiert. Der Ton wird nicht gespeichert.", trCloudBusy: "Das heutige kostenlose Kontingent für Cloud-Transkription ist aufgebraucht. Versuchen Sie es später erneut oder nutzen Sie einen Computer, auf dem die Transkription lokal läuft.", trCloudFailed: "Die Cloud-Transkription ist fehlgeschlagen. Bitte versuchen Sie es erneut.",
    tabText: 'Text', copy: 'Kopieren', copied: 'Kopiert ✓', download: 'Herunterladen',
    askTitle: 'Möchten Sie eine KI-Zusammenfassung?',
    askText: 'Machen Sie aus diesem Transkript eine Aufgabenliste, eine Management-Zusammenfassung, eine Kunden-Zusammenfassung und mehr. Auch das läuft auf Ihrem Gerät.',
    noThanks: 'Nein, danke', yesSummarize: 'Ja, zusammenfassen', newTranscription: 'Neue Transkription starten', createSummary: 'Zusammenfassung erstellen',
    profileTitle: 'Welche Art von Zusammenfassung brauchen Sie?', profileSub: 'Wählen Sie ein Format. Danach können Sie ein anderes ausprobieren.',
    summaryLanguage: 'Sprache der Zusammenfassung', sumLangSame: 'Wie das Transkript', sumLangEnglish: 'Englisch',
    engine: 'KI-Engine', backToTranscript: '← Zurück zum Transkript',
    engCloud: "Cloud-KI (Cloudflare)", engHintCloud: "Nur der Transkripttext wird zum Zusammenfassen an Cloudflare gesendet – kein Ton, und der Text wird nicht gespeichert. Kein Download nötig, funktioniert auch auf dem Smartphone.", sumCloudBusy: "Das heutige kostenlose Kontingent für Cloud-Zusammenfassungen ist aufgebraucht. Versuchen Sie es später erneut oder nutzen Sie die lokale Engine am Computer.", sumCloudFailed: "Die Cloud-Zusammenfassung konnte gerade nicht erstellt werden. Bitte versuchen Sie es erneut.", sumCloudOffline: "Für Cloud-Zusammenfassungen ist eine Internetverbindung nötig.", 
    engPrompt: 'Integrierte KI von Chrome', engLlm: 'Lokales KI-Modell (auf Ihrer GPU)', engSummarizer: 'Integrierter Chrome-Zusammenfasser (einfach)',
    engHintLlm: 'Bei der ersten Zusammenfassung wird ein KI-Modell geladen (ca. 2 GB), was einige Minuten dauern kann. Danach ist es im Browser gespeichert und startet in Sekunden.',
    engHintSummarizer: 'Diese Engine erstellt einfachere Zusammenfassungen und schreibt auf Englisch.',
    engNone: 'KI-Zusammenfassungen benötigen Chrome oder Edge auf einem Computer mit WebGPU-fähiger Grafikkarte oder Chrome mit integrierter KI. Ihr Transkript finden Sie im vorherigen Schritt.',
    showTranscript: 'Transkript anzeigen', tryAnother: '← Anderes Format ausprobieren', starting: 'Wird gestartet…',
    errSummary: 'Die Zusammenfassung konnte nicht erstellt werden: {m}',
    sumPreparingChrome: 'Integrierte KI von Chrome wird vorbereitet…',
    sumChromeDownloading: 'Chrome lädt sein KI-Modell… {p} % (einmalig)',
    sumDownloadingModel: 'KI-Modell wird geladen… {p} % (einmalig, dann gespeichert)',
    sumReadingPart: 'Teil {i} von {n} wird gelesen…',
    sumWriting: 'Wird geschrieben…',
    sumSwitching: 'Wechsel zu einem KI-Modell, das auf diesem Gerät besser läuft…',
    sumNoModel: 'Keines der lokalen KI-Modelle läuft auf diesem Gerät. Versuchen Sie Chrome mit integrierter KI oder einen anderen Computer.',
    readingFileP: "Datei wird gelesen… {p} %",
    errNoAudioTrack: "Diese Datei hat keine Tonspur – es gibt nichts zu transkribieren.",
    errCodec: "Ihr Browser kann den Ton dieser Datei nicht dekodieren ({c}). Versuchen Sie Chrome oder Edge oder wandeln Sie die Datei zuerst in MP3 um.",
    interruptedMic: "Das Mikrofon wurde unterbrochen. Die Aufnahme läuft automatisch weiter, sobald Sie zu diesem Tab zurückkehren.",
    shareEnded: "Die Bildschirmfreigabe wurde beendet. Teilen Sie erneut, um fortzufahren, oder beenden Sie die Aufnahme.",
    shareAgain: "Erneut teilen",
    keepOpen: "Sie können den Tab wechseln oder den Browser minimieren – die Aufnahme läuft weiter, solange dieser Tab geöffnet bleibt.",
    nativeSpeechNote: "Auf Smartphones wird die integrierte Spracherkennung des Browsers verwendet, damit der Seite nicht der Speicher ausgeht. Lassen Sie diesen Bildschirm geöffnet. Je nach Gerät kann der Ton vom Hersteller Ihres Telefons (Apple oder Google) verarbeitet werden.",
    pipOpen: "Schwebendes Fenster",
    pipHint: "Öffnen Sie das schwebende Fenster, um mitzulesen, während Sie in anderen Apps arbeiten.",
    draftFound: "Sie haben ein nicht gespeichertes Transkript vom {t}.",
    draftRestore: "Wiederherstellen",
    draftDiscard: "Verwerfen",
  },
};

export default de;
