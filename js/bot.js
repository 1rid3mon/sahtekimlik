// Peer bot: classifies the user's message, replies in character, then rewrites the reply into casual texting style
// (mostly lowercase, dropped punctuation, slang, occasional typos, split into several bubbles).
import { PERSONAS } from './personas.js';
import { ICEBREAKER_DECK } from './data/prompts.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function pickPersona() {
  return PERSONAS[Math.floor(Math.random() * PERSONAS.length)];
}

// 1.6 to 3.8 seconds, longer for longer messages.
export function typingDelay(text) {
  const base = 1500 + text.length * 40 + Math.random() * 600;
  return Math.min(3800, Math.max(1600, base));
}

// Map an icebreaker question text to its topic id.
const ICEBREAKER_TOPIC = new Map(
  ICEBREAKER_DECK.flatMap((c) => c.items.map((i) => [i.text, i.id]))
);

// Short quote of the user's own words so replies feel attentive, never more than a few words.
function quote(text) {
  const words = text.trim().split(/\s+/).slice(0, 4).join(' ');
  return words.length > 28 ? words.slice(0, 28) + '…' : words;
}

// ---- Texting humanizer ----
// Turkish-aware case mapping (I -> ı, İ -> i) so dotted and dotless letters survive.
function trLower(s) {
  return s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
}

function trUpper(s) {
  return s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
}

// Informal spellings used by people texting on a phone.
const SLANG = [
  [/yapıyorsun/g, 'yapıyon'],
  [/napıyorsun/g, 'napıyon'],
  [/geliyorum/g, 'geliyom'],
  [/takılıyorum/g, 'takılıyom'],
  [/biliyorum/g, 'biliyom'],
  [/bilmiyorum/g, 'bilmiyom'],
  [/bir şey/g, 'bişi'],
  [/bişey/g, 'bişi'],
  [/ne oldu/g, 'noldu'],
  [/gerçekten/g, 'harbi'],
  [/ne yapıyon/g, 'ne yapıyon'],
  [/ne yapıyorsun/g, 'ne yapıyon']
];

const LETTERS_ONLY = /^[a-zçğıöşü]+$/i;

// Occasionally swap two adjacent letters or drop one, like a fast thumb on a phone keyboard.
function typo(word) {
  if (word.length < 4 || !LETTERS_ONLY.test(word) || Math.random() > 0.14) return word;
  const i = 1 + Math.floor(Math.random() * (word.length - 2));
  if (Math.random() < 0.6) return word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2);
  return word.slice(0, i) + word.slice(i + 1);
}

