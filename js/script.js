/* ============================================================
   Starship Builder  –  Space Technology EOS · Level 2
   Source: sheet tab "ST - YR1", Level 2 (L2ST01 – L2ST05), EoS questions Q1–Q18.
   Question wording and options are kept from the sheet; the correct
   answer is never shown. Assessment mode: every answer is recorded,
   the part is built onto the starship and the student moves on.
   Flow per question: work order slides out → the part is built → the next work order slides in.
   ============================================================ */
'use strict';
const IMG = 'Assets/images/';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const g = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const NS = 'http://www.w3.org/2000/svg';

/* ---------------- content ---------------- */
/* obj = exactly what the voice-over says for the section (Assets/vo/s1..s5.mp3) */
const SECS = [
  { name: 'The Hull', short: 'Hull', sub: 'Our Solar System', img: IMG + 'planets/earth.webp', badge: 'badge1', c: '#ff8a3d',
    obj: 'Build the body of the ship. Along the way, show what you know about orbits, gravity and Earth’s place around the Sun.' },
  { name: 'Wings & Fins', short: 'Wings', sub: 'Moon Craters', img: IMG + 'planets/moon.webp', badge: 'badge2', c: '#b9b3e6',
    obj: 'Fit the wings and the tail fin. Along the way, show what you know about what made the Moon’s craters, and why they differ in size.' },
  { name: 'Power & Comms', short: 'Power', sub: 'Satellites', img: IMG + 'craft/satellite.webp', badge: 'badge3', c: '#19c3b0',
    obj: 'Add the solar arrays, the antenna and the battery. Along the way, show what you know about how satellites get power, talk to Earth and stay in orbit.' },
  { name: 'Engines', short: 'Engines', sub: 'Rockets', img: IMG + 'craft/rocket.webp', badge: 'badge4', c: '#ff5d73',
    obj: 'Install the main engine and the boosters. Along the way, show what you know about lift-off, heat shields and rocket fuels.' },
  { name: 'Landing & Payload', short: 'Landing', sub: 'Exploring Space', img: IMG + 'craft/telescope.webp', badge: 'badge5', c: '#7a5cff',
    obj: 'Finish with the landing legs, the payload pod, the docking port and the thrusters. Along the way, show what you know about astronauts, shuttles, telescopes and Mars.' }
];

/* mode: crate (drag into the socket) · switch (flip one lever) · dial (turn the knob) · scan (lock a radar contact) */
const ACTS = [
/* ===== L2ST01 · Our Solar System ===== */
{ ms:0, mode:'crate', socket:'Orbit track', q:'What shape do planetary orbits around the Sun follow?', best:'b',
  items:[['a','Circle'],['b','Ellipse'],['c','Spiral']],
  task:'Drag the right orbit shape into the orbit track.', hint:'Picture the path of a planet round the Sun on a diagram. Is it a perfect circle?' },
{ ms:0, mode:'switch', q:'What force keeps planets in orbit around the Sun?', best:'a',
  items:[['a','Gravity'],['b','Magnetism'],['c','Inertia']],
  task:'Flip the switch for the force that holds the planets in orbit.', hint:'It pulls things towards each other. It is also why you do not float off the Earth.' },
{ ms:0, mode:'dial', q:'Why do planets closer to the Sun orbit faster than those farther away?', best:'b',
  items:[['a','They are smaller'],['b','Sun’s gravity is stronger'],['c','They spin faster']],
  task:'Turn the dial to the reason inner planets move faster.', hint:'Think about how strongly the Sun pulls on a planet that is close to it.' },
{ ms:0, mode:'scan', q:'If Earth’s orbit changed and it moved farther from the Sun, what might happen?', best:'a',
  items:[['a','Earth’s temperature would drop'],['b','Earth’s atmosphere would thicken'],['c','Earth would speed up around the orbit']],
  task:'Scan the options and lock the most likely result.', hint:'The farther you sit from a campfire, the less heat reaches you.' },

/* ===== L2ST02 · Moon Craters ===== */
{ ms:1, mode:'scan', q:'What caused the craters on the Moon’s surface?', best:'c',
  items:[['a','Ocean waves hitting the Moon'],['b','Earthquakes on the Moon'],['c','Impact from asteroids and meteors']],
  task:'Scan the Moon and lock the cause of its craters.', hint:'Space rocks travel very fast. What happens when they hit a surface?' },
{ ms:1, mode:'crate', socket:'Crater model tray', q:'Which material would best represent the texture and shape of lunar craters?', best:'b',
  items:[['a','Cotton'],['b','Clay'],['c','Paper']],
  task:'Drag the best modelling material into the tray.', hint:'You need something that holds a dent and can be shaped.' },
{ ms:1, mode:'switch', q:'Why are some lunar craters bigger than others?', best:'a',
  items:[['a','Bigger craters are made by faster or larger objects.'],['b','Bigger craters form where the Moon’s surface is softer.'],['c','Bigger craters grow larger over time.']],
  task:'Flip the switch for the best explanation.', hint:'Think about throwing a small pebble and a big rock into sand.' },

/* ===== L2ST03 · Satellites ===== */
{ ms:2, mode:'crate', socket:'Power port', q:'Which component in the satellite subsystem provides power?', best:'b',
  items:[['a','Antennas'],['b','Solar panels'],['c','Thrusters']],
  task:'Drag the part that gives the satellite power into the power port.', hint:'Satellites use light from the Sun to make electricity.' },
{ ms:2, mode:'dial', q:'If a satellite battery runs out at night, what will happen?', best:'b',
  items:[['a','It will crash into the Earth’s atmosphere.'],['b','It will switch off until solar panels recharge.'],['c','It will get lost in space.']],
  task:'Turn the dial to what happens when the battery runs out at night.', hint:'Think about what happens when the Sun comes back round.' },
{ ms:2, mode:'scan', q:'Which component helps a satellite communicate?', best:'c',
  items:[['a','Solar panels'],['b','Payload'],['c','Antennas']],
  task:'Scan the parts and lock the one used for communication.', hint:'Which part sends and receives signals?' },
{ ms:2, mode:'switch', q:'A satellite suddenly drifts off its planned orbit. Which subsystem likely failed?', best:'b',
  items:[['a','Communication System'],['b','Propulsion System'],['c','Power System']],
  task:'Flip the switch for the subsystem that failed.', hint:'Which subsystem fires small engines to keep the satellite on its path?' },

/* ===== L2ST04 · Rockets ===== */
{ ms:3, mode:'dial', q:'What force helps rockets lift off from the ground?', best:'c',
  items:[['a','Friction'],['b','Gravity'],['c','Thrust']],
  task:'Turn the dial to the force that lifts the rocket.', hint:'The engines push hot gas down. What push does that give the rocket?' },
{ ms:3, mode:'crate', socket:'Heat shield slot', q:'Which material is best for rocket heat shields?', best:'a',
  items:[['a','Ceramic tiles'],['b','Plastic sheets'],['c','Glass panels']],
  task:'Drag the best heat shield material into the slot.', hint:'A shield must survive extremely high temperatures.' },
{ ms:3, mode:'scan', q:'Evaluate why solid and liquid fuels are both used in modern rockets.', best:'b',
  items:[['a','Solid fuel is more powerful'],['b','Liquid fuel allows control'],['c','Both are equally efficient']],
  task:'Scan the options and lock the best reason.', hint:'Think about which fuel you can throttle up and down, like a tap.' },

/* ===== L2ST05 · Exploring Space ===== */
{ ms:4, mode:'switch', q:'What is the role of an astronaut in a rocket mission?', best:'a',
  items:[['a','Control spacecraft operations'],['b','Build the rocket in space'],['c','Reduce spacecraft weight']],
  task:'Flip the switch for the astronaut’s role.', hint:'Astronauts do far more than ride along.' },
{ ms:4, mode:'crate', socket:'Mission plan', q:'Why did astronauts use a space shuttle instead of a rocket for some missions?', best:'a',
  items:[['a','It could return and be reused.'],['b','It flew faster than light.'],['c','It had better control system.']],
  task:'Drag the reason shuttles were used into the mission plan.', hint:'Rockets are usually used once. What could a shuttle do differently?' },
{ ms:4, mode:'dial', q:'A country wants to launch its own space telescope. What can it learn from Hubble’s design?', best:'a',
  items:[['a','It should be kept above the atmosphere.'],['b','It should be built on the Moon.'],['c','Wheels should be added to move it in space.']],
  task:'Turn the dial to what Hubble teaches about telescope design.', hint:'Air makes stars blurry and twinkly. Where would the view be clearest?' },
{ ms:4, mode:'switch', q:'If you could improve a rocket’s design for Mars exploration, what factor should you prioritise?', best:'a',
  items:[['a','Fuel efficiency'],['b','Stronger heat shielding'],['c','More astronaut seating'],['d','Lightweight materials']],
  task:'Flip the switch for the factor to prioritise.', hint:'Mars is very far away. Which choice helps the rocket make the long trip?' }
];
const TOTAL = ACTS.length;
const COUNTS = SECS.map((_, k) => ACTS.filter(a => a.ms === k).length);
const FIRST = COUNTS.map((_, k) => COUNTS.slice(0, k).reduce((a, b) => a + b, 0));
const secOf = i => ACTS[i].ms;

