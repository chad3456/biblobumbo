# Against Morality

The site's home page is now **Against Morality**, a fill-in-the-blank party card game. The black card asks something serious; everyone answers with their worst white card; the judge picks the biggest laugh. Play against three bots in the browser, or print any deck.

- **Twenty decks:** Family is the one clean deck for all ages (it now includes the old Kids cards). Everything else is 18+ and behind an age check, with swearing and pop-culture filth: Adults, X Edition (400 black, 1,000 white), Pop Culture, India Edition, US Edition, Lit & Geek, Design & Vibe Code, Indian Cousins and Indian Wedding (two 400-card desi packs), Indian Politics & Policy (a satire pack that roasts every party equally), Filmy Headlines (real India and US news answered with movie and TV dialogue), Hypocrites (every ideology roasted for its hypocrisy, every card swears), Assemble After Dark (a filthy Marvel parody, adult characters only), Party of One (the funny side of being alone), Screen Wars (Indian film discourse, boycotts, paid reviews and troll armies), Ideology Wars (the culture-war frontline, every side, full gaalis, no slurs), Red Alert (a no-mercy roast of the left ecosystem), Dhurandhar (a collector's edition with sketch-poster cards and an unlockable character album), and Desi Abroad (the NRI edition, built from the research brief in `content/cards/diaspora/research.md`).
- **Showing only some decks:** `content/cards/only.json` lists the decks the site shows (right now No Filter and Vote Bank). Every other deck is still built and kept; empty the list (`{ "only": [] }`) to bring them all back.
- **Dirty Jinx** (`#/jinx`, 18+): a shouting party game. Two players lock eyes and try to shout the same dirty words in the same order at the same time; rounds escalate from two words to four. Three word packs (Filth, Desi Gaali, Silly Filth) live in `src/jinx/logic.ts`.
- **Plot Twist** (`#/twist`, 18+): blind storytelling. Each player secretly answers a few prompts with white cards from the visible decks, never seeing the story; then everyone reads the finished tale aloud line by line and votes for the best line. Twenty-eight original stories (ten extra filthy, eight written as Reddit posts with made-up characters) live in `src/twist/stories.ts`.
- **The Shelf (`#/shelf`):** find comics, manga and board games by taste, genre, player count and time; see where to buy them in India (online stores plus shops and board game cafés in seven cities); and take the Hero Morality Test, fourteen Marvel dilemmas scored against seven moral archetypes, from Steve Rogers to Doom. Data lives in `src/shelf/`.
- **Cards** live in `content/cards/<deck>/black.txt` and `white.txt`, one per line, with names, quips and bot chatter in `meta.json`. Run `npm run cards` to build `public/cards/*.json`; `npm run cards -- --check` flags duplicates and over-long cards.
- **Card-writing agent:** `.claude/agents/card-writer.md` holds the voice, the rules for each deck and the lines that stay closed. Topic seeds live in `content/cards/keywords/`. The Lit & Geek edition has its own agent, `.claude/agents/lit-card-writer.md`, which studies the reading list in `content/cards/lit/canon.md` (about 650 books, plays and shows).
- **Code:** game rules in `src/cards/engine.ts` (tested in `engine.test.ts`), the page in `src/pages/CardGame.tsx` and `src/cards/cardgame.css`, and the print sheet in `public/print.html?deck=<id>`.
- The festival games below are hidden for now. Set `SHOW_OTHER_PAGES` to `true` in `src/App.tsx` to bring them back.

## Utsav Bricks (hidden for now)

Celebrate India's festivals in a LEGO-style 3D world. The home page has a card for each experience:

- **🪔 Diwali in Ayodhya** (`/#/diwali`): light diyas with wishes and promises on the Saryu ghats.
- **💃 Garba Night** (`/#/studio`, `/#/garba`): build a garba figurine and dance around Maa Ambe.
- **👊 Kantin Clash** (`/#/brawl`): a pixel-art isometric school brawler set in the canteen.
- **🛕 Shilpa: The Living Frieze** (`/#/shilpa`): play as ancient Hindu temple wall art.
- **🎲 Chaal** (`/chaal/`): India's board games, playable, explored by mood, region and drama tolerance, with a panel of critics.
- **🖼️ Itihasa and Samvada** (`/epics/`): the Ramayana and Mahabharata as code-painted pictures, with a narrated conversation.

## 🎲 Chaal: India's board games, with opinions
A standalone static page at `public/chaal/` (open `/chaal/index.html`), plain HTML, CSS and JavaScript with no libraries.
- **15 games, each playable on its own canvas:** Moksha Patam (snakes and ladders), Ludo, Pachisi, Carrom (flick physics), Pallanguzhi (sowing), Aadu Puli Attam (you are the goats), Chaturanga, a chess knight's tour, Navakankari, Chowka Bhara, Ganjifa, Business, Scrabble (Indian loanwords), Catan and Codenames.
- **The modern shelf, 23 more games:** Against Morality (an original 18+ deck of 415 black and 1,329 white cards, with a print-and-play sheet at `public/chaal/morality/print.html`), Never Have I Ever, Chai Garam, SHASN, Cards vs Sanskaar (with our own family-safe deck), Bakwaas Cards (a Chaal original in Family, Kids, Party, Adult 18+ and Dark comedy editions, the last two behind an age check), Sequence, Dixit, Secret Hitler, Exploding Kittens, Coup, Splendor, Ticket to Ride (a simplified rail map of our own), Azul, UNO, Jenga, Taboo, Pictionary (draw with your mouse or finger), Dobble, Mafia, Raja Mantri Chor Sipahi, Bluff and Wavelength. Each is a small playable homage with simplified rules and original art, not the publisher's game. Facts for the named titles link their sources in the game room.
- **Shelves:** Heritage, Made in India, and Imported, now family.
- **Ways to explore:** a mood thali of eleven humour categories, a railway line whose station signboards filter by region, and a family-drama-tolerance slider.
- **The panel:** six invented critics (Nani, Sharma Uncle, Pinky Didi, Bunty Bhai, Professor Iyer, Disrupt Dev) rate every game and argue in a typed-out chat. **Versus** makes them vote between two games; **Settle it** throws cowries to pick tonight's game.
- Content lives in `data.js` and `data2.js`, the boards in `toys.js` to `toys4.js`, the Against Morality deck in `morality-cards.js` (built from `content/cards/adults` by `npm run cards`), the page in `app.js`.

## 🖼️ Itihasa: Painted Epics and Samvada
Static pages under `public/epics/` (open `/epics/index.html` and `/epics/podcast.html`), written in plain JavaScript with no libraries.
- **Paint engine** (`engine.js`): each scene is composed from shapes (skies, clouds, mountains, temples, trees, posable figures, animals, chariots, fire), then repainted with layered brush strokes that follow the picture's edges. Any scene can be repainted live in the browser with a new seed.
- **71 paintings:** 25 Ramayana and 25 Mahabharata landscapes (2000×860), 8 Rama and 8 Krishna portraits (1200×1800), and 5 more Krishna landscapes. Scene code is in `ramayana.js`, `mahabharata.js` and `portraits.js`.
- **Samvada** (`podcast.html`, `podcast.js`): four narrated two-voice conversations (the ideal of Rama; the rule of Rama and of Krishna; dharma and adharma; what Krishna teaches and bears), with sources from Valmiki's Ramayana, the Mahabharata and the Gita shown per turn. Narration uses the browser's speech voices; the tanpura drone is synthesised.
- **Re-render the JPEGs:** `PLAYWRIGHT_PATH=$(npm root -g)/playwright node scripts/render-epics.mjs all`

## 🛕 Shilpa: The Living Frieze
A first-person walk through a sandstone mandapa where a **carved dancer comes alive wherever light touches the wall**.
- **Two modes:**
  - **Explore** (first person): carry diyas, set them in wall niches, refill at the brass deepa-stambha.
  - **In the frieze** (press E near the dancer): become the carving and run along the wall as a side-scroller. The camera swings round corners and pilasters with you.
- **Light is the rule.** She can only move where sunlight from the roof openings, a niche diya or your hand lamp reaches. In darkness she turns back to stone. Processions only march when lit, too.
- **Bands as lanes,** following the Hoysala frieze order at Halebidu: Gaja (elephants), Ashva (horses with riders), Katha (Ramayana scenes: dancer, drummer, Rama with his bow, Hanuman, the golden deer), with scrolls and hamsa (swan) rows between. Climb between bands, jump broken stone, dodge marching elephants and galloping horses.
- **Painted wall:** the right wall is a Kerala-style panchavarna mural (red, yellow, green, black, white), and the dancer changes from carved stone into a painted figure when she reaches it.
- **Goal:** gather 5 lotuses, then dance on the lintel above the garbhagriha door (only the story band crosses it). The sanctum doors, guarded by dvarapalas, open in lamplight and falling petals.
- **Built in code:** all art is procedural canvas drawing. Each frieze has a height map used as a bump map and baked into raking-light shading, so the relief catches lamplight.
- An in-game **"Art notes"** panel summarises the research for the developer.

**References used:** Hoysaleswara temple frieze order ([Wikipedia](https://en.wikipedia.org/wiki/Hoysaleswara_Temple), [Jio Institute exhibit](https://exhibits.jioinstitute.edu.in/spotlight/hoysaleshwara-temple-of-halebeedu/feature/intricately-carved-walls)); Hazara Rama temple processions and Ramayana panels ([Incredible India](https://incredibleindia.gov.in/en/karnataka/hampi/hazara-rama-temple), [MAP Academy](https://mapacademy.io/?p=3058)); Kerala mural panchavarna palette ([Live History India](https://livehistoryindia.com/story/living-history/the-vibrant-murals-of-kerala), [Kerala Mural Painting](https://keralamuralpainting.com/traditional-kerala-mural-painting-colors/)).

## 👊 Kantin Clash
- **Look:** an isometric canteen (food stalls, a kiosk with a rolling shutter, long tables and benches) rendered at low resolution and scaled up with hard pixels, in warm afternoon light.
- **Four fighting styles:**
  - **Brawler:** jab, cross, hook; uppercut; shoulder throw.
  - **Kicker:** long-reach kicks; flying kick.
  - **Grappler:** high HP; armoured charge; suplex that bowls over the crowd.
  - **Muay Thai:** 4-hit elbow and knee combo; teep push.
- **Combat:** buffered combos, heavy attacks, grabs and throws, dodge-rolls with invulnerability, knockdowns, hit-stop, screen shake and soft aim assist. Hits show damage numbers, impact stars and dust.
- **Rivals:** regular rivals, rushers, armoured bruisers, eraser throwers, and a chair-swinging Senior Gang Leader boss. They take turns attacking so you aren't swarmed unfairly.
- **12 waves** with objectives: CLEAR, PROTECT (keep your cowering classmates safe), SURVIVE (hold out until the bell), and a final boss wave.
- **1–2 players** on one keyboard, with gamepads, or with an on-screen joystick on phones. A downed partner can be revived by standing next to them.
- **Cartoon violence only:** no blood. KO'd fighters see stars and run home.
- **Controls:**
  - P1: WASD, J punch, K heavy, L grab/special, Space dodge.
  - P2: arrows, `,` punch, `.` heavy, `/` grab, Right Shift dodge (or numpad 1/2/3/0).
  - Esc pauses.

## 🪔 Diwali in Ayodhya
- **Deepotsav on the Saryu.** A LEGO-brick ghat descends to the river, lined with about 1,800 diyas.
- **Ram Mandir–style temple.** Nagara shikharas with saffron dhwajas, a pillared mandapa and a glowing sanctum, outlined in lights.
- **Around the ghat:** lit havelis, chhatris, a rangoli, devotees doing the Saryu aarti (your garba figurines appear here if you've made any), floating diyas drifting downstream, sky lanterns and fireworks on a new-moon night.
- **Light a diya.** Write a 🌟 wish, 🤝 promise, 💌 message, 🌸 gratitude or 🙏 prayer, and pick a rim colour. Your diya lights up on the steps with a temple-bell chime and fireworks.
- **Deepotsav meter.** Every diya you light kindles 25 more along the riverfront, until the whole ghat glows.
- **Wall of light.** Read everyone's diyas, filter by type, react with 🙏 ❤️ 🪔 ✨, and tap any diya to fly the camera to it.
- **Share.** Each diya has a share link (native share sheet or copy). The whole message is inside the link, so when a friend opens it the diya lights up in their Ayodhya with a "lit a diya for you" card and a button to light one back. No server is needed. Links are validated and sanitised on arrival.


## 💃 Garba Night

### 🧵 Figurine Studio
- **Female:** chaniya choli. Flared chaniya with an embroidered hem, choli, odhni, and choti (braid with parandi), ambodo with gajra, or open hair. Optional bindi, maang tikka, jhumka, nath, haar and bangles.
- **Male:** kediyu with a frilled flare, chorno trousers, kamarbandh, and a pagdi (with turra), safo or topi. Tilak and moustache.
- **Fabric work:** 🪞 mirror work, 🔴 bandhani, 〰️ leheriya or plain, with your choice of border colour.
- Colour pickers for every garment, plus skin, hair, face and dandiya sticks.
- **Name** each figurine and keep up to 12. Preview them dancing (be taali, dodhiyu, hinch, dandiya, spin, namaste) before you join.

### 💃 Garba Ground
- A rangoli dance floor with a **decorated mandap** in the centre: Maa's murti with eight arms (trishul, chakra, sword, lotus, shankh, gada, bow, abhaya mudra), mukut, prabhavali, her lion, marigold garlands and flickering diyas.
- String lights, lanterns and a starry night sky.
- **Orchestra stage:** dholi, tabla, singer, harmonium and shehnai. The musicians play along in time with the music.
- **7 original songs**, synthesised live in the browser with WebAudio (no audio files):
  - Ambe Maa no Garbo: be taali
  - Tran Taali Thumko: tran taali
  - Dodhiyu Dhamaka: dodhiyu
  - Hinch ni Hilor: 6/8 hinch
  - Popat no Pankh: popatiyu
  - Dandiya Dhoom: dandiya raas
  - Maa ni Aarti: everyone stops, faces Maa and joins hands
- **6 garba steps:** Be Taali, Tran Taali, Dodhiyu, Hinch, Popatiyu and Dandiya Raas. Steps follow the song, or you can pick one. Hand claps and dandiya strikes land exactly on the music's claps. In dandiya raas, the dancers form two counter-rotating rings and switch partners every 8 beats.
- **Interactions:** tap any dancer, then choose Namaste, Jai Mata Di, Wave, Clap, Spin or "Kem cho!" (a neighbour replies). You can also **pair up for fudadi**, where two figurines spin together, or greet each other. Neighbourhood dancers chat now and then.
- **Camera:** orbit, top-down, or follow your figurine.

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # frieze path & light rules, brawl engine, step/music sync, formations, diya links, stores
npm run build   # static site in dist/
```

## Deploy (Vercel)
`vercel.json` is included: import the repo at <https://vercel.com/new> and click **Deploy**, or run `vercel --prod`.

## Tech
React 19, TypeScript, Vite, Three.js via `@react-three/fiber` and `drei`, Zustand, and WebAudio. Everything is built from code: there are no 3D models, images or audio files. Figurines and diyas are saved in your browser (localStorage); diyas travel between people through share links.
