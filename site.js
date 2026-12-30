{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- Menu ---------- */
const menu = open => { $('#links').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').addEventListener('click', () => menu($('#menu').getAttribute('aria-expanded') !== 'true'));

/* ---------- Search boxes ---------- */
const filter = (box, items, note, what) => $(box)?.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  let n = 0;
  $$(items).forEach(i => { i.hidden = !!q && !i.textContent.toLowerCase().includes(q); if (!i.hidden) n++; });
  $$('.rules > div').forEach(d => { d.hidden = [...d.querySelectorAll('li')].every(l => l.hidden); });
  $(note).textContent = !q ? '' : n ? `${n} ${what}` : 'Nothing matches. Try another word.';
});
filter('#find', '.faqs details, .rules li', '#hits', 'matches');
filter('#who', '#board li', '#whohits', 'found');

/* ---------- Packing list, remembered on this device ---------- */
let packed = {};
try { packed = JSON.parse(localStorage.getItem('fishoff-pack')) || {}; } catch {}
$$('.pack input').forEach(b => {
  b.checked = !!packed[b.id];
  b.addEventListener('change', () => { packed[b.id] = b.checked; try { localStorage.setItem('fishoff-pack', JSON.stringify(packed)); } catch {} });
});

/* ---------- Ice bingo on the Families page: ticks are saved by the packing list code above ---------- */
const squares = $$('.card input');
if (squares.length) {
  const four = [0, 1, 2, 3], lines = [...four.map(r => four.map(c => r * 4 + c)), ...four.map(c => four.map(r => r * 4 + c)), [0, 5, 10, 15], [3, 6, 9, 12]];
  const call = () => { $('.call').textContent = squares.every(b => b.checked) ? 'Full card! You win. We don’t know what, but you win.' : lines.some(l => l.every(i => squares[i].checked)) ? 'BINGO! (You have to yell it.)' : ''; };
  squares.forEach(b => b.addEventListener('change', call));
  call();
}

/* ---------- Families page: tug the line, name your hole ---------- */
const next = (list, i) => list[i % list.length];
if ($('#tug')) {
  /* thing on the hook, words beside the button, what the kid says, who answers, the answer. | starts a new line. */
  const haul = [
    ['boot', 'A boot. Left foot, size 11.', 'I GOT ONE!', 'dad', 'Hey, that’s|my boot.'],
    ['perch', 'A perch! Don’t laugh. Little ones can win too.', 'IT’S HUGE!', 'mom', 'Yes it is,|sweetie.'],
    ['mitten', 'So that’s where the mitten went.', 'My mitten!', 'mom', 'That’s the|third one.'],
    ['sandwich', 'Somebody’s sandwich. Put it back.', 'Lunch!', 'mom', 'Do NOT|eat that.'],
    ['stick', 'A stick. A real beauty of a stick.', 'Can we|keep it?', 'dad', 'We have|sticks.'],
    ['pike', 'A PIKE! Hang on to your kid!', 'DAAAAD!', 'dad', 'Don’t|let go!']];
  /* Speech bubbles in the drawing. x is the middle of the bubble; its tail ends at tail, tip. */
  const spot = { dad: { x: 482, tail: 490, tip: 244 }, kid: { x: 700, tail: 708, tip: 294 }, mom: { x: 948, tail: 990, tip: 252 } };
  const say = (who, words) => {
    const g = $('#says-' + who), { x, tail, tip } = spot[who];
    g.replaceChildren();
    if (!words) return;
    const make = (tag, at, parent) => {
      const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const k in at) e.setAttribute(k, at[k]);
      parent.append(e);
      return e;
    };
    const inner = make('g', {}, g), shape = make('path', {}, inner), lines = words.split('|'), low = tip - 20;
    const texts = lines.map((t, i) => {
      const e = make('text', { x, y: low - 18 - (lines.length - 1 - i) * 32 }, inner);
      e.textContent = t;
      return e;
    });
    const w = Math.max(...texts.map(t => t.getComputedTextLength())) / 2 + 20, h = lines.length * 32 + 20, r = 18;
    shape.setAttribute('d', `M${x - w + r} ${low - h}H${x + w - r}q${r} 0 ${r} ${r}V${low - r}q0 ${r} ${-r} ${r}H${tail + 14}L${tail} ${tip}L${tail - 10} ${low}H${x - w + r}q${-r} 0 ${-r} ${-r}V${low - h + r}q0 ${-r} ${r} ${-r}z`);
  };
  let pulls = 0, later;
  const hush = () => { clearTimeout(later); Object.keys(spot).forEach(who => say(who)); };
  document.fonts.load('32px "Gochi Hand"').catch(() => {}).then(() => {
    if (pulls) return;
    say('dad', 'Any minute|now.');
    later = setTimeout(() => say('mom', 'You said that|an hour ago.'), 1500);
  });
  $('#tug').addEventListener('click', () => {
    const [thing, words, yell, who, answer] = next(haul, pulls++), parts = $$('.tug, .line2');
    hush();
    parts.forEach(p => p.classList.remove('up'));
    $('#tug').disabled = true;
    $('#what').textContent = '…';
    setTimeout(() => {
      $('#caught').setAttribute('href', '#c-' + thing);
      parts.forEach(p => p.classList.add('up'));
      $('#what').textContent = words;
      $('#tug').textContent = 'Try again';
      $('#tug').disabled = false;
      say('kid', yell);
      later = setTimeout(() => say(who, answer), 1000);
    }, 600);
  });
  $('.under .grab').addEventListener('click', () => $('#tug').click());
  const names = ['Holey Moley', 'Gary', 'The Money Pit', 'Perch Palace', 'Grandpa’s Office', 'Sir Drips-a-Lot', 'Hole Lotta Nothing', 'The Fish Are Over There', 'Cold Bum Café', 'Still Gary', 'Walleye World', 'No Vacancy', 'The Good Hole', 'Gary 2'];
  let named = 0;
  $('#rename').addEventListener('click', () => { $('#holename').textContent = next(names, ++named); });
}

/* ---------- Videos: load the YouTube player only when someone presses play ---------- */
$$('a.yt').forEach(a => a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const f = document.createElement('iframe');
  f.className = 'yt';
  f.title = a.getAttribute('aria-label').replace('Play video: ', '');
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`;
  a.replaceWith(f);
  f.focus();
}));

/* ---------- Email sign-up: send to the Google Form without leaving the page ---------- */
$('#signup')?.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, note = form.querySelector('[role=status]'), button = form.querySelector('button');
  button.disabled = true;
  note.textContent = 'Sending…';
  try {
    /* Google doesn't let other sites read its answer, so this only catches a lost connection. */
    await fetch(form.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(form)) });
    form.reset();
    note.textContent = 'Thanks, you’re on the list!';
  } catch {
    note.textContent = 'That didn’t go through. Please try again, or email ian.flmarina@gmail.com and ask to be added.';
  }
  button.disabled = false;
});
}
