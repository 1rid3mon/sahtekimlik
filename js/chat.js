// Chat view: renders messages, the icebreaker drawer, typing indicator and the composer helpers.
import { ICEBREAKER_DECK, ACTION_DICE } from './data/prompts.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const $ = (id) => document.getElementById(id);

export function renderPeerHeader(peer) {
  $('peer-flag').textContent = peer.flag;
  $('peer-name').textContent = peer.name;
  $('peer-profession').textContent = peer.profession;
  $('peer-age').textContent = `${peer.age} yaş`;
  $('peer-marital').textContent = peer.marital;
  $('peer-status').textContent = 'çevrimiçi';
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
  card.innerHTML = '<p class="text-xs uppercase tracking-wider text-mint"></p><p class="font-semibold"></p>';
  card.querySelector('p').textContent = title;
  card.querySelectorAll('p')[1].textContent = body;
  messages().appendChild(card);
  scrollDown();
}

// Temporary, dismissable prompt card shown in the chat flow (not a sticky header).
export function appendPromptCard(title, body) {
  const card = document.createElement('div');
  card.className = 'fade-in mx-auto max-w-md rounded-2xl border border-mint/30 bg-mint/5 p-4 text-center space-y-1 relative';
  card.innerHTML = '<button type="button" aria-label="Kapat" class="absolute top-2 right-3 text-zinc-500 hover:text-zinc-100">✕</button><p class="text-xs uppercase tracking-wider text-mint"></p><p class="font-semibold"></p>';
  card.querySelector('p').textContent = title;
  card.querySelectorAll('p')[1].textContent = body;
  card.querySelector('button').addEventListener('click', () => card.remove());
  messages().appendChild(card);
  scrollDown();
}

export function showTyping(on) {
  let el = $('typing');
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
  closeIcebreakers();
}

// Icebreaker drawer: a bottom sheet with 4 categorized questions. Tapping one sends it into the chat.
export function renderIcebreakers(onUse) {
  const list = $('ice-list');
  list.innerHTML = '';
  ICEBREAKER_DECK.forEach((group) => {
    const head = document.createElement('p');
    head.className = 'text-xs uppercase tracking-wider text-zinc-500 pt-2';
    head.textContent = group.cat;
    list.appendChild(head);
    group.items.forEach((item) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'w-full text-left rounded-xl border border-edge bg-ink hover:border-neon px-4 py-3 text-sm transition';
      b.textContent = item.text;
      b.addEventListener('click', () => onUse(item.text));
      list.appendChild(b);
    });
  });
}

export function openIcebreakers() {
  $('ice-drawer').classList.remove('translate-y-full');
  $('ice-backdrop').classList.remove('hidden');
  $('btn-ice').setAttribute('aria-expanded', 'true');
}

export function closeIcebreakers() {
  const drawer = $('ice-drawer');
  if (!drawer) return;
  drawer.classList.add('translate-y-full');
  $('ice-backdrop').classList.add('hidden');
  $('btn-ice').setAttribute('aria-expanded', 'false');
}

export function toggleIcebreakers() {
  if ($('ice-drawer').classList.contains('translate-y-full')) openIcebreakers();
  else closeIcebreakers();
}

export function rollDice() {
  return pick(ACTION_DICE);
}

function messages() { return $('messages'); }
function scrollDown() { const m = messages(); m.scrollTop = m.scrollHeight; }
