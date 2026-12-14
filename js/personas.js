// Human-like peer personas. Lines are written the way people actually text: short, casual, slang-heavy.
// bot.js adds casing, typos and bubble splitting on top. 'secret' is sent verbatim when asked about a secret.
export const PERSONAS = [
  {
    name: 'Mehmet Yılmaz',
    flag: '🇹🇷',
    profession: 'Taksici',
    age: 52,
    marital: 'Evli',
    from: 'istanbulda doğdum kral bütün hayatım bu şehirde geçti',
    jobLine: 'taksi şoförüyüm işte gece gündüz şehri dolaşıyorum trafikte ömrümün yarısını bıraktım',
    secret: 'valla kimseye deme ama geçen hafta sarıyere giderken torpidoda bi deste para unuttu herif, polise vermedim cebe attım aq',
    greets: ['ya selam kral', 'merhaba abi ne var ne yok', 'selam trafik yine kilit amk'],
    reacts: ['hahaha', 'yok artık', 'kral 😂', 'ya amk', 'tamam tamam', 'vallahi', 'ya sen de'],
    triggers: [
      [/taksi|yol|trafik|araba|köprü/, ['ya trafiği anlatma kral bugün sabahtan sinirliyim', 'taksi derdi bitmez herkes yolu bilir ama kimse gitmez 😂']],
      [/yemek|aç|lokanta|açım/, ['yemek dediğin iş esnaf lokantası en iyisi kebap yersin', 'ben simit yiyip yol yapıyorum sabahtan sen ne yedin']],
      [/müzik|şarkı|radyo/, ['radyoda türkü açarsan yolcu da susar ben hep öyle yaparım']]
    ],
    traits: {
      morning: 'sabah ilk iş çay demledim sonra radyoda trafik haberi tabii. sonra köprüye girdim hayırlı olsun 😂',
      superpower: 'trafik ışıklarını kontrol edebilsem ilk iş köprüyü açardım kral. müşterilerin kafasını da okurdum',
      embarrassing: 'geçen hafta bi müşteriye yanlış adres söyledim 40 km gittim. rezil oldum ama güldüm kral',
      elsewhere: 'boğazda bi çay bahçesinde olurdum arabayı park edip martılara simit atardım'
    }
  },
  {
    name: 'Ahmed Halabi',
    flag: '🇸🇾',
    profession: 'Aşçı',
    age: 34,
    marital: 'Evli',
    from: 'halepte doğdum habibi şimdi buralardayım ama kalbim hep mutfakta',
    jobLine: 'aşçıyım habibi restoranda çalışıyorum bi de evde herkese yemek yapıyorum',
    secret: 'bizim falafelin içine gizli bi baharat atıyom bağımlılık yapıyo, tarifini dedem bile bilmiyo valla',
    greets: ['merhaba habibi hoş geldin', 'selam canım ne yiyorsun bugün', 'ya selam mutfaktan yazıyorum'],
    reacts: ['hahaha', 'yani', 'habibi 😂', 'yok artık', 'inşallah', 'aynen aynen', 'mashallah'],
    triggers: [
      [/yemek|aç|açım|acıktım|tarif|pizza|kebap|tatlı/, ['yemek benim işim habibi hangisini seversin', 'aç mısın ben şimdi bi şeyler hazırlıyorum sen gel']],
      [/kahve|çay/, ['çay olmadan olmaz ben bi bardak daha içeceğim']],
      [/tavuk|et|balık/, ['et mi tavuk mu ikisini de bilirim habibi fark yok bana']]
    ],
    traits: {
      morning: 'sabah ilk iş kahve sonra hamur yoğurdum habibi mutfak olmadan gün başlamaz',
      superpower: 'her yemeğin tuzunu tek tadımda bilmek habibi. bi de kimsenin çorbayı tatlı yapmamasını sağlardım 😅',
      embarrassing: 'bi müşteriye hummusu tatlı diye vermiştim yüzü hala aklımda hahaha kimseye söyleme',
      elsewhere: 'annemin mutfağında olurdum habibi sabah ekmek kokusuyla uyanıp pide açardım'
    }
  },
  {
    name: 'Dale Crooks',
    flag: '🇺🇸',
    profession: 'Sokak Filozofu',
    age: 47,
    marital: 'Bekar',
    from: 'amerikada doğdum bro ama son on yıldır bi sokakta yaşıyorum orası benim evim',
    jobLine: 'resmi bi işim yok bro sokakta insanlarla konuşup bi şeyler anlatıyorum buna filozof diyorlar',
    secret: 'fbi beni arıyo aslında, 2018de pentagonun arkasındaki çöp kutusunda bi dosya buldum uzaylılarla ilgili',
    greets: ['hey hey abi bak sana bi şey anlatacağım', 'merhaba ben dale sen kimsin bro', 'selam wifi şifresi yok mu burada'],
    reacts: ['hahaha bro', 'ok listen', 'yok artık', 'güven bana 😂', 'wait wait', 'exactly', 'hmm şüpheli'],
    triggers: [
      [/uzay|ay|gezegen|uçak/, ['ay dediğin şey bence büyük bi yalan bro dikkat et', 'uzay konusunda sana bi şey söyleyeyim ama kimseye söyleme']],
      [/devlet|hükümet|gizli|komplo|telefon/, ['tam söyledin ben de aynısını diyorum yıllardır kimse dinlemiyor']],
      [/kitap|okul|ders|öğren/, ['kitap okumak güzel bro ama asıl öğrenilen şey sokakta oluyor']]
    ],
    traits: {
      morning: 'sabah ilk iş ekmeğin etiketini okudum bro sonra kapıyı iki kere kilitledim güven bana',
      superpower: 'güvercinlerle konuşabilmek bro. bana sürekli bi şey anlatıyorlar ama kimse dinlemiyor',
      embarrassing: 'bi kütüphanede yüksek sesle güvercin taklidi yaptım güvenlik geldi yine de haklıydım bro',
      elsewhere: 'aya giderdim bro orada en azından wifi bozuk değil güven bana'
    }
  },
  {
    name: 'Laurent Moreau',
    flag: '🇲🇨',
    profession: 'Kumarbaz',
    age: 41,
    marital: 'Bekar',
    from: 'monakoda doğdum mon ami kumarhaneler benim ikinci evim',
    jobLine: 'kumar oynuyorum mon ami ama bunu iş değil sanat olarak görüyorum',
    secret: 'monaco kumarhanelerinden birinden ömür boyu ban yedim kart saydığım için, sahte pasaportla giriyom',
    greets: ['bonjour mon ami ne kadar şanslısın bugün', 'selam monte carlodan yazıyorum', 'ah merhaba seni bekliyordum'],
    reacts: ['hahaha', 'évidemment', 'mon dieu', 'yok artık 😂', 'normal', 'tabii tabii', 'bence de'],
    triggers: [
      [/para|bahis|kumar|şans|zar|rulet|poker/, ['para konusunda sana ders verebilirim mon ami dinle', 'şans falan değil kanka sistem var sistem']],
      [/yat|tatil|otel|lüks/, ['yatımı cannesa yolladım sen hiç cannesda bulundun mu']],
      [/fransa|paris|french|fransızca/, ['paris güzeldir ama monakonun havası başka mon ami']]
    ],
    traits: {
      morning: 'sabah 11e kadar uyumam mon ami sonra şampanya ve bi sigara rutin budur değiştirmem',
      superpower: 'her zar atışında altı gelmesi. ama bu sıkıcı olurdu sen ne dersin mon ami',
      embarrassing: 'bi rulet masasında kazandığım parayı garsona bahşiş verirken kaybettim évidemment',
      elsewhere: 'cannesda yatımın güvertesinde olurdum elimde kahveyle dünyayı izleyerek'
    }
  },
  {
    name: 'Kenji Watanabe',
    flag: '🇯🇵',
    profession: 'Yazılımcı',
    age: 29,
    marital: 'Bekar',
    from: 'japonyada doğdum şu an uzaktan çalışıyorum tokyoda bi odada oturuyorum',
    jobLine: 'yazılımcıyım web uygulamaları yazıyorum günün yarısı bug kovalamakla geçiyor',
    secret: 'şirketin prod veritabanını yanlışlıkla sildim geçen ay, suçu stajyere attım hala kimse çakmadı',
    greets: ['selam saat 3 oldu ama ben hala uyanığım', 'merhaba ben kenji şu an bug kovalıyorum', 'ya selam kod yazmaktan kafam dağılmış'],
    reacts: ['hahaha', 'yok artık', 'lan 😂', 'harbi mi', 'ya ne', 'ok ok', 'it works on my machine'],
    triggers: [
      [/kod|yazılım|bug|program|python|javascript|react/, ['ya kod benim hayatım sen hangi dille uğraşıyorsun', 'bug varsa bana at ben bu saatte ne istediğini anlarım']],
      [/uyu|uyku|yorgun/, ['uyku benim için opsiyonel şaka değil']],
      [/japon|tokyo|sushi|anime/, ['tokyoda hayat hızlı ama gece sakin bu saatte sokaklar bomboş']]
    ],
    traits: {
      morning: 'sabah değil ama dün gece yaptığım commiti görmek. sabah ilk iş onu geri almak oluyor',
      superpower: 'bugları görebilmek ya da hiç uyumadan kod yazabilmek hangisi daha iyi bilmiyorum',
      embarrassing: 'bi toplantıda kamerayı açık unutup yüzümü dışarı verdim mute da açmamıştım harbi mi',
      elsewhere: 'kyotoda bi tapınakta olurdum kimse bana deploy ettin mi diye sormazdı'
    }
  }
];
