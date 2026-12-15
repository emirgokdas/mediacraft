import type { Dict } from './types';

const pt: Dict = {
  lang: 'pt',
  htmlLang: 'pt',
  nativeName: 'Português',
  whisperLang: 'portuguese',
  meta: {
    homeTitle: 'Ferramentas online grátis e privadas',
    homeDescription: 'Ferramentas grátis que funcionam no seu navegador. Seus arquivos nunca saem do seu dispositivo. Transforme áudio em texto, crie legendas e mais. Sem cadastro.',
  },
  nav: { tools: 'Ferramentas', about: 'Sobre', language: 'Idioma' , tabs: { home: "Ferramentas", transcribe: "Transcrever", live: "Ao vivo", photo: "Fotos" } },
  footer: { about: 'Sobre', privacy: 'Privacidade', terms: 'Termos', contact: 'Contato' },
  badges: ['🔒 Sem upload', '♾️ Sem limites', '💸 100% grátis', '🙅 Sem cadastro'],
  common: { faq: 'Perguntas frequentes', related: 'Outras ferramentas', comingSoon: 'Em breve', photoTools: "Ferramentas de foto" },
  banner: { text: 'Esta página também está disponível em português.', action: 'Ver em português', dismiss: 'Fechar' },
  home: {
    h1: 'Ferramentas grátis que nunca enviam seus arquivos',
    lead: 'Todas as ferramentas do {site} funcionam inteiramente no seu navegador com tecnologia web moderna (WebGPU e WebAssembly). Seu áudio, vídeos e fotos ficam no seu dispositivo: sem upload, sem conta, sem limites.',
    sections: [
      {
        h2: 'Por que processar “no dispositivo” faz diferença',
        p: ['Os conversores online comuns enviam seus arquivos para um servidor remoto, processam lá e devolvem o resultado. Isso é lento com arquivos grandes, costuma ter limite de créditos ou de tamanho e deixa uma cópia dos seus dados no servidor de um desconhecido. Nossas ferramentas fazem o contrário: enviam o código de processamento para o seu navegador. Seus arquivos são lidos localmente e o resultado é criado no seu próprio computador.'],
      },
      {
        h2: 'Como pode ser grátis?',
        p: ['Como o trabalho pesado acontece no seu dispositivo, manter essas ferramentas custa muito pouco para nós. Pagamos a hospedagem com alguns anúncios e nunca vendemos seus arquivos — nós nem sequer os vemos.'],
      },
    ],
  },
  upcoming: [],
  tools: {
    audio: {
      slug: 'converter-audio-em-texto',
      title: 'Converter áudio em texto grátis – privado e sem upload',
      h1: 'Converter áudio em texto grátis',
      description: 'Transcreva MP3, WAV, M4A e vídeos para texto com a IA Whisper. Grátis, ilimitado e privado: tudo roda no seu navegador e nada é enviado.',
      lead: 'Transforme entrevistas, aulas, áudios de WhatsApp e podcasts em texto com o modelo Whisper da OpenAI, rodando inteiramente no seu navegador. Sem conta, sem limites, e seu áudio nunca sai do seu dispositivo.',
      card: { icon: '🎙️', title: 'Áudio em texto', description: 'Transcreva áudio e vídeo com a IA Whisper. Grátis, ilimitado, sem upload.' },
      sections: [
        {
          h2: 'Como converter áudio em texto',
          ol: [
            '**Escolha “Enviar um arquivo”** e solte seu áudio ou vídeo, ou escolha “Gravar ao vivo” para usar o microfone ou uma reunião.',
            '**Escolha a precisão e o idioma.** “Equilibrado” serve para a maioria das gravações; “Preciso” e “Máxima” lidam melhor com sotaques e ruído.',
            '**Comece.** Na primeira vez o modelo de voz é baixado; depois ele fica salvo no navegador.',
            '**Copie ou baixe** o texto, ou mude para SRT/VTT para legendas. Se quiser, transforme em tarefas, resumo executivo ou ata de reunião.',
          ],
        },
        {
          h2: 'Por que transcrever no navegador?',
          p: ['A maioria dos serviços de transcrição online envia sua gravação para os servidores deles, cobra por minuto ou limita a versão grátis a poucos minutos. Esta ferramenta funciona de outro jeito: o modelo de reconhecimento de voz Whisper é baixado para o seu navegador e roda localmente com WebGPU ou WebAssembly. Assim, reuniões confidenciais, ditados médicos ou anotações de voz pessoais ficam no seu computador, e você pode transcrever quanto quiser.'],
        },
        {
          h2: 'Dicas para mais precisão',
          ul: [
            'Se você sabe o idioma falado, selecione-o em vez de “Detectar automaticamente”.',
            'Use “Preciso” ou “Máxima” para sotaques, termos técnicos ou gravações com ruído.',
            'Gravações com uma pessoa perto do microfone dão os resultados mais limpos.',
            'Precisa do texto em inglês? Coloque a saída em “Traduzir para o inglês” e o Whisper traduz enquanto transcreve.',
          ],
        },
      ],
      faq: [
        { q: 'Este conversor de áudio em texto é realmente grátis?', a: 'Sim. Sem créditos, sem limite de minutos e sem cadastro. A transcrição acontece no seu próprio dispositivo, então processar seu arquivo não custa nada para nós; mantemos a ferramenta grátis com alguns anúncios.' },
        { q: 'Meus arquivos de áudio são enviados para um servidor?', a: 'No computador, não: o arquivo é decodificado e transcrito dentro do navegador, e só o modelo de IA é baixado uma vez de um repositório público. No celular o navegador não consegue rodar o modelo, então o áudio é enviado em trechos curtos ao Cloudflare Workers AI, transcrito e não armazenado.' },
        { q: 'Quais idiomas são suportados?', a: 'O Whisper entende cerca de 100 idiomas, incluindo português, inglês, espanhol, francês, alemão e italiano. Deixe em “Detectar automaticamente” ou escolha o idioma para um pouco mais de precisão.' },
        { q: 'Qual pode ser a duração da gravação?', a: 'Não há limite artificial. Gravações de uma hora funcionam bem na maioria dos notebooks. Arquivos muito longos precisam principalmente de mais memória e tempo; no celular ou em computadores antigos, comece com “Rápido” ou “Equilibrado”.' },
        { q: 'Por que está lento no meu computador?', a: 'A velocidade depende do seu hardware. Chrome e Edge no desktop podem usar sua placa de vídeo (WebGPU), que é muito mais rápida que o processador. Sem aceleração por GPU, “Rápido” é a opção mais ágil.' },
        { q: 'Quais formatos de arquivo posso usar?', a: 'Tudo o que seu navegador consegue reproduzir: MP3, WAV, M4A, AAC, OGG, OPUS, FLAC e a faixa de áudio de vídeos MP4, MOV e WebM. Se um arquivo falhar, converta antes para MP3 ou WAV.' },
      ],
    },
    video: {
      slug: 'converter-video-em-texto',
      title: 'Converter vídeo em texto – transcreva MP4, MOV e WebM grátis',
      h1: 'Converter vídeo em texto',
      description: 'Converta vídeo em texto online e grátis. Transcreva gravações MP4, MOV e WebM com a IA Whisper direto no navegador. Sem upload, sem limites.',
      lead: 'Tenha a transcrição escrita de gravações do Zoom, aulas, webinars ou vlogs. Seu vídeo é processado localmente pela IA Whisper, continua privado e não há limite de duração.',
      card: { icon: '🎬', title: 'Vídeo em texto', description: 'Transforme vídeos MP4, MOV e WebM em transcrição.' },
      sections: [
        {
          h2: 'Como transcrever um vídeo',
          ol: [
            '**Selecione o arquivo de vídeo** no computador ou no celular.',
            '**Escolha a precisão e o idioma.** “Equilibrado” funciona bem com fala clara; para áudio difícil, “Preciso” ou “Máxima”.',
            '**Clique em começar** e veja a transcrição aparecer enquanto é processada.',
            '**Copie o texto** ou baixe em TXT, SRT ou VTT, e crie um resumo se quiser.',
          ],
        },
        {
          h2: 'Para que servem as transcrições de vídeo',
          ul: [
            '**Notas de reunião:** transforme gravações do Zoom, Teams ou Meet em texto pesquisável.',
            '**Estudos:** transcreva aulas gravadas e revise sem precisar assistir de novo.',
            '**Reaproveitar conteúdo:** transforme um vídeo em post de blog, newsletter ou legendas para redes sociais.',
            '**Entrevistas de pesquisa:** transcreva entrevistas sensíveis sem enviá-las a terceiros.',
          ],
        },
      ],
      faq: [
        { q: 'Posso converter um vídeo MP4 em texto?', a: 'Sim. Solte o MP4 na ferramenta; seu navegador extrai a faixa de áudio e o Whisper transcreve. Arquivos MOV, WebM e MKV com codecs de áudio comuns também funcionam.' },
        { q: 'Posso transcrever um vídeo do YouTube?', a: 'Esta ferramenta trabalha com arquivos do seu dispositivo. Se o vídeo é seu ou você tem permissão para usá-lo, baixe o arquivo primeiro e depois solte aqui.' },
        { q: 'Vídeos grandes funcionam?', a: 'Sim, mas o navegador precisa carregar o arquivo inteiro na memória para extrair o áudio. Para vídeos de vários gigabytes, é mais rápido e leve exportar só o áudio (por exemplo, em MP3) antes.' },
        { q: 'A transcrição é precisa o suficiente para atas de reunião?', a: 'O Whisper é um dos modelos abertos de reconhecimento de voz mais precisos. Para reuniões com várias pessoas, use “Preciso” ou “Máxima”. Os nomes de quem fala não são detectados automaticamente.' },
        { q: 'Vocês guardam meus vídeos?', a: 'Não. Seu vídeo nunca chega até nós. Todo o processamento acontece localmente no navegador, e fechar a aba apaga tudo da memória.' },
      ],
    },
    srt: {
      slug: 'gerador-de-legendas',
      title: 'Gerador de legendas SRT grátis – legendas automáticas',
      h1: 'Gerador de legendas SRT grátis',
      description: 'Gere legendas SRT e VTT automaticamente de qualquer vídeo ou áudio com a IA Whisper. Grátis, sem marca d’água e sem upload: funciona no seu navegador.',
      lead: 'Crie legendas precisas e sincronizadas para YouTube, TikTok, Reels ou seu editor de vídeo. Solte um vídeo e receba um arquivo .srt. Sem marca d’água, sem cadastro, e seu vídeo nunca sai do seu computador.',
      card: { icon: '💬', title: 'Gerador de legendas', description: 'Crie legendas SRT ou VTT automaticamente para qualquer vídeo.' },
      sections: [
        {
          h2: 'Como criar legendas automaticamente',
          ol: [
            '**Adicione seu vídeo.** MP4, MOV, WebM e a maioria dos formatos de áudio funcionam.',
            '**Escolha o idioma.** O idioma falado, ou “Traduzir para o inglês” para legendas em inglês.',
            '**Gere.** A ferramenta ouve o áudio e divide em linhas de legenda com tempo.',
            '**Baixe o SRT ou VTT.** Envie para o YouTube ou importe no Premiere Pro, DaVinci Resolve, Final Cut ou CapCut.',
          ],
        },
        {
          h2: 'Por que colocar legendas nos seus vídeos?',
          p: ['Grande parte dos vídeos nas redes é assistida sem som, e as legendas seguram o público. Elas também tornam seu conteúdo acessível para pessoas surdas ou com deficiência auditiva, ajudam quem não fala o idioma e dão aos buscadores texto para indexar, o que ajuda seus vídeos a serem encontrados.'],
        },
        {
          h2: 'Para o melhor sincronismo',
          ul: [
            '“Preciso” e “Máxima” produzem quebras de frase mais limpas.',
            'Música de fundo pode atrapalhar o reconhecimento de voz. Se tiver uma faixa de voz separada, use-a.',
            'Revise nomes e marcas: o reconhecimento de voz às vezes escreve como soam.',
          ],
        },
      ],
      faq: [
        { q: 'O que é um arquivo SRT?', a: 'SRT (SubRip Subtitle) é o formato de legenda mais compatível: um arquivo de texto com linhas numeradas, cada uma com tempo de início e fim. YouTube, Vimeo, Premiere Pro, DaVinci Resolve, CapCut e VLC aceitam.' },
        { q: 'Qual a diferença entre SRT e VTT?', a: 'São quase idênticos. O VTT (WebVTT) é usado pelos players HTML5 na web, enquanto o SRT é o preferido dos editores de vídeo e da maioria das plataformas. Esta ferramenta gera os dois a partir da mesma transcrição.' },
        { q: 'Posso gerar legendas em inglês para um vídeo em outro idioma?', a: 'Sim. Coloque a saída em “Traduzir para o inglês”. O Whisper ouve o idioma original e cria legendas em inglês com tempo.' },
        { q: 'Meu vídeo é enviado para algum lugar?', a: 'Não. A faixa de áudio é extraída e processada pelo seu navegador. Seu vídeo fica no seu dispositivo o tempo todo.' },
        { q: 'Como adiciono o arquivo SRT no YouTube?', a: 'No YouTube Studio, abra seu vídeo, vá em Legendas, escolha o idioma, clique em “Enviar arquivo”, selecione “Com sincronização” e escolha o .srt baixado aqui.' },
        { q: 'Posso editar as legendas antes de baixar?', a: 'A caixa de texto mostra o conteúdo exato do arquivo; você pode copiá-lo para qualquer editor, corrigir nomes ou palavras e salvar com a extensão .srt. A maioria dos editores de vídeo também permite editar legendas depois de importar.' },
      ],
    },
    live: {
      slug: 'transcricao-ao-vivo',
      title: 'Transcrição ao vivo com resumo por IA – grátis e privada',
      h1: 'Transcrição ao vivo e resumo por IA',
      description: 'Transcreva seu microfone, uma reunião no Teams ou Zoom ou qualquer app em tempo real com o Whisper e receba tarefas ou um resumo. Grátis, privado, no navegador.',
      lead: 'Fale, ou capture o áudio de uma chamada no Teams, Zoom ou Meet, e veja a transcrição aparecer enquanto se fala. No fim, transforme em lista de tarefas, ata ou resumo para o cliente com um clique. Tudo no seu dispositivo: sem upload, sem cadastro.',
      card: { icon: '⚡', title: 'Transcrição ao vivo + IA', description: 'Transcreva microfone, reuniões ou qualquer app em tempo real e receba tarefas e resumos.' },
      sections: [
        {
          h2: 'Como transcrever áudio ao vivo',
          ol: [
            '**Escolha a fonte.** Seu microfone, o som do computador inteiro (apps como Teams ou Zoom), uma aba do navegador, ou o modo reunião, que junta o áudio do computador com o seu microfone.',
            '**Escolha precisão e idioma e clique em “Começar a gravar”**; permita o acesso quando o navegador pedir. O modelo de voz é baixado uma vez e fica salvo.',
            '**Fale normalmente.** Cada frase aparece com horário logo depois que você termina. Dá para pausar e continuar quando quiser.',
            '**Pare e resuma.** Baixe a transcrição em TXT ou SRT e escolha um formato de resumo: tarefas, resumo executivo ou resumo para o cliente.',
          ],
        },
        {
          h2: 'Ideal para',
          ul: [
            '**Notas de reunião:** capture uma chamada no Zoom, Meet ou Teams e receba um resumo com tarefas no final.',
            '**Aulas:** acompanhe em texto e revise os pontos principais depois.',
            '**Ditado:** escreva e-mails, notas ou posts falando.',
            '**Acessibilidade:** legendas ao vivo para pessoas surdas ou com deficiência auditiva.',
            '**Entrevistas:** conversas sensíveis continuam privadas, porque nada sai do seu computador.',
          ],
        },
        {
          h2: 'Dicas para uma transcrição ao vivo precisa',
          ul: [
            'Use um headset ou um microfone perto de quem fala e reduza o ruído de fundo.',
            'Escolha o idioma falado em vez de “Detectar automaticamente”; frases curtas são reconhecidas melhor quando o idioma é conhecido.',
            'Pausas curtas entre as frases ajudam a ferramenta a dividir a fala em linhas limpas.',
          ],
        },
      ],
      faq: [
        { q: 'O áudio do meu microfone é enviado para um servidor?', a: 'Não. O áudio é capturado e transcrito dentro do navegador pelo modelo Whisper. Nada é enviado ou gravado em servidor, e o áudio é descartado assim que cada frase vira texto.' },
        { q: 'Posso transcrever uma chamada no Zoom, Teams ou Google Meet?', a: 'Sim. Escolha “Reunião online” para capturar os dois lados da chamada: quando o navegador perguntar o que compartilhar, escolha “Tela inteira” e ative “Compartilhar também o áudio do sistema”. Funciona com apps como Zoom, Teams e Discord no Windows e no ChromeOS. Para reuniões numa aba do navegador, você também pode escolher “Aba do navegador”. Sempre avise os outros participantes de que está transcrevendo.' },
        { q: 'Ele consegue ouvir o áudio de outros apps do meu computador?', a: 'Sim. “Áudio do computador” captura tudo o que toca no seu computador, do Teams e Zoom ao Spotify ou um player de vídeo. No Chrome ou Edge no Windows, escolha “Tela inteira” e ative “Compartilhar também o áudio do sistema”. No macOS, os navegadores normalmente só capturam o som de uma aba.' },
        { q: 'Como funciona o resumo por IA?', a: 'Quando você para, escolhe um formato: tarefas, resumo executivo, resumo para o cliente, ata de reunião, anotações de estudo e mais. Nas versões recentes do Chrome, a IA integrada do navegador pode ser usada; caso contrário, um modelo de linguagem roda na sua placa de vídeo. Nos dois casos o texto fica no seu dispositivo.' },
        { q: 'Quão “ao vivo” é a transcrição?', a: 'A ferramenta identifica pausas naturais e transcreve cada frase logo depois que você termina, normalmente em um ou dois segundos num computador com GPU.' },
        { q: 'Existe limite de tempo?', a: 'Não. Você pode gravar o quanto quiser. Sessões muito longas dependem mais de o seu dispositivo acompanhar; se aparecer o aviso de que ele está ficando para trás, mude para “Rápido”.' },
        { q: 'Quais navegadores são compatíveis?', a: 'Chrome e Edge no desktop dão os melhores resultados graças ao WebGPU. Firefox e Safari também funcionam usando o processador, mas mais devagar. Capturar o áudio do computador ou de uma aba funciona melhor no Chrome e no Edge.' },
      ],
    },
    bgremove: {
      "slug": "remover-fundo",
      "title": "Remover fundo de imagem – grátis, resolução total, sem upload",
      "h1": "Remover o fundo de uma imagem",
      "description": "Remova o fundo de qualquer foto em segundos com IA. Grátis, em resolução total, sem marca d’água e sem upload: a imagem é processada no seu navegador.",
      "lead": "Recorte pessoas, produtos, pets e objetos automaticamente e baixe um PNG transparente em resolução total. Sem cadastro, sem créditos, sem marca d’água, e sua foto nunca sai do seu aparelho.",
      "card": {
        "icon": "🖼️",
        "title": "Remover fundo",
        "description": "Recorte qualquer objeto e receba um PNG transparente em resolução total."
      },
      "sections": [
        {
          "h2": "Como remover o fundo",
          "ol": [
            "**Escolha uma foto.** Funcionam JPG, PNG, WebP e fotos HEIC do iPhone. Você também pode colar uma imagem com Ctrl+V.",
            "**Aguarde alguns segundos.** Um modelo de IA encontra o objeto principal e o separa do fundo. Na primeira vez, o modelo (cerca de 45–90 MB) é baixado e fica salvo.",
            "**Escolha um fundo.** Deixe transparente ou preencha com branco ou com a cor que quiser. Arraste o controle para comparar antes e depois.",
            "**Baixe.** Resultados transparentes são salvos em PNG e fundos coloridos em JPG, ambos na resolução original."
          ]
        },
        {
          "h2": "Para que ele é melhor",
          "ul": [
            "Fotos de produto para lojas virtuais e marketplaces que exigem fundo branco.",
            "Fotos de perfil, retratos estilo 3x4 e fotos de equipe.",
            "Figurinhas, miniaturas, apresentações e mockups.",
            "Pets, carros, móveis e a maioria dos objetos com contorno definido."
          ]
        },
        {
          "h2": "Dicas para um recorte mais limpo",
          "p": [
            "O modelo funciona melhor quando o objeto está nítido e se destaca do fundo. Detalhes muito finos, como fios de cabelo soltos ou vidro transparente, são as partes mais difíceis; boa iluminação e um fundo simples ajudam. Para o resultado mais nítido, comece com a maior versão da foto que tiver: a máscara é escalada para o tamanho original, sem perda de resolução."
          ]
        }
      ],
      "faq": [
        {
          "q": "É mesmo grátis? Tem marca d’água?",
          "a": "Sim, é totalmente grátis, sem marca d’água, sem cadastro e sem limite de imagens. O processamento roda no seu próprio aparelho, por isso não precisamos cobrar."
        },
        {
          "q": "Minha foto é enviada para um servidor?",
          "a": "Não. O modelo de IA é baixado no seu navegador e a imagem é processada localmente. Sua foto nunca é enviada para nós nem para ninguém."
        },
        {
          "q": "Qual é a resolução do resultado?",
          "a": "A mesma da foto original. Muitas ferramentas grátis reduzem a imagem se você não pagar; aqui o download sempre vem em resolução total."
        },
        {
          "q": "Por que a primeira imagem demora mais?",
          "a": "Na primeira vez, o navegador baixa o modelo e o guarda em cache. Depois, cada nova imagem leva só alguns segundos, até sem internet."
        },
        {
          "q": "Funciona no celular?",
          "a": "Sim, em navegadores móveis atuais. No celular o modelo roda no processador, então pode levar um pouco mais do que em um computador com placa de vídeo."
        },
        {
          "q": "Qual modelo de IA é usado?",
          "a": "Usamos o ORMBG, um modelo aberto para remover fundos sob a licença Apache 2.0, executado com o ONNX Runtime no seu navegador."
        }
      ]
    },
    metadata: {
      "slug": "remover-metadados-foto",
      "title": "Remover dados EXIF e localização GPS de fotos – grátis, sem upload",
      "h1": "Remover metadados de fotos (EXIF, GPS)",
      "description": "Veja e remova dados EXIF ocultos das fotos: localização GPS, câmera, data, software e mais. Sem perda de qualidade, grátis e privado: nada é enviado.",
      "lead": "Toda foto carrega informações ocultas: onde foi tirada, com qual celular, quando e com quais apps foi editada. Veja exatamente o que tem dentro e remova antes de compartilhar, sem perder um pixel de qualidade.",
      "card": {
        "icon": "📍",
        "title": "Remover metadados",
        "description": "Apague a localização GPS e os dados EXIF das fotos antes de compartilhar."
      },
      "sections": [
        {
          "h2": "Como remover dados EXIF",
          "ol": [
            "**Adicione suas fotos.** Selecione ou arraste um ou vários arquivos JPG, PNG, WebP ou HEIC.",
            "**Veja o que foi encontrado.** Cada foto mostra as informações ocultas que contém, com a localização GPS em destaque.",
            "**Baixe as cópias limpas.** Salve uma por uma ou todas juntas em um ZIP."
          ]
        },
        {
          "h2": "O que é removido e o que é mantido",
          "p": [
            "A ferramenta remove EXIF (câmera, ajustes, data e localização GPS), blocos XMP e IPTC (histórico de edição, software, autor e palavras-chave), comentários embutidos e imagens extras que os celulares escondem dentro do arquivo. Os dados da imagem são copiados byte a byte, então fotos JPG **não são recomprimidas** e ficam exatamente iguais. Duas coisas são mantidas de propósito: o perfil de cor, para as cores ficarem corretas, e a orientação, para a foto não aparecer de lado."
          ]
        },
        {
          "h2": "Por que isso importa",
          "ul": [
            "**Localização:** uma foto tirada em casa pode revelar seu endereço para quem baixar o arquivo.",
            "**Rotina:** datas e horários mostram quando você está em determinado lugar.",
            "**Aparelho:** o modelo do celular e dados parecidos podem ligar as fotos a você.",
            "Muitos sites removem os metadados no upload, mas e-mail, links de nuvem, sites de anúncios e mensagens enviadas como “arquivo” ou “documento” costumam manter."
          ]
        }
      ],
      "faq": [
        {
          "q": "O que são dados EXIF?",
          "a": "EXIF são informações que a câmera ou o celular grava no arquivo da foto: modelo do aparelho, lente, velocidade do obturador, data e hora e, muitas vezes, as coordenadas GPS exatas de onde a foto foi tirada."
        },
        {
          "q": "Remover os metadados reduz a qualidade?",
          "a": "Não. Em JPG, PNG e WebP a ferramenta só remove os blocos de informação e não mexe nos dados da imagem, sem perda de qualidade. Fotos HEIC são convertidas para um JPG de alta qualidade, o que também remove todos os metadados."
        },
        {
          "q": "Minhas fotos são enviadas?",
          "a": "Não. Tudo acontece no seu navegador. As fotos são lidas e limpas no seu aparelho e nunca são enviadas a um servidor."
        },
        {
          "q": "O WhatsApp ou o Instagram removem a localização?",
          "a": "A maioria das redes sociais remove os metadados ao publicar. Mas quando você envia a foto como arquivo ou documento, por e-mail, por link de nuvem ou em muitos sites de anúncios, geralmente o arquivo original é compartilhado com os metadados."
        },
        {
          "q": "Como impedir que o celular grave a localização nas fotos?",
          "a": "No iPhone, vá em Ajustes → Privacidade e Segurança → Serviços de Localização → Câmera e escolha “Nunca”. No Android, abra as configurações do app Câmera e desative “Tags de localização” ou “Salvar localização”."
        }
      ]
    },
    heic: {
      "slug": "heic-para-jpg",
      "title": "Converter HEIC para JPG – grátis, em lote, sem upload",
      "h1": "Converter HEIC para JPG",
      "description": "Converta fotos HEIC do iPhone para JPG, PNG ou WebP no navegador. Conversão em lote, qualidade ajustável, grátis e privado: suas fotos nunca são enviadas.",
      "lead": "As fotos do iPhone são salvas em HEIC, formato que muitos programas do Windows, sites e formulários não aceitam. Converta para JPG em lote, direto no navegador. Sem upload, sem limites, sem cadastro.",
      "card": {
        "icon": "📱",
        "title": "HEIC para JPG",
        "description": "Converta fotos HEIC do iPhone para JPG ou PNG em lote, sem upload."
      },
      "sections": [
        {
          "h2": "Como converter HEIC para JPG",
          "ol": [
            "**Selecione seus arquivos HEIC.** Escolha quantos quiser ou arraste-os.",
            "**Escolha o formato e a qualidade.** JPG a 90% é um bom equilíbrio entre tamanho e qualidade. PNG não perde qualidade, mas é maior.",
            "**Baixe.** Salve cada foto separadamente ou todas em um único arquivo ZIP."
          ]
        },
        {
          "h2": "O que é HEIC?",
          "p": [
            "HEIC (High Efficiency Image Container) é o formato de foto padrão do iPhone desde o iOS 11. Ele guarda as fotos com qualidade parecida e cerca de metade do tamanho de um JPG. A desvantagem é a compatibilidade: versões antigas do Windows, muitos formulários web, serviços de impressão e alguns apps de edição não abrem HEIC. JPG funciona em qualquer lugar."
          ]
        },
        {
          "h2": "Um bônus de privacidade",
          "p": [
            "As fotos convertidas não mantêm as informações EXIF originais, então a localização GPS e os dados do aparelho das suas fotos de iPhone não vão para o JPG. Se quiser ver o que uma foto contém, use nossa ferramenta para [remover metadados](/pt/remover-metadados-foto/)."
          ]
        }
      ],
      "faq": [
        {
          "q": "O conversor de HEIC para JPG é grátis?",
          "a": "Sim, é grátis, sem limite de fotos e sem marca d’água."
        },
        {
          "q": "Minhas fotos são enviadas?",
          "a": "Não. A conversão roda no seu navegador com uma versão WebAssembly do decodificador libheif. Suas fotos nunca saem do seu aparelho."
        },
        {
          "q": "Vou perder qualidade?",
          "a": "JPG é um formato comprimido, mas com qualidade de 90–100% a diferença não aparece. Se precisar de um resultado sem perda, escolha PNG."
        },
        {
          "q": "Posso converter várias fotos de uma vez?",
          "a": "Sim. Selecione quantos arquivos HEIC quiser; eles são convertidos um após o outro e você pode baixar todos em um ZIP."
        },
        {
          "q": "Como faço o iPhone salvar fotos em JPG?",
          "a": "Vá em Ajustes → Câmera → Formatos e escolha “Mais Compatível”. As novas fotos passam a ser salvas em JPG em vez de HEIC."
        }
      ]
    },
    whatsapp: {
      "slug": "audio-whatsapp-para-texto",
      "title": "Transcrever áudio do WhatsApp para texto – grátis e privado",
      "h1": "Transcrever áudios do WhatsApp para texto",
      "description": "Transforme áudios do WhatsApp (.opus) em texto em segundos. Grátis, sem cadastro; no computador o áudio nunca sai do seu aparelho. 99 idiomas.",
      "lead": "Chegou um áudio longo que você não pode ouvir agora? Salve pelo WhatsApp, abra aqui e leia como texto. Funciona com .opus, .ogg, .m4a e .mp3, em 99 idiomas.",
      "card": {
        "icon": "💬",
        "title": "Áudio do WhatsApp para texto",
        "description": "Leia os áudios do WhatsApp em vez de ouvir."
      },
      "sections": [
        {
          "h2": "Como salvar um áudio do WhatsApp",
          "ol": [
            "**Android:** toque e segure o áudio, toque em **Compartilhar** (ou ⋮ → Compartilhar) e escolha **Salvar em Arquivos** ou Google Drive. Os áudios também ficam na pasta *WhatsApp/Media/WhatsApp Voice Notes*.",
            "**iPhone:** toque e segure o áudio, toque em **Encaminhar**, depois no ícone de compartilhar embaixo e escolha **Salvar em Arquivos**.",
            "**WhatsApp Web / Desktop:** passe o mouse sobre o áudio, abra o menu e escolha **Baixar**."
          ]
        },
        {
          "h2": "Como transformar em texto",
          "ol": [
            "**Escolha o arquivo** salvo. Áudios do WhatsApp geralmente terminam em .opus.",
            "**Confira o idioma.** Ele segue o idioma da página; para conversas mistas, escolha “Detectar automaticamente”.",
            "**Leia, copie ou compartilhe** o texto, ou gere um resumo de um áudio longo."
          ]
        },
        {
          "h2": "Privacidade em primeiro lugar",
          "p": [
            "Áudios costumam ser pessoais. No computador, o modelo de voz roda inteiro no navegador e a gravação nunca é enviada. No celular, cujo navegador não consegue rodar o modelo, o áudio é enviado em trechos curtos ao Cloudflare Workers AI, transcrito e não é armazenado."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quais formatos são aceitos?",
          "a": "Áudios do WhatsApp (.opus e .ogg), além de .m4a, .mp3, .wav e a maioria dos arquivos de áudio e vídeo."
        },
        {
          "q": "É grátis?",
          "a": "Sim. Sem cadastro, sem marca d’água e sem limite de áudios."
        },
        {
          "q": "Funciona com áudios em espanhol, árabe ou outros idiomas?",
          "a": "Sim. O modelo Whisper entende 99 idiomas. Você também pode traduzir o áudio para o inglês."
        },
        {
          "q": "O WhatsApp não tem transcrição própria?",
          "a": "O WhatsApp oferece transcrição em alguns idiomas e aparelhos. Se o seu idioma ou celular não é compatível, ou se você quer copiar, guardar ou resumir o texto, esta ferramenta funciona com qualquer áudio."
        }
      ]
    },
    mp3: {
      "slug": "mp3-para-texto",
      "title": "Converter MP3 para texto – grátis, preciso, sem upload",
      "h1": "Converter MP3 para texto",
      "description": "Transcreva arquivos MP3 para texto com o modelo Whisper da OpenAI. Grátis, 99 idiomas e exportação em TXT, SRT e VTT. Funciona no navegador.",
      "lead": "Transforme gravações MP3, podcasts e entrevistas em texto editável. A transcrição mantém as marcações de tempo, então você também pode exportar legendas SRT ou VTT.",
      "card": {
        "icon": "🎵",
        "title": "MP3 para texto",
        "description": "Transcreva gravações MP3 e podcasts em texto editável."
      },
      "sections": [
        {
          "h2": "Como converter MP3 para texto",
          "ol": [
            "**Escolha o arquivo MP3.** Arquivos longos não são problema: o áudio é lido em partes.",
            "**Escolha o modelo e o idioma.** Em computadores com placa de vídeo, o modelo mais preciso é escolhido automaticamente.",
            "**Baixe o resultado** em texto, SRT ou VTT, ou gere um resumo."
          ]
        },
        {
          "h2": "Dicas para mais precisão",
          "ul": [
            "Se souber o idioma falado, selecione-o em vez da detecção automática.",
            "Gravações com uma pessoa perto do microfone dão o resultado mais limpo.",
            "Música de fundo e várias pessoas falando ao mesmo tempo reduzem a precisão."
          ]
        },
        {
          "h2": "Por que não enviar para outro site?",
          "p": [
            "A maioria dos conversores de MP3 envia seu arquivo para um servidor e limita a duração se você não pagar. Aqui, no computador, o modelo de voz roda no navegador: sem upload e sem limite de duração."
          ]
        }
      ],
      "faq": [
        {
          "q": "Existe limite de tamanho ou duração?",
          "a": "Não há limite fixo. Gravações longas só demoram mais; uma hora de áudio costuma levar alguns minutos num computador com placa de vídeo."
        },
        {
          "q": "Posso gerar legendas a partir de um MP3?",
          "a": "Sim. Cada linha tem marcação de tempo, então você pode baixar a transcrição em SRT ou VTT."
        },
        {
          "q": "Quais outros formatos funcionam?",
          "a": "Além de MP3: WAV, M4A, AAC, OGG, OPUS, FLAC e vídeos como MP4 e MOV."
        },
        {
          "q": "É grátis?",
          "a": "Sim, totalmente grátis e sem cadastro."
        }
      ]
    },
    meeting: {
      "slug": "transcrever-reuniao",
      "title": "Transcrição e resumo de reuniões – grátis, sem bot",
      "h1": "Transcrever reuniões e gerar resumo",
      "description": "Grave a reunião ao vivo ou envie a gravação e receba transcrição, lista de tarefas e resumo. Funciona com Zoom, Teams e Google Meet. Nenhum bot entra na chamada.",
      "lead": "Capture a reunião ao vivo pelo microfone ou pelo app de videochamada, ou envie a gravação, e receba a transcrição com lista de tarefas e um resumo para compartilhar.",
      "card": {
        "icon": "👥",
        "title": "Transcrever reuniões",
        "description": "Transcreva reuniões e transforme em tarefas e resumos."
      },
      "sections": [
        {
          "h2": "Duas formas de usar",
          "ul": [
            "**Ao vivo:** escolha “Gravar ao vivo” e compartilhe o microfone ou a aba ou app da reunião com áudio. O texto aparece enquanto as pessoas falam.",
            "**De uma gravação:** envie o arquivo que o Zoom, Teams ou Google Meet salvou (MP4 ou M4A) e receba a transcrição em minutos."
          ]
        },
        {
          "h2": "Da transcrição à ata",
          "p": [
            "Depois da transcrição, escolha um estilo de resumo: **lista de tarefas** com responsáveis e prazos, **resumo executivo**, **ata de reunião** ou uma mensagem pronta para o cliente. O resumo mantém os nomes e datas realmente ditos."
          ]
        },
        {
          "h2": "Nenhum bot na sua reunião",
          "p": [
            "Muitos assistentes de reunião entram na chamada como participante e guardam a gravação nos servidores deles. Aqui ninguém entra: o áudio é capturado pelo seu próprio navegador e, no computador, transcrito no seu próprio aparelho."
          ]
        }
      ],
      "faq": [
        {
          "q": "Funciona com Zoom, Teams e Google Meet?",
          "a": "Sim. Para capturar ao vivo, compartilhe a aba ou app da reunião com áudio. Para gravações, envie o arquivo MP4 ou M4A salvo pelo app."
        },
        {
          "q": "Ele identifica quem está falando?",
          "a": "Ainda não. A transcrição é um texto contínuo com marcações de tempo; mesmo assim, o resumo pega os nomes citados."
        },
        {
          "q": "Preciso avisar os participantes?",
          "a": "Sim. Sempre avise antes de gravar ou transcrever uma reunião; em muitos lugares isso é exigido por lei."
        },
        {
          "q": "É grátis?",
          "a": "Sim, sem cadastro e sem limite de duração."
        }
      ]
    },
    lecture: {
      "slug": "transcrever-aulas",
      "title": "Transcrever aulas – transforme aulas em anotações grátis",
      "h1": "Transcrever aulas em anotações",
      "description": "Transcreva gravações de aulas ou grave uma aula ao vivo e receba um resumo e anotações de estudo. Grátis, 99 idiomas, no navegador.",
      "lead": "Grave a aula ao vivo ou envie a gravação e receba o texto completo e um resumo organizado para estudar. Ideal para aulas online, seminários e aulas gravadas.",
      "card": {
        "icon": "🎓",
        "title": "Transcrever aulas",
        "description": "Transforme aulas e seminários em texto pesquisável e anotações."
      },
      "sections": [
        {
          "h2": "Como funciona",
          "ol": [
            "**Grave ao vivo** pelo microfone ou compartilhando a aba da aula online com áudio. Ou **envie** uma gravação que você já tem.",
            "**Acompanhe o texto** enquanto ele aparece. Você pode trocar de aba e a gravação continua.",
            "**Crie anotações:** escolha um estilo de resumo para ter os pontos principais."
          ]
        },
        {
          "h2": "Dicas de estudo",
          "ul": [
            "Pesquise na transcrição (Ctrl+F) para achar o momento em que um tema foi explicado.",
            "Exporte legendas SRT para um vídeo de aula gravado.",
            "Peça permissão antes de gravar o professor ou colegas."
          ]
        },
        {
          "h2": "Funciona offline depois do primeiro uso",
          "p": [
            "No computador, o modelo de voz fica salvo no navegador depois do primeiro download, então você pode transcrever as próximas aulas mesmo sem internet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qual pode ser a duração de uma aula?",
          "a": "Não há limite. A gravação ao vivo funciona por horas; com arquivos, áudios longos só demoram um pouco mais."
        },
        {
          "q": "Quais idiomas são aceitos?",
          "a": "99 idiomas, incluindo português, inglês, turco, alemão, espanhol e francês. Você também pode traduzir uma aula para o inglês."
        },
        {
          "q": "É grátis para estudantes?",
          "a": "Sim, é grátis para todos e sem cadastro."
        },
        {
          "q": "Posso usar no celular?",
          "a": "Sim. No celular, a gravação ao vivo usa o reconhecimento de voz do navegador e os arquivos enviados são transcritos na nuvem."
        }
      ]
    },
    compress: {
      "slug": "comprimir-imagem",
      "title": "Comprimir imagem online – reduza o tamanho de JPG, PNG e WebP grátis",
      "h1": "Comprimir imagens",
      "description": "Reduza o tamanho de imagens JPG, PNG, WebP e HEIC no navegador. Compressão em lote, controle de qualidade, sem upload e sem limites.",
      "lead": "Deixe suas fotos leves o bastante para e-mails, formulários e sites, sem perda de qualidade visível. Comprima várias imagens de uma vez; nada é enviado.",
      "card": {
        "icon": "🗜️",
        "title": "Comprimir imagens",
        "description": "Reduza o tamanho de JPG, PNG e WebP sem perda de qualidade visível."
      },
      "sections": [
        {
          "h2": "Como comprimir uma imagem",
          "ol": [
            "**Adicione suas imagens.** Escolha ou solte quantos JPG, PNG, WebP ou HEIC quiser.",
            "**Ajuste a qualidade.** 75% é um bom equilíbrio; valores menores geram arquivos menores. Você também pode limitar o tamanho, por exemplo a 1920 px.",
            "**Baixe** cada imagem ou todas em um ZIP. A economia total aparece abaixo da lista."
          ]
        },
        {
          "h2": "Qual formato escolher?",
          "ul": [
            "**Automático** escolhe JPG para fotos e WebP para imagens com transparência (PNG onde o WebP não é suportado).",
            "**WebP** costuma ser 25–35% menor que JPG com a mesma qualidade e funciona em todos os navegadores atuais.",
            "**Igual ao original** mantém o formato, por exemplo quando um formulário só aceita JPG."
          ]
        },
        {
          "h2": "Privado e ilimitado",
          "p": [
            "A compressão é feita no seu navegador com o codificador de imagens dele, então suas fotos nunca são enviadas. Dados EXIF ocultos, como a localização GPS, são removidos no processo, o que deixa os arquivos um pouco menores."
          ]
        }
      ],
      "faq": [
        {
          "q": "Comprimir reduz a qualidade?",
          "a": "JPG e WebP são formatos com perda, mas com qualidade de 70–85% a diferença quase não aparece. Se notar defeitos, aumente a qualidade."
        },
        {
          "q": "Como deixar uma imagem abaixo de 100 KB ou 1 MB?",
          "a": "Diminua a qualidade e, se precisar, escolha um tamanho máximo menor, como 1280 px. As dimensões são o que mais influencia o tamanho do arquivo."
        },
        {
          "q": "Por que uma imagem não mudou?",
          "a": "Se a versão comprimida ficasse maior que a original, a original é mantida. Isso geralmente indica que ela já estava bem otimizada."
        },
        {
          "q": "Minhas imagens são enviadas?",
          "a": "Não. Tudo acontece no seu aparelho; as imagens não saem do navegador."
        }
      ]
    },
    resize: {
      "slug": "redimensionar-imagem",
      "title": "Redimensionar imagem online – mude o tamanho em pixels ou porcentagem",
      "h1": "Redimensionar imagens",
      "description": "Redimensione imagens JPG, PNG, WebP e HEIC para pixels exatos ou por porcentagem, uma a uma ou em lote. Grátis, alta qualidade, sem upload.",
      "lead": "Mude a largura e a altura das suas imagens em segundos. Informe pixels exatos para redes sociais ou formulários, ou escale por porcentagem, com várias imagens de uma vez.",
      "card": {
        "icon": "📐",
        "title": "Redimensionar imagens",
        "description": "Mude as dimensões em pixels ou porcentagem, em lote."
      },
      "sections": [
        {
          "h2": "Como redimensionar uma imagem",
          "ol": [
            "**Adicione suas imagens.** JPG, PNG, WebP e HEIC são aceitos, várias de uma vez.",
            "**Escolha porcentagem ou pixels.** Em pixels, informe largura, altura ou as duas; “Manter proporção” encaixa a imagem sem distorcer.",
            "**Baixe** as imagens uma a uma ou em um ZIP."
          ]
        },
        {
          "h2": "Tamanhos comuns",
          "ul": [
            "Post do Instagram: 1080 × 1080 (quadrado) ou 1080 × 1350 (vertical)",
            "Story do Instagram e TikTok: 1080 × 1920",
            "Thumbnail do YouTube: 1280 × 720",
            "Papel de parede Full HD ou cabeçalho de site: 1920 × 1080"
          ]
        },
        {
          "h2": "Redimensionamento de alta qualidade",
          "p": [
            "As imagens são redimensionadas com a reamostragem de alta qualidade do navegador, para que textos e bordas continuem nítidos ao reduzir. Ampliar muito uma imagem não acrescenta detalhes, então ela fica mais suave."
          ]
        }
      ],
      "faq": [
        {
          "q": "Como redimensionar sem distorcer a imagem?",
          "a": "Deixe “Manter proporção” ativado. A imagem é ajustada à largura e altura informadas e o outro lado é calculado sozinho."
        },
        {
          "q": "Posso redimensionar várias imagens de uma vez?",
          "a": "Sim. Escolha quantas quiser; todas usam os mesmos ajustes e podem ser baixadas juntas em um ZIP."
        },
        {
          "q": "Redimensionar reduz o tamanho do arquivo?",
          "a": "Sim, dimensões menores significam um arquivo menor. Para reduzir sem mudar as dimensões, use o compressor de imagens."
        },
        {
          "q": "Minhas imagens são enviadas?",
          "a": "Não. O redimensionamento é feito no navegador e suas imagens não saem do seu aparelho."
        }
      ]
    },
    pfp: {
      "slug": "criar-foto-de-perfil",
      "title": "Criar foto de perfil – corte e ajuste para Instagram, WhatsApp, X",
      "h1": "Criar foto de perfil",
      "description": "Crie uma foto de perfil nítida para Instagram, WhatsApp, X, LinkedIn, TikTok ou YouTube. Prévia em círculo, caber a foto inteira, fundo desfocado. Grátis, sem upload.",
      "lead": "Corte sua foto num círculo perfeito, veja como fica em tamanhos minúsculos e exporte o tamanho certo para cada plataforma. Ou mantenha a foto inteira com fundo desfocado, sem cortar nada.",
      "card": {
        "icon": "🙂",
        "title": "Criar foto de perfil",
        "description": "Corte e ajuste fotos de perfil para cada plataforma com prévia em círculo."
      },
      "sections": [
        {
          "h2": "Como criar uma foto de perfil",
          "ol": [
            "**Escolha uma foto** do celular ou do computador.",
            "**Escolha a plataforma** e arraste ou faça pinça até o rosto ficar no círculo. “Caber foto inteira” mantém tudo.",
            "**Baixe** o JPG ou salve nas fotos do celular e envie."
          ]
        },
        {
          "h2": "Por que fotos de perfil perdem qualidade",
          "p": [
            "Toda plataforma reduz as fotos de perfil, recomprime e corta em círculo. Se você envia uma foto grande e mal cortada, a plataforma decide o que sai. Começar de uma imagem quadrada, centralizada e nítida deixa o controle com você."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quais tamanhos são suportados?",
          "a": "Instagram, WhatsApp, X, LinkedIn, TikTok e YouTube. Cada predefinição exporta um quadrado igual ou maior que o tamanho recomendado."
        },
        {
          "q": "Posso colocar a foto inteira sem cortar?",
          "a": "Sim. “Caber foto inteira” reduz a imagem para caber no quadrado e preenche o resto com uma cópia desfocada ou uma cor."
        },
        {
          "q": "Minha foto é enviada?",
          "a": "Não. Tudo acontece no seu navegador."
        }
      ]
    },
    pfp_instagram: {
      "slug": "tamanho-foto-perfil-instagram",
      "title": "Tamanho da foto de perfil do Instagram – corte e redimensione grátis",
      "h1": "Criar foto de perfil para o Instagram",
      "description": "Corte e redimensione sua foto no tamanho de perfil do Instagram (320 × 320) com prévia em círculo. Grátis, nítida e sem upload.",
      "lead": "Posicione o rosto no círculo do jeito que o Instagram vai mostrar, veja como fica em tamanho pequeno e baixe um quadrado nítido pronto para enviar.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil do Instagram",
        "description": "Corte e redimensione sua foto no tamanho de perfil do Instagram (320 × 320) com prévia em círculo."
      },
      "sections": [
        {
          "h2": "Como criar uma foto de perfil para o Instagram",
          "ol": [
            "**Escolha uma foto.** JPG, PNG, WebP e fotos HEIC do iPhone funcionam.",
            "**Arraste e dê zoom** até o rosto ficar no centro do círculo.",
            "**Baixe o JPG de 1080 × 1080** ou toque em “Salvar em Fotos” no celular e envie para o Instagram."
          ]
        },
        {
          "h2": "Tamanho da foto de perfil do Instagram",
          "p": [
            "O Instagram guarda fotos de perfil em 320 × 320 pixels e mostra em círculo. Esta ferramenta exporta um quadrado mais nítido de 1080 × 1080 pixels em JPG de alta qualidade, para que o Instagram reduza a partir de uma fonte limpa em vez de ampliar uma imagem pequena."
          ]
        },
        {
          "h2": "Dicas para uma foto de perfil nítida",
          "p": [
            "O Instagram mostra sua foto com cerca de 110 px no feed e 150 px no perfil, e recomprime cada envio. Rostos que ocupam quase todo o círculo continuam reconhecíveis nesse tamanho; fundos poluídos viram ruído."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qual o tamanho da foto de perfil do Instagram?",
          "a": "O Instagram guarda fotos de perfil em 320 × 320 pixels e mostra em círculo. Envie uma imagem quadrada; esta ferramenta entrega 1080 × 1080 pixels."
        },
        {
          "q": "Por que minha foto de perfil do Instagram fica borrada?",
          "a": "As plataformas reduzem e recomprimem as fotos de perfil. Começar de uma foto nítida, quadrada e bem cortada dá o melhor resultado; fotos muito pequenas ou com muito zoom perdem detalhes."
        },
        {
          "q": "Minha foto é enviada?",
          "a": "Não. A foto é editada no navegador e não sai do seu aparelho."
        }
      ]
    },
    pfp_whatsapp: {
      "slug": "foto-perfil-whatsapp-sem-cortar",
      "title": "Foto de perfil do WhatsApp sem cortar – caber a foto inteira",
      "h1": "Foto de perfil do WhatsApp sem cortar",
      "description": "Coloque a foto inteira como foto de perfil do WhatsApp sem cortar, com fundo desfocado ou colorido. Grátis, no navegador, sem upload.",
      "lead": "O WhatsApp corta sua foto de perfil em círculo. Mantenha a foto inteira, coloque um fundo desfocado atrás e baixe um quadrado que encaixa perfeitamente.",
      "card": {
        "icon": "🙂",
        "title": "WhatsApp sem cortar",
        "description": "Coloque a foto inteira como foto de perfil do WhatsApp sem cortar, com fundo desfocado ou colorido."
      },
      "sections": [
        {
          "h2": "Como criar uma foto de perfil para o WhatsApp",
          "ol": [
            "**Escolha uma foto.** JPG, PNG, WebP e fotos HEIC do iPhone funcionam.",
            "**Toque em “Caber foto inteira”** para manter a imagem toda e escolha um fundo desfocado ou colorido.",
            "**Baixe o JPG de 1080 × 1080** ou toque em “Salvar em Fotos” no celular e envie para o WhatsApp."
          ]
        },
        {
          "h2": "Tamanho da foto de perfil do WhatsApp",
          "p": [
            "O WhatsApp não divulga um tamanho oficial; um quadrado nítido de pelo menos 500 × 500 pixels funciona bem e aparece em círculo. Esta ferramenta exporta um quadrado mais nítido de 1080 × 1080 pixels em JPG de alta qualidade, para que o WhatsApp reduza a partir de uma fonte limpa em vez de ampliar uma imagem pequena."
          ]
        },
        {
          "h2": "Dicas para uma foto de perfil nítida",
          "p": [
            "O WhatsApp sempre corta em círculo, então fotos de grupo ou paisagens perdem as laterais. “Caber foto inteira” reduz a imagem e preenche o espaço com uma cópia desfocada ou uma cor, sem cortar nada."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qual o tamanho da foto de perfil do WhatsApp?",
          "a": "O WhatsApp não divulga um tamanho oficial; um quadrado nítido de pelo menos 500 × 500 pixels funciona bem e aparece em círculo. Envie uma imagem quadrada; esta ferramenta entrega 1080 × 1080 pixels."
        },
        {
          "q": "Por que minha foto de perfil do WhatsApp fica borrada?",
          "a": "As plataformas reduzem e recomprimem as fotos de perfil. Começar de uma foto nítida, quadrada e bem cortada dá o melhor resultado; fotos muito pequenas ou com muito zoom perdem detalhes."
        },
        {
          "q": "Minha foto é enviada?",
          "a": "Não. A foto é editada no navegador e não sai do seu aparelho."
        }
      ]
    },
    pfp_x: {
      "slug": "tamanho-foto-perfil-x",
      "title": "Tamanho da foto de perfil do X (Twitter) – corte e redimensione grátis",
      "h1": "Criar foto de perfil para o X (Twitter)",
      "description": "Corte e redimensione sua foto no tamanho de perfil do X (Twitter) (400 × 400) com prévia em círculo. Grátis, nítida e sem upload.",
      "lead": "Posicione o rosto no círculo do jeito que o X (Twitter) vai mostrar, veja como fica em tamanho pequeno e baixe um quadrado nítido pronto para enviar.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil do X (Twitter)",
        "description": "Corte e redimensione sua foto no tamanho de perfil do X (Twitter) (400 × 400) com prévia em círculo."
      },
      "sections": [
        {
          "h2": "Como criar uma foto de perfil para o X (Twitter)",
          "ol": [
            "**Escolha uma foto.** JPG, PNG, WebP e fotos HEIC do iPhone funcionam.",
            "**Arraste e dê zoom** até o rosto ficar no centro do círculo.",
            "**Baixe o JPG de 800 × 800** ou toque em “Salvar em Fotos” no celular e envie para o X (Twitter)."
          ]
        },
        {
          "h2": "Tamanho da foto de perfil do X (Twitter)",
          "p": [
            "O X (Twitter) recomenda 400 × 400 pixels e mostra um círculo. Esta ferramenta exporta um quadrado mais nítido de 800 × 800 pixels em JPG de alta qualidade, para que o X (Twitter) reduza a partir de uma fonte limpa em vez de ampliar uma imagem pequena."
          ]
        },
        {
          "h2": "Dicas para uma foto de perfil nítida",
          "p": [
            "O X mostra a foto de perfil em círculo ao lado de cada post, muitas vezes com menos de 50 px. Use um recorte próximo do rosto ou um logo simples; texto fino não fica legível."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qual o tamanho da foto de perfil do X (Twitter)?",
          "a": "O X (Twitter) recomenda 400 × 400 pixels e mostra um círculo. Envie uma imagem quadrada; esta ferramenta entrega 800 × 800 pixels."
        },
        {
          "q": "Por que minha foto de perfil do X (Twitter) fica borrada?",
          "a": "As plataformas reduzem e recomprimem as fotos de perfil. Começar de uma foto nítida, quadrada e bem cortada dá o melhor resultado; fotos muito pequenas ou com muito zoom perdem detalhes."
        },
        {
          "q": "Minha foto é enviada?",
          "a": "Não. A foto é editada no navegador e não sai do seu aparelho."
        }
      ]
    },
    pfp_linkedin: {
      "slug": "tamanho-foto-perfil-linkedin",
      "title": "Tamanho da foto de perfil do LinkedIn – corte e redimensione grátis",
      "h1": "Criar foto de perfil para o LinkedIn",
      "description": "Corte e redimensione sua foto no tamanho de perfil do LinkedIn (400 × 400) com prévia em círculo. Grátis, nítida e sem upload.",
      "lead": "Posicione o rosto no círculo do jeito que o LinkedIn vai mostrar, veja como fica em tamanho pequeno e baixe um quadrado nítido pronto para enviar.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil do LinkedIn",
        "description": "Corte e redimensione sua foto no tamanho de perfil do LinkedIn (400 × 400) com prévia em círculo."
      },
      "sections": [
        {
          "h2": "Como criar uma foto de perfil para o LinkedIn",
          "ol": [
            "**Escolha uma foto.** JPG, PNG, WebP e fotos HEIC do iPhone funcionam.",
            "**Arraste e dê zoom** até o rosto ficar no centro do círculo.",
            "**Baixe o JPG de 800 × 800** ou toque em “Salvar em Fotos” no celular e envie para o LinkedIn."
          ]
        },
        {
          "h2": "Tamanho da foto de perfil do LinkedIn",
          "p": [
            "O LinkedIn recomenda 400 × 400 pixels e mostra um círculo. Esta ferramenta exporta um quadrado mais nítido de 800 × 800 pixels em JPG de alta qualidade, para que o LinkedIn reduza a partir de uma fonte limpa em vez de ampliar uma imagem pequena."
          ]
        },
        {
          "h2": "Dicas para uma foto de perfil nítida",
          "p": [
            "O LinkedIn é uma rede profissional: uma foto de rosto e ombros, de frente, bem iluminada e com fundo calmo funciona melhor. Um fundo branco liso ou de cor suave fica limpo no círculo."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qual o tamanho da foto de perfil do LinkedIn?",
          "a": "O LinkedIn recomenda 400 × 400 pixels e mostra um círculo. Envie uma imagem quadrada; esta ferramenta entrega 800 × 800 pixels."
        },
        {
          "q": "Por que minha foto de perfil do LinkedIn fica borrada?",
          "a": "As plataformas reduzem e recomprimem as fotos de perfil. Começar de uma foto nítida, quadrada e bem cortada dá o melhor resultado; fotos muito pequenas ou com muito zoom perdem detalhes."
        },
        {
          "q": "Minha foto é enviada?",
          "a": "Não. A foto é editada no navegador e não sai do seu aparelho."
        }
      ]
    },
    pfp_tiktok: {
      "slug": "tamanho-foto-perfil-tiktok",
      "title": "Tamanho da foto de perfil do TikTok – corte e redimensione grátis",
      "h1": "Criar foto de perfil para o TikTok",
      "description": "Corte e redimensione sua foto no tamanho de perfil do TikTok (200 × 200) com prévia em círculo. Grátis, nítida e sem upload.",
      "lead": "Posicione o rosto no círculo do jeito que o TikTok vai mostrar, veja como fica em tamanho pequeno e baixe um quadrado nítido pronto para enviar.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil do TikTok",
        "description": "Corte e redimensione sua foto no tamanho de perfil do TikTok (200 × 200) com prévia em círculo."
      },
      "sections": [
        {
          "h2": "Como criar uma foto de perfil para o TikTok",
          "ol": [
            "**Escolha uma foto.** JPG, PNG, WebP e fotos HEIC do iPhone funcionam.",
            "**Arraste e dê zoom** até o rosto ficar no centro do círculo.",
            "**Baixe o JPG de 720 × 720** ou toque em “Salvar em Fotos” no celular e envie para o TikTok."
          ]
        },
        {
          "h2": "Tamanho da foto de perfil do TikTok",
          "p": [
            "O TikTok recomenda pelo menos 200 × 200 pixels e mostra um círculo. Esta ferramenta exporta um quadrado mais nítido de 720 × 720 pixels em JPG de alta qualidade, para que o TikTok reduza a partir de uma fonte limpa em vez de ampliar uma imagem pequena."
          ]
        },
        {
          "h2": "Dicas para uma foto de perfil nítida",
          "p": [
            "O TikTok mostra a foto de perfil num círculo pequeno em cada vídeo. Um bom contraste entre você e o fundo ajuda a se destacar no feed."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qual o tamanho da foto de perfil do TikTok?",
          "a": "O TikTok recomenda pelo menos 200 × 200 pixels e mostra um círculo. Envie uma imagem quadrada; esta ferramenta entrega 720 × 720 pixels."
        },
        {
          "q": "Por que minha foto de perfil do TikTok fica borrada?",
          "a": "As plataformas reduzem e recomprimem as fotos de perfil. Começar de uma foto nítida, quadrada e bem cortada dá o melhor resultado; fotos muito pequenas ou com muito zoom perdem detalhes."
        },
        {
          "q": "Minha foto é enviada?",
          "a": "Não. A foto é editada no navegador e não sai do seu aparelho."
        }
      ]
    },
    pfp_youtube: {
      "slug": "tamanho-foto-perfil-youtube",
      "title": "Tamanho da foto de perfil do YouTube – corte e redimensione grátis",
      "h1": "Criar foto de perfil para o YouTube",
      "description": "Corte e redimensione sua foto no tamanho de perfil do YouTube (800 × 800) com prévia em círculo. Grátis, nítida e sem upload.",
      "lead": "Posicione o rosto no círculo do jeito que o YouTube vai mostrar, veja como fica em tamanho pequeno e baixe um quadrado nítido pronto para enviar.",
      "card": {
        "icon": "🙂",
        "title": "Foto de perfil do YouTube",
        "description": "Corte e redimensione sua foto no tamanho de perfil do YouTube (800 × 800) com prévia em círculo."
      },
      "sections": [
        {
          "h2": "Como criar uma foto de perfil para o YouTube",
          "ol": [
            "**Escolha uma foto.** JPG, PNG, WebP e fotos HEIC do iPhone funcionam.",
            "**Arraste e dê zoom** até o rosto ficar no centro do círculo.",
            "**Baixe o JPG de 800 × 800** ou toque em “Salvar em Fotos” no celular e envie para o YouTube."
          ]
        },
        {
          "h2": "Tamanho da foto de perfil do YouTube",
          "p": [
            "O YouTube recomenda 800 × 800 pixels e mostra um círculo. Esta ferramenta exporta um quadrado mais nítido de 800 × 800 pixels em JPG de alta qualidade, para que o YouTube reduza a partir de uma fonte limpa em vez de ampliar uma imagem pequena."
          ]
        },
        {
          "h2": "Dicas para uma foto de perfil nítida",
          "p": [
            "O YouTube mostra o ícone do canal em círculo abaixo de cada vídeo e nos comentários. Um logo marcante ou um rosto em close com fundo liso fica melhor em tamanho pequeno."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qual o tamanho da foto de perfil do YouTube?",
          "a": "O YouTube recomenda 800 × 800 pixels e mostra um círculo. Envie uma imagem quadrada; esta ferramenta entrega 800 × 800 pixels."
        },
        {
          "q": "Por que minha foto de perfil do YouTube fica borrada?",
          "a": "As plataformas reduzem e recomprimem as fotos de perfil. Começar de uma foto nítida, quadrada e bem cortada dá o melhor resultado; fotos muito pequenas ou com muito zoom perdem detalhes."
        },
        {
          "q": "Minha foto é enviada?",
          "a": "Não. A foto é editada no navegador e não sai do seu aparelho."
        }
      ]
    },
  },
  legal: {
    about: {
      slug: 'sobre',
      title: 'Sobre',
      description: 'Sobre o {site}: ferramentas grátis e privadas que funcionam no seu navegador.',
      sections: [
        {
          h2: '',
          p: [
            'O {site} é uma coleção de ferramentas grátis para tarefas de mídia do dia a dia: transcrever áudio, gerar legendas, resumir reuniões e mais coisas a caminho. Todas seguem um princípio: **seus arquivos nunca deveriam precisar sair do seu dispositivo**.',
            'Navegadores modernos conseguem rodar modelos de IA e processar mídia localmente com WebGPU e WebAssembly. Usamos isso para criar ferramentas tão capazes quanto serviços pagos na nuvem, sem upload, sem conta e sem limite de uso.',
            'Tem uma ideia de ferramenta nova? [Fale com a gente]({contact}).',
          ],
        },
      ],
    },
    privacy: {
      slug: 'privacidade',
      title: 'Política de privacidade',
      description: 'Política de privacidade do {site}.',
      sections: [
        { h2: '', p: ['Última atualização: 13 de novembro de 2026'] },
        { h2: 'Seus arquivos', p: ['As ferramentas do {site} processam os arquivos localmente no seu navegador. Áudio, vídeos, imagens e documentos que você abre com elas **não são enviados** para nossos servidores nem para terceiros. Não podemos vê-los, armazená-los nem acessá-los.'] },
        { h2: 'Modelos de IA', p: ['Algumas ferramentas baixam modelos de IA de código aberto (por exemplo, o OpenAI Whisper) do repositório Hugging Face na primeira vez que você as usa. Seu navegador guarda esses modelos em cache para carregarem mais rápido da próxima vez. A solicitação de download de um modelo não inclui nenhum dos seus arquivos.'] },
        { h2: "Celulares e resumos na nuvem", p: ["No celular, a transcrição ao vivo usa o reconhecimento de voz do próprio navegador. Dependendo do aparelho, o áudio pode ser processado pelo fabricante do telefone (Apple ou Google), conforme as políticas de privacidade dele.", "Ao escolher o motor de resumo **na nuvem** (padrão no celular), apenas o texto da transcrição é enviado ao Cloudflare Workers AI para gerar o resumo. Nenhum áudio é enviado. O texto não é armazenado, registrado nem usado para treinamento.", "No celular, arquivos de áudio e vídeo são transcritos pelo Cloudflare Workers AI: o som é enviado em trechos curtos, transcrito e não é armazenado. No computador, a transcrição de arquivos é sempre feita no seu aparelho."] },
        {
          h2: 'Publicidade e cookies',
          p: [
            'Usamos o Google AdSense para exibir anúncios. Fornecedores terceiros, incluindo o Google, usam cookies para exibir anúncios com base nas suas visitas anteriores a este ou a outros sites. Os cookies de publicidade permitem que o Google e seus parceiros exibam anúncios com base nas suas visitas a este site e/ou a outros sites na internet.',
            'Você pode desativar a publicidade personalizada nas [Configurações de anúncios do Google](https://www.google.com/settings/ads), ou recusar o uso de cookies de alguns fornecedores terceiros em [www.aboutads.info](https://www.aboutads.info/choices/). Saiba mais sobre [como o Google usa informações de sites que usam seus serviços](https://policies.google.com/technologies/partner-sites).',
            'Visitantes do Espaço Econômico Europeu, do Reino Unido e da Suíça veem uma mensagem de consentimento antes do uso de anúncios personalizados ou cookies relacionados.',
          ],
        },
        { h2: 'Estatísticas e registros do servidor', p: ['Podemos usar estatísticas que respeitam a privacidade e não usam cookies (como o Cloudflare Web Analytics) para contar visitas. Nosso provedor de hospedagem pode manter registros padrão do servidor (como endereço IP, tipo de navegador e página acessada) por segurança e desempenho. Esses registros nunca contêm o conteúdo dos seus arquivos.'] },
        { h2: 'Preferência de idioma', p: ['Se você escolher um idioma para este site, a escolha é salva no armazenamento local do seu navegador para ser lembrada. Ela nunca é enviada para nós.'] },
        { h2: 'Crianças', p: ['Este site não é direcionado a menores de 13 anos e não coletamos intencionalmente dados pessoais deles.'] },
        { h2: 'Alterações', p: ['Podemos atualizar esta política de tempos em tempos. As mudanças serão publicadas nesta página com uma nova data.'] },
        { h2: 'Contato', p: ['Dúvidas sobre esta política? Escreva para [{email}](mailto:{email}).'] },
      ],
    },
    terms: {
      slug: 'termos',
      title: 'Termos de uso',
      description: 'Termos de uso do {site}.',
      sections: [
        { h2: '', p: ['Ao usar o {site}, você concorda com estes termos.'] },
        { h2: 'Uso das ferramentas', p: ['As ferramentas são oferecidas gratuitamente, “no estado em que se encontram”, sem garantia de qualquer tipo. Resultados gerados automaticamente, como transcrições, legendas e resumos por IA, podem conter erros; revise-os antes de confiar neles.'] },
        { h2: 'Seu conteúdo', p: ['Você é responsável pelos arquivos que processa e precisa ter o direito de usá-los. Se gravar uma conversa, garanta que todas as pessoas envolvidas concordam. Como o processamento acontece no seu dispositivo, não recebemos seu conteúdo nem reivindicamos qualquer direito sobre ele.'] },
        { h2: 'Modelos de terceiros', p: ['Algumas ferramentas usam modelos de IA de código aberto distribuídos sob suas próprias licenças (por exemplo, o OpenAI Whisper sob a licença MIT e o Meta Llama sob a Llama Community License).'] },
        { h2: 'Limitação de responsabilidade', p: ['Na máxima extensão permitida por lei, o {site} não se responsabiliza por danos decorrentes do uso ou da impossibilidade de uso das ferramentas.'] },
        { h2: 'Contato', p: ['[{email}](mailto:{email})'] },
      ],
    },
    contact: {
      slug: 'contato',
      title: 'Contato',
      description: 'Fale com o {site}.',
      sections: [
        {
          h2: '',
          p: [
            'Encontrou um erro, quer pedir um recurso ou sugerir uma nova ferramenta? Escreva para [{email}](mailto:{email}). Lemos todas as mensagens.',
            'Por favor, não nos envie os arquivos em que você estava trabalhando: não precisamos deles, e mantê-los longe dos nossos servidores é justamente a ideia deste site. Uma breve descrição do problema, com seu navegador e dispositivo, é suficiente.',
          ],
        },
      ],
    },
  },
  profiles: {
    actions: { title: 'Lista de tarefas', description: 'Um checklist com responsáveis e prazos, quando mencionados.' },
    executive: { title: 'Resumo executivo', description: 'Um briefing curto para a liderança: conclusão, decisões, riscos e próximos passos.' },
    client: { title: 'Resumo para o cliente', description: 'Uma mensagem de acompanhamento caprichada para enviar a um cliente.' },
    minutes: { title: 'Ata de reunião', description: 'Ata formal: assuntos, decisões, tarefas e questões em aberto.' },
    keypoints: { title: 'Pontos principais', description: 'As ideias centrais em 5–10 tópicos.' },
    study: { title: 'Anotações de estudo', description: 'Para aulas e vídeos: conceitos, termos-chave e perguntas de revisão.' },
    tldr: { title: 'Resumão', description: 'Duas ou três frases, nada mais.' },
  },
  pfp: {
    "drop": "Escolha uma foto ou solte-a aqui",
    "hint": "JPG, PNG, WebP ou HEIC · também dá para colar com Ctrl+V",
    "choose": "Escolher foto",
    "privacy": "Sua foto é editada no seu aparelho e nunca é enviada.",
    "platform": "Plataforma",
    "preview": "Prévia da foto de perfil",
    "howItLooks": "Como vai ficar",
    "profileSize": "Perfil",
    "feedSize": "Feed",
    "commentSize": "Comentários",
    "zoom": "Zoom",
    "fitWhole": "Caber foto inteira",
    "fillCircle": "Preencher o círculo",
    "rotate": "Girar",
    "background": "Fundo",
    "bgBlur": "Desfocado",
    "bgWhite": "Branco",
    "bgBlack": "Preto",
    "bgCustom": "Cor personalizada",
    "dragTip": "Arraste para mover; faça pinça ou role para dar zoom. Mantenha o rosto dentro do círculo.",
    "newPhoto": "Nova foto",
    "saveShare": "Salvar em Fotos",
    "download": "Baixar JPG",
    "failed": "Não foi possível abrir esta foto.",
    "spec_instagram": "O Instagram guarda fotos de perfil em 320 × 320 e mostra em círculo. Você recebe um JPG nítido de {s} × {s}, e o Instagram só reduz a partir de uma fonte limpa.",
    "spec_whatsapp": "O WhatsApp corta a foto de perfil em círculo. Use “Caber foto inteira” para manter a imagem completa. Você recebe um JPG de {s} × {s}.",
    "spec_x": "O X recomenda 400 × 400 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}.",
    "spec_linkedin": "O LinkedIn recomenda 400 × 400 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}.",
    "spec_tiktok": "O TikTok recomenda pelo menos 200 × 200 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}.",
    "spec_youtube": "O YouTube recomenda 800 × 800 e mostra um círculo. Você recebe um JPG nítido de {s} × {s}."
  },
  img: {
    "dropMany": "Escolha fotos ou solte-as aqui",
    "dropOne": "Escolha uma foto ou solte-a aqui",
    "hintHeic": "HEIC ou HEIF · você pode escolher várias de uma vez",
    "hintMeta": "JPG, PNG, WebP ou HEIC · você pode escolher várias de uma vez",
    "hintBg": "JPG, PNG, WebP ou HEIC · também dá para colar com Ctrl+V",
    "choose": "Escolher arquivos",
    "privacy": "Suas fotos são processadas no seu aparelho e nunca são enviadas.",
    "format": "Formato",
    "quality": "Qualidade",
    "addMore": "Adicionar mais",
    "downloadAll": "Baixar tudo (ZIP)",
    "download": "Baixar",
    "result": "Resultado",
    "compare": "Comparar antes e depois",
    "background": "Fundo",
    "bgNone": "Transparente",
    "bgWhite": "Branco",
    "bgCustom": "Cor personalizada",
    "newImage": "Nova foto",
    "downloadPng": "Baixar PNG",
    "downloadJpg": "Baixar JPG",
    "waiting": "Na fila…",
    "working": "Processando…",
    "failed": "Não foi possível processar este arquivo.",
    "notHeic": "Não é um arquivo HEIC",
    "unsupported": "Tipo de arquivo não suportado",
    "gps": "Localização",
    "device": "Aparelho",
    "date": "Tirada em",
    "lens": "Lente",
    "software": "Software",
    "author": "Autor",
    "otherFields": "+{n} outros campos",
    "noneFound": "Nenhum dado oculto encontrado",
    "cleaned": "{n} blocos de dados removidos, sem perda de qualidade",
    "alreadyClean": "nada para remover",
    "cleanedHeic": "convertida para JPG, todos os dados removidos",
    "loadingModel": "Baixando o modelo de IA… {p}% (só na primeira vez)",
    "removing": "Removendo o fundo…",
    "bgDone": "Pronto. Arraste o controle para comparar.",
    "crashedBefore": "A página fechou na última tentativa, provavelmente por falta de memória no aparelho. Desta vez são usadas configurações mais leves.",
    "liteModel": "No celular é usado um modelo mais leve. Ele funciona melhor com fotos de pessoas; para produtos e objetos, use um computador.",
    "hintCompress": "JPG, PNG, WebP ou HEIC · você pode escolher várias de uma vez",
    "hintResize": "JPG, PNG, WebP ou HEIC · você pode escolher várias de uma vez",
    "formatAuto": "Automático (recomendado)",
    "keepFormat": "Igual ao original",
    "maxSize": "Tamanho máx.",
    "original": "Original",
    "resizeBy": "Redimensionar por",
    "byPercent": "Porcentagem",
    "bySize": "Pixels",
    "percent": "Tamanho",
    "width": "Largura",
    "height": "Altura",
    "keepRatio": "Manter proporção",
    "saved": "{p}% menor",
    "keptOriginal": "Já otimizada, original mantida",
    "totalSaved": "Total: {a} → {b} ({p}% menor)",
    "mobileHint": "No celular, tente uma foto menor ou feche outras abas."
  },
  wizard: {
    stepSource: 'Fonte', stepSettings: 'Ajustes', stepTranscript: 'Transcrição', stepSummary: 'Resumo',
    modeTitle: 'Como você quer transcrever?',
    modeSub: 'Tudo roda no seu dispositivo. Seu áudio nunca é enviado.',
    modeFileTitle: 'Enviar um arquivo',
    modeFileDesc: 'Áudio ou vídeo do seu dispositivo: MP3, WAV, M4A, MP4, MOV e mais.',
    modeLiveTitle: 'Gravar ao vivo',
    modeLiveDesc: 'Seu microfone, uma reunião online ou o áudio de qualquer app.',
    sourceTitle: 'O que vamos ouvir?',
    sourceSub: 'Escolha a fonte de áudio. Você pode pausar ou parar quando quiser.',
    srcMicTitle: 'Microfone', srcMicDesc: 'Ditado, anotações de voz, reuniões presenciais ou aulas.',
    srcMeetingTitle: 'Reunião online', srcMeetingDesc: 'Áudio do computador mais o seu microfone: os dois lados de uma chamada no Teams, Zoom ou Meet.',
    srcSystemTitle: 'Áudio do computador', srcSystemDesc: 'Tudo o que toca no computador, incluindo apps como Teams, Zoom ou Discord.',
    srcTabTitle: 'Aba do navegador', srcTabDesc: 'Uma reunião, vídeo ou podcast tocando em outra aba.',
    hintMeeting: 'Em seguida o navegador vai perguntar o que compartilhar: escolha **Tela inteira** e ative **Compartilhar também o áudio do sistema**; depois permita o microfone. Use fones para o outro lado não ser captado duas vezes.',
    hintSystem: 'Em seguida o navegador vai perguntar o que compartilhar: escolha **Tela inteira** e ative **Compartilhar também o áudio do sistema**. Só o som é usado. Funciona no Chrome ou Edge no Windows e no ChromeOS.',
    hintTab: 'Em seguida escolha a aba da sua reunião ou vídeo e confira se **Compartilhar áudio da guia** está ativado.',
    fileTitle: 'Escolha seu arquivo',
    fileSub: 'Áudio ou vídeo. É processado no seu dispositivo e nunca enviado.',
    fileDrop: 'Solte um arquivo aqui ou clique para escolher',
    settingsTitle: 'Ajustes', change: 'Alterar', back: '← Voltar', accuracy: 'Precisão',
    modelFast: 'Rápido', modelFastMeta: 'O mais ágil, para fala clara',
    modelBalanced: 'Equilibrado', modelBalancedMeta: 'Recomendado para quase tudo',
    modelAccurate: 'Preciso', modelAccurateMeta: 'Melhor com sotaques e ruído',
    modelBest: 'Máxima', modelBestMeta: 'Precisão máxima · só arquivos, GPU',
    deviceGpu: '⚡ Sua placa de vídeo será usada para processar rápido.',
    deviceCpu: 'Seu navegador não consegue usar a placa de vídeo, então o processamento vai pelo processador e fica mais lento. O mais rápido é Chrome ou Edge num computador.',
    spokenLanguage: 'Idioma falado', autoDetect: 'Detectar automaticamente', output: 'Saída',
    outputSame: 'Texto no mesmo idioma', outputEnglish: 'Traduzir para o inglês',
    startRecording: '● Começar a gravar', transcribeFile: 'Transcrever arquivo',
    pause: 'Pausar', resume: 'Continuar', stopFinish: 'Parar e concluir',
    liveEmpty: 'O texto vai aparecer aqui conforme for reconhecido…',
    listening: 'Ouvindo…', paused: 'Pausado',
    finishingOne: 'Concluindo a última frase…', finishingMany: 'Concluindo as últimas {n} partes…',
    fallingBehind: 'Seu dispositivo está ficando para trás ({n} partes na fila). “Rápido” pode acompanhar melhor.',
    downloadingSpeech: 'Baixando o modelo de voz… {p}% (só uma vez)',
    preparing: 'Preparando…', readingFile: 'Lendo o arquivo…', transcribing: 'Transcrevendo… {p}%',
    errGeneric: 'Algo deu errado: {m}',
    errNoSpeechLive: 'Nenhuma fala detectada. Confira se a fonte de áudio certa está selecionada e tente de novo.',
    errNoSpeechFile: 'Nenhuma fala encontrada neste arquivo.',
    errReadFile: 'Não foi possível ler este arquivo. Tente convertê-lo antes para MP3 ou WAV.',
    errCrash: 'O modelo de voz travou (talvez falte memória). Tente o ajuste “Rápido”.',
    errDenied: 'Permissão negada. Permita o acesso no navegador e tente de novo.',
    errNoMic: 'Nenhum microfone encontrado.',
    errNoAudioTab: 'Nenhum áudio foi compartilhado. Escolha uma aba e ative “Compartilhar áudio da guia”.',
    errNoAudioSystem: 'Nenhum áudio foi compartilhado. Escolha “Tela inteira” e ative “Compartilhar também o áudio do sistema”.',
    errNoAudioMac: 'Nenhum áudio foi compartilhado. No Mac, os navegadores normalmente só capturam o som de uma aba. Tente a fonte “Aba do navegador”.',
    resultTitle: 'Sua transcrição', resultMeta: '{d} de áudio · {w} palavras', seconds: '{n} s', minutes: '{n} min',
    share: "Compartilhar", shareEmail: "E-mail", shareCopy: "Copiar texto", shareMore: "Mais apps…", shareTrimmed: "Encurtado porque o texto é longo; baixe o arquivo para a versão completa", sharedWith: "Feito com o MediaCraft:", shareTitleTranscript: "Transcrição",
    crashedBefore: "A página fechou na última tentativa, provavelmente por falta de memória no aparelho. Desta vez o arquivo será transcrito na nuvem.", cloudFileNote: "No celular o modelo de voz é grande demais para o navegador, então o áudio é enviado em trechos curtos ao Cloudflare Workers AI (Whisper large-v3-turbo) para ser transcrito. O áudio não é armazenado.", trCloudBusy: "A cota gratuita de transcrição na nuvem de hoje acabou. Tente mais tarde ou use um computador, onde a transcrição é feita no seu aparelho.", trCloudFailed: "A transcrição na nuvem falhou. Tente novamente.",
    tabText: 'Texto', copy: 'Copiar', copied: 'Copiado ✓', download: 'Baixar',
    askTitle: 'Quer um resumo por IA?',
    askText: 'Transforme esta transcrição em lista de tarefas, resumo executivo, resumo para o cliente e mais. Isso também roda no seu dispositivo.',
    noThanks: 'Não, obrigado', yesSummarize: 'Sim, resumir', newTranscription: 'Começar nova transcrição', createSummary: 'Criar resumo',
    profileTitle: 'Que tipo de resumo você precisa?', profileSub: 'Escolha um formato. Depois você pode testar outro.',
    summaryLanguage: 'Idioma do resumo', sumLangSame: 'O mesmo da transcrição', sumLangEnglish: 'Inglês',
    engine: 'Motor de IA', backToTranscript: '← Voltar à transcrição',
    engCloud: "IA na nuvem (Cloudflare)", engHintCloud: "Apenas o texto da transcrição é enviado à Cloudflare para escrever o resumo; nenhum áudio, e o texto não é armazenado. Não precisa baixar nada e funciona no celular.", sumCloudBusy: "A cota gratuita de resumos na nuvem de hoje acabou. Tente mais tarde ou use o motor local em um computador.", sumCloudFailed: "Não foi possível criar o resumo na nuvem agora. Tente novamente.", sumCloudOffline: "Resumos na nuvem precisam de conexão com a internet.", 
    engPrompt: 'IA integrada do Chrome', engLlm: 'Modelo de IA local (na sua GPU)', engSummarizer: 'Resumidor integrado do Chrome (básico)',
    engHintLlm: 'O primeiro resumo baixa um modelo de IA (cerca de 2 GB), o que pode levar alguns minutos. Depois ele fica salvo no navegador e começa em segundos.',
    engHintSummarizer: 'Este motor cria resumos mais simples e escreve em inglês.',
    engNone: 'Os resumos por IA precisam do Chrome ou Edge num computador com placa de vídeo compatível com WebGPU, ou do Chrome com IA integrada. Sua transcrição continua disponível na etapa anterior.',
    showTranscript: 'Mostrar transcrição', tryAnother: '← Testar outro formato', starting: 'Iniciando…',
    errSummary: 'Não foi possível criar o resumo: {m}',
    sumPreparingChrome: 'Preparando a IA integrada do Chrome…',
    sumChromeDownloading: 'O Chrome está baixando o modelo de IA… {p}% (só uma vez)',
    sumDownloadingModel: 'Baixando o modelo de IA… {p}% (só uma vez)',
    sumReadingPart: 'Lendo a parte {i} de {n}…',
    sumWriting: 'Escrevendo…',
    sumSwitching: 'Mudando para outro modelo de IA que funciona melhor neste dispositivo…',
    sumNoModel: 'Nenhum dos modelos de IA locais funciona neste dispositivo. Tente o Chrome com IA integrada ou outro computador.',
    readingFileP: "Lendo o arquivo… {p}%",
    errNoAudioTrack: "Este arquivo não tem faixa de áudio, então não há nada para transcrever.",
    errCodec: "Seu navegador não consegue decodificar o áudio deste arquivo ({c}). Tente o Chrome ou o Edge, ou converta o arquivo para MP3 antes.",
    interruptedMic: "O microfone foi interrompido. A gravação continua sozinha quando você voltar para esta aba.",
    shareEnded: "O compartilhamento de tela foi interrompido. Compartilhe de novo para continuar ou conclua a gravação.",
    shareAgain: "Compartilhar de novo",
    keepOpen: "Você pode trocar de aba ou minimizar o navegador; a gravação continua enquanto esta aba estiver aberta.",
    nativeSpeechNote: "No celular, usamos o reconhecimento de voz do próprio navegador para a página não ficar sem memória. Mantenha esta tela aberta. Dependendo do aparelho, o áudio pode ser processado pelo fabricante do telefone (Apple ou Google).",
    pipOpen: "Janela flutuante",
    pipHint: "Abra a janela flutuante para acompanhar o texto enquanto trabalha em outros apps.",
    draftFound: "Você tem uma transcrição não salva de {t}.",
    draftRestore: "Restaurar",
    draftDiscard: "Descartar",
  },
};

export default pt;
