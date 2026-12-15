import type { Dict } from './types';

const en: Dict = {
  lang: 'en',
  htmlLang: 'en',
  nativeName: 'English',
  whisperLang: '',
  meta: {
    homeTitle: 'Free Private Online Tools',
    homeDescription: 'Free tools that run in your browser. Your files never leave your device. Transcribe audio, create subtitles and more. No sign-up.',
  },
  nav: { tools: 'Tools', about: 'About', language: 'Language' , tabs: { home: "Tools", transcribe: "Transcribe", live: "Live", photo: "Photos" } },
  footer: { about: 'About', privacy: 'Privacy Policy', terms: 'Terms', contact: 'Contact' },
  badges: ['🔒 No upload', '♾️ No limits', '💸 100% free', '🙅 No sign-up'],
  common: { faq: 'Frequently asked questions', related: 'Related tools', comingSoon: 'Coming soon', photoTools: "Photo tools" },
  banner: { text: 'This page is also available in English.', action: 'Switch to English', dismiss: 'Dismiss' },
  home: {
    h1: 'Free tools that never upload your files',
    lead: 'Every tool on {site} runs entirely in your browser using modern web technology (WebGPU and WebAssembly). Your audio, video and photos stay on your device: no uploads, no accounts, no limits.',
    sections: [
      {
        h2: 'Why “on-device” matters',
        p: ['Typical online converters upload your files to a remote server, process them there and send the result back. That is slow for large files, often limited by credits or file size, and means a stranger’s server holds a copy of your data. Our tools ship the processing code to your browser instead. The files you open are read locally and the result is created on your own computer.'],
      },
      {
        h2: 'How is it free?',
        p: ['Because the heavy work happens on your device, running these tools costs us very little. We cover hosting with a small number of ads, and we never sell or even see the files you process.'],
      },
    ],
  },
  upcoming: [],
  tools: {
    audio: {
      slug: 'audio-to-text',
      title: 'Audio File to Text Converter – Free, Private, Unlimited',
      h1: 'Free Audio to Text Converter',
      description: 'Convert audio files to text with Whisper AI: MP3, WAV, M4A, voice memos and video. Free, unlimited and private, with no sign-up.',
      lead: 'Turn interviews, lectures, voice memos and podcasts into text with OpenAI’s Whisper model, running entirely in your browser. No account, no limits, and your audio never leaves your device.',
      card: { icon: '🎙️', title: 'Audio to Text', description: 'Transcribe audio and video files with Whisper AI. Free, unlimited, no upload.' },
      sections: [
        {
          h2: 'How to convert audio to text',
          ol: [
            '**Choose “Upload a file”** and drop in your audio or video, or pick “Record live” to use your microphone or a meeting.',
            '**Pick the accuracy and language.** Balanced is a good default; Accurate and Best handle accents and noise better.',
            '**Start.** The first run downloads the speech model; after that it is cached in your browser.',
            '**Copy or download** the text, or switch to SRT/VTT for subtitles. Optionally turn it into action items, an executive summary or meeting minutes.',
          ],
        },
        {
          h2: 'Why transcribe in the browser?',
          p: ['Most online transcription services upload your recording to their servers, charge per minute, or cap the free tier at a few minutes. This tool works differently: the Whisper speech recognition model is downloaded to your browser and runs locally using WebGPU or WebAssembly. That means confidential meetings, medical dictations or personal voice notes stay on your machine, and you can transcribe as much as you like.'],
        },
        {
          h2: 'Tips for better accuracy',
          ul: [
            'Select the spoken language instead of Auto-detect when you know it.',
            'Use the Accurate or Best setting for accents, technical vocabulary or noisy recordings.',
            'Recordings with one speaker close to the microphone give the cleanest results.',
            'Need the text in English? Set Output to “Translate to English” and Whisper will translate while it transcribes.',
          ],
        },
      ],
      faq: [
        { q: 'Is this audio to text converter really free?', a: 'Yes. There are no credits, no minute limits and no sign-up. The transcription runs on your own device, so it costs us nothing to process your file, and we keep the tool free with a few ads on the page.' },
        { q: 'Are my audio files uploaded to a server?', a: 'On computers, no: the file is decoded and transcribed inside your browser, and only the AI model itself is downloaded once from a public model hub. On phones, browsers can’t run the model, so the audio is sent in short pieces to Cloudflare Workers AI for transcription and is not stored.' },
        { q: 'Which languages are supported?', a: 'Whisper understands around 100 languages, including English, Spanish, French, German, Portuguese, Turkish, Arabic, Hindi, Japanese and Chinese. Leave the language on Auto-detect or pick it yourself for slightly better accuracy.' },
        { q: 'How long can my recording be?', a: 'There is no artificial limit. Hour-long recordings work fine on most laptops. Very long files mainly need more memory and time, so on phones or older computers start with the Fast or Balanced setting.' },
        { q: 'Why is it slow on my computer?', a: 'Speed depends on your hardware. Chrome and Edge on desktop can use your graphics card (WebGPU), which is many times faster than the CPU fallback. If GPU acceleration is not available, the Fast setting is the quickest option.' },
        { q: 'Which file formats can I use?', a: 'Anything your browser can play: MP3, WAV, M4A, AAC, OGG, OPUS, FLAC, as well as the audio track of MP4, MOV and WebM videos. If a file fails, convert it to MP3 or WAV and try again.' },
      ],
    },
    video: {
      slug: 'video-to-text',
      title: 'Video to Text – Transcribe MP4, MOV & WebM Free',
      h1: 'Video to Text Converter',
      description: 'Convert video to text online for free. Transcribe MP4, MOV and WebM recordings with Whisper AI directly in your browser. No upload, no limits.',
      lead: 'Get a written transcript of Zoom recordings, lectures, webinars or vlogs. Your video is processed locally by Whisper AI, so it stays private, and there is no length limit.',
      card: { icon: '🎬', title: 'Video to Text', description: 'Turn MP4, MOV and WebM videos into a text transcript.' },
      sections: [
        {
          h2: 'How to transcribe a video',
          ol: [
            '**Select the video file** from your computer or phone.',
            '**Pick the accuracy and language.** Balanced works well for clear speech; choose Accurate or Best for harder audio.',
            '**Click start** and watch the transcript appear as it is processed.',
            '**Copy the text** or download it as TXT, SRT or VTT, and optionally create a summary.',
          ],
        },
        {
          h2: 'What people use video transcripts for',
          ul: [
            '**Meeting notes:** turn Zoom, Teams or Meet recordings into searchable text.',
            '**Studying:** transcribe recorded lectures and skim them instead of rewatching.',
            '**Content repurposing:** convert a video into a blog post, newsletter or social captions.',
            '**Research interviews:** transcribe sensitive interviews without sending them to a third party.',
          ],
        },
      ],
      faq: [
        { q: 'Can I convert an MP4 video to text?', a: 'Yes. Drop the MP4 into the tool; your browser extracts the audio track and Whisper transcribes it. MOV, WebM and MKV files with common audio codecs work too.' },
        { q: 'Can I transcribe a YouTube video with this?', a: 'This tool works with files on your device. If you own the video or have permission to use it, download the file first and then drop it here.' },
        { q: 'Do large video files work?', a: 'Yes, but your browser has to load the whole file into memory to extract the audio. For multi-gigabyte videos, exporting just the audio (for example as MP3) first is faster and uses less memory.' },
        { q: 'Is the transcript accurate enough for meeting notes?', a: 'Whisper is one of the most accurate open speech recognition models available. For meetings with several speakers, use the Accurate or Best setting. Speaker names are not detected automatically.' },
        { q: 'Do you store my videos?', a: 'No. We never receive your video. All processing happens locally in your browser, and closing the tab removes everything from memory.' },
      ],
    },
    srt: {
      slug: 'srt-subtitle-generator',
      title: 'SRT Subtitle Generator – Auto Subtitles for Any Video, Free',
      h1: 'Free SRT Subtitle Generator',
      description: 'Generate SRT and VTT subtitles automatically from any video or audio file with Whisper AI. Free, no watermark, no upload: runs in your browser.',
      lead: 'Create accurate, timestamped subtitles for YouTube, TikTok, Reels or your video editor. Drop in a video, get an .srt file. No watermark, no sign-up, and your video never leaves your computer.',
      card: { icon: '💬', title: 'SRT Subtitle Generator', description: 'Create SRT or VTT subtitles for any video automatically.' },
      sections: [
        {
          h2: 'How to make subtitles automatically',
          ol: [
            '**Add your video.** MP4, MOV, WebM and most audio formats work.',
            '**Choose the language.** Pick the spoken language, or choose “Translate to English” for English subtitles.',
            '**Generate.** The tool listens to the audio and splits it into timed caption segments.',
            '**Download SRT or VTT.** Upload it to YouTube or import it into Premiere Pro, DaVinci Resolve, Final Cut or CapCut.',
          ],
        },
        {
          h2: 'Why add subtitles to your videos?',
          p: ['A large share of social video is watched with the sound off, so captions keep viewers watching. Subtitles also make your content accessible to deaf and hard-of-hearing viewers, help non-native speakers follow along, and give search engines text they can index, which can help your videos get discovered.'],
        },
        {
          h2: 'Getting the best subtitle timing',
          ul: [
            'The Accurate and Best settings produce cleaner sentence boundaries.',
            'Background music can confuse speech recognition. If you have a separate voice track, use that.',
            'Proofread names and brand terms: speech recognition sometimes spells them phonetically.',
          ],
        },
      ],
      faq: [
        { q: 'What is an SRT file?', a: 'SRT (SubRip Subtitle) is the most widely supported subtitle format. It is a plain text file with numbered captions, each with a start and end time. YouTube, Vimeo, Premiere Pro, DaVinci Resolve, CapCut and VLC all accept it.' },
        { q: 'What is the difference between SRT and VTT?', a: 'They are nearly identical. VTT (WebVTT) is the format used by HTML5 video players on the web, while SRT is preferred by video editors and most upload platforms. This tool generates both from the same transcription.' },
        { q: 'Can I generate English subtitles for a video in another language?', a: 'Yes. Set Output to “Translate to English”. Whisper will listen to the original language and produce English subtitles with timestamps.' },
        { q: 'Is my video uploaded anywhere?', a: 'No. The audio track is extracted and processed by your browser. Your video stays on your device the whole time.' },
        { q: 'How do I add the SRT file to YouTube?', a: 'In YouTube Studio open your video, go to Subtitles, choose the language, click “Upload file”, select “With timing” and pick the .srt file you downloaded here.' },
        { q: 'Can I edit the subtitles before downloading?', a: 'The text box shows the exact file contents, so you can copy it into any text editor, fix names or words, and save it with the .srt extension. Most video editors also let you edit captions after importing.' },
      ],
    },
    live: {
      slug: 'live-transcription',
      title: 'Live Speech to Text with AI Summary – Free & Private',
      h1: 'Live Transcription & AI Summary',
      description: 'Transcribe your microphone, a Teams or Zoom call, or any app in real time with Whisper AI, then get action items or a summary. Free, private, runs in your browser.',
      lead: 'Speak, or capture the audio of a Teams, Zoom or Meet call, and watch the transcript appear as you talk. When you’re done, turn it into action items, meeting minutes or a client recap. All on your device: no uploads, no sign-up.',
      card: { icon: '⚡', title: 'Live Transcription + AI Summary', description: 'Transcribe your mic, a meeting or any app in real time, then get action items and summaries.' },
      sections: [
        {
          h2: 'How to transcribe live audio',
          ol: [
            '**Choose a source.** Your microphone, the sound of your whole computer (desktop apps like Teams or Zoom), a browser tab, or meeting mode, which combines your computer audio with your microphone.',
            '**Pick accuracy and language, then click “Start recording”** and allow access when your browser asks. The speech model downloads once and is then cached.',
            '**Talk normally.** Each sentence appears with a timestamp shortly after you finish it. You can pause and resume at any time.',
            '**Stop and summarize.** Download the transcript as TXT or SRT, then pick a summary format such as action items, an executive summary or a client recap.',
          ],
        },
        {
          h2: 'Great for',
          ul: [
            '**Meeting notes:** capture a Zoom, Meet or Teams call and get a summary with action items when it ends.',
            '**Lectures and classes:** follow along in text and review the key points afterwards.',
            '**Dictation:** draft emails, notes or blog posts by speaking.',
            '**Accessibility:** live captions for people who are deaf or hard of hearing.',
            '**Interviews:** keep sensitive conversations private, since nothing leaves your computer.',
          ],
        },
        {
          h2: 'Tips for accurate live transcription',
          ul: [
            'Use a headset or a microphone close to the speaker, and reduce background noise.',
            'Pick the spoken language instead of Auto-detect; short phrases are easier to recognize when the language is known.',
            'Short pauses between sentences help the tool split speech into clean lines.',
          ],
        },
      ],
      faq: [
        { q: 'Is my microphone audio sent to a server?', a: 'No. Audio is captured and transcribed inside your browser by the Whisper AI model. Nothing is uploaded or recorded to a server, and the audio is discarded as soon as each sentence has been turned into text.' },
        { q: 'Can I transcribe a Zoom, Teams or Google Meet call?', a: 'Yes. Choose “Online meeting” to capture both sides of the call: when the browser asks what to share, pick “Entire screen” and switch on “Also share system audio”. This works with desktop apps like Zoom, Teams and Discord on Windows and ChromeOS. For meetings that run in a browser tab you can also choose “Browser tab”. Always let other participants know you are transcribing.' },
        { q: 'Can it listen to audio from other apps on my computer?', a: 'Yes. “Computer audio” captures everything your computer plays, from Teams and Zoom to Spotify or a video player. In Chrome or Edge on Windows, choose “Entire screen” and switch on “Also share system audio”. On macOS, browsers can usually only capture the sound of a browser tab.' },
        { q: 'How does the AI summary work?', a: 'When you stop, you can choose a summary format: action items, an executive summary, a client recap, meeting minutes, study notes and more. In recent versions of Chrome this can use the browser’s built-in AI; otherwise a language model runs on your graphics card. In both cases the transcript stays on your device.' },
        { q: 'How “live” is the transcription?', a: 'The tool listens for natural pauses and transcribes each sentence or phrase right after you finish it, usually within a second or two on a computer with GPU acceleration.' },
        { q: 'Is there a time limit?', a: 'No. You can record as long as you like. Very long sessions mostly depend on your device keeping up; if you see a “falling behind” warning, switch to the Fast setting.' },
        { q: 'Which browsers are supported?', a: 'Chrome and Edge on desktop give the best results thanks to WebGPU. Firefox and Safari work too, using the CPU, which is slower. Capturing computer or tab audio is currently best supported in Chrome and Edge.' },
      ],
    },
    bgremove: {
      "slug": "remove-background",
      "title": "Remove Background from Image – Free, Full Resolution, No Upload",
      "h1": "Remove Image Background",
      "description": "Remove the background from any photo in seconds with AI. Free, full resolution, no watermark and no upload: the image is processed in your browser.",
      "lead": "Cut out people, products, pets and objects automatically and download a transparent PNG at full resolution. No sign-up, no credits, no watermark, and your photo never leaves your device.",
      "card": {
        "icon": "🖼️",
        "title": "Background Remover",
        "description": "Cut out any subject and get a transparent PNG in full resolution."
      },
      "sections": [
        {
          "h2": "How to remove a background",
          "ol": [
            "**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos all work. You can also paste an image with Ctrl+V.",
            "**Wait a few seconds.** An AI model finds the main subject and separates it from the background. The first time, the model (about 45–90 MB) is downloaded and then cached.",
            "**Pick a background.** Keep it transparent, or fill it with white or any colour you like. Drag the slider to compare before and after.",
            "**Download.** Transparent results are saved as PNG, coloured backgrounds as JPG, both at the original resolution."
          ]
        },
        {
          "h2": "What it is good at",
          "ul": [
            "Product photos for online shops and marketplaces that require a white background.",
            "Profile pictures, ID-style portraits and team photos.",
            "Stickers, thumbnails, presentations and design mock-ups.",
            "Pets, cars, furniture and most objects with a clear outline."
          ]
        },
        {
          "h2": "Tips for a cleaner cut-out",
          "p": [
            "The model works best when the subject is in focus and stands out from the background. Very fine details such as flyaway hair or transparent glass are the hardest parts; good lighting and a plain background help. For the sharpest result, start from the largest version of the photo you have: the mask is scaled to the original size, so no resolution is lost."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is it really free, and is there a watermark?",
          "a": "Yes, it is completely free with no watermark, no sign-up and no limit on the number of images. The processing runs on your own device, which is why we do not need to charge for it."
        },
        {
          "q": "Is my photo uploaded to a server?",
          "a": "No. The AI model is downloaded to your browser and the image is processed locally. Your photo is never sent to us or anyone else."
        },
        {
          "q": "What resolution is the result?",
          "a": "The same as your original photo. Many free tools shrink the image unless you pay; here the download always has the full resolution."
        },
        {
          "q": "Why is the first image slower?",
          "a": "The first time, your browser downloads the background removal model and stores it in its cache. After that, each new image only takes a few seconds, and it even works offline."
        },
        {
          "q": "Does it work on my phone?",
          "a": "Yes, it works in modern mobile browsers. On phones the model runs on the processor, so it can take a little longer than on a computer with a graphics card."
        },
        {
          "q": "Which AI model is used?",
          "a": "We use ORMBG, an open background removal model released under the Apache 2.0 licence, running with ONNX Runtime in your browser."
        }
      ]
    },
    metadata: {
      "slug": "remove-photo-metadata",
      "title": "Remove GPS Data & EXIF from Photos – Free, No Upload",
      "h1": "Remove GPS Data and EXIF from Photos",
      "description": "See and remove hidden EXIF data from photos: GPS location, camera, date, software and more. Lossless, free and private: nothing is uploaded.",
      "lead": "Every photo you take carries hidden information: where it was taken, on which phone, when, and with which apps it was edited. See exactly what is inside and remove it before you share, without losing a single pixel of quality.",
      "card": {
        "icon": "📍",
        "title": "Photo Metadata Remover",
        "description": "Strip GPS location and EXIF data from photos before sharing."
      },
      "sections": [
        {
          "h2": "How to remove EXIF data",
          "ol": [
            "**Add your photos.** Select or drag in one or many JPG, PNG, WebP or HEIC files.",
            "**Review what was found.** Each photo shows the hidden details it contains, with the GPS location highlighted.",
            "**Download the clean copies.** Save them one by one or all together as a ZIP file."
          ]
        },
        {
          "h2": "What is removed, and what is kept",
          "p": [
            "The tool removes EXIF (camera, settings, date and GPS location), XMP and IPTC blocks (editing history, software, author and keywords), embedded comments and extra images that phones hide inside the file. The image data itself is copied byte for byte, so JPG photos are **not re-compressed** and look exactly the same. Two things are kept on purpose: the colour profile, so colours stay accurate, and the rotation flag, so the photo is not displayed sideways."
          ]
        },
        {
          "h2": "Why it matters",
          "ul": [
            "**Location:** a photo taken at home can reveal your address to anyone who downloads it.",
            "**Routine:** dates and times show when you are at a certain place.",
            "**Device:** the phone model and serial-like details can link photos to you.",
            "Many sites remove metadata on upload, but email, cloud links, marketplaces and messaging apps sent as “file” or “document” often keep it."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is EXIF data?",
          "a": "EXIF is information a camera or phone writes into the photo file: the device model, lens, shutter speed, date and time, and often the exact GPS coordinates where the picture was taken."
        },
        {
          "q": "Will removing metadata reduce quality?",
          "a": "No. For JPG, PNG and WebP the tool only removes the information blocks and leaves the image data untouched, so there is no quality loss. HEIC photos are converted to a high-quality JPG, which also removes all metadata."
        },
        {
          "q": "Are my photos uploaded?",
          "a": "No. Everything happens in your browser. The photos are read and cleaned on your device and never sent to a server."
        },
        {
          "q": "Does WhatsApp or Instagram remove location data?",
          "a": "Most social networks strip metadata when you post. But when you send a photo as a file or document, by email, through a cloud link or on many marketplaces, the original file with its metadata is usually shared."
        },
        {
          "q": "How can I stop my phone from adding location to photos?",
          "a": "On iPhone go to Settings → Privacy & Security → Location Services → Camera and choose “Never”. On Android open the Camera app settings and turn off “Location tags” or “Save location”."
        }
      ]
    },
    heic: {
      "slug": "heic-to-jpg",
      "title": "HEIC to JPG Converter – Free, Batch, No Upload",
      "h1": "Convert HEIC to JPG",
      "description": "Convert iPhone HEIC photos to JPG, PNG or WebP in your browser. Batch conversion, adjustable quality, free and private: your photos are never uploaded.",
      "lead": "iPhone photos are saved as HEIC, which many Windows programs, websites and forms do not accept. Convert them to JPG in bulk, right in your browser. No upload, no limits, no sign-up.",
      "card": {
        "icon": "📱",
        "title": "HEIC to JPG",
        "description": "Batch convert iPhone HEIC photos to JPG or PNG without uploading."
      },
      "sections": [
        {
          "h2": "How to convert HEIC to JPG",
          "ol": [
            "**Select your HEIC files.** Choose as many as you like, or drag in a whole folder’s worth.",
            "**Choose the format and quality.** JPG at 90% is a good balance between size and quality. PNG is lossless but larger.",
            "**Download.** Save each photo, or download all of them in a single ZIP file."
          ]
        },
        {
          "h2": "What is HEIC?",
          "p": [
            "HEIC (High Efficiency Image Container) is the default photo format on iPhone since iOS 11. It stores photos at roughly half the size of a JPG with similar quality. The downside is compatibility: older versions of Windows, many web forms, printing services and some editing apps cannot open HEIC files. JPG works everywhere."
          ]
        },
        {
          "h2": "Privacy bonus",
          "p": [
            "Converted photos do not keep the original EXIF information, so the GPS location and device details stored in your iPhone photos are left out of the JPG. If you want to check what a photo contains, use our [photo metadata remover](/remove-photo-metadata/)."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the HEIC to JPG converter free?",
          "a": "Yes, it is free, with no limit on the number of photos and no watermark."
        },
        {
          "q": "Are my photos uploaded?",
          "a": "No. The conversion runs in your browser using a WebAssembly version of the libheif decoder. Your photos never leave your device."
        },
        {
          "q": "Will I lose quality?",
          "a": "JPG is a compressed format, but at 90–100% quality the difference is not visible. If you need a lossless result, choose PNG."
        },
        {
          "q": "Can I convert many photos at once?",
          "a": "Yes. Select as many HEIC files as you want; they are converted one after another and you can download them all as a ZIP."
        },
        {
          "q": "How do I make my iPhone save photos as JPG?",
          "a": "Go to Settings → Camera → Formats and choose “Most Compatible”. New photos will then be saved as JPG instead of HEIC."
        }
      ]
    },
    whatsapp: {
      "slug": "whatsapp-voice-message-to-text",
      "title": "WhatsApp Voice Message to Text – Free, Private Transcription",
      "h1": "Convert WhatsApp Voice Messages to Text",
      "description": "Turn WhatsApp voice notes (.opus) into text in seconds. Free, no sign-up, and on computers the audio never leaves your device. Works in 99 languages.",
      "lead": "Got a long voice note you can’t listen to right now? Save it from WhatsApp, open it here and read it as text. Works with .opus, .ogg, .m4a and .mp3 files, in 99 languages.",
      "card": {
        "icon": "💬",
        "title": "WhatsApp Voice to Text",
        "description": "Read WhatsApp voice notes as text instead of listening."
      },
      "sections": [
        {
          "h2": "How to save a WhatsApp voice message",
          "ol": [
            "**Android:** press and hold the voice message, tap **Share** (or ⋮ → Share) and choose **Save to Files** or Google Drive. Voice notes are also stored in the *WhatsApp/Media/WhatsApp Voice Notes* folder.",
            "**iPhone:** press and hold the voice message, tap **Forward**, then the share icon at the bottom, and choose **Save to Files**.",
            "**WhatsApp Web / Desktop:** hover over the voice message, open the menu and choose **Download**."
          ]
        },
        {
          "h2": "How to turn it into text",
          "ol": [
            "**Choose the file** you saved. WhatsApp voice notes usually end in .opus.",
            "**Check the language.** It is set to your page language; choose “Detect automatically” for mixed conversations.",
            "**Read, copy or share** the text, or get a short summary of a long message."
          ]
        },
        {
          "h2": "Private by design",
          "p": [
            "Voice messages are often personal. On a computer, the speech model runs entirely in your browser, so the recording is never uploaded. On phones, where browsers cannot run the model, the audio is sent in short pieces to Cloudflare Workers AI for transcription and is not stored."
          ]
        }
      ],
      "faq": [
        {
          "q": "Which file formats are supported?",
          "a": "WhatsApp voice notes (.opus and .ogg), plus .m4a, .mp3, .wav and most audio and video files."
        },
        {
          "q": "Is it free?",
          "a": "Yes. There is no sign-up, no watermark and no limit on the number of messages."
        },
        {
          "q": "Can it transcribe voice messages in Turkish, Arabic or other languages?",
          "a": "Yes. The Whisper model understands 99 languages. You can also translate the message into English."
        },
        {
          "q": "Does WhatsApp have its own transcription?",
          "a": "WhatsApp offers transcripts for some languages and devices. If it is not available for your language or phone, or you want to copy, save or summarise the text, this tool works with any voice note."
        }
      ]
    },
    mp3: {
      "slug": "mp3-to-text",
      "title": "MP3 to Text Converter – Free, Accurate, No Upload",
      "h1": "Convert MP3 to Text",
      "description": "Transcribe MP3 files to text with OpenAI’s Whisper model. Free, accurate, 99 languages, with TXT, SRT and VTT export. Runs in your browser.",
      "lead": "Turn MP3 recordings, podcasts and interviews into editable text. The transcript keeps timestamps, so you can also export it as SRT or VTT subtitles.",
      "card": {
        "icon": "🎵",
        "title": "MP3 to Text",
        "description": "Transcribe MP3 recordings and podcasts into editable text."
      },
      "sections": [
        {
          "h2": "How to convert MP3 to text",
          "ol": [
            "**Choose your MP3 file.** Long files are fine: the audio is read piece by piece.",
            "**Pick a model and language.** On computers with a graphics card, the most accurate model is selected automatically.",
            "**Download the result** as plain text, SRT or VTT, or create a summary."
          ]
        },
        {
          "h2": "Tips for better accuracy",
          "ul": [
            "Set the spoken language instead of auto-detect when you know it.",
            "Recordings with one speaker close to the microphone give the cleanest result.",
            "Background music and many people talking at once reduce accuracy."
          ]
        },
        {
          "h2": "Why not upload it somewhere?",
          "p": [
            "Most MP3 converters upload your file to a server and limit the length unless you pay. Here, on computers, the speech model runs in your browser, so there is no upload and no length limit."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is there a file size or length limit?",
          "a": "There is no fixed limit. Long recordings simply take longer; an hour of audio usually takes a few minutes on a computer with a graphics card."
        },
        {
          "q": "Can I get subtitles from an MP3?",
          "a": "Yes. Every line has timestamps, so you can download the transcript as SRT or VTT."
        },
        {
          "q": "Which other formats work?",
          "a": "Besides MP3, you can use WAV, M4A, AAC, OGG, OPUS, FLAC and video files such as MP4 and MOV."
        },
        {
          "q": "Is it free?",
          "a": "Yes, completely free with no sign-up."
        }
      ]
    },
    meeting: {
      "slug": "meeting-transcription",
      "title": "Meeting Transcription & Summary – Free, Private, No Bot",
      "h1": "Transcribe Meetings and Get a Summary",
      "description": "Record or upload a meeting and get a transcript, action items and a summary. Works with Zoom, Teams and Google Meet recordings. No bot joins your call.",
      "lead": "Capture a meeting live from your microphone or the meeting app, or upload a recording, and get a transcript with action items and a summary you can share.",
      "card": {
        "icon": "👥",
        "title": "Meeting Transcription",
        "description": "Transcribe meetings and turn them into action items and summaries."
      },
      "sections": [
        {
          "h2": "Two ways to use it",
          "ul": [
            "**Live:** choose “Record live”, then capture your microphone or share the meeting tab or app with audio. The text appears while people talk.",
            "**From a recording:** upload the file that Zoom, Teams or Google Meet saved (MP4 or M4A) and get the transcript in minutes."
          ]
        },
        {
          "h2": "From transcript to minutes",
          "p": [
            "After the transcript, choose a summary style: **action items** with owners and deadlines, an **executive summary**, **meeting minutes** or a message ready to send to a client. The summary keeps the names and dates that were actually said."
          ]
        },
        {
          "h2": "No bot in your meeting",
          "p": [
            "Many meeting assistants join your call as a participant and store the recording on their servers. Here nothing joins the meeting: the audio is captured by your own browser and, on computers, transcribed on your own device."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it work with Zoom, Teams and Google Meet?",
          "a": "Yes. For live capture, share the meeting tab or app with audio. For recordings, upload the MP4 or M4A file the app saved."
        },
        {
          "q": "Can it tell who is speaking?",
          "a": "Not yet. The transcript is continuous text with timestamps; the summary still picks up names that are mentioned."
        },
        {
          "q": "Should I tell participants?",
          "a": "Yes. Always let people know before you record or transcribe a meeting; in many places it is required by law."
        },
        {
          "q": "Is it free?",
          "a": "Yes, with no sign-up and no limit on meeting length."
        }
      ]
    },
    lecture: {
      "slug": "lecture-transcription",
      "title": "Lecture Transcription – Turn Lectures into Notes for Free",
      "h1": "Transcribe Lectures into Notes",
      "description": "Transcribe lecture recordings or record a class live, then get a summary and study notes. Free, 99 languages, works in your browser.",
      "lead": "Record the lecture live or upload the recording, and get the full text plus a clean summary to study from. Ideal for online classes, seminars and recorded lessons.",
      "card": {
        "icon": "🎓",
        "title": "Lecture Transcription",
        "description": "Turn lectures and classes into searchable text and study notes."
      },
      "sections": [
        {
          "h2": "How it works",
          "ol": [
            "**Record live** from your microphone, or share the online class tab with audio. Or **upload** a recording you already have.",
            "**Read along** as the text appears. You can switch tabs and keep the recording going.",
            "**Create notes:** choose a summary style to get the key points of the lecture."
          ]
        },
        {
          "h2": "Study tips",
          "ul": [
            "Search the transcript (Ctrl+F) to find the exact moment a topic was explained.",
            "Export SRT subtitles for a recorded lecture video.",
            "Ask permission before recording a teacher or classmates."
          ]
        },
        {
          "h2": "Works offline after the first use",
          "p": [
            "On a computer, the speech model is stored in your browser after the first download, so you can transcribe later lectures even without an internet connection."
          ]
        }
      ],
      "faq": [
        {
          "q": "How long can a lecture be?",
          "a": "There is no limit. Live recording works for hours; for recorded files, longer audio just takes a little longer."
        },
        {
          "q": "Which languages are supported?",
          "a": "99 languages, including English, Turkish, German, Spanish, French and Portuguese. You can also translate a lecture into English."
        },
        {
          "q": "Is it free for students?",
          "a": "Yes, it is free for everyone, with no sign-up."
        },
        {
          "q": "Can I use it on my phone?",
          "a": "Yes. On phones, live recording uses your browser’s speech recognition and uploaded files are transcribed in the cloud."
        }
      ]
    },
    compress: {
      "slug": "compress-image",
      "title": "Compress Images Online – Reduce JPG, PNG & WebP Size for Free",
      "h1": "Compress Images",
      "description": "Reduce the file size of JPG, PNG, WebP and HEIC images in your browser. Batch compression, quality control, no upload and no limits.",
      "lead": "Make photos small enough for email, forms and websites without visible quality loss. Compress many images at once; nothing is uploaded and there is no file limit.",
      "card": {
        "icon": "🗜️",
        "title": "Compress Images",
        "description": "Shrink JPG, PNG and WebP file sizes without visible quality loss."
      },
      "sections": [
        {
          "h2": "How to compress an image",
          "ol": [
            "**Add your images.** Select or drop as many JPG, PNG, WebP or HEIC files as you like.",
            "**Adjust the quality.** 75% is a good balance; lower values give smaller files. You can also cap the size, for example at 1920 px.",
            "**Download** each image, or all of them as a ZIP. The total saving is shown below the list."
          ]
        },
        {
          "h2": "Which format should I choose?",
          "ul": [
            "**Automatic** picks JPG for photos and WebP for images with transparency (PNG where WebP is not supported).",
            "**WebP** is usually 25–35% smaller than JPG at the same quality and works in all modern browsers.",
            "**Same as original** keeps the format, for example when a form only accepts JPG."
          ]
        },
        {
          "h2": "Private and unlimited",
          "p": [
            "Compression runs in your browser with the built-in image encoder, so your photos are never uploaded. Hidden EXIF data such as GPS location is removed in the process, which also makes the files a little smaller."
          ]
        }
      ],
      "faq": [
        {
          "q": "Will compression reduce quality?",
          "a": "JPG and WebP are lossy formats, but at 70–85% quality the difference is hard to see. Check the preview and raise the quality if you notice artifacts."
        },
        {
          "q": "How do I get an image under 100 KB or 1 MB?",
          "a": "Lower the quality and, if needed, choose a smaller max. size such as 1280 px. Reducing the dimensions has the biggest effect on file size."
        },
        {
          "q": "Why did one image stay the same?",
          "a": "If the compressed version would be larger than the original, the original is kept. That usually means the file was already well optimized."
        },
        {
          "q": "Are my images uploaded?",
          "a": "No. Everything happens on your device; the images never leave your browser."
        }
      ]
    },
    resize: {
      "slug": "resize-image",
      "title": "Resize Images Online – Change Image Size in Pixels or Percent",
      "h1": "Resize Images",
      "description": "Resize JPG, PNG, WebP and HEIC images to exact pixels or by percentage, one at a time or in bulk. Free, high quality, no upload.",
      "lead": "Change the width and height of your images in seconds. Set exact pixels for social media or forms, or scale by percentage, and resize many images at once.",
      "card": {
        "icon": "📐",
        "title": "Resize Images",
        "description": "Change image dimensions in pixels or percent, in bulk."
      },
      "sections": [
        {
          "h2": "How to resize an image",
          "ol": [
            "**Add your images.** JPG, PNG, WebP and HEIC are supported, and you can select many at once.",
            "**Choose percentage or pixels.** With pixels, enter a width, a height or both; “Keep proportions” fits the image inside that size without stretching it.",
            "**Download** the resized images one by one or as a ZIP."
          ]
        },
        {
          "h2": "Common sizes",
          "ul": [
            "Instagram post: 1080 × 1080 (square) or 1080 × 1350 (portrait)",
            "Instagram and TikTok story: 1080 × 1920",
            "YouTube thumbnail: 1280 × 720",
            "Full HD wallpaper or website header: 1920 × 1080"
          ]
        },
        {
          "h2": "High-quality scaling",
          "p": [
            "Images are scaled with the browser’s high-quality resampling, so text and edges stay sharp when you make an image smaller. Making an image much larger than the original cannot add detail, so it will look softer."
          ]
        }
      ],
      "faq": [
        {
          "q": "How do I resize without stretching the image?",
          "a": "Keep “Keep proportions” on. The image is scaled to fit within the width and height you enter, and the other side is calculated automatically."
        },
        {
          "q": "Can I resize many images at once?",
          "a": "Yes. Select as many images as you want; they all use the same settings and can be downloaded together as a ZIP."
        },
        {
          "q": "Does resizing reduce file size?",
          "a": "Yes, smaller dimensions mean a smaller file. To reduce size without changing dimensions, use the image compressor."
        },
        {
          "q": "Are my images uploaded?",
          "a": "No. Resizing happens in your browser and your images never leave your device."
        }
      ]
    },
    pfp: {
      "slug": "profile-picture-maker",
      "title": "Profile Picture Maker – Crop, Fit & Resize for Instagram, WhatsApp, X",
      "h1": "Profile Picture Maker",
      "description": "Make a sharp profile picture for Instagram, WhatsApp, X, LinkedIn, TikTok or YouTube. Circle preview, fit the whole photo, blurred background. Free, no upload.",
      "lead": "Crop your photo into a perfect circle, see how it looks at tiny sizes, and export the right size for each platform. Or fit the whole photo with a blurred background so nothing gets cut off.",
      "card": {
        "icon": "🙂",
        "title": "Profile Picture Maker",
        "description": "Crop and size profile photos for every platform with a circle preview."
      },
      "sections": [
        {
          "h2": "How to make a profile picture",
          "ol": [
            "**Choose a photo** from your phone or computer.",
            "**Pick the platform** and drag or pinch until your face sits in the circle. Tap “Fit whole photo” to keep everything.",
            "**Download** the JPG or save it to your phone’s photos, then upload it."
          ]
        },
        {
          "h2": "Why profile photos lose quality",
          "p": [
            "Every platform shrinks profile pictures and re-compresses them, and the photo is cut into a circle. If you upload a large, oddly cropped photo, the platform decides what to cut and how to scale it. Starting from a square, well-centred, sharp image gives you control over what people actually see."
          ]
        }
      ],
      "faq": [
        {
          "q": "Which sizes does it support?",
          "a": "Instagram, WhatsApp, X, LinkedIn, TikTok and YouTube. Each preset exports a square at or above the platform’s recommended size."
        },
        {
          "q": "Can I keep my whole photo without cropping?",
          "a": "Yes. “Fit whole photo” shrinks the picture to fit inside the square and fills the rest with a blurred copy or a colour."
        },
        {
          "q": "Is my photo uploaded?",
          "a": "No. Everything happens in your browser."
        }
      ]
    },
    pfp_instagram: {
      "slug": "instagram-profile-picture-size",
      "title": "Instagram Profile Picture Size – Crop & Resize for Free",
      "h1": "Instagram Profile Picture Maker",
      "description": "Crop and resize your photo to the right Instagram profile picture size (320 × 320) with a live circle preview. Free, sharp, and nothing is uploaded.",
      "lead": "Position your face in the circle exactly as Instagram will show it, see how it looks at small sizes, and download a sharp square ready to upload.",
      "card": {
        "icon": "🙂",
        "title": "Instagram Profile Picture",
        "description": "Crop and resize your photo to the right Instagram profile picture size (320 × 320) with a live circle preview."
      },
      "sections": [
        {
          "h2": "How to make a Instagram profile picture",
          "ol": [
            "**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos work.",
            "**Drag and zoom** until your face sits in the middle of the circle.",
            "**Download** the 1080 × 1080 JPG, or tap “Save to Photos” on your phone, then upload it in Instagram."
          ]
        },
        {
          "h2": "Instagram profile picture size",
          "p": [
            "Instagram stores profile photos at 320 × 320 pixels and shows them as a circle. This tool exports a sharper 1080 × 1080 pixel square in high-quality JPG, so Instagram scales it down from a clean source instead of enlarging a small or badly cropped picture."
          ]
        },
        {
          "h2": "Tips for a clear profile picture",
          "p": [
            "Instagram shows your photo at about 110 px in the feed and 150 px on your profile, and re-compresses every upload. Faces that fill most of the circle stay recognisable at that size; busy backgrounds turn into noise."
          ]
        }
      ],
      "faq": [
        {
          "q": "What size should a Instagram profile picture be?",
          "a": "Instagram stores profile photos at 320 × 320 pixels and shows them as a circle. Upload a square image; this tool gives you 1080 × 1080 pixels."
        },
        {
          "q": "Why does my Instagram profile picture look blurry?",
          "a": "Platforms shrink and re-compress profile photos. Starting from a sharp, square, correctly cropped photo gives the best result; very small or heavily zoomed photos lose detail."
        },
        {
          "q": "Is my photo uploaded?",
          "a": "No. The photo is edited in your browser and never leaves your device."
        }
      ]
    },
    pfp_whatsapp: {
      "slug": "whatsapp-profile-picture-fit",
      "title": "WhatsApp Profile Picture Without Cropping – Fit the Whole Photo",
      "h1": "Fit Your Whole Photo as a WhatsApp Profile Picture",
      "description": "Make your whole photo fit as a WhatsApp profile picture without cropping, with a blurred or coloured background. Free, in your browser, no upload.",
      "lead": "WhatsApp cuts your profile picture into a circle. Keep the entire photo, add a blurred background behind it and download a square that fits perfectly.",
      "card": {
        "icon": "🙂",
        "title": "WhatsApp Photo Without Cropping",
        "description": "Make your whole photo fit as a WhatsApp profile picture without cropping, with a blurred or coloured background."
      },
      "sections": [
        {
          "h2": "How to make a WhatsApp profile picture",
          "ol": [
            "**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos work.",
            "**Tap “Fit whole photo”** to keep the entire picture, then choose a blurred or coloured background.",
            "**Download** the 1080 × 1080 JPG, or tap “Save to Photos” on your phone, then upload it in WhatsApp."
          ]
        },
        {
          "h2": "WhatsApp profile picture size",
          "p": [
            "WhatsApp does not publish an official size; a sharp square of at least 500 × 500 pixels works well, and the photo is shown as a circle. This tool exports a sharper 1080 × 1080 pixel square in high-quality JPG, so WhatsApp scales it down from a clean source instead of enlarging a small or badly cropped picture."
          ]
        },
        {
          "h2": "Tips for a clear profile picture",
          "p": [
            "WhatsApp always crops to a circle, so wide group or landscape photos lose their sides. “Fit whole photo” shrinks the picture to fit and fills the empty space with a blurred copy or a colour, so nothing is cut off."
          ]
        }
      ],
      "faq": [
        {
          "q": "What size should a WhatsApp profile picture be?",
          "a": "WhatsApp does not publish an official size; a sharp square of at least 500 × 500 pixels works well, and the photo is shown as a circle. Upload a square image; this tool gives you 1080 × 1080 pixels."
        },
        {
          "q": "Why does my WhatsApp profile picture look blurry?",
          "a": "Platforms shrink and re-compress profile photos. Starting from a sharp, square, correctly cropped photo gives the best result; very small or heavily zoomed photos lose detail."
        },
        {
          "q": "Is my photo uploaded?",
          "a": "No. The photo is edited in your browser and never leaves your device."
        }
      ]
    },
    pfp_x: {
      "slug": "x-profile-picture-size",
      "title": "X (Twitter) Profile Picture Size – Crop & Resize for Free",
      "h1": "X (Twitter) Profile Picture Maker",
      "description": "Crop and resize your photo to the right X (Twitter) profile picture size (400 × 400) with a live circle preview. Free, sharp, and nothing is uploaded.",
      "lead": "Position your face in the circle exactly as X (Twitter) will show it, see how it looks at small sizes, and download a sharp square ready to upload.",
      "card": {
        "icon": "🙂",
        "title": "X (Twitter) Profile Picture",
        "description": "Crop and resize your photo to the right X (Twitter) profile picture size (400 × 400) with a live circle preview."
      },
      "sections": [
        {
          "h2": "How to make a X (Twitter) profile picture",
          "ol": [
            "**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos work.",
            "**Drag and zoom** until your face sits in the middle of the circle.",
            "**Download** the 800 × 800 JPG, or tap “Save to Photos” on your phone, then upload it in X (Twitter)."
          ]
        },
        {
          "h2": "X (Twitter) profile picture size",
          "p": [
            "X (Twitter) recommends 400 × 400 pixels and shows a circle. This tool exports a sharper 800 × 800 pixel square in high-quality JPG, so X (Twitter) scales it down from a clean source instead of enlarging a small or badly cropped picture."
          ]
        },
        {
          "h2": "Tips for a clear profile picture",
          "p": [
            "X shows the profile photo as a circle next to every post, often at less than 50 px. Use a close crop of your face or a simple logo; fine text will not be readable."
          ]
        }
      ],
      "faq": [
        {
          "q": "What size should a X (Twitter) profile picture be?",
          "a": "X (Twitter) recommends 400 × 400 pixels and shows a circle. Upload a square image; this tool gives you 800 × 800 pixels."
        },
        {
          "q": "Why does my X (Twitter) profile picture look blurry?",
          "a": "Platforms shrink and re-compress profile photos. Starting from a sharp, square, correctly cropped photo gives the best result; very small or heavily zoomed photos lose detail."
        },
        {
          "q": "Is my photo uploaded?",
          "a": "No. The photo is edited in your browser and never leaves your device."
        }
      ]
    },
    pfp_linkedin: {
      "slug": "linkedin-profile-picture-size",
      "title": "LinkedIn Profile Picture Size – Crop & Resize for Free",
      "h1": "LinkedIn Profile Picture Maker",
      "description": "Crop and resize your photo to the right LinkedIn profile picture size (400 × 400) with a live circle preview. Free, sharp, and nothing is uploaded.",
      "lead": "Position your face in the circle exactly as LinkedIn will show it, see how it looks at small sizes, and download a sharp square ready to upload.",
      "card": {
        "icon": "🙂",
        "title": "LinkedIn Profile Picture",
        "description": "Crop and resize your photo to the right LinkedIn profile picture size (400 × 400) with a live circle preview."
      },
      "sections": [
        {
          "h2": "How to make a LinkedIn profile picture",
          "ol": [
            "**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos work.",
            "**Drag and zoom** until your face sits in the middle of the circle.",
            "**Download** the 800 × 800 JPG, or tap “Save to Photos” on your phone, then upload it in LinkedIn."
          ]
        },
        {
          "h2": "LinkedIn profile picture size",
          "p": [
            "LinkedIn recommends 400 × 400 pixels and shows a circle. This tool exports a sharper 800 × 800 pixel square in high-quality JPG, so LinkedIn scales it down from a clean source instead of enlarging a small or badly cropped picture."
          ]
        },
        {
          "h2": "Tips for a clear profile picture",
          "p": [
            "LinkedIn is a professional network: a well-lit, front-facing head-and-shoulders photo with a calm background works best. A plain white or soft-colour background looks clean in the circle."
          ]
        }
      ],
      "faq": [
        {
          "q": "What size should a LinkedIn profile picture be?",
          "a": "LinkedIn recommends 400 × 400 pixels and shows a circle. Upload a square image; this tool gives you 800 × 800 pixels."
        },
        {
          "q": "Why does my LinkedIn profile picture look blurry?",
          "a": "Platforms shrink and re-compress profile photos. Starting from a sharp, square, correctly cropped photo gives the best result; very small or heavily zoomed photos lose detail."
        },
        {
          "q": "Is my photo uploaded?",
          "a": "No. The photo is edited in your browser and never leaves your device."
        }
      ]
    },
    pfp_tiktok: {
      "slug": "tiktok-profile-picture-size",
      "title": "TikTok Profile Picture Size – Crop & Resize for Free",
      "h1": "TikTok Profile Picture Maker",
      "description": "Crop and resize your photo to the right TikTok profile picture size (200 × 200) with a live circle preview. Free, sharp, and nothing is uploaded.",
      "lead": "Position your face in the circle exactly as TikTok will show it, see how it looks at small sizes, and download a sharp square ready to upload.",
      "card": {
        "icon": "🙂",
        "title": "TikTok Profile Picture",
        "description": "Crop and resize your photo to the right TikTok profile picture size (200 × 200) with a live circle preview."
      },
      "sections": [
        {
          "h2": "How to make a TikTok profile picture",
          "ol": [
            "**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos work.",
            "**Drag and zoom** until your face sits in the middle of the circle.",
            "**Download** the 720 × 720 JPG, or tap “Save to Photos” on your phone, then upload it in TikTok."
          ]
        },
        {
          "h2": "TikTok profile picture size",
          "p": [
            "TikTok recommends at least 200 × 200 pixels and shows a circle. This tool exports a sharper 720 × 720 pixel square in high-quality JPG, so TikTok scales it down from a clean source instead of enlarging a small or badly cropped picture."
          ]
        },
        {
          "h2": "Tips for a clear profile picture",
          "p": [
            "TikTok shows the profile photo in a small circle on every video. High contrast between you and the background helps it stand out on a busy feed."
          ]
        }
      ],
      "faq": [
        {
          "q": "What size should a TikTok profile picture be?",
          "a": "TikTok recommends at least 200 × 200 pixels and shows a circle. Upload a square image; this tool gives you 720 × 720 pixels."
        },
        {
          "q": "Why does my TikTok profile picture look blurry?",
          "a": "Platforms shrink and re-compress profile photos. Starting from a sharp, square, correctly cropped photo gives the best result; very small or heavily zoomed photos lose detail."
        },
        {
          "q": "Is my photo uploaded?",
          "a": "No. The photo is edited in your browser and never leaves your device."
        }
      ]
    },
    pfp_youtube: {
      "slug": "youtube-profile-picture-size",
      "title": "YouTube Profile Picture Size – Crop & Resize for Free",
      "h1": "YouTube Profile Picture Maker",
      "description": "Crop and resize your photo to the right YouTube profile picture size (800 × 800) with a live circle preview. Free, sharp, and nothing is uploaded.",
      "lead": "Position your face in the circle exactly as YouTube will show it, see how it looks at small sizes, and download a sharp square ready to upload.",
      "card": {
        "icon": "🙂",
        "title": "YouTube Profile Picture",
        "description": "Crop and resize your photo to the right YouTube profile picture size (800 × 800) with a live circle preview."
      },
      "sections": [
        {
          "h2": "How to make a YouTube profile picture",
          "ol": [
            "**Choose a photo.** JPG, PNG, WebP and iPhone HEIC photos work.",
            "**Drag and zoom** until your face sits in the middle of the circle.",
            "**Download** the 800 × 800 JPG, or tap “Save to Photos” on your phone, then upload it in YouTube."
          ]
        },
        {
          "h2": "YouTube profile picture size",
          "p": [
            "YouTube recommends 800 × 800 pixels and shows a circle. This tool exports a sharper 800 × 800 pixel square in high-quality JPG, so YouTube scales it down from a clean source instead of enlarging a small or badly cropped picture."
          ]
        },
        {
          "h2": "Tips for a clear profile picture",
          "p": [
            "YouTube shows the channel icon as a circle under every video and in comments. A bold logo or a close face crop with a solid background reads best at small sizes."
          ]
        }
      ],
      "faq": [
        {
          "q": "What size should a YouTube profile picture be?",
          "a": "YouTube recommends 800 × 800 pixels and shows a circle. Upload a square image; this tool gives you 800 × 800 pixels."
        },
        {
          "q": "Why does my YouTube profile picture look blurry?",
          "a": "Platforms shrink and re-compress profile photos. Starting from a sharp, square, correctly cropped photo gives the best result; very small or heavily zoomed photos lose detail."
        },
        {
          "q": "Is my photo uploaded?",
          "a": "No. The photo is edited in your browser and never leaves your device."
        }
      ]
    },
  },
  legal: {
    about: {
      slug: 'about',
      title: 'About',
      description: 'About {site}: free, private tools that run in your browser.',
      sections: [
        {
          h2: '',
          p: [
            '{site} is a collection of free tools for everyday media tasks: transcribing audio, generating subtitles, summarizing meetings, and more on the way. Every tool is built on one principle: **your files should never have to leave your device**.',
            'Modern browsers can run AI models and media processing locally using WebGPU and WebAssembly. We use that to build tools that are as capable as paid cloud services, without uploads, accounts or usage limits.',
            'Have a suggestion for a new tool? [Get in touch]({contact}).',
          ],
        },
      ],
    },
    privacy: {
      slug: 'privacy',
      title: 'Privacy Policy',
      description: 'Privacy policy for {site}.',
      sections: [
        { h2: '', p: ['Last updated: November 13, 2026'] },
        { h2: 'Your files', p: ['The tools on {site} process files locally in your web browser. Audio, video, images and documents you open with our tools are **not uploaded** to our servers or to any third party. We cannot see, store or access them.'] },
        { h2: 'AI models', p: ['Some tools download open-source AI models (for example OpenAI Whisper) from the Hugging Face model hub the first time you use them. Your browser stores these models in its cache so they load faster next time. The request to download a model does not include any of your files.'] },
        { h2: "Phones and cloud summaries", p: ["On phones, live transcription uses your browser’s built-in speech recognition. Depending on your device, the audio may be processed by your phone’s maker (Apple or Google) under their privacy policies.", "When you choose the **Cloud** summary engine (the default on phones), only the transcript text is sent to Cloudflare Workers AI to generate the summary. No audio is sent. The text is not stored, logged or used for training.", "On phones, audio and video files are transcribed by Cloudflare Workers AI: the sound is sent in short pieces, transcribed and not stored. On computers, file transcription always runs on your device."] },
        {
          h2: 'Advertising and cookies',
          p: [
            'We use Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.',
            'You may opt out of personalized advertising by visiting [Google Ads Settings](https://www.google.com/settings/ads), or opt out of some third-party vendors’ use of cookies for personalized advertising at [www.aboutads.info](https://www.aboutads.info/choices/). For more information see [how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).',
            'Visitors from the European Economic Area, the UK and Switzerland are shown a consent message before personalized ads or related cookies are used.',
          ],
        },
        { h2: 'Analytics and server logs', p: ['We may use privacy-friendly analytics that do not use cookies (such as Cloudflare Web Analytics) to count visits. Our hosting provider may keep standard server logs (such as IP address, browser type and the page requested) for security and performance purposes. These logs never contain the contents of your files.'] },
        { h2: 'Language preference', p: ['If you choose a language for this site, the choice is saved in your browser’s local storage so we can remember it. It is never sent to us.'] },
        { h2: 'Children', p: ['This website is not directed at children under 13, and we do not knowingly collect their personal information.'] },
        { h2: 'Changes', p: ['We may update this policy from time to time. Changes will be posted on this page with a new date.'] },
        { h2: 'Contact', p: ['Questions about this policy? Email [{email}](mailto:{email}).'] },
      ],
    },
    terms: {
      slug: 'terms',
      title: 'Terms of Use',
      description: 'Terms of use for {site}.',
      sections: [
        { h2: '', p: ['By using {site} you agree to these terms.'] },
        { h2: 'Use of the tools', p: ['The tools are provided free of charge, “as is”, without warranty of any kind. Automatically generated results such as transcripts, subtitles and AI summaries may contain errors; please review them before relying on them.'] },
        { h2: 'Your content', p: ['You are responsible for the files you process and must have the right to use them. If you record a conversation, make sure everyone involved agrees to it. Because processing happens on your device, we do not receive or claim any rights to your content.'] },
        { h2: 'Third-party models', p: ['Some tools use open-source AI models distributed under their own licenses (for example OpenAI Whisper under the MIT license, and Meta Llama under the Llama Community License).'] },
        { h2: 'Limitation of liability', p: ['To the maximum extent permitted by law, {site} is not liable for any damages arising from the use or inability to use the tools.'] },
        { h2: 'Contact', p: ['[{email}](mailto:{email})'] },
      ],
    },
    contact: {
      slug: 'contact',
      title: 'Contact',
      description: 'Contact {site}.',
      sections: [
        {
          h2: '',
          p: [
            'Found a bug, have a feature request, or want to suggest a new tool? Email us at [{email}](mailto:{email}). We read every message.',
            'Please don’t send us the files you were working on: we don’t need them, and keeping your files off our servers is the whole point of this site. A short description of the problem and your browser and device is enough.',
          ],
        },
      ],
    },
  },
  profiles: {
    actions: { title: 'Action items', description: 'A to-do checklist with owners and deadlines when mentioned.' },
    executive: { title: 'Executive summary', description: 'A short brief for leadership: bottom line, decisions, risks and next steps.' },
    client: { title: 'Client recap', description: 'A polished follow-up message you can send to a customer.' },
    minutes: { title: 'Meeting minutes', description: 'Formal minutes: topics, decisions, action items and open questions.' },
    keypoints: { title: 'Key points', description: 'The main ideas in 5–10 bullet points.' },
    study: { title: 'Study notes', description: 'For lectures and videos: concepts, key terms and review questions.' },
    tldr: { title: 'TL;DR', description: 'Two or three sentences, nothing more.' },
  },
  pfp: {
    "drop": "Choose a photo or drop it here",
    "hint": "JPG, PNG, WebP or HEIC · you can also paste with Ctrl+V",
    "choose": "Choose photo",
    "privacy": "Your photo is edited on your device and never uploaded.",
    "platform": "Platform",
    "preview": "Profile photo preview",
    "howItLooks": "How it will look",
    "profileSize": "Profile",
    "feedSize": "Feed",
    "commentSize": "Comments",
    "zoom": "Zoom",
    "fitWhole": "Fit whole photo",
    "fillCircle": "Fill the circle",
    "rotate": "Rotate",
    "background": "Background",
    "bgBlur": "Blurred",
    "bgWhite": "White",
    "bgBlack": "Black",
    "bgCustom": "Custom colour",
    "dragTip": "Drag to move, pinch or scroll to zoom. Keep the face inside the circle.",
    "newPhoto": "New photo",
    "saveShare": "Save to Photos",
    "download": "Download JPG",
    "failed": "This photo could not be opened.",
    "spec_instagram": "Instagram stores profile photos at 320 × 320 and shows them as a circle. You get a sharp {s} × {s} JPG, so Instagram only scales it down from a clean source.",
    "spec_whatsapp": "WhatsApp crops profile photos to a circle. Use “Fit whole photo” to keep the entire picture. You get a {s} × {s} JPG.",
    "spec_x": "X recommends 400 × 400 and shows a circle. You get a sharp {s} × {s} JPG.",
    "spec_linkedin": "LinkedIn recommends 400 × 400 and shows a circle. You get a sharp {s} × {s} JPG.",
    "spec_tiktok": "TikTok recommends at least 200 × 200 and shows a circle. You get a sharp {s} × {s} JPG.",
    "spec_youtube": "YouTube recommends 800 × 800 and shows a circle. You get a sharp {s} × {s} JPG."
  },
  img: {
    "dropMany": "Choose photos or drop them here",
    "dropOne": "Choose a photo or drop it here",
    "hintHeic": "HEIC or HEIF · you can select many at once",
    "hintMeta": "JPG, PNG, WebP or HEIC · you can select many at once",
    "hintBg": "JPG, PNG, WebP or HEIC · you can also paste with Ctrl+V",
    "choose": "Choose files",
    "privacy": "Your photos are processed on your device and never uploaded.",
    "format": "Format",
    "quality": "Quality",
    "addMore": "Add more",
    "downloadAll": "Download all (ZIP)",
    "download": "Download",
    "result": "Result",
    "compare": "Compare before and after",
    "background": "Background",
    "bgNone": "Transparent",
    "bgWhite": "White",
    "bgCustom": "Custom colour",
    "newImage": "New photo",
    "downloadPng": "Download PNG",
    "downloadJpg": "Download JPG",
    "waiting": "Waiting…",
    "working": "Processing…",
    "failed": "This file could not be processed.",
    "notHeic": "Not a HEIC file",
    "unsupported": "Unsupported file type",
    "gps": "Location",
    "device": "Device",
    "date": "Taken",
    "lens": "Lens",
    "software": "Software",
    "author": "Author",
    "otherFields": "+{n} other fields",
    "noneFound": "No hidden data found",
    "cleaned": "{n} data blocks removed, no quality loss",
    "alreadyClean": "nothing to remove",
    "cleanedHeic": "converted to JPG, all data removed",
    "loadingModel": "Downloading the AI model… {p}% (first time only)",
    "removing": "Removing the background…",
    "bgDone": "Done. Drag the slider to compare.",
    "crashedBefore": "The page closed during your last try, most likely because the device ran out of memory. Lighter settings are used this time.",
    "liteModel": "On phones a lighter model is used. It works best on photos of people; for products and objects, try a computer.",
    "hintCompress": "JPG, PNG, WebP or HEIC · you can select many at once",
    "hintResize": "JPG, PNG, WebP or HEIC · you can select many at once",
    "formatAuto": "Automatic (recommended)",
    "keepFormat": "Same as original",
    "maxSize": "Max. size",
    "original": "Original",
    "resizeBy": "Resize by",
    "byPercent": "Percentage",
    "bySize": "Pixels",
    "percent": "Size",
    "width": "Width",
    "height": "Height",
    "keepRatio": "Keep proportions",
    "saved": "{p}% smaller",
    "keptOriginal": "Already optimized, original kept",
    "totalSaved": "Total: {a} → {b} ({p}% smaller)",
    "mobileHint": "On phones, try a smaller photo or close other tabs."
  },
  wizard: {
    stepSource: 'Source', stepSettings: 'Settings', stepTranscript: 'Transcript', stepSummary: 'Summary',
    modeTitle: 'How would you like to transcribe?',
    modeSub: 'Everything runs on your device. Your audio is never uploaded.',
    modeFileTitle: 'Upload a file',
    modeFileDesc: 'Audio or video from your device: MP3, WAV, M4A, MP4, MOV and more.',
    modeLiveTitle: 'Record live',
    modeLiveDesc: 'Your microphone, an online meeting, or audio from any app.',
    sourceTitle: 'What should we listen to?',
    sourceSub: 'Pick the audio source. You can pause or stop at any time.',
    srcMicTitle: 'Microphone', srcMicDesc: 'Dictation, voice notes, in-person meetings or lectures.',
    srcMeetingTitle: 'Online meeting', srcMeetingDesc: 'Your computer audio plus your microphone: both sides of a Teams, Zoom or Meet call.',
    srcSystemTitle: 'Computer audio', srcSystemDesc: 'Anything your computer plays, including desktop apps like Teams, Zoom or Discord.',
    srcTabTitle: 'Browser tab', srcTabDesc: 'A meeting, video or podcast playing in another tab.',
    hintMeeting: 'Next, your browser asks what to share: choose **Entire screen** and switch on **Also share system audio**, then allow the microphone. Use headphones so the other side isn’t picked up twice.',
    hintSystem: 'Next, your browser asks what to share: choose **Entire screen** and switch on **Also share system audio**. Only the sound is used. Works in Chrome or Edge on Windows and ChromeOS.',
    hintTab: 'Next, pick the tab with your meeting or video and make sure **Share tab audio** is on.',
    fileTitle: 'Choose your file',
    fileSub: 'Audio or video. It is processed on your device and never uploaded.',
    fileDrop: 'Drop a file here or click to browse',
    settingsTitle: 'Settings', change: 'Change', back: '← Back', accuracy: 'Accuracy',
    modelFast: 'Fast', modelFastMeta: 'Quickest, good for clear speech',
    modelBalanced: 'Balanced', modelBalancedMeta: 'Recommended for most audio',
    modelAccurate: 'Accurate', modelAccurateMeta: 'Better with accents and noise',
    modelBest: 'Best', modelBestMeta: 'Highest accuracy · files only, GPU',
    deviceGpu: '⚡ Your graphics card will be used for fast processing.',
    deviceCpu: 'Your browser can’t use the graphics card, so processing runs on the CPU and is slower. Chrome or Edge on a computer is fastest.',
    spokenLanguage: 'Spoken language', autoDetect: 'Auto-detect', output: 'Output',
    outputSame: 'Transcript in the same language', outputEnglish: 'Translate to English',
    startRecording: '● Start recording', transcribeFile: 'Transcribe file',
    pause: 'Pause', resume: 'Resume', stopFinish: 'Stop & finish',
    liveEmpty: 'Text will appear here as it is recognized…',
    listening: 'Listening…', paused: 'Paused',
    finishingOne: 'Finishing the last sentence…', finishingMany: 'Finishing the last {n} parts…',
    fallingBehind: 'Your device is falling behind ({n} parts waiting). The Fast setting may keep up better.',
    downloadingSpeech: 'Downloading the speech model… {p}% (one time, then cached)',
    preparing: 'Preparing…', readingFile: 'Reading the file…', transcribing: 'Transcribing… {p}%',
    errGeneric: 'Something went wrong: {m}',
    errNoSpeechLive: 'No speech was detected. Check that the right audio source is selected and try again.',
    errNoSpeechFile: 'No speech was found in this file.',
    errReadFile: 'This file could not be read. Try converting it to MP3 or WAV first.',
    errCrash: 'The speech model crashed (the device may be out of memory). Try the Fast setting.',
    errDenied: 'Permission was denied. Allow access in your browser and try again.',
    errNoMic: 'No microphone was found.',
    errNoAudioTab: 'No audio was shared. Pick a browser tab and make sure “Share tab audio” is switched on.',
    errNoAudioSystem: 'No audio was shared. Choose “Entire screen” and switch on “Also share system audio”.',
    errNoAudioMac: 'No audio was shared. On a Mac, browsers can usually only capture the sound of a browser tab. Try the “Browser tab” source.',
    resultTitle: 'Your transcript', resultMeta: '{d} of audio · {w} words', seconds: '{n} sec', minutes: '{n} min',
    share: "Share", shareEmail: "Email", shareCopy: "Copy text", shareMore: "More apps…", shareTrimmed: "Shortened because the text is long; download the file for the full version", sharedWith: "Made with MediaCraft:", shareTitleTranscript: "Transcript",
    crashedBefore: "The page closed during your last try, most likely because the device ran out of memory. This time the file is transcribed in the cloud instead.", cloudFileNote: "On phones the speech model is too large to run in the browser, so the audio is sent in short pieces to Cloudflare Workers AI (Whisper large-v3-turbo) for transcription. The audio is not stored.", trCloudBusy: "Today’s free cloud transcription quota is used up. Try again later, or use a computer, where transcription runs on your device.", trCloudFailed: "The cloud transcription failed. Please try again.",
    tabText: 'Text', copy: 'Copy', copied: 'Copied ✓', download: 'Download',
    askTitle: 'Would you like an AI summary?',
    askText: 'Turn this transcript into action items, an executive summary, a client recap and more. It runs on your device too.',
    noThanks: 'No thanks', yesSummarize: 'Yes, summarize', newTranscription: 'Start a new transcription', createSummary: 'Create a summary',
    profileTitle: 'What kind of summary do you need?', profileSub: 'Pick a format. You can try another one afterwards.',
    summaryLanguage: 'Summary language', sumLangSame: 'Same as the transcript', sumLangEnglish: 'English',
    engine: 'AI engine', backToTranscript: '← Back to transcript',
    engCloud: "Cloud AI (Cloudflare)", engHintCloud: "Only the transcript text is sent to Cloudflare to write the summary; no audio, and the text isn’t stored. No download needed, and it works on phones.", sumCloudBusy: "Today’s free cloud summary quota is used up. Try again later, or use the local engine on a computer.", sumCloudFailed: "The cloud summary couldn’t be created right now. Please try again.", sumCloudOffline: "Cloud summaries need an internet connection.", 
    engPrompt: 'Chrome built-in AI', engLlm: 'Local AI model (runs on your GPU)', engSummarizer: 'Chrome built-in summarizer (basic)',
    engHintLlm: 'The first summary downloads an AI model (about 2 GB), which can take a few minutes. After that it is cached in your browser and starts in seconds.',
    engHintSummarizer: 'This engine creates simpler summaries and writes in English.',
    engNone: 'AI summaries need Chrome or Edge on a computer with a graphics card that supports WebGPU, or Chrome with built-in AI. Your transcript is still available on the previous step.',
    showTranscript: 'Show transcript', tryAnother: '← Try another format', starting: 'Starting…',
    errSummary: 'Could not create the summary: {m}',
    sumPreparingChrome: 'Preparing Chrome built-in AI…',
    sumChromeDownloading: 'Chrome is downloading its AI model… {p}% (one time)',
    sumDownloadingModel: 'Downloading the AI model… {p}% (one time, then cached)',
    sumReadingPart: 'Reading part {i} of {n}…',
    sumWriting: 'Writing…',
    sumSwitching: 'Switching to another AI model that works better on this device…',
    sumNoModel: 'None of the local AI models work on this device. Try Chrome with built-in AI, or another computer.',
    readingFileP: "Reading the file… {p}%",
    errNoAudioTrack: "This file has no audio track, so there is nothing to transcribe.",
    errCodec: "Your browser can’t decode this file’s audio ({c}). Try Chrome or Edge, or convert the file to MP3 first.",
    interruptedMic: "The microphone was interrupted. Recording continues automatically when you come back to this tab.",
    shareEnded: "Screen sharing was stopped. Share again to continue, or finish the recording.",
    shareAgain: "Share again",
    keepOpen: "You can switch tabs or minimize the browser; recording continues as long as this tab stays open.",
    nativeSpeechNote: "On phones, your browser's built-in speech recognition is used so the page doesn't run out of memory. Keep this screen open. Depending on your device, the audio may be processed by your phone's maker (Apple or Google).",
    pipOpen: "Floating window",
    pipHint: "Open the floating window to follow along while you work in other apps.",
    draftFound: "You have an unsaved transcript from {t}.",
    draftRestore: "Restore",
    draftDiscard: "Discard",
  },
};

export default en;
