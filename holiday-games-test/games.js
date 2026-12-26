// Extra games for Friend gift games. Built by more/build.py; edit more/games.src.js and more/games.json, not this file.
(() => {
  const GAMES = [{"id": "place", "t": "My house", "e": "🏡", "bg": "#c2562b", "age": "3 to 12", "d": "Decorate your house and garage", "shelf": "home", "side": false, "keys": "Arrow keys pick a room or walk, Space plays"}, {"id": "tank", "t": "Gray Tank Adventure", "e": "🚜", "bg": "#5b7186", "age": "5 to 12", "d": "Drive, jump and climb to the flag", "shelf": "zoom", "side": false, "keys": "Arrow keys drive and jump, Space fires"}, {"id": "bossrush", "t": "Boss Rush", "e": "🤖", "bg": "#b83a28", "age": "6 to 12", "d": "Take on ten big bosses, 1 or 2 players", "shelf": "zoom", "side": true, "keys": "◀ ▶ move, ▲ jumps, hold Space to fire"}, {"id": "brickracer", "t": "Isaiah's Brick Racer", "e": "🏎️", "bg": "#c93432", "age": "5 to 12", "d": "Build a brick car, then race it", "shelf": "zoom", "side": true, "keys": "Build with the mouse. Race: → go, ← brake, ↑ ↓ lean"}, {"id": "ride", "t": "Neighborhood Ride", "e": "🚲", "bg": "#2a78b8", "age": "2 to 10", "d": "Ride a bike, scooter or wagon to the park", "shelf": "zoom", "side": false, "keys": "→ go, ← stop, ↑ hop, Space rings the bell"}, {"id": "drift", "t": "Donut Drift", "e": "🍩", "bg": "#c2407a", "age": "3 to 12", "d": "Slide around bends and grab donuts", "shelf": "zoom", "side": false, "keys": "◀ ▶ steer, hold Space to drift, ▼ brakes"}, {"id": "drawtrack", "t": "Draw-a-Track", "e": "🛣️", "bg": "#2a6fd6", "age": "5 to 12", "d": "Draw a race track and race on it, 1 or 2 players", "shelf": "zoom", "side": false, "keys": "Draw with the mouse, hold Space to go"}, {"id": "bandits", "t": "Balloon Bandits", "e": "🎈", "bg": "#c2475f", "age": "4 to 12", "d": "Type the word to pop the bandits' balloons", "shelf": "think", "side": false, "keys": "Type the letters, Space blows the wind, Esc pauses"}, {"id": "tactics", "t": "Tank Tactics", "e": "🧩", "bg": "#2468b0", "age": "7 to 12", "d": "Outsmart the bad guys in a few moves", "shelf": "think", "side": false, "keys": "Arrow keys aim, Space acts, Tab switches"}, {"id": "chess", "t": "Character Chess", "e": "♟️", "bg": "#2f5d46", "age": "6 to 12", "d": "Learn chess with silly characters, 1 or 2 players", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "robot", "t": "Robot Garden", "e": "🌻", "bg": "#3f7f2b", "age": "5 to 10", "d": "Tell the robot where to go", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "detective", "t": "Detective Club", "e": "🔍", "bg": "#2f5d8a", "age": "6 to 11", "d": "Find clues and solve the mystery", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "cards", "t": "Card Games", "e": "🃏", "bg": "#1f6f54", "age": "4 to 10", "d": "Memory, Go Fish and more, 1 or 2 players", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "science", "t": "Science Lab", "e": "🧪", "bg": "#146b7d", "age": "5 to 10", "d": "Guess, test and see what happens", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "art", "t": "Aliya's Art Studio", "e": "🎨", "bg": "#a65706", "age": "3 to 10", "d": "Color, draw and trace letters", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "ginger", "t": "Gingerbread House", "e": "🏠", "bg": "#a34a2a", "age": "3 to 11", "d": "Build a candy house and decorate every side", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "ornaments", "t": "Ornament Workshop", "e": "🔮", "bg": "#2a5a9a", "age": "3 to 12", "d": "Shape, paint and spin your own ornament", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "tree", "t": "Trim the Tree", "e": "🎄", "bg": "#1b7446", "age": "3 to 12", "d": "Wind the lights and hang your ornaments", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "monsters", "t": "Monster Maker", "e": "👾", "bg": "#5f42e0", "age": "4 to 12", "d": "Mix a monster and let it loose", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "town", "t": "Isaiah's Brick Town", "e": "🏘️", "bg": "#2a72c4", "age": "5 to 11", "d": "Build roads and houses for friends", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "band", "t": "Melody's Band", "e": "🥁", "bg": "#4a3c8c", "age": "3 to 10", "d": "Make your own music", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "cookies", "t": "Cookie Kitchen", "e": "🍪", "bg": "#b5402f", "age": "3 to 12", "d": "Bake cookies, mix frosting and decorate", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "story", "t": "Storybook", "e": "📖", "bg": "#7a3fb8", "age": "3 to 8", "d": "Eight stories to hear and play", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "adventure", "t": "Aliya's Adventure", "e": "🌈", "bg": "#9a46b3", "age": "4 to 9", "d": "Explore, meet friends and find crayons", "shelf": "explore", "side": false, "keys": "Arrow keys walk, Space talks and searches"}, {"id": "ocean", "t": "Ocean Explorer", "e": "🐠", "bg": "#1565c0", "age": "4 to 10", "d": "Swim, walk and fly to meet 58 real animals", "shelf": "explore", "side": false, "keys": "Arrow keys move, up jumps on land"}, {"id": "aquarium", "t": "Axolotl Aquarium", "e": "🫧", "bg": "#0f7d8e", "age": "4 to 10", "d": "Feed, pet and grow baby axolotls", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "space", "t": "Space Explorer", "e": "🚀", "bg": "#1b2350", "age": "5 to 11", "d": "Build a rocket and visit planets", "shelf": "explore", "side": false, "keys": "Build with the mouse, steer with the arrow keys"}, {"id": "farm", "t": "Sunny Farm", "e": "🐔", "bg": "#3f8527", "age": "4 to 9", "d": "Grow food, care for animals, run the market", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "dino", "t": "Dino Dig", "e": "🦕", "bg": "#a05820", "age": "4 to 9", "d": "Dig up bones and wake a dinosaur", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "bakery", "t": "Hen's Bakery", "e": "🧁", "bg": "#b8541a", "age": "4 to 7", "d": "Count the toppings and bake", "shelf": "home", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "fort", "t": "Fort Friends", "e": "🏰", "bg": "#8a5a2b", "age": "5 to 12", "d": "Build a fort together, 1 or 2 players", "shelf": "together", "side": true, "keys": "Player 1: W A S D and Space. Player 2: arrow keys and Enter"}, {"id": "party", "t": "Two-Player Party", "e": "🎉", "bg": "#c22a60", "age": "4 to 12", "d": "Eleven quick games for 2 on one screen", "shelf": "together", "side": false, "keys": "Player 1: W A S D and Space. Player 2: arrow keys and Enter"}, {"id": "toybox", "t": "Audrey's Toy Box", "e": "🧸", "bg": "#a8650f", "age": "2 to 4", "d": "Peekaboo, animal sounds and bubbles", "shelf": "little", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "potty", "t": "Battle Bowl", "e": "🚽", "bg": "#1c6a8a", "age": "4 to 12", "d": "Find the bath toys hiding in the toilet, 1 or 2 players", "shelf": "think", "side": false, "keys": "Arrow keys aim, Space plops, or type a code like B 3"}];
  const SHELVES = [['little', '🧸 For the littlest'], ['explore', '🌍 Stories and exploring'], ['make', '🎨 Make things'], ['think', '🧠 Thinking games'], ['zoom', '⚡ Race and battle'], ['together', '👫 Play together']];
  const FG = window.FG, box = document.getElementById('moreGames'), main = document.getElementById('main'), app = document.getElementById('app'), back = document.getElementById('back');
  if (!FG || !box || !main) return;
  const css = document.createElement('style');
  css.textContent = `
#moreGames{width:min(980px,100%);display:flex;flex-direction:column;gap:12px}
#mgAge{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#mgAge button{background:rgba(255,255,255,.16);border-radius:99px;padding:8px 16px;min-height:44px;font-size:17px;font-weight:600}
#mgAge button.sel{background:var(--gold);color:#1f2a24}
#moreGames h3{margin:6px 4px 0;font-size:clamp(18px,3vmin,24px);font-weight:600}
#moreGames .mrow{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:12px}
#moreGames .g{border-radius:22px;padding:12px 8px 14px;font-size:clamp(17px,2.5vmin,21px);line-height:1.15;justify-content:flex-start;box-shadow:0 6px 0 rgba(0,0,0,.28)}
#moreGames .g .ic{font-size:clamp(40px,7vmin,54px)}
#moreGames .g .age{font-size:14px;padding:2px 10px}
#moreGames .g small{font-size:15px;line-height:1.25}
#mini{padding:0;overflow:hidden;background:#0f3a2b}
#mini iframe{flex:1;width:100%;border:0;display:block;min-height:0}
#title .mgKeys{font-size:15px;font-weight:400;margin-left:14px;opacity:.9}
#back.sure{background:var(--gold);color:#1f2a24}
@media (max-width:700px){#title .mgKeys{display:none}}
@media (max-width:389px){#app.mini.myhouse #title{visibility:hidden;font-size:0}}
#mgToast{position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:30;background:#fff;color:#1f2a24;border-radius:20px;padding:10px 20px;font-weight:600;font-size:20px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:none;text-align:center;max-width:90%}
#moreGames .g .ic img{height:1.35em;display:block;margin:auto;filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff)}
#moreGames .mrow.quick{grid-template-columns:repeat(3,minmax(0,1fr))}#moreGames .mrow.q4{grid-template-columns:repeat(4,minmax(0,1fr))}
@media (max-width:620px){#moreGames .mrow{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}#moreGames .mrow.q4{gap:7px}#moreGames small{display:none}#moreGames .g{padding:7px 3px 9px;font-size:15px;border-radius:18px}#moreGames .q4 .g{font-size:14px}#moreGames .g .ic{font-size:34px}#moreGames .g .age{font-size:13px;padding:1px 7px;margin-top:auto}}
/* phones held sideways: the game gets the whole screen and Home floats at the top */
@media (max-height:500px){
#app.mini #top{position:absolute;top:0;left:50%;transform:translateX(-50%);padding:max(4px,env(safe-area-inset-top)) 0 0;z-index:3}
#app.mini #top #title,#app.mini #top #spk{display:none}
#app.mini #top #back{height:44px;min-width:44px;padding:0 10px;font-size:0;opacity:.7}#app.mini #top #back::before{content:'🏠';font-size:20px}#app.mini #top #back.sure{opacity:1;font-size:15px}#app.mini #top #back.sure::before{content:none}
/* in the house: over the empty part of the open house's own side column, and a magnifier, because it opens the list */
#app.mini.dollhouse #top{top:88px;left:auto;right:10px;transform:none}#app.mini.myhouse #top #back::before{content:'🔎'}#app.mini.visiting #top #back::before{content:'🏡'}#app.mini.cardup #top{display:none}
/* these games leave a bar at the side, so Home sits there and hides nothing */
@media (min-aspect-ratio:195/100){#app.mini.side #top{left:max(6px,env(safe-area-inset-left));transform:none}}}`;
  document.head.appendChild(css);

  // ---- cards ----
  // Four good first games per level (4 and under, 5 to 7, 8 and up); the level is the player's own, as set in the grown-up screens.
  const BEST = [['toybox', 'art', 'story', 'band'], ['dino', 'robot', 'art', 'brickracer'], ['brickracer', 'drawtrack', 'tactics', 'detective']];
  const level = () => { const a = +(FG.F && FG.F.age); return !a ? 1 : a <= 4 ? 0 : a >= 8 ? 2 : 1; };
  // The four games of the page itself (data-g) keep their own cards; each one is moved into its group, and waits in #games when the age buttons hide it. My Place looks for them by data-g, so they must never leave the page.
  const park = document.getElementById('games'), OWN = [['drive', 'zoom'], ['story', 'explore'], ['seek', 'little'], ['catch', 'little']].map(([id, shelf]) => { const el = park && park.querySelector(`[data-g=${id}]`); return el && { id, shelf, el, age: el.querySelector('.age').textContent.replace('Ages ', ''), e: el.querySelector('.ic').textContent, t: el.childNodes[1].textContent.trim(), bg: el.style.background }; }).filter(Boolean);
  // The house draws every game's own picture (FG.art, once all are ready); until then the cards show emoji.
  const ART = { drive: 'n:drive', story: 'n:story', seek: 'n:seek', catch: 'n:catch' }, pic = (k, e) => FG.artReady && FG.art && FG.art[k] ? `<img alt="" src="${FG.art[k]}">` : e;
  const card = g => `<button class="g" data-mg="${g.id}" style="background:${g.bg}"><span class="ic">${pic('m:' + g.id, g.e)}</span>${g.t}<em class="age">Ages ${g.age}</em><small>${g.d}</small></button>`;
  const find = k => { const id = k.slice(2), n = k[0] === 'n' ? OWN.find(o => o.id === id) : GAMES.find(g => g.id === id && id !== 'place'); return n && { k, t: n.t, e: n.e, bg: n.bg }; };
  const quick = k => { const g = find(k); return `<button class="g" data-k="${k}" style="background:${g.bg}"><span class="ic">${pic(k, g.e)}</span>${g.t}</button>`; };
  const recent = () => (FG.F && Array.isArray(FG.F.recent) ? FG.F.recent : []).filter(k => typeof k === 'string' && find(k)).slice(0, 3), best = () => BEST[level()].filter(id => GAMES.some(g => g.id === id)).map(id => 'm:' + id);
  let band = 'all', who = null;
  const BANDS = [['all', 'All ages'], ['2-4', '2 to 4'], ['5-7', '5 to 7'], ['8-12', '8 to 12']];
  const fits = g => { if (band === 'all') return true; const [a, b] = band.split('-').map(Number), [x, y] = g.age.split(' to ').map(Number); return Math.min(b, y) - Math.max(a, x) >= 1; };
  function draw() {
    const rec = recent(); OWN.forEach(o => { park.appendChild(o.el); o.el.querySelector('.ic').innerHTML = pic(ART[o.id], o.e); });
    box.innerHTML = (rec.length ? '<h3>↩️ Play again</h3><div class="mrow quick">' + rec.map(quick).join('') + '</div>' : '') + '<h3>⭐ Picked for you</h3><div class="mrow quick q4">' + best().map(quick).join('') + '</div><div id="mgAge" aria-label="Pick an age">' + BANDS.map(b => `<button class="${b[0] === band ? 'sel' : ''}" aria-pressed="${b[0] === band}" data-b="${b[0]}">${b[1]}</button>`).join('') + '</div>' +
      SHELVES.map(([id, name]) => { const l = GAMES.filter(g => g.shelf === id && fits(g)), o = OWN.filter(g => g.shelf === id && fits(g)); return l.length + o.length ? `<h3>${name}</h3><div class="mrow" data-s="${id}">` + l.map(card).join('') + '</div>' : ''; }).join('');
    OWN.filter(fits).reverse().forEach(o => { const r = box.querySelector(`[data-s=${o.shelf}]`); if (r) r.prepend(o.el); });
  }
  // Every time home shows: this player's picks and what they played last. The age buttons go back to "All ages" only for a new player.
  const homeEl = document.getElementById('home');
  function fresh() { if (!homeEl.classList.contains('on')) return; const y = homeEl.scrollTop; if (who !== FG.F) { who = FG.F; band = 'all'; } draw(); homeEl.scrollTop = y; }
  draw();
  new MutationObserver(fresh).observe(homeEl, { attributes: true, attributeFilter: ['class'] });
  box.addEventListener('click', e => {
    const a = e.target.closest('[data-b]'); if (a) { band = a.dataset.b; FG.beep(600); draw(); const s = box.querySelector(`[data-b="${band}"]`); if (s) s.focus({ preventScroll: true }); return; }
    const q = e.target.closest('[data-k]'); if (q) { const id = q.dataset.k.slice(2); if (q.dataset.k[0] === 'n') { const o = OWN.find(o => o.id === id); if (o) o.el.click(); } else { FG.beep(660); open(id); } return; }
    const c = e.target.closest('[data-mg]'); if (c) { FG.beep(660); open(c.dataset.mg); }
  });

  // ---- the game screen ----
  const scr = document.createElement('section'); scr.className = 'screen'; scr.id = 'mini'; main.appendChild(scr);
  const toast = document.createElement('div'); toast.id = 'mgToast'; app.appendChild(toast);
  let cur = null, frame = null, stars0 = 0, bells0 = 0, opened = 0, scroll = 0, sureT = 0;
  let label = back.textContent;
  const starKey = () => 'friendGames.p.' + (String(FG.nm() || '').trim().toLowerCase() || 'friend') + '.playroomStars';
  const stars = () => { try { return JSON.parse(localStorage.getItem(starKey())) || {}; } catch (e) { return {}; } };
  function open(id) {
    const g = GAMES.find(x => x.id === id); if (!g) return; if (id !== 'place' && FG.played) FG.played('m:' + id);
    const home = document.getElementById('home'); scroll = home.scrollTop;
    FG.stopAll(); cur = g; const told = id === 'place' && toast.style.display === 'block'; if (!told) toast.style.display = 'none'; toast.style.top = told ? '130px' : ''; toast.style.pointerEvents = 'none'; // back in the house: keep saying what was earned
    const s = stars(); s.jar = s.jar || {}; s.now = ['me']; stars0 = s.jar.me || 0; bells0 = FG.bells | 0; opened = Date.now(); try { localStorage.setItem(starKey(), JSON.stringify(s)); } catch (e) {}
    app.classList.remove('dollhouse', 'visiting', 'cardup'); frame = document.createElement('iframe'); frame.title = g.t; frame.allow = 'autoplay; fullscreen'; frame.src = 'g/' + id + '.html?v=73d5b00b69';
    frame.onload = () => { try { frame.contentWindow.focus(); } catch (e) {} };
    scr.replaceChildren(frame); app.classList.add('mini'); app.classList.toggle('myhouse', id === 'place'); app.classList.toggle('side', !!g.side); FG.show('mini', g.t); label = back.textContent; if (id !== 'place') FG.say(g.t);
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) { const k = document.createElement('span'); k.className = 'mgKeys'; k.textContent = '⌨️ ' + g.keys; document.getElementById('title').append(k); }
  }
  function unsure() { clearTimeout(sureT); back.classList.remove('sure'); back.textContent = label; }
  function leave() { if (cur) back.click(); }
  // Home takes two taps inside a game, so a stray tap doesn't end a level.
  window.addEventListener('click', e => {
    if (!cur || !back.contains(e.target)) return;
    if (cur.id === 'place') { let m = null; try { m = frame.contentWindow.__mp; } catch (_) {} if (m && m.V) { e.stopImmediatePropagation(); e.preventDefault(); m.goHouse(); } return; }   // on a visit the button leads home; in the child's own house one tap leaves, because every tap there is saved
    if (back.classList.contains('sure')) { unsure(); return; } // let the page go home
    e.stopImmediatePropagation(); e.preventDefault(); FG.beep(440);
    back.classList.add('sure'); back.textContent = '🏠 Tap again to leave';
    clearTimeout(sureT); sureT = setTimeout(() => { unsure(); try { frame.contentWindow.focus(); } catch (e) {} }, 2500);
  }, true);
  // Whatever closes the screen (Home, Escape), stop the game and say what was earned.
  new MutationObserver(() => {
    if (!cur || scr.classList.contains('on')) return;
    const was = cur.id; cur = null; clearTimeout(sureT); back.classList.remove('sure'); scr.replaceChildren(); frame = null; app.classList.remove('mini', 'visiting', 'cardup');
    homeEl.scrollTop = scroll;
    // new stars become bells (the page may have done it already; each star pays once); a real visit (a minute or more) pays a few more, so games without stars pay too
    if (FG.settle) FG.settle();
    if (was !== 'place' && FG.earn && Date.now() - opened >= 60000) FG.earn(5);
    const n = ((stars().jar || {}).me || 0) - stars0, bells = was === 'place' ? 0 : (FG.bells | 0) - bells0, got = [];
    if (n > 0) got.push(['⭐', `${n} star${n > 1 ? 's' : ''}`]); if (bells > 0) got.push(['🔔', `${bells} bell${bells > 1 ? 's' : ''}`]);
    if (got.length) { const txt = got.map(g => g[1]).join(' and '); toast.textContent = `${got.map(g => g[0]).join('')} ${FG.nm()} got ${txt}!`; toast.style.display = 'block'; FG.say(`You got ${txt}!`); setTimeout(() => { toast.style.display = 'none'; }, 4000); }
  }).observe(scr, { attributes: true, attributeFilter: ['class'] });
  document.getElementById('spk').addEventListener('click', () => { try { frame.contentWindow.__fgSound(); if (!FG.sound) frame.contentWindow.speechSynthesis.cancel(); } catch (e) {} });
  window.FGmini = { open, leave, best, games: GAMES };
})();
