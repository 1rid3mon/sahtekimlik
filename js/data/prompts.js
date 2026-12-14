// Icebreaker deck (4 categorized questions shown in the drawer), question cards, action dice and report note.
// Each icebreaker has an id (topic key). Personas answer each topic in character (see personas.js traits).
export const ICEBREAKER_DECK = [
  { cat: 'Tanışma', items: [{ id: 'morning', text: 'Bu sabah ilk ne yaptın?' }] },
  { cat: 'Eğlence', items: [{ id: 'superpower', text: 'Bir süper gücün olsa ne olurdu?' }] },
  { cat: 'Rezil', items: [{ id: 'embarrassing', text: 'En son ne zaman rezil oldun?' }] },
  { cat: 'Kaçış', items: [{ id: 'elsewhere', text: 'Burada olmasan nerede olurdun?' }] }
];

export const ICEBREAKERS = ICEBREAKER_DECK.flatMap((c) => c.items.map((i) => i.text));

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

export const REPORT_NOTE = 'Şikayetin alındı. Bu eşleşme sonlandırılacak.';
