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
  const haul = [['boot', 'A boot. Left foot, size 11.'], ['perch', 'A perch! Don’t laugh. Little ones can win too.'], ['mitten', 'So that’s where the mitten went.'], ['sandwich', 'Somebody’s sandwich. Put it back.'], ['stick', 'A stick. A real beauty of a stick.'], ['pike', 'A PIKE! Hang on to your kid!']];
  let pulls = 0;
  $('#tug').addEventListener('click', () => {
    const [thing, words] = next(haul, pulls++), parts = $$('.tug, .line2');
    parts.forEach(p => p.classList.remove('up'));
    $('#tug').disabled = true;
    $('#what').textContent = '…';
    setTimeout(() => {
      $('#caught').setAttribute('href', '#c-' + thing);
      parts.forEach(p => p.classList.add('up'));
      $('#what').textContent = words;
      $('#tug').textContent = 'Try again';
      $('#tug').disabled = false;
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
