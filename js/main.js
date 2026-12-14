// App entry: screen routing, matchmaking flow, chat wiring, icebreaker drawer, own identity card and exit.
import { getPremade, randomCharacter, fromForm, renderCharacterCards } from './characters.js';
import { startRadar, playPing } from './radar.js';
import { createBot, pickPersona } from './bot.js';
import {
  renderPeerHeader, appendMessage, appendSystemCard, appendPromptCard, showTyping, clearChat,
  renderIcebreakers, closeIcebreakers, toggleIcebreakers, rollDice
} from './chat.js';
import { REPORT_NOTE, ICEBREAKERS } from './data/prompts.js';
import { startOnlineCounter } from './online.js';

const $ = (id) => document.getElementById(id);
let me = null;
let peer = null;
let bot = null;
let stopRadar = null;

function show(screen) {
  ['screen-select', 'screen-radar', 'screen-chat'].forEach((s) => $(s).classList.toggle('hidden', s !== screen));
}

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.add('hidden'), 2200);
}

// Matchmaking requires the user agreement to be accepted first.
function termsAccepted() {
  if ($('accept-terms').checked) return true;
  toast('Önce Kullanıcı Sözleşmesi\'ni kabul etmelisin');
  $('accept-terms').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('terms-hint').classList.replace('text-zinc-500', 'text-amber-300');
  return false;
}

function showTerms(on) {
  $('terms-modal').classList.toggle('hidden', !on);
}

// The player's own persona card: shown at match start and reopenable from the chat header.
function renderIdentity(c) {
  $('my-flag').textContent = c.flag;
  $('my-name').textContent = c.name;
  $('my-sub').textContent = `${c.profession} · ${c.age} yaş · ${c.marital}`;
  $('my-story').textContent = c.backstory || 'Geçmişini sen uydur.';
}

function showIdentity(on) {
  $('identity-modal').classList.toggle('hidden', !on);
}

function startMatch(character) {
  if (!termsAccepted()) return;
  me = character;
  show('screen-radar');
  $('radar-status').textContent = 'Eşleşme aranıyor...';
  $('radar-sub').textContent = 'Yakınlarında biri var mı diye bakıyoruz';
  $('radar-blips').innerHTML = '';
  playPing(520);
  stopRadar = startRadar($('radar-blips'), () => {
    peer = pickPersona();
    $('radar-status').textContent = 'Eşleşme bulundu!';
    $('radar-sub').textContent = `${peer.name} ile bağlanılıyor`;
    playPing(990);
    setTimeout(openChat, 900);
  });
}

function openChat() {
  show('screen-chat');
  clearChat();
  renderPeerHeader(peer);
  renderIdentity(me);
  bot = createBot(
    peer,
    (text) => appendMessage(text, 'peer'),
    (on) => showTyping(on)
  );
  renderIcebreakers(sendMessage);
  // Show the player's own character first; the peer's greeting comes after the card is dismissed.
  showIdentity(true);
  setTimeout(() => bot.greet(), 600);
  setTimeout(() => appendPromptCard('Buz kırıcı', ICEBREAKERS[Math.floor(Math.random() * ICEBREAKERS.length)]), 900);
}

function sendMessage(text) {
  const clean = (text || '').trim();
  if (!clean || !bot) return;
  closeIcebreakers();
  appendMessage(clean, 'me');
  $('input').value = '';
  bot.respondTo(clean);
}

function nextMatch() {
  if (bot) bot.stop();
  toast('Yeni eşleşme aranıyor...');
  startMatch(me);
}

// Leave the chat entirely: stop the bot, clear state, go back to the character lobby.
function leaveChat() {
  if (bot) bot.stop();
  bot = null;
  peer = null;
  me = null;
  clearChat();
  showIdentity(false);
  $('input').value = '';
  show('screen-select');
  toast('Sohbetten çıkıldı');
}

function init() {
  startOnlineCounter();
  renderCharacterCards($('character-grid'), getPremade(), (c) => startMatch(c));

  $('accept-terms').addEventListener('change', (e) => {
    if (e.target.checked) $('terms-hint').classList.replace('text-amber-300', 'text-zinc-500');
  });
  $('btn-terms').addEventListener('click', () => showTerms(true));
  $('btn-terms-close').addEventListener('click', () => showTerms(false));
  $('btn-terms-accept').addEventListener('click', () => {
    $('accept-terms').checked = true;
    $('terms-hint').classList.replace('text-amber-300', 'text-zinc-500');
    showTerms(false);
  });

  $('btn-random').addEventListener('click', () => startMatch(randomCharacter()));
  $('btn-create-toggle').addEventListener('click', () => {
    if (!termsAccepted()) return;
    $('custom-form').classList.toggle('hidden');
  });
  $('btn-random-fill').addEventListener('click', () => {
    const c = randomCharacter();
    const f = $('custom-form');
    f.name.value = c.name;
    f.flag.value = c.flag;
    f.profession.value = c.profession;
    f.age.value = c.age;
    f.marital.value = c.marital;
    f.backstory.value = c.backstory;
  });
  $('custom-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const { character, error } = fromForm(e.target);
    if (error) return toast(error);
    startMatch(character);
  });

  $('btn-cancel-radar').addEventListener('click', () => {
    if (stopRadar) stopRadar();
    show('screen-select');
  });

  $('composer').addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage($('input').value);
  });
  $('btn-dice').addEventListener('click', () => {
    $('input').value = rollDice();
    $('input').focus();
  });
  $('btn-ice').addEventListener('click', toggleIcebreakers);
  $('ice-backdrop').addEventListener('click', closeIcebreakers);
  $('ice-close').addEventListener('click', closeIcebreakers);
  $('btn-next').addEventListener('click', nextMatch);
  $('btn-exit').addEventListener('click', leaveChat);
  $('btn-identity').addEventListener('click', () => { if (me) { renderIdentity(me); showIdentity(true); } });
  $('btn-identity-close').addEventListener('click', () => showIdentity(false));
  $('btn-report').addEventListener('click', () => {
    if (!bot) return;
    bot.stop();
    appendSystemCard('Şikayet', REPORT_NOTE);
    setTimeout(nextMatch, 1400);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeIcebreakers(); showIdentity(false); showTerms(false); }
  });

  show('screen-select');
}

init();
