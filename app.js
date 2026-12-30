(() => {
  'use strict';

  // --- Constants ---
  const STORAGE_KEYS = {
    FAVORITES: 'metroalign_favorites',
    RECENTS: 'metroalign_recents',
    OVERRIDES: 'metroalign_overrides',
    SHOW_CARS: 'metroalign_show_cars',
    LANG: 'metroalign_lang',
    FLIPS: 'metroalign_flips',
  };

  const MAX_RECENTS = 6;

  const I18N = {
    en: {
      pageTitle: 'MetroAlign — Montréal Metro',
      pageDesc: 'Offline Montreal Metro platform alignment guide',
      subtitle: 'Montréal Metro Alignment',
      offline: 'Offline',
      langToggleLabel: 'FR',
      langToggleAria: 'Switch language to French',
      langToggleTitle: 'Switch to French',
      carsBtn: 'Cars',
      carsTitle: 'Show car range numbers',
      browseAria: 'Browse stations',
      searchPlaceholder: 'Search station or exit…',
      searchAria: 'Search station or exit',
      clearSearchAria: 'Clear search',
      lineFilterAria: 'Filter by metro line',
      lineAll: 'All',
      lineGreen: 'Green',
      lineOrange: 'Orange',
      lineYellow: 'Yellow',
      lineBlue: 'Blue',
      lineTitle: (label) => `${label} line`,
      pinnedAria: 'Pinned and recent stations',
      favorites: 'Favorites',
      recent: 'Recent',
      emptyTitle: 'No matching station found',
      emptySubtitle: 'Try another station name, exit, or clear the line filter.',
      resetFilters: 'Reset filters',
      detailAria: 'Station alignment details',
      backStations: 'Stations',
      toggleFavAria: 'Toggle favorite',
      addFavAria: (name) => `Add ${name} to favorites`,
      removeFavAria: (name) => `Remove ${name} from favorites`,
      selectLineAria: 'Select metro line',
      trainDirAria: 'Train direction',
      exitCount: (n) => (n === 1 ? '1 exit' : `${n} exits`),
      stationCountTotal: (total) => `${total} ${total === 1 ? 'station' : 'stations'}`,
      stationCountFiltered: (filtered, total) =>
        `${filtered} of ${total} ${total === 1 ? 'station' : 'stations'}`,
      zones: {
        front: 'Front',
        'front-mid': 'Fr-Mid',
        mid: 'Mid',
        'back-mid': 'Bk-Mid',
        back: 'Back',
      },
      exitTypes: {
        stairs: 'Stairs',
        escalator: 'Escalator',
        elevator: 'Elevator',
        transfer: 'Transfer',
      },
      frontDirLabel: (dir) => `◀ Front (${dir})`,
      frontDirLabelRight: (dir) => `Front (${dir}) ▶`,
      flipAria: 'Flip train direction',
      flipTitle: 'Flip train direction (left/right)',
      standAtAria: (zoneLabel) => `Stand at ${zoneLabel} of train`,
      edited: 'Edited',
      edit: 'Edit',
      close: 'Close',
      notePlaceholder: 'Add a personal note for this exit…',
      noteAria: (name) => `Personal note for ${name}`,
      zonePickerAria: 'Select train zone',
      save: 'Save',
      cancel: 'Cancel',
      reset: 'Reset',
      exitsEmpty: 'No exit alignment data for this direction.',
      loadErrorTitle: 'Unable to load station data',
      loadErrorBody:
        'Could not load stations.json. Please reload when online or serve over HTTP.',
      defaultExitName: 'Exit',
    },
    fr: {
      pageTitle: 'MetroAlign — Métro de Montréal',
      pageDesc: 'Guide hors ligne d’alignement des quais du métro de Montréal',
      subtitle: 'Alignement métro de Montréal',
      offline: 'Hors ligne',
      langToggleLabel: 'EN',
      langToggleAria: 'Passer la langue en anglais',
      langToggleTitle: 'Passer en anglais',
      carsBtn: 'Voit.',
      carsTitle: 'Afficher les numéros de voiture',
      browseAria: 'Parcourir les stations',
      searchPlaceholder: 'Rechercher une station ou sortie…',
      searchAria: 'Rechercher une station ou sortie',
      clearSearchAria: 'Effacer la recherche',
      lineFilterAria: 'Filtrer par ligne de métro',
      lineAll: 'Toutes',
      lineGreen: 'Verte',
      lineOrange: 'Orange',
      lineYellow: 'Jaune',
      lineBlue: 'Bleue',
      lineTitle: (label) => `Ligne ${label.toLowerCase()}`,
      pinnedAria: 'Stations favorites et récentes',
      favorites: 'Favoris',
      recent: 'Récents',
      emptyTitle: 'Aucune station trouvée',
      emptySubtitle:
        'Essayez un autre nom de station, une sortie ou effacez le filtre de ligne.',
      resetFilters: 'Réinitialiser les filtres',
      detailAria: 'Détails d’alignement de la station',
      backStations: 'Stations',
      toggleFavAria: 'Basculer le favori',
      addFavAria: (name) => `Ajouter ${name} aux favoris`,
      removeFavAria: (name) => `Retirer ${name} des favoris`,
      selectLineAria: 'Choisir la ligne de métro',
      trainDirAria: 'Direction du train',
      exitCount: (n) => (n === 1 ? '1 sortie' : `${n} sorties`),
      stationCountTotal: (total) => `${total} ${total === 1 ? 'station' : 'stations'}`,
      stationCountFiltered: (filtered, total) =>
        `${filtered} sur ${total} ${total === 1 ? 'station' : 'stations'}`,
      zones: {
        front: 'Avant',
        'front-mid': 'Av-Mil',
        mid: 'Milieu',
        'back-mid': 'Ar-Mil',
        back: 'Arrière',
      },
      exitTypes: {
        stairs: 'Escaliers',
        escalator: 'Escalier méc.',
        elevator: 'Ascenseur',
        transfer: 'Correspondance',
      },
      frontDirLabel: (dir) => `◀ Avant (${dir})`,
      frontDirLabelRight: (dir) => `Avant (${dir}) ▶`,
      flipAria: 'Inverser la direction du train',
      flipTitle: 'Inverser le sens du train (gauche/droite)',
      standAtAria: (zoneLabel) => `Placez-vous : ${zoneLabel} du train`,
      edited: 'Modifié',
      edit: 'Modifier',
      close: 'Fermer',
      notePlaceholder: 'Ajouter une note personnelle pour cette sortie…',
      noteAria: (name) => `Note personnelle pour ${name}`,
      zonePickerAria: 'Choisir la zone du train',
      save: 'Enregistrer',
      cancel: 'Annuler',
      reset: 'Réinitialiser',
      exitsEmpty: 'Aucune donnée d’alignement pour cette direction.',
      loadErrorTitle: 'Impossible de charger les données',
      loadErrorBody:
        'Impossible de charger stations.json. Veuillez recharger en ligne ou utiliser un serveur HTTP.',
      defaultExitName: 'Sortie',
    },
  };

  const LINE_ORDER = ['Green', 'Orange', 'Yellow', 'Blue'];

  const LINE_META = {
    Green: { color: '#00a651', ink: '#ffffff', cls: 'line-green', labelKey: 'lineGreen' },
    Orange: { color: '#f37021', ink: '#ffffff', cls: 'line-orange', labelKey: 'lineOrange' },
    Yellow: { color: '#ffd100', ink: '#111111', cls: 'line-yellow', labelKey: 'lineYellow' },
    Blue: { color: '#0082d6', ink: '#ffffff', cls: 'line-blue', labelKey: 'lineBlue' },
  };

  const LINE_ALIASES = {
    green: 'Green',
    verte: 'Green',
    vert: 'Green',
    '1': 'Green',
    orange: 'Orange',
    '2': 'Orange',
    yellow: 'Yellow',
    jaune: 'Yellow',
    '4': 'Yellow',
    blue: 'Blue',
    bleue: 'Blue',
    bleu: 'Blue',
    '5': 'Blue',
  };

  const ZONES = [
    { id: 'front', label: 'Front' },
    { id: 'front-mid', label: 'Fr-Mid' },
    { id: 'mid', label: 'Mid' },
    { id: 'back-mid', label: 'Bk-Mid' },
    { id: 'back', label: 'Back' },
  ];

  const VALID_ZONES = new Set(ZONES.map((z) => z.id));

  const EXIT_TYPE_LABELS = {
    stairs: 'Stairs',
    escalator: 'Escalator',
    elevator: 'Elevator',
    transfer: 'Transfer',
  };

  // --- State ---
  const state = {
    stations: [],
    stationsByName: new Map(),
    query: '',
    activeLine: 'all',
    favorites: [],
    recents: [],
    overrides: {},
    showCarRange: false,
    lang: 'en',
    flips: {},
    loadError: false,
    selectedStation: null,
    selectedLine: null,
    selectedDirection: null,
    editingExitKey: null,
  };

  function t() {
    return I18N[state.lang] || I18N.en;
  }

  function getLineLabel(line) {
    const meta = LINE_META[line] || LINE_META.Green;
    return t()[meta.labelKey];
  }

  function getZoneLabel(zoneId) {
    return t().zones[zoneId] || zoneId;
  }

  function getExitTypeLabel(type) {
    return t().exitTypes[type] || type;
  }

  function getExitName(exit) {
    if (state.lang === 'fr' && exit.name_fr) return exit.name_fr;
    return exit.name;
  }

  function formatCarRange(carRange) {
    if (!carRange) return '';
    if (state.lang !== 'fr') return carRange;
    return carRange
      .replace(/\bCars\b/gi, 'Voit.')
      .replace(/\bCar\b/gi, 'Voit.');
  }

  function readStorageLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.LANG);
      if (saved === 'en' || saved === 'fr') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  }

  function writeStorageLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {
      // Ignore storage errors
    }
  }

  function applyLanguage() {
    const dict = t();
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dict.pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key && typeof dict[key] === 'string') {
        node.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.getAttribute('data-i18n-placeholder');
      if (key && typeof dict[key] === 'string') {
        node.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((node) => {
      const key = node.getAttribute('data-i18n-aria-label');
      if (key && typeof dict[key] === 'string') {
        node.setAttribute('aria-label', dict[key]);
      }
    });

    if (dom.toggleLang) {
      dom.toggleLang.textContent = dict.langToggleLabel;
      dom.toggleLang.setAttribute('aria-label', dict.langToggleAria);
      dom.toggleLang.setAttribute('title', dict.langToggleTitle);
    }

    if (dom.toggleCarRange) {
      dom.toggleCarRange.setAttribute('title', dict.carsTitle);
    }

    if (dom.flipDirectionBtn) {
      dom.flipDirectionBtn.setAttribute('title', dict.flipTitle);
    }

    if (state.loadError) {
      if (dom.stationCount) dom.stationCount.textContent = dict.loadErrorTitle;
      if (dom.stationList) {
        dom.stationList.replaceChildren(
          el('p', {
            className: 'load-error',
            textContent: dict.loadErrorBody,
          })
        );
      }
      return;
    }

    if (state.stations.length > 0) {
      renderPinned();
      renderStationList();
      if (state.selectedStation) {
        renderDetailView();
      }
    }
  }

  // --- DOM Cache ---
  const dom = {};

  function cacheDom() {
    dom.offlineBadge = document.getElementById('offline-badge');
    dom.toggleLang = document.getElementById('toggle-lang');
    dom.toggleCarRange = document.getElementById('toggle-car-range');
    dom.searchInput = document.getElementById('search-input');
    dom.searchClear = document.getElementById('search-clear');
    dom.lineFilters = document.getElementById('line-filters');
    dom.pinnedSection = document.getElementById('pinned-section');
    dom.favoritesGroup = document.getElementById('favorites-group');
    dom.favoritesList = document.getElementById('favorites-list');
    dom.recentsGroup = document.getElementById('recents-group');
    dom.recentsList = document.getElementById('recents-list');
    dom.browseView = document.getElementById('browse-view');
    dom.stationCount = document.getElementById('station-count');
    dom.stationList = document.getElementById('station-list');
    dom.emptyState = document.getElementById('empty-state');
    dom.resetFiltersBtn = document.getElementById('reset-filters-btn');
    dom.detailView = document.getElementById('detail-view');
    dom.detailBackBtn = document.getElementById('detail-back-btn');
    dom.detailStationName = document.getElementById('detail-station-name');
    dom.detailFavoriteBtn = document.getElementById('detail-favorite-btn');
    dom.detailLineTabs = document.getElementById('detail-line-tabs');
    dom.directionToggle = document.getElementById('direction-toggle');
    dom.flipDirectionBtn = document.getElementById('flip-direction-btn');
    dom.exitsList = document.getElementById('exits-list');
  }

  // --- Safe Storage Helpers ---
  function readStorageJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorageJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }

  function readStorageBool(key, fallback = false) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      return raw === 'true' || raw === '1';
    } catch {
      return fallback;
    }
  }

  function writeStorageBool(key, value) {
    try {
      window.localStorage.setItem(key, value ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
  }

  // --- Normalization & DOM Helpers ---
  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function normalizeLine(rawLine) {
    const key = normalizeText(rawLine);
    return LINE_ALIASES[key] || (LINE_META[rawLine] ? rawLine : 'Green');
  }

  function normalizeZone(rawZone) {
    const key = normalizeText(rawZone).replace(/\s+/g, '-');
    return VALID_ZONES.has(key) ? key : 'mid';
  }

  function normalizeExitType(rawType) {
    const key = normalizeText(rawType);
    return EXIT_TYPE_LABELS[key] ? key : 'stairs';
  }

  function getOverrideKey(destination, line, direction, exitName) {
    return `${destination}|${line}|${direction}|${exitName}`;
  }

  function getFlipKey(destination, line, direction) {
    return `${destination}|${line}|${direction}`;
  }

  function isDirectionFlipped(destination, line, direction) {
    return Boolean(state.flips[getFlipKey(destination, line, direction)]);
  }

  function syncFlipButton() {
    if (!dom.flipDirectionBtn || !state.selectedStation) return;
    const flipped = isDirectionFlipped(
      state.selectedStation,
      state.selectedLine,
      state.selectedDirection
    );
    dom.flipDirectionBtn.classList.toggle('is-active', flipped);
    dom.flipDirectionBtn.setAttribute('aria-pressed', String(flipped));
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, val] of Object.entries(attrs)) {
        if (val === undefined || val === null || val === false) continue;
        if (key === 'className') {
          node.className = val;
        } else if (key === 'textContent') {
          node.textContent = val;
        } else if (key === 'hidden') {
          node.hidden = Boolean(val);
        } else if (key === 'dataset' && typeof val === 'object') {
          for (const [dKey, dVal] of Object.entries(val)) {
            if (dVal !== undefined && dVal !== null) {
              node.dataset[dKey] = String(dVal);
            }
          }
        } else if (key.startsWith('on') && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, String(val));
        }
      }
    }
    if (children !== undefined && children !== null) {
      const list = Array.isArray(children) ? children : [children];
      for (const child of list) {
        if (child === undefined || child === null || child === false) continue;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      }
    }
    return node;
  }

  function createStarSvg() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute(
      'd',
      'M12 3.5l2.65 5.37 5.93.86-4.29 4.18 1.01 5.9L12 17.02l-5.3 2.79 1.01-5.9-4.29-4.18 5.93-.86L12 3.5z'
    );
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  function createLineDot(line) {
    const meta = LINE_META[line] || LINE_META.Green;
    const label = t().lineTitle(getLineLabel(line));
    return el('span', {
      className: `line-dot ${meta.cls}`,
      title: label,
      'aria-label': label,
    });
  }

  // --- Data Processing ---
  function indexStations(rawRecords) {
    const map = new Map();

    for (const raw of rawRecords) {
      if (!raw || typeof raw !== 'object') continue;
      const destination = String(raw.destination || '').trim();
      if (!destination) continue;

      const line = normalizeLine(raw.line);
      const direction = String(raw.direction || '').trim();
      const exits = Array.isArray(raw.exits)
        ? raw.exits
            .filter((item) => item && typeof item === 'object')
            .map((item) => ({
              name: String(item.name || 'Exit').trim(),
              name_fr: String(item.name_fr || '').trim(),
              type: normalizeExitType(item.type),
              zone: normalizeZone(item.zone),
              car_range: String(item.car_range || '').trim(),
              landmark: String(item.landmark || '').trim(),
              note: String(item.note || '').trim(),
            }))
        : [];

      const record = { line, direction, destination, exits };

      let station = map.get(destination);
      if (!station) {
        station = {
          name: destination,
          normalizedName: normalizeText(destination),
          lines: [],
          records: [],
          recordsByLine: {},
          uniqueExitCount: 0,
          searchBase: '',
        };
        map.set(destination, station);
      }

      station.records.push(record);
      if (!station.recordsByLine[line]) {
        station.recordsByLine[line] = [];
        station.lines.push(line);
      }
      station.recordsByLine[line].push(record);
    }

    const stations = Array.from(map.values());

    for (const station of stations) {
      station.lines.sort((a, b) => LINE_ORDER.indexOf(a) - LINE_ORDER.indexOf(b));

      const uniqueExits = new Set();
      const searchParts = [station.name];

      for (const line of station.lines) {
        searchParts.push(line);
        if (line === 'Green') searchParts.push('verte');
        if (line === 'Yellow') searchParts.push('jaune');
        if (line === 'Blue') searchParts.push('bleue');
      }

      for (const rec of station.records) {
        searchParts.push(rec.direction);
        for (const exit of rec.exits) {
          uniqueExits.add(normalizeText(exit.name));
          searchParts.push(exit.name, exit.name_fr, exit.landmark, exit.note, exit.type);
        }
      }

      station.uniqueExitCount = uniqueExits.size;
      station.searchBase = normalizeText(searchParts.join(' '));
    }

    stations.sort((a, b) =>
      a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' })
    );

    state.stations = stations;
    state.stationsByName = map;
  }

  function getStationSearchText(station) {
    let extra = '';
    for (const rec of station.records) {
      for (const exit of rec.exits) {
        const key = getOverrideKey(rec.destination, rec.line, rec.direction, exit.name);
        const ov = state.overrides[key];
        if (ov && ov.note) {
          extra += ' ' + normalizeText(ov.note);
        }
      }
    }
    return extra ? station.searchBase + extra : station.searchBase;
  }

  // --- Favorites & Recents ---
  function isFavorite(stationName) {
    return state.favorites.includes(stationName);
  }

  function toggleFavorite(stationName) {
    const idx = state.favorites.indexOf(stationName);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
    } else {
      state.favorites.unshift(stationName);
    }
    writeStorageJSON(STORAGE_KEYS.FAVORITES, state.favorites);
    renderPinned();
    renderStationList();
    if (state.selectedStation === stationName) {
      updateDetailFavoriteButton();
    }
  }

  function recordRecent(stationName) {
    state.recents = [
      stationName,
      ...state.recents.filter((name) => name !== stationName),
    ].slice(0, MAX_RECENTS);
    writeStorageJSON(STORAGE_KEYS.RECENTS, state.recents);
    renderPinned();
  }

  // --- UI Status & Controls ---
  function updateOnlineStatus() {
    if (!dom.offlineBadge) return;
    dom.offlineBadge.hidden = navigator.onLine;
  }

  function applyCarRangePreference() {
    document.body.classList.toggle('show-car-range', state.showCarRange);
    if (dom.toggleCarRange) {
      dom.toggleCarRange.setAttribute('aria-pressed', String(state.showCarRange));
      dom.toggleCarRange.classList.toggle('is-active', state.showCarRange);
    }
  }

  function syncLineFilterButtons() {
    if (!dom.lineFilters) return;
    const pills = dom.lineFilters.querySelectorAll('.line-pill');
    pills.forEach((pill) => {
      const isActive = pill.dataset.line === state.activeLine;
      pill.classList.toggle('is-active', isActive);
      pill.setAttribute('aria-pressed', String(isActive));
    });
  }

  // --- Rendering: Pinned Favorites & Recents ---
  function renderPinChip(stationName, isFavChip) {
    const station = state.stationsByName.get(stationName);
    if (!station) return null;

    const dots = station.lines.map((line) => createLineDot(line));
    return el(
      'button',
      {
        type: 'button',
        className: isFavChip ? 'pin-chip pin-chip-fav' : 'pin-chip',
        onClick: () => openStation(station.name),
      },
      [
        el('span', { className: 'pin-chip-dots', 'aria-hidden': 'true' }, dots),
        el('span', { className: 'pin-chip-label', textContent: station.name }),
      ]
    );
  }

  function renderPinned() {
    if (!dom.pinnedSection) return;

    const validFavorites = state.favorites.filter((name) =>
      state.stationsByName.has(name)
    );
    const validRecents = state.recents.filter((name) =>
      state.stationsByName.has(name)
    );

    if (dom.favoritesList) {
      dom.favoritesList.replaceChildren(
        ...validFavorites.map((name) => renderPinChip(name, true)).filter(Boolean)
      );
    }
    if (dom.recentsList) {
      dom.recentsList.replaceChildren(
        ...validRecents.map((name) => renderPinChip(name, false)).filter(Boolean)
      );
    }

    const hasFavs = validFavorites.length > 0;
    const hasRecents = validRecents.length > 0;

    if (dom.favoritesGroup) dom.favoritesGroup.hidden = !hasFavs;
    if (dom.recentsGroup) dom.recentsGroup.hidden = !hasRecents;
    dom.pinnedSection.hidden = !hasFavs && !hasRecents;
  }

  // --- Rendering: Browse Station List ---
  function getFilteredStations() {
    const tokens = normalizeText(state.query).split(/\s+/).filter(Boolean);

    const matched = state.stations.filter((station) => {
      if (state.activeLine !== 'all' && !station.lines.includes(state.activeLine)) {
        return false;
      }
      if (tokens.length === 0) return true;
      const haystack = getStationSearchText(station);
      return tokens.every((tok) => haystack.includes(tok));
    });

    if (tokens.length > 0) {
      const fullQuery = tokens.join(' ');
      matched.sort((a, b) => {
        const aStarts = a.normalizedName.startsWith(fullQuery) ? 0 : 1;
        const bStarts = b.normalizedName.startsWith(fullQuery) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
        const aHasName = a.normalizedName.includes(fullQuery) ? 0 : 1;
        const bHasName = b.normalizedName.includes(fullQuery) ? 0 : 1;
        if (aHasName !== bHasName) return aHasName - bHasName;
        return a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' });
      });
    }

    return matched;
  }

  function renderStationCard(station) {
    const dict = t();
    const fav = isFavorite(station.name);
    const exitLabel = dict.exitCount(station.uniqueExitCount);

    const favBtn = el(
      'button',
      {
        type: 'button',
        className: fav ? 'fav-btn is-active' : 'fav-btn',
        'aria-label': fav
          ? dict.removeFavAria(station.name)
          : dict.addFavAria(station.name),
        'aria-pressed': String(fav),
        onClick: (event) => {
          event.stopPropagation();
          toggleFavorite(station.name);
        },
      },
      [createStarSvg()]
    );

    const cardMain = el(
      'button',
      {
        type: 'button',
        className: 'station-card-main',
        onClick: () => openStation(station.name),
      },
      [
        el('div', { className: 'station-card-top' }, [
          el(
            'span',
            { className: 'station-lines', 'aria-hidden': 'true' },
            station.lines.map((line) => createLineDot(line))
          ),
          el('span', { className: 'station-name', textContent: station.name }),
        ]),
        el('span', { className: 'station-meta', textContent: exitLabel }),
      ]
    );

    return el('div', { className: 'station-card', role: 'listitem' }, [
      cardMain,
      favBtn,
    ]);
  }

  function renderStationList() {
    if (!dom.stationList) return;

    const filtered = getFilteredStations();
    const total = state.stations.length;

    if (dom.stationCount) {
      const dict = t();
      if (state.query || state.activeLine !== 'all') {
        dom.stationCount.textContent = dict.stationCountFiltered(filtered.length, total);
      } else {
        dom.stationCount.textContent = dict.stationCountTotal(total);
      }
    }

    if (filtered.length === 0) {
      dom.stationList.replaceChildren();
      if (dom.emptyState) dom.emptyState.hidden = false;
      return;
    }

    if (dom.emptyState) dom.emptyState.hidden = true;

    const fragment = document.createDocumentFragment();
    for (const station of filtered) {
      fragment.appendChild(renderStationCard(station));
    }
    dom.stationList.replaceChildren(fragment);
  }

  // --- Rendering: Station Detail View ---
  function openStation(stationName) {
    const station = state.stationsByName.get(stationName);
    if (!station) return;

    state.selectedStation = station.name;
    state.editingExitKey = null;

    if (state.activeLine !== 'all' && station.lines.includes(state.activeLine)) {
      state.selectedLine = state.activeLine;
    } else {
      state.selectedLine = station.lines[0];
    }

    const lineRecords = station.recordsByLine[state.selectedLine] || [];
    state.selectedDirection = lineRecords[0] ? lineRecords[0].direction : null;

    recordRecent(station.name);

    if (dom.browseView) dom.browseView.hidden = true;
    if (dom.detailView) dom.detailView.hidden = false;

    renderDetailView();

    try {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
  }

  function closeDetailView() {
    state.selectedStation = null;
    state.selectedLine = null;
    state.selectedDirection = null;
    state.editingExitKey = null;

    if (dom.detailView) dom.detailView.hidden = true;
    if (dom.browseView) dom.browseView.hidden = false;
    renderPinned();
  }

  function updateDetailFavoriteButton() {
    if (!dom.detailFavoriteBtn || !state.selectedStation) return;
    const dict = t();
    const fav = isFavorite(state.selectedStation);
    dom.detailFavoriteBtn.classList.toggle('is-active', fav);
    dom.detailFavoriteBtn.setAttribute('aria-pressed', String(fav));
    dom.detailFavoriteBtn.setAttribute(
      'aria-label',
      fav
        ? dict.removeFavAria(state.selectedStation)
        : dict.addFavAria(state.selectedStation)
    );
  }

  function applyActiveLineTheme(line) {
    if (!dom.detailView) return;
    const meta = LINE_META[line] || LINE_META.Green;
    dom.detailView.style.setProperty('--active-line-color', meta.color);
    dom.detailView.style.setProperty('--active-line-ink', meta.ink);
    dom.detailView.dataset.line = line;
  }

  function renderDetailView() {
    const station = state.stationsByName.get(state.selectedStation);
    if (!station) return;

    if (dom.detailStationName) {
      dom.detailStationName.textContent = station.name;
    }

    updateDetailFavoriteButton();
    applyActiveLineTheme(state.selectedLine);
    renderLineTabs(station);
    renderDirectionToggle(station);
    syncFlipButton();
    renderExits(station);
  }

  function renderLineTabs(station) {
    if (!dom.detailLineTabs) return;

    if (station.lines.length <= 1) {
      dom.detailLineTabs.hidden = true;
      dom.detailLineTabs.replaceChildren();
      return;
    }

    dom.detailLineTabs.hidden = false;
    const tabs = station.lines.map((line) => {
      const meta = LINE_META[line] || LINE_META.Green;
      const isActive = line === state.selectedLine;
      const btn = el(
        'button',
        {
          type: 'button',
          role: 'tab',
          className: isActive ? 'line-tab is-active' : 'line-tab',
          dataset: { line },
          'aria-selected': String(isActive),
          onClick: () => {
            if (state.selectedLine === line) return;
            state.selectedLine = line;
            const recs = station.recordsByLine[line] || [];
            state.selectedDirection = recs[0] ? recs[0].direction : null;
            state.editingExitKey = null;
            renderDetailView();
          },
        },
        [createLineDot(line), el('span', { textContent: getLineLabel(line) })]
      );
      btn.style.setProperty('--tab-line-color', meta.color);
      btn.style.setProperty('--tab-line-ink', meta.ink);
      return btn;
    });

    dom.detailLineTabs.replaceChildren(...tabs);
  }

  function renderDirectionToggle(station) {
    if (!dom.directionToggle) return;

    const records = station.recordsByLine[state.selectedLine] || [];
    const buttons = records.map((rec) => {
      const isActive = rec.direction === state.selectedDirection;
      return el('button', {
        type: 'button',
        className: isActive ? 'dir-btn is-active' : 'dir-btn',
        'aria-pressed': String(isActive),
        textContent: `→ ${rec.direction}`,
        onClick: () => {
          if (state.selectedDirection === rec.direction) return;
          state.selectedDirection = rec.direction;
          state.editingExitKey = null;
          renderDirectionToggle(station);
          syncFlipButton();
          renderExits(station);
        },
      });
    });

    dom.directionToggle.replaceChildren(...buttons);
  }

  function getResolvedExit(record, exit) {
    const key = getOverrideKey(
      record.destination,
      record.line,
      record.direction,
      exit.name
    );
    const override = state.overrides[key];
    const zone =
      override && VALID_ZONES.has(override.zone) ? override.zone : exit.zone;
    const note =
      override && typeof override.note === 'string' ? override.note : exit.note;
    const isCustomized = Boolean(
      override && (zone !== exit.zone || note !== exit.note)
    );
    return { key, zone, note, isCustomized };
  }

  function saveExitOverride(key, exit, newZone, newNote) {
    const cleanZone = VALID_ZONES.has(newZone) ? newZone : exit.zone;
    const cleanNote = String(newNote || '').trim();

    if (cleanZone === exit.zone && cleanNote === exit.note) {
      delete state.overrides[key];
    } else {
      state.overrides[key] = { zone: cleanZone, note: cleanNote };
    }

    writeStorageJSON(STORAGE_KEYS.OVERRIDES, state.overrides);
    state.editingExitKey = null;

    const station = state.stationsByName.get(state.selectedStation);
    if (station) renderExits(station);
  }

  function resetExitOverride(key) {
    if (Object.prototype.hasOwnProperty.call(state.overrides, key)) {
      delete state.overrides[key];
      writeStorageJSON(STORAGE_KEYS.OVERRIDES, state.overrides);
    }
    state.editingExitKey = null;

    const station = state.stationsByName.get(state.selectedStation);
    if (station) renderExits(station);
  }

  function renderExitCard(record, exit) {
    const dict = t();
    const { key, zone, note, isCustomized } = getResolvedExit(record, exit);
    const isEditing = state.editingExitKey === key;

    // Header row
    const badges = [
      el('span', {
        className: `exit-type-badge type-${exit.type}`,
        dataset: { type: exit.type },
        textContent: getExitTypeLabel(exit.type),
      }),
    ];

    if (isCustomized) {
      badges.push(
        el('span', {
          className: 'custom-badge',
          textContent: dict.edited,
        })
      );
    }

    const editBtn = el('button', {
      type: 'button',
      className: isEditing ? 'edit-exit-btn is-active' : 'edit-exit-btn',
      'aria-expanded': String(isEditing),
      textContent: isEditing ? dict.close : dict.edit,
      onClick: () => {
        state.editingExitKey = isEditing ? null : key;
        const station = state.stationsByName.get(state.selectedStation);
        if (station) renderExits(station);
      },
    });

    const exitDisplayName = getExitName(exit);

    const header = el('div', { className: 'exit-card-header' }, [
      el('div', { className: 'exit-title-group' }, [
        el('h3', { className: 'exit-name', textContent: exitDisplayName }),
        el('div', { className: 'exit-badges' }, badges),
      ]),
      editBtn,
    ]);

    // 5-Zone Train Bar (default: LTR — train moves left → right, matching side platforms)
    const flipped = isDirectionFlipped(
      record.destination,
      record.line,
      record.direction
    );
    const orderedZones = flipped ? ZONES : [...ZONES].reverse();

    const trainMetaChildren = [
      el('span', {
        className: 'train-dir-label',
        textContent: flipped
          ? dict.frontDirLabel(record.direction)
          : dict.frontDirLabelRight(record.direction),
      }),
    ];

    if (exit.car_range) {
      trainMetaChildren.push(
        el('span', {
          className: 'car-range-pill',
          textContent: formatCarRange(exit.car_range),
        })
      );
    }

    const trainZones = el(
      'div',
      {
        className: 'train-zones',
        role: 'img',
        'aria-label': dict.standAtAria(getZoneLabel(zone)),
      },
      orderedZones.map((z) =>
        el('div', {
          className: z.id === zone ? 'zone-seg is-target' : 'zone-seg',
          dataset: { zone: z.id },
          textContent: getZoneLabel(z.id),
        })
      )
    );

    const trainBar = el('div', { className: flipped ? 'train-bar is-rtl' : 'train-bar is-ltr' }, [
      el('div', { className: 'train-bar-meta' }, trainMetaChildren),
      trainZones,
    ]);

    const cardChildren = [header, trainBar];

    if (exit.landmark) {
      cardChildren.push(
        el('div', {
          className: 'exit-landmark',
          textContent: exit.landmark,
        })
      );
    }

    if (note) {
      cardChildren.push(
        el('p', {
          className: 'exit-note',
          textContent: note,
        })
      );
    }

    // Inline edit panel
    let draftZone = zone;
    const noteInput = el('textarea', {
      className: 'edit-note-input',
      rows: '2',
      placeholder: dict.notePlaceholder,
      'aria-label': dict.noteAria(exitDisplayName),
    });
    noteInput.value = note;

    const zoneButtons = [];
    const zonePicker = el(
      'div',
      { className: 'zone-picker', role: 'group', 'aria-label': dict.zonePickerAria },
      ZONES.map((z) => {
        const zBtn = el('button', {
          type: 'button',
          className: z.id === draftZone ? 'zone-pick-btn is-selected' : 'zone-pick-btn',
          dataset: { zone: z.id },
          'aria-pressed': String(z.id === draftZone),
          textContent: getZoneLabel(z.id),
          onClick: () => {
            draftZone = z.id;
            for (const btn of zoneButtons) {
              const selected = btn.dataset.zone === draftZone;
              btn.classList.toggle('is-selected', selected);
              btn.setAttribute('aria-pressed', String(selected));
            }
          },
        });
        zoneButtons.push(zBtn);
        return zBtn;
      })
    );

    const editActions = el('div', { className: 'edit-actions' }, [
      el('button', {
        type: 'button',
        className: 'save-edit-btn',
        textContent: dict.save,
        onClick: () => saveExitOverride(key, exit, draftZone, noteInput.value),
      }),
      el('button', {
        type: 'button',
        className: 'cancel-edit-btn',
        textContent: dict.cancel,
        onClick: () => {
          state.editingExitKey = null;
          const station = state.stationsByName.get(state.selectedStation);
          if (station) renderExits(station);
        },
      }),
      el('button', {
        type: 'button',
        className: 'reset-edit-btn',
        textContent: dict.reset,
        hidden: !isCustomized,
        onClick: () => resetExitOverride(key),
      }),
    ]);

    const editPanel = el(
      'div',
      { className: 'exit-edit-panel', hidden: !isEditing },
      [zonePicker, noteInput, editActions]
    );

    cardChildren.push(editPanel);

    return el(
      'article',
      { className: isCustomized ? 'exit-card is-customized' : 'exit-card' },
      cardChildren
    );
  }

  function renderExits(station) {
    if (!dom.exitsList) return;

    const records = station.recordsByLine[state.selectedLine] || [];
    const activeRecord =
      records.find((r) => r.direction === state.selectedDirection) || records[0];

    if (!activeRecord || activeRecord.exits.length === 0) {
      dom.exitsList.replaceChildren(
        el('p', {
          className: 'exits-empty',
          textContent: t().exitsEmpty,
        })
      );
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const exit of activeRecord.exits) {
      fragment.appendChild(renderExitCard(activeRecord, exit));
    }
    dom.exitsList.replaceChildren(fragment);
  }

  // --- Event Binding ---
  function bindEvents() {
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    if (dom.toggleLang) {
      dom.toggleLang.addEventListener('click', () => {
        state.lang = state.lang === 'en' ? 'fr' : 'en';
        writeStorageLang(state.lang);
        applyLanguage();
      });
    }

    if (dom.toggleCarRange) {
      dom.toggleCarRange.addEventListener('click', () => {
        state.showCarRange = !state.showCarRange;
        writeStorageBool(STORAGE_KEYS.SHOW_CARS, state.showCarRange);
        applyCarRangePreference();
      });
    }

    if (dom.searchInput) {
      dom.searchInput.addEventListener('input', () => {
        state.query = dom.searchInput.value;
        if (dom.searchClear) {
          dom.searchClear.hidden = state.query.length === 0;
        }
        if (state.selectedStation) {
          closeDetailView();
        }
        renderStationList();
      });

      dom.searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && state.query) {
          state.query = '';
          dom.searchInput.value = '';
          if (dom.searchClear) dom.searchClear.hidden = true;
          renderStationList();
        }
      });
    }

    if (dom.searchClear) {
      dom.searchClear.addEventListener('click', () => {
        state.query = '';
        if (dom.searchInput) {
          dom.searchInput.value = '';
          dom.searchInput.focus();
        }
        dom.searchClear.hidden = true;
        renderStationList();
      });
    }

    if (dom.lineFilters) {
      dom.lineFilters.addEventListener('click', (event) => {
        const pill = event.target.closest('.line-pill');
        if (!pill || !pill.dataset.line) return;
        state.activeLine = pill.dataset.line;
        syncLineFilterButtons();
        if (state.selectedStation) {
          closeDetailView();
        }
        renderStationList();
      });
    }

    if (dom.resetFiltersBtn) {
      dom.resetFiltersBtn.addEventListener('click', () => {
        state.query = '';
        state.activeLine = 'all';
        if (dom.searchInput) dom.searchInput.value = '';
        if (dom.searchClear) dom.searchClear.hidden = true;
        syncLineFilterButtons();
        renderStationList();
      });
    }

    if (dom.detailBackBtn) {
      dom.detailBackBtn.addEventListener('click', closeDetailView);
    }

    if (dom.detailFavoriteBtn) {
      dom.detailFavoriteBtn.addEventListener('click', () => {
        if (state.selectedStation) {
          toggleFavorite(state.selectedStation);
        }
      });
    }

    if (dom.flipDirectionBtn) {
      dom.flipDirectionBtn.addEventListener('click', () => {
        if (!state.selectedStation || !state.selectedLine || !state.selectedDirection) return;
        const key = getFlipKey(
          state.selectedStation,
          state.selectedLine,
          state.selectedDirection
        );
        if (state.flips[key]) {
          delete state.flips[key];
        } else {
          state.flips[key] = true;
        }
        writeStorageJSON(STORAGE_KEYS.FLIPS, state.flips);
        syncFlipButton();
        const station = state.stationsByName.get(state.selectedStation);
        if (station) renderExits(station);
      });
    }
  }

  // --- Service Worker Registration ---
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      let hadController = Boolean(navigator.serviceWorker.controller);
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || refreshing) {
          hadController = true;
          return;
        }
        refreshing = true;
        window.location.reload();
      });

      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // Registration may fail on file:// or non-HTTPS origins; app still works
        });
      });
    }
  }

  // --- Init ---
  async function init() {
    cacheDom();

    const storedFavs = readStorageJSON(STORAGE_KEYS.FAVORITES, []);
    state.favorites = Array.isArray(storedFavs) ? storedFavs : [];

    const storedRecents = readStorageJSON(STORAGE_KEYS.RECENTS, []);
    state.recents = Array.isArray(storedRecents)
      ? storedRecents.slice(0, MAX_RECENTS)
      : [];

    const storedOverrides = readStorageJSON(STORAGE_KEYS.OVERRIDES, {});
    state.overrides =
      storedOverrides && typeof storedOverrides === 'object' && !Array.isArray(storedOverrides)
        ? storedOverrides
        : {};

    const storedFlips = readStorageJSON(STORAGE_KEYS.FLIPS, {});
    state.flips =
      storedFlips && typeof storedFlips === 'object' && !Array.isArray(storedFlips)
        ? storedFlips
        : {};

    state.showCarRange = readStorageBool(STORAGE_KEYS.SHOW_CARS, false);
    state.lang = readStorageLang();

    updateOnlineStatus();
    applyCarRangePreference();
    applyLanguage();
    syncLineFilterButtons();
    bindEvents();
    registerServiceWorker();

    try {
      const response = await fetch('./stations.json');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Invalid stations.json format');
      }
      state.loadError = false;
      indexStations(data);
      renderPinned();
      renderStationList();
    } catch {
      state.loadError = true;
      const dict = t();
      if (dom.stationCount) {
        dom.stationCount.textContent = dict.loadErrorTitle;
      }
      if (dom.stationList) {
        dom.stationList.replaceChildren(
          el('p', {
            className: 'load-error',
            textContent: dict.loadErrorBody,
          })
        );
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
