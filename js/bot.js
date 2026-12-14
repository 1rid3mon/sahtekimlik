// Peer simulator: replies with delays, typing indicator, and occasional question cards.
import { BOT_REPLIES } from './data/prompts.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function createBot(onMessage, onTyping) {
  let timer = null;
  return {
    greet() {
      this.reply(pick(BOT_REPLIES.greet), 900);
    },
    reply(text, delay) {
      clearTimeout(timer);
      onTyping(true);
      const wait = delay ?? 900 + Math.min(text.length * 40, 2200);
      timer = setTimeout(() => {
        onTyping(false);
        onMessage(text);
      }, wait);
    },
    respondTo(userText) {
      const pool = Math.random() < 0.3 ? BOT_REPLIES.question : BOT_REPLIES.generic;
      this.reply(pick(pool));
    },
    stop() { clearTimeout(timer); onTyping(false); }
  };
}
