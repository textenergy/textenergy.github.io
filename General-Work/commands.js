/* Shared by commands.html, safety-machines.html and safety-silage.html.
   Each page defines LISTS (its lesson data) before loading this file.
Copyright (c) 2027 Dorothy J. Hoskins
Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
https://creativecommons.org/licenses/by/4.0/
*/
const KEY = 'commandsState';
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>';
const main = document.getElementById('main');
const Recognizer = window.SpeechRecognition || window.webkitSpeechRecognition;
let list = LISTS[location.hash.slice(1)] ? location.hash.slice(1) : Object.keys(LISTS)[0];
let step = 'listen';
let rec = null;
let run = 0;               // goes up on every screen change; old timers and mic results are ignored

/* ── Saved progress: how many were finished in each list ── */
let saved = {};
function load() { try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {} }
load();
function save(what, n) {
  load();                  // the three pages share one record, so read it again before writing
  saved[list] = Object.assign({}, saved[list], { [what]: n });
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
}

/* ── Small helpers ── */
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function button(cls, html, onclick) {
  const b = el('button', cls, html);
  b.type = 'button';
  b.onclick = onclick;
  return b;
}
function tone(it) { return it.note ? '<span class="tone">' + it.note + '</span>' : ''; }
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function speak(text, rate, btn) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  document.querySelectorAll('.playing').forEach(b => b.classList.remove('playing'));
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate || 0.85;
  const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-') === 'en-US');
  if (v) u.voice = v;
  if (btn) { btn.classList.add('playing'); u.onend = u.onerror = () => btn.classList.remove('playing'); }
  speechSynthesis.speak(u);
}

/* ── Step 1: Listen ── */
function showListen() {
  main.append(el('p', '', 'Tap to listen. Say it out loud.<br><span class="es">Toque para escuchar. Repita en voz alta.</span>'));
  LISTS[list].items.forEach(it => {
    const r = el('div', 'row');
    const p = button('play', ICON, () => speak(it.en, 0.85, p));
    p.setAttribute('aria-label', 'Play: ' + it.en);
    const w = el('div', 'words');
    w.append(el('div', 'en', it.en), el('div', 'es', it.es));
    if (it.note) w.append(el('div', 'tone', it.note));
    r.append(p, w);
    main.append(r);
  });
  main.append(button('big', 'Next: Choose ▶<br><span class="es">Siguiente: Elegir</span>', () => go('choose')));
}

/* ── Step 2: Choose. Round 1 = the command; round 2 = the command in a situation ── */
function showChoose() {
  const items = LISTS[list].items;
  const queue = shuffle(items).map(it => ({ it, round: 1 })).concat(shuffle(items).map(it => ({ it, round: 2 })));
  const total = queue.length;
  let done = 0;
  ask();

  function ask() {
    main.replaceChildren();
    if (!queue.length) { save('choose', total); return finish('say', 'Next: Say ▶<br><span class="es">Siguiente: Decir</span>'); }
    const q = queue[0], mine = run;
    const text = q.round === 1 ? q.it.en : q.it.sentEn;
    let missed = false;
    main.append(el('p', '', 'Listen. What does it mean? <span class="es">Escuche. ¿Qué significa?</span> <span class="count">' + done + '/' + total + '</span>'));
    const play = button('big', '🔊 Listen / <span class="es">Escuchar</span>', () => speak(text, 0.85));
    const line = el('div', 'line');
    line.setAttribute('aria-live', 'polite');
    main.append(play, button('small', '🐢 Slow / <span class="es">Lento</span>', () => speak(text, 0.55)));
    const others = shuffle(items.filter(x => x !== q.it && !(x.like && x.like === q.it.like))).slice(0, 2);
    shuffle([q.it, ...others]).forEach(opt => {
      const b = button('choice', opt.es, () => {
        if (opt !== q.it) { missed = true; b.classList.add('wrong'); b.disabled = true; speak(text, 0.7); return; }
        main.querySelectorAll('.choice').forEach(c => c.disabled = true);
        b.classList.add('right');
        line.innerHTML = text + '<span class="es">' + (q.round === 1 ? q.it.es : q.it.sentEs) + '</span>' + tone(q.it);
        queue.shift();
        if (missed) queue.push(q); else done++;      // a missed one comes back at the end
        main.append(button('big', 'Next ▶ <span class="es">Siguiente</span>', () => { if (mine === run) { ask(); speakCurrent(); } }));
      });
      main.append(b);
    });
    main.append(line);
  }
  function speakCurrent() { const b = main.querySelector('.big'); if (b && queue.length) b.click(); }
}

