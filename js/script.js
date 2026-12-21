/* ============================================================
   Space Technology EOS  –  content
   Source: sheet tab "ST - YR1", Level 3 (L3ST01 – L3ST05), EoS questions.
   18 unique questions: 4 + 3 + 4 + 4 + 3 across the five ILMs.
   Question wording and options are kept from the sheet; the correct
   answer is never shown to the learner.
   ============================================================ */
const info = (t, x) => `<div class="visitor"><b>${t}</b><span>${x}</span></div>`;

const ACTS = [
/* ===== ms0 · L3ST01 Birth of Our Solar System ===== */
{ ms:0, q:"Which planet is known for having the strongest winds in the solar system?", best:"a",
  items:[["a","Neptune"],["b","Mars"],["c","Jupiter"]],
  win:"Neptune has the fastest winds of any planet, far stronger than any storm on Earth.",
  scene: info("Wind probe ready","Three planets are on the scanner. Aim the probe at the one with the strongest winds.") },

{ ms:0, q:"Which process led to the formation of planetesimals in the early solar system?", best:"b",
  items:[["a","Nuclear fusion"],["b","Accretion"],["c","Erosion"]],
  win:"Accretion: dust and rock stuck together, clump by clump, until they grew into planetesimals.",
  scene: info("Young solar nebula","Tiny grains of dust and rock drift around the new Sun and slowly grow into larger bodies.") },

{ ms:0, q:"If a planet has a strong magnetic field, what can you infer about its core?", best:"b",
  items:[["a","It is solid rock"],["b","It contains molten metals"],["c","It is made of gas"]],
  win:"A strong magnetic field points to a core with molten, moving metals.",
  scene: info("Planet scan","Magnetometer reading: a strong magnetic field surrounds this planet.") },

{ ms:0, q:"If the Sun’s core suddenly cooled down, what would be the most immediate consequence?", best:"b",
  items:[["a","The Sun would expand"],["b","Nuclear fusion would stop"],["c","The Sun’s gravity would increase"]],
  win:"The core is where nuclear fusion happens. If it cools, fusion stops.",
  scene: info("Solar core monitor","Core temperature is falling. Predict what happens first.") },

/* ===== ms1 · L3ST02 Moon Mysteries ===== */
{ ms:1, q:"Which Indian space agency launched Chandrayaan missions?", best:"b",
  items:[["a","NASA"],["b","ISRO"],["c","ESA"]],
  win:"ISRO, the Indian Space Research Organisation, launched the Chandrayaan missions.",
  scene: info("Launch pad","A Chandrayaan lander is ready for launch. Choose the agency badge that belongs on it.") },

{ ms:1, q:"What technological advancement in Chandrayaan-3 improved landing success?", best:"a",
  items:[["a","AI-based navigation"],["b","Human crew onboard"],["c","Solar sails"]],
  win:"AI-based navigation helped the lander find and choose a safe touchdown spot.",
  scene: info("Landing approach","The lander is descending towards a rocky lunar surface full of craters.") },

{ ms:1, q:"Which of these factors should be considered when designing a lunar rover? (Select all that apply)", best:["a","b","d"],
  items:[["a","Weight and mobility"],["b","Temperature resistance"],["c","Water storage capacity"],["d","Communication systems"]],
  win:"A rover must be light and mobile, survive Moon temperatures and keep talking to Earth. Water storage is not a priority.",
  scene: info("Rover design bay","Switch on every feature the lunar rover needs. More than one is correct.") },

/* ===== ms2 · L3ST03 Beyond GPS ===== */
{ ms:2, q:"Which country developed the BeiDou navigation system?", best:"b",
  items:[["a","USA"],["b","China"],["c","India"]],
  win:"BeiDou is China’s global satellite navigation system.",
  scene: info("Navigation network","Several countries run their own satellite navigation systems. Trace BeiDou to its owner.") },

{ ms:2, q:"Why do GNSS satellites use atomic clocks?", best:"b",
  items:[["a","To store large data"],["b","To ensure time accuracy"],["c","To detect weather changes"]],
  win:"Positioning depends on exact timing, so GNSS satellites carry atomic clocks.",
  scene: info("Satellite clock room","A navigation satellite carries a very precise atomic clock. Why is it there?") },

{ ms:2, q:"How would GPS failure during disasters most critically impact emergency response operations?", best:"b",
  items:[["a","Communication would stop"],["b","Route optimisation will fail"],["c","Damage assessment gets delayed"]],
  win:"Without GPS, rescue teams cannot plan the best routes to reach people quickly.",
  scene: info("Emergency control room","GPS signal lost during a flood. Rescue teams are waiting for directions.") },

{ ms:2, q:"Which factor most affects the accuracy of GNSS positioning? (Select all that apply)", best:["a","b"],
  items:[["a","Satellite clock errors"],["b","Signal interference"],["c","Distance of the satellites"]],
  win:"Clock errors and signal interference both reduce positioning accuracy.",
  scene: info("Receiver diagnostics","The receiver shows a position that is slightly off. Mark every factor that can cause this.") },

/* ===== ms3 · L3ST04 Rocketry Unleashed ===== */
{ ms:3, q:"What is the role of an oxidiser in a rocket engine?", best:"a",
  items:[["a","Provides oxygen for fuel combustion"],["b","Reduces drag in the atmosphere"],["c","Controls the rocket’s guidance system"]],
  win:"Fuel needs oxygen to burn in space. The oxidiser supplies it.",
  scene: info("Engine bay","Fuel and oxidiser tanks feed the combustion chamber of the rocket engine.") },

{ ms:3, q:"What’s the primary advantage of dropping empty fuel tanks during rocket ascent?", best:"c",
  items:[["a","It reduces air resistance"],["b","It prevents structural failure"],["c","It eliminates dead weight"]],
  win:"Empty tanks are dead weight. Dropping them lets the rocket accelerate with less mass.",
  scene: info("Stage separation","The first-stage tank is empty. Decide what releasing it achieves.") },

{ ms:3, q:"What happens if a rocket’s center of mass is too close to the tail?", best:"a",
  items:[["a","The rocket may become unstable and may tumble during flight."],["b","The rocket will go faster due to better weight distribution."],["c","The rocket will hover safely without needing control systems."]],
  win:"With the centre of mass too far back the rocket loses stability and tumbles.",
  scene: info("Flight simulator","The rocket is loaded with its heavy engine and fuel towards the tail.") },

{ ms:3, q:"You are designing a payload deployment system in OpenRocket. Which factor is most important to consider?", best:"a",
  items:[["a","The altitude and speed at which the payload is released"],["b","The temperature and flight path of the rocket"],["c","The material used for the payload"]],
  win:"Altitude and speed at release decide whether the payload reaches its planned orbit.",
  scene: info("OpenRocket workbench","The payload release needs a trigger. Choose what the design must account for.") },

/* ===== ms4 · L3ST05 Infinite Frontiers ===== */
{ ms:4, q:"In what year was the Voyager 1 spacecraft launched?", best:"a",
  items:[["a","1977"],["b","1985"],["c","1990"]],
  win:"Voyager 1 was launched in 1977 and is still sending data today.",
  scene: info("Mission archive","Voyager 1 is the most distant human-made object. Fill in its launch year.") },

{ ms:4, q:"The Cassini-Huygens mission helped scientists understand Saturn’s moon, Titan, by:", best:"a",
  items:[["a","Landing a probe on its surface"],["b","Sending astronauts for direct study"],["c","Using the Hubble Space Telescope"]],
  win:"The Huygens probe landed on Titan and sent back data from its surface.",
  scene: info("Saturn orbit","Cassini circles Saturn. Titan, a hazy moon, lies below.") },

{ ms:4, q:"Given the success of past deep space missions, what would be the most logical next step in space exploration? (Select all that apply)", best:["a","c"],
  items:[["a","A mission to explore the moons of Jupiter"],["b","Sending humans beyond Mars"],["c","Building a telescope beyond Earth’s orbit"],["d","Repeating Voyager’s exact mission"]],
  win:"Exploring Jupiter’s moons and building telescopes beyond Earth’s orbit build on earlier missions. Repeating Voyager adds little.",
  scene: info("Mission planning","Choose every next step that logically builds on past deep space missions.") }
];