/* ---------------- state ---------------- */
const S = { view: 0, cur: 0, res: [], snd: true, hint: false, solved: false, review: false, busy: false, eng: null };

/* ---------------- sound effects + voice-over ---------------- */
const SND = {}; ['click', 'drop', 'good', 'bad', 'done', 'launch'].forEach(n => { const a = new Audio('Assets/audio/' + n + '.wav'); a.preload = 'auto'; SND[n] = a; });
function sfx(n) { if (!S.snd || !SND[n]) return; try { const a = SND[n].cloneNode(); a.volume = .55; a.play().catch(() => { }); } catch (e) { } }
/* Mohitha's recorded voice: Assets/vo/intro, s1..s5, q1..q18 (.mp3). If the browser blocks autoplay it starts on the first tap. */
const VO = {
  a: null, pend: null,
  play(name) { this.stop(); if (!S.snd) return; const a = new Audio('Assets/vo/' + name + '.mp3'); this.a = a; a.play().catch(() => { if (this.a === a) { this.pend = name; this.a = null; } }); },
  playWait(name, onDur) {
    this.stop();
    return new Promise(res => {
      let done = false; const fin = () => { if (!done) { done = true; res(); } };
      if (!S.snd) { onDur && onDur(1.2); setTimeout(fin, 1200); return; }
      const a = new Audio('Assets/vo/' + name + '.mp3'); this.a = a;
      a.onloadedmetadata = () => onDur && onDur(a.duration || 3); a.onended = fin; a.onerror = () => { onDur && onDur(1.5); setTimeout(fin, 1500); };
      a.play().catch(() => { onDur && onDur(2.5); setTimeout(fin, 2500); });
    });
  },
  stop() { if (this.a) { try { this.a.pause(); } catch (e) { } this.a = null; } this.pend = null; }
};
addEventListener('pointerdown', e => { if (VO.pend && !e.target.closest('[data-go]')) { const n = VO.pend; VO.pend = null; VO.play(n); } }, true);

