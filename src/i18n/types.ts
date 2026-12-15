// Çok dilli içerik yapısı. Her dil dosyası (en.ts, tr.ts, …) bu tipe birebir uymalı.
// Metinlerde **kalın** ve [bağlantı](url) kullanılabilir; {site} ve {email} yer tutucuları otomatik doldurulur.

export const LANGS = ['en', 'tr', 'de', 'es', 'fr', 'pt'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export type ToolKey = 'audio' | 'video' | 'srt' | 'live' | 'whatsapp' | 'mp3' | 'meeting' | 'lecture' | 'bgremove' | 'metadata' | 'heic' | 'compress' | 'resize'
  | 'pfp' | 'pfp_instagram' | 'pfp_whatsapp' | 'pfp_x' | 'pfp_linkedin' | 'pfp_tiktok' | 'pfp_youtube';
export const IMAGE_TOOLS = ['bgremove', 'metadata', 'heic'] as const;
export type LegalKey = 'about' | 'privacy' | 'terms' | 'contact';
export type PageId = 'home' | `tool:${ToolKey}` | `legal:${LegalKey}`;

export interface Section {
  h2: string;
  p?: string[];
  ol?: string[];
  ul?: string[];
}

export interface ToolContent {
  slug: string;
  title: string;        // <title>
  h1: string;
  description: string;  // meta description (~150 karakter)
  lead: string;
  card: { title: string; description: string; icon: string };
  sections: Section[];
  faq: { q: string; a: string }[];
}

export interface LegalContent {
  slug: string;
  title: string;
  description: string;
  sections: Section[];
}

export type ProfileText = { title: string; description: string };

export interface Dict {
  lang: Lang;
  htmlLang: string;     // <html lang>
  nativeName: string;   // dil menüsünde görünen ad
  whisperLang: string;  // sihirbazda varsayılan konuşma dili ('' = otomatik)
  meta: { homeTitle: string; homeDescription: string };
  nav: { tools: string; about: string; language: string; tabs: { home: string; transcribe: string; live: string; photo: string } };
  footer: { about: string; privacy: string; terms: string; contact: string };
  badges: [string, string, string, string];
  common: { faq: string; related: string; comingSoon: string; photoTools: string };
  banner: { text: string; action: string; dismiss: string };
  home: { h1: string; lead: string; sections: Section[] };
  upcoming: { icon: string; title: string; description: string }[];
  tools: Record<ToolKey, ToolContent>;
  legal: Record<LegalKey, LegalContent>;
  profiles: Record<'actions' | 'executive' | 'client' | 'minutes' | 'keypoints' | 'study' | 'tldr', ProfileText>;
  /** Sihirbaz arayüzü. {x} biçimindeki yer tutucular çalışırken doldurulur. */
  wizard: Record<WizardKey, string>;
  /** Fotoğraf araçlarının arayüz metinleri */
  img: Record<ImageKey, string>;
  /** Profil fotoğrafı aracı */
  pfp: Record<PfpKey, string>;
}

export type WizardKey =
  // adım göstergesi
  | 'stepSource' | 'stepSettings' | 'stepTranscript' | 'stepSummary'
  // 1. mod
  | 'modeTitle' | 'modeSub' | 'modeFileTitle' | 'modeFileDesc' | 'modeLiveTitle' | 'modeLiveDesc'
  // 2a. kaynak
  | 'sourceTitle' | 'sourceSub'
  | 'srcMicTitle' | 'srcMicDesc' | 'srcMeetingTitle' | 'srcMeetingDesc' | 'srcSystemTitle' | 'srcSystemDesc' | 'srcTabTitle' | 'srcTabDesc'
  | 'hintMeeting' | 'hintSystem' | 'hintTab'
  // 2b. dosya
  | 'fileTitle' | 'fileSub' | 'fileDrop'
  // 3. ayarlar
  | 'settingsTitle' | 'change' | 'back' | 'accuracy'
  | 'modelFast' | 'modelFastMeta' | 'modelBalanced' | 'modelBalancedMeta' | 'modelAccurate' | 'modelAccurateMeta' | 'modelBest' | 'modelBestMeta'
  | 'deviceGpu' | 'deviceCpu' | 'spokenLanguage' | 'autoDetect' | 'output' | 'outputSame' | 'outputEnglish'
  | 'startRecording' | 'transcribeFile'
  // 4. çalışma
  | 'pause' | 'resume' | 'stopFinish' | 'liveEmpty' | 'listening' | 'paused' | 'finishingOne' | 'finishingMany' | 'fallingBehind'
  | 'downloadingSpeech' | 'preparing' | 'readingFile' | 'transcribing'
  // hatalar
  | 'errGeneric' | 'errNoSpeechLive' | 'errNoSpeechFile' | 'errReadFile' | 'errCrash'
  | 'errDenied' | 'errNoMic' | 'errNoAudioTab' | 'errNoAudioSystem' | 'errNoAudioMac'
  // 5. sonuç
  | 'resultTitle' | 'resultMeta' | 'seconds' | 'minutes' | 'tabText' | 'copy' | 'copied' | 'share' | 'shareEmail' | 'shareCopy' | 'shareMore' | 'shareTrimmed' | 'sharedWith' | 'shareTitleTranscript' | 'download'
  | 'askTitle' | 'askText' | 'noThanks' | 'yesSummarize' | 'newTranscription' | 'createSummary'
  // 6. profil
  | 'profileTitle' | 'profileSub' | 'summaryLanguage' | 'sumLangSame' | 'sumLangEnglish' | 'engine' | 'backToTranscript'
  | 'engCloud' | 'engHintCloud' | 'sumCloudBusy' | 'sumCloudFailed' | 'sumCloudOffline' | 'engPrompt' | 'engLlm' | 'engSummarizer' | 'engHintLlm' | 'engHintSummarizer' | 'engNone'
  // 7. özet
  | 'showTranscript' | 'tryAnother' | 'starting' | 'errSummary'
  | 'sumPreparingChrome' | 'sumChromeDownloading' | 'sumDownloadingModel' | 'sumReadingPart' | 'sumWriting' | 'sumSwitching' | 'sumNoModel'
  // dosya okuma, kesintiler, yüzen pencere, taslak
  | 'readingFileP' | 'errNoAudioTrack' | 'errCodec'
  | 'interruptedMic' | 'shareEnded' | 'shareAgain' | 'keepOpen' | 'nativeSpeechNote' | 'crashedBefore' | 'cloudFileNote' | 'trCloudBusy' | 'trCloudFailed' | 'pipOpen' | 'pipHint'
  | 'draftFound' | 'draftRestore' | 'draftDiscard';

export type ImageKey =
  | 'dropMany' | 'dropOne' | 'hintHeic' | 'hintMeta' | 'hintBg' | 'choose' | 'privacy'
  | 'format' | 'quality' | 'addMore' | 'downloadAll' | 'download'
  | 'result' | 'compare' | 'background' | 'bgNone' | 'bgWhite' | 'bgCustom' | 'newImage' | 'downloadPng' | 'downloadJpg'
  | 'waiting' | 'working' | 'failed' | 'notHeic' | 'unsupported'
  | 'gps' | 'device' | 'date' | 'lens' | 'software' | 'author' | 'otherFields' | 'noneFound'
  | 'cleaned' | 'alreadyClean' | 'cleanedHeic'
  | 'loadingModel' | 'removing' | 'bgDone' | 'mobileHint' | 'crashedBefore' | 'liteModel'
  | 'hintCompress' | 'hintResize' | 'formatAuto' | 'keepFormat' | 'maxSize' | 'original'
  | 'resizeBy' | 'byPercent' | 'bySize' | 'percent' | 'width' | 'height' | 'keepRatio' | 'saved' | 'keptOriginal' | 'totalSaved';

export type PfpKey =
  | 'drop' | 'hint' | 'choose' | 'privacy' | 'platform' | 'preview' | 'howItLooks' | 'profileSize' | 'feedSize' | 'commentSize'
  | 'zoom' | 'fitWhole' | 'fillCircle' | 'rotate' | 'background' | 'bgBlur' | 'bgWhite' | 'bgBlack' | 'bgCustom'
  | 'dragTip' | 'newPhoto' | 'saveShare' | 'download' | 'failed'
  | 'spec_instagram' | 'spec_whatsapp' | 'spec_x' | 'spec_linkedin' | 'spec_tiktok' | 'spec_youtube';
