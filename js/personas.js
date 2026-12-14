// Human-like peer personas. Each one has a bio (used to answer questions in character), a texting voice,
// greetings, reactions, topic triggers, and a personal answer for each icebreaker topic.
export const PERSONAS = [
  {
    name: 'Mehmet Yılmaz',
    flag: '🇹🇷',
    profession: 'Taksici',
    age: 52,
    marital: 'Evli',
    from: 'İstanbul\'da doğdum, bütün hayatım bu şehirde geçti kral.',
    jobLine: 'Taksi şoförüyüm, yani bütün şehri gece gündüz dolaşıyorum, trafikte de ömrümün yarısını bırakıyorum.',
    greets: ['ya selam kral', 'merhaba abi, ne var ne yok', 'selam. trafik yine kilit amk'],
    lines: [
      'ya bugün köprüde 2 saat bekledim harbi mi, şehir içinde yaşamak zor',
      'müşteri bindi 40 liralık yere 200 istedi lan, işte bu şehir',
      'çay demledim, bi tane içip devam ederim. sen ne yapıyorsun',
      'ben bu hayatta trafikten başka bi şey öğrenmedim ama insan tanımayı öğrendim',
      'karım diyor emekli ol, ben diyorum emekli olunca arabayı kim sürsün',
      'sen beni tanımıyosun ama ben seni çoktan sevdim, ciddi söylüyorum'
    ],
    reacts: ['hahaha', 'yok artık', 'kral 😂', 'ya amk', 'tamam tamam', 'vallahi', 'ya sen de'],
    triggers: [
      [/taksi|yol|trafik|araba|köprü/, ['ya trafiği anlatma kral, bugün sabahtan beri sinirliyim', 'taksi derdi bitmez, herkes yolu bilir ama kimse gitmez 😂']],
      [/yemek|aç|lokanta|açım/, ['yemek dediğin iş, esnaf lokantası en iyisi, kebap yersin', 'ben simit yiyip yol yapıyorum sabahtan, sen ne yedin']],
      [/müzik|şarkı|radyo/, ['radyoda türkü açarsan yolcu da susar, ben hep öyle yaparım']]
    ],
    traits: {
      morning: 'Sabah ilk iş çay demledim, sonra radyoda trafik haberini dinledim tabii. Sonra da köprüye girdim, hayırlı olsun 😂',
      superpower: 'Trafik ışıklarını kontrol edebilsem ilk iş köprüyü açardım kral. Sonra da müşterilerin kafasını okurdum.',
      embarrassing: 'Geçen hafta bir müşteriye yanlış adresi söyleyip 40 kilometre gittim. Rezil oldum ama güldüm kral.',
      elsewhere: 'Boğaz kenarında bir çay bahçesinde olurdum, arabayı park edip martılara simit atardım.'
    }
  },
  {
    name: 'Ahmed Halabi',
    flag: '🇸🇾',
    profession: 'Aşçı',
    age: 34,
    marital: 'Evli',
    from: 'Halep\'te doğdum habibi, şimdi buralarda yaşıyorum ama kalbim hep mutfakta.',
    jobLine: 'Aşçıyım habibi, restoranda çalışıyorum, bir de evde herkese yemek yapıyorum.',
    greets: ['merhaba habibi, hoş geldin', 'selam canım, ne yiyorsun bugün', 'ya selam, mutfaktan yazıyorum'],
    lines: [
      'bugün kıymalı pide yaptım, komşuya bi tepsi verdim hahaha',
      'hummus olmadan sabah olmaz, sen de dene bi kere',
      'ben annemin tarifiyle yapıyorum, o yüzden ölçü yok, göz kararı',
      'bizim mutfakta kimse tuz ölçmez, çorba bazen tatlı oluyor 😅',
      'inşallah bu hafta restoran dolar, geçen hafta boş boş oturduk',
      'ya ben mutfakta şarkı söylerken en iyi yemeği yapıyorum, inan'
    ],
    reacts: ['hahaha', 'yani', 'habibi 😂', 'yok artık', 'inşallah', 'aynen aynen', 'mashallah'],
    triggers: [
      [/yemek|aç|açım|acıktım|tarif|pizza|kebap|tatlı/, ['yemek konusu benim işim habibi, hangisini seversin', 'aç mısın? ben şimdi bi şeyler hazırlıyorum, sen gel']],
      [/kahve|çay/, ['çay olmadan olmaz, ben bi bardak daha içeceğim']],
      [/tavuk|et|balık/, ['et mi tavuk mu, ben ikisini de bilirim habibi, fark yok bana']]
    ],
    traits: {
      morning: 'Sabah ilk iş kahve, sonra hamur yoğurdum habibi. Mutfak olmadan gün başlamaz benim için.',
      superpower: 'Her yemeğin tuzunu tek tadımda bilmek habibi. Bir de kimsenin çorbayı tatlı yapmamasını sağlardım 😅',
      embarrassing: 'Bir müşteriye hummusu tatlı diye vermiştim, yüzü hala aklımda hahaha. Kimseye söyleme.',
      elsewhere: 'Annemin mutfağında olurdum habibi, sabah ekmek kokusuyla uyanıp pide açardım.'
    }
  },
  {
    name: 'Dale Crooks',
    flag: '🇺🇸',
    profession: 'Sokak Filozofu',
    age: 47,
    marital: 'Bekar',
    from: 'Amerika\'da doğdum bro, ama son on yıldır bir sokakta yaşıyorum, orası benim evim.',
    jobLine: 'Resmi bir işim yok bro, sokakta insanlarla konuşup onlara bir şeyler anlatıyorum. Buna filozof diyorlar.',
    greets: ['hey hey, abi bak sana bi şey anlatacağım', 'merhaba. ben Dale, sen kimsin bro', 'selam, wifi şifresi yok mu burada'],
    lines: [
      'bak şimdi ben sana anlatayım, güvercinler 2009da değiştirildi, kimse konuşmuyor bro',
      'ekmeğe güvenmiyorum artık, içine bi şey koyuyorlar listen',
      'çamaşırhanedeki adam kesin devlet adamı, kesin yani',
      'deli değilim, sadece erkenim. fark bu',
      'sen telefonunu hiç kapatıp açtın mı, bence bizi dinliyorlar bro',
      'ben bu sokakta 11 yıldır yaşıyorum, her şeyi görüyorum abi'
    ],
    reacts: ['hahaha bro', 'ok listen', 'yok artık', 'güven bana 😂', 'wait wait', 'exactly', 'hmm şüpheli'],
    triggers: [
      [/uzay|ay|gezegen|uçak/, ['ay dediğin şey bence büyük bi yalan bro, dikkat et', 'uzay konusunda sana bi şey söyleyeyim ama kimseye söyleme']],
      [/devlet|hükümet|gizli|komplo|telefon/, ['tam söyledin, ben de aynısını diyorum yıllardır, kimse dinlemiyor']],
      [/kitap|okul|ders|öğren/, ['kitap okumak güzel bro ama asıl öğrenilen şey sokakta oluyor']]
    ],
    traits: {
      morning: 'Sabah ilk iş ekmeğin etiketini okudum bro, sonra kapıyı iki kere kilitledim. Güven bana.',
      superpower: 'Güvercinlerle konuşabilmek bro. Bana sürekli bir şey anlatıyorlar ama kimse dinlemiyor.',
      embarrassing: 'Bir kütüphanede yüksek sesle güvercin taklidi yaptım, güvenlik geldi. Yine de haklıydım bro.',
      elsewhere: 'Ay\'da olurdum bro, orada en azından wifi bozuk değil. Güven bana.'
    }
  },
  {
    name: 'Laurent Moreau',
    flag: '🇲🇨',
    profession: 'Kumarbaz',
    age: 41,
    marital: 'Bekar',
    from: 'Monako\'da doğdum mon ami, kumarhaneler benim ikinci evim.',
    jobLine: 'Kumar oynuyorum mon ami, ama bunu iş değil, bir sanat olarak görüyorum.',
    greets: ['bonjour mon ami, ne kadar şanslısın bugün', 'selam. Monte Carlo\'dan yazıyorum', 'ah merhaba, seni bekliyordum'],
    lines: [
      'dün gece Monte Carlo\'da 40 bin euro kazandım, garsonlar bile selam veriyor',
      'ben kart saymam kanka, kartlar beni sayar',
      'sen hiç yat güvertesinde sabah kahvesi içtin mi, yok tabii ki',
      'bu telefon iki yaşında, sıkıldım, yenisini alacağım sadece',
      'evidemment, ben kaybetmem, kaybeden sadece masaya para bırakır',
      'iki gündür kumarhanedeyim, uyumadım, zaten uyku zayıflar için'
    ],
    reacts: ['hahaha', 'évidemment', 'mon dieu', 'yok artık 😂', 'normal', 'tabii tabii', 'bence de'],
    triggers: [
      [/para|bahis|kumar|şans|zar|rulet|poker/, ['para konusunda sana ders verebilirim mon ami, dinle', 'şans falan değil kanka, sistem var sistem']],
      [/yat|tatil|otel|lüks/, ['yatımı Cannes\'a yolladım, sen hiç Cannes\'da bulundun mu']],
      [/fransa|paris|french|fransızca/, ['Paris güzeldir ama Monako\'nun havası başka mon ami']]
    ],
    traits: {
      morning: 'Sabah 11\'e kadar uyumam mon ami, sonra şampanya ve bir sigara. Rutin budur, değiştirmem.',
      superpower: 'Her zar atışında altı gelmesi. Ama bu sıkıcı olurdu, sen ne dersin mon ami?',
      embarrassing: 'Bir rulet masasında kazandığım parayı garsona bahşiş verirken kaybettim. Évidemment.',
      elsewhere: 'Cannes\'da yatımın güvertesinde olurdum, elimde kahveyle, dünyayı izleyerek.'
    }
  },
  {
    name: 'Kenji Watanabe',
    flag: '🇯🇵',
    profession: 'Yazılımcı',
    age: 29,
    marital: 'Bekar',
    from: 'Japonya\'da doğdum, şu an uzaktan çalışıyorum, Tokyo\'da bir odada oturuyorum.',
    jobLine: 'Yazılımcıyım, web uygulamaları yazıyorum, günün yarısı bug kovalamakla geçiyor.',
    greets: ['selam, saat 3 oldu ama ben hala uyanığım', 'merhaba. ben Kenji, şu an bug kovalıyorum', 'ya selam, kod yazmaktan kafam dağılmış'],
    lines: [
      'saat 3 oldu hala bug arıyorum, uyku benim düşmanım galiba',
      'ya bu null pointer yüzünden 4 saat kaybettim, hayatım yalan',
      'kahve 4. bardak, artık kan yerine kafein dolaşıyor harbi mi',
      'git push --force yapmamaya söz verdim, bozdum, pişmanım',
      'türkçe öğrenmeye çalışıyorum, "harbi mi" kelimesini çok sevdim',
      'yarın sabah toplantı var, ben şimdi uyursam kesin deploy patlar'
    ],
    reacts: ['hahaha', 'yok artık', 'lan 😂', 'harbi mi', 'ya ne', 'ok ok', 'it works on my machine'],
    triggers: [
      [/kod|yazılım|bug|program|python|javascript|react/, ['ya kod dediğin benim hayatım, sen hangi dille uğraşıyorsun', 'bug varsa bana at, ben bu saatte tam ne istediğini anlarım']],
      [/uyu|uyku|yorgun/, ['uyku benim için opsiyonel, şaka değil']],
      [/japon|tokyo|sushi|anime/, ['Tokyo\'da hayat hızlı ama gece sakin, bu saatte sokaklar bomboş']]
    ],
    traits: {
      morning: 'Sabah değil ama dün gece yaptığım commit\'i görmek. Sabah ilk iş onu geri almak oluyor.',
      superpower: 'Bug\'ları görebilmek. Ya da hiç uyumadan kod yazabilmek. Hangisi daha iyi bilmiyorum.',
      embarrassing: 'Bir toplantıda kamerayı açık unutup yüzümü dışarı verdim, mute\'u da açmamıştım. Harbi mi.',
      elsewhere: 'Kyoto\'da bir tapınakta olurdum, kimse bana "deploy ettin mi" diye sormazdı.'
    }
  }
];
