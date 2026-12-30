{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- Pages: show the data-view that holds the #link's target ---------- */
const views = $$('[data-view]');
const go = first => {
  const el = document.getElementById(location.hash.slice(1)) || $('#home');
  const view = el.closest('[data-view]') || $('#home');
  views.forEach(v => { v.hidden = v !== view; });
  $$('#links a').forEach(a => a.getAttribute('href') === '#' + view.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  menu(false);
  if (el === view) { if (!first || location.hash) scrollTo(0, 0); } else el.scrollIntoView();
};
const menu = open => { $('#links').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').addEventListener('click', () => menu($('#menu').getAttribute('aria-expanded') !== 'true'));
addEventListener('hashchange', () => go());

/* ---------- Search boxes ---------- */
const filter = (box, items, note, what) => $(box).addEventListener('input', e => {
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

/* ---------- Email sign-up: send to Kit without leaving the page ---------- */
$('#signup').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, note = form.querySelector('[role=status]'), button = form.querySelector('button');
  button.disabled = true;
  note.textContent = 'Sending…';
  try {
    const r = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
    const answer = await r.json();
    /* Kit sometimes wants to check that a person is signing up, on its own page. */
    if (answer.status === 'quarantined' && /^https:\/\/([\w-]+\.)*kit\.com\//.test(answer.url)) { location.href = answer.url; return; }
    if (!r.ok || answer.status !== 'success') throw new Error('not signed up');
    form.reset();
    note.textContent = 'Almost done. Check your email and click the link to confirm.';
  } catch {
    note.textContent = 'That didn’t go through. Please try again, or email ian.flmarina@gmail.com and ask to be added.';
  }
  button.disabled = false;
});

go(true);
}
