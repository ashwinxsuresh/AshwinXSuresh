const get = id => document.getElementById(id);
const featured = FILMS.filter(film => film.feature);
const number = n => String(n).padStart(2, '0');
const metadata = film => [film.by, film.kind, film.year].join('   /   ');
let current = 0;

function roleText(film) {
  return film.collective ? 'XO Collective project' :
    film.role.replace(/^Director, /, film.coDirectors ? 'Co-director, ' : 'Director, ');
}

function addDirectors(parent, film) {
  parent.replaceChildren();
  if (!film.coDirectors?.length) return;
  parent.append('Co-directed with ');
  film.coDirectors.forEach((name, i, names) => {
    if (i) parent.append(i === names.length - 1 ? ' and ' : ', ');
    const handle = directorHandles[name];
    if (!handle) return parent.append(name);
    const a = document.createElement('a');
    a.href = 'https://www.instagram.com/' + handle + '/';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = name;
    a.title = '@' + handle + ' on Instagram';
    a.setAttribute('aria-label', name + ' on Instagram, opens in a new tab');
    parent.append(a);
  });
}

function still(film, index = 0) {
  const image = new Image();
  image.alt = '';
  image.src = 'site/stills/' + film.stills[index] + '.jpg';
  image.style.objectPosition = film.focus;
  return image;
}

featured.forEach((film, i) => {
  const frame = still(film);
  if (!i) frame.fetchPriority = 'high';
  get('frames').append(frame);
  const thumb = document.createElement('button');
  thumb.ariaLabel = film.title;
  thumb.title = film.title;
  thumb.append(still(film));
  thumb.onclick = () => selectFilm(i);
  get('strip').append(thumb);
});

function selectFilm(index) {
  current = (index + featured.length) % featured.length;
  const film = featured[current];
  get('title').textContent = film.title;
  get('byline').textContent = 'Ashwin Suresh — ' + roleText(film);
  get('meta').textContent = metadata(film);
  get('count').textContent = number(current + 1) + ' / ' + number(featured.length);
  featured.forEach((_, i) => {
    get('frames').children[i].classList.toggle('active', current === i);
    get('strip').children[i].setAttribute('aria-pressed', current === i);
  });
  const strip = get('strip');
  const selected = strip.children[current];
  strip.scrollLeft = selected.offsetLeft - (strip.clientWidth - selected.offsetWidth) / 2;
}

selectFilm(0);
get('prev').onclick = () => selectFilm(current - 1);
get('next').onclick = () => selectFilm(current + 1);
get('watch').onclick = () => openFilm(featured[current], true);
get('credits').onclick = () => openFilm(featured[current], false);

const stage = document.querySelector('.stage');
const dialog = document.querySelector('dialog');
document.addEventListener('keydown', event => {
  if (location.hash === '#archive' || dialog.open || stage.getBoundingClientRect().bottom < innerHeight / 2 ||
      event.target.matches('select') || event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key === 'ArrowLeft') selectFilm(current - 1);
  if (event.key === 'ArrowRight') selectFilm(current + 1);
});

let start;
stage.addEventListener('touchstart', event => {
  start = event.target.closest('#strip, button, a') ? null : event.touches[0];
}, {passive: true});
stage.addEventListener('touchend', event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY) * 1.5)) {
    selectFilm(current + (dx < 0 ? 1 : -1));
  }
});

const role = get('role');
for (const name of new Set(FILMS.flatMap(film => film.did))) {
  role.add(new Option(name, name));
}

FILMS.forEach(film => {
  const card = document.createElement('article');
  const play = document.createElement('button');
  play.ariaLabel = 'Play ' + film.title;
  const image = still(film);
  image.loading = 'lazy';
  play.append(image);
  play.onclick = () => openFilm(film, true);
  const credits = document.createElement('button');
  credits.ariaLabel = film.title + ' credits';
  credits.textContent = film.title;
  credits.onclick = () => openFilm(film, false);
  const by = document.createElement('p');
  by.textContent = film.by + ' / ' + film.year;
  const contribution = document.createElement('p');
  contribution.className = 'contribution';
  contribution.textContent = roleText(film);
  card.append(play, credits, by, contribution);
  get('grid').append(card);
});
role.onchange = () => FILMS.forEach((film, i) => {
  get('grid').children[i].hidden = !!role.value && !film.did.includes(role.value);
});