/* ---------------- the starship ---------------- */
/* d = where the part comes from (px away from its final spot) · c = where the welding sparks fly · stag = build children one by one */
const PARTS = [
  { n: 'Fuselage', d: [0, -190], c: [180, 290], svg:
    `<rect x="140" y="180" width="80" height="212" fill="url(#gBodyH)" stroke="#1d2340" stroke-width="3"/>
     <path d="M141 240H219M141 300H219" stroke="#7e8bab" stroke-width="1.3" opacity=".7"/>
     <path d="M147 190V384M213 190V384" stroke="#6b7794" stroke-width="3" stroke-dasharray="1 12" stroke-linecap="round"/>
     <rect x="141" y="316" width="78" height="8" fill="#ff5d73"/><rect x="141" y="324" width="78" height="3" fill="#ffd23f"/>` },
  { n: 'Nose cone', d: [0, -210], c: [180, 130], svg:
    `<path d="M140 180C140 138 160 100 180 66C200 100 220 138 220 180Z" fill="url(#gNoseH)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/>
     <path d="M164 108C170 92 175 80 180 66C185 80 190 92 196 108Q180 100 164 108Z" fill="url(#gRedH)" stroke="#1d2340" stroke-width="2.5" stroke-linejoin="round"/>
     <path d="M146 160Q180 150 214 160" fill="none" stroke="#7e8bab" stroke-width="1.4" opacity=".7"/>` },
  { n: 'Cockpit window', d: [150, 0], c: [180, 215], svg:
    `<circle cx="180" cy="215" r="19" fill="url(#gMetal)" stroke="#1d2340" stroke-width="3"/><circle cx="180" cy="215" r="13" fill="url(#gGlass)" stroke="#1d2340" stroke-width="2.5"/>
     <path d="M171 211A10 10 0 0 1 182 204L174 217Z" fill="#fff" opacity=".55"/>
     <circle cx="180" cy="256" r="9" fill="url(#gMetal)" stroke="#1d2340" stroke-width="2.5"/><circle cx="180" cy="256" r="5.5" fill="url(#gGlass)" stroke="#1d2340" stroke-width="2"/>` },
  { n: 'Tail section', d: [0, 150], c: [180, 412], svg:
    `<path d="M140 392L128 436H232L220 392Z" fill="url(#gSkirtH)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/>
     <path d="M134 412H226M131 424H229" stroke="#4d5a7a" stroke-width="2"/>` },
  { n: 'Left fin', d: [-150, 40], c: [116, 420], svg:
    `<path d="M140 352L90 446V474L140 434Z" fill="url(#gRedV)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/><path d="M132 380L102 442" stroke="#fff" stroke-width="2" opacity=".5"/>` },
  { n: 'Right fin', d: [150, 40], c: [244, 420], svg:
    `<path d="M220 352L270 446V474L220 434Z" fill="url(#gRedV)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/><path d="M228 380L258 442" stroke="#fff" stroke-width="2" opacity=".5"/>` },
  { n: 'Stabiliser fins', d: [0, -110], c: [180, 240], svg:
    `<path d="M140 226L112 252L140 256Z" fill="url(#gWing)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/><path d="M220 226L248 252L220 256Z" fill="url(#gWing)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/>` },
  { n: 'Solar arrays', d: [0, -160], c: [180, 168], svg:
    `<path d="M140 168H112M220 168H248" stroke="#1d2340" stroke-width="9"/><path d="M140 168H112M220 168H248" stroke="#aab6d0" stroke-width="4"/>
     <rect x="40" y="140" width="72" height="56" rx="4" fill="url(#gSolar)" stroke="#1d2340" stroke-width="3"/><path d="M64 141V195M88 141V195M41 158.7H111M41 177.3H111" stroke="#9ec0ff" stroke-width="1.3" opacity=".8"/><path d="M46 144L72 144L50 192L46 192Z" fill="#fff" opacity=".18"/>
     <rect x="248" y="140" width="72" height="56" rx="4" fill="url(#gSolar)" stroke="#1d2340" stroke-width="3"/><path d="M272 141V195M296 141V195M249 158.7H319M249 177.3H319" stroke="#9ec0ff" stroke-width="1.3" opacity=".8"/><path d="M254 144L280 144L258 192L254 192Z" fill="#fff" opacity=".18"/>` },
  { n: 'Battery core', d: [-120, 0], c: [180, 293], svg:
    `<rect x="152" y="276" width="56" height="34" rx="6" fill="#1f2a4d" stroke="#0f1530" stroke-width="3"/>
     <g class="glow" fill="#3ef0a0"><rect x="160" y="294" width="8" height="10" rx="1.5"/><rect x="172" y="288" width="8" height="16" rx="1.5"/><rect x="184" y="283" width="8" height="21" rx="1.5"/><rect x="196" y="280" width="8" height="24" rx="1.5"/></g>
     <circle cx="202" cy="282" r="0" fill="#ffd23f"/>` },
  { n: 'Antenna dish', d: [120, -90], c: [238, 116], svg:
    `<path d="M206 166L232 128" stroke="#1d2340" stroke-width="9" stroke-linecap="round"/><path d="M206 166L232 128" stroke="#aab6d0" stroke-width="4" stroke-linecap="round"/>
     <g transform="rotate(-35 244 114)"><ellipse cx="244" cy="114" rx="24" ry="9" fill="url(#gHull)" stroke="#1d2340" stroke-width="3"/><ellipse cx="244" cy="114" rx="15" ry="5" fill="#aab6d0" opacity=".7"/></g>
     <path d="M244 114L256 92" stroke="#1d2340" stroke-width="3"/><circle cx="257" cy="90" r="4.5" fill="#ff5d73" stroke="#1d2340" stroke-width="2.5"/>` },
  { n: 'Navigation sensor', d: [-130, 0], c: [128, 197], svg:
    `<rect x="112" y="184" width="32" height="26" rx="7" fill="url(#gHullD)" stroke="#1d2340" stroke-width="3"/>
     <circle cx="128" cy="197" r="7" fill="#0c2a63" stroke="#1d2340" stroke-width="2.5"/><g class="glow"><circle cx="128" cy="197" r="3.5" fill="#4de0ff"/></g><circle cx="120" cy="190" r="2" fill="#ffd23f"/><circle cx="136" cy="190" r="2" fill="#3ef0a0"/>` },
  { n: 'Main engine', d: [0, 130], c: [180, 484], svg:
    `<path d="M156 434L148 482Q180 496 212 482L204 434Z" fill="url(#gEng)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/>
     <path d="M154 452Q180 458 206 452M151 468Q180 474 209 468" fill="none" stroke="#2a1d14" stroke-width="2" opacity=".6"/>
     <ellipse cx="180" cy="483" rx="30" ry="8" fill="#1b1220" stroke="#1d2340" stroke-width="3"/><ellipse cx="180" cy="483" rx="20" ry="4.5" fill="#ff8a3d" opacity=".9"/>` },
  { n: 'Heat shield tiles', d: [0, 40], c: [180, 376], stag: 55, svg:
    [0, 1].map(r => Array.from({ length: 6 }, (_, k) => `<rect x="${142 + k * 13}" y="${364 + r * 12}" width="11.6" height="10" rx="2" fill="url(#gTile)" stroke="#0f1326" stroke-width="1.3"/>`).join('')).join('') },
  { n: 'Booster rockets', d: [0, 160], c: [180, 360], stag: 0, svg:
    `<rect x="98" y="288" width="38" height="140" rx="19" fill="url(#gBodyH)" stroke="#1d2340" stroke-width="3"/><path d="M98 304Q117 250 136 304Z" fill="url(#gRedH)" stroke="#1d2340" stroke-width="2.5" stroke-linejoin="round"/>
     <path d="M106 428L110 446H124L128 428Z" fill="url(#gEng)" stroke="#1d2340" stroke-width="2.5" stroke-linejoin="round"/><rect x="134" y="304" width="8" height="8" fill="url(#gMetal)"/><rect x="134" y="396" width="8" height="8" fill="url(#gMetal)"/><path d="M98 346H136" stroke="#7e8bab" stroke-width="1.4"/>
     <rect x="224" y="288" width="38" height="140" rx="19" fill="url(#gBodyH)" stroke="#1d2340" stroke-width="3"/><path d="M224 304Q243 250 262 304Z" fill="url(#gRedH)" stroke="#1d2340" stroke-width="2.5" stroke-linejoin="round"/>
     <path d="M232 428L236 446H250L254 428Z" fill="url(#gEng)" stroke="#1d2340" stroke-width="2.5" stroke-linejoin="round"/><rect x="218" y="304" width="8" height="8" fill="url(#gMetal)"/><rect x="218" y="396" width="8" height="8" fill="url(#gMetal)"/><path d="M224 346H262" stroke="#7e8bab" stroke-width="1.4"/>` },
  { n: 'Landing legs', d: [0, -150], c: [180, 470], svg:
    `<path d="M150 436L98 498M210 436L262 498" stroke="#1d2340" stroke-width="10" stroke-linecap="round"/><path d="M150 436L98 498M210 436L262 498" stroke="#aab6d0" stroke-width="5" stroke-linecap="round"/>
     <rect x="80" y="494" width="32" height="7" rx="3" fill="url(#gMetal)" stroke="#1d2340" stroke-width="2.5"/><rect x="248" y="494" width="32" height="7" rx="3" fill="url(#gMetal)" stroke="#1d2340" stroke-width="2.5"/>` },
  { n: 'Payload bay', d: [130, 0], c: [180, 344], svg:
    `<rect x="150" y="330" width="60" height="28" rx="4" fill="url(#gBodyH)" stroke="#1d2340" stroke-width="3"/>
     <rect x="158" y="335" width="44" height="18" rx="3" fill="#ffd23f" stroke="#1d2340" stroke-width="2"/><path d="M166 353L172 335M178 353L184 335M190 353L196 335" stroke="#1d2340" stroke-width="3"/>` },
  { n: 'Docking port', d: [0, -150], c: [180, 44], svg:
    `<rect x="171" y="42" width="18" height="28" rx="3" fill="url(#gMetal)" stroke="#1d2340" stroke-width="3"/>
     <path d="M166 42L171 22H189L194 42Z" fill="url(#gMetal)" stroke="#1d2340" stroke-width="3" stroke-linejoin="round"/><ellipse cx="180" cy="22" rx="9" ry="3.5" fill="#1b1d2b" stroke="#1d2340" stroke-width="2"/>
     <circle cx="174" cy="52" r="2.4" fill="#3ef0a0"/><circle cx="186" cy="52" r="2.4" fill="#ff5d73"/>` },
  { n: 'Thruster pods', d: [0, -60], c: [180, 300], stag: 140, svg:
    [[220, 196, 90], [140, 146, -90], [140, 394, -90], [220, 394, 90]].map(([x, y, r]) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-8 2L8 2L5 -9L-5 -9Z" fill="url(#gMetal)" stroke="#1d2340" stroke-width="2.2" stroke-linejoin="round"/><circle cy="-9" r="3" fill="#ff8a3d" stroke="#1d2340" stroke-width="1.5"/></g>`).join('') }
];
const DEFS = `<defs>
  <linearGradient id="gHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset=".45" stop-color="#d7dfee"/><stop offset="1" stop-color="#8a97b3"/></linearGradient>
  <linearGradient id="gHullD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9e0ee"/><stop offset="1" stop-color="#76839f"/></linearGradient>
  <linearGradient id="gNose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#d3dcee"/><stop offset="1" stop-color="#7d8aa8"/></linearGradient>
  <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8aeaff"/><stop offset=".5" stop-color="#1c6fb8"/><stop offset="1" stop-color="#0c2a63"/></linearGradient>
  <linearGradient id="gWing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f4fb"/><stop offset="1" stop-color="#96a3be"/></linearGradient>
  <linearGradient id="gFin" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#dfe6f4"/><stop offset="1" stop-color="#fff"/></linearGradient>
  <linearGradient id="gSolar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4d7bff"/><stop offset="1" stop-color="#162f94"/></linearGradient>
  <linearGradient id="gEng" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b5a4b"/><stop offset=".5" stop-color="#d09a50"/><stop offset="1" stop-color="#6a4a2c"/></linearGradient>
  <linearGradient id="gTile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#555c78"/><stop offset="1" stop-color="#1b1f33"/></linearGradient>
  <linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdd5e6"/><stop offset=".5" stop-color="#8e9ab6"/><stop offset="1" stop-color="#5d6987"/></linearGradient>
  <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7d8e"/><stop offset="1" stop-color="#cf2a46"/></linearGradient>
  <linearGradient id="gDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58648f"/><stop offset="1" stop-color="#232a52"/></linearGradient>
  <linearGradient id="gFlame" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff2a8"/><stop offset=".4" stop-color="#ffb02e"/><stop offset="1" stop-color="#ff4d2e" stop-opacity="0"/></linearGradient>
  <linearGradient id="gBodyH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f9bb8"/><stop offset=".35" stop-color="#f4f7fd"/><stop offset=".55" stop-color="#fff"/><stop offset=".8" stop-color="#c3cce1"/><stop offset="1" stop-color="#7d89a6"/></linearGradient>
  <linearGradient id="gNoseH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#97a3c0"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#8794b2"/></linearGradient>
  <linearGradient id="gRedH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8203a"/><stop offset=".4" stop-color="#ff7d8e"/><stop offset="1" stop-color="#c8283f"/></linearGradient>
  <linearGradient id="gRedV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7d8e"/><stop offset="1" stop-color="#b8243c"/></linearGradient>
  <linearGradient id="gSkirtH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6c7895"/><stop offset=".45" stop-color="#cbd3e6"/><stop offset="1" stop-color="#626e8c"/></linearGradient>
</defs>`;
function shipSVG() {
  const lat = (y1, y2) => { let o = ''; for (let y = y1; y < y2; y += 48) o += `M40 ${y}L62 ${y + 48}M62 ${y}L40 ${y + 48}`; return o; };
  return `<svg viewBox="30 0 300 560" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Your rocket, built part by part">${DEFS}
  <image href="${IMG}planets/moon.webp" x="256" y="14" width="66" height="66" opacity=".95"/>
  <rect x="-2400" y="530" width="5100" height="900" fill="#232a52"/><rect x="-2400" y="500" width="5100" height="30" fill="url(#gDeck)"/><rect x="-2400" y="500" width="5100" height="5" fill="#ffd23f"/>
  <path d="M-2400 516H2700" stroke="#0f1530" stroke-width="2" stroke-dasharray="30 16" opacity=".5"/>
  <g class="gantry"><rect x="38" y="250" width="26" height="250" fill="#2b356b" stroke="#0f1530" stroke-width="3"/><path d="${lat(250, 490)}" stroke="#5c6bb8" stroke-width="2.5" fill="none"/><rect x="64" y="296" width="72" height="8" fill="#3b4aa0" stroke="#0f1530" stroke-width="2"/><rect x="64" y="384" width="72" height="8" fill="#3b4aa0" stroke="#0f1530" stroke-width="2"/><circle class="blink" cx="51" cy="242" r="6" fill="#ff5d73"/></g>
  <path d="M104 500h152l-14-10H118z" fill="#3b4aa0" stroke="#0f1530" stroke-width="3" stroke-linejoin="round"/><rect x="148" y="500" width="64" height="30" fill="#0c1030"/>
  <ellipse cx="180" cy="502" rx="120" ry="5" fill="#000" opacity=".3"/>
  <g id="hover" class="hover"><g id="shipMove"><g id="ship">
    <g id="flame" class="flame"><path d="M146 484Q150 540 180 640Q210 540 214 484Z" fill="url(#gFlame)"/><path d="M164 486Q170 540 180 590Q190 540 196 486Z" fill="#fff6c9" opacity=".9"/></g>
    ${PARTS.map((p, i) => `<g id="p${i}" class="part"><g class="gh">${p.svg}</g><g class="real">${p.svg}</g></g>`).join('')}
    <g id="fx"></g>
  </g></g></g></svg>`;
}
function sparks(cx, cy) {
  const fx = g('fx'), el = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const ring = el('circle', { cx, cy, r: 8, fill: 'none', stroke: '#ffd23f', 'stroke-width': 4 }); ring.style.cssText = 'transform-box:fill-box;transform-origin:center'; fx.appendChild(ring);
  ring.animate([{ transform: 'scale(.4)', opacity: 1 }, { transform: 'scale(4.2)', opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => ring.remove();
  for (let k = 0; k < 16; k++) {
    const c = el('circle', { cx, cy, r: 2 + Math.random() * 2.6, fill: k % 3 ? '#ffd23f' : '#fff' }); fx.appendChild(c);
    const a = Math.random() * 6.283, d = 26 + Math.random() * 54;
    c.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 16}px)`, opacity: 0 }], { duration: 560 + Math.random() * 380, easing: 'ease-out' }).onfinish = () => c.remove();
  }
}

/* ---------------- helpers ---------------- */
function progress() {
  const done = S.res.filter(Boolean).length, pts = S.res.reduce((a, r) => a + (r ? r.pts : 0), 0);
  return { done, pct: Math.round(done / TOTAL * 100), score: Math.round(pts / TOTAL * 100), pts };
}
function secDone(k) { for (let i = FIRST[k]; i < FIRST[k] + COUNTS[k]; i++) if (!S.res[i]) return false; return true; }
function setCap(t, k) { const c = g('cap'); c.className = 'cap ' + (k || ''); c.textContent = t; }
function paint() {
  const p = progress();
  for (let i = 0; i < TOTAL; i++) { const e = g('p' + i); e.classList.toggle('on', !!S.res[i]); e.classList.toggle('next', i === S.view && !S.review && !S.res[i] && !S.busy); }
  
  g('meter').style.setProperty('--p', p.pct); g('mPct').textContent = p.pct + '%'; g('meter').setAttribute('aria-valuenow', p.pct);
  const cs = S.view < TOTAL ? secOf(S.view) : -1;
  $$('.chip', g('chips')).forEach((c, k) => { c.classList.toggle('done', secDone(k)); c.classList.toggle('cur', k === cs && !secDone(k)); });
  g('bBack').style.visibility = S.view > 0 && S.view <= S.cur && !S.busy ? 'visible' : 'hidden';
}
function syncGo() {
  const b = g('bGo'); let ok = true;
  if (S.busy) ok = false;
  else if (!S.review && !S.solved && S.eng) ok = S.eng.value() != null;
  b.disabled = !ok;
}
const api = { sfx, touch() { if (S.hint) toggleHint(false); syncGo(); } };
function toggleHint(v) { S.hint = v; g('bubble').classList.toggle('off', !v); g('bHint').classList.toggle('on', v); refit(); }

/* ---------------- drag with tap fallback ---------------- */
function dragify(node, o) {
  node.addEventListener('pointerdown', e => {
    if (e.button > 0) return;
    const sx = e.clientX, sy = e.clientY, r = node.getBoundingClientRect(); let ghost = null, moved = false, hot = null;
    const mv = ev => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 7) {
        moved = true; ghost = node.cloneNode(true); ghost.classList.add('ghost');
        ghost.style.cssText = `position:fixed;left:0;top:0;width:${r.width}px;pointer-events:none;z-index:9999`;
        document.body.appendChild(ghost); node.classList.add('lifted');
      }
      if (moved) {
        ghost.style.transform = `translate(${r.left + ev.clientX - sx}px,${r.top + ev.clientY - sy}px) rotate(3deg)`;
        const t = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.matches(o.targets));
        if (hot !== t) { hot && hot.classList.remove('hot'); hot = t || null; hot && hot.classList.add('hot'); }
      }
    };
    const up = ev => {
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointercancel', up);
      hot && hot.classList.remove('hot'); ghost && ghost.remove(); node.classList.remove('lifted');
      if (!moved) { o.tap && o.tap(node); return; }
      const t = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.matches(o.targets));
      o.drop && o.drop(t || null, node);
    };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true }); window.addEventListener('pointercancel', up, { once: true });
    e.preventDefault();
  });
}

/* ---------------- answer modes ---------------- */
const ANS = {};
ANS.crate = (act, m, api) => {
  let placed = null;
  m.innerHTML = `<div class="socket"><em>${esc(act.socket)}</em><div class="sk"></div></div><div class="crates"></div>`;
  const sk = $('.sk', m), box = $('.socket', m), tray = $('.crates', m);
  const crate = it => { const c = mk('div', 'crate', esc(it[1])); c.dataset.id = it[0]; return c; };
  function render() {
    sk.innerHTML = ''; tray.innerHTML = ''; box.classList.toggle('filled', !!placed);
    if (placed) { const c = crate(act.items.find(i => i[0] === placed)); sk.appendChild(c); dragify(c, { targets: '.socket,.crates', tap: () => { placed = null; api.touch(); render(); }, drop: t => { if (!t || !t.classList.contains('socket')) { placed = null; api.touch(); render(); } } }); }
    act.items.filter(i => i[0] !== placed).forEach(it => {
      const c = crate(it); tray.appendChild(c);
      dragify(c, { targets: '.socket', tap: () => { placed = it[0]; api.sfx('drop'); api.touch(); render(); }, drop: t => { if (t) { placed = it[0]; api.sfx('drop'); api.touch(); render(); } } });
    });
  }
  render();
  return { value: () => placed, summary: () => (act.items.find(i => i[0] === placed) || [])[1] };
};
ANS.switch = (act, m, api) => {
  let sel = null; m.innerHTML = '<div class="board"></div>'; const box = $('.board', m);
  act.items.forEach(it => {
    const b = mk('button', 'sw', `<span class="lv"></span><span>${esc(it[1])}</span>`); b.dataset.id = it[0];
    b.onclick = () => { sel = it[0]; $$('.sw', box).forEach(x => x.classList.toggle('on', x === b)); api.sfx('click'); api.touch(); };
    box.appendChild(b);
  });
  return { value: () => sel, summary: () => (act.items.find(i => i[0] === sel) || [])[1] };
};
ANS.dial = (act, m, api) => {
  let pos = -1; const n = act.items.length, ang = i => n === 1 ? 0 : -62 + i * (124 / (n - 1));
  m.innerHTML = `<div class="dialbox"><div class="knob" title="Turn"><div class="needle"></div><b></b></div><div class="dl-opts"></div></div>`;
  const kn = $('.knob', m), nd = $('.needle', m), opts = $('.dl-opts', m);
  nd.style.transform = 'rotate(-118deg)';
  const set = i => { pos = i; nd.style.transform = `rotate(${ang(i)}deg)`; $$('.dl-opt', opts).forEach((b, j) => b.classList.toggle('on', j === i)); api.sfx('click'); api.touch(); };
  act.items.forEach((it, i) => { const b = mk('button', 'dl-opt', `<i>${i + 1}</i><span>${esc(it[1])}</span>`); b.onclick = () => set(i); opts.appendChild(b); });
  kn.onclick = () => set((pos + 1) % n);
  return { value: () => pos >= 0 ? act.items[pos][0] : null, summary: () => pos >= 0 ? act.items[pos][1] : '' };
};
ANS.scan = (act, m, api) => {
  let sel = null; const n = act.items.length;
  m.innerHTML = `<div class="scanbox"><div class="radar"><div class="sweep"></div></div><div class="chips-l"></div></div>`;
  const radar = $('.radar', m), list = $('.chips-l', m);
  act.items.forEach((it, i) => {
    const b = mk('button', 'chip-o', esc(it[1])); b.dataset.id = it[0];
    b.onclick = () => {
      sel = it[0]; $$('.chip-o', list).forEach(x => x.classList.toggle('on', x === b));
      $$('.dot', radar).forEach(d => d.remove());
      const a = (i / n) * 6.283 + .6, rr = 22 + (i % 2) * 14; const d = mk('i', 'dot'); d.style.left = (50 + rr * Math.cos(a)) + '%'; d.style.top = (50 + rr * Math.sin(a)) + '%'; radar.appendChild(d);
      api.sfx('click'); api.touch();
    };
    list.appendChild(b);
  });
  return { value: () => sel, summary: () => (act.items.find(i => i[0] === sel) || [])[1] };
};

/* ---------------- fit (no scrollbars, ever) ---------------- */
function fit() {
  const o = g('fitBox'), i = g('fitIn'), H = o.clientHeight - 8; if (H < 20) return;
  i.style.transform = 'none'; i.style.minHeight = '0'; i.style.width = '100%';
  let k = 1;
  for (let n = 0; n < 5; n++) {
    i.style.width = (100 / k) + '%'; const h = i.offsetHeight, nk = Math.max(.4, Math.min(1, H / h));
    if (Math.abs(nk - k) < .01) { k = nk; break; } k = nk;
  }
  for (let n = 0; n < 24 && k > .4; n++) { i.style.width = (100 / k) + '%'; if (i.offsetHeight * k <= H) break; k -= .025; }
  i.style.width = (100 / k) + '%'; i.style.minHeight = (H / k) + 'px'; i.style.transform = k < .995 ? `scale(${k})` : 'none';
}
const refit = () => requestAnimationFrame(() => requestAnimationFrame(fit));
function fitOv() { const c = $('.card-ov', g('ov')); if (!c) return; c.style.transform = 'none'; const k = Math.min(1, (innerHeight - 24) / c.offsetHeight, (innerWidth - 24) / c.offsetWidth); c.style.transform = k < .995 ? `scale(${k * .98})` : 'none'; }

/* ---------------- activity flow ---------------- */
function render(i) {
  const a = ACTS[i], sec = SECS[a.ms], idx = i - FIRST[a.ms];
  g('ordTag').textContent = `Work order ${idx + 1} of ${COUNTS[a.ms]}`; g('ordSec').textContent = sec.name;
  g('qText').textContent = a.q; g('task').textContent = a.task; g('bubbleTxt').textContent = a.hint;
}
function load(i) {
  S.view = i; S.review = false; S.solved = false; toggleHint(false); revealTok++; g('order').classList.add('wait');
  const a = ACTS[i]; render(i);
  const m = g('act'); m.innerHTML = ''; S.eng = ANS[a.mode](a, m, api);
  g('bGo').querySelector('.lbl').textContent = i === TOTAL - 1 ? 'Build & launch' : 'Build part';
  setCap('Next part: ' + PARTS[i].n, 'next'); paint(); syncGo(); refit();
}
function showReview(j) {
  S.view = j; S.review = true; S.solved = true; toggleHint(false); revealTok++; g('order').classList.remove('wait'); render(j);
  g('act').innerHTML = `<div class="review"><p>Part built. Your answer:</p><div class="rv">${esc(S.res[j].summary || '')}</div></div>`;
  g('bGo').querySelector('.lbl').textContent = 'Next'; S.eng = null; setCap(PARTS[j].n + ' · built', 'ok'); paint(); syncGo(); refit();
}

/* a loading bar runs for as long as the question is read aloud, then the options appear */
let revealTok = 0;
async function reveal() {
  const o = g('order'), tok = ++revealTok;
  if (S.review) { o.classList.remove('wait'); return; }
  o.classList.add('wait'); const u = $('u', g('voBar')); u.style.transition = 'none'; u.style.width = '0%'; void u.offsetWidth;
  await VO.playWait('q' + (S.view + 1), d => { u.style.transition = `width ${d}s linear`; u.style.width = '100%'; });
  if (tok !== revealTok) return;
  o.classList.remove('wait'); refit(); syncGo();
}
/* the work order slides away to the left and comes back from the right */
async function enter() {
  const st = g('stage'), o = g('order');
  st.classList.remove('building'); o.classList.add('pre'); st.classList.remove('out'); void o.offsetWidth; o.classList.remove('pre');
  await wait(560); reveal();
}
async function swap(fn) {
  S.busy = true; syncGo(); paint(); VO.stop();
  g('stage').classList.add('out'); await wait(420);
  fn(); await enter(); S.busy = false; syncGo(); paint();
}

/* build the part onto the ship */
async function build(i) {
  const P = PARTS[i], el = g('p' + i), real = $('.real', el);
  g('bayS').textContent = `Part ${i + 1} of ${TOTAL}`; g('bayT').textContent = P.n;
  setCap('Building: ' + P.n + '…', 'busy'); sfx('launch');
  el.classList.remove('next'); el.classList.add('on');
  const kids = P.stag ? [...real.children] : [real], dur = P.stag ? 520 : 1000;
  kids.forEach((k, j) => k.animate(
    [{ transform: `translate(${P.d[0]}px,${P.d[1]}px)`, opacity: 0 }, { transform: 'translate(0px,0px)', opacity: 1, offset: .86 }, { transform: 'translate(0px,2px)', opacity: 1, offset: .93 }, { transform: 'translate(0px,0px)', opacity: 1 }],
    { duration: dur, delay: P.stag ? j * P.stag : 0, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' }));
  const total = dur + (P.stag ? (kids.length - 1) * P.stag : 0);
  await wait(total * .86);
  sparks(P.c[0], P.c[1]); sfx('drop');
  const m = g('shipMove'); m.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-3px,2px)' }, { transform: 'translate(3px,-2px)' }, { transform: 'translate(-2px,1px)' }, { transform: 'translate(0,0)' }], { duration: 420 });
  await wait(total * .14 + 260);
  setCap('✓ ' + P.n + ' built', 'ok'); sfx('good'); paint(); await wait(650);
}
let launchAnim = null;
async function launch() {
  g('bayS').textContent = 'Starship complete'; g('bayT').textContent = 'Launch!';
  setCap('All systems go!', 'ok'); sfx('done'); await wait(700); sfx('launch');
  const fl = g('flame'); fl.classList.add('on', 'boost');
  launchAnim = g('shipMove').animate([
    { transform: 'translate(0,0)' }, { transform: 'translate(-7px,3px)', offset: .06 }, { transform: 'translate(6px,-2px)', offset: .12 }, { transform: 'translate(-5px,2px)', offset: .18 },
    { transform: 'translate(4px,-1px)', offset: .24 }, { transform: 'translate(0,0)', offset: .28 }, { transform: 'translate(0px,-1100px)' }], { duration: 2800, easing: 'ease-in', fill: 'forwards' });
  await wait(2500);
}
async function onGo() {
  if (S.skip) { const r = S.skip; S.skip = null; sfx('click'); r(); return; }
  if (S.busy || g('bGo').disabled) return; sfx('click'); VO.stop();
  if (S.review) { await swap(() => { if (S.view + 1 < S.cur) showReview(S.view + 1); else load(S.cur); }); return; }
  const a = ACTS[S.view], v = S.eng.value(); if (v == null) return;
  const i = S.view; S.solved = true; S.busy = true; toggleHint(false);
  S.res[i] = { pts: v === a.best ? 1 : 0, summary: S.eng.summary() }; syncGo(); paint();
  g('bayS').textContent = `Part ${i + 1} of ${TOTAL}`; g('bayT').textContent = PARTS[i].n;
  const st = g('stage'); st.classList.add('building'); await wait(650);   /* question shrinks, build panel slides down from the top */
  await build(i); S.cur = i + 1;
  if (i + 1 >= TOTAL) { await wait(1200); await launch(); S.busy = false; UI.report(); return; }
  /* wait 5 s, or until the student presses Next */
  g('bGo').querySelector('.lbl').textContent = 'Next question'; g('bGo').disabled = false;
  await new Promise(r => { const t = setTimeout(() => { S.skip = null; r(); }, 5000); S.skip = () => { clearTimeout(t); r(); }; });
  S.skip = null; g('bGo').disabled = true;
  if (secOf(i + 1) !== secOf(i)) { sfx('done'); await new Promise(r => UI.brief(secOf(i + 1), r)); }
  load(i + 1); st.classList.remove('building'); await wait(700);   /* build panel slides up, question grows back */
  reveal(); S.busy = false; syncGo(); paint();
}
function back() { if (S.busy || S.view <= 0) return; sfx('click'); swap(() => showReview(S.view - 1)); }

/* ---------------- overlays ---------------- */
const UI = {
  show(html, onBtn, voice) {
    const o = g('ov'); o.className = 'ov'; o.innerHTML = html; const b = $('[data-go]', o);
    if (b) b.onclick = () => { sfx('click'); VO.stop(); o.className = 'ov hidden'; onBtn && onBtn(); };
    requestAnimationFrame(fitOv); if (voice) VO.play(voice); else VO.stop();
  },
  intro() {
    UI.show(`<div class="card-ov wide"><img class="hero" src="${IMG}Characters/guide-half.webp" alt=""><div><small>Hangar control</small><h2>Welcome, Starship Builders!</h2><p>Your spaceship is only a blueprint. Each work order is a question about space. Answer it, and the part is built and bolted on.</p><p>Build all <b>18 parts</b> to launch the ship.</p><button class="btn go" data-go><span class="lbl">Start building</span><img src="Assets/icons/next.svg" alt=""></button></div></div>`, () => UI.brief(0, () => { load(0); enter(); }), 'intro');
  },
  brief(k, go) {
    const s = SECS[k], names = PARTS.slice(FIRST[k], FIRST[k] + COUNTS[k]).map(p => `<span>${p.n}</span>`).join('');
    UI.show(`<div class="card-ov"><img class="sec-img" src="${s.img}" alt=""><small>Section ${k + 1} of 5</small><h2>${s.name}</h2><p>${s.obj}</p><div class="parts-l">${names}</div><button class="btn go" data-go><span class="lbl">Start section</span><img src="Assets/icons/next.svg" alt=""></button></div>`, go, 's' + (k + 1));
  },
  report() {
    const p = progress(), gr = p.score >= 85 ? ['Flight Commander', 'Outstanding! Your starship is built like a real flight director’s.'] : p.score >= 60 ? ['Chief Engineer', 'Great work! Your space skills are strong and growing.'] : ['Space Cadet', 'Starship launched! Keep practising and you will be commander soon.'];
    sfx('done'); UI.show(`<div class="card-ov"><img class="badge-big" src="${IMG}badge-final.svg" alt=""><small>Launch report</small><h2>Starship launched!</h2>
      <div class="stats"><div><b>Launched</b><span>Ship status</span></div><div><b>5 / 5</b><span>Sections built</span></div><div><b>${p.done} / ${TOTAL}</b><span>Parts built</span></div><div><b>${p.score}%</b><span>Assessment score</span></div><div><b>${p.pts}</b><span>Perfect parts</span></div><div><b>${gr[0]}</b><span>Overall</span></div></div>
      <div class="badges">${SECS.map(s => `<img src="${IMG}${s.badge}.svg" alt="${s.short}" title="${s.name}">`).join('')}</div><p>${gr[1]}</p>
      <button class="btn go" data-go><img src="Assets/icons/restart.svg" alt=""><span class="lbl">Build again</span></button></div>`, () => reset());
  },
  confirm(text, yes) {
    const o = g('ov'); o.className = 'ov'; o.innerHTML = `<div class="card-ov"><h2>Restart the build?</h2><p>${text}</p><div class="row"><button class="btn ghost" data-no><span class="lbl">Keep building</span></button><button class="btn go" data-yes><span class="lbl">Restart</span></button></div></div>`;
    $('[data-no]', o).onclick = () => { o.className = 'ov hidden'; }; $('[data-yes]', o).onclick = () => { o.className = 'ov hidden'; yes(); };
    requestAnimationFrame(fitOv);
  }
};
function reset() {
  VO.stop(); launchAnim && launchAnim.cancel(); launchAnim = null; g('flame').classList.remove('on', 'boost');
  S.view = 0; S.cur = 0; S.res = []; S.busy = false; g('stage').classList.add('out'); g('stage').classList.remove('building');
  load(0); UI.intro();
}

/* ---------------- wire up ---------------- */
g('stWrap').innerHTML = shipSVG();
g('chips').innerHTML = SECS.map(s => `<span class="chip"><img src="${s.img}" alt="">${s.short}</span>`).join('');
g('bGo').onclick = onGo; g('bBack').onclick = back;
g('bHint').onclick = () => { if (S.busy) return; sfx('click'); toggleHint(!S.hint); };
g('bListen').onclick = () => { if (S.busy || g('order').classList.contains('wait')) return; VO.play('q' + (S.view + 1)); };
g('bSnd').onclick = () => { S.snd = !S.snd; if (!S.snd) VO.stop(); g('sndIc').src = 'Assets/icons/' + (S.snd ? 'sound' : 'mute') + '.svg'; g('bSnd').classList.toggle('on', !S.snd); if (S.snd) sfx('click'); };
g('bRst').onclick = () => { if (S.busy) return; sfx('click'); UI.confirm('Every answer and built part will be cleared and you go back to the blueprint.', reset); };
new ResizeObserver(() => { refit(); fitOv(); }).observe(g('fitBox'));
addEventListener('resize', () => { refit(); fitOv(); });
new MutationObserver(refit).observe(g('act'), { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
setInterval(fit, 800);
document.addEventListener('contextmenu', e => { if (e.target.closest('.crate')) e.preventDefault(); });
load(0); UI.intro();
