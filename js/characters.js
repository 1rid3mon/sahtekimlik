// Character list rendering, random generation, and custom character validation.
import { PREMADE_CHARACTERS, FLAG_POOL, NAME_POOL, PROFESSION_POOL, MARITAL_POOL, BACKSTORY_POOL } from './data/characters.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function getPremade() { return PREMADE_CHARACTERS; }

export function randomCharacter() {
  return {
    id: 'rnd-' + Date.now(),
    name: pick(NAME_POOL),
    flag: pick(FLAG_POOL),
    profession: pick(PROFESSION_POOL),
    age: 18 + Math.floor(Math.random() * 60),
    marital: pick(MARITAL_POOL),
    backstory: pick(BACKSTORY_POOL)
  };
}

export function fromForm(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  const age = Number(data.age);
  if (!data.name?.trim() || !data.flag?.trim() || !data.profession?.trim()) return { error: 'İsim, bayrak ve meslek zorunlu.' };
  if (!Number.isInteger(age) || age < 1 || age > 120) return { error: 'Yaş 1 ile 120 arasında olmalı.' };
  return {
    character: {
      id: 'custom-' + Date.now(),
      name: data.name.trim(),
      flag: data.flag.trim(),
      profession: data.profession.trim(),
      age,
      marital: data.marital,
      backstory: (data.backstory || '').trim()
    }
  };
}

export function renderCharacterCards(container, characters, onPick) {
  container.innerHTML = '';
  characters.forEach((c) => {
    const card = document.createElement('button');
    card.className = 'text-left rounded-2xl border border-edge bg-panel hover:border-neon hover:-translate-y-0.5 transition p-5 space-y-2';
    card.innerHTML = `
      <div class="flex items-center gap-3"><span class="text-3xl">${c.flag}</span>
        <div class="min-w-0"><p class="font-bold truncate"></p><p class="text-xs text-zinc-400 truncate"></p></div></div>
      <p class="text-sm text-zinc-300 line-clamp-3"></p>`;
    const [nameEl, subEl] = card.querySelectorAll('p');
    nameEl.textContent = c.name;
    subEl.textContent = `${c.profession} · ${c.age} · ${c.marital}`;
    card.querySelector('p:last-child').textContent = c.backstory || '';
    card.addEventListener('click', () => onPick(c));
    container.appendChild(card);
  });
}
