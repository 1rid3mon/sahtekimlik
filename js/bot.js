// Peer bot: classifies the user's message and replies in character like a real person texting.
// Replies are lowercased and loosely punctuated, then split into a few bubbles.
import { PERSONAS } from './personas.js';
import { ICEBREAKER_DECK } from './data/prompts.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Generic peer reactions for messages the bot has no specific answer for.
const REACTIONS = ['harbi mi diyosun', 'yok artık amk', 'valla öyle kral', 'sen ne dion ya haha', 'hahaha ciddi misin', 'ya bak bunu hiç düşünmemiştim'];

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

// ---- Texting humanizer ----
// Turkish-aware case mapping (I -> ı, İ -> i) so dotted and dotless letters survive.
function trLower(s) {
  return s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
}

function trUpper(s) {
  return s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
}

function humanize(raw) {
  let s = raw.replace(/\s+/g, ' ').trim();
  if (!s) return '';

  // Casing: mostly lowercase, sometimes a capital first letter, rarely all caps on excitement.
  const r = Math.random();
  if (r < 0.05 && s.length < 60) {
    s = trUpper(s);
  } else if (r < 0.2) {
    s = trLower(s);
    s = s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  } else {
    s = trLower(s);
  }

  // Light punctuation tidying: no trailing dots, most commas dropped.
  if (Math.random() < 0.8) s = s.replace(/\.+$/, '');
  if (Math.random() < 0.7) s = s.replace(/,/g, '');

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
  secret: /\bsır|\bsir\b|sırrın|sirrin|gizli bi şey|gizli bir şey|gizlin ne|sakladığın|sakladığın|itiraf/i,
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
  food: /yemek|aç|açım|acıktım|tarif|pizza|kebap|kahvaltı|yedin/i,
  music: /müzik|şarkı|radyo|dinle/i,
  question: /\?$|^(ne|neden|niye|nasıl|kim|hangi|kaç|nerede|neden)\b/i
};

function bioAnswer(persona, t) {
  if (RX.secret.test(t)) return persona.secret;
  if (RX.who.test(t)) return `ben ${persona.name.split(' ')[0]}, ${persona.profession.toLowerCase()} olarak çalışıyorum`;
  if (RX.where.test(t)) return persona.from;
  if (RX.doing.test(t)) return persona.jobLine;
  if (RX.job.test(t)) return `mesleğim ${persona.profession.toLowerCase()}. ${persona.jobLine}`;
  if (RX.age.test(t)) return `${persona.age} yaşındayım`;
  if (RX.marital.test(t)) return `durumum: ${persona.marital.toLowerCase()}`;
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

    // Direct answers first: secrets, identity, job, age, marital status.
    const bio = bioAnswer(persona, t);
    if (bio) return [bio];

    if (RX.insult.test(t)) {
      return [pick(['hahaha sert ya öyle deme be', 'ya biraz yumuşa kral ne bu şimdi', 'harbi mi diyosun şimdi'])];
    }

    if (RX.compliment.test(t)) {
      return [pick(['sağol kral çok naziksin', 'öyle mi ya teşekkürler sen de iyisin'])];
    }

    if (RX.howAreYou.test(t)) {
      return [pick(['iyiyim kral sen nasılsın', 'fena değil bugün biraz yorgunum ama iyiyim sen nasılsın'])];
    }
    if (RX.greet.test(t) && turns <= 2) {
      return [pick(['selam kral ne var ne yok', 'merhaba hoş geldin'])];
    }

    if (RX.thanks.test(t)) return [pick(['rica ederim kral', 'ne demek ya'])];
    if (RX.bye.test(t)) return [pick(['tamam kral görüşürüz kendine iyi bak', 'hoşça kal'])];
    if (RX.laugh.test(t)) return [pick(['hahaha güldürdün beni', 'ya ben de güldüm 😂'])];
    if (RX.yes.test(t)) return [pick(['tamam kral', 'öyle olsun'])];
    if (RX.no.test(t)) return [pick(['tamam sorun değil', 'olur öyle olsun'])];

    for (const [re, lines] of persona.triggers) {
      if (re.test(t)) return [pick(lines)];
    }

    if (RX.food.test(t)) return ['yemek lafı açıldı karnım guruldadı şimdi'];
    if (RX.music.test(t)) return ['müzik iyi şey ya, sen ne dinlersin genelde'];

    // Questions and everything else get a natural, relatable reaction rather than a canned dodge.
    if (RX.question.test(t)) {
      return [pick(['valla bilmiyorum ki bu konuda', 'hmm açıkçası emin değilim bi bakalım', 'ya bunu nasıl anlatsam bilemedim'])];
    }
    return [pick(REACTIONS)];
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
