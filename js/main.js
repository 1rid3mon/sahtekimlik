// App entry: screen routing, matchmaking flow, chat wiring.
import { getPremade, randomCharacter, fromForm, renderCharacterCards } from './characters.js';
import { startRadar, playPing } from './radar.js';
import { createBot } from './bot.js';
import { renderPeerHeader, appendMessage, appendSystemCard, showTyping, clearChat, renderIcebreakers, setCardsBar, rollDice } from './chat.js';
import { REPORT_NOTE } from './data/prompts.js';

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

function startMatch(character) {
  me = character;
  show('screen-radar');
  $('radar-status').textContent = 'Eşleşme aranıyor...';
  $('radar-sub').textContent = 'Yakınlarında biri var mı diye bakıyoruz';
  $('radar-blips').innerHTML = '';
  playPing(520);
  stopRadar = startRadar($('radar-blips'), () => {
    peer = randomCharacter();
    peer.name = peer.name + ' (' + peer.flag + ')';
    const pool = [...getPremade()];
    peer = pool[Math.floor(Math.random() * pool.length)];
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
  bot = createBot(
    (text) => appendMessage(text, 'peer'),
    (on) => showTyping(on)
  );
  renderIcebreakers(useCard);
  setTimeout(() => bot.greet(), 600);
  setCardsBar(useCard);
}

function useCard(text) {
  $('input').value = text;
  $('input').focus();
}

function sendMessage(text) {
  const clean = text.trim();
  if (!clean || !bot) return;
  appendMessage(clean, 'me');
  $('input').value = '';
  bot.respondTo(clean);
  setCardsBar(useCard);
}

function nextMatch() {
  if (bot) bot.stop();
  toast('Yeni eşleşme aranıyor...');
  startMatch(me);
}

function init() {
  renderCharacterCards($('character-grid'), getPremade(), (c) => startMatch(c));

  $('btn-random').addEventListener('click', () => startMatch(randomCharacter()));
  $('btn-create-toggle').addEventListener('click', () => $('custom-form').classList.toggle('hidden'));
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
  $('btn-next').addEventListener('click', nextMatch);
  $('btn-report').addEventListener('click', () => {
    if (!bot) return;
    bot.stop();
    appendSystemCard('Şikayet', REPORT_NOTE);
    setTimeout(nextMatch, 1400);
  });

  show('screen-select');
}

init();
