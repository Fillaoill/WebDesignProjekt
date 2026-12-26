/* INTERFACE 2026: lokální prototyp bez závislostí. Data poskytuje js/data.js. */
(() => {
  'use strict';
  const data = window.FESTIVAL_DATA;
  if (!data) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const byId = Object.fromEntries(data.performers.map(person => [person.id, person]));
  const stageById = Object.fromEntries(data.stages.map(stage => [stage.id, stage]));
  const savedKey = 'interface-2026-favourites';
  const reservationKey = 'interface-2026-reservations';
  let saved = new Set(JSON.parse(localStorage.getItem(savedKey) || '[]'));
  let reservations = JSON.parse(localStorage.getItem(reservationKey) || '{}');
  let programmeLimit = 9;
  const programmeState = { day: 'all', stage: 'all', type: 'all', search: '' };
  const lineupState = { category: 'all', search: '' };
  let preview = null;

  const displayDate = day => ['Pátek 11. 9.', 'Sobota 12. 9.', 'Neděle 13. 9.'][day - 1];
  const escape = value => String(value).replace(/[&<>"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[char]));
  const eventPerformer = event => byId[event.performerIds[0]];
  const store = () => { localStorage.setItem(savedKey, JSON.stringify([...saved])); localStorage.setItem(reservationKey, JSON.stringify(reservations)); updateSavedCount(); };
  const updateSavedCount = () => $$('[data-saved-count]').forEach(node => { node.textContent = saved.size; });
  const toast = message => { const node = $('#toast-template').content.firstElementChild.cloneNode(true); node.textContent = message; document.body.append(node); setTimeout(() => node.remove(), 2800); };

  function populateFilters() {
    const stages = $('#stage-filter');
    if (!stages) return;
    data.stages.forEach(stage => stages.insertAdjacentHTML('beforeend', `<option value="${stage.id}">${escape(stage.name)}</option>`));
    const types = [...new Set(data.schedule.map(event => event.type))].sort((a,b) => a.localeCompare(b, 'cs'));
    const select = $('#type-filter');
    types.forEach(type => select.insertAdjacentHTML('beforeend', `<option value="${escape(type)}">${escape(type)}</option>`));
  }
  function searchKey(value) {
    return value.trim().toLocaleLowerCase('cs').normalize('NFD').replace(/\p{M}/gu, '');
  }
  function filteredEvents() {
    const query = searchKey(programmeState.search);
    return data.schedule.filter(event => {
      const performer = eventPerformer(event);
      const text = searchKey([event.title, event.description, performer?.name, ...event.tags].join(' '));
      return (programmeState.day === 'all' || String(event.day) === programmeState.day) && (programmeState.stage === 'all' || event.stageId === programmeState.stage) && (programmeState.type === 'all' || event.type === programmeState.type) && (!query || text.includes(query));
    }).sort((a,b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
  }
  function eventCard(event) {
    const person = eventPerformer(event);
    const isSaved = saved.has(event.id);
    return `<article class="event"><div class="time">${event.startTime}<br><span>${displayDate(event.day)}</span></div><div><h3>${escape(event.title)}</h3><p>${escape(person?.name || 'Program INTERFACE')}</p></div><div class="meta">${escape(stageById[event.stageId].name)}<br>${escape(event.type)}</div><div class="event-actions"><button class="mini-button" type="button" data-detail-event="${event.id}"><span aria-hidden="true">ⓘ</span> Detail</button><button class="mini-button save" type="button" data-save="${event.id}"><span aria-hidden="true">${isSaved ? '★' : '☆'}</span> ${isSaved ? 'Uloženo' : 'Uložit'}</button></div></article>`;
  }
  function renderProgramme() {
    if (!$('#program-count')) return;
    const events = filteredEvents();
    $('#program-count').textContent = `Zobrazeno ${Math.min(programmeLimit, events.length)} z ${events.length}`;
    $('.filter-reset').hidden = programmeState.day === 'all' && programmeState.stage === 'all' && programmeState.type === 'all' && !programmeState.search;
    $('#programme-list').innerHTML = events.slice(0, programmeLimit).map(eventCard).join('') || '<p>Žádná položka neodpovídá zvoleným filtrům.</p>';
    $('#show-more').hidden = events.length <= programmeLimit;
  }
  function renderPerformers() {
    if (!$('#performer-list')) return;
    const query = searchKey(lineupState.search);
    $('#lineup-filter-reset').hidden = lineupState.category === 'all' && !lineupState.search;
    const people = data.performers.filter(person => (lineupState.category === 'all' || person.category === lineupState.category) && (!query || searchKey([person.name, person.role, person.country, person.category].join(' ')).includes(query)));
    const kindOf = category => ({ 'Hudba & Live Acts': 'music', 'Audiovizuální umění': 'av', 'Kreativní kód & Algorave': 'code', 'Zvukový hardware & Syntéza': 'hardware' }[category] || 'music');
    $('#performer-list').innerHTML = people.map((person, index) => `<article class="performer performer--${kindOf(person.category)}"><span class="number">${String(index + 1).padStart(2,'0')} · ${escape(person.category)}</span><div><h2>${escape(person.name)}</h2><p>${escape(person.role)} · ${escape(person.country)}</p></div><button class="mini-button profile" type="button" data-detail-person="${person.id}"><span aria-hidden="true">↗</span> Profil a vystoupení</button></article>`).join('') || '<p>Účinkující nebyl nalezen.</p>';
  }
  function renderStages() {
    if (!$('#stage-list')) return;
    $('#stage-list').innerHTML = data.stages.map((stage, index) => `<article class="stage"><p class="eyebrow">0${index + 1} · ${escape(stage.location)}</p><h3>${escape(stage.name)}</h3><p>${escape(stage.description)}</p><button class="mini-button profile" type="button" data-stage-filter="${stage.id}"><span aria-hidden="true">⌖</span> Program scény</button></article>`).join('');
  }
  function openDialog(eyebrow, title, html) {
    const dialog = $('#detail-dialog');
    $('#detail-eyebrow').textContent = eyebrow;
    $('#detail-title').textContent = title;
    $('#dialog-content').innerHTML = html;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $('#detail-title').focus({ preventScroll: true });
  }
  function eventDetail(id) {
    stopPreview();
    const event = data.schedule.find(item => item.id === id); if (!event) return;
    const person = eventPerformer(event), availability = event.capacity ? event.capacity - (reservations[id] || 0) : null;
    const isSaved = saved.has(event.id);
    const registration = event.type.includes('Workshop') ? `<form data-reservation="${id}"><h3>Rezervace workshopu</h3><p>${availability} volných míst z ${event.capacity}. Vezměte si vlastní sluchátka.</p><label>Jméno<input required name="name" autocomplete="name"></label><label>E-mail<input required type="email" name="email" autocomplete="email"></label><button class="button primary" ${availability < 1 ? 'disabled' : ''}><span aria-hidden="true">✓</span> ${availability < 1 ? 'Kapacita je naplněna' : 'Rezervovat místo'}</button></form>` : '';
    openDialog(`${displayDate(event.day)} · ${event.startTime} · ${stageById[event.stageId].name}`, event.title, `<p class="tags">${event.tags.map(escape).join(' · ')}</p><p>${escape(event.description)}</p><p><b>Účinkující:</b> <button class="text-button" data-detail-person="${person.id}">${escape(person.name)}</button></p><button class="button outline${isSaved ? ' is-saved' : ''}" type="button" data-save="${event.id}"><span aria-hidden="true">${isSaved ? '★' : '☆'}</span> ${isSaved ? 'Odebrat z Mého programu' : 'Přidat do Mého programu'}</button>${registration}`);
  }
  function paintSaveButton(button, isSaved) {
    if (button.closest('#saved-dialog')) return;
    if (button.classList.contains('mini-button')) {
      button.innerHTML = `<span aria-hidden="true">${isSaved ? '★' : '☆'}</span> ${isSaved ? 'Uloženo' : 'Uložit'}`;
      return;
    }
    button.classList.toggle('is-saved', isSaved);
    button.innerHTML = `<span aria-hidden="true">${isSaved ? '★' : '☆'}</span> ${isSaved ? 'Odebrat z Mého programu' : 'Přidat do Mého programu'}`;
  }
  function syncSaveButtons(id) {
    const isSaved = saved.has(id);
    $$(`[data-save="${id}"]`).forEach(button => paintSaveButton(button, isSaved));
  }
  function setPreviewButton(button, playing) {
    if (!button) return;
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-pressed', String(playing));
    button.innerHTML = playing ? '<span aria-hidden="true">■</span> Zastavit náhled' : '<span aria-hidden="true">▷</span> Poslechnout náhled';
  }
  function stopPreview() {
    if (!preview) return;
    clearTimeout(preview.timer);
    preview.oscillators.forEach(oscillator => { try { oscillator.stop(); } catch (error) { /* už skončil */ } });
    preview.context.close();
    const button = $(`[data-play="${preview.id}"]`);
    preview = null;
    setPreviewButton(button, false);
  }
  function playPreview(person) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return toast('Váš prohlížeč nepodporuje zvukový náhled.');
    const styles = {
      'Hudba & Live Acts': { wave: 'sawtooth', notes: [0, 7, 12, 7], step: .34, duration: .3, gain: .055, base: 110 },
      'Audiovizuální umění': { wave: 'triangle', notes: [0, 12, 19, 12], step: .42, duration: .38, gain: .06, base: 146 },
      'Kreativní kód & Algorave': { wave: 'square', notes: [0, 3, 7, 10, 7, 3], step: .22, duration: .18, gain: .032, base: 98 },
      'Zvukový hardware & Syntéza': { wave: 'sine', notes: [0, 5, 7, 12, 7], step: .36, duration: .32, gain: .075, base: 82 }
    };
    if (preview?.id === person.id) { stopPreview(); toast(`Náhled zastaven: ${person.name}`); return; }
    stopPreview();
    const style = styles[person.category] || styles['Hudba & Live Acts'];
    const variation = (Number(person.id.slice(-2)) || 1) % 6;
    const context = new AudioContext();
    const start = context.currentTime + .03;
    const oscillators = [];
    void context.resume();

    style.notes.forEach((note, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const time = start + index * style.step;
      const frequency = style.base * Math.pow(2, (note + variation) / 12);
      oscillator.type = style.wave;
      oscillator.frequency.setValueAtTime(frequency, time);
      gain.gain.setValueAtTime(.0001, time);
      gain.gain.exponentialRampToValueAtTime(style.gain, time + .025);
      gain.gain.exponentialRampToValueAtTime(.0001, time + style.duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(time);
      oscillator.stop(time + style.duration + .03);
      oscillators.push(oscillator);
    });
    const button = $(`[data-play="${person.id}"]`);
    setPreviewButton(button, true);
    const length = (style.notes.length * style.step + .08) * 1000;
    preview = { id: person.id, context, oscillators, timer: setTimeout(() => { if (preview?.id !== person.id) return; preview.context.close(); preview = null; setPreviewButton($(`[data-play="${person.id}"]`), false); }, length) };
    toast(`Přehrává se zvukový náhled: ${person.name}`);
  }
  function personDetail(id) {
    if (preview && preview.id !== id) stopPreview();
    const person = byId[id]; if (!person) return;
    const appearances = data.schedule.filter(event => event.performerIds.includes(id)).sort((a,b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
    const playing = preview?.id === person.id;
    openDialog(`${person.category} · ${person.country}`, person.name, `<p>${escape(person.bio)}</p><p><b>${escape(person.role)}</b></p><button class="button primary${playing ? ' is-playing' : ''}" type="button" data-play="${person.id}" aria-pressed="${playing}"><span aria-hidden="true">${playing ? '■' : '▷'}</span> ${playing ? 'Zastavit náhled' : 'Poslechnout náhled'}</button><h3>Vystoupení na festivalu</h3>${appearances.map(event => `<p><button class="text-button" data-detail-event="${event.id}"><span aria-hidden="true">→</span> ${displayDate(event.day)} · ${event.startTime} — ${escape(event.title)}</button></p>`).join('')}`);
  }
  function openSaved(removedIndex = -1) {
    const chosen = data.schedule.filter(event => saved.has(event.id)).sort((a,b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
    $('#saved-content').innerHTML = `${chosen.length ? chosen.map(event => `<article class="event"><div class="time">${event.startTime}<br>${displayDate(event.day)}</div><div><h3>${escape(event.title)}</h3><p>${escape(stageById[event.stageId].name)}</p></div><button class="mini-button remove" type="button" data-save="${event.id}"><span aria-hidden="true">×</span> Odebrat</button></article>`).join('') : '<p>Zatím tu nic není. Přidejte si vystoupení z programu.</p>'}`;
    const dialog = $('#saved-dialog');
    if (!dialog.open) dialog.showModal();
    const actions = $$('[data-save]', dialog);
    const next = actions[Math.min(removedIndex, actions.length - 1)];
    (next || $('#saved-title')).focus();
  }
  function toggleSaved(id) {
    saved.has(id) ? saved.delete(id) : saved.add(id);
    store();
    syncSaveButtons(id);
    if ($('#saved-dialog').open) {
      const index = $$('#saved-dialog [data-save]').findIndex(button => button.dataset.save === id);
      openSaved(index);
    }
    toast(saved.has(id) ? 'Přidáno do Mého programu.' : 'Odebráno z Mého programu.');
  }
  function closeMobileMenu() {
    const menu = $('#mobile-menu');
    const toggle = $('[data-toggle-mobile-menu]');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('button'); if (!target) return;
    if (target.dataset.toggleMobileMenu !== undefined) {
      const menu = $('#mobile-menu');
      const open = menu.classList.toggle('open');
      target.setAttribute('aria-expanded', String(open));
      return;
    }
    if (target.dataset.day !== undefined) { programmeState.day = target.dataset.day; programmeLimit = 9; $$('#day-filters .pill').forEach(button => button.classList.toggle('active', button === target)); renderProgramme(); }
    if (target.dataset.category !== undefined) { lineupState.category = target.dataset.category; $$('#category-filters .pill').forEach(button => button.classList.toggle('active', button === target)); renderPerformers(); }
    if (target.id === 'lineup-filter-reset') { lineupState.category = 'all'; lineupState.search = ''; $('#performer-search').value = ''; $$('#category-filters .pill').forEach(button => button.classList.toggle('active', button.dataset.category === 'all')); renderPerformers(); }
    if ((target.dataset.detailEvent || target.dataset.detailPerson) && !$('#detail-dialog').open) {
      target.focus({ preventScroll: true });
    }
    if (target.dataset.detailEvent) eventDetail(target.dataset.detailEvent);
    if (target.dataset.detailPerson) personDetail(target.dataset.detailPerson);
    if (target.dataset.save) toggleSaved(target.dataset.save);
    if (target.dataset.play) playPreview(byId[target.dataset.play]);
    if (target.dataset.stageFilter) { const stageFilter = $('#stage-filter'); if (!stageFilter) return; programmeState.stage = target.dataset.stageFilter; stageFilter.value = programmeState.stage; programmeLimit = 9; renderProgramme(); $('#program').scrollIntoView({behavior:'smooth'}); }
    if (target.matches('[data-open-saved]')) {
      const opener = target.closest('#mobile-menu') ? $('[data-toggle-mobile-menu]') : target;
      closeMobileMenu();
      opener.focus({ preventScroll: true });
      openSaved();
    }
    if (target.matches('[data-close-dialog]')) $('#detail-dialog').close();
    if (target.matches('[data-close-saved]')) $('#saved-dialog').close();
    if (target.id === 'show-more') { programmeLimit += 9; renderProgramme(); }
  });
  const stageFilter = $('#stage-filter');
  const typeFilter = $('#type-filter');
  const programmeSearch = $('#program-search');
  const performerSearch = $('#performer-search');
  const programmeFilters = $('#programme-filters');
  if (stageFilter) stageFilter.addEventListener('change', event => { programmeState.stage = event.target.value; programmeLimit = 9; renderProgramme(); });
  if (typeFilter) typeFilter.addEventListener('change', event => { programmeState.type = event.target.value; programmeLimit = 9; renderProgramme(); });
  if (programmeSearch) programmeSearch.addEventListener('input', event => { programmeState.search = event.target.value; programmeLimit = 9; renderProgramme(); });
  if (programmeFilters) programmeFilters.addEventListener('reset', event => {
    event.preventDefault();
    programmeState.day = 'all'; programmeState.stage = 'all'; programmeState.type = 'all'; programmeState.search = '';
    $('#stage-filter').value = 'all'; $('#type-filter').value = 'all'; $('#program-search').value = '';
    $$('#day-filters .pill').forEach(button => button.classList.toggle('active', button.dataset.day === 'all'));
    programmeLimit = 9;
    renderProgramme();
  });
  if (performerSearch) performerSearch.addEventListener('input', event => { lineupState.search = event.target.value; renderPerformers(); });
  $$('#mobile-menu a').forEach(link => link.addEventListener('click', closeMobileMenu));
  document.addEventListener('submit', event => { const form = event.target.closest('form[data-reservation]'); if (!form) return; event.preventDefault(); const id = form.dataset.reservation; reservations[id] = (reservations[id] || 0) + 1; saved.add(id); store(); syncSaveButtons(id); $('#detail-dialog').close(); toast('Rezervace potvrzena. Workshop je uložen v Mém programu.'); });
  const detailDialog = $('#detail-dialog');
  if (detailDialog) detailDialog.addEventListener('close', stopPreview);
  populateFilters(); renderProgramme(); renderPerformers(); renderStages(); updateSavedCount();
})();
