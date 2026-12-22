/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.092516
+ Revised: 	2026/12/22 10:07:51.508933
*/

const personCache = new Map();

function shuffledCopy(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizePersonName(name) {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .toLowerCase();
}

// Figure names are identical across every locale (Wikipedia lookup keys),
// so I18N.lifePathData() is a safe source regardless of current language.
function findPersonPath(query) {
  const key = normalizePersonName(query);
  if (!key) return null;

  const data = I18N.lifePathData();
  for (const n of Object.keys(data)) {
    const match = (data[n].figures || []).find(name => normalizePersonName(name) === key);
    if (match) return { name: match, number: Number(n) };
  }
  return null;
}

function allFigureNames() {
  const data = I18N.lifePathData();
  const names = new Set();
  Object.keys(data).forEach(n => (data[n].figures || []).forEach(name => names.add(name)));
  return Array.from(names).sort((a, b) => a.localeCompare(b));
}

// Maps each name in the currently-open list to { month, day, others } when
// two or more people on the same path share an exact day and month.
function computeSharedBirthdays(figures) {
  const byDate = new Map();
  figures.forEach(name => {
    const md = window.PERSON_BIRTHDAYS && window.PERSON_BIRTHDAYS[name];
    if (!md) return;
    const key = md.join('-');
    if (!byDate.has(key)) byDate.set(key, []);
    byDate.get(key).push(name);
  });

  const shared = new Map();
  byDate.forEach((names, key) => {
    if (names.length < 2) return;
    const [month, day] = key.split('-').map(Number);
    names.forEach(name => {
      shared.set(name, { month, day, others: names.filter(n => n !== name) });
    });
  });
  return shared;
}

// Day and month in the reader's language and order ("July 14", "14 juillet").
function formatMonthDay(month, day) {
  const date = new Date(2000, month - 1, day);
  try {
    return new Intl.DateTimeFormat(I18N.getLang(), { month: 'long', day: 'numeric' }).format(date);
  } catch (e) {
    console.warn('Life Path: no date format for this language, using the month list.', e);
    return `${I18N.t('monthNames')[month - 1]} ${day}`;
  }
}

function formatSharedBirthdayTitle(sharedInfo) {
  const date = formatMonthDay(sharedInfo.month, sharedInfo.day);
  return I18N.t('sharedBirthdayTooltip', { date, names: sharedInfo.others.join(', ') });
}

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

const WIKIPEDIA_TIMEOUT_MS = 8000;

async function fetchPersonSummary(name) {
  if (personCache.has(name)) return personCache.get(name);

  const promise = (async () => {
    try {
      const res = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name.replace(/ /g, '_'))}`,
        { signal: AbortSignal.timeout(WIKIPEDIA_TIMEOUT_MS) }
      );
      if (!res.ok) throw new Error(`Wikipedia answered ${res.status}`);
      const json = await res.json();
      return {
        name,
        thumbnail: json.thumbnail ? json.thumbnail.source : null,
        extract: json.extract || '',
        url: (json.content_urls && json.content_urls.desktop && json.content_urls.desktop.page)
          || `https://en.wikipedia.org/wiki/${encodeURIComponent(name.replace(/ /g, '_'))}`
      };
    } catch (e) {
      // The card keeps its initials and still links to the article; the next
      // time the card is built, the summary is asked for again.
      console.warn(`Life Path: no Wikipedia summary for ${name}.`, e);
      personCache.delete(name);
      return {
        name,
        thumbnail: null,
        extract: '',
        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(name.replace(/ /g, '_'))}`
      };
    }
  })();

  personCache.set(name, promise);
  return promise;
}

function buildPersonCard(name, sharedInfo) {
  const card = document.createElement('a');
  card.className = 'person-card' + (sharedInfo ? ' person-card-shared' : '');
  card.href = `https://en.wikipedia.org/wiki/${encodeURIComponent(name.replace(/ /g, '_'))}`;
  card.target = '_blank';
  card.rel = 'noopener noreferrer';

  const badge = sharedInfo
    ? `<span class="person-shared-badge" title="${formatSharedBirthdayTitle(sharedInfo).replace(/"/g, '&quot;')}">${I18N.t('sameDayBadge')}</span>`
    : '';

  card.innerHTML = `
    <div class="person-photo person-photo-loading">
      <span class="person-initials">${initials(name)}</span>
    </div>
    <div class="person-info">
      <div class="person-name">${name}${badge}</div>
      <div class="person-extract"></div>
    </div>
  `;

  fetchPersonSummaryForCard(card, name);
  return card;
}

function fetchPersonSummaryForCard(card, name) {
  fetchPersonSummary(name).then(data => {
    const photoEl = card.querySelector('.person-photo');
    const extractEl = card.querySelector('.person-extract');
    photoEl.classList.remove('person-photo-loading');

    if (data.thumbnail) {
      const img = document.createElement('img');
      img.src = data.thumbnail;
      img.alt = ''; // the name is written right next to the photo
      img.loading = 'lazy';
      photoEl.innerHTML = '';
      photoEl.appendChild(img);
    }

    if (data.extract) {
      extractEl.textContent = data.extract.length > 110
        ? data.extract.slice(0, 107).trim() + '…'
        : data.extract;
    }

    card.href = data.url;
  });

  return card;
}

const PEOPLE_PAGE_SIZE = 8;

// Toggle button + lazy-loaded, paginated people panel, shared by the calculator and guide pages.
function buildPeopleSection(figures) {
  const wrap = document.createElement('div');
  wrap.className = 'people-section';

  if (!figures || !figures.length) return wrap;

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'people-toggle';
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.innerHTML = `
    <span class="people-toggle-label">${I18N.t('seeWhoLabel')}</span>
    <span class="people-toggle-count">${figures.length}</span>
  `;

  const panel = document.createElement('div');
  panel.className = 'people-panel';
  panel.hidden = true;

  const cards = document.createElement('div');
  cards.className = 'people-cards';

  const pager = document.createElement('div');
  pager.className = 'people-pagination';

  panel.appendChild(cards);
  panel.appendChild(pager);

  const totalPages = Math.ceil(figures.length / PEOPLE_PAGE_SIZE);
  const sharedBirthdays = computeSharedBirthdays(figures);
  const cardCache = new Map();
  let page = 0;

  function renderPage() {
    cards.innerHTML = '';
    const start = page * PEOPLE_PAGE_SIZE;
    figures.slice(start, start + PEOPLE_PAGE_SIZE).forEach(name => {
      if (!cardCache.has(name)) cardCache.set(name, buildPersonCard(name, sharedBirthdays.get(name)));
      cards.appendChild(cardCache.get(name));
    });
    renderPager();
  }

  function renderPager() {
    pager.innerHTML = '';
    if (totalPages <= 1) return;

    const chevron = direction => `
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
        <path d="${direction === 'prev' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'people-page-btn';
    prevBtn.innerHTML = chevron('prev');
    prevBtn.setAttribute('aria-label', I18N.t('pagePrev'));
    prevBtn.disabled = page === 0;
    prevBtn.addEventListener('click', () => { page -= 1; renderPage(); });

    const label = document.createElement('span');
    label.className = 'people-page-label';
    label.textContent = `${page + 1} / ${totalPages}`;

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'people-page-btn';
    nextBtn.innerHTML = chevron('next');
    nextBtn.setAttribute('aria-label', I18N.t('pageNext'));
    nextBtn.disabled = page === totalPages - 1;
    nextBtn.addEventListener('click', () => { page += 1; renderPage(); });

    pager.appendChild(prevBtn);
    pager.appendChild(label);
    pager.appendChild(nextBtn);
  }

  const labelEl = toggleBtn.querySelector('.people-toggle-label');
  let loaded = false;

  toggleBtn.addEventListener('click', () => {
    const opening = panel.hidden;

    if (opening) {
      panel.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.classList.add('people-toggle-open');
      labelEl.textContent = I18N.t('hideFiguresLabel');
      if (!loaded) {
        loaded = true;
        renderPage();
      }
    } else {
      panel.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.classList.remove('people-toggle-open');
      labelEl.textContent = I18N.t('seeWhoLabel');
    }
  });

  wrap.appendChild(toggleBtn);
  wrap.appendChild(panel);
  return wrap;
}

// Toggle button + expandable deep-dive panel, shared by the calculator and guide pages.
function buildDetailsSection(details) {
  const wrap = document.createElement('div');
  wrap.className = 'details-section';

  if (!details || !details.length) return wrap;

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'people-toggle details-toggle';
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.innerHTML = `<span class="people-toggle-label">${I18N.t('readFullProfile')}</span>`;

  const panel = document.createElement('div');
  panel.className = 'details-panel';
  panel.hidden = true;
  panel.innerHTML = details.map(p => `<p>${p}</p>`).join('');

  const labelEl = toggleBtn.querySelector('.people-toggle-label');

  toggleBtn.addEventListener('click', () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    toggleBtn.setAttribute('aria-expanded', String(opening));
    toggleBtn.classList.toggle('people-toggle-open', opening);
    labelEl.textContent = opening ? I18N.t('hideFullProfile') : I18N.t('readFullProfile');
  });

  wrap.appendChild(toggleBtn);
  wrap.appendChild(panel);
  return wrap;
}
