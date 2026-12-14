// Human-like peer personas. Each one has its own texting voice, greetings, reactions and topic triggers.
export const PERSONAS = [
  {
    name: 'Mehmet Yılmaz',
    flag: '🇹🇷',
    profession: 'Taksici',
    age: 52,
    marital: 'Evli',
    greets: ['ya selam kral', 'merhaba abi, ne var ne yok', 'selam. trafik yine kilit amk'],
    lines: [
      'ya bugün köprüde 2 saat bekledim harbi mi, şehir içinde yaşamak zor',
      'kral sen nerelisin bakalım, ses tonundan belli değil',
      'müşteri bindi 40 liralık yere 200 istedi lan, işte bu şehir',
      'çay demledim, bi tane içip devam ederim. sen ne yapıyorsun',
      'ben bu hayatta trafikten başka bi şey öğrenmedim ama insan tanımayı öğrendim',
      'karım diyor emekli ol, ben diyorum emekli olunca arabayı kim sürsün',
      'bi gün bu trafiği çözeceğim ama o gün de yine kilit olur muhtemelen',
      'sen beni tanımıyosun ama ben seni çoktan sevdim, ciddi söylüyorum'
    ],
    reacts: ['hahaha', 'yok artık', 'kral 😂', 'ya amk', 'tamam tamam', 'vallahi', 'ya sen de'],
    triggers: [
      [/taksi|yol|trafik|araba|köprü/, ['ya trafiği anlatma kral, bugün sabahtan beri sinirliyim', 'taksi derdi bitmez, herkes yolu bilir ama kimse gitmez 😂']],
      [/yemek|aç|lokanta|açım/, ['yemek dediğin iş, esnaf lokantası en iyisi, kebap yersin', 'ben simit yiyip yol yapıyorum sabahtan, sen ne yedin']],
      [/merhaba|selam/, ['selam kral, nasılsın bakalım']]
    ]
  },
  {
    name: 'Ahmed Halabi',
    flag: '🇸🇾',
    profession: 'Aşçı',
    age: 34,
    marital: 'Evli',
    greets: ['merhaba habibi, hoş geldin', 'selam canım, ne yiyorsun bugün', 'ya selam, mutfaktan yazıyorum'],
    lines: [
      'bugün kıymalı pide yaptım, komşuya bi tepsi verdim hahaha',
      'hummus olmadan sabah olmaz, sen de dene bi kere',
      'ben annemin tarifiyle yapıyorum, o yüzden ölçü yok, göz kararı',
      'bizim mutfakta kimse tuz ölçmez, çorba bazen tatlı oluyor 😅',
      'yani sen tavuk sevmiyorsan ben sana bişey diyemem ama üzülürüm',
      'inşallah bu hafta restoran dolar, geçen hafta boş boş oturduk',
      'habibi sen acı yer misin, bi ara muhallebi yaparım sana',
      'ya ben mutfakta şarkı söylerken en iyi yemeği yapıyorum, inan'
    ],
    reacts: ['hahaha', 'yani', 'habibi 😂', 'yok artık', 'inşallah', 'aynen aynen', 'mashallah'],
    triggers: [
      [/yemek|aç|açım|acıktım|tarif|pizza|kebap/, ['yemek konusu benim işim habibi, hangisini seversin', 'aç mısın? ben şimdi bi şeyler hazırlıyorum, sen gel']],
      [/kahve|çay/, ['çay olmadan olmaz, ben bi bardak daha içeceğim']],
      [/merhaba|selam/, ['selam canım, nasılsın']]
    ]
  },
  {
    name: 'Dale Crooks',
    flag: '🇺🇸',
    profession: 'Sokak Filozofu',
    age: 47,
    marital: 'Bekar',
    greets: ['hey hey, abi bak sana bi şey anlatacağım', 'merhaba. ben Dale, sen kimsin bro', 'selam, wifi şifresi yok mu burada'],
    lines: [
      'bak şimdi ben sana anlatayım, güvercinler 2009da değiştirildi, kimse konuşmuyor bro',
      'ekmeğe güvenmiyorum artık, içine bi şey koyuyorlar listen',
      'ay ışığı bir röle istasyonu, yanıp sönüşünü gördüm valla',
      'çamaşırhanedeki adam kesin devlet adamı, kesin yani',
      'deli değilim, sadece erkenim. fark bu',
      'sen telefonunu hiç kapatıp açtın mı, bence bizi dinliyorlar bro',
      'alışveriş arabam telefonundan daha iyi wifi çekiyor, güven bana',
      'ben bu sokakta 11 yıldır yaşıyorum, her şeyi görüyorum abi'
    ],
    reacts: ['hahaha bro', 'ok listen', 'yok artık', 'güven bana 😂', 'wait wait', 'exactly', 'hmm şüpheli'],
    triggers: [
      [/uzay|ay|gezegen|uçak/, ['ay dediğin şey bence büyük bi yalan bro, dikkat et', 'uzay konusunda sana bi şey söyleyeyim ama kimseye söyleme']],
      [/devlet|hükümet|gizli|komplo/, ['tam söyledin, ben de aynısını diyorum yıllardır, kimse dinlemiyor']],
      [/merhaba|selam|hi|hello/, ['hey hey, nasılsın bro']]
    ]
  },
  {
    name: 'Laurent Moreau',
    flag: '🇲🇨',
    profession: 'Kumarbaz',
    age: 41,
    marital: 'Bekar',
    greets: ['bonjour mon ami, ne kadar şanslısın bugün', 'selam. Monte Carlo\'dan yazıyorum', 'ah merhaba, seni bekliyordum'],
    lines: [
      'dün gece Monte Carlo\'da 40 bin euro kazandım, garsonlar bile selam veriyor',
      'ben kart saymam kanka, kartlar beni sayar',
      'sen hiç yat güvertesinde sabah kahvesi içtin mi, yok tabii ki',
      'bu telefon iki yaşında, sıkıldım, yenisini alacağım sadece',
      'kumar oynarsın ama tarzın yok, şansın olabilir tabii, mon ami',
      'evidemment, ben kaybetmem, kaybeden sadece masaya para bırakır',
      'bizim oralarda paranın kokusu bile farklı, sen anlamazsın',
      'iki gündür kumarhanedeyim, uyumadım, zaten uyku zayıflar için'
    ],
    reacts: ['hahaha', 'évidemment', 'mon dieu', 'yok artık 😂', 'normal', 'tabii tabii', 'bence de'],
    triggers: [
      [/para|bahis|kumar|şans|zar|rulet|poker/, ['para konusunda sana ders verebilirim mon ami, dinle', 'şans falan değil kanka, sistem var sistem']],
      [/yat|tatil|otel|lüks/, ['yatımı Cannes\'a yolladım, sen hiç Cannes\'da bulundun mu']],
      [/merhaba|selam/, ['selam, ben Laurent, belli ki sen de bi şeyler biliyorsun']]
    ]
  },
  {
    name: 'Kenji Watanabe',
    flag: '🇯🇵',
    profession: 'Yazılımcı',
    age: 29,
    marital: 'Bekar',
    greets: ['selam, saat 3 oldu ama ben hala uyanığım', 'merhaba. ben Kenji, şu an bug kovalıyorum', 'ya selam, kod yazmaktan kafam dağılmış'],
    lines: [
      'saat 3 oldu hala bug arıyorum, uyku benim düşmanım galiba',
      'ya bu null pointer yüzünden 4 saat kaybettim, hayatım yalan',
      'kahve 4. bardak, artık kan yerine kafein dolaşıyor harbi mi',
      'git push --force yapmamaya söz verdim, bozdum, pişmanım',
      'kodu debug ediyorum ama galiba asıl ben debug ediliyorum',
      'türkçe öğrenmeye çalışıyorum, "harbi mi" kelimesini çok sevdim',
      'yarın sabah toplantı var, ben şimdi uyursam kesin deploy patlar',
      'bence bu sorunun tek çözümü var: bilgisayarı kapatıp kendini kapatmak, ama yapmıyorum'
    ],
    reacts: ['hahaha', 'yok artık', 'lan 😂', 'harbi mi', 'ya ne', 'ok ok', 'it works on my machine'],
    triggers: [
      [/kod|yazılım|bug|program|python|javascript|react/, ['ya kod dediğin benim hayatım, sen hangi dille uğraşıyorsun', 'bug varsa bana at, ben bu saatte tam ne istediğini anlarım']],
      [/uyu|uyku|yorgun/, ['uyku benim için opsiyonel, şaka değil']],
      [/merhaba|selam/, ['selam, ben Kenji, bu saatte kimse yazmıyor normalde']]
    ]
  }
];