const localPreview = !['http:', 'https:'].includes(location.protocol);
function watchUrl(film) {
  return 'https://www.youtube.com/watch?v=' + film.youtube;
}

function playVideo(film) {
  const video = document.createElement('iframe');
  video.title = film.title;
  video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  video.referrerPolicy = 'strict-origin-when-cross-origin';
  video.src = 'https://www.youtube-nocookie.com/embed/' + film.youtube + '?autoplay=1&playsinline=1';
  get('media').replaceChildren(video);
}

function openFilm(film, autoplay) {
  if (autoplay && localPreview) {
    window.open(watchUrl(film), '_blank', 'noopener');
    return;
  }
  get('film-name').textContent = film.title;
  get('film-meta').textContent = metadata(film);
  get('film-role').textContent = (film.collective ? '' : 'Ashwin Suresh — ') + roleText(film);
  get('story').textContent = film.story || '';
  addDirectors(get('with'), film);
  get('note').textContent = film.story ? '' : (film.line || '');
  get('youtube').href = watchUrl(film);
  if (autoplay) {
    playVideo(film);
  } else {
    const play = document.createElement('button');
    play.className = 'play';
    play.textContent = localPreview ? 'Watch on YouTube' : 'Play film';
    play.onclick = () => localPreview ? get('youtube').click() : playVideo(film);
    get('media').replaceChildren(still(film, film.stills.length > 1 ? 1 : 0), play);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}

get('close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};
dialog.onclose = () => get('media').replaceChildren();

// Only show explicit co-directing relationships in this view.
const people = get('people');
const matches = get('matches');
const map = get('map');
const lines = get('lines');

function drawLinks() {
  lines.replaceChildren();
  const selected = people.querySelector('[aria-pressed=true]');
  if (map.hidden || !selected || !lines.clientWidth) return;
  const rect = lines.getBoundingClientRect();
  const mid = el => el.getBoundingClientRect().top + el.offsetHeight / 2 - rect.top;
  const x = rect.width / 2;
  const y = mid(selected);
  for (const film of matches.children) {
    const end = mid(film);
    const curve = document.createElementNS(lines.namespaceURI, 'path');
    curve.setAttribute('d', 'M0 ' + y + ' C' + [x,y,x,end,rect.width,end].join(' '));
    lines.append(curve);
  }
}

function showConnections(person) {
  for (const button of people.children) button.setAttribute('aria-pressed', button === person);
  matches.replaceChildren();
  for (const film of FILMS.filter(f => f.coDirectors?.includes(person.textContent)).sort((a,b) => a.year-b.year)) {
    const button = document.createElement('button');
    const title = document.createElement('span');
    title.textContent = film.title;
    const year = document.createElement('span');
    year.className = 'label';
    year.textContent = film.year;
    button.append(still(film, film.stills.length > 1 ? 1 : 0), title, year);
    button.onclick = () => openFilm(film, false);
    matches.append(button);
  }
  drawLinks();
}

for (const name of new Set(FILMS.flatMap(f => f.coDirectors || []))) {
  const person = document.createElement('button');
  person.textContent = name;
  person.onclick = () => showConnections(person);
  people.append(person);
}
new ResizeObserver(drawLinks).observe(map);

function browse(connections) {
  get('all').setAttribute('aria-pressed', !connections);
  get('connections').setAttribute('aria-pressed', connections);
  get('grid').hidden = role.hidden = connections;
  map.hidden = !connections;
  if (connections) showConnections(people.querySelector('[aria-pressed=true]') || people.firstElementChild);
}
get('all').onclick = () => browse(false);
get('connections').onclick = () => browse(true);

const earlierWork = [
  ['Broadcast', 'Instant Sports Rewind', 'High school TV', 'usBZvibwVkk'],
  ['Short film', 'One More Ride', 'High school TV', 'ZrBDmg_tFP8'],
  ['Travel', 'A Summer in Tamilnadu', 'India', 'xSWS4EBPnSs'],
  ['Photography', 'Under Bonnell’s Spell', '2018', 'p/BrUJU5YBWNa'],
  ['Photography', 'Order on the Court', '2018', 'p/Br4dbiMhJw4'],
  ['Short video', 'Life in 3D', '2019', 'reel/Bs_JXd7h0px'],
  ['Dance team intro', 'Iron Man', 'Texas Talaash', 'iRguaRXGfLo'],
  ['Visual effects', 'The Simulation', 'TikTok · Part 1', '6849819888660270342'],
  ['Visual effects', 'The Simulation', 'TikTok · Part 2', '6850952666361662726'],
  ['Dance team intro', 'Jumanji', 'UT Saaya', 'I40E7Wxd0T8'],
  ['Dance competition', 'GT Jadoo', 'Jhalak XXI', 'TkEf7WBjvN8'],
  ['Dance team intro', 'The Giver', 'UTD Laksh', 'reel/CrAKI24gXs4', 'Director, cinematographer and editor'],
  ['Dance team intro', 'Seven Deadly Sins', 'GT Qurbani', 'reel/CrBV7rugN_C', 'Director, cinematographer and editor'],
  ['Dance team intro', 'Tom Riddle', 'UT Saaya', 'reel/CrChh_xJ_wy', 'Director, cinematographer and editor'],
  ['360° dance film', 'UT Saaya', 'LEGENDS 2023', 'PZdFHmqwh6g'],
  ['Livestream', 'Maryland Minza', '2024', 'nCEBgLDtU-c'],
  ['Runway', 'Samsara · Spring/Summer 2025', 'New York Fashion Week', 'samsarabylbi/reel/DARQPHLyr_m', 'Filming and production with XO Collective']
];
for (const [format, title, context, videoId, creditLine] of earlierWork) {
  const link = document.createElement('a');
  link.target = '_blank';
  link.rel = 'noopener';
  const instagram = videoId.includes('/');
  const path = /^(p|reel)\//.test(videoId) ? 'ashwinxsuresh/' + videoId : videoId;
  link.href = instagram ? 'https://www.instagram.com/' + path + '/' : /^\d{19}$/.test(videoId) ? 'https://www.tiktok.com/@ashwinxsuresh/video/' + videoId : watchUrl({youtube: videoId});
  for (const text of [format, title, context, '↗']) {
    const item = document.createElement('span');
    item.textContent = text;
    link.append(item);
  }
  if (creditLine) {
    const line = document.createElement('small');
    line.textContent = creditLine;
    link.children[1].append(line);
  }
  get('early-links').append(link);
}


featured.forEach((film, i) => {
  const item = document.createElement('div');
  item.className = 'project';
  const poster = document.createElement('button');
  poster.className = 'poster';
  poster.setAttribute('aria-label', 'Watch ' + film.title);
  poster.onclick = () => openFilm(film, true);
  const frame = still(film, film.stills.length - 1);
  frame.loading = 'lazy';
  poster.append(frame);
  const body = document.createElement('div');
  const label = document.createElement('p');
  label.className = 'label';
  label.textContent = number(i + 1) + '  /  ' + metadata(film);
  const heading = document.createElement('h3');
  heading.textContent = film.title;
  const story = document.createElement('p');
  story.textContent = film.story;
  const peopleLine = document.createElement('p');
  peopleLine.className = 'people-line';
  addDirectors(peopleLine, film);
  const details = document.createElement('button');
  details.className = 'project-link';
  details.textContent = 'Film & credits +';
  details.setAttribute('aria-label', film.title + ' film and credits');
  details.onclick = () => openFilm(film, false);
  body.append(label, heading, story, peopleLine, details);
  item.append(poster, body);
  get('selected').append(item);
});

function changeView() {
  const archive = location.hash === '#archive';
  document.title = archive ? 'Archive — Ashwin Suresh' : 'Ashwin Suresh — Filmmaker & Creative Director';
  if (dialog.open) dialog.close();
  if (!archive) selectFilm(current);
}
window.addEventListener('hashchange', changeView);
changeView();