function humanize(raw) {
  let s = raw.replace(/\s+/g, ' ').trim();
  if (!s) return '';

  // Casing: usually all lowercase, sometimes a capital first letter, rarely ALL CAPS on excitement.
  const r = Math.random();
  if (r < 0.07 && s.length < 60) {
    s = trUpper(s);
  } else if (r < 0.2) {
    s = trLower(s);
    s = s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  } else {
    s = trLower(s);
  }

  // Punctuation: usually no trailing dot, often no commas, quotes mostly gone, question marks sometimes doubled.
  if (Math.random() < 0.8) s = s.replace(/\.+$/, '');
  if (Math.random() < 0.7) s = s.replace(/,/g, '');
  if (Math.random() < 0.6) s = s.replace(/["“”]/g, '');
  if (s.endsWith('?') && Math.random() < 0.35) s = s.replace(/\?$/, '??');

  // Informal spellings (applied on lowercase text).
  if (Math.random() < 0.7) {
    const low = trLower(s);
    s = SLANG.reduce((acc, [re, to]) => acc.replace(re, to), low);
  }

  // Typos on some words.
  s = s.split(' ').map(typo).join(' ');

  return s;
}

// Split a reply into several bubbles at sentence ends, about half the time.
function splitBubbles(text) {
  const parts = text.split(/(?<=[.!?])\s+/).map((p) => p.trim()).filter(Boolean);
  if (parts.length < 2 || Math.random() < 0.5) return [text];
  return parts;
}

const RX = {
  greet: /^(selam|merhaba|mrb|slm|hey|hi|hello|naber|nasılsın|nasilsin|iyi misin|günaydın|gunaydin|iyi akşamlar|iyi geceler)\b/i,
  howAreYou: /nasılsın|nasilsin|iyi misin|naber|ne haber|nasıl gidiyor/i,
  who: /kimsin|adın ne|ismin ne|adın nedir|sen kimsin/i,
  where: /nerelisin|nerede yaşıyorsun|nerdesin|nereden|nerede oturuyorsun|nerelerdesin/i,
  doing: /ne yapıyorsun|napıyorsun|ne yapiyorsun|napiyorsun|meşgul müsün|mesgul musun/i,
  job: /meslek|mesleğin|işin ne|ne iş yapıyorsun|ne iş yapiyorsun|çalışıyor musun|çalışıyorsun|nerede çalışıyorsun/i,
  age: /kaç yaşında|yaşın kaç|yaşın|kaç yaş/i,
  marital: /evli misin|bekar mısın|bekar misin|evlisin|medeni|eşin var|sevgilin var|çocuğun var/i,
  compliment: /güzel|tatlı|harika|süper|çok iyi|seviyorum|sempatik|zeki|komik|iyisin|bayıldım|mükemmel|aferin/i,
  insult: /aptal|salak|gerizekalı|manyak|dangalak|saçma|ahmak|geri zekalı|kapa çeneni|nefret/i,
  laugh: /haha|hehe|😂|🤣|lol|kkk|ahaha/i,
  thanks: /teşekkür|sağol|sağ ol|eyvallah|tşk/i,
  bye: /görüşürüz|hoşça kal|bay bay|güle güle|gitmem lazım/i,
  yes: /^(evet|tabii|tabi|olur|aynen|kesinlikle|tamam)\b/i,
  no: /^(hayır|yok|olmaz|değil)\b/i,
  food: /yemek|aç|açım|acıktım|tarif|pizza|kebap|tatlı|kahvaltı|yedin/i,
  music: /müzik|şarkı|radyo|dinle/i,
  question: /\?$/
};

function bioAnswer(persona, t) {
  if (RX.who.test(t)) return `ben ${persona.name}, ${persona.profession.toLowerCase()} olarak çalışıyorum. sen kimsin peki`;
  if (RX.where.test(t)) return persona.from;
  if (RX.doing.test(t)) return persona.jobLine;
  if (RX.job.test(t)) return `mesleğim ${persona.profession.toLowerCase()}. ${persona.jobLine}`;
  if (RX.age.test(t)) return `${persona.age} yaşındayım. sen kaç yaşındasın`;
  if (RX.marital.test(t)) return `durumum: ${persona.marital.toLowerCase()}. sen nasılsın bu konuda`;
  return null;
}

function icebreakerAnswer(persona, topicId) {
  return persona.traits?.[topicId] || null;
}

export function createBot(persona, onMessage, onTyping) {
  let timers = [];
  let queue = [];
  let busy = false;
  let turns = 0;
  const used = new Set();

  const later = (fn, ms) => {
    const t = setTimeout(() => {
      timers = timers.filter((x) => x !== t);
      fn();
    }, ms);
    timers.push(t);
  };

  // Avoid repeating the same line until the pool is exhausted.
  const pickUnused = (arr) => {
    const fresh = arr.filter((x) => !used.has(x));
    const choice = pick(fresh.length ? fresh : arr);
    used.add(choice);
    return choice;
  };

  function next() {
    const item = queue.shift();
    if (!item) {
      busy = false;
      return;
    }
    busy = true;
    onTyping(true);
    later(() => {
      onTyping(false);
      onMessage(item.text);
      // Short pause between bubbles, like a person hitting send and continuing.
      later(next, 250 + Math.random() * 500);
    }, item.delay ?? typingDelay(item.text));
  }

  function enqueue(text, delay) {
    if (!text) return;
    queue.push({ text, delay });
    if (!busy) next();
  }

  // Build the raw in-character reply for a user message. Returns an array of strings.
  function buildReplies(userText) {
    const raw = userText.trim();
    const t = raw.toLowerCase();
    turns += 1;

    const topic = ICEBREAKER_TOPIC.get(raw);
    if (topic) {
      const ans = icebreakerAnswer(persona, topic);
      if (ans) return [ans, pickUnused(persona.reacts)];
    }

    const bio = bioAnswer(persona, t);
    if (bio) return [bio];

    if (RX.insult.test(t)) {
      return [pick([
        `ya ${quote(raw)} dedin, sert ama anlıyorum. biraz yumuşayalım mı`,
        `hmm ${quote(raw)} demen canımı sıktı biraz. yine de konuşmaya devam edelim mi`
      ])];
    }

    if (RX.compliment.test(t)) {
      return [pick([
        `teşekkürler sen de fena değilsin gibi. ${quote(raw)} dediğin için sağol`,
        'öyle mi çok sevindim. sen de ilginç birisin galiba'
      ])];
    }

    if (RX.howAreYou.test(t)) {
      return [pick([
        'iyiyim kral sen nasılsın bugün ne yaptın',
        'fena değil sen nasılsın anlat bakalım'
      ])];
    }
    if (RX.greet.test(t) && turns <= 2) {
      return [pick(['selam hoş geldin ne var ne yok', 'merhaba hadi biraz tanışalım'])];
    }

    if (RX.thanks.test(t)) return [pick(['rica ederim önemli değil', 'ne demek bi şey değil'])];
    if (RX.bye.test(t)) return [pick(['tamam görüşürüz o zaman kendine iyi bak', 'hoşça kal dikkatli ol'])];
    if (RX.laugh.test(t)) return [pick(['hahaha güldürdün beni', 'ya gerçekten komik bi şeydi 😂'])];
    if (RX.yes.test(t)) return [pick([`güzel ${quote(raw)} dediğine göre devam edelim`, 'tamam o zaman anlat bakalım'])];
    if (RX.no.test(t)) return [pick(['peki sorun değil başka bi şey soralım mı', 'anladım o zaman başka konuya geçelim'])];

    for (const [re, lines] of persona.triggers) {
      if (re.test(t)) return [pick(lines)];
    }

    if (RX.food.test(t)) return ['yemek lafı açıldı karnım guruldadı şimdi. sen ne yemeyi seversin'];
    if (RX.music.test(t)) return ['müzik iyi şey. sen ne dinliyorsun genelde'];

    if (RX.question.test(raw)) {
      return [pick([
        `hmm "${quote(raw)}" diye sordun ya bunu tam bilemedim. sen ne düşünüyorsun`,
        'iyi soru ama açıkçası emin değilim. senin cevabın ne'
      ])];
    }

    if (raw.length < 6) {
      return [pick([`"${raw}" mı biraz daha anlatır mısın`, 'tam anlamadım biraz daha açar mısın'])];
    }
    return [
      pick([
        `"${quote(raw)}" ilginç devam et anlat`,
        `${quote(raw)} dedin ya bunu biraz açabilir misin`,
        `hmm ${quote(raw)}. peki sence neden öyle`
      ]),
      ...(Math.random() < 0.4 ? [pick(persona.reacts)] : [])
    ];
  }

  return {
    greet() {
      enqueue(humanize(pickUnused(persona.greets)), 1400 + Math.random() * 800);
    },
    respondTo(userText) {
      const bubbles = buildReplies(userText)
        .flatMap(splitBubbles)
        .map(humanize)
        .filter(Boolean);
      bubbles.forEach((text, i) => enqueue(text, i === 0 ? undefined : 900 + Math.random() * 700));
    },
    stop() {
      timers.forEach(clearTimeout);
      timers = [];
      queue = [];
      busy = false;
      onTyping(false);
    }
  };
}
