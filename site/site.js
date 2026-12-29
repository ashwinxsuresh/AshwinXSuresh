const get = id => document.getElementById(id);
const featured = FILMS.filter(film => film.feature);
const number = n => String(n).padStart(2, '0');
const metadata = film => [film.by, film.kind, film.year].join('   /   ');
let current = 0;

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
  if (dialog.open || stage.getBoundingClientRect().bottom < innerHeight / 2 ||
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
  card.append(play, credits, by);
  get('grid').append(card);
});
role.onchange = () => FILMS.forEach((film, i) => {
  get('grid').children[i].hidden = !!role.value && !film.did.includes(role.value);
});

function playVideo(film) {
  const video = document.createElement('iframe');
  video.title = film.title;
  video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  video.referrerPolicy = 'strict-origin-when-cross-origin';
  video.src = 'https://www.youtube-nocookie.com/embed/' + film.youtube + '?autoplay=1&playsinline=1';
  get('media').replaceChildren(video);
}

function openFilm(film, autoplay) {
  get('film-name').textContent = film.title;
  get('film-meta').textContent = metadata(film);
  get('film-role').textContent = film.role;
  get('with').textContent = film.withs || '';
  get('note').textContent = film.line || '';
  get('youtube').href = 'https://www.youtube.com/watch?v=' + film.youtube;
  if (autoplay) {
    playVideo(film);
  } else {
    const play = document.createElement('button');
    play.className = 'play';
    play.textContent = 'Play film';
    play.onclick = () => playVideo(film);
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
