// Peer bot: classifies the user's message (greeting, question about bio, compliment, insult, icebreaker answer,
// generic statement), replies in character, references the user's words, and falls back gracefully.
import { PERSONAS } from './personas.js';
import { ICEBREAKER_DECK } from './data/prompts.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function pickPersona() {
  return PERSONAS[Math.floor(Math.random() * PERSONAS.length)];
}

// 2 to 4 seconds, longer for longer messages.
export function typingDelay(text) {
  const base = 1800 + text.length * 45 + Math.random() * 500;
  return Math.min(4000, Math.max(2000, base));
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

// Answer in character to a question about the persona's bio. Returns null if the message is not such a question.
function bioAnswer(persona, t) {
  if (RX.who.test(t)) return `Ben ${persona.name}, ${persona.profession.toLowerCase()} olarak çalışıyorum. Sen kimsin peki?`;
  if (RX.where.test(t)) return persona.from;
  if (RX.doing.test(t)) return persona.jobLine;
  if (RX.job.test(t)) return `Mesleğim ${persona.profession.toLowerCase()}. ${persona.jobLine}`;
  if (RX.age.test(t)) return `${persona.age} yaşındayım. Sen kaç yaşındasın?`;
  if (RX.marital.test(t)) return `Durumum: ${persona.marital.toLowerCase()}. Sen nasılsın bu konuda?`;
  return null;
}

// Answer a specific icebreaker in character, using the persona's trait for that topic.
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
      // Small pause between consecutive messages, like a person hitting send and continuing.
      later(next, 300 + Math.random() * 600);
    }, item.delay ?? typingDelay(item.text));
  }

  function enqueue(text, delay) {
    queue.push({ text, delay });
    if (!busy) next();
  }

  // Build the reply for a user message. Returns an array of reply strings (1 or 2 messages).
  function buildReplies(userText) {
    const raw = userText.trim();
    const t = raw.toLowerCase();
    turns += 1;

    // 1. Icebreaker card sent by the user: answer that specific question.
    const topic = ICEBREAKER_TOPIC.get(raw);
    if (topic) {
      const ans = icebreakerAnswer(persona, topic);
      if (ans) return [ans, pickUnused(persona.reacts)];
    }

    // 2. Direct questions about the persona's bio.
    const bio = bioAnswer(persona, t);
    if (bio) return [bio];

    // 3. Insults.
    if (RX.insult.test(t)) {
      return [pick([
        `Ya ${quote(raw)} dedin, sert ama anlıyorum. Biraz yumuşayalım mı?`,
        `Hmm, ${quote(raw)} demen canımı sıktı biraz. Yine de konuşmaya devam edelim mi?`
      ])];
    }

    // 4. Compliments.
    if (RX.compliment.test(t)) {
      return [pick([
        `Teşekkürler, sen de fena değilsin gibi. ${quote(raw)} dediğin için sağol.`,
        'Öyle mi, çok sevindim. Sen de ilginç birisin galiba.'
      ])];
    }

    // 5. Greetings and how-are-you.
    if (RX.howAreYou.test(t)) {
      return [pick([
        'İyiyim kral, sen nasılsın? Bugün ne yaptın?',
        'Fena değil, sen nasılsın? Anlat bakalım.'
      ])];
    }
    if (RX.greet.test(t) && turns <= 2) {
      return [pick(['Selam, hoş geldin. Ne var ne yok?', 'Merhaba! Hadi biraz tanışalım.'])];
    }

    // 6. Thanks, goodbye, laughter, yes/no.
    if (RX.thanks.test(t)) return [pick(['Rica ederim, önemli değil.', 'Ne demek, bir şey değil.'])];
    if (RX.bye.test(t)) return [pick(['Tamam, görüşürüz o zaman. Kendine iyi bak.', 'Hoşça kal, dikkatli ol.'])];
    if (RX.laugh.test(t)) return [pick(['Hahaha, güldürdün beni.', 'Ya gerçekten komik bir şeydi, 😂'])];
    if (RX.yes.test(t)) return [pick([`Güzel, ${quote(raw)} dediğine göre devam edelim.`, 'Tamam, o zaman anlat bakalım.'])];
    if (RX.no.test(t)) return [pick(['Peki, sorun değil. Başka bir şey soralım mı?', 'Anladım, o zaman başka konuya geçelim.'])];

    // 7. Topic triggers from the persona's own lists.
    for (const [re, lines] of persona.triggers) {
      if (re.test(t)) return [pick(lines)];
    }

    // 8. Food and music keyword fallbacks.
    if (RX.food.test(t)) return ['Yemek lafı açıldı, karnım guruldadı şimdi. Sen ne yemeyi seversin?'];
    if (RX.music.test(t)) return ['Müzik iyi şey. Sen ne dinliyorsun genelde?'];

    // 9. Questions the bot cannot map to a bio answer: react to the question itself.
    if (RX.question.test(raw)) {
      return [pick([
        `Hmm, "${quote(raw)}" diye sordun ya, bunu tam bilemedim. Sen ne düşünüyorsun?`,
        'İyi soru ama açıkçası emin değilim. Senin cevabın ne?'
      ])];
    }

    // 10. Generic fallback that references the user's words.
    if (raw.length < 6) {
      return [pick([`"${raw}" mı? Biraz daha anlatır mısın?`, 'Tam anlamadım, biraz daha açar mısın?'])];
    }
    return [
      pick([
        `"${quote(raw)}" ilginç, devam et anlat.`,
        `${quote(raw)} dedin ya, bunu biraz açabilir misin?`,
        `Hmm, ${quote(raw)}. Peki sence neden öyle?`
      ]),
      ...(Math.random() < 0.4 ? [pick(persona.reacts)] : [])
    ];
  }

  return {
    greet() {
      enqueue(pickUnused(persona.greets), 1400 + Math.random() * 800);
    },
    respondTo(userText) {
      const replies = buildReplies(userText);
      replies.forEach((text, i) => enqueue(text, i === 0 ? undefined : 1500 + Math.random() * 500));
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