/* Five milestones = the five Level 3 ILMs (L3ST01 … L3ST05) */
const MS_COUNTS = [4, 3, 4, 4, 3];


/* ============================================================
   Interaction engine – shared by both builds.
   Answer modes : dock · choice · dial · select
   Pre-tasks    : clean · dupe · slider · search · flight · files · bars · topscore · chart
   Every engine returns { check() , summary() } or { done() , msg() }
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const shake = n => { if (!n) return; n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); };

/* pointer drag with tap fallback (mouse, touch, pen) */
function dragify(node, o) {
  node.style.touchAction = 'none';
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

/* ================= ANSWER MODES ================= */
const ANS = {};

ANS.dock = (act, cfg, m, api) => {
  const items = act.items, slots = cfg.slots, placed = slots.map(() => null);
  const answer = cfg.answer || [act.best], must = cfg.must || slots.map((_, i) => i);
  m.innerHTML = `<div class="dk-slots ${cfg.skin || ''}"></div><div class="dk-tray"></div>`;
  const sl = $('.dk-slots', m), tr = $('.dk-tray', m);
  const byId = id => items.find(i => i[0] === id);
  const card = it => { const c = mk('div', 'card', `<span>${esc(it[1])}</span>`); c.dataset.id = it[0]; return c; };
  const put = (k, id) => { placed[k] = id; api.touch(); api.sfx('drop'); render(); };
  function render() {
    sl.innerHTML = ''; tr.innerHTML = '';
    slots.forEach((lab, k) => {
      const s = mk('div', 'slot' + (placed[k] ? ' filled' : ''), `<em>${esc(lab)}</em>`); s.dataset.k = k;
      if (placed[k]) {
        const c = card(byId(placed[k])); s.appendChild(c);
        dragify(c, { targets: '.slot,.dk-tray', tap: () => { placed[k] = null; api.touch(); render(); },
          drop: t => { if (t && t.classList.contains('slot')) { const k2 = +t.dataset.k; const tmp = placed[k2]; placed[k2] = placed[k]; placed[k] = tmp; api.sfx('drop'); } else placed[k] = null; api.touch(); render(); } });
      }
      sl.appendChild(s);
    });
    items.filter(it => !placed.includes(it[0])).forEach(it => {
      const c = card(it); tr.appendChild(c);
      dragify(c, { targets: '.slot', tap: () => { const k = placed.indexOf(null); if (k >= 0) put(k, it[0]); },
        drop: t => { if (t) put(+t.dataset.k, it[0]); } });
    });
  }
  render();
  return {
    check() {
      if (placed.some(p => p === null)) return { s: 'incomplete', msg: slots.length > 1 ? 'Fill every slot first.' : 'Drag a card into the slot first.' };
      const bad = must.filter(k => placed[k] !== answer[k]);
      if (!bad.length) return { s: 'ok' };
      return { s: 'wrong', msg: byId(placed[bad[0]])[2] || 'Not quite. Look again.', shake: bad.map(k => sl.children[k]), fix() { bad.forEach(k => placed[k] = null); render(); } };
    },
    summary: () => must.map(k => placed[k] && byId(placed[k])[1]).join(' → ')
  };
};

ANS.choice = (act, cfg, m, api) => {
  let sel = null;
  m.innerHTML = `<div class="ch-list ${cfg.skin || ''}"></div>`;
  const list = $('.ch-list', m);
  act.items.forEach((it, i) => {
    const b = mk('button', 'opt', `<i class="lamp">${cfg.tags ? cfg.tags[i] : ''}</i><span>${esc(it[1])}</span>`); b.dataset.id = it[0];
    b.onclick = () => { sel = it[0]; $$('.opt', list).forEach(x => x.classList.toggle('on', x === b)); api.touch(); api.sfx('click'); };
    list.appendChild(b);
  });
  return {
    check() {
      if (!sel) return { s: 'incomplete', msg: 'Pick one option first.' };
      if (sel === act.best) return { s: 'ok' };
      const it = act.items.find(i => i[0] === sel), b = $('.opt.on', list);
      return { s: 'wrong', msg: it[2] || 'Not quite. Look again.', shake: [b], fix() { sel = null; $$('.opt', list).forEach(x => x.classList.remove('on')); } };
    },
    summary: () => (act.items.find(i => i[0] === sel) || [])[1]
  };
};

ANS.multi = (act, cfg, m, api) => {
  const sel = new Set(), need = act.best;
  m.innerHTML = `<div class="ch-list ${cfg.skin || ''}"></div>`;
  const list = $('.ch-list', m);
  act.items.forEach((it, i) => {
    const b = mk('button', 'opt', `<i class="lamp">${cfg.tags ? cfg.tags[i] : ''}</i><span>${esc(it[1])}</span>`); b.dataset.id = it[0];
    b.onclick = () => { sel.has(it[0]) ? sel.delete(it[0]) : sel.add(it[0]); b.classList.toggle('on', sel.has(it[0])); api.touch(); api.sfx('click'); };
    list.appendChild(b);
  });
  return {
    check() {
      if (!sel.size) return { s: 'incomplete', msg: 'Select every option that applies first.' };
      if (sel.size === need.length && need.every(id => sel.has(id))) return { s: 'ok' };
      return { s: 'wrong', msg: 'Not quite. Check which options really apply.', shake: $$('.opt.on', list), fix() { sel.clear(); $$('.opt', list).forEach(x => x.classList.remove('on')); } };
    },
    summary: () => act.items.filter(i => sel.has(i[0])).map(i => i[1]).join(' + ')
  };
};

ANS.dial = (act, cfg, m, api) => {
  let pos = -1; const angles = [-62, 0, 62];
  m.innerHTML = `<div class="dl ${cfg.skin || ''}"><div class="knob" title="Turn"><div class="needle"></div><b></b></div><div class="dl-opts"></div></div>`;
  const kn = $('.knob', m), needle = $('.needle', m), opts = $('.dl-opts', m);
  const set = i => { pos = i; needle.style.transform = `rotate(${angles[i]}deg)`; $$('.dl-opt', opts).forEach((b, j) => b.classList.toggle('on', j === i)); api.touch(); api.sfx('click'); };
  needle.style.transform = 'rotate(-110deg)';
  act.items.forEach((it, i) => { const b = mk('button', 'dl-opt', `<i>${i + 1}</i><span>${esc(it[1])}</span>`); b.onclick = () => set(i); opts.appendChild(b); });
  kn.onclick = () => set((pos + 1) % 3);
  return {
    check() {
      if (pos < 0) return { s: 'incomplete', msg: 'Turn the dial to a setting first.' };
      const it = act.items[pos];
      if (it[0] === act.best) return { s: 'ok' };
      return { s: 'wrong', msg: it[2] || 'Not quite. Look again.', shake: [kn], fix() { pos = -1; needle.style.transform = 'rotate(-110deg)'; $$('.dl-opt', opts).forEach(b => b.classList.remove('on')); } };
    },
    summary: () => pos >= 0 ? act.items[pos][1] : ''
  };
};

ANS.select = (act, cfg, m, api) => {
  let sel = null;
  m.innerHTML = `<div class="sl ${cfg.skin || ''}"><svg class="beam-svg"><line x1="0" y1="0" x2="0" y2="0"/></svg><div class="sl-items"></div><div class="sl-base"><img src="${cfg.baseImg}" alt=""><span>${esc(cfg.baseLabel)}</span></div></div>`;
  const root = $('.sl', m), items = $('.sl-items', m), line = $('line', m), base = $('.sl-base', m);
  const draw = () => {
    const b = $('.sl-item.on', items); if (!b) { line.setAttribute('class', ''); return; }
    const r = root.getBoundingClientRect(), a = base.getBoundingClientRect(), c = b.getBoundingClientRect();
    line.setAttribute('x1', a.left + a.width / 2 - r.left); line.setAttribute('y1', a.top - r.top);
    line.setAttribute('x2', c.left + c.width / 2 - r.left); line.setAttribute('y2', c.bottom - r.top);
    line.setAttribute('class', 'live');
  };
  act.items.forEach(it => {
    const b = mk('button', 'sl-item', `<img src="${cfg.itemImg}" alt=""><span>${esc(it[1])}</span>`); b.dataset.id = it[0];
    b.onclick = () => { sel = it[0]; $$('.sl-item', items).forEach(x => x.classList.toggle('on', x === b)); api.touch(); api.sfx('click'); draw(); };
    items.appendChild(b);
  });
  addEventListener('resize', draw);
  return {
    check() {
      if (!sel) return { s: 'incomplete', msg: 'Tap one option to aim the beam first.' };
      if (sel === act.best) return { s: 'ok' };
      const it = act.items.find(i => i[0] === sel);
      return { s: 'wrong', msg: it[2] || 'Not quite. Look again.', shake: [$('.sl-item.on', items)], fix() { sel = null; $$('.sl-item', items).forEach(x => x.classList.remove('on')); draw(); } };
    },
    summary: () => (act.items.find(i => i[0] === sel) || [])[1]
  };
};

/* ================= PRE-TASKS ================= */
const PRE = {};

PRE.clean = (p, m, api) => {
  const ej = new Set();
  m.innerHTML = `<div class="pre"><div class="pre-h">Tap a row to eject it. Tap again to restore it.</div>${tb(p.head.concat(['']), p.rows.map(r => r.concat(['<span class="eject">Eject</span>'])), 'clean')}</div>`;
  $$('tbody tr', m).forEach((tr, i) => tr.onclick = () => { const n = p.rows[i][0]; ej.has(n) ? ej.delete(n) : ej.add(n); tr.classList.toggle('ej', ej.has(n)); api.touch(); api.sfx('click'); });
  const ok = () => ej.size === p.bad.length && p.bad.every(n => ej.has(n));
  return { done: ok, msg: () => [...ej].some(n => !p.bad.includes(n)) ? 'A valid record was ejected. Tap it again to restore it.' : 'Some rows still do not belong. Look for repeats and odd entries.' };
};

PRE.dupe = (p, m, api) => {
  const fl = new Set();
  m.innerHTML = `<div class="pre"><div class="pre-h">Scan the records. Tap every record that appears more than once.</div><div class="scanwrap">${tb(p.head, p.rows, 'dupe')}<div class="scanline"></div></div></div>`;
  $$('tbody tr', m).forEach((tr, i) => tr.onclick = () => { const n = p.rows[i][0]; fl.has(n) ? fl.delete(n) : fl.add(n); tr.classList.toggle('flag', fl.has(n)); api.touch(); api.sfx('click'); });
  return { done: () => fl.size === p.flag.length && p.flag.every(n => fl.has(n)), msg: () => 'Keep scanning. Flag every record that shows up again.' };
};

PRE.slider = (p, m, api) => {
  m.innerHTML = `<div class="pre"><div class="pre-h">Slide to collect more responses and watch the picture.</div><div class="sld"><canvas width="220" height="220"></canvas><div class="sld-c"><div class="sld-n"><b>${p.min}</b> ${p.label}</div><input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.min}"><div class="sld-m"><span>Sharpness</span><div><i></i></div></div></div></div></div>`;
  const cv = $('canvas', m), cx = cv.getContext('2d'), inp = $('input', m), nb = $('.sld-n b', m), bar = $('.sld-m i', m);
  let val = p.min;
  function draw(n) {
    const t = (n - p.min) / (p.max - p.min), res = Math.max(5, Math.round(5 + t * 75));
    const o = document.createElement('canvas'); o.width = o.height = res; const c = o.getContext('2d'), s = res;
    c.fillStyle = '#0a0f2a'; c.fillRect(0, 0, s, s);
    const g = c.createRadialGradient(s * .38, s * .35, s * .05, s * .5, s * .5, s * .5); g.addColorStop(0, '#ffd9a0'); g.addColorStop(1, '#b0482c');
    c.save(); c.beginPath(); c.arc(s / 2, s / 2, s * .42, 0, 7); c.clip(); c.fillStyle = g; c.fillRect(0, 0, s, s);
    c.fillStyle = 'rgba(120,40,20,.45)'; [.3, .48, .64].forEach((y, i) => c.fillRect(0, s * y, s, s * (.06 + i * .02)));
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(s * .6, s * .6, s * .09, 0, 7); c.fill(); c.restore();
    cx.imageSmoothingEnabled = false; cx.clearRect(0, 0, 220, 220); cx.drawImage(o, 0, 0, 220, 220);
    nb.textContent = n; bar.style.width = (8 + t * 92) + '%';
  }
  inp.oninput = () => { val = +inp.value; draw(val); api.touch(); };
  draw(p.min);
  return { done: () => val >= p.max, msg: () => `Slide all the way to ${p.max} ${p.label}.` };
};

PRE.search = (p, m, api) => {
  const names = ['Apollo · Jan', 'Apollo · Feb', 'Orion · Feb', 'Orion · March', 'Luna · Jan', 'Luna · Feb'];
  m.innerHTML = `<div class="pre"><div class="pre-h">Race! Find <b>${p.target}</b> in both stacks. Press each Search button.</div><div class="srch">
    <div class="lane"><h4>Unlabelled stack</h4><div class="files">${Array.from({ length: 24 }, () => '<i></i>').join('')}</div><button class="go">Search</button><div class="meter"><i></i></div><p class="res">&nbsp;</p></div>
    <div class="lane"><h4>Labelled sheets</h4><div class="files lab">${names.map(n => `<b>${n}</b>`).join('')}</div><button class="go">Search</button><div class="meter"><i></i></div><p class="res">&nbsp;</p></div></div></div>`;
  const lanes = $$('.lane', m), ran = [false, false], T = [3200, 500], R = [`Checked ${p.files} files · 18 s`, 'Opened 1 sheet · 2 s'];
  lanes.forEach((ln, k) => $('.go', ln).onclick = () => {
    if (ran[k]) return; ran[k] = true; api.touch(); api.sfx('click'); ln.classList.add('run');
    const i = $('.meter i', ln); i.style.transition = `width ${T[k]}ms linear`; i.style.width = '100%';
    if (k === 1) $$('.files.lab b', ln)[3].classList.add('hit');
    setTimeout(() => { $('.res', ln).textContent = R[k]; ln.classList.add('fin'); }, T[k]);
  });
  return { done: () => ran[0] && ran[1] && lanes.every(l => l.classList.contains('fin')), msg: () => ran[0] && ran[1] ? 'Wait for both searches to finish.' : 'Press Search in both stacks to compare.' };
};

PRE.flight = (p, m, api) => {
  let ran = false;
  m.innerHTML = `<div class="pre"><div class="pre-h">Some fuel readings are blank. Run the flight plan and ignore the blanks.</div><div class="flt">${tb(p.head, p.rows.map(r => r.map(c => c || '<span class="blank">—</span>')), 'flight')}
  <div class="flt-v"><svg viewBox="0 0 300 160"><circle class="tgt" cx="262" cy="52" r="16"/><path class="plan" d="M24 134 Q140 18 248 54"/><path class="act" d="M24 134 Q140 96 250 146"/><circle class="ship" cx="24" cy="134" r="6"/></svg><button class="go">Run flight, ignoring blanks</button><p class="res">&nbsp;</p></div></div></div>`;
  const act = $('.act', m), res = $('.res', m), go = $('.go', m); const L = act.getTotalLength();
  act.style.strokeDasharray = L; act.style.strokeDashoffset = L;
  go.onclick = () => { if (ran) return; ran = true; api.touch(); api.sfx('launch'); act.style.transition = 'stroke-dashoffset 1.8s ease'; act.style.strokeDashoffset = 0; setTimeout(() => { res.textContent = 'The probe missed the planet by 47,000 km!'; m.classList.add('crash'); }, 1850); };
  return { done: () => ran && m.classList.contains('crash'), msg: () => ran ? 'Wait for the flight to finish.' : 'Press the run button to test the flight plan.' };
};

PRE.files = (p, m, api) => {
  let armed = null; const placed = new Set();
  m.innerHTML = `<div class="pre"><div class="pre-h">Drag each file into the subfolder for its subject.</div><div class="fl-folders">${p.folders.map((f, i) => `<div class="folder" data-f="${i}"><b>${f}</b><div class="fl-in"></div></div>`).join('')}</div><div class="fl-tray"></div></div>`;
  const tray = $('.fl-tray', m);
  function drop(fi, node) {
    const id = +node.dataset.i, f = $$('.folder', m)[fi];
    if (p.files[id][1] === fi) { placed.add(id); api.sfx('drop'); const c = mk('span', 'fl-chip', esc(p.files[id][0])); $('.fl-in', f).appendChild(c); node.remove(); armed = null; }
    else { shake(node); api.sfx('bad'); api.say('That file does not belong in ' + p.folders[fi] + '. Check its name.', 'warn'); }
    api.touch();
  }
  p.files.forEach((f, i) => {
    const c = mk('div', 'fl-file', esc(f[0])); c.dataset.i = i; tray.appendChild(c);
    dragify(c, { targets: '.folder', drop: (t, n) => t && drop(+t.dataset.f, n), tap: n => { $$('.fl-file', tray).forEach(x => x.classList.remove('arm')); n.classList.add('arm'); armed = n; api.sfx('click'); } });
  });
  $$('.folder', m).forEach(f => f.onclick = () => { if (armed && armed.isConnected) drop(+f.dataset.f, armed); });
  return { done: () => placed.size === p.files.length, msg: () => 'Put every file into a subject folder first.' };
};

PRE.bars = (p, m, api) => {
  let v = p.vals.slice(), a = -1;
  m.innerHTML = `<div class="pre"><div class="pre-h">Arrange the crew scores from lowest to highest. Tap two bars to swap them.</div><div class="bars"></div></div>`;
  const box = $('.bars', m);
  function render() {
    box.innerHTML = ''; v.forEach((x, i) => { const b = mk('button', 'bar' + (i === a ? ' sel' : ''), `<i style="height:${x}%"></i><b>${x}</b>`);
      b.onclick = () => { api.touch(); api.sfx('click'); if (a < 0) a = i; else { if (a !== i) { [v[a], v[i]] = [v[i], v[a]]; api.sfx('drop'); } a = -1; } render(); };
      box.appendChild(b); });
    box.classList.toggle('sorted', v.every((x, i) => !i || v[i - 1] <= x));
  }
  render();
  return { done: () => v.every((x, i) => !i || v[i - 1] <= x), msg: () => 'Put the bars in order, shortest on the left. Tap two bars to swap them.' };
};

PRE.topscore = (p, m, api) => {
  let mode = 0, mark = null; const modes = ['Unsorted', 'Ascending', 'Descending'];
  m.innerHTML = `<div class="pre"><div class="pre-h">Arrange the marks with the switch, then tap the top scorer.</div><div class="seg">${modes.map((x, i) => `<button class="${i ? '' : 'on'}">${x}</button>`).join('')}</div><div class="marks"></div></div>`;
  const list = $('.marks', m), segs = $$('.seg button', m);
  const rows = () => mode === 0 ? p.rows : p.rows.slice().sort((a, b) => mode === 1 ? a[1] - b[1] : b[1] - a[1]);
  function render() {
    list.innerHTML = ''; rows().forEach(r => { const d = mk('button', 'mk' + (mark === r[0] ? ' sel' : ''), `<span>${r[0]}</span><b>${r[1]}</b>`);
      d.onclick = () => { mark = r[0]; api.touch(); api.sfx('click'); if (r[1] < Math.max(...p.rows.map(x => x[1]))) api.say('That is not the highest mark yet.', 'warn'); render(); }; list.appendChild(d); });
  }
  segs.forEach((b, i) => b.onclick = () => { mode = i; segs.forEach((x, j) => x.classList.toggle('on', j === i)); api.touch(); api.sfx('click'); render(); });
  render();
  const top = p.rows.reduce((a, b) => b[1] > a[1] ? b : a)[0];
  return { done: () => mode === 2 && mark === top, msg: () => mode !== 2 ? 'Try the sorting switch, then tap the top scorer.' : 'Tap the crew member with the highest mark.' };
};

PRE.chart = (p, m, api) => {
  const v = p.rows.map(() => 0);
  m.innerHTML = `<div class="pre"><div class="pre-h">Build the bar graph. Drag each bar up to match its score.</div><div class="cht"><div class="cht-t">${p.rows.map(r => `<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div><div class="cht-g">${p.rows.map((r, i) => `<div class="col" data-i="${i}"><i></i><b>0</b><span>${r[0]}</span></div>`).join('')}</div></div></div>`;
  $$('.col', m).forEach(col => {
    const set = e => { const r = $('i', col).parentElement.getBoundingClientRect(); const area = { top: r.top + 6, bottom: r.bottom - 26 }; let n = Math.round((area.bottom - e.clientY) / (area.bottom - area.top) * p.max); n = Math.max(0, Math.min(p.max, n)); const i = +col.dataset.i; if (n !== v[i]) { v[i] = n; $('i', col).style.height = (n / p.max * 100) + '%'; $('b', col).textContent = n; api.sfx('click'); } api.touch(); };
    col.style.touchAction = 'none';
    col.addEventListener('pointerdown', e => { col.setPointerCapture(e.pointerId); set(e); col.onpointermove = set; });
    col.addEventListener('pointerup', () => col.onpointermove = null);
  });
  return { done: () => p.rows.every((r, i) => v[i] === r[1]), msg: () => 'Match every bar to its score in the table.' };
};

/* ================= assemble one activity ================= */
function buildAct(act, plan, refs, api) {
  refs.pre.innerHTML = ''; refs.ans.innerHTML = '';
  const pre = act.pre ? PRE[act.pre.kind](act.pre, refs.pre, api) : null;
  const ans = ANS[plan.mode](act, plan.cfg || {}, refs.ans, api);
  return {
    check() { /* assessment build: an unfinished first step counts as a wrong answer instead of blocking the student */
      const a = ans.check(), A = typeof ASSESS !== 'undefined' && ASSESS;
      if (pre && !pre.done()) return A ? (a.s === 'incomplete' ? a : { s: 'wrong', msg: '' }) : { s: 'incomplete', msg: pre.msg() };
      return a;
    },
    summary: () => ans.summary()
  };
}


/* ============================================================
   BUILD A · Nova Mission Control  (cockpit / mission-control look)
   ============================================================ */
const IMG = 'Assets/images/';
const FIT_MAX = 1; /* small content grows to use the wide screen */
const ASSESS = true; /* assessment: every answer is recorded and the student moves on; nothing is marked right or wrong on screen */
const A_MS = [
  { name: 'Mission 01 – Solar System Genesis', short: 'Genesis', sub: 'Birth of Our Solar System', planet: 'nebula', badge: 'badge1', obj: 'Find out how the Sun and planets formed from a spinning cloud of gas and dust.', done: 'Genesis complete. The solar nebula is mapped!' },
  { name: 'Mission 02 – Moon Mysteries', short: 'Moon', sub: 'Lunar Exploration', planet: 'moon', badge: 'badge2', obj: 'Explore the Moon missions and design a rover that can survive there.', done: 'Moon base secured. The rover is rolling!' },
  { name: 'Mission 03 – Beyond GPS', short: 'Navigation', sub: 'Satellite Navigation', planet: 'earth', badge: 'badge3', obj: 'Understand how navigation satellites keep time and find positions.', done: 'Navigation locked. Every signal is steady!' },
  { name: 'Mission 04 – Rocketry Unleashed', short: 'Rockets', sub: 'Rocket Design', planet: 'mars', badge: 'badge4', obj: 'Learn how rocket engines, stages and balance get a payload into space.', done: 'Rocket cleared for lift-off. Mars is in sight!' },
  { name: 'Mission 05 – Infinite Frontiers', short: 'Frontiers', sub: 'Deep Space Exploration', planet: 'saturn', badge: 'badge5', obj: 'Follow Voyager and Cassini into deep space and plan what comes next.', done: 'Frontier reached. Saturn beacon is lit!' }
];
const sat = { itemImg: IMG + 'craft/satellite.webp', baseImg: IMG + 'craft/station.webp', baseLabel: 'Mission Control' };
const tags = ['A', 'B', 'C', 'D'];
const VER = {
  guideFallback: 'astronaut',
  retry: ['Sensors say not yet. Observe and try again.', 'Almost there. Look again.', 'Recalibrate and retry.'],
  cheer: ['Mission systems green!', 'Well done, astronaut!', 'Signal locked!', 'Great work, crew!', 'Systems online!'],
  text: { saved: 'Answer recorded. Moving on to the next question.', reviewTitle: 'Completed activity', reviewAns: 'Your answer:', first: 'First-try success: full energy.', second: 'Solved on the second try: half energy.', later: 'Answer recorded.', finish: 'Finish', confirm: 'Restart the mission? Every answer, score and milestone will be cleared and you return to the launch pad.' },
  plans: [
    { mode: 'select', cfg: Object.assign({ skin: 'routes' }, sat, { itemImg: IMG + 'craft/probe.webp', baseLabel: 'Wind probe' }), cta: 'Lock Target', task: 'Aim the wind probe at the planet with the strongest winds.', hint: 'Think of the stormiest planet in the solar system. Tap one planet to aim the probe, then lock the target.' },
    { mode: 'dock', cfg: { slots: ['Formation process'], skin: 'reactor' }, cta: 'Run Process', task: 'Drag the process that built planetesimals into the formation chamber.', hint: 'Think about how small bits of dust and rock grew into bigger bodies. Drag one card into the slot.' },
    { mode: 'dial', cfg: { skin: 'protocol' }, cta: 'Confirm Reading', task: 'Turn the dial to what the strong magnetic field tells you about the core.', hint: 'A magnetic field needs something moving inside. Tap the knob or a setting.' },
    { mode: 'choice', cfg: { skin: 'lights', tags }, cta: 'Report Forecast', task: 'Predict what happens first if the Sun’s core suddenly cooled.', hint: 'The core is where the Sun makes its energy. Pick one option.' },
    { mode: 'dock', cfg: { slots: ['Mission badge'], skin: 'tag' }, cta: 'Attach Badge', task: 'Attach the badge of the agency that launched the Chandrayaan missions.', hint: 'Chandrayaan is an Indian mission. Drag one badge onto the slot.' },
    { mode: 'choice', cfg: { skin: 'lights', tags }, cta: 'Confirm Upgrade', task: 'Pick the upgrade that improved the Chandrayaan-3 landing.', hint: 'Landers touch down without a crew. Choose one option.' },
    { mode: 'multi', cfg: { skin: 'lights', tags }, cta: 'Approve Design', task: 'Switch on every feature the lunar rover needs, then approve the design.', hint: 'Think about weight, Moon temperatures and staying in touch with Earth. More than one is correct.' },
    { mode: 'select', cfg: Object.assign({ skin: 'routes' }, sat, { baseLabel: 'Navigation network' }), cta: 'Lock Country', task: 'Aim the beam at the country that developed BeiDou.', hint: 'BeiDou is a global navigation system. Tap one country to aim the beam, then lock it.' },
    { mode: 'dial', cfg: { skin: 'protocol' }, cta: 'Confirm Setting', task: 'Turn the dial to the reason navigation satellites carry atomic clocks.', hint: 'Positions are worked out from signal timing. Tap the knob or a setting.' },
    { mode: 'choice', cfg: { skin: 'lights', tags }, cta: 'Report Impact', task: 'GPS has failed during a disaster. Report the most critical impact on rescue teams.', hint: 'Think about what GPS gives rescuers to reach people. Pick one option.' },
    { mode: 'multi', cfg: { skin: 'lights', tags }, cta: 'Log Factors', task: 'Mark every factor that affects the accuracy of GNSS positioning.', hint: 'Look for things that distort timing or the signal itself. More than one is correct.' },
    { mode: 'dock', cfg: { slots: ['Oxidiser tank'], skin: 'processor' }, cta: 'Fill Tank', task: 'Drag the role of the oxidiser into the engine bay.', hint: 'Fuel burns only when it has something extra. Drag one card into the slot.' },
    { mode: 'choice', cfg: { skin: 'lights', tags }, cta: 'Release Stage', task: 'Choose the main advantage of dropping the empty fuel tanks.', hint: 'Think about what an empty tank is still doing during the climb. Pick one option.' },
    { mode: 'dial', cfg: { skin: 'protocol' }, cta: 'Run Simulation', task: 'Turn the dial to what happens when the centre of mass is too near the tail.', hint: 'A balanced rocket flies straight. Tap the knob or a setting.' },
    { mode: 'dock', cfg: { slots: ['Deployment trigger'], skin: 'calc' }, cta: 'Set Trigger', task: 'Drag the most important design factor into the deployment trigger.', hint: 'Where and how fast the payload is released decides its path. Drag one card into the slot.' },
    { mode: 'dock', cfg: { slots: ['Launch year'], skin: 'tag' }, cta: 'Log Year', task: 'Fill in the launch year of Voyager 1 in the mission archive.', hint: 'Voyager launched in the 1970s. Drag one card onto the tag.' },
    { mode: 'select', cfg: Object.assign({ skin: 'routes' }, sat, { itemImg: IMG + 'craft/probe.webp', baseImg: IMG + 'planets/saturn.webp', baseLabel: 'Titan' }), cta: 'Lock Method', task: 'Aim the beam at how Cassini-Huygens studied Titan.', hint: 'Huygens detached from Cassini. Tap one method to aim the beam, then lock it.' },
    { mode: 'multi', cfg: { skin: 'lights', tags }, cta: 'Plan Next Step', task: 'Choose every logical next step for deep space exploration.', hint: 'Pick steps that build on past missions. More than one is correct.' }
  ]
};

/* the question is asked from the ship console: it is typed on screen and read aloud */
let typing = null, VOA = null;
const stopVO = () => { if (VOA) { VOA.pause(); VOA = null; } };
addEventListener('click', () => setTimeout(() => { if (!S.snd) stopVO(); }, 0), true);
function consoleAsk(text) {
  clearInterval(typing); const q = g('qText'), box = q.closest('.comms'); q.innerHTML = '<span class="ty-on"></span><span class="ty-off"></span>';
  const on = q.firstChild, off = q.lastChild; let i = 0; off.textContent = text; box.classList.add('talking');
  typing = setInterval(() => { i = Math.min(text.length, i + 2); on.textContent = text.slice(0, i); off.textContent = text.slice(i); if (i >= text.length) { clearInterval(typing); box.classList.remove('talking'); } }, 24);
  /* voice-over: Assets/vo/q<n>.mp3 ; the sound button silences it too */
  stopVO(); if (S.snd && !S.review) { VOA = new Audio(`Assets/vo/q${S.view + 1}.mp3`); VOA.play().catch(() => { }); }
}
/* little shakes: a bump when you answer or arrive, a small tremor now and then */
function bump(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 700); }
setInterval(() => { if (!S.busy && !document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) bump(g('app'), 'quake'); }, 11000 + Math.random() * 5000);
const UI = {
  init() {
    g('pbTicks').innerHTML = MS_COUNTS.slice(0, -1).map((c, k) => `<b style="left:${MS_COUNTS.slice(0, k + 1).reduce((x, y) => x + y, 0) / TOTAL * 100}%"></b>`).join('');
    g('gauges').innerHTML = `<div class="gauge"><img src="Assets/icons/fuel.svg" alt=""><span>FUEL</span><div class="tank"><i id="gFuel"></i></div><b id="gFuelN">0%</b></div>
      <div class="gauge"><img src="Assets/icons/energy.svg" alt=""><span>ENERGY</span><div class="tank en"><i id="gEn"></i></div><b id="gEnN">0%</b></div>`;
  },
  paint(p) {
    g('pbar').style.setProperty('--p', p.pct); g('pbar').setAttribute('aria-valuenow', p.pct); g('pbTxt').textContent = p.pct + '%';
    g('gFuel').style.height = p.pct + '%'; g('gFuelN').textContent = p.pct + '%'; g('gEn').style.height = p.score + '%'; g('gEnN').textContent = p.score + '%';
    g('bBack').style.visibility = S.view > 0 ? 'visible' : 'hidden';
  },
  setAct(act, plan, i) {
    const m = A_MS[act.ms], idx = i - MS_COUNTS.slice(0, act.ms).reduce((a, b) => a + b, 0);
    g('msTag').textContent = m.name.toUpperCase();
    consoleAsk(act.q); g('task').textContent = plan.task;
    g('screen').dataset.skin = plan.cfg && plan.cfg.skin || '';
  },
  intro(go) {
    const o = g('ov'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov wide"><img class="hero" src="${IMG}Characters/guide-half.webp" alt=""><div><small>INCOMING TRANSMISSION</small><h2>Welcome aboard, Space Explorers!</h2><p>You have explored the solar system, the Moon, navigation satellites, rockets and deep space. Now it is time for your final mission: fly the starship <b>Odyssey</b> through five worlds and use your space skills to complete every task.</p><p>You will complete <b>18 activities</b>. Look, think, try things out and use the controls on the viewscreen. If something does not work, observe and try again!</p><button class="cta big" id="ovGo"><span class="lbl">Begin Mission</span><img src="Assets/icons/next.svg" alt=""></button></div></div>`;
    g('ovGo').onclick = () => { sfx('launch'); o.className = 'ov hidden'; go(); };
  },
  msBrief(k, go) {
    const m = A_MS[k], o = g('ov'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov"><img class="planet" src="${IMG}planets/${m.planet}.webp" alt=""><small>MISSION OBJECTIVE</small><h2>${m.name}</h2><p class="sub">${m.sub}</p><p>${m.obj}</p><p class="count">${MS_COUNTS[k]} activities</p><button class="cta big" id="ovGo"><span class="lbl">Launch</span><img src="Assets/icons/next.svg" alt=""></button></div>`;
    g('ovGo').onclick = () => { o.className = 'ov hidden'; go(); };
  },
  msDone(k, final, go) {
    const m = A_MS[k], o = g('ov'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov done"><div class="burst"></div><img class="badge" src="${IMG}${m.badge}.svg" alt=""><small>MISSION COMPLETE</small><h2>${m.name}</h2><p>${m.done}</p><p class="count">${final ? 'All five missions done!' : `Next stop: ${A_MS[k + 1].sub}`}</p><button class="cta big" id="ovGo"><span class="lbl">${final ? 'See Mission Report' : 'Continue'}</span><img src="Assets/icons/next.svg" alt=""></button></div>`;
    g('ovGo').onclick = () => { o.className = 'ov hidden'; go(); };
  },
  report(p) {
    const o = g('ov'); o.className = 'ov'; const grade = p.score >= 85 ? ['Mission Commander', 'Outstanding! You flew like a real flight director.'] : p.score >= 60 ? ['Star Pilot', 'Great flying! Your space skills are strong and growing.'] : ['Space Cadet', 'Mission accomplished! Keep practising and you will be commander soon.'];
    g('app').classList.add('ended');
    o.innerHTML = `<div class="card-ov report"><div class="burst"></div><img class="badge big" src="${IMG}badge-final.svg" alt=""><small>SPACE MISSION REPORT</small><h2>Mission Accomplished!</h2>
      <div class="stats"><div><b>Complete</b><span>Mission status</span></div><div><b>5 / 5</b><span>Milestones achieved</span></div><div><b>${p.done} / ${TOTAL}</b><span>Activities completed</span></div><div><b>${p.score}%</b><span>Assessment score</span></div><div><b>${p.first}</b><span>First-try successes</span></div><div><b>${grade[0]}</b><span>Overall performance</span></div></div>
      <div class="badges">${A_MS.map(m => `<img src="${IMG}${m.badge}.svg" alt="${m.short}" title="${m.name}">`).join('')}</div>
      <p>${grade[1]} You reached the end of your space journey. Keep exploring, keep asking questions and keep reaching for the stars.</p>
      <button class="cta big" id="ovGo"><img src="Assets/icons/restart.svg" alt=""><span class="lbl">Restart Mission</span></button></div>`;
    g('ovGo').onclick = () => { sfx('launch'); reset(); };
  },
  confirm(text, yes) {
    const o = g('ov2'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov small"><h2>Restart mission?</h2><p>${text}</p><div class="row"><button class="cta ghost" id="ovNo"><span class="lbl">Stay on mission</span></button><button class="cta" id="ovYes"><span class="lbl">Yes, restart</span></button></div></div>`;
    g('ovNo').onclick = () => { o.className = 'ov hidden'; }; g('ovYes').onclick = () => { o.className = 'ov hidden'; yes(); };
  }
};


/* ============================================================
   Mission flow – shared logic. Each build supplies VER (story, plans)
   and UI (how things look). Nothing here depends on appearance.
   ============================================================ */
const TOTAL = ACTS.length;
const S = { cur: 0, view: 0, res: [], hintVis: true, prog: true, snd: true, solved: false, attempts: 0, eng: null, review: false, busy: false };
const root = document.documentElement;

/* ---------- sound ---------- */
const SFX = {};
['click', 'drop', 'good', 'bad', 'done', 'launch'].forEach(n => { const a = new Audio(`Assets/audio/${n}.wav`); a.preload = 'auto'; SFX[n] = a; });
function sfx(n) { if (!S.snd || !SFX[n]) return; try { const a = SFX[n].cloneNode(); a.volume = .6; a.play().catch(() => { }); } catch (e) { } }

/* ---------- picture fallback (if a generated picture is missing) ---------- */
addEventListener('error', e => {
  const t = e.target; if (!t || t.tagName !== 'IMG' || t.dataset.fb) return; t.dataset.fb = 1;
  const m = /([a-z]+)(-half)?\.webp/i.exec(t.src); if (!m) return;
  const map = { guide: VER.guideFallback, capsule: 'rocket', probe: 'satellite', radar: 'station', telescope: 'station', fuelcell: 'rocket', nebula: 'neptune', comet: 'moon', asteroid: 'moon', star: 'moon', ufo: 'satellite' };
  t.src = `Assets/images/${map[m[1]] || m[1]}.svg`;
}, true);

/* ---------- api given to the interaction engines ---------- */
const api = {
  sfx,
  touch() { if (S.hintVis) showHint(false); syncGo(); },
  say(msg, type) { say(msg, type || 'warn'); }
};

/* ---------- small helpers ---------- */
const g = id => document.getElementById(id);
const refit2 = () => requestAnimationFrame(() => requestAnimationFrame(() => fit()));
function say(msg, type) { const f = g('fb'); f.className = 'fb show ' + (type || ''); f.innerHTML = `<span>${msg}</span>`; fit(); refit2(); }
function clearSay() { const f = g('fb'); f.className = 'fb'; f.innerHTML = ''; fit(); refit2(); }
/* the action button only opens once the student has answered */
function syncGo() {
  const b = g('bGo'); if (!b) return;
  let ok = true;
  if (!S.review && !S.solved && S.eng) { try { ok = S.eng.check().s !== 'incomplete'; } catch (e) { ok = false; } }
  if (S.hintVis && !S.review && !S.solved) ok = false; /* while the hint is open the submit button stays off */
  b.disabled = !ok; b.setAttribute('aria-disabled', String(!ok));
}
setInterval(() => { if (typeof S !== 'undefined' && S.eng) syncGo(); }, 200);
function setGo(label, cls) { const b = g('bGo'); b.querySelector('.lbl').textContent = label; b.className = 'cta ' + (cls || ''); }
function showHint(v) { S.hintVis = v; g('strip').classList.toggle('off', !v); g('pbar').classList.toggle('hid', v); syncGo(); g('bHint').classList.toggle('on', v); }
function fade(fn) { const s = g('screen'); s.classList.add('fading'); setTimeout(() => { fn(); s.classList.remove('fading'); }, 260); }

function progress() {
  const done = S.res.filter(Boolean).length, ms = MS_COUNTS.map((c, k) => { const first = MS_COUNTS.slice(0, k).reduce((a, b) => a + b, 0); let d = 0; for (let i = first; i < first + c; i++) if (S.res[i]) d++; return { d, c }; });
  const pts = S.res.reduce((a, r) => a + (r ? r.pts : 0), 0);
  return { done, pct: Math.round(done / TOTAL * 100), ms, pts, score: Math.round(pts / TOTAL * 100), first: S.res.filter(r => r && r.attempts === 0).length };
}
const paint = () => UI.paint(progress());

/* ---------- load an activity ---------- */
function load(i) {
  S.view = i; S.review = false; S.solved = false; S.attempts = 0;
  const act = ACTS[i], plan = VER.plans[i];
  root.classList.remove('win'); g('app').classList.remove('win', 'locked');
  const sc = g('scene'); sc.innerHTML = act.scene || ''; sc.style.display = act.scene ? '' : 'none';
  g('mPre').innerHTML = ''; g('mAns').innerHTML = '';
  UI.setAct(act, plan, i);
  S.eng = buildAct(act, plan, { pre: g('mPre'), ans: g('mAns') }, api);
  setGo(plan.cta || 'Check'); clearSay();
  g('strip').querySelector('p').textContent = plan.hint; showHint(false);
  g('screen').scrollTop = 0; bump(g('screen'), 'bump'); paint(); fit(); refit2();
}

function showReview(j) {
  S.view = j; S.review = true; const act = ACTS[j], plan = VER.plans[j], r = S.res[j];
  g('app').classList.remove('win', 'locked'); UI.setAct(act, plan, j);
  g('scene').style.display = 'none'; g('mPre').innerHTML = '';
  g('mAns').innerHTML = `<div class="review"><b>${VER.text.reviewTitle}</b><p>${VER.text.reviewAns} <em>${r.summary || ''}</em></p><p>${r.pts === 1 ? VER.text.first : r.pts ? VER.text.second : VER.text.later}</p></div>`;
  setGo('Next', 'next'); clearSay(); showHint(false); paint();
}
const showView = j => fade(() => S.res[j] ? showReview(j) : load(j));

/* little jolt of the whole cockpit (styled only by builds that define .quake) */
function quake() { const a = g('app'); a.classList.remove('quake'); void a.offsetWidth; a.classList.add('quake'); setTimeout(() => a.classList.remove('quake'), 560); }

/* ---------- check / next ---------- */
function onGo() {
  if (S.busy || g('bGo').disabled) return; sfx('click');
  if (S.review) { if (S.view < S.cur) showView(S.view + 1); else advance(); return; }
  if (S.solved) { advance(); return; }
  const r = S.eng.check();
  if (r.s === 'incomplete') { say(r.msg, 'warn'); return; }
  if (ASSESS) {
    const wrong = r.s === 'wrong'; S.solved = true; if (wrong) S.attempts++;
    S.res[S.view] = { pts: wrong ? 0 : 1, attempts: wrong ? 1 : 0, summary: S.eng.summary() };
    g('app').classList.add('locked'); bump(g('screen'), 'bump'); bump(g('app'), 'quake'); sfx('click'); /* no Next key: the answer is saved and the game moves straight on */ showHint(false); paint(); S.busy = true; setTimeout(() => { S.busy = false; advance(); }, 550); return;
  }
  if (typeof ASSESS !== 'undefined' && ASSESS) { /* assessment: one answer per question, saved whether right or wrong, then move on; nothing is marked on screen */
    S.solved = true; const bad = r.s === 'wrong';
    S.res[S.view] = { pts: bad ? 0 : 1, attempts: bad ? 1 : 0, summary: S.eng.summary() };
    g('app').classList.add('locked'); sfx('click'); quake(); window.spaceBoost && window.spaceBoost();
    setGo(S.view === TOTAL - 1 ? VER.text.finish : 'Next', 'next'); showHint(false); paint(); return;
  }
  if (r.s === 'wrong') {
    S.attempts++; sfx('bad'); (r.shake || []).forEach(shake);
    say(`${VER.retry[(S.attempts - 1) % VER.retry.length]} ${r.msg}`, 'warn'); setTimeout(() => r.fix && r.fix(), 750); return;
  }
  const act = ACTS[S.view]; S.solved = true;
  S.res[S.view] = { pts: S.attempts === 0 ? 1 : S.attempts === 1 ? .5 : 0, attempts: S.attempts, summary: S.eng.summary() };
  g('app').classList.add('win'); act.fx && act.fx(g('scene'));
  sfx('good'); window.spaceBoost && window.spaceBoost(); say(`${VER.cheer[S.view % VER.cheer.length]} ${act.win}`, 'good'); setGo(S.view === TOTAL - 1 ? VER.text.finish : 'Next', 'next'); showHint(false); paint();
}

function advance() {
  const i = S.view, last = i === TOTAL - 1; S.cur = i;
  if (last) { sfx('done'); UI.msDone(ACTS[i].ms, true, () => { S.cur = TOTAL; UI.report(progress()); }); return; }
  if (ACTS[i + 1].ms !== ACTS[i].ms) { S.busy = true; sfx('done'); UI.msDone(ACTS[i].ms, false, () => { S.busy = false; S.cur = i + 1; UI.msBrief(ACTS[i + 1].ms, () => fade(() => load(i + 1))); }); return; }
  S.cur = i + 1; fade(() => load(i + 1));
}

function back() { if (S.view > 0 && !S.busy) { sfx('click'); showView(S.view - 1); } }

/* ---------- start / restart ---------- */
function begin() { UI.intro(() => UI.msBrief(0, () => { sfx('launch'); quake(); fade(() => load(0)); })); }
function reset() {
  S.cur = 0; S.view = 0; S.res = []; S.solved = false; S.attempts = 0; S.review = false; S.busy = false; S.eng = null;
  g('ov').className = 'ov hidden'; g('ov').innerHTML = ''; g('ov2').className = 'ov hidden'; g('ov2').innerHTML = ''; g('app').classList.remove('win', 'locked', 'ended');
  g('mPre').innerHTML = ''; g('mAns').innerHTML = ''; g('scene').innerHTML = ''; clearSay(); paint(); begin();
}
function askRestart() { UI.confirm(VER.text.confirm, () => { sfx('launch'); reset(); }); }

/* ---------- auto-fit : nothing in the game ever scrolls ---------- */
(function () { const f = g('fit'), i = document.createElement('div'); i.className = 'fit-in'; i.id = 'fitIn'; while (f.firstChild) i.appendChild(f.firstChild); f.appendChild(i); })();
function fit() {
  const o = g('fit'), i = g('fitIn'), up = typeof FIT_MAX === 'number' ? FIT_MAX : 1; i.style.transform = 'none';
  let w = Math.max(1, i.scrollWidth);
  if (up > 1) {
    let l = 1e9, r = -1e9; const add = (x, y) => { l = Math.min(l, x); r = Math.max(r, y); };
    i.querySelectorAll('*').forEach(e => {
      if (e.closest('svg') && e.tagName !== 'svg') return;
      if (e.children.length && e.tagName !== 'svg') return;
      const t = e.tagName;
      if (t === 'svg' || t === 'IMG' || t === 'CANVAS' || t === 'INPUT' || !e.textContent.trim()) { const q = e.getBoundingClientRect(); if (q.width && q.height) add(q.left, q.right); }
      else { const rg = document.createRange(); rg.selectNodeContents(e); const q = rg.getBoundingClientRect(); if (q.width) add(q.left - 48, q.right + 48); }
    });
    w = Math.max(1, r - l, i.scrollWidth > o.clientWidth + 1 ? i.scrollWidth : 0);
  }
  const k = Math.min(up, o.clientHeight / Math.max(1, i.offsetHeight), o.clientWidth / w);
  i.style.transformOrigin = 'top center';
  const kk = k < .995 ? Math.max(.25, k * .98) : k > 1.03 ? k * .97 : 1, dy = Math.max(0, (o.clientHeight - i.offsetHeight * kk) * .5);
  i.style.transform = kk === 1 && !dy ? 'none' : `translateY(${dy}px) scale(${kk})`;
}
function fitOv(o) {
  const c = o.querySelector('.card-ov'); if (!c) return;
  c.style.transform = 'none';
  const k = Math.min(1, (innerHeight - 28) / c.offsetHeight, (innerWidth - 28) / c.offsetWidth);
  c.style.transform = k < .995 ? `scale(${Math.max(.4, k * .98)})` : 'none';
}
const refit = () => requestAnimationFrame(fit);
new MutationObserver(refit).observe(g('fitIn'), { childList: true, subtree: true, attributes: true, attributeFilter: ['class'], characterData: true });
['ov', 'ov2'].forEach(id => new MutationObserver(() => requestAnimationFrame(() => fitOv(g(id)))).observe(g(id), { childList: true }));
addEventListener('resize', () => { refit(); fitOv(g('ov')); fitOv(g('ov2')); });
addEventListener('load', refit);
g('screen').addEventListener('transitionend', refit); g('fb').addEventListener('transitionend', refit);
setInterval(fit, 700);

/* ---------- wire up ---------- */
g('bGo').onclick = onGo; g('bBack').onclick = back; g('bRst').onclick = askRestart;
g('bHint').onclick = () => { sfx('click'); showHint(!S.hintVis); };
if (g('bProg')) g('bProg').onclick = () => { sfx('click'); S.prog = !S.prog; g('trail').classList.toggle('off', !S.prog); if (g('pbar')) g('pbar').classList.toggle('off', !S.prog); g('bProg').classList.toggle('on', S.prog); };
g('bSnd').onclick = () => { S.snd = !S.snd; g('bSnd').classList.toggle('on', S.snd); g('bSnd').querySelector('img').src = `Assets/icons/${S.snd ? 'sound' : 'mute'}.svg`; sfx('click'); };
UI.init && UI.init();
paint(); begin();
