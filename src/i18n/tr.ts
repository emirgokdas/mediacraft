import type { Dict } from './types';

const tr: Dict = {
  lang: 'tr',
  htmlLang: 'tr',
  nativeName: 'Türkçe',
  whisperLang: 'turkish',
  meta: {
    homeTitle: 'Ücretsiz ve Gizli Online Araçlar',
    homeDescription: 'Tarayıcınızda çalışan ücretsiz araçlar. Dosyalarınız cihazınızdan hiç çıkmaz. Sesi yazıya çevirin, altyazı oluşturun ve daha fazlası. Üyelik yok.',
  },
  nav: { tools: 'Araçlar', about: 'Hakkında', language: 'Dil' , tabs: { home: "Araçlar", transcribe: "Yazıya çevir", live: "Canlı", photo: "Fotoğraf" } },
  footer: { about: 'Hakkında', privacy: 'Gizlilik Politikası', terms: 'Kullanım Şartları', contact: 'İletişim' },
  badges: ['🔒 Yükleme yok', '♾️ Sınır yok', '💸 Tamamen ücretsiz', '🙅 Üyelik yok'],
  common: { faq: 'Sık sorulan sorular', related: 'Diğer araçlar', comingSoon: 'Yakında', photoTools: "Fotoğraf araçları" },
  banner: { text: 'Bu sayfanın Türkçe sürümü var.', action: 'Türkçeye geç', dismiss: 'Kapat' },
  home: {
    h1: 'Dosyalarınızı hiç yüklemeyen ücretsiz araçlar',
    lead: '{site} üzerindeki her araç modern web teknolojileriyle (WebGPU ve WebAssembly) tamamen tarayıcınızda çalışır. Ses, video ve fotoğraflarınız cihazınızda kalır: yükleme yok, hesap yok, sınır yok.',
    sections: [
      {
        h2: '“Cihazda çalışma” neden önemli?',
        p: ['Çoğu online dönüştürücü dosyanızı uzak bir sunucuya yükler, orada işler ve sonucu geri gönderir. Bu, büyük dosyalarda yavaştır, çoğu zaman kredi ya da dosya boyutu sınırına takılır ve verinizin bir kopyası tanımadığınız birinin sunucusunda kalır. Bizim araçlarımız ise işlemi yapan kodu tarayıcınıza gönderir. Açtığınız dosyalar yerel olarak okunur ve sonuç kendi bilgisayarınızda oluşturulur.'],
      },
      {
        h2: 'Nasıl ücretsiz olabiliyor?',
        p: ['Ağır iş sizin cihazınızda yapıldığı için bu araçları çalıştırmak bize neredeyse hiçbir maliyet çıkarmaz. Barındırma masrafını az sayıda reklamla karşılıyoruz; işlediğiniz dosyaları asla satmıyoruz, hatta görmüyoruz bile.'],
      },
    ],
  },
  upcoming: [],
  tools: {
    audio: {
      slug: 'sesi-yaziya-cevirme',
      title: 'Ses Kaydını Yazıya Dökme ve Metne Çevirme – Ücretsiz',
      h1: 'Ses Kaydını Yazıya Dökme',
      description: 'Ses kaydını, sesli notu ya da ses dosyasını Whisper yapay zekâsıyla metne çevirin. MP3, WAV, M4A ve video desteklenir. Ücretsiz, sınırsız, kayıt gerekmez.',
      lead: 'Röportajları, dersleri, sesli notları ve podcast’leri OpenAI’nin Whisper modeliyle metne dönüştürün; model tamamen tarayıcınızda çalışır. Hesap yok, sınır yok ve sesiniz cihazınızdan hiç çıkmaz.',
      card: { icon: '🎙️', title: 'Sesi Yazıya Çevirme', description: 'Ses ve video dosyalarını Whisper yapay zekâsıyla yazıya dökün. Ücretsiz, sınırsız, yüklemesiz.' },
      sections: [
        {
          h2: 'Ses kaydı yazıya nasıl çevrilir?',
          ol: [
            '**“Dosya yükle”yi seçin** ve ses ya da video dosyanızı bırakın; mikrofonunuzu veya bir toplantıyı kullanmak için “Canlı kaydet”i seçin.',
            '**Hassasiyeti ve dili seçin.** Çoğu kayıt için “Dengeli” yeterlidir; “Hassas” ve “En iyi” aksan ve gürültüyle daha iyi başa çıkar.',
            '**Başlatın.** İlk kullanımda konuşma modeli indirilir; sonrasında tarayıcınızda saklanır.',
            '**Metni kopyalayın ya da indirin**, altyazı için SRT/VTT’ye geçin. İsterseniz metni aksiyon listesine, yönetici özetine ya da toplantı tutanağına dönüştürün.',
          ],
        },
        {
          h2: 'Sesli notu yazıya çevirme',
          p: ['Telefonunuzdaki sesli notları da metne çevirebilirsiniz. iPhone’da Ses Kayıtları uygulamasında kayda dokunup **Paylaş → Dosyalar’a Kaydet**’i, Android’de ses kaydedici uygulamasında **Paylaş**’ı seçin; ardından dosyayı buradan açın. Sesli notlar genellikle M4A ya da MP3 olarak kaydedilir ve ikisi de desteklenir. WhatsApp sesli mesajları için [WhatsApp sesli mesajı yazıya çevirme](/tr/whatsapp-sesli-mesaj-yaziya-cevirme/) sayfasına bakın.'],
        },
        {
          h2: 'Neden tarayıcıda yazıya dökmeli?',
          p: ['Çoğu online transkripsiyon hizmeti kaydınızı kendi sunucularına yükler, dakika başına ücret alır ya da ücretsiz sürümü birkaç dakikayla sınırlar. Bu araç farklı çalışır: Whisper konuşma tanıma modeli tarayıcınıza indirilir ve WebGPU ya da WebAssembly ile yerel olarak çalışır. Böylece gizli toplantılar, tıbbi notlar veya kişisel ses kayıtları bilgisayarınızda kalır ve istediğiniz kadar kayıt yazıya dökebilirsiniz.'],
        },
        {
          h2: 'Daha doğru sonuç için ipuçları',
          ul: [
            'Konuşulan dili biliyorsanız “Otomatik algıla” yerine onu seçin.',
            'Aksanlı konuşma, teknik terimler ya da gürültülü kayıtlar için “Hassas” veya “En iyi” ayarını kullanın.',
            'Mikrofona yakın tek konuşmacılı kayıtlar en temiz sonucu verir.',
            'Metni İngilizce mi istiyorsunuz? Çıktıyı “İngilizceye çevir” yapın; Whisper yazıya dökerken çevirir.',
          ],
        },
      ],
      faq: [
        { q: 'Bu ses-yazı dönüştürücü gerçekten ücretsiz mi?', a: 'Evet. Kredi yok, dakika sınırı yok, üyelik yok. Yazıya dökme işlemi kendi cihazınızda yapıldığı için dosyanızı işlemek bize hiçbir maliyet çıkarmaz; aracı sayfadaki birkaç reklamla ücretsiz tutuyoruz.' },
        { q: 'Ses dosyalarım bir sunucuya yükleniyor mu?', a: 'Bilgisayarda hayır: dosyanız tarayıcınızın içinde çözülür ve yazıya dökülür; yalnızca yapay zekâ modeli bir kez açık bir model deposundan indirilir. Telefonlarda tarayıcı modeli çalıştıramadığı için ses kısa parçalar halinde Cloudflare Workers AI’ya gönderilip yazıya çevrilir ve saklanmaz.' },
        { q: 'Hangi diller destekleniyor?', a: 'Whisper Türkçe, İngilizce, Almanca, Fransızca, İspanyolca, Arapça ve Rusça dahil yaklaşık 100 dili anlar. Dili “Otomatik algıla”da bırakabilir ya da biraz daha iyi doğruluk için kendiniz seçebilirsiniz.' },
        { q: 'Kaydım ne kadar uzun olabilir?', a: 'Yapay bir sınır yok. Bir saatlik kayıtlar çoğu dizüstü bilgisayarda sorunsuz çalışır. Çok uzun dosyalar daha fazla bellek ve zaman ister; telefonlarda ya da eski bilgisayarlarda “Hızlı” veya “Dengeli” ayarıyla başlayın.' },
        { q: 'Bilgisayarımda neden yavaş?', a: 'Hız donanımınıza bağlıdır. Masaüstündeki Chrome ve Edge ekran kartınızı (WebGPU) kullanabilir; bu, işlemciyle çalışmaktan kat kat hızlıdır. Ekran kartı hızlandırması yoksa en hızlı seçenek “Hızlı” ayarıdır.' },
        { q: 'Hangi dosya biçimlerini kullanabilirim?', a: 'Tarayıcınızın oynatabildiği her şeyi: MP3, WAV, M4A, AAC, OGG, OPUS, FLAC ve MP4, MOV, WebM videolarının ses kanalı. Bir dosya açılmazsa önce MP3 ya da WAV’a çevirip tekrar deneyin.' },
      ],
    },
    video: {
      slug: 'videoyu-yaziya-cevirme',
      title: 'Videoyu Yazıya Çevirme – MP4, MOV, WebM Ücretsiz',
      h1: 'Videoyu Yazıya Çevirme',
      description: 'Videoyu ücretsiz olarak yazıya dökün. MP4, MOV ve WebM kayıtlarını Whisper yapay zekâsıyla doğrudan tarayıcınızda metne çevirin. Yükleme yok, sınır yok.',
      lead: 'Zoom kayıtlarının, derslerin, webinarların ya da vlogların yazılı dökümünü alın. Videonuz Whisper yapay zekâsıyla yerel olarak işlenir; gizli kalır ve uzunluk sınırı yoktur.',
      card: { icon: '🎬', title: 'Videoyu Yazıya Çevirme', description: 'MP4, MOV ve WebM videolarını metne dönüştürün.' },
      sections: [
        {
          h2: 'Video nasıl yazıya dökülür?',
          ol: [
            '**Video dosyasını seçin**, bilgisayarınızdan ya da telefonunuzdan.',
            '**Hassasiyeti ve dili seçin.** Net konuşmalar için “Dengeli” iyidir; zor kayıtlar için “Hassas” ya da “En iyi”yi seçin.',
            '**Başlatın** ve metnin işlendikçe ekrana gelişini izleyin.',
            '**Metni kopyalayın** ya da TXT, SRT veya VTT olarak indirin; isterseniz özet de oluşturun.',
          ],
        },
        {
          h2: 'Video dökümleri ne işe yarar?',
          ul: [
            '**Toplantı notları:** Zoom, Teams ya da Meet kayıtlarını aranabilir metne çevirin.',
            '**Ders çalışma:** kaydedilmiş dersleri yazıya döküp tekrar izlemek yerine hızla gözden geçirin.',
            '**İçerik üretimi:** bir videoyu blog yazısına, bültene ya da sosyal medya metnine dönüştürün.',
            '**Araştırma görüşmeleri:** hassas röportajları üçüncü bir tarafa göndermeden yazıya dökün.',
          ],
        },
      ],
      faq: [
        { q: 'MP4 videoyu yazıya çevirebilir miyim?', a: 'Evet. MP4 dosyasını araca bırakın; tarayıcınız ses kanalını ayırır, Whisper da yazıya döker. Yaygın ses biçimlerini kullanan MOV, WebM ve MKV dosyaları da çalışır.' },
        { q: 'YouTube videosunu bununla yazıya dökebilir miyim?', a: 'Bu araç cihazınızdaki dosyalarla çalışır. Video size aitse ya da kullanma izniniz varsa önce dosyayı indirip buraya bırakın.' },
        { q: 'Büyük video dosyaları çalışır mı?', a: 'Evet, ancak tarayıcınızın sesi ayırmak için dosyanın tamamını belleğe alması gerekir. Gigabaytlarca büyüklükteki videolarda önce yalnızca sesi (örneğin MP3 olarak) dışa aktarmak daha hızlıdır ve daha az bellek kullanır.' },
        { q: 'Döküm toplantı notu için yeterince doğru mu?', a: 'Whisper, açık kaynaklı en doğru konuşma tanıma modellerinden biridir. Birden fazla konuşmacının olduğu toplantılarda “Hassas” ya da “En iyi” ayarını kullanın. Konuşmacı isimleri otomatik algılanmaz.' },
        { q: 'Videolarımı saklıyor musunuz?', a: 'Hayır. Videonuz bize hiç ulaşmaz. Tüm işlem tarayıcınızda yerel olarak yapılır; sekmeyi kapattığınızda her şey bellekten silinir.' },
      ],
    },
    srt: {
      slug: 'otomatik-altyazi-olusturma',
      title: 'Otomatik Altyazı Oluşturma – Ücretsiz SRT Altyazı Oluşturucu',
      h1: 'Otomatik Altyazı Oluşturucu (SRT)',
      description: 'Her video veya ses dosyası için Whisper yapay zekâsıyla otomatik SRT ve VTT altyazı oluşturun. Ücretsiz, filigransız, yüklemesiz: tarayıcınızda çalışır.',
      lead: 'YouTube, TikTok, Reels ya da video düzenleyiciniz için zaman kodlu, doğru altyazılar oluşturun. Videoyu bırakın, .srt dosyasını alın. Filigran yok, üyelik yok ve videonuz bilgisayarınızdan hiç çıkmaz.',
      card: { icon: '💬', title: 'Otomatik Altyazı (SRT)', description: 'Her video için otomatik SRT veya VTT altyazı oluşturun.' },
      sections: [
        {
          h2: 'Otomatik altyazı nasıl oluşturulur?',
          ol: [
            '**Videonuzu ekleyin.** MP4, MOV, WebM ve çoğu ses biçimi çalışır.',
            '**Dili seçin.** Konuşulan dili seçin ya da İngilizce altyazı için “İngilizceye çevir”i seçin.',
            '**Oluşturun.** Araç sesi dinler ve zaman kodlu altyazı satırlarına böler.',
            '**SRT veya VTT indirin.** YouTube’a yükleyin ya da Premiere Pro, DaVinci Resolve, Final Cut veya CapCut’a aktarın.',
          ],
        },
        {
          h2: 'Videolarınıza neden altyazı eklemelisiniz?',
          p: ['Sosyal medya videolarının büyük kısmı sessiz izleniyor; altyazılar izleyiciyi videoda tutar. Altyazılar ayrıca içeriğinizi işitme engelli izleyiciler için erişilebilir kılar, anadili farklı olanların takip etmesini kolaylaştırır ve arama motorlarına dizine ekleyebilecekleri metin sunarak videolarınızın keşfedilmesine yardımcı olur.'],
        },
        {
          h2: 'En iyi altyazı zamanlaması için',
          ul: [
            '“Hassas” ve “En iyi” ayarları daha temiz cümle sınırları üretir.',
            'Arka plan müziği konuşma tanımayı zorlaştırabilir. Ayrı bir ses kanalınız varsa onu kullanın.',
            'İsimleri ve marka adlarını kontrol edin: konuşma tanıma bunları bazen okunduğu gibi yazar.',
          ],
        },
      ],
      faq: [
        { q: 'SRT dosyası nedir?', a: 'SRT (SubRip Subtitle) en yaygın desteklenen altyazı biçimidir. Her biri başlangıç ve bitiş zamanına sahip numaralı satırlardan oluşan düz bir metin dosyasıdır. YouTube, Vimeo, Premiere Pro, DaVinci Resolve, CapCut ve VLC bu biçimi kabul eder.' },
        { q: 'SRT ile VTT arasındaki fark nedir?', a: 'Neredeyse aynıdırlar. VTT (WebVTT) web’deki HTML5 video oynatıcılarının kullandığı biçimdir; SRT ise video düzenleyicilerin ve çoğu yükleme platformunun tercihidir. Bu araç aynı dökümden ikisini de oluşturur.' },
        { q: 'Başka dildeki bir video için İngilizce altyazı oluşturabilir miyim?', a: 'Evet. Çıktıyı “İngilizceye çevir” yapın. Whisper orijinal dili dinler ve zaman kodlu İngilizce altyazı üretir.' },
        { q: 'Videom bir yere yükleniyor mu?', a: 'Hayır. Ses kanalı tarayıcınız tarafından ayrılır ve işlenir. Videonuz baştan sona cihazınızda kalır.' },
        { q: 'SRT dosyasını YouTube’a nasıl eklerim?', a: 'YouTube Studio’da videonuzu açın, Altyazılar bölümüne gidin, dili seçin, “Dosya yükle”ye tıklayın, “Zamanlamalı” seçeneğini işaretleyin ve buradan indirdiğiniz .srt dosyasını seçin.' },
        { q: 'Altyazıları indirmeden önce düzenleyebilir miyim?', a: 'Metin kutusu dosyanın tam içeriğini gösterir; herhangi bir metin düzenleyiciye kopyalayıp isimleri veya kelimeleri düzeltebilir ve .srt uzantısıyla kaydedebilirsiniz. Çoğu video düzenleyici de içe aktardıktan sonra altyazıları düzenlemenize izin verir.' },
      ],
    },
    live: {
      slug: 'canli-transkripsiyon',
      title: 'Canlı Konuşmayı Yazıya Çevirme ve Yapay Zekâ Özeti – Ücretsiz',
      h1: 'Canlı Transkripsiyon ve Yapay Zekâ Özeti',
      description: 'Mikrofonunuzu, Teams veya Zoom görüşmenizi ya da herhangi bir uygulamayı Whisper ile anlık yazıya dökün; ardından aksiyon listesi veya özet alın. Ücretsiz, gizli, tarayıcıda.',
      lead: 'Konuşun ya da bir Teams, Zoom veya Meet görüşmesinin sesini yakalayın; metin siz konuştukça ekrana gelsin. Bitince tek tıkla aksiyon listesine, toplantı tutanağına ya da müşteri özetine dönüştürün. Hepsi cihazınızda: yükleme yok, üyelik yok.',
      card: { icon: '⚡', title: 'Canlı Transkripsiyon + Özet', description: 'Mikrofonu, toplantıyı ya da herhangi bir uygulamayı anlık yazıya dökün, sonra aksiyon listesi ve özet alın.' },
      sections: [
        {
          h2: 'Canlı ses nasıl yazıya dökülür?',
          ol: [
            '**Kaynağı seçin.** Mikrofonunuz, bilgisayarınızın tüm sesi (Teams veya Zoom gibi masaüstü uygulamaları), bir tarayıcı sekmesi ya da bilgisayar sesiyle mikrofonu birleştiren online toplantı modu.',
            '**Hassasiyeti ve dili seçip “Kaydı başlat”a tıklayın**, tarayıcı sorduğunda izin verin. Konuşma modeli bir kez indirilir, sonra saklanır.',
            '**Normal konuşun.** Her cümle bitirdikten kısa süre sonra zaman damgasıyla görünür. İstediğiniz an duraklatıp devam edebilirsiniz.',
            '**Durdurun ve özetleyin.** Dökümü TXT ya da SRT olarak indirin, ardından aksiyon listesi, yönetici özeti veya müşteri özeti gibi bir biçim seçin.',
          ],
        },
        {
          h2: 'Kimler için ideal?',
          ul: [
            '**Toplantı notları:** Zoom, Meet veya Teams görüşmesini kaydedin, bitince aksiyon listeli özet alın.',
            '**Dersler:** dersi metin olarak takip edin, sonra ana noktaları gözden geçirin.',
            '**Dikte:** e-postaları, notları ya da blog yazılarını konuşarak yazın.',
            '**Erişilebilirlik:** işitme engelliler için canlı altyazı.',
            '**Görüşmeler:** hiçbir şey bilgisayarınızdan çıkmadığı için hassas konuşmaları gizli tutun.',
          ],
        },
        {
          h2: 'Daha doğru canlı transkripsiyon için ipuçları',
          ul: [
            'Kulaklıklı mikrofon ya da konuşmacıya yakın bir mikrofon kullanın, arka plan gürültüsünü azaltın.',
            '“Otomatik algıla” yerine konuşulan dili seçin; dil bilindiğinde kısa ifadeler daha iyi tanınır.',
            'Cümleler arasındaki kısa duraklamalar aracın konuşmayı temiz satırlara bölmesine yardımcı olur.',
          ],
        },
      ],
      faq: [
        { q: 'Mikrofon sesim bir sunucuya gönderiliyor mu?', a: 'Hayır. Ses, tarayıcınızın içinde Whisper yapay zekâ modeliyle yakalanır ve yazıya dökülür. Hiçbir şey sunucuya yüklenmez ya da kaydedilmez; her cümle metne dönüştükten hemen sonra ses silinir.' },
        { q: 'Zoom, Teams veya Google Meet görüşmesini yazıya dökebilir miyim?', a: 'Evet. Görüşmenin iki tarafını da yakalamak için “Online toplantı”yı seçin: tarayıcı neyi paylaşacağınızı sorduğunda “Tüm ekran”ı seçin ve “Sistem sesini de paylaş”ı açın. Bu, Windows ve ChromeOS’ta Zoom, Teams, Discord gibi masaüstü uygulamalarıyla çalışır. Tarayıcı sekmesinde çalışan toplantılar için “Tarayıcı sekmesi”ni de seçebilirsiniz. Yazıya döktüğünüzü diğer katılımcılara mutlaka bildirin.' },
        { q: 'Bilgisayarımdaki diğer uygulamaların sesini dinleyebilir mi?', a: 'Evet. “Bilgisayar sesi” Teams ve Zoom’dan Spotify’a ya da bir video oynatıcıya kadar bilgisayarınızın çaldığı her şeyi yakalar. Windows’ta Chrome veya Edge ile “Tüm ekran”ı seçip “Sistem sesini de paylaş”ı açın. macOS’ta tarayıcılar genellikle yalnızca bir sekmenin sesini yakalayabilir.' },
        { q: 'Yapay zekâ özeti nasıl çalışıyor?', a: 'Kaydı durdurduğunuzda bir özet biçimi seçersiniz: aksiyon listesi, yönetici özeti, müşteri özeti, toplantı tutanağı, ders notları ve daha fazlası. Chrome’un güncel sürümlerinde tarayıcının yerleşik yapay zekâsı kullanılabilir; aksi halde ekran kartınızda bir dil modeli çalışır. Her iki durumda da metin cihazınızda kalır.' },
        { q: 'Transkripsiyon ne kadar “canlı”?', a: 'Araç doğal duraklamaları dinler ve her cümleyi ya da ifadeyi bitirdiğiniz anda yazıya döker; ekran kartı olan bir bilgisayarda genellikle bir iki saniye içinde.' },
        { q: 'Süre sınırı var mı?', a: 'Hayır. İstediğiniz kadar kayıt yapabilirsiniz. Çok uzun oturumlar daha çok cihazınızın yetişebilmesine bağlıdır; “cihazınız geride kalıyor” uyarısını görürseniz “Hızlı” ayarına geçin.' },
        { q: 'Hangi tarayıcılar destekleniyor?', a: 'WebGPU sayesinde en iyi sonucu masaüstündeki Chrome ve Edge verir. Firefox ve Safari de işlemciyle çalışır ama daha yavaştır. Bilgisayar veya sekme sesini yakalama şu an en iyi Chrome ve Edge’de destekleniyor.' },
      ],
    },
    bgremove: {
      "slug": "arka-plan-silme",
      "title": "Fotoğraf Arka Planı Silme – Ücretsiz, Tam Çözünürlük, Yüklemesiz",
      "h1": "Fotoğraf Arka Planı Silme",
      "description": "Yapay zekâ ile fotoğrafın arka planını saniyeler içinde silin. Ücretsiz, tam çözünürlük, filigransız ve yüklemesiz: fotoğraf tarayıcınızda işlenir.",
      "lead": "İnsanları, ürünleri, evcil hayvanları ve nesneleri otomatik olarak dekupe edin, saydam PNG’yi tam çözünürlükte indirin. Kayıt yok, kredi yok, filigran yok; fotoğrafınız cihazınızdan hiç çıkmaz.",
      "card": {
        "icon": "🖼️",
        "title": "Arka Plan Silme",
        "description": "Fotoğraftaki nesneyi dekupe edin, tam çözünürlükte saydam PNG alın."
      },
      "sections": [
        {
          "h2": "Arka plan nasıl silinir?",
          "ol": [
            "**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir. Ctrl+V ile yapıştırabilirsiniz de.",
            "**Birkaç saniye bekleyin.** Yapay zekâ modeli ana nesneyi bulur ve arka plandan ayırır. İlk seferde model (yaklaşık 45–90 MB) indirilir ve sonra saklanır.",
            "**Arka planı seçin.** Saydam bırakın ya da beyaz veya istediğiniz bir renkle doldurun. Kaydırıcıyı sürükleyerek önce ve sonrayı karşılaştırın.",
            "**İndirin.** Saydam sonuçlar PNG, renkli arka planlar JPG olarak, orijinal çözünürlükte kaydedilir."
          ]
        },
        {
          "h2": "En iyi sonuç verdiği alanlar",
          "ul": [
            "Beyaz arka plan isteyen e-ticaret siteleri ve pazar yerleri için ürün fotoğrafları.",
            "Profil fotoğrafları, vesikalık tarzı portreler ve ekip fotoğrafları.",
            "Çıkartmalar, kapak görselleri, sunumlar ve tasarım taslakları.",
            "Evcil hayvanlar, arabalar, mobilyalar ve belirgin hatları olan çoğu nesne."
          ]
        },
        {
          "h2": "Daha temiz bir dekupe için ipuçları",
          "p": [
            "Model, nesne net olduğunda ve arka plandan ayrıştığında en iyi sonucu verir. Uçuşan saç telleri ya da cam gibi saydam yüzeyler en zor kısımlardır; iyi ışık ve sade bir arka plan işe yarar. En keskin sonuç için elinizdeki en büyük fotoğrafla başlayın: maske orijinal boyuta ölçeklenir, çözünürlük kaybolmaz."
          ]
        }
      ],
      "faq": [
        {
          "q": "Gerçekten ücretsiz mi, filigran var mı?",
          "a": "Evet, tamamen ücretsiz. Filigran, kayıt ya da fotoğraf sayısı sınırı yok. İşlem kendi cihazınızda çalıştığı için ücret almamıza gerek kalmıyor."
        },
        {
          "q": "Fotoğrafım bir sunucuya yükleniyor mu?",
          "a": "Hayır. Yapay zekâ modeli tarayıcınıza indirilir ve fotoğraf yerel olarak işlenir. Fotoğrafınız bize ya da başka birine gönderilmez."
        },
        {
          "q": "Sonuç hangi çözünürlükte?",
          "a": "Orijinal fotoğrafınızla aynı. Birçok ücretsiz araç para ödemezseniz görüntüyü küçültür; burada indirdiğiniz dosya her zaman tam çözünürlüktedir."
        },
        {
          "q": "İlk fotoğraf neden daha yavaş?",
          "a": "İlk seferde tarayıcınız arka plan silme modelini indirip önbelleğe kaydeder. Sonrasında her yeni fotoğraf birkaç saniye sürer, internet olmadan bile çalışır."
        },
        {
          "q": "Telefonda çalışır mı?",
          "a": "Evet, güncel mobil tarayıcılarda çalışır. Telefonlarda model işlemcide çalıştığı için ekran kartlı bir bilgisayara göre biraz daha uzun sürebilir."
        },
        {
          "q": "Hangi yapay zekâ modeli kullanılıyor?",
          "a": "Apache 2.0 lisanslı açık kaynak arka plan silme modeli ORMBG’yi, tarayıcınızda ONNX Runtime ile çalıştırıyoruz."
        }
      ]
    },
    metadata: {
      "slug": "fotograf-exif-silme",
      "title": "Fotoğraftan EXIF ve Konum Bilgisi Silme – Ücretsiz, Yüklemesiz",
      "h1": "Fotoğraf Bilgilerini Silme (EXIF, GPS)",
      "description": "Fotoğraflardaki gizli EXIF bilgilerini görün ve silin: GPS konumu, telefon modeli, tarih, yazılım ve daha fazlası. Kayıpsız, ücretsiz ve yüklemesiz.",
      "lead": "Çektiğiniz her fotoğraf gizli bilgiler taşır: nerede, hangi telefonla, ne zaman çekildiği ve hangi uygulamalarla düzenlendiği. İçinde tam olarak ne olduğunu görün ve paylaşmadan önce silin; tek bir piksel kalite kaybı olmadan.",
      "card": {
        "icon": "📍",
        "title": "Fotoğraf Bilgisi Silme",
        "description": "Paylaşmadan önce fotoğraflardaki konum ve EXIF bilgilerini silin."
      },
      "sections": [
        {
          "h2": "EXIF bilgisi nasıl silinir?",
          "ol": [
            "**Fotoğraflarınızı ekleyin.** Bir ya da birden çok JPG, PNG, WebP veya HEIC dosyası seçin veya sürükleyin.",
            "**Bulunanlara bakın.** Her fotoğrafın içindeki gizli bilgiler listelenir; GPS konumu kırmızıyla vurgulanır.",
            "**Temiz kopyaları indirin.** Tek tek ya da hepsini bir ZIP dosyası olarak kaydedin."
          ]
        },
        {
          "h2": "Ne siliniyor, ne korunuyor?",
          "p": [
            "Araç; EXIF (kamera, ayarlar, tarih ve GPS konumu), XMP ve IPTC bloklarını (düzenleme geçmişi, yazılım, yazar ve anahtar kelimeler), gömülü yorumları ve telefonların dosyaya gizlediği ek görüntüleri siler. Görüntü verisi bayt bayt kopyalanır; yani JPG fotoğraflar **yeniden sıkıştırılmaz** ve birebir aynı görünür. İki şey bilerek korunur: renklerin doğru kalması için renk profili ve fotoğrafın yan görünmemesi için döndürme bilgisi."
          ]
        },
        {
          "h2": "Neden önemli?",
          "ul": [
            "**Konum:** Evde çekilmiş bir fotoğraf, dosyayı indiren herkese adresinizi gösterebilir.",
            "**Alışkanlıklar:** Tarih ve saatler, belirli bir yerde ne zaman bulunduğunuzu ortaya koyar.",
            "**Cihaz:** Telefon modeli ve benzeri bilgiler fotoğrafları size bağlayabilir.",
            "Birçok site yüklemede bu bilgileri siler; ama e-posta, bulut bağlantıları, ilan siteleri ve “dosya” ya da “belge” olarak gönderilen mesajlar genellikle korur."
          ]
        }
      ],
      "faq": [
        {
          "q": "EXIF bilgisi nedir?",
          "a": "EXIF, kamera ya da telefonun fotoğraf dosyasına yazdığı bilgidir: cihaz modeli, lens, deklanşör hızı, tarih ve saat, çoğu zaman da fotoğrafın çekildiği yerin tam GPS koordinatları."
        },
        {
          "q": "Bilgileri silmek kaliteyi düşürür mü?",
          "a": "Hayır. JPG, PNG ve WebP dosyalarında araç yalnızca bilgi bloklarını siler, görüntü verisine dokunmaz; kalite kaybı olmaz. HEIC fotoğraflar yüksek kaliteli JPG’ye dönüştürülür, bu da tüm bilgileri siler."
        },
        {
          "q": "Fotoğraflarım yükleniyor mu?",
          "a": "Hayır. Her şey tarayıcınızda gerçekleşir. Fotoğraflar cihazınızda okunur ve temizlenir, hiçbir sunucuya gönderilmez."
        },
        {
          "q": "WhatsApp veya Instagram konum bilgisini siler mi?",
          "a": "Çoğu sosyal ağ paylaşırken bilgileri siler. Ancak fotoğrafı dosya ya da belge olarak, e-postayla, bulut bağlantısıyla veya birçok ilan sitesinde gönderdiğinizde genellikle orijinal dosya bilgileriyle birlikte paylaşılır."
        },
        {
          "q": "Telefonumun fotoğraflara konum eklemesini nasıl engellerim?",
          "a": "iPhone’da Ayarlar → Gizlilik ve Güvenlik → Konum Servisleri → Kamera yolunu izleyip “Hiçbir Zaman”ı seçin. Android’de Kamera uygulamasının ayarlarından “Konum etiketi” ya da “Konumu kaydet” seçeneğini kapatın."
        }
      ]
    },
    heic: {
      "slug": "heic-jpg-cevirme",
      "title": "HEIC’i JPG’ye Çevirme – Ücretsiz, Toplu, Yüklemesiz",
      "h1": "HEIC’i JPG’ye Çevirme",
      "description": "iPhone HEIC fotoğraflarını tarayıcınızda JPG, PNG ya da WebP’ye dönüştürün. Toplu dönüştürme, ayarlanabilir kalite, ücretsiz ve yüklemesiz.",
      "lead": "iPhone fotoğrafları HEIC olarak kaydedilir ve birçok Windows programı, web sitesi ve form bu biçimi kabul etmez. Fotoğraflarınızı tarayıcınızda toplu olarak JPG’ye çevirin. Yükleme yok, sınır yok, kayıt yok.",
      "card": {
        "icon": "📱",
        "title": "HEIC’i JPG’ye Çevirme",
        "description": "iPhone HEIC fotoğraflarını yüklemeden toplu olarak JPG ya da PNG’ye çevirin."
      },
      "sections": [
        {
          "h2": "HEIC dosyası JPG’ye nasıl çevrilir?",
          "ol": [
            "**HEIC dosyalarınızı seçin.** İstediğiniz kadar dosya seçebilir ya da sürükleyip bırakabilirsiniz.",
            "**Biçimi ve kaliteyi seçin.** %90 kalitede JPG, boyut ile kalite arasında iyi bir dengedir. PNG kayıpsızdır ama daha büyüktür.",
            "**İndirin.** Her fotoğrafı ayrı ayrı ya da hepsini tek bir ZIP dosyası olarak kaydedin."
          ]
        },
        {
          "h2": "HEIC nedir?",
          "p": [
            "HEIC (High Efficiency Image Container), iOS 11’den bu yana iPhone’ların varsayılan fotoğraf biçimidir. Fotoğrafları benzer kalitede, JPG’nin yaklaşık yarısı boyutunda saklar. Dezavantajı uyumluluktur: Windows’un eski sürümleri, birçok web formu, baskı hizmetleri ve bazı düzenleme uygulamaları HEIC dosyalarını açamaz. JPG ise her yerde çalışır."
          ]
        },
        {
          "h2": "Gizlilik için bir artı",
          "p": [
            "Dönüştürülen fotoğraflar orijinal EXIF bilgilerini taşımaz; yani iPhone fotoğraflarınızdaki GPS konumu ve cihaz bilgileri JPG’ye aktarılmaz. Bir fotoğrafın içinde ne olduğunu görmek isterseniz [fotoğraf bilgisi silme](/tr/fotograf-exif-silme/) aracımızı kullanın."
          ]
        }
      ],
      "faq": [
        {
          "q": "HEIC’i JPG’ye çevirme aracı ücretsiz mi?",
          "a": "Evet, ücretsiz. Fotoğraf sayısında sınır ve filigran yok."
        },
        {
          "q": "Fotoğraflarım yükleniyor mu?",
          "a": "Hayır. Dönüştürme, libheif çözücüsünün WebAssembly sürümüyle tarayıcınızda çalışır. Fotoğraflarınız cihazınızdan çıkmaz."
        },
        {
          "q": "Kalite kaybı olur mu?",
          "a": "JPG sıkıştırılmış bir biçimdir, ancak %90–100 kalitede fark gözle görülmez. Kayıpsız bir sonuç istiyorsanız PNG’yi seçin."
        },
        {
          "q": "Birden çok fotoğrafı aynı anda çevirebilir miyim?",
          "a": "Evet. İstediğiniz kadar HEIC dosyası seçin; sırayla dönüştürülür ve hepsini tek bir ZIP olarak indirebilirsiniz."
        },
        {
          "q": "iPhone’un fotoğrafları JPG olarak kaydetmesini nasıl sağlarım?",
          "a": "Ayarlar → Kamera → Formatlar yolunu izleyip “En Uyumlu”yu seçin. Yeni fotoğraflar HEIC yerine JPG olarak kaydedilir."
        }
      ]
    },
    whatsapp: {
      "slug": "whatsapp-sesli-mesaj-yaziya-cevirme",
      "title": "WhatsApp Sesli Mesajı Yazıya Çevirme – Ücretsiz ve Gizli",
      "h1": "WhatsApp Sesli Mesajını Yazıya Çevirme",
      "description": "WhatsApp sesli mesajlarını (.opus) saniyeler içinde yazıya çevirin. Ücretsiz, kayıt yok; bilgisayarda ses cihazınızdan hiç çıkmaz. 99 dil desteklenir.",
      "lead": "Şu an dinleyemediğiniz uzun bir sesli mesaj mı geldi? WhatsApp’tan kaydedin, burada açın ve yazı olarak okuyun. .opus, .ogg, .m4a ve .mp3 dosyalarıyla, 99 dilde çalışır.",
      "card": {
        "icon": "💬",
        "title": "WhatsApp Sesli Mesajı Yazıya Çevirme",
        "description": "WhatsApp sesli mesajlarını dinlemek yerine yazı olarak okuyun."
      },
      "sections": [
        {
          "h2": "WhatsApp sesli mesajı nasıl kaydedilir?",
          "ol": [
            "**Android:** sesli mesaja basılı tutun, **Paylaş**’a dokunun (ya da ⋮ → Paylaş) ve **Dosyalara kaydet** ya da Google Drive’ı seçin. Sesli mesajlar *WhatsApp/Media/WhatsApp Voice Notes* klasöründe de durur.",
            "**iPhone:** sesli mesaja basılı tutun, **İlet**’e dokunun, alttaki paylaş simgesine basın ve **Dosyalar’a Kaydet**’i seçin.",
            "**WhatsApp Web / Masaüstü:** sesli mesajın üzerine gelin, menüyü açın ve **İndir**’i seçin."
          ]
        },
        {
          "h2": "Yazıya nasıl çevrilir?",
          "ol": [
            "**Kaydettiğiniz dosyayı seçin.** WhatsApp sesli mesajlarının uzantısı genellikle .opus’tur.",
            "**Dili kontrol edin.** Sayfanın diline göre ayarlıdır; karışık dilli konuşmalar için “Otomatik algıla”yı seçin.",
            "**Okuyun, kopyalayın ya da paylaşın.** Uzun mesajlar için kısa bir özet de alabilirsiniz."
          ]
        },
        {
          "h2": "Gizlilik önce gelir",
          "p": [
            "Sesli mesajlar çoğu zaman kişiseldir. Bilgisayarda konuşma modeli tamamen tarayıcınızda çalışır, kayıt hiçbir yere yüklenmez. Modeli çalıştıramayan telefon tarayıcılarında ise ses kısa parçalar halinde Cloudflare Workers AI’ya gönderilip yazıya çevrilir ve saklanmaz."
          ]
        }
      ],
      "faq": [
        {
          "q": "Hangi dosya biçimleri destekleniyor?",
          "a": "WhatsApp sesli mesajları (.opus ve .ogg) ile .m4a, .mp3, .wav ve çoğu ses ve video dosyası."
        },
        {
          "q": "Ücretsiz mi?",
          "a": "Evet. Kayıt, filigran ya da mesaj sayısı sınırı yok."
        },
        {
          "q": "Türkçe, Arapça ya da başka dillerdeki mesajları çevirir mi?",
          "a": "Evet. Whisper modeli 99 dili anlar. İsterseniz mesajı İngilizceye de çevirebilirsiniz."
        },
        {
          "q": "WhatsApp’ın kendi yazıya çevirme özelliği yok mu?",
          "a": "WhatsApp bazı dillerde ve cihazlarda döküm sunuyor. Diliniz ya da telefonunuz desteklenmiyorsa veya metni kopyalamak, saklamak, özetlemek istiyorsanız bu araç her sesli mesajla çalışır."
        }
      ]
    },
    mp3: {
      "slug": "mp3-yaziya-cevirme",
      "title": "MP3’ü Yazıya Çevirme – Ücretsiz, Doğru, Yüklemesiz",
      "h1": "MP3 Dosyasını Yazıya Çevirme",
      "description": "MP3 dosyalarını OpenAI’nin Whisper modeliyle metne dönüştürün. Ücretsiz, 99 dil, TXT, SRT ve VTT olarak indirme. Tarayıcınızda çalışır.",
      "lead": "MP3 kayıtlarını, podcast’leri ve röportajları düzenlenebilir metne dönüştürün. Döküm zaman damgalarını korur; SRT ya da VTT altyazı olarak da indirebilirsiniz.",
      "card": {
        "icon": "🎵",
        "title": "MP3’ü Yazıya Çevirme",
        "description": "MP3 kayıtlarını ve podcast’leri düzenlenebilir metne çevirin."
      },
      "sections": [
        {
          "h2": "MP3 nasıl yazıya çevrilir?",
          "ol": [
            "**MP3 dosyanızı seçin.** Uzun dosyalar sorun değil; ses parça parça okunur.",
            "**Model ve dili seçin.** Ekran kartlı bilgisayarlarda en doğru model otomatik seçilir.",
            "**Sonucu indirin:** düz metin, SRT ya da VTT olarak; isterseniz özet de çıkarın."
          ]
        },
        {
          "h2": "Daha doğru sonuç için ipuçları",
          "ul": [
            "Biliyorsanız konuşulan dili otomatik algılama yerine elle seçin.",
            "Mikrofona yakın tek kişinin konuştuğu kayıtlar en temiz sonucu verir.",
            "Arka plan müziği ve aynı anda konuşan çok kişi doğruluğu düşürür."
          ]
        },
        {
          "h2": "Neden bir yere yüklemeyesiniz?",
          "p": [
            "Çoğu MP3 dönüştürücü dosyanızı bir sunucuya yükler ve ödeme yapmazsanız süreyi sınırlar. Burada, bilgisayarda konuşma modeli tarayıcınızda çalışır; yükleme de süre sınırı da yoktur."
          ]
        }
      ],
      "faq": [
        {
          "q": "Dosya boyutu ya da süre sınırı var mı?",
          "a": "Sabit bir sınır yok. Uzun kayıtlar yalnızca daha uzun sürer; ekran kartlı bir bilgisayarda bir saatlik ses genellikle birkaç dakikada biter."
        },
        {
          "q": "MP3’ten altyazı alabilir miyim?",
          "a": "Evet. Her satırın zaman damgası olduğu için dökümü SRT ya da VTT olarak indirebilirsiniz."
        },
        {
          "q": "Başka hangi biçimler çalışır?",
          "a": "MP3’ün yanında WAV, M4A, AAC, OGG, OPUS, FLAC ve MP4, MOV gibi video dosyaları."
        },
        {
          "q": "Ücretsiz mi?",
          "a": "Evet, tamamen ücretsiz ve kayıt gerektirmez."
        }
      ]
    },
    meeting: {
      "slug": "toplanti-kaydi-yaziya-dokme",
      "title": "Toplantı Kaydını Yazıya Dökme ve Özetleme – Ücretsiz",
      "h1": "Toplantı Kaydını Yazıya Dökme",
      "description": "Toplantıyı canlı kaydedin ya da kaydı yükleyin; döküm, aksiyon listesi ve özet alın. Zoom, Teams ve Google Meet kayıtlarıyla çalışır. Toplantıya bot katılmaz.",
      "lead": "Toplantıyı mikrofonunuzdan ya da toplantı uygulamasından canlı yakalayın veya kaydı yükleyin; dökümün yanında paylaşabileceğiniz bir aksiyon listesi ve özet alın.",
      "card": {
        "icon": "👥",
        "title": "Toplantı Kaydını Yazıya Dökme",
        "description": "Toplantıları yazıya dökün, aksiyon listesi ve özete çevirin."
      },
      "sections": [
        {
          "h2": "İki kullanım şekli",
          "ul": [
            "**Canlı:** “Canlı kaydet”i seçin, sonra mikrofonunuzu ya da toplantı sekmesini veya uygulamasını sesiyle paylaşın. Konuşuldukça metin belirir.",
            "**Kayıttan:** Zoom, Teams ya da Google Meet’in kaydettiği dosyayı (MP4 veya M4A) yükleyin, dökümü dakikalar içinde alın."
          ]
        },
        {
          "h2": "Dökümden toplantı notuna",
          "p": [
            "Döküm bittikten sonra bir özet tarzı seçin: sorumlu ve tarihleriyle **aksiyon listesi**, **yönetici özeti**, **toplantı tutanağı** ya da müşteriye gönderilmeye hazır bir mesaj. Özet, toplantıda gerçekten söylenen isim ve tarihleri korur."
          ]
        },
        {
          "h2": "Toplantınızda bot yok",
          "p": [
            "Birçok toplantı asistanı görüşmenize katılımcı olarak girer ve kaydı kendi sunucularında saklar. Burada toplantıya hiçbir şey katılmaz: ses kendi tarayıcınızla yakalanır ve bilgisayarda kendi cihazınızda yazıya çevrilir."
          ]
        }
      ],
      "faq": [
        {
          "q": "Zoom, Teams ve Google Meet ile çalışır mı?",
          "a": "Evet. Canlı yakalama için toplantı sekmesini ya da uygulamasını sesiyle paylaşın. Kayıtlar için uygulamanın kaydettiği MP4 ya da M4A dosyasını yükleyin."
        },
        {
          "q": "Kimin konuştuğunu ayırt eder mi?",
          "a": "Henüz değil. Döküm zaman damgalı kesintisiz bir metindir; özet yine de geçen isimleri yakalar."
        },
        {
          "q": "Katılımcılara haber vermeli miyim?",
          "a": "Evet. Bir toplantıyı kaydetmeden ya da yazıya dökmeden önce her zaman katılımcılara haber verin; birçok yerde bu yasal bir zorunluluktur."
        },
        {
          "q": "Ücretsiz mi?",
          "a": "Evet; kayıt gerekmez, toplantı süresine sınır yoktur."
        }
      ]
    },
    lecture: {
      "slug": "ders-kaydi-yaziya-cevirme",
      "title": "Ders Kaydını Yazıya Çevirme – Dersleri Ücretsiz Nota Dönüştürün",
      "h1": "Ders Kaydını Yazıya Çevirme",
      "description": "Ders kayıtlarını yazıya çevirin ya da dersi canlı kaydedin; ardından özet ve çalışma notu alın. Ücretsiz, 99 dil, tarayıcınızda çalışır.",
      "lead": "Dersi canlı kaydedin ya da kaydı yükleyin; tam metnin yanında çalışmak için derli toplu bir özet alın. Online dersler, seminerler ve kayıtlı dersler için ideal.",
      "card": {
        "icon": "🎓",
        "title": "Ders Kaydını Yazıya Çevirme",
        "description": "Dersleri ve seminerleri aranabilir metne ve çalışma notuna çevirin."
      },
      "sections": [
        {
          "h2": "Nasıl çalışır?",
          "ol": [
            "**Canlı kaydedin:** mikrofonunuzdan ya da online ders sekmesini sesiyle paylaşarak. Ya da elinizdeki kaydı **yükleyin**.",
            "**Metni takip edin.** Sekme değiştirseniz bile kayıt devam eder.",
            "**Not çıkarın:** dersin ana noktalarını almak için bir özet tarzı seçin."
          ]
        },
        {
          "h2": "Çalışma ipuçları",
          "ul": [
            "Bir konunun anlatıldığı anı bulmak için dökümde arama yapın (Ctrl+F).",
            "Kayıtlı bir ders videosu için SRT altyazı indirin.",
            "Öğretmeni ya da arkadaşlarınızı kaydetmeden önce izin isteyin."
          ]
        },
        {
          "h2": "İlk kullanımdan sonra internetsiz çalışır",
          "p": [
            "Bilgisayarda konuşma modeli ilk indirmeden sonra tarayıcınızda saklanır; sonraki dersleri internet bağlantısı olmadan da yazıya çevirebilirsiniz."
          ]
        }
      ],
      "faq": [
        {
          "q": "Ders ne kadar uzun olabilir?",
          "a": "Sınır yok. Canlı kayıt saatlerce sürebilir; kayıtlı dosyalarda uzun ses yalnızca biraz daha uzun sürer."
        },
        {
          "q": "Hangi diller destekleniyor?",
          "a": "Türkçe, İngilizce, Almanca, İspanyolca, Fransızca ve Portekizce dahil 99 dil. Dersi İngilizceye de çevirebilirsiniz."
        },
        {
          "q": "Öğrenciler için ücretsiz mi?",
          "a": "Evet, herkes için ücretsiz ve kayıt gerektirmez."
        },
        {
          "q": "Telefonda kullanabilir miyim?",
          "a": "Evet. Telefonda canlı kayıt tarayıcınızın konuşma tanımasını kullanır, yüklenen dosyalar ise bulutta yazıya çevrilir."
        }
      ]
    },
    compress: {
      "slug": "fotograf-boyutu-kucultme",
      "title": "Fotoğraf Boyutu Küçültme – Resim Sıkıştırma (JPG, PNG) Ücretsiz",
      "h1": "Fotoğraf Boyutu Küçültme",
      "description": "JPG, PNG, WebP ve HEIC fotoğrafların dosya boyutunu tarayıcınızda küçültün. Toplu sıkıştırma, kalite ayarı, yükleme yok, sınır yok.",
      "lead": "Fotoğrafları e-posta, başvuru formları ve web siteleri için gözle görülür kalite kaybı olmadan küçültün. Birden çok resmi aynı anda sıkıştırın; hiçbir şey yüklenmez, dosya sınırı yoktur.",
      "card": {
        "icon": "🗜️",
        "title": "Fotoğraf Boyutu Küçültme",
        "description": "JPG, PNG ve WebP dosyalarını kalite kaybı hissettirmeden küçültün."
      },
      "sections": [
        {
          "h2": "Fotoğraf boyutu nasıl küçültülür?",
          "ol": [
            "**Resimlerinizi ekleyin.** İstediğiniz kadar JPG, PNG, WebP ya da HEIC dosyası seçin veya bırakın.",
            "**Kaliteyi ayarlayın.** %75 iyi bir dengedir; daha düşük değerler daha küçük dosya verir. Boyutu da sınırlayabilirsiniz, örneğin 1920 piksel.",
            "**İndirin.** Her resmi ayrı ayrı ya da hepsini ZIP olarak indirin. Toplam kazanç listenin altında görünür."
          ]
        },
        {
          "h2": "Hangi biçimi seçmeliyim?",
          "ul": [
            "**Otomatik**, fotoğraflar için JPG, saydam görseller için WebP seçer (WebP desteklenmeyen tarayıcılarda PNG).",
            "**WebP**, aynı kalitede JPG’den genellikle %25–35 daha küçüktür ve tüm güncel tarayıcılarda açılır.",
            "**Orijinal biçim**, örneğin bir form yalnızca JPG kabul ediyorsa biçimi korur."
          ]
        },
        {
          "h2": "e-Devlet ve başvuru formları için",
          "p": [
            "Birçok başvuru formu fotoğraf ya da belge için 1 MB, 500 KB veya 200 KB gibi sınırlar koyar. Kaliteyi düşürerek ve gerekirse en büyük boyutu 1280 piksele indirerek dosyayı bu sınırların altına getirebilirsiniz. Sıkıştırma tarayıcınızda yapılır, kimlik ya da belge fotoğraflarınız hiçbir yere yüklenmez; konum gibi gizli EXIF bilgileri de bu sırada silinir."
          ]
        }
      ],
      "faq": [
        {
          "q": "Sıkıştırma kaliteyi düşürür mü?",
          "a": "JPG ve WebP kayıplı biçimlerdir ama %70–85 kalitede fark zor fark edilir. Önizlemede bozulma görürseniz kaliteyi yükseltin."
        },
        {
          "q": "Fotoğrafı 100 KB ya da 1 MB altına nasıl indiririm?",
          "a": "Kaliteyi düşürün, gerekirse en büyük boyutu 1280 piksel gibi daha küçük bir değere getirin. Dosya boyutuna en çok etki eden şey fotoğrafın ölçüleridir."
        },
        {
          "q": "Bir resim neden hiç küçülmedi?",
          "a": "Sıkıştırılmış hali orijinalden büyük olacaksa orijinal korunur. Bu genellikle dosyanın zaten iyi optimize edildiği anlamına gelir."
        },
        {
          "q": "Resimlerim yükleniyor mu?",
          "a": "Hayır. Her şey cihazınızda yapılır; resimler tarayıcınızdan çıkmaz."
        }
      ]
    },
    resize: {
      "slug": "resim-boyutlandirma",
      "title": "Resim Boyutlandırma – Piksel veya Yüzde ile Fotoğraf Boyutu Değiştirme",
      "h1": "Resim Boyutlandırma",
      "description": "JPG, PNG, WebP ve HEIC resimleri istediğiniz piksele ya da yüzdeye göre tek tek veya toplu boyutlandırın. Ücretsiz, yüksek kalite, yükleme yok.",
      "lead": "Resimlerinizin genişliğini ve yüksekliğini saniyeler içinde değiştirin. Sosyal medya ya da formlar için tam piksel girin veya yüzdeyle ölçekleyin; birden çok resmi aynı anda boyutlandırın.",
      "card": {
        "icon": "📐",
        "title": "Resim Boyutlandırma",
        "description": "Resim ölçülerini piksel ya da yüzdeyle, toplu olarak değiştirin."
      },
      "sections": [
        {
          "h2": "Resim nasıl boyutlandırılır?",
          "ol": [
            "**Resimlerinizi ekleyin.** JPG, PNG, WebP ve HEIC desteklenir; aynı anda birden çok seçebilirsiniz.",
            "**Yüzde ya da piksel seçin.** Pikselde genişlik, yükseklik ya da ikisini girin; “Oranı koru” resmi esnetmeden bu ölçüye sığdırır.",
            "**İndirin:** boyutlandırılmış resimleri tek tek ya da ZIP olarak."
          ]
        },
        {
          "h2": "Sık kullanılan ölçüler",
          "ul": [
            "Instagram gönderisi: 1080 × 1080 (kare) veya 1080 × 1350 (dikey)",
            "Instagram ve TikTok hikâyesi: 1080 × 1920",
            "YouTube kapak görseli: 1280 × 720",
            "Full HD duvar kâğıdı ya da site başlığı: 1920 × 1080"
          ]
        },
        {
          "h2": "Yüksek kaliteli ölçekleme",
          "p": [
            "Resimler tarayıcının yüksek kaliteli yeniden örnekleme yöntemiyle ölçeklenir; küçültürken yazılar ve kenarlar keskin kalır. Bir resmi orijinalinden çok daha büyük yapmak yeni ayrıntı ekleyemez, bu yüzden daha yumuşak görünür."
          ]
        }
      ],
      "faq": [
        {
          "q": "Resmi esnetmeden nasıl boyutlandırırım?",
          "a": "“Oranı koru” seçeneğini açık bırakın. Resim girdiğiniz genişlik ve yüksekliğe sığacak şekilde ölçeklenir, diğer kenar otomatik hesaplanır."
        },
        {
          "q": "Birden çok resmi aynı anda boyutlandırabilir miyim?",
          "a": "Evet. İstediğiniz kadar resim seçin; hepsi aynı ayarları kullanır ve ZIP olarak birlikte indirilebilir."
        },
        {
          "q": "Boyutlandırma dosya boyutunu küçültür mü?",
          "a": "Evet, daha küçük ölçü daha küçük dosya demektir. Ölçüleri değiştirmeden küçültmek için fotoğraf boyutu küçültme aracını kullanın."
        },
        {
          "q": "Resimlerim yükleniyor mu?",
          "a": "Hayır. Boyutlandırma tarayıcınızda yapılır, resimleriniz cihazınızdan çıkmaz."
        }
      ]
    },
    pfp: {
      "slug": "profil-fotografi-yapma",
      "title": "Profil Fotoğrafı Yapma – Instagram, WhatsApp, X için Kırpma ve Sığdırma",
      "h1": "Profil Fotoğrafı Hazırlama",
      "description": "Instagram, WhatsApp, X, LinkedIn, TikTok ve YouTube için keskin bir profil fotoğrafı hazırlayın. Daire önizlemesi, tamamını sığdırma, bulanık arka plan. Ücretsiz, yüklemesiz.",
      "lead": "Fotoğrafınızı kusursuz bir daireye kırpın, çok küçük boyutlarda nasıl göründüğünü görün ve her platform için doğru boyutta indirin. Ya da fotoğrafın tamamını bulanık bir arka planla sığdırın, hiçbir yer kesilmesin.",
      "card": {
        "icon": "🙂",
        "title": "Profil Fotoğrafı Hazırlama",
        "description": "Her platform için profil fotoğrafını daire önizlemesiyle kırpın ve boyutlandırın."
      },
      "sections": [
        {
          "h2": "Profil fotoğrafı nasıl hazırlanır?",
          "ol": [
            "**Telefonunuzdan ya da bilgisayarınızdan bir fotoğraf seçin.**",
            "**Platformu seçin** ve yüzünüz daireye gelene kadar sürükleyin ya da iki parmakla yakınlaştırın. Her şeyi korumak için “Tamamını sığdır”a dokunun.",
            "**JPG’yi indirin** ya da telefonunuzun fotoğraflarına kaydedin, sonra yükleyin."
          ]
        },
        {
          "h2": "Profil fotoğrafları neden kalite kaybeder?",
          "p": [
            "Her platform profil fotoğraflarını küçültür, yeniden sıkıştırır ve daire şeklinde keser. Büyük ve rastgele kırpılmış bir fotoğraf yüklerseniz neyin kesileceğine ve nasıl ölçekleneceğine platform karar verir. Kare, iyi ortalanmış ve keskin bir görselle başlamak, insanların gerçekte ne göreceğini sizin kontrolünüze bırakır."
          ]
        }
      ],
      "faq": [
        {
          "q": "Hangi boyutları destekliyor?",
          "a": "Instagram, WhatsApp, X, LinkedIn, TikTok ve YouTube. Her ayar, platformun önerdiği boyutta ya da daha büyük bir kare verir."
        },
        {
          "q": "Fotoğrafımın tamamını kırpmadan koyabilir miyim?",
          "a": "Evet. “Tamamını sığdır” fotoğrafı kareye sığacak şekilde küçültür, kalan alanı bulanık bir kopyayla ya da bir renkle doldurur."
        },
        {
          "q": "Fotoğrafım yükleniyor mu?",
          "a": "Hayır. Her şey tarayıcınızda gerçekleşir."
        }
      ]
    },
    pfp_instagram: {
      "slug": "instagram-profil-fotografi-boyutu",
      "title": "Instagram Profil Fotoğrafı Boyutu – Ücretsiz Kırpma ve Boyutlandırma",
      "h1": "Instagram Profil Fotoğrafı Hazırlama",
      "description": "Fotoğrafınızı Instagram profil fotoğrafı boyutuna (320 × 320) daire önizlemesiyle kırpın ve boyutlandırın. Ücretsiz, keskin, hiçbir şey yüklenmez.",
      "lead": "Yüzünüzü Instagram’ın göstereceği daireye tam yerleştirin, küçük boyutlarda nasıl göründüğünü kontrol edin ve yüklemeye hazır keskin bir kare indirin.",
      "card": {
        "icon": "🙂",
        "title": "Instagram Profil Fotoğrafı",
        "description": "Fotoğrafınızı Instagram profil fotoğrafı boyutuna (320 × 320) daire önizlemesiyle kırpın ve boyutlandırın."
      },
      "sections": [
        {
          "h2": "Instagram profil fotoğrafı nasıl hazırlanır?",
          "ol": [
            "**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir.",
            "**Sürükleyip yakınlaştırın**, yüzünüz dairenin ortasına gelsin.",
            "**1080 × 1080 JPG’yi indirin** ya da telefonda “Fotoğraflara kaydet”e dokunun, sonra Instagram’a yükleyin."
          ]
        },
        {
          "h2": "Instagram profil fotoğrafı boyutu",
          "p": [
            "Instagram profil fotoğraflarını 320 × 320 piksel olarak saklar ve daire şeklinde gösterir. Bu araç 1080 × 1080 piksellik daha keskin bir kareyi yüksek kaliteli JPG olarak verir; böylece Instagram küçük ya da kötü kırpılmış bir resmi büyütmek yerine temiz bir kaynaktan küçültür."
          ]
        },
        {
          "h2": "Net bir profil fotoğrafı için ipuçları",
          "p": [
            "Instagram fotoğrafınızı akışta yaklaşık 110 piksel, profilde 150 piksel gösterir ve her yüklemeyi yeniden sıkıştırır. Dairenin çoğunu dolduran yüzler bu boyutta da tanınır; kalabalık arka planlar ise karmaşaya dönüşür."
          ]
        }
      ],
      "faq": [
        {
          "q": "Instagram profil fotoğrafı kaç piksel olmalı?",
          "a": "Instagram profil fotoğraflarını 320 × 320 piksel olarak saklar ve daire şeklinde gösterir. Kare bir görsel yükleyin; bu araç size 1080 × 1080 piksel verir."
        },
        {
          "q": "Instagram profil fotoğrafım neden bulanık görünüyor?",
          "a": "Platformlar profil fotoğraflarını küçültür ve yeniden sıkıştırır. Keskin, kare ve doğru kırpılmış bir fotoğrafla başlamak en iyi sonucu verir; çok küçük ya da aşırı yakınlaştırılmış fotoğraflar ayrıntı kaybeder."
        },
        {
          "q": "Fotoğrafım yükleniyor mu?",
          "a": "Hayır. Fotoğraf tarayıcınızda düzenlenir, cihazınızdan çıkmaz."
        }
      ]
    },
    pfp_whatsapp: {
      "slug": "whatsapp-profil-fotografi-tam-sigdirma",
      "title": "WhatsApp Profil Fotoğrafı Tam Sığdırma – Kırpmadan Koyma",
      "h1": "WhatsApp Profil Fotoğrafını Tam Sığdırma",
      "description": "Fotoğrafınızın tamamını kırpmadan WhatsApp profil fotoğrafı yapın; boşluklar bulanık ya da renkli arka planla dolsun. Ücretsiz, tarayıcıda, yüklemesiz.",
      "lead": "WhatsApp profil fotoğrafınızı daire şeklinde keser. Fotoğrafın tamamını koruyun, arkasına bulanık bir arka plan ekleyin ve tam sığan bir kare indirin.",
      "card": {
        "icon": "🙂",
        "title": "WhatsApp Fotoğrafı Tam Sığdırma",
        "description": "Fotoğrafınızın tamamını kırpmadan WhatsApp profil fotoğrafı yapın; boşluklar bulanık ya da renkli arka planla dolsun."
      },
      "sections": [
        {
          "h2": "WhatsApp profil fotoğrafı nasıl hazırlanır?",
          "ol": [
            "**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir.",
            "**“Tamamını sığdır”a dokunun**, fotoğrafın tamamı kalsın; sonra bulanık ya da renkli bir arka plan seçin.",
            "**1080 × 1080 JPG’yi indirin** ya da telefonda “Fotoğraflara kaydet”e dokunun, sonra WhatsApp’a yükleyin."
          ]
        },
        {
          "h2": "WhatsApp profil fotoğrafı boyutu",
          "p": [
            "WhatsApp resmî bir boyut açıklamaz; en az 500 × 500 piksellik keskin bir kare iyi sonuç verir ve fotoğraf daire şeklinde gösterilir. Bu araç 1080 × 1080 piksellik daha keskin bir kareyi yüksek kaliteli JPG olarak verir; böylece WhatsApp küçük ya da kötü kırpılmış bir resmi büyütmek yerine temiz bir kaynaktan küçültür."
          ]
        },
        {
          "h2": "Net bir profil fotoğrafı için ipuçları",
          "p": [
            "WhatsApp her zaman daire şeklinde kırpar; geniş grup ya da manzara fotoğraflarının kenarları gider. “Tamamını sığdır” fotoğrafı küçültüp kalan boşluğu bulanık bir kopyayla ya da bir renkle doldurur, böylece hiçbir yer kesilmez."
          ]
        }
      ],
      "faq": [
        {
          "q": "WhatsApp profil fotoğrafı kırpılmadan nasıl konur?",
          "a": "WhatsApp her zaman kare ve daire şeklinde kırpar. Fotoğrafı bu araçta “Tamamını sığdır” ile kareye sığdırıp boşlukları bulanık arka planla doldurursanız, WhatsApp kırptığında fotoğrafınızın tamamı görünür kalır."
        },
        {
          "q": "WhatsApp profil fotoğrafı kaç piksel olmalı?",
          "a": "WhatsApp resmî bir boyut açıklamaz; en az 500 × 500 piksellik keskin bir kare iyi sonuç verir ve fotoğraf daire şeklinde gösterilir. Kare bir görsel yükleyin; bu araç size 1080 × 1080 piksel verir."
        },
        {
          "q": "WhatsApp profil fotoğrafım neden bulanık görünüyor?",
          "a": "Platformlar profil fotoğraflarını küçültür ve yeniden sıkıştırır. Keskin, kare ve doğru kırpılmış bir fotoğrafla başlamak en iyi sonucu verir; çok küçük ya da aşırı yakınlaştırılmış fotoğraflar ayrıntı kaybeder."
        },
        {
          "q": "Fotoğrafım yükleniyor mu?",
          "a": "Hayır. Fotoğraf tarayıcınızda düzenlenir, cihazınızdan çıkmaz."
        }
      ]
    },
    pfp_x: {
      "slug": "x-profil-fotografi-boyutu",
      "title": "X (Twitter) Profil Fotoğrafı Boyutu – Ücretsiz Kırpma ve Boyutlandırma",
      "h1": "X (Twitter) Profil Fotoğrafı Hazırlama",
      "description": "Fotoğrafınızı X (Twitter) profil fotoğrafı boyutuna (400 × 400) daire önizlemesiyle kırpın ve boyutlandırın. Ücretsiz, keskin, hiçbir şey yüklenmez.",
      "lead": "Yüzünüzü X (Twitter)’ın göstereceği daireye tam yerleştirin, küçük boyutlarda nasıl göründüğünü kontrol edin ve yüklemeye hazır keskin bir kare indirin.",
      "card": {
        "icon": "🙂",
        "title": "X (Twitter) Profil Fotoğrafı",
        "description": "Fotoğrafınızı X (Twitter) profil fotoğrafı boyutuna (400 × 400) daire önizlemesiyle kırpın ve boyutlandırın."
      },
      "sections": [
        {
          "h2": "X (Twitter) profil fotoğrafı nasıl hazırlanır?",
          "ol": [
            "**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir.",
            "**Sürükleyip yakınlaştırın**, yüzünüz dairenin ortasına gelsin.",
            "**800 × 800 JPG’yi indirin** ya da telefonda “Fotoğraflara kaydet”e dokunun, sonra X (Twitter)’a yükleyin."
          ]
        },
        {
          "h2": "X (Twitter) profil fotoğrafı boyutu",
          "p": [
            "X (Twitter) 400 × 400 piksel önerir ve daire şeklinde gösterir. Bu araç 800 × 800 piksellik daha keskin bir kareyi yüksek kaliteli JPG olarak verir; böylece X (Twitter) küçük ya da kötü kırpılmış bir resmi büyütmek yerine temiz bir kaynaktan küçültür."
          ]
        },
        {
          "h2": "Net bir profil fotoğrafı için ipuçları",
          "p": [
            "X profil fotoğrafını her gönderinin yanında, çoğu zaman 50 pikselden küçük bir daire olarak gösterir. Yüzünüzü yakın kırpın ya da sade bir logo kullanın; ince yazılar okunmaz."
          ]
        }
      ],
      "faq": [
        {
          "q": "X (Twitter) profil fotoğrafı kaç piksel olmalı?",
          "a": "X (Twitter) 400 × 400 piksel önerir ve daire şeklinde gösterir. Kare bir görsel yükleyin; bu araç size 800 × 800 piksel verir."
        },
        {
          "q": "X (Twitter) profil fotoğrafım neden bulanık görünüyor?",
          "a": "Platformlar profil fotoğraflarını küçültür ve yeniden sıkıştırır. Keskin, kare ve doğru kırpılmış bir fotoğrafla başlamak en iyi sonucu verir; çok küçük ya da aşırı yakınlaştırılmış fotoğraflar ayrıntı kaybeder."
        },
        {
          "q": "Fotoğrafım yükleniyor mu?",
          "a": "Hayır. Fotoğraf tarayıcınızda düzenlenir, cihazınızdan çıkmaz."
        }
      ]
    },
    pfp_linkedin: {
      "slug": "linkedin-profil-fotografi-boyutu",
      "title": "LinkedIn Profil Fotoğrafı Boyutu – Ücretsiz Kırpma ve Boyutlandırma",
      "h1": "LinkedIn Profil Fotoğrafı Hazırlama",
      "description": "Fotoğrafınızı LinkedIn profil fotoğrafı boyutuna (400 × 400) daire önizlemesiyle kırpın ve boyutlandırın. Ücretsiz, keskin, hiçbir şey yüklenmez.",
      "lead": "Yüzünüzü LinkedIn’ın göstereceği daireye tam yerleştirin, küçük boyutlarda nasıl göründüğünü kontrol edin ve yüklemeye hazır keskin bir kare indirin.",
      "card": {
        "icon": "🙂",
        "title": "LinkedIn Profil Fotoğrafı",
        "description": "Fotoğrafınızı LinkedIn profil fotoğrafı boyutuna (400 × 400) daire önizlemesiyle kırpın ve boyutlandırın."
      },
      "sections": [
        {
          "h2": "LinkedIn profil fotoğrafı nasıl hazırlanır?",
          "ol": [
            "**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir.",
            "**Sürükleyip yakınlaştırın**, yüzünüz dairenin ortasına gelsin.",
            "**800 × 800 JPG’yi indirin** ya da telefonda “Fotoğraflara kaydet”e dokunun, sonra LinkedIn’a yükleyin."
          ]
        },
        {
          "h2": "LinkedIn profil fotoğrafı boyutu",
          "p": [
            "LinkedIn 400 × 400 piksel önerir ve daire şeklinde gösterir. Bu araç 800 × 800 piksellik daha keskin bir kareyi yüksek kaliteli JPG olarak verir; böylece LinkedIn küçük ya da kötü kırpılmış bir resmi büyütmek yerine temiz bir kaynaktan küçültür."
          ]
        },
        {
          "h2": "Net bir profil fotoğrafı için ipuçları",
          "p": [
            "LinkedIn profesyonel bir ağdır: iyi ışıklı, karşıdan çekilmiş, baş ve omuzları gösteren bir fotoğraf en iyisidir. Düz beyaz ya da yumuşak renkli bir arka plan dairede temiz görünür."
          ]
        }
      ],
      "faq": [
        {
          "q": "LinkedIn profil fotoğrafı kaç piksel olmalı?",
          "a": "LinkedIn 400 × 400 piksel önerir ve daire şeklinde gösterir. Kare bir görsel yükleyin; bu araç size 800 × 800 piksel verir."
        },
        {
          "q": "LinkedIn profil fotoğrafım neden bulanık görünüyor?",
          "a": "Platformlar profil fotoğraflarını küçültür ve yeniden sıkıştırır. Keskin, kare ve doğru kırpılmış bir fotoğrafla başlamak en iyi sonucu verir; çok küçük ya da aşırı yakınlaştırılmış fotoğraflar ayrıntı kaybeder."
        },
        {
          "q": "Fotoğrafım yükleniyor mu?",
          "a": "Hayır. Fotoğraf tarayıcınızda düzenlenir, cihazınızdan çıkmaz."
        }
      ]
    },
    pfp_tiktok: {
      "slug": "tiktok-profil-fotografi-boyutu",
      "title": "TikTok Profil Fotoğrafı Boyutu – Ücretsiz Kırpma ve Boyutlandırma",
      "h1": "TikTok Profil Fotoğrafı Hazırlama",
      "description": "Fotoğrafınızı TikTok profil fotoğrafı boyutuna (200 × 200) daire önizlemesiyle kırpın ve boyutlandırın. Ücretsiz, keskin, hiçbir şey yüklenmez.",
      "lead": "Yüzünüzü TikTok’ın göstereceği daireye tam yerleştirin, küçük boyutlarda nasıl göründüğünü kontrol edin ve yüklemeye hazır keskin bir kare indirin.",
      "card": {
        "icon": "🙂",
        "title": "TikTok Profil Fotoğrafı",
        "description": "Fotoğrafınızı TikTok profil fotoğrafı boyutuna (200 × 200) daire önizlemesiyle kırpın ve boyutlandırın."
      },
      "sections": [
        {
          "h2": "TikTok profil fotoğrafı nasıl hazırlanır?",
          "ol": [
            "**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir.",
            "**Sürükleyip yakınlaştırın**, yüzünüz dairenin ortasına gelsin.",
            "**720 × 720 JPG’yi indirin** ya da telefonda “Fotoğraflara kaydet”e dokunun, sonra TikTok’a yükleyin."
          ]
        },
        {
          "h2": "TikTok profil fotoğrafı boyutu",
          "p": [
            "TikTok en az 200 × 200 piksel önerir ve daire şeklinde gösterir. Bu araç 720 × 720 piksellik daha keskin bir kareyi yüksek kaliteli JPG olarak verir; böylece TikTok küçük ya da kötü kırpılmış bir resmi büyütmek yerine temiz bir kaynaktan küçültür."
          ]
        },
        {
          "h2": "Net bir profil fotoğrafı için ipuçları",
          "p": [
            "TikTok profil fotoğrafını her videoda küçük bir daire içinde gösterir. Sizinle arka plan arasındaki güçlü kontrast, kalabalık akışta öne çıkmanızı sağlar."
          ]
        }
      ],
      "faq": [
        {
          "q": "TikTok profil fotoğrafı kaç piksel olmalı?",
          "a": "TikTok en az 200 × 200 piksel önerir ve daire şeklinde gösterir. Kare bir görsel yükleyin; bu araç size 720 × 720 piksel verir."
        },
        {
          "q": "TikTok profil fotoğrafım neden bulanık görünüyor?",
          "a": "Platformlar profil fotoğraflarını küçültür ve yeniden sıkıştırır. Keskin, kare ve doğru kırpılmış bir fotoğrafla başlamak en iyi sonucu verir; çok küçük ya da aşırı yakınlaştırılmış fotoğraflar ayrıntı kaybeder."
        },
        {
          "q": "Fotoğrafım yükleniyor mu?",
          "a": "Hayır. Fotoğraf tarayıcınızda düzenlenir, cihazınızdan çıkmaz."
        }
      ]
    },
    pfp_youtube: {
      "slug": "youtube-profil-fotografi-boyutu",
      "title": "YouTube Profil Fotoğrafı Boyutu – Ücretsiz Kırpma ve Boyutlandırma",
      "h1": "YouTube Profil Fotoğrafı Hazırlama",
      "description": "Fotoğrafınızı YouTube profil fotoğrafı boyutuna (800 × 800) daire önizlemesiyle kırpın ve boyutlandırın. Ücretsiz, keskin, hiçbir şey yüklenmez.",
      "lead": "Yüzünüzü YouTube’ın göstereceği daireye tam yerleştirin, küçük boyutlarda nasıl göründüğünü kontrol edin ve yüklemeye hazır keskin bir kare indirin.",
      "card": {
        "icon": "🙂",
        "title": "YouTube Profil Fotoğrafı",
        "description": "Fotoğrafınızı YouTube profil fotoğrafı boyutuna (800 × 800) daire önizlemesiyle kırpın ve boyutlandırın."
      },
      "sections": [
        {
          "h2": "YouTube profil fotoğrafı nasıl hazırlanır?",
          "ol": [
            "**Fotoğraf seçin.** JPG, PNG, WebP ve iPhone HEIC fotoğrafları desteklenir.",
            "**Sürükleyip yakınlaştırın**, yüzünüz dairenin ortasına gelsin.",
            "**800 × 800 JPG’yi indirin** ya da telefonda “Fotoğraflara kaydet”e dokunun, sonra YouTube’a yükleyin."
          ]
        },
        {
          "h2": "YouTube profil fotoğrafı boyutu",
          "p": [
            "YouTube 800 × 800 piksel önerir ve daire şeklinde gösterir. Bu araç 800 × 800 piksellik daha keskin bir kareyi yüksek kaliteli JPG olarak verir; böylece YouTube küçük ya da kötü kırpılmış bir resmi büyütmek yerine temiz bir kaynaktan küçültür."
          ]
        },
        {
          "h2": "Net bir profil fotoğrafı için ipuçları",
          "p": [
            "YouTube kanal simgesini her videonun altında ve yorumlarda daire olarak gösterir. Düz arka planlı belirgin bir logo ya da yakın kırpılmış bir yüz küçük boyutta en iyi okunur."
          ]
        }
      ],
      "faq": [
        {
          "q": "YouTube profil fotoğrafı kaç piksel olmalı?",
          "a": "YouTube 800 × 800 piksel önerir ve daire şeklinde gösterir. Kare bir görsel yükleyin; bu araç size 800 × 800 piksel verir."
        },
        {
          "q": "YouTube profil fotoğrafım neden bulanık görünüyor?",
          "a": "Platformlar profil fotoğraflarını küçültür ve yeniden sıkıştırır. Keskin, kare ve doğru kırpılmış bir fotoğrafla başlamak en iyi sonucu verir; çok küçük ya da aşırı yakınlaştırılmış fotoğraflar ayrıntı kaybeder."
        },
        {
          "q": "Fotoğrafım yükleniyor mu?",
          "a": "Hayır. Fotoğraf tarayıcınızda düzenlenir, cihazınızdan çıkmaz."
        }
      ]
    },
  },
  legal: {
    about: {
      slug: 'hakkinda',
      title: 'Hakkında',
      description: '{site} hakkında: tarayıcınızda çalışan ücretsiz ve gizli araçlar.',
      sections: [
        {
          h2: '',
          p: [
            '{site}, gündelik medya işleri için ücretsiz araçlardan oluşan bir koleksiyondur: sesi yazıya çevirme, altyazı oluşturma, toplantı özetleme ve yolda olan daha fazlası. Her araç tek bir ilke üzerine kurulu: **dosyalarınız cihazınızdan çıkmak zorunda olmamalı**.',
            'Modern tarayıcılar WebGPU ve WebAssembly sayesinde yapay zekâ modellerini ve medya işlemeyi yerel olarak çalıştırabiliyor. Biz de bunu kullanarak ücretli bulut hizmetleri kadar yetenekli, ama yükleme, hesap ya da kullanım sınırı olmayan araçlar geliştiriyoruz.',
            'Yeni bir araç öneriniz mi var? [Bize yazın]({contact}).',
          ],
        },
      ],
    },
    privacy: {
      slug: 'gizlilik',
      title: 'Gizlilik Politikası',
      description: '{site} gizlilik politikası.',
      sections: [
        { h2: '', p: ['Son güncelleme: 13 Kasım 2026'] },
        { h2: 'Dosyalarınız', p: ['{site} üzerindeki araçlar dosyaları web tarayıcınızda yerel olarak işler. Araçlarımızla açtığınız ses, video, görsel ve belgeler sunucularımıza ya da herhangi bir üçüncü tarafa **yüklenmez**. Bunları göremez, saklayamaz ve onlara erişemeyiz.'] },
        { h2: 'Yapay zekâ modelleri', p: ['Bazı araçlar ilk kullanımda açık kaynaklı yapay zekâ modellerini (örneğin OpenAI Whisper) Hugging Face model deposundan indirir. Tarayıcınız bu modelleri bir sonraki seferde daha hızlı yüklenmeleri için önbelleğinde saklar. Model indirme isteği dosyalarınızdan hiçbirini içermez.'] },
        { h2: "Telefonlar ve bulut özeti", p: ["Telefonlarda canlı döküm için tarayıcınızın kendi konuşma tanıma özelliği kullanılır. Cihazınıza göre ses, telefon üreticisi (Apple veya Google) tarafından işlenebilir ve onların gizlilik politikalarına tabidir.", "**Bulut** özet motorunu seçtiğinizde (telefonlarda varsayılan), yalnızca döküm metni özet üretmek için Cloudflare Workers AI’ya gönderilir. Ses gönderilmez. Metin saklanmaz, kaydedilmez ve model eğitiminde kullanılmaz.", "Telefonlarda ses ve video dosyaları Cloudflare Workers AI ile yazıya çevrilir: ses kısa parçalar halinde gönderilir, yazıya çevrilir ve saklanmaz. Bilgisayarlarda dosya transkripsiyonu her zaman cihazınızda yapılır."] },
        {
          h2: 'Reklamlar ve çerezler',
          p: [
            'Reklam göstermek için Google AdSense kullanıyoruz. Google dahil üçüncü taraf sağlayıcılar, bu siteye veya diğer sitelere önceki ziyaretlerinize göre reklam sunmak için çerez kullanır. Google’ın reklam çerezlerini kullanması, Google’ın ve iş ortaklarının bu siteye ve/veya internetteki diğer sitelere yaptığınız ziyaretlere göre size reklam sunmasını sağlar.',
            'Kişiselleştirilmiş reklamlardan [Google Reklam Ayarları](https://www.google.com/settings/ads) sayfasından çıkabilir ya da bazı üçüncü taraf sağlayıcıların çerez kullanımını [www.aboutads.info](https://www.aboutads.info/choices/) adresinden devre dışı bırakabilirsiniz. Ayrıntılar için [Google’ın, hizmetlerini kullanan sitelerden gelen bilgileri nasıl kullandığına](https://policies.google.com/technologies/partner-sites) bakın.',
            'Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’den gelen ziyaretçilere, kişiselleştirilmiş reklamlar veya ilgili çerezler kullanılmadan önce bir onay mesajı gösterilir.',
          ],
        },
        { h2: 'Analiz ve sunucu kayıtları', p: ['Ziyaretleri saymak için çerez kullanmayan, gizlilik dostu analiz araçları (Cloudflare Web Analytics gibi) kullanabiliriz. Barındırma sağlayıcımız güvenlik ve performans amacıyla standart sunucu kayıtları (IP adresi, tarayıcı türü ve istenen sayfa gibi) tutabilir. Bu kayıtlar hiçbir zaman dosyalarınızın içeriğini içermez.'] },
        { h2: 'Dil tercihi', p: ['Bu site için bir dil seçerseniz, seçiminiz hatırlanması için tarayıcınızın yerel depolamasına kaydedilir. Bize hiçbir zaman gönderilmez.'] },
        { h2: 'Çocuklar', p: ['Bu web sitesi 13 yaşından küçük çocuklara yönelik değildir ve onların kişisel bilgilerini bilerek toplamayız.'] },
        { h2: 'Değişiklikler', p: ['Bu politikayı zaman zaman güncelleyebiliriz. Değişiklikler yeni bir tarihle bu sayfada yayınlanır.'] },
        { h2: 'İletişim', p: ['Bu politika hakkında sorunuz mu var? [{email}](mailto:{email}) adresine yazın.'] },
      ],
    },
    terms: {
      slug: 'kullanim-sartlari',
      title: 'Kullanım Şartları',
      description: '{site} kullanım şartları.',
      sections: [
        { h2: '', p: ['{site}’i kullanarak bu şartları kabul etmiş olursunuz.'] },
        { h2: 'Araçların kullanımı', p: ['Araçlar ücretsiz olarak, “olduğu gibi” ve herhangi bir garanti olmaksızın sunulur. Döküm, altyazı ve yapay zekâ özeti gibi otomatik üretilen sonuçlar hata içerebilir; bunlara güvenmeden önce lütfen kontrol edin.'] },
        { h2: 'İçeriğiniz', p: ['İşlediğiniz dosyalardan siz sorumlusunuz ve bunları kullanma hakkına sahip olmalısınız. Bir konuşmayı kaydediyorsanız ilgili herkesin onay verdiğinden emin olun. İşlem cihazınızda yapıldığı için içeriğinizi almayız ve üzerinde hiçbir hak talep etmeyiz.'] },
        { h2: 'Üçüncü taraf modeller', p: ['Bazı araçlar kendi lisanslarıyla dağıtılan açık kaynaklı yapay zekâ modellerini kullanır (örneğin MIT lisanslı OpenAI Whisper ve Llama Community License ile dağıtılan Meta Llama).'] },
        { h2: 'Sorumluluğun sınırlandırılması', p: ['Yasaların izin verdiği azami ölçüde {site}, araçların kullanımından ya da kullanılamamasından doğan hiçbir zarardan sorumlu değildir.'] },
        { h2: 'İletişim', p: ['[{email}](mailto:{email})'] },
      ],
    },
    contact: {
      slug: 'iletisim',
      title: 'İletişim',
      description: '{site} ile iletişime geçin.',
      sections: [
        {
          h2: '',
          p: [
            'Bir hata mı buldunuz, bir özellik mi istiyorsunuz ya da yeni bir araç mı önermek istiyorsunuz? [{email}](mailto:{email}) adresine yazın. Her mesajı okuyoruz.',
            'Lütfen üzerinde çalıştığınız dosyaları bize göndermeyin: onlara ihtiyacımız yok ve dosyalarınızı sunucularımızdan uzak tutmak bu sitenin asıl amacı. Sorunun kısa bir tarifi ile tarayıcınızı ve cihazınızı yazmanız yeterli.',
          ],
        },
      ],
    },
  },
  profiles: {
    actions: { title: 'Aksiyon listesi', description: 'Kimin neyi ne zamana kadar yapacağını gösteren yapılacaklar listesi.' },
    executive: { title: 'Yönetici özeti', description: 'Yönetim için kısa bilgi notu: sonuç, kararlar, riskler ve sonraki adımlar.' },
    client: { title: 'Müşteri özeti', description: 'Müşteriye gönderebileceğiniz özenli bir takip mesajı.' },
    minutes: { title: 'Toplantı tutanağı', description: 'Resmi tutanak: konular, kararlar, aksiyonlar ve açık sorular.' },
    keypoints: { title: 'Ana noktalar', description: 'Ana fikirler, 5–10 madde halinde.' },
    study: { title: 'Ders notları', description: 'Dersler ve videolar için: kavramlar, terimler ve tekrar soruları.' },
    tldr: { title: 'Kısaca (TL;DR)', description: 'İki üç cümle, o kadar.' },
  },
  pfp: {
    "drop": "Bir fotoğraf seçin ya da buraya bırakın",
    "hint": "JPG, PNG, WebP veya HEIC · Ctrl+V ile yapıştırabilirsiniz de",
    "choose": "Fotoğraf seç",
    "privacy": "Fotoğrafınız cihazınızda düzenlenir, hiçbir yere yüklenmez.",
    "platform": "Platform",
    "preview": "Profil fotoğrafı önizlemesi",
    "howItLooks": "Nasıl görünecek",
    "profileSize": "Profil",
    "feedSize": "Akış",
    "commentSize": "Yorumlar",
    "zoom": "Yakınlaştır",
    "fitWhole": "Tamamını sığdır",
    "fillCircle": "Daireyi doldur",
    "rotate": "Döndür",
    "background": "Arka plan",
    "bgBlur": "Bulanık",
    "bgWhite": "Beyaz",
    "bgBlack": "Siyah",
    "bgCustom": "Özel renk",
    "dragTip": "Kaydırmak için sürükleyin, yakınlaştırmak için iki parmakla açın. Yüzü dairenin içinde tutun.",
    "newPhoto": "Yeni fotoğraf",
    "saveShare": "Fotoğraflara kaydet",
    "download": "JPG indir",
    "failed": "Bu fotoğraf açılamadı.",
    "spec_instagram": "Instagram profil fotoğraflarını 320 × 320 olarak saklar ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız; Instagram onu temiz bir kaynaktan küçültür.",
    "spec_whatsapp": "WhatsApp profil fotoğrafını daire şeklinde kırpar. Fotoğrafın tamamını korumak için “Tamamını sığdır”ı kullanın. {s} × {s} JPG alırsınız.",
    "spec_x": "X 400 × 400 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız.",
    "spec_linkedin": "LinkedIn 400 × 400 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız.",
    "spec_tiktok": "TikTok en az 200 × 200 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız.",
    "spec_youtube": "YouTube 800 × 800 önerir ve daire şeklinde gösterir. {s} × {s} boyutunda keskin bir JPG alırsınız."
  },
  img: {
    "dropMany": "Fotoğraf seçin ya da buraya bırakın",
    "dropOne": "Bir fotoğraf seçin ya da buraya bırakın",
    "hintHeic": "HEIC veya HEIF · aynı anda birden çok seçebilirsiniz",
    "hintMeta": "JPG, PNG, WebP veya HEIC · aynı anda birden çok seçebilirsiniz",
    "hintBg": "JPG, PNG, WebP veya HEIC · Ctrl+V ile yapıştırabilirsiniz de",
    "choose": "Dosya seç",
    "privacy": "Fotoğraflarınız cihazınızda işlenir, hiçbir yere yüklenmez.",
    "format": "Biçim",
    "quality": "Kalite",
    "addMore": "Daha fazla ekle",
    "downloadAll": "Tümünü indir (ZIP)",
    "download": "İndir",
    "result": "Sonuç",
    "compare": "Önce ve sonrayı karşılaştır",
    "background": "Arka plan",
    "bgNone": "Saydam",
    "bgWhite": "Beyaz",
    "bgCustom": "Özel renk",
    "newImage": "Yeni fotoğraf",
    "downloadPng": "PNG indir",
    "downloadJpg": "JPG indir",
    "waiting": "Sırada…",
    "working": "İşleniyor…",
    "failed": "Bu dosya işlenemedi.",
    "notHeic": "HEIC dosyası değil",
    "unsupported": "Desteklenmeyen dosya türü",
    "gps": "Konum",
    "device": "Cihaz",
    "date": "Çekim",
    "lens": "Lens",
    "software": "Yazılım",
    "author": "Yazar",
    "otherFields": "+{n} diğer alan",
    "noneFound": "Gizli bilgi bulunamadı",
    "cleaned": "{n} bilgi bloğu silindi, kalite kaybı yok",
    "alreadyClean": "silinecek bilgi yok",
    "cleanedHeic": "JPG’ye çevrildi, tüm bilgiler silindi",
    "loadingModel": "Yapay zekâ modeli indiriliyor… %{p} (yalnızca ilk seferde)",
    "removing": "Arka plan siliniyor…",
    "bgDone": "Hazır. Karşılaştırmak için kaydırıcıyı sürükleyin.",
    "crashedBefore": "Önceki denemede sayfa kapandı; büyük ihtimalle cihazın belleği yetmedi. Bu sefer daha hafif ayarlar kullanılıyor.",
    "liteModel": "Telefonda hafif bir model kullanılıyor. En iyi sonucu insan fotoğraflarında verir; ürün ve nesneler için bilgisayarda deneyin.",
    "hintCompress": "JPG, PNG, WebP veya HEIC · aynı anda birden çok seçebilirsiniz",
    "hintResize": "JPG, PNG, WebP veya HEIC · aynı anda birden çok seçebilirsiniz",
    "formatAuto": "Otomatik (önerilen)",
    "keepFormat": "Orijinal biçim",
    "maxSize": "En büyük boyut",
    "original": "Orijinal",
    "resizeBy": "Boyutlandırma",
    "byPercent": "Yüzde",
    "bySize": "Piksel",
    "percent": "Boyut",
    "width": "Genişlik",
    "height": "Yükseklik",
    "keepRatio": "Oranı koru",
    "saved": "%{p} küçüldü",
    "keptOriginal": "Zaten optimize, orijinal korundu",
    "totalSaved": "Toplam: {a} → {b} (%{p} küçüldü)",
    "mobileHint": "Telefonda daha küçük bir fotoğraf deneyin ya da diğer sekmeleri kapatın."
  },
  wizard: {
    stepSource: 'Kaynak', stepSettings: 'Ayarlar', stepTranscript: 'Metin', stepSummary: 'Özet',
    modeTitle: 'Nasıl yazıya dökmek istersiniz?',
    modeSub: 'Her şey cihazınızda çalışır. Sesiniz asla yüklenmez.',
    modeFileTitle: 'Dosya yükle',
    modeFileDesc: 'Cihazınızdaki ses veya video: MP3, WAV, M4A, MP4, MOV ve daha fazlası.',
    modeLiveTitle: 'Canlı kaydet',
    modeLiveDesc: 'Mikrofonunuz, bir online toplantı ya da herhangi bir uygulamanın sesi.',
    sourceTitle: 'Neyi dinleyelim?',
    sourceSub: 'Ses kaynağını seçin. İstediğiniz an duraklatabilir ya da durdurabilirsiniz.',
    srcMicTitle: 'Mikrofon', srcMicDesc: 'Dikte, sesli notlar, yüz yüze toplantılar ya da dersler.',
    srcMeetingTitle: 'Online toplantı', srcMeetingDesc: 'Bilgisayar sesi ve mikrofonunuz birlikte: Teams, Zoom veya Meet görüşmesinin iki tarafı.',
    srcSystemTitle: 'Bilgisayar sesi', srcSystemDesc: 'Bilgisayarınızda çalan her şey; Teams, Zoom, Discord gibi masaüstü uygulamaları dahil.',
    srcTabTitle: 'Tarayıcı sekmesi', srcTabDesc: 'Başka bir sekmede açık toplantı, video ya da podcast.',
    hintMeeting: 'Birazdan tarayıcı neyi paylaşacağınızı soracak: **Tüm ekran**ı seçin ve **Sistem sesini de paylaş**ı açın, ardından mikrofona izin verin. Karşı tarafın sesi iki kez alınmasın diye kulaklık kullanın.',
    hintSystem: 'Birazdan tarayıcı neyi paylaşacağınızı soracak: **Tüm ekran**ı seçin ve **Sistem sesini de paylaş**ı açın. Yalnızca ses kullanılır. Windows ve ChromeOS’ta Chrome veya Edge ile çalışır.',
    hintTab: 'Birazdan toplantınızın ya da videonuzun açık olduğu sekmeyi seçin ve **Sekme sesini de paylaş**ın açık olduğundan emin olun.',
    fileTitle: 'Dosyanızı seçin',
    fileSub: 'Ses veya video. Cihazınızda işlenir, asla yüklenmez.',
    fileDrop: 'Dosyayı buraya bırakın ya da seçmek için tıklayın',
    settingsTitle: 'Ayarlar', change: 'Değiştir', back: '← Geri', accuracy: 'Hassasiyet',
    modelFast: 'Hızlı', modelFastMeta: 'En çabuk, net konuşmalar için',
    modelBalanced: 'Dengeli', modelBalancedMeta: 'Çoğu kayıt için önerilen',
    modelAccurate: 'Hassas', modelAccurateMeta: 'Aksan ve gürültüde daha iyi',
    modelBest: 'En iyi', modelBestMeta: 'En yüksek doğruluk · sadece dosya, ekran kartı',
    deviceGpu: '⚡ Hızlı işlem için ekran kartınız kullanılacak.',
    deviceCpu: 'Tarayıcınız ekran kartını kullanamıyor; işlem işlemcide yapılacak ve daha yavaş olacak. En hızlısı bilgisayarda Chrome veya Edge’dir.',
    spokenLanguage: 'Konuşulan dil', autoDetect: 'Otomatik algıla', output: 'Çıktı',
    outputSame: 'Aynı dilde metin', outputEnglish: 'İngilizceye çevir',
    startRecording: '● Kaydı başlat', transcribeFile: 'Dosyayı yazıya dök',
    pause: 'Duraklat', resume: 'Devam et', stopFinish: 'Durdur ve bitir',
    liveEmpty: 'Metin tanındıkça burada görünecek…',
    listening: 'Dinleniyor…', paused: 'Duraklatıldı',
    finishingOne: 'Son cümle tamamlanıyor…', finishingMany: 'Son {n} bölüm tamamlanıyor…',
    fallingBehind: 'Cihazınız geride kalıyor ({n} bölüm bekliyor). “Hızlı” ayarı daha iyi yetişebilir.',
    downloadingSpeech: 'Konuşma modeli indiriliyor… %{p} (bir kez, sonra saklanır)',
    preparing: 'Hazırlanıyor…', readingFile: 'Dosya okunuyor…', transcribing: 'Yazıya dökülüyor… %{p}',
    errGeneric: 'Bir şeyler ters gitti: {m}',
    errNoSpeechLive: 'Konuşma algılanmadı. Doğru ses kaynağının seçildiğini kontrol edip tekrar deneyin.',
    errNoSpeechFile: 'Bu dosyada konuşma bulunamadı.',
    errReadFile: 'Bu dosya okunamadı. Önce MP3 ya da WAV’a çevirmeyi deneyin.',
    errCrash: 'Konuşma modeli çöktü (cihazın belleği yetmemiş olabilir). “Hızlı” ayarını deneyin.',
    errDenied: 'İzin verilmedi. Tarayıcınızda erişime izin verip tekrar deneyin.',
    errNoMic: 'Mikrofon bulunamadı.',
    errNoAudioTab: 'Ses paylaşılmadı. Bir tarayıcı sekmesi seçin ve “Sekme sesini de paylaş”ın açık olduğundan emin olun.',
    errNoAudioSystem: 'Ses paylaşılmadı. “Tüm ekran”ı seçin ve “Sistem sesini de paylaş”ı açın.',
    errNoAudioMac: 'Ses paylaşılmadı. Mac’te tarayıcılar genellikle yalnızca bir sekmenin sesini yakalayabilir. “Tarayıcı sekmesi” kaynağını deneyin.',
    resultTitle: 'Metniniz hazır', resultMeta: '{d} ses · {w} kelime', seconds: '{n} sn', minutes: '{n} dk',
    share: "Paylaş", shareEmail: "E-posta", shareCopy: "Metni kopyala", shareMore: "Diğer uygulamalar…", shareTrimmed: "Metin uzun olduğu için kısaltıldı; tamamı için dosyayı indirin", sharedWith: "MediaCraft ile oluşturuldu:", shareTitleTranscript: "Transkript",
    crashedBefore: "Önceki denemede sayfa kapandı; büyük ihtimalle cihazın belleği yetmedi. Bu sefer dosya bulutta yazıya çevrilecek.", cloudFileNote: "Telefonda konuşma modeli tarayıcıda çalışamayacak kadar büyük; bu yüzden ses kısa parçalar halinde Cloudflare Workers AI’ya (Whisper large-v3-turbo) gönderilip yazıya çevrilir. Ses saklanmaz.", trCloudBusy: "Bulut transkripsiyonunun bugünkü ücretsiz kotası doldu. Biraz sonra tekrar deneyin ya da işlemin cihazınızda yapıldığı bir bilgisayar kullanın.", trCloudFailed: "Bulutta yazıya çevirme başarısız oldu. Lütfen tekrar deneyin.",
    tabText: 'Metin', copy: 'Kopyala', copied: 'Kopyalandı ✓', download: 'İndir',
    askTitle: 'Yapay zekâ özeti ister misiniz?',
    askText: 'Bu metni aksiyon listesine, yönetici özetine, müşteri özetine ve daha fazlasına dönüştürün. Bu da cihazınızda çalışır.',
    noThanks: 'Hayır, teşekkürler', yesSummarize: 'Evet, özetle', newTranscription: 'Yeni bir döküm başlat', createSummary: 'Özet oluştur',
    profileTitle: 'Nasıl bir özete ihtiyacınız var?', profileSub: 'Bir biçim seçin. Sonra başka bir biçimi de deneyebilirsiniz.',
    summaryLanguage: 'Özet dili', sumLangSame: 'Metinle aynı dilde', sumLangEnglish: 'İngilizce',
    engine: 'Yapay zekâ motoru', backToTranscript: '← Metne dön',
    engCloud: "Bulut yapay zekâ (Cloudflare)", engHintCloud: "Yalnızca döküm metni özet için Cloudflare’e gönderilir; ses gönderilmez ve metin saklanmaz. İndirme gerekmez, telefonda da çalışır.", sumCloudBusy: "Bulut özetinin bugünkü ücretsiz kotası doldu. Biraz sonra tekrar deneyin ya da bilgisayarda yerel motoru kullanın.", sumCloudFailed: "Bulut özeti şu an üretilemedi. Lütfen tekrar deneyin.", sumCloudOffline: "Bulut özeti için internet bağlantısı gerekiyor.", 
    engPrompt: 'Chrome’un yerleşik yapay zekâsı', engLlm: 'Yerel yapay zekâ modeli (ekran kartınızda)', engSummarizer: 'Chrome’un yerleşik özetleyicisi (temel)',
    engHintLlm: 'İlk özette bir yapay zekâ modeli indirilir (yaklaşık 2 GB); birkaç dakika sürebilir. Sonrasında tarayıcınızda saklanır ve saniyeler içinde başlar.',
    engHintSummarizer: 'Bu motor daha basit özetler üretir ve İngilizce yazar.',
    engNone: 'Yapay zekâ özeti için WebGPU destekli ekran kartı olan bir bilgisayarda Chrome veya Edge ya da yerleşik yapay zekâsı açık bir Chrome gerekir. Metniniz önceki adımda duruyor.',
    showTranscript: 'Metni göster', tryAnother: '← Başka bir biçim dene', starting: 'Başlatılıyor…',
    errSummary: 'Özet oluşturulamadı: {m}',
    sumPreparingChrome: 'Chrome’un yerleşik yapay zekâsı hazırlanıyor…',
    sumChromeDownloading: 'Chrome yapay zekâ modelini indiriyor… %{p} (bir kez)',
    sumDownloadingModel: 'Yapay zekâ modeli indiriliyor… %{p} (bir kez, sonra saklanır)',
    sumReadingPart: 'Bölüm {i}/{n} okunuyor…',
    sumWriting: 'Yazılıyor…',
    sumSwitching: 'Bu cihazda daha iyi çalışan başka bir yapay zekâ modeline geçiliyor…',
    sumNoModel: 'Yerel yapay zekâ modellerinin hiçbiri bu cihazda çalışmıyor. Yerleşik yapay zekâsı açık Chrome’u ya da başka bir bilgisayarı deneyin.',
    readingFileP: "Dosya okunuyor… %{p}",
    errNoAudioTrack: "Bu dosyada ses kanalı yok, yazıya dökülecek bir şey bulunamadı.",
    errCodec: "Tarayıcınız bu dosyanın sesini çözemiyor ({c}). Chrome veya Edge’i deneyin ya da dosyayı önce MP3’e çevirin.",
    interruptedMic: "Mikrofon kesildi. Bu sekmeye döndüğünüzde kayıt kendiliğinden devam eder.",
    shareEnded: "Ekran paylaşımı durduruldu. Devam etmek için tekrar paylaşın ya da kaydı bitirin.",
    shareAgain: "Tekrar paylaş",
    keepOpen: "Sekme değiştirebilir ya da tarayıcıyı simge durumuna küçültebilirsiniz; bu sekme açık kaldıkça kayıt devam eder.",
    nativeSpeechNote: "Telefonda sayfa belleği yetmesin diye tarayıcının kendi konuşma tanıma özelliği kullanılır. Bu ekranı açık tutun. Cihazınıza göre ses, telefon üreticisi (Apple veya Google) tarafından işlenebilir.",
    pipOpen: "Yüzen pencere",
    pipHint: "Başka uygulamalarda çalışırken takip etmek için yüzen pencereyi açın.",
    draftFound: "{t} tarihli kaydedilmemiş bir metniniz var.",
    draftRestore: "Geri yükle",
    draftDiscard: "Sil",
  },
};

export default tr;
