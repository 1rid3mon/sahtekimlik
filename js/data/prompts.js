// Icebreaker role cards, question cards and bot reply pools.
export const ICEBREAKERS = [
  'Bu sabah ilk ne yaptın?',
  'Hayatının en garip yolculuğu neydi?',
  'Bir süper gücün olsa ne olurdu?',
  'Son kez ne zaman yalan söyledin ve neden?',
  'Sana en çok güvendiren şey ne?'
];

export const QUESTION_CARDS = [
  'Son yediğin yemek neydi ve şimdi aklına gelince ne hissediyorsun?',
  'Çocukluğundan bir sır anlat.',
  'Eğer bugün şehri terk etmek zorunda olsan, valizinde ne olurdu?',
  'Hiç kimseye söylemediğin bir hayalin var mı?',
  'En son kimin için ağladın?'
];

export const ACTION_DICE = [
  'Bir şarkı mırıldan ve karşındakinin tahmin etmesini iste.',
  'Karakterinin yüzünü tarif et, sadece bir kelimeyle.',
  'Bir sır uydur ve bunu gerçekmiş gibi anlat.',
  'Bir dakika boyunca hiç ses çıkarmadan yaz (sadece noktalama).',
  'Karakterin bir yabancıya ne alacağını söylesin.',
  'Karşındakinden bir itiraf iste, sen önce bir itiraf yap.'
];

// Simulator reply pools keyed by mood, simple and absurd.
export const BOT_REPLIES = {
  greet: ['Selam! Sonunda biri çıktı.', 'Merhaba, sen de mi yalnızsın bu gece?', 'Hey! Hadi iyi bir hikaye anlatalım.'],
  generic: ['Hmm, bunu hiç düşünmemiştim...', 'Haha, bu çok garip ama seviyorum.', 'Bence bunun arkasında bir hikaye var.', 'Bunu sana sonra anlatırım, şimdi sıra sende.', 'Ciddi misin? Bence biraz abartıyorsun.', 'Tamam, sen kazandın bu turu.'],
  question: ['Bir sır için ne kadar para verirsin?', 'Sen hiç bir kedi gibi davrandın mı?', 'Sence insanlar gerçekten kim oldukları ile mi tanışıyor?']
};

export const REPORT_NOTE = 'Şikayetin alındı. Bu eşleşme sonlandırılacak.';
