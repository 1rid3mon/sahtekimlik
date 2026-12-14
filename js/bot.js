// Human-like peer bot: per-persona replies, a typing indicator, and realistic 2-4 second delays based on message length.
import { PERSONAS } from './personas.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function pickPersona() {
  return PERSONAS[Math.floor(Math.random() * PERSONAS.length)];
}

// 2 to 4 seconds, longer for longer messages.
export function typingDelay(text) {
  const base = 1800 + text.length * 45 + Math.random() * 500;
  return Math.min(4000, Math.max(2000, base));
}

export function createBot(persona, onMessage, onTyping) {
  let timers = [];
  let queue = [];
  let busy = false;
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

  return {
    greet() {
      enqueue(pickUnused(persona.greets), 1400 + Math.random() * 800);
    },
    respondTo(userText) {
      const t = userText.toLowerCase();
      let pool = null;
      for (const [re, lines] of persona.triggers) {
        if (re.test(t)) {
          pool = lines;
          break;
        }
      }
      const useTopic = pool && Math.random() < 0.7;
      enqueue(pickUnused(useTopic ? pool : persona.lines));
      // Sometimes a short follow-up reaction, like a real person.
      if (Math.random() < 0.3) {
        enqueue(pickUnused(persona.reacts), 1800 + Math.random() * 600);
      }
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