/* ── Step 3: Say. The microphone is optional; the student can also just say it and go on ── */
const NUM = { '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine' };
function words(s) {
  return s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).map(w => NUM[w] || w);
}
function showSay() {
  const queue = shuffle(LISTS[list].items);
  const total = queue.length;
  let done = 0;
  ask();

  function ask() {
    main.replaceChildren();
    if (!queue.length) { save('say', total); return finish('listen', 'Start again ↺<br><span class="es">Empezar de nuevo</span>'); }
    const it = queue[0], mine = run;
    main.append(el('p', '', 'How do you say it in English? <span class="es">¿Cómo se dice en inglés?</span> <span class="count">' + done + '/' + total + '</span>'));
    main.append(el('div', 'line', '<span class="es" style="font-size:22px">' + it.es + '</span>' + tone(it)));
    const out = el('div', 'line');
    out.setAttribute('aria-live', 'polite');
    if (Recognizer) {
      const mic = button('big mic', '🎤 Say it / <span class="es">Dígalo</span>', () => {
        if (rec) return;
        speechSynthesis.cancel();
        const r = rec = new Recognizer();
        r.lang = 'en-US';
        r.maxAlternatives = 3;
        mic.classList.add('on');
        out.textContent = '…';
        let got = false;
        r.onresult = e => {
          if (mine !== run || queue[0] !== it) return;
          got = true;
          const target = words(it.en);
          const best = Array.from(e.results[0]).map(a => words(a.transcript))
            .sort((a, b) => target.filter(w => b.includes(w)).length - target.filter(w => a.includes(w)).length)[0];
          out.innerHTML = it.en.split(' ').map(w => '<span class="' + (words(w).every(x => best.includes(x)) ? 'ok' : 'again') + '">' + w + '</span>').join(' ');
        };
        r.onend = () => {
          if (rec === r) rec = null;
          mic.classList.remove('on');
          if (!got && mine === run && queue[0] === it) out.innerHTML = 'I did not hear you. Try again.<span class="es">No le escuché. Intente otra vez.</span>';
        };
        try { r.start(); } catch (e) { r.onend(); }
      });
      main.append(mic);
    } else {
      main.append(el('p', '', 'Say it out loud. Then tap Listen to check.<br><span class="es">Dígalo en voz alta. Luego toque Escuchar para comprobar.</span>'));
    }
    const b = el('div', 'buttons');
    b.append(
      button('small', '🔊 Listen / <span class="es">Escuchar</span>', () => { stopMic(); speak(it.en, 0.85); out.textContent = it.en; }),
      button('small', '🐢 Slow / <span class="es">Lento</span>', () => { stopMic(); speak(it.en, 0.55); out.textContent = it.en; }));
    main.append(b, out, button('big', 'Next ▶ <span class="es">Siguiente</span>', () => { stopMic(); queue.shift(); done++; ask(); }));
  }
}
function stopMic() { if (rec) { const r = rec; rec = null; try { r.abort(); } catch (e) {} } }

function finish(next, label) {
  main.append(el('div', 'done', '✓ Finished! / <span class="es">¡Terminado!</span>'), button('big', label, () => go(next)));
}

/* ── Navigation ── */
function go(newStep) {
  run++;
  step = newStep;
  stopMic();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  main.replaceChildren();
  document.querySelectorAll('#lists button').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.list === list);
    const s = saved[b.dataset.list] || {};
    b.querySelector('.tick').textContent = s.choose && s.say ? ' ✓' : '';
  });
  document.querySelectorAll('#steps button').forEach(b => b.setAttribute('aria-pressed', b.dataset.step === step));
  ({ listen: showListen, choose: showChoose, say: showSay })[step]();
}
Object.entries(LISTS).forEach(([id, l]) => {
  const b = button('', l.en + '<span class="tick"></span><br><span class="es">' + l.es + '</span>', () => { list = id; history.replaceState(null, '', '#' + id); go('listen'); });
  b.dataset.list = id;
  document.getElementById('lists').append(b);
});
document.getElementById('lists').hidden = Object.keys(LISTS).length < 2;   // one list: no list buttons
document.querySelectorAll('#steps button').forEach(b => b.onclick = () => go(b.dataset.step));
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (LISTS[h]) { list = h; go('listen'); } });
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
go('listen');
