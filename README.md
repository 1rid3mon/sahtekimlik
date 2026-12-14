# sahtekimlik

Anonymous absurd roleplay chat web app (frontend only). Inspired by ilkoyun.app.

## Features
- Character selection: premade absurd characters, custom character creator, random generator
- Matchmaking radar with sweep animation and WebAudio ping
- Active chat: top ID bar (flag, name, profession, age, status, Next Match, Report), icebreaker cards, question cards, action dice, and a working peer simulator

## Stack
HTML5, Tailwind CSS via CDN, vanilla ES modules (no build step).

## Run
Serve the folder with any static server, for example:

    python3 -m http.server 8000

Then open http://localhost:8000. ES modules need to be served over HTTP, so opening index.html directly from the file system will not load the scripts.
