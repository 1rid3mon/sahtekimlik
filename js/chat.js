// Chat view: renders messages, icebreaker cards, question/action cards and the composer.
import { ICEBREAKERS, QUESTION_CARDS, ACTION_DICE } from './data/prompts.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function renderPeerHeader(peer) {
  document.getElementById('peer-flag').textContent = peer.flag;
  document.getElementById('peer-name').textContent = peer.name;
  document.getElementById('peer-profession').textContent = peer.profession;
  document.getElementById('peer-age').textContent = `${peer.age} yaş`;
  document.getElementById('peer-marital').textContent = peer.marital;
  document.getElementById('peer-status').textContent = 'çevrimiçi';
}

export function appendMessage(text, from) {
  const wrap = document.createElement('div');
  wrap.className = `fade-in flex ${from === 'me' ? 'justify-end' : 'justify-start'}`;
  const bubble = document.createElement('div');
  bubble.className = `max-w-[78%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed whitespace-pre-wrap break-words ${from === 'me' ? 'bg-neon text-white rounded-br-sm' : 'bg-panel border border-edge rounded-bl-sm'}`;
  bubble.textContent = text;
  wrap.appendChild(bubble);
  messages().appendChild(wrap);
  scrollDown();
}

export function appendSystemCard(title, body) {
  const card = document.createElement('div');
  card.className = 'fade-in mx-auto max-w-md rounded-2xl border border-mint/30 bg-mint/5 p-4 text-center space-y-1';
  card.innerHTML = `<p class="text-xs uppercase tracking-wider text-mint"></p><p class="font-semibold"></p>`;
  card.querySelector('p').textContent = title;
  card.querySelectorAll('p')[1].textContent = body;
  messages().appendChild(card);
  scrollDown();
}

export function showTyping(on) {
  let el = document.getElementById('typing');
  if (on && !el) {
    el = document.createElement('div');
    el.id = 'typing';
    el.className = 'text-sm text-zinc-500 italic';
    el.textContent = 'yazıyor...';
    messages().appendChild(el);
    scrollDown();
  } else if (!on && el) {
    el.remove();
  }
}

export function clearChat() {
  messages().innerHTML = '';
  document.getElementById('cards-bar').innerHTML = '';
}

export function renderIcebreakers(onUse) {
  appendSystemCard('Buz kırıcı', pick(ICEBREAKERS));
  const bar = document.getElementById('cards-bar');
  bar.innerHTML = '';
  ICEBREAKERS.slice(0, 3).forEach((q) => bar.appendChild(chip(q, onUse)));
}

export function setCardsBar(onUse) {
  const bar = document.getElementById('cards-bar');
  bar.innerHTML = '';
  bar.appendChild(chip(pick(QUESTION_CARDS), onUse, 'Soru kartı'));
}

export function rollDice() {
  return pick(ACTION_DICE);
}

function chip(text, onUse, label = '') {
  const b = document.createElement('button');
  b.className = 'shrink-0 max-w-xs text-left text-sm rounded-xl border border-edge bg-panel hover:border-neon px-3 py-2';
  b.textContent = (label ? label + ': ' : '') + text;
  b.addEventListener('click', () => onUse(text));
  return b;
}

function messages() { return document.getElementById('messages'); }
function scrollDown() { const m = messages(); m.scrollTop = m.scrollHeight; }
