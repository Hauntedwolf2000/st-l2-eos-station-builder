/* ============================================================
   Orbit Station Builder  –  Space Technology EOS · Level 2
   Source: sheet tab "ST - YR1", Level 2 (L2ST01 – L2ST05), EoS questions Q1–Q18.
   Question wording and options are kept from the sheet; the correct
   answer is never shown. Assessment mode: every answer is recorded,
   the part is installed and the student moves on.
   ============================================================ */
'use strict';
const IMG = 'Assets/images/';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const g = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };

/* ---------------- content ---------------- */
const SECS = [
  { name: 'Core Hub', short: 'Hub', sub: 'Our Solar System', img: IMG + 'planets/earth.webp', badge: 'badge1', c: '#ff8a3d',
    obj: 'Fit the hub that keeps the station in step with the planets: orbits, gravity and Earth’s place around the Sun.' },
  { name: 'Lunar Lab', short: 'Lab', sub: 'Moon Craters', img: IMG + 'planets/moon.webp', badge: 'badge2', c: '#b9b3e6',
    obj: 'Build the lab that studies the Moon: what made its craters and why they come in different sizes.' },
  { name: 'Satellite Dock', short: 'Dock', sub: 'Satellites', img: IMG + 'craft/satellite.webp', badge: 'badge3', c: '#19c3b0',
    obj: 'Add the dock where satellites are serviced: power, communication and keeping to their orbit.' },
  { name: 'Launch Bay', short: 'Bay', sub: 'Rockets', img: IMG + 'craft/rocket.webp', badge: 'badge4', c: '#ff5d73',
    obj: 'Finish the launch bay: what lifts a rocket, what protects it and how its fuels work.' },
  { name: 'Observatory', short: 'Dome', sub: 'Exploring Space', img: IMG + 'craft/telescope.webp', badge: 'badge5', c: '#7a5cff',
    obj: 'Top the station with an observatory: astronauts, shuttles, telescopes and rockets for Mars.' }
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

/* ---------------- sound ---------------- */
const SND = {}; ['click', 'drop', 'good', 'bad', 'done', 'launch'].forEach(n => { const a = new Audio('Assets/audio/' + n + '.wav'); a.preload = 'auto'; SND[n] = a; });
function sfx(n) { if (!S.snd || !SND[n]) return; try { const a = SND[n].cloneNode(); a.volume = .6; a.play().catch(() => { }); } catch (e) { } }

/* ---------------- station drawing ---------------- */
const WIN = [[156, 186, 9], [204, 186, 9], [156, 214, 9], [204, 214, 9],
             [62, 200, 9], [84, 200, 9], [106, 200, 9],
             [250, 200, 8], [270, 200, 8], [290, 200, 8], [310, 200, 8],
             [152, 296, 9], [180, 296, 9], [208, 296, 9],
             [153, 90, 7], [171, 90, 7], [189, 90, 7], [207, 90, 7]];
function stationSVG() {
  const w = k => WIN.slice(FIRST[k], FIRST[k] + COUNTS[k]).map((p, j) => `<circle class="win" id="w${FIRST[k] + j}" cx="${p[0]}" cy="${p[1]}" r="${p[2]}"/>`).join('');
  const C = SECS.map(s => s.c);
  return `<svg viewBox="0 0 360 400" role="img" aria-label="Your space station, built part by part">
  <g class="sec" id="sec1" style="--c:${C[1]}"><rect class="tube" x="116" y="190" width="24" height="20"/><rect class="body" x="36" y="172" width="92" height="56" rx="14"/>
    <circle class="deco" cx="70" cy="186" r="4"/><circle class="deco" cx="108" cy="218" r="5"/><circle class="deco" cx="50" cy="217" r="3"/>${w(1)}</g>
  <g class="sec" id="sec2" style="--c:${C[2]}"><rect class="tube" x="220" y="190" width="24" height="20"/>
    <rect class="panel" x="236" y="122" width="84" height="38" rx="6"/><rect class="panel" x="236" y="240" width="84" height="38" rx="6"/>
    <path class="deco" d="M264 124v34M292 124v34M264 242v34M292 242v34"/><rect class="body" x="232" y="172" width="92" height="56" rx="14"/>${w(2)}</g>
  <g class="sec" id="sec4" style="--c:${C[4]}"><rect class="tube" x="168" y="104" width="24" height="42"/><rect class="body" x="136" y="60" width="88" height="48" rx="12"/>
    <path class="body" d="M142 60a38 38 0 0 1 76 0z"/><path class="deco" d="M200 30l26-14"/>${w(4)}</g>
  <g class="sec" id="sec3" style="--c:${C[3]}"><rect class="tube" x="168" y="252" width="24" height="20"/><rect class="body" x="128" y="266" width="104" height="58" rx="12"/>
    <path class="body" d="M180 330c18 14 20 40 14 58h-28c-6-18-4-44 14-58z"/><path class="body" d="M166 360l-16 26 18-6zM194 360l16 26-18-6z"/>
    <circle class="deco" cx="180" cy="356" r="6"/><path class="flame" d="M172 388h16l-8 22z"/>${w(3)}</g>
  <g class="sec" id="sec0" style="--c:${C[0]}"><circle class="ring-bg" cx="180" cy="200" r="62"/><circle class="ring" id="ring" cx="180" cy="200" r="62" stroke-dasharray="389.6" stroke-dashoffset="389.6"/>
    <circle class="hub" id="hub" cx="180" cy="200" r="52" style="--c:${C[0]}"/>${w(0)}</g>
  </svg>`;
}

/* ---------------- helpers ---------------- */
function progress() {
  const done = S.res.filter(Boolean).length, pts = S.res.reduce((a, r) => a + (r ? r.pts : 0), 0);
  return { done, pct: Math.round(done / TOTAL * 100), score: Math.round(pts / TOTAL * 100), pts, perfect: pts };
}
function secDone(k) { for (let i = FIRST[k]; i < FIRST[k] + COUNTS[k]; i++) if (!S.res[i]) return false; return true; }
function paint() {
  const p = progress();
  for (let i = 0; i < TOTAL; i++) g('w' + i).classList.toggle('lit', !!S.res[i]);
  SECS.forEach((s, k) => { const d = secDone(k); g('sec' + k).classList.toggle('built', d); if (k === 0) g('hub').classList.toggle('built', d); });
  g('ring').style.strokeDashoffset = 389.6 * (1 - p.pct / 100);
  g('meter').style.setProperty('--p', p.pct); g('mPct').textContent = p.pct + '%';
  g('meter').setAttribute('aria-valuenow', p.pct);
  const cs = S.view < TOTAL ? secOf(S.view) : -1;
  $$('.chip', g('chips')).forEach((c, k) => { c.classList.toggle('done', secDone(k)); c.classList.toggle('cur', k === cs && !secDone(k)); });
  g('bBack').style.visibility = S.view > 0 && S.view <= S.cur ? 'visible' : 'hidden';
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
  g('order').classList.remove('swap'); void g('order').offsetWidth; g('order').classList.add('swap');
}
function load(i) {
  S.view = i; S.review = false; S.solved = false; S.busy = false; toggleHint(false);
  const a = ACTS[i]; render(i);
  const m = g('act'); m.innerHTML = ''; S.eng = ANS[a.mode](a, m, api);
  g('bGo').querySelector('.lbl').textContent = i === TOTAL - 1 ? 'Finish station' : 'Install part';
  paint(); syncGo(); refit();
}
function showReview(j) {
  S.view = j; S.review = true; S.solved = true; S.busy = false; toggleHint(false); render(j);
  g('act').innerHTML = `<div class="review"><p>Part installed. Your answer:</p><div class="rv">${esc(S.res[j].summary || '')}</div></div>`;
  g('bGo').querySelector('.lbl').textContent = 'Next'; S.eng = null; paint(); syncGo(); refit();
}
function flyTo(i, done) {
  const from = g('bGo').getBoundingClientRect(), to = g('w' + i).getBoundingClientRect(); const f = mk('div', 'fly'); document.body.appendChild(f);
  const x0 = from.left + from.width / 2, y0 = from.top + from.height / 2, x1 = to.left + to.width / 2, y1 = to.top + to.height / 2;
  const an = f.animate([{ transform: `translate(${x0}px,${y0}px) scale(1)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 60}px) scale(1.4)` }, { transform: `translate(${x1}px,${y1}px) scale(.6)` }], { duration: 650, easing: 'ease-in-out' });
  an.onfinish = () => { f.remove(); done(); };
}
function onGo() {
  if (S.busy || g('bGo').disabled) return; sfx('click');
  if (S.review) { if (S.view + 1 < S.cur) showReview(S.view + 1); else load(S.cur); return; }
  const a = ACTS[S.view], v = S.eng.value(); if (v == null) return;
  S.solved = true; S.busy = true; const i = S.view;
  S.res[i] = { pts: v === a.best ? 1 : 0, summary: S.eng.summary() }; syncGo(); sfx('launch');
  flyTo(i, () => {
    paint(); sfx('good'); const st = $('.station'); st.classList.remove('wobble'); void st.offsetWidth; st.classList.add('wobble');
    setTimeout(() => { S.cur = i + 1; S.busy = false; advance(i); }, 700);
  });
}
function advance(i) {
  if (i + 1 >= TOTAL) { UI.report(); return; }
  if (secOf(i + 1) !== secOf(i)) { sfx('done'); UI.brief(secOf(i + 1), () => load(i + 1)); } else load(i + 1);
}
function back() { if (S.busy || S.view <= 0) return; sfx('click'); showReview(S.view - 1); }

/* ---------------- overlays ---------------- */
const UI = {
  show(html, onBtn) { const o = g('ov'); o.className = 'ov'; o.innerHTML = html; const b = $('[data-go]', o); if (b) b.onclick = () => { sfx('click'); o.className = 'ov hidden'; onBtn && onBtn(); }; requestAnimationFrame(fitOv); },
  intro() {
    UI.show(`<div class="card-ov wide"><img class="hero" src="${IMG}Characters/guide-half.webp" alt=""><div><small>Station control</small><h2>Welcome, Station Builders!</h2><p>Your space station is just a blueprint. Each work order below is a question about space. Answer it and the part is installed. Light up all <b>18 windows</b> to finish the build.</p><p>Drag, flip, turn and scan. If something does not work, look again and try!</p><button class="btn go" data-go><span class="lbl">Start building</span><img src="Assets/icons/next.svg" alt=""></button></div></div>`, () => UI.brief(0, () => load(0)));
  },
  brief(k, go) {
    const s = SECS[k]; UI.show(`<div class="card-ov"><img class="sec-img" src="${s.img}" alt=""><small>Section ${k + 1} of 5</small><h2>${s.name}</h2><p><b>${s.sub}</b></p><p>${s.obj}</p><span class="count">${COUNTS[k]} parts to install</span><br><button class="btn go" data-go><span class="lbl">Start section</span><img src="Assets/icons/next.svg" alt=""></button></div>`, go);
  },
  report() {
    const p = progress(), gr = p.score >= 85 ? ['Station Commander', 'Outstanding! Your station is built like a real flight director’s.'] : p.score >= 60 ? ['Chief Engineer', 'Great work! Your space skills are strong and growing.'] : ['Space Cadet', 'Station complete! Keep practising and you will be commander soon.'];
    sfx('done'); UI.show(`<div class="card-ov"><img class="badge-big" src="${IMG}badge-final.svg" alt=""><small>Station report</small><h2>Station complete!</h2>
      <div class="stats"><div><b>Complete</b><span>Station status</span></div><div><b>5 / 5</b><span>Sections built</span></div><div><b>${p.done} / ${TOTAL}</b><span>Parts installed</span></div><div><b>${p.score}%</b><span>Assessment score</span></div><div><b>${p.pts}</b><span>Perfect parts</span></div><div><b>${gr[0]}</b><span>Overall</span></div></div>
      <div class="badges">${SECS.map(s => `<img src="${IMG}${s.badge}.svg" alt="${s.short}" title="${s.name}">`).join('')}</div><p>${gr[1]}</p>
      <button class="btn go" data-go><img src="Assets/icons/restart.svg" alt=""><span class="lbl">Build again</span></button></div>`, () => reset());
  },
  confirm(text, yes) {
    const o = g('ov'); o.className = 'ov'; o.innerHTML = `<div class="card-ov"><h2>Restart the build?</h2><p>${text}</p><div class="row"><button class="btn ghost" data-no><span class="lbl">Keep building</span></button><button class="btn go" data-yes><span class="lbl">Restart</span></button></div></div>`;
    $('[data-no]', o).onclick = () => { o.className = 'ov hidden'; }; $('[data-yes]', o).onclick = () => { o.className = 'ov hidden'; yes(); };
  }
};
function reset() { S.view = 0; S.cur = 0; S.res = []; S.busy = false; toggleHint(false); paint(); UI.intro(); load(0); }

/* ---------------- wire up ---------------- */
g('stWrap').innerHTML = stationSVG();
g('chips').innerHTML = SECS.map(s => `<span class="chip"><img src="${s.img}" alt="">${s.short}</span>`).join('');
g('bGo').onclick = onGo; g('bBack').onclick = back;
g('bHint').onclick = () => { sfx('click'); toggleHint(!S.hint); };
g('bSnd').onclick = () => { S.snd = !S.snd; g('sndIc').src = 'Assets/icons/' + (S.snd ? 'sound' : 'mute') + '.svg'; g('bSnd').classList.toggle('on', !S.snd); if (S.snd) sfx('click'); };
g('bRst').onclick = () => { sfx('click'); UI.confirm('Every answer and installed part will be cleared and you go back to the blueprint.', reset); };
new ResizeObserver(() => { refit(); fitOv(); }).observe(g('fitBox'));
addEventListener('resize', () => { refit(); fitOv(); });
new MutationObserver(refit).observe(g('act'), { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
setInterval(fit, 800);
document.addEventListener('contextmenu', e => { if (e.target.closest('.crate')) e.preventDefault(); });
load(0); UI.intro();
