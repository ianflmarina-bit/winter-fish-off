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

/* ---------- Ticket countdown ---------- */
/* When tickets go on sale: January 7, 2027, 9 am in Manitoba (UTC-5 all year). If this changes, change the words on all eight pages too. */
const onSale = Date.parse('2027-01-07T09:00:00-05:00');
const tick = () => {
  const left = Math.floor((onSale - Date.now()) / 1000), done = left <= 0;
  const parts = [[Math.floor(left / 86400), 'day'], [Math.floor(left / 3600) % 24, 'hour'], [Math.floor(left / 60) % 60, 'minute'], [left % 60, 'second']];
  $$('.onsale').forEach(box => {
    const clock = box.querySelector('.clock');
    clock.hidden = done;
    if (done) { box.querySelector('.what').textContent = 'Tickets opening soon'; return; }
    clock.innerHTML = parts.map(([n, unit]) => `<span><b>${n}</b> ${unit}${n === 1 ? '' : 's'}</span>`).join(' ');
  });
  if (!done) setTimeout(tick, 1000);
};
tick();
}
