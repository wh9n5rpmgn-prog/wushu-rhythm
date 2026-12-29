// Extra games for Friend gift games. Built by more/build.py; edit more/games.src.js and more/games.json, not this file.
(() => {
  const GAMES = [{"id": "place", "t": "My house", "e": "🏡", "bg": "#c2562b", "age": "3 to 12", "d": "Decorate your house and garage", "shelf": "home", "side": false, "keys": "Arrow keys pick a room or walk, Space plays"}, {"id": "tank", "t": "Gray Tank Adventure", "e": "🚜", "bg": "#5b7186", "age": "5 to 12", "d": "Drive, jump and climb to the flag", "shelf": "zoom", "side": false, "keys": "Arrow keys drive and jump, Space fires, P pauses"}, {"id": "bossrush", "t": "Boss Rush", "e": "🤖", "bg": "#b83a28", "age": "6 to 12", "d": "Take on ten big bosses, 1 or 2 players", "shelf": "zoom", "side": true, "keys": "◀ ▶ move, ▲ jumps, hold Space to fire, P pauses"}, {"id": "brickracer", "t": "Isaiah's Brick Racer", "e": "🏎️", "bg": "#c93432", "age": "5 to 12", "d": "Build a brick car, then race it", "shelf": "zoom", "side": true, "keys": "Build with the mouse. Race: → go, ← brake, ↑ ↓ lean, P pauses"}, {"id": "ride", "t": "Neighborhood Ride", "e": "🚲", "bg": "#2a78b8", "age": "2 to 10", "d": "Ride a bike, scooter or wagon to the park", "shelf": "zoom", "side": false, "keys": "→ go, ← stop, ↑ hop, Space rings the bell, P pauses"}, {"id": "pickle", "t": "Pickle Pop", "e": "🏓", "bg": "#2f7fc4", "age": "5 to 12", "d": "Play pickleball against a real pickle", "shelf": "zoom", "side": false, "keys": "Arrow keys move, hold Space and let go to hit, Esc pauses"}, {"id": "drift", "t": "Donut Drift", "e": "🍩", "bg": "#c2407a", "age": "3 to 12", "d": "Slide around bends and grab donuts", "shelf": "zoom", "side": false, "keys": "◀ ▶ steer, hold Space to drift, ▲ boosts, ▼ brakes, P pauses"}, {"id": "ink", "t": "Ink Racers", "e": "🏁", "bg": "#c2407a", "age": "6 to 12", "d": "Race through a comic book city and feel how tires grip", "shelf": "zoom", "side": false, "keys": "◀ ▶ steer, Space drifts, Shift boosts, ▼ brakes, P pauses"}, {"id": "sim", "t": "Road Trip Sim", "e": "🌉", "bg": "#2b7a4b", "age": "6 to 12", "d": "Weave through traffic on the real Bay Bridge", "shelf": "zoom", "side": false, "keys": "◀ ▶ steer, ▲ gas, ▼ brakes, Space honks, P pauses"}, {"id": "drawtrack", "t": "Draw-a-Track", "e": "🛣️", "bg": "#2a6fd6", "age": "5 to 12", "d": "Draw a race track and race on it, 1 or 2 players", "shelf": "zoom", "side": false, "keys": "Draw with the mouse, hold Space to go. Two players: W and ▲, P pauses"}, {"id": "bandits", "t": "Balloon Bandits", "e": "🎈", "bg": "#c2475f", "age": "4 to 12", "d": "Type the word to pop the bandits' balloons", "shelf": "think", "side": false, "keys": "Type the letters, Space blows the wind, Esc pauses"}, {"id": "tactics", "t": "Tank Tactics", "e": "🧩", "bg": "#2468b0", "age": "7 to 12", "d": "Outsmart the bad guys in a few moves", "shelf": "think", "side": false, "keys": "Arrow keys aim, Space acts, Tab switches, P pauses"}, {"id": "chess", "t": "Character Chess", "e": "♟️", "bg": "#2f5d46", "age": "6 to 12", "d": "Learn chess with silly characters, 1 or 2 players", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "robot", "t": "Robot Garden", "e": "🌻", "bg": "#3f7f2b", "age": "5 to 10", "d": "Tell the robot where to go", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "detective", "t": "Detective Club", "e": "🔍", "bg": "#2f5d8a", "age": "6 to 11", "d": "Find clues and solve the mystery", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "cards", "t": "Card Games", "e": "🃏", "bg": "#1f6f54", "age": "4 to 10", "d": "Memory, Go Fish and more, 1 or 2 players", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "science", "t": "Science Lab", "e": "🧪", "bg": "#146b7d", "age": "5 to 10", "d": "Guess, test and see what happens", "shelf": "think", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "art", "t": "Aliya's Art Studio", "e": "🎨", "bg": "#a65706", "age": "3 to 10", "d": "Color, draw and trace letters", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "ginger", "t": "Gingerbread House", "e": "🏠", "bg": "#a34a2a", "age": "3 to 11", "d": "Build a candy house and decorate every side", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "ornaments", "t": "Ornament Workshop", "e": "🔮", "bg": "#2a5a9a", "age": "3 to 12", "d": "Shape, paint and spin your own ornament", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "tree", "t": "Trim the Tree", "e": "🎄", "bg": "#1b7446", "age": "3 to 12", "d": "Wind the lights and hang your ornaments", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "monsters", "t": "Monster Maker", "e": "👾", "bg": "#5f42e0", "age": "4 to 12", "d": "Mix a monster and let it loose", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "town", "t": "Isaiah's Brick Town", "e": "🏘️", "bg": "#2a72c4", "age": "5 to 11", "d": "Build roads and houses for friends", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "band", "t": "Melody's Band", "e": "🥁", "bg": "#4a3c8c", "age": "3 to 10", "d": "Make your own music", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "cookies", "t": "Cookie Kitchen", "e": "🍪", "bg": "#b5402f", "age": "3 to 12", "d": "Bake cookies, mix frosting and decorate", "shelf": "make", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "story", "t": "Storybook", "e": "📖", "bg": "#7a3fb8", "age": "3 to 8", "d": "Eight stories to hear and play", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "adventure", "t": "Aliya's Adventure", "e": "🌈", "bg": "#9a46b3", "age": "4 to 9", "d": "Explore, meet friends and find crayons", "shelf": "explore", "side": false, "keys": "Arrow keys walk, Space talks and searches, P pauses"}, {"id": "ocean", "t": "Ocean Explorer", "e": "🐠", "bg": "#1565c0", "age": "4 to 10", "d": "Swim, walk and fly to meet 58 real animals", "shelf": "explore", "side": false, "keys": "Arrow keys move, Space jumps on land and zooms in the sea and sky"}, {"id": "aquarium", "t": "Axolotl Aquarium", "e": "🫧", "bg": "#0f7d8e", "age": "4 to 10", "d": "Feed, pet and grow baby axolotls", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "space", "t": "Space Explorer", "e": "🚀", "bg": "#1b2350", "age": "5 to 11", "d": "Build a rocket and visit planets", "shelf": "explore", "side": false, "keys": "Build with the mouse, steer with the arrow keys, P pauses"}, {"id": "farm", "t": "Sunny Farm", "e": "🐔", "bg": "#3f8527", "age": "4 to 9", "d": "Grow food, care for animals, run the market", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "dino", "t": "Dino Dig", "e": "🦕", "bg": "#a05820", "age": "4 to 9", "d": "Dig up bones and wake a dinosaur", "shelf": "explore", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "bakery", "t": "Hen's Bakery", "e": "🧁", "bg": "#b8541a", "age": "4 to 7", "d": "Count the toppings and bake", "shelf": "home", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "fort", "t": "Fort Friends", "e": "🏰", "bg": "#8a5a2b", "age": "5 to 12", "d": "Build a fort together, 1 or 2 players", "shelf": "together", "side": true, "keys": "Player 1: W A S D and Space. Player 2: arrow keys and Enter"}, {"id": "party", "t": "Two-Player Party", "e": "🎉", "bg": "#c22a60", "age": "4 to 12", "d": "Eleven quick games for 2 on one screen", "shelf": "together", "side": false, "keys": "Player 1: W A S D and Space. Player 2: arrow keys and Enter"}, {"id": "toybox", "t": "Audrey's Toy Box", "e": "🧸", "bg": "#a8650f", "age": "2 to 4", "d": "Peekaboo, animal sounds and bubbles", "shelf": "little", "side": false, "keys": "Arrow keys move the hand, Space taps"}, {"id": "potty", "t": "Battle Bowl", "e": "🚽", "bg": "#1c6a8a", "age": "4 to 12", "d": "Find the bath toys hiding in the toilet, 1 or 2 players", "shelf": "think", "side": false, "keys": "Arrow keys aim, Space plops, or type a code like B 3"}];
  // A destination is what children see: one card, one toy in the house. Its parts are the games inside it, and the buttons at the top switch between them.
  // Part keys and save keys never change ('m:' a file in g/, 'n:' a game on this page), so a game can move to another destination without touching a save.
  const DESTS = [{"id": "kitchen", "t": "Christmas Kitchen", "e": "🍪", "bg": "#b5402f", "age": "3 to 12", "d": "Bake cookies, fill orders and build a candy house", "shelf": "make", "parts": [{"k": "m:cookies", "t": "Cookies", "e": "🍪"}, {"k": "m:bakery", "t": "Orders", "e": "🧁"}, {"k": "m:ginger", "t": "Candy house", "e": "🏠"}]}, {"id": "tree", "t": "Trim the Tree", "e": "🎄", "bg": "#1b7446", "age": "3 to 12", "d": "Make ornaments and hang them on your tree", "shelf": "make", "parts": [{"k": "m:tree", "t": "Tree", "e": "🎄"}, {"k": "m:ornaments", "t": "Ornaments", "e": "🔮"}]}, {"id": "art", "t": "Aliya's Art Studio", "e": "🎨", "bg": "#a65706", "age": "3 to 10", "d": "Color, draw and trace letters", "shelf": "make", "parts": [{"k": "m:art", "t": "Art", "e": "🎨"}]}, {"id": "monsters", "t": "Monster Maker", "e": "👾", "bg": "#5f42e0", "age": "4 to 12", "d": "Mix a monster and let it loose", "shelf": "make", "parts": [{"k": "m:monsters", "t": "Monsters", "e": "👾"}]}, {"id": "town", "t": "Isaiah's Brick Town", "e": "🏘️", "bg": "#2a72c4", "age": "5 to 11", "d": "Build roads and houses for friends", "shelf": "make", "parts": [{"k": "m:town", "t": "Town", "e": "🏘️"}]}, {"id": "band", "t": "Melody's Band", "e": "🥁", "bg": "#4a3c8c", "age": "3 to 10", "d": "Make your own music", "shelf": "make", "parts": [{"k": "m:band", "t": "Band", "e": "🥁"}]}, {"id": "toybox", "t": "Audrey's Toy Box", "e": "🧸", "bg": "#a8650f", "age": "2 to 6", "d": "Peekaboo, hide and seek, bubbles and more", "shelf": "little", "parts": [{"k": "m:toybox", "t": "Toys", "e": "🧸"}, {"k": "n:seek", "t": "Hide and seek", "e": "⛄"}]}, {"id": "stories", "t": "Story Time", "e": "📖", "bg": "#7a3fb8", "age": "3 to 9", "d": "Hear stories, or save the lost animals", "shelf": "explore", "parts": [{"k": "m:story", "t": "Stories", "e": "📖"}, {"k": "n:story", "t": "Animal Rescue", "e": "🦔"}]}, {"id": "adventure", "t": "Aliya's Adventure", "e": "🌈", "bg": "#9a46b3", "age": "4 to 9", "d": "Explore, meet friends and find crayons", "shelf": "explore", "parts": [{"k": "m:adventure", "t": "Adventure", "e": "🌈"}]}, {"id": "ocean", "t": "Axolotl's Ocean", "e": "🐠", "bg": "#1565c0", "age": "4 to 10", "d": "Meet 58 real animals and grow baby axolotls", "shelf": "explore", "parts": [{"k": "m:ocean", "t": "Explore", "e": "🐠"}, {"k": "m:aquarium", "t": "My tank", "e": "🫧"}]}, {"id": "space", "t": "Space Explorer", "e": "🚀", "bg": "#1b2350", "age": "5 to 11", "d": "Build a rocket and visit planets", "shelf": "explore", "parts": [{"k": "m:space", "t": "Space", "e": "🚀"}]}, {"id": "farm", "t": "Sunny Farm", "e": "🐔", "bg": "#3f8527", "age": "4 to 9", "d": "Grow food, care for animals, run the market", "shelf": "explore", "parts": [{"k": "m:farm", "t": "Farm", "e": "🐔"}]}, {"id": "dino", "t": "Dino Dig", "e": "🦕", "bg": "#a05820", "age": "4 to 9", "d": "Dig up bones and wake a dinosaur", "shelf": "explore", "parts": [{"k": "m:dino", "t": "Dig", "e": "🦕"}]}, {"id": "table", "t": "Game Table", "e": "🃏", "bg": "#1f6f54", "age": "4 to 12", "d": "Cards, chess and Battle Bowl, 1 or 2 players", "shelf": "think", "parts": [{"k": "m:cards", "t": "Cards", "e": "🃏"}, {"k": "m:chess", "t": "Chess", "e": "♟️"}, {"k": "m:potty", "t": "Battle Bowl", "e": "🚽"}]}, {"id": "bandits", "t": "Balloon Bandits", "e": "🎈", "bg": "#c2475f", "age": "4 to 12", "d": "Type the word to pop the bandits' balloons", "shelf": "think", "parts": [{"k": "m:bandits", "t": "Typing", "e": "🎈"}]}, {"id": "robot", "t": "Robot Garden", "e": "🌻", "bg": "#3f7f2b", "age": "5 to 10", "d": "Tell the robot where to go", "shelf": "think", "parts": [{"k": "m:robot", "t": "Robot", "e": "🌻"}]}, {"id": "detective", "t": "Detective Club", "e": "🔍", "bg": "#2f5d8a", "age": "6 to 11", "d": "Find clues and solve the mystery", "shelf": "think", "parts": [{"k": "m:detective", "t": "Mystery", "e": "🔍"}]}, {"id": "science", "t": "Science Lab", "e": "🧪", "bg": "#146b7d", "age": "5 to 10", "d": "Guess, test and see what happens", "shelf": "think", "parts": [{"k": "m:science", "t": "Lab", "e": "🧪"}]}, {"id": "drive", "t": "Road Trip Sim", "e": "🚗", "bg": "#2b7a4b", "age": "6 to 12", "d": "Pick a drive on the Bay Area map and weave through traffic", "shelf": "zoom", "parts": [{"k": "m:sim", "t": "Road Trip Sim", "e": "🌉"}]}, {"id": "racer", "t": "Isaiah's Brick Racer", "e": "🏎️", "bg": "#c93432", "age": "5 to 12", "d": "Build a car, draw a track, then race", "shelf": "zoom", "parts": [{"k": "m:brickracer", "t": "Build a car", "e": "🏎️"}, {"k": "m:drawtrack", "t": "Draw a track", "e": "🛣️"}]}, {"id": "drift", "t": "Donut Drift", "e": "🍩", "bg": "#c2407a", "age": "3 to 12", "d": "Slide a car around donut tracks", "shelf": "zoom", "parts": [{"k": "m:drift", "t": "Donut Drift", "e": "🍩"}]}, {"id": "ink", "t": "Ink Racers", "e": "🏁", "bg": "#3a2f6b", "age": "5 to 12", "d": "Race real cars through a comic book city", "shelf": "zoom", "parts": [{"k": "m:ink", "t": "Ink Racers", "e": "🏁"}]}, {"id": "ride", "t": "Neighborhood Ride", "e": "🚲", "bg": "#2a78b8", "age": "2 to 10", "d": "Ride a bike, scooter or wagon to the park", "shelf": "zoom", "parts": [{"k": "m:ride", "t": "Ride", "e": "🚲"}]}, {"id": "pickle", "t": "Pickle Pop", "e": "🏓", "bg": "#2f7fc4", "age": "5 to 12", "d": "Play pickleball against a real pickle", "shelf": "zoom", "parts": [{"k": "m:pickle", "t": "Pickleball", "e": "🏓"}]}, {"id": "tank", "t": "Gray Tank Adventure", "e": "🚜", "bg": "#5b7186", "age": "5 to 12", "d": "Drive the worlds, beat ten bosses, solve puzzles", "shelf": "zoom", "parts": [{"k": "m:tank", "t": "Adventure", "e": "🚜"}, {"k": "m:bossrush", "t": "Boss Rush", "e": "🤖"}, {"k": "m:tactics", "t": "Puzzles", "e": "🧩"}]}, {"id": "party", "toy": "m:party", "t": "Party Games", "e": "🎉", "bg": "#c22a60", "age": "3 to 12", "d": "Catch treats, 2-player games and fort building", "shelf": "together", "parts": [{"k": "n:catch", "t": "Catch!", "e": "🧺"}, {"k": "m:party", "t": "2 players", "e": "🎉"}, {"k": "m:fort", "t": "Build a fort", "e": "🏰"}]}];
  const destOf = k => DESTS.find(d => d.parts.some(p => p.k === k));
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
#mgFull{position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:60;box-sizing:border-box;width:min(560px,calc(100% - 20px));background:#fff;color:#1f2a24;border:4px solid var(--gold);border-radius:20px;padding:10px 12px 10px 16px;display:flex;align-items:center;gap:12px;font-size:17px;line-height:1.3;box-shadow:0 6px 0 rgba(0,0,0,.25)}
#mgFull[hidden]{display:none}#mgFull p{margin:0;flex:1}#mgFull button{flex:none;background:var(--gold);color:#1f2a24;border-radius:14px;min-width:60px;min-height:48px;font-size:18px;font-weight:600}
#moreGames .g .ic img{height:1.35em;display:block;margin:auto;filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff)}
#moreGames .mrow.quick{grid-template-columns:repeat(3,minmax(0,1fr))}#moreGames .mrow.q4{grid-template-columns:repeat(4,minmax(0,1fr))}
@media (max-width:620px){#moreGames .mrow{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}#moreGames .mrow.q4{gap:7px}#moreGames small{display:none}#moreGames .g{padding:7px 3px 9px;font-size:15px;border-radius:18px}#moreGames .q4 .g{font-size:14px}#moreGames .g .ic{font-size:34px}#moreGames .g .age{font-size:13px;padding:1px 7px;margin-top:auto}}
#games{display:none}#moreGames .mrow .g .ic img{width:100%;height:100%;object-fit:contain;display:block}
/* the buttons that switch between the parts of one destination */
#modes{display:none}#app.many #title{display:none}#app.many #modes{flex:1;min-width:0;display:flex;gap:4px;justify-content:center;background:rgba(0,0,0,.22);border-radius:16px;padding:4px;max-width:620px;margin:0 auto}
#modes button{flex:1 1 0;min-width:0;min-height:44px;border-radius:12px;background:none;color:#fff;font-weight:600;font-size:18px;line-height:1.05;display:flex;align-items:center;justify-content:center;gap:7px;padding:2px 6px}
#modes i{font-style:normal;font-size:22px;line-height:1}#modes button.sel{background:#fff;color:#1f2a24}#modes button.sure{background:var(--gold);color:#1f2a24}
@media (max-width:620px){#modes button{flex-direction:column;gap:1px;font-size:13px}#modes i{font-size:20px}#app.many #back{font-size:0;padding:0;width:46px;flex:none}#app.many #back::before{content:'🏠';font-size:21px}#app.many #back.sure{font-size:12px;width:64px;white-space:normal;line-height:1.05}#app.many #back.sure::before{content:none}}
/* phones held sideways: a slim column at the side holds Home, the parts and the sound button, so nothing floats over a game */
@media (max-height:500px){
#app.playing{flex-direction:row}#app.playing #top{flex-direction:column;width:calc(60px + env(safe-area-inset-left));flex:none;justify-content:flex-start;gap:6px;padding:max(8px,env(safe-area-inset-top)) 6px 8px max(6px,env(safe-area-inset-left));background:var(--deep)}
#app.playing #main{min-width:0}#app.playing #title{display:none}#app.playing #back{width:48px;height:48px;flex:none;font-size:0;padding:0}#app.playing #back::before{content:'🏠';font-size:22px}#app.playing #back.sure{font-size:12px;white-space:normal;line-height:1.05}#app.playing #back.sure::before{content:none}
#app.playing #bgm{margin-top:auto;flex:none}#app.playing #bgm[hidden]+#spk{margin-top:auto}#app.playing #spk{flex:none}#app.playing.many #modes{flex:none;width:52px;flex-direction:column;padding:2px;margin:0;gap:3px}#app.playing #modes button{flex:none;flex-direction:column;gap:1px;min-height:52px;padding:2px 0;font-size:9.5px;letter-spacing:-.4px}#app.playing #modes i{font-size:22px}
#app.mini.myhouse #top{position:absolute;top:0;left:50%;transform:translateX(-50%);padding:max(4px,env(safe-area-inset-top)) 0 0;z-index:3}
#app.mini.myhouse #top #title,#app.mini.myhouse #top #spk{display:none}
#app.mini.myhouse #top #back{height:44px;min-width:44px;padding:0 10px;font-size:0;opacity:.7}#app.mini.myhouse #top #back::before{content:'🏠';font-size:20px}#app.mini.myhouse #top #back.sure{opacity:1;font-size:15px}#app.mini.myhouse #top #back.sure::before{content:none}
/* in the house: over the empty part of the open house's own side column, and a magnifier, because it opens the list */
#app.mini.dollhouse #top{top:88px;left:auto;right:10px;transform:none}#app.mini.myhouse #top #back::before{content:'🔎'}#app.mini.visiting #top #back::before{content:'🏡'}#app.mini.cardup #top,#app.mini.paneled #top{display:none}
}
/* the music button beside the sound button: room for it on the smallest phones. Too narrow for three parts and both buttons: the one in the house does the same */
@media (max-width:374px){#app.many #bgm{display:none}}
@media (max-height:345px){#app.playing.many #top{gap:4px}#app.playing.many #modes button{min-height:44px}}`;
  document.head.appendChild(css);

  // ---- the browser's storage is full: say so, because new progress is lost ----
  // Every failed save counts, on this page and in the mini games (kit.js). One that works a moment later, after a game made room itself, is forgotten.
  const unsaved = new Set(), full = document.createElement('div'); let fullT = 0, calmTill = 0; full.id = 'mgFull'; full.setAttribute('role', 'alert'); full.hidden = true; app.appendChild(full);
  const pictures = () => { try { return Object.keys(localStorage).filter(k => /artStudioGallery$/.test(k)).reduce((n, k) => n + localStorage[k].length, 0) > 60000; } catch (e) { return false; } };
  FG.saved = k => { if (unsaved.delete(k) && !unsaved.size) full.hidden = true; };
  FG.noRoom = k => {
    unsaved.add(k); if (fullT || !full.hidden || Date.now() < calmTill) return;
    fullT = setTimeout(() => {
      fullT = 0; if (!unsaved.size) return;
      full.innerHTML = `<p><b>There is no room left to save on this device.</b> New progress may be lost. Grown-ups: ${pictures() ? 'open the Art Studio, tap My Gallery and remove some pictures.' : 'tap Save files and make a backup to keep what is saved now.'}</p><button type="button">OK</button>`;
      full.querySelector('button').onclick = () => { full.hidden = true; calmTill = Date.now() + 20 * 60000; }; full.hidden = false;
    }, 1200);
  };
  const SP = Storage.prototype, put = SP.setItem;
  SP.setItem = function (k, v) { try { put.call(this, k, v); } catch (e) { FG.noRoom(k); throw e; } FG.saved(k); };

  // ---- cards ----
  // Four good first games per level (4 and under, 5 to 7, 8 and up); the level is the player's own.
  const BEST = [['m:toybox', 'm:art', 'm:story', 'm:band'], ['m:dino', 'm:robot', 'm:art', 'm:brickracer'], ['m:brickracer', 'm:tank', 'm:tactics', 'm:detective']];
  const level = () => { const a = +(FG.F && FG.F.age); return !a ? 1 : a <= 4 ? 0 : a >= 8 ? 2 : 1; };
  // The four games of the page itself keep their [data-g] buttons, hidden in #games: the house starts them by clicking those.
  const park = document.getElementById('games'), OWN = [...park.querySelectorAll('[data-g]')].map(el => ({ id: el.dataset.g, el, age: el.querySelector('.age').textContent.replace('Ages ', ''), t: el.childNodes[1].textContent.trim() }));
  const has = k => k[0] === 'n' ? OWN.some(o => o.id === k.slice(2)) : GAMES.some(g => g.id === k.slice(2));
  DESTS.forEach(d => { d.parts = d.parts.filter(p => has(p.k)); });
  const partAge = k => { const g = k[0] === 'n' ? OWN.find(o => o.id === k.slice(2)) : GAMES.find(g => g.id === k.slice(2)); return (g && g.age || '3 to 12').split(' to ').map(Number); };
  // Quick start: a destination opens on the part this player used last, or the first one made for their age.
  const partFor = d => { const was = FG.F && FG.F.dest && FG.F.dest[d.id], y = [4, 6, 9][level()]; return (d.parts.find(p => p.k === was) || d.parts.find(p => { const [a, b] = partAge(p.k); return y >= a && y <= b; }) || d.parts[0]).k; };
  // The house draws every game's own picture (FG.art, once all are ready); until then the cards show emoji.
  const pic = (d, k) => { const u = FG.artReady && FG.art && (FG.art[k] || FG.art[d.parts[0].k]); return u ? `<img alt="" src="${u}">` : d.e; };
  const card = d => `<button class="g" data-d="${d.id}" style="background:${d.bg}"><span class="ic">${pic(d, d.parts[0].k)}</span>${d.t}<em class="age">Ages ${d.age}</em><small>${d.d}</small></button>`;
  const quick = k => { const d = destOf(k), p = d.parts.find(p => p.k === k), many = d.parts.length > 1; return `<button class="g" data-k="${k}" style="background:${d.bg}"><span class="ic">${pic(d, k)}</span>${many ? p.t : d.t}</button>`; };
  const uniq = l => l.filter((k, i) => destOf(k) && l.findIndex(q => destOf(q) === destOf(k)) === i);
  const recent = () => uniq((FG.F && Array.isArray(FG.F.recent) ? FG.F.recent : []).filter(k => typeof k === 'string')).slice(0, 3), best = () => BEST[level()].filter(k => destOf(k));
  let band = 'all', who = null;
  const BANDS = [['all', 'All ages'], ['2-4', '2 to 4'], ['5-7', '5 to 7'], ['8-12', '8 to 12']];
  const fits = d => { if (band === 'all') return true; const [a, b] = band.split('-').map(Number); return d.parts.some(p => { const [x, y] = partAge(p.k); return Math.min(b, y) - Math.max(a, x) >= 1; }); };
  function draw() {
    const rec = recent();
    box.innerHTML = (rec.length ? '<h3>↩️ Play again</h3><div class="mrow quick">' + rec.map(quick).join('') + '</div>' : '') + '<h3>⭐ Picked for you</h3><div class="mrow quick q4">' + best().map(quick).join('') + '</div><div id="mgAge" aria-label="Pick an age">' + BANDS.map(b => `<button class="${b[0] === band ? 'sel' : ''}" aria-pressed="${b[0] === band}" data-b="${b[0]}">${b[1]}</button>`).join('') + '</div>' +
      SHELVES.map(([id, name]) => { const l = DESTS.filter(d => d.shelf === id && fits(d)); return l.length ? `<h3>${name}</h3><div class="mrow" data-s="${id}">` + l.map(card).join('') + '</div>' : ''; }).join('');
  }
  // Every time home shows: this player's picks and what they played last. The age buttons go back to "All ages" only for a new player.
  const homeEl = document.getElementById('home');
  function fresh() { if (!homeEl.classList.contains('on')) return; const y = homeEl.scrollTop; if (who !== FG.F) { who = FG.F; band = 'all'; } draw(); homeEl.scrollTop = y; }
  draw();
  new MutationObserver(fresh).observe(homeEl, { attributes: true, attributeFilter: ['class'] });
  // opens a part by its key, wherever it lives
  function go(k) { if (k[0] === 'n') { const o = OWN.find(o => o.id === k.slice(2)); if (o) o.el.click(); } else open(k.slice(2)); }
  box.addEventListener('click', e => {
    const a = e.target.closest('[data-b]'); if (a) { band = a.dataset.b; FG.beep(600); draw(); const s = box.querySelector(`[data-b="${band}"]`); if (s) s.focus({ preventScroll: true }); return; }
    const q = e.target.closest('[data-k]'); if (q) { FG.beep(660); go(q.dataset.k); return; }
    const c = e.target.closest('[data-d]'); if (c) { FG.beep(660); go(partFor(DESTS.find(d => d.id === c.dataset.d))); }
  });

  // ---- the buttons at the top that switch between the parts of a destination ----
  const top = document.getElementById('top'), title = document.getElementById('title'), modes = document.createElement('div'); modes.id = 'modes'; modes.setAttribute('role', 'group'); title.after(modes);
  let here = null, since = 0, touched = false, swap = false;   // the part being played, when it opened, and whether the child has done anything in it
  const SAFE = ['m:toybox', 'm:farm', 'm:aquarium', 'm:town', 'm:ocean', 'm:adventure', 'n:seek', 'm:science', 'm:monsters'];   // these keep everything as it happens, so leaving loses nothing
  const risky = () => !!here && touched && !SAFE.includes(here) && Date.now() - since > 8000;
  function playing(k) {
    if (FG.stats) { if (k) FG.stats.begin(k); else FG.stats.end(); }   // how long each game is played (index.html, play stats)
    here = k; since = Date.now(); touched = false; const d = k && destOf(k); app.classList.toggle('playing', !!d); app.classList.toggle('many', !!d && d.parts.length > 1);
    modes.innerHTML = d && d.parts.length > 1 ? d.parts.map(p => `<button type="button" data-p="${p.k}" class="${p.k === k ? 'sel' : ''}" aria-pressed="${p.k === k}"><i aria-hidden="true">${p.e}</i><span>${p.t}</span></button>`).join('') : '';
    if (modes.innerHTML) { modes.setAttribute('aria-label', d.t); title.textContent = ''; }
    if (d && FG.F) { FG.F.dest = Object.assign({}, FG.F.dest, { [d.id]: k }); FG.save(); }
  }
  let askT = 0; const calmModes = () => { clearTimeout(askT); modes.querySelectorAll('.sure').forEach(b => { b.classList.remove('sure'); b.querySelector('span').textContent = destOf(b.dataset.p).parts.find(p => p.k === b.dataset.p).t; }); };
  modes.addEventListener('click', e => {
    const b = e.target.closest('[data-p]'); if (!b || b.dataset.p === here) return; FG.beep(600);
    if (risky() && !b.classList.contains('sure')) { calmModes(); b.classList.add('sure'); b.querySelector('span').textContent = 'Tap again'; askT = setTimeout(calmModes, 2500); return; }
    const h = FG.house, was = h && { back: h.back, room: h.room, me: h.me }; swap = true; if (h) h.back = false; FG.goHome(); if (h && was) Object.assign(h, was); go(b.dataset.p);
  });
  window.addEventListener('pointerdown', e => { if (here && !top.contains(e.target)) touched = true; }, true);
  // a game on this page starts or ends: its own screens say so
  const NS = ['drive', 'story', 'seek', 'catch'];
  new MutationObserver(() => { const s = NS.find(id => document.getElementById(id).classList.contains('on')); if (s) { if (here !== 'n:' + s) playing('n:' + s); } else if (here && here[0] === 'n') playing(null); }).observe(main, { attributes: true, attributeFilter: ['class'], subtree: true });

  // ---- the game screen ----
  const scr = document.createElement('section'); scr.className = 'screen'; scr.id = 'mini'; main.appendChild(scr);
  const toast = document.createElement('div'); toast.id = 'mgToast'; app.appendChild(toast);
  let cur = null, frame = null, stars0 = 0, bells0 = 0, opened = 0, scroll = 0, sureT = 0;
  let label = back.textContent;
  const starKey = () => 'friendGames.p.' + (String(FG.nm() || '').trim().toLowerCase() || 'friend') + '.playroomStars';
  const stars = () => { try { return JSON.parse(localStorage.getItem(starKey())) || {}; } catch (e) { return {}; } };
  function open(id) {
    if (id !== 'place' && !GAMES.some(x => x.id === id)) return;
    const g = GAMES.find(x => x.id === id); if (!g) return; if (id !== 'place' && FG.played) FG.played('m:' + id);
    const home = document.getElementById('home'); scroll = home.scrollTop;
    FG.stopAll(); cur = g; const told = id === 'place' && toast.style.display === 'block'; if (!told) toast.style.display = 'none'; toast.style.top = told ? '130px' : ''; toast.style.pointerEvents = 'none'; // back in the house: keep saying what was earned
    const s = stars(); s.jar = s.jar || {}; s.now = ['me']; stars0 = s.jar.me || 0; bells0 = FG.bells | 0; opened = Date.now(); try { localStorage.setItem(starKey(), JSON.stringify(s)); } catch (e) {}
    app.classList.remove('dollhouse', 'visiting', 'cardup'); frame = document.createElement('iframe'); frame.title = g.t; frame.allow = 'autoplay; fullscreen'; frame.src = 'g/' + id + '.html?v=f6702e087b';
    frame.onload = () => { try { const w = frame.contentWindow; w.focus(); ['pointerdown', 'keydown'].forEach(n => w.addEventListener(n, () => { touched = true; }, true)); if (FG.stats) ['pointerdown', 'pointermove', 'keydown'].forEach(n => w.addEventListener(n, FG.stats.poke, true)); } catch (e) {} };
    scr.replaceChildren(frame); app.classList.add('mini'); app.classList.toggle('myhouse', id === 'place'); app.classList.toggle('side', !!g.side); FG.show('mini', g.t); label = back.textContent; playing(id === 'place' ? null : 'm:' + id); if (id === 'place' && FG.stats) FG.stats.begin('m:place'); if (id !== 'place') { const d = destOf('m:' + id); FG.say(d && d.parts.length > 1 ? d.parts.find(p => p.k === 'm:' + id).t : g.t); }
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) { const k = document.createElement('span'); k.className = 'mgKeys'; k.textContent = '⌨️ ' + g.keys; document.getElementById('title').append(k); }
  }
  function unsure() { clearTimeout(sureT); back.classList.remove('sure'); back.textContent = label; }
  function leave() { if (cur) back.click(); }
  // Home takes two taps inside a game, so a stray tap doesn't end a level.
  window.addEventListener('click', e => {
    if (!cur || !back.contains(e.target)) return;
    if (cur.id === 'place') { let m = null; try { m = frame.contentWindow.__mp; } catch (_) {} if (m && m.V) { e.stopImmediatePropagation(); e.preventDefault(); m.goHouse(); } return; }   // on a visit the button leads home; in the child's own house one tap leaves, because every tap there is saved
    if (back.classList.contains('sure') || !risky()) { unsure(); return; } // let the page go home; nothing to lose means one tap is enough
    e.stopImmediatePropagation(); e.preventDefault(); FG.beep(440);
    back.classList.add('sure'); back.textContent = '🏠 Tap again';
    clearTimeout(sureT); sureT = setTimeout(() => { unsure(); try { frame.contentWindow.focus(); } catch (e) {} }, 2500);
  }, true);
  // Whatever closes the screen (Home, Escape), stop the game and say what was earned.
  new MutationObserver(() => {
    if (!cur || scr.classList.contains('on')) return;
    const was = cur.id; cur = null; if (FG.stats) FG.stats.end('m:' + was); if (here && here[0] === 'm') playing(null); const quiet = swap; swap = false; clearTimeout(sureT); back.classList.remove('sure'); scr.replaceChildren(); frame = null; app.classList.remove('mini', 'visiting', 'cardup');
    homeEl.scrollTop = scroll;
    // new stars become bells (the page may have done it already; each star pays once); a real visit (a minute or more) pays a few more, so games without stars pay too
    if (FG.settle) FG.settle();
    if (was !== 'place' && FG.earn && Date.now() - opened >= 60000) FG.earn(5);
    const n = ((stars().jar || {}).me || 0) - stars0, bells = was === 'place' ? 0 : (FG.bells | 0) - bells0, got = [];
    if (n > 0) got.push(['⭐', `${n} star${n > 1 ? 's' : ''}`]); if (bells > 0) got.push(['🔔', `${bells} bell${bells > 1 ? 's' : ''}`]);
    if (got.length && !(quiet && !n)) { const txt = got.map(g => g[1]).join(' and '); toast.textContent = `${got.map(g => g[0]).join('')} ${FG.nm()} got ${txt}!`; toast.style.display = 'block'; setTimeout(() => { toast.style.display = 'none'; }, 3000); }
  }).observe(scr, { attributes: true, attributeFilter: ['class'] });
  document.getElementById('spk').addEventListener('click', () => { try { frame.contentWindow.__fgSound(); if (!FG.sound) frame.contentWindow.speechSynthesis.cancel(); } catch (e) {} });
  window.FGmini = { open, leave, best, go, games: GAMES, dests: DESTS, destOf, partFor, recent, get here() { return here; } };
})();
