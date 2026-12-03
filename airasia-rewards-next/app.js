/* ==========================================================================
   AirAsia Rewards — Reward Flight Map (Clean Avios-Inspired Product Logic)
   ========================================================================== */
(function () {
  'use strict';

  const rawData = window.AIRASIA_REWARDS_DATA || { airports: {}, routes: [] };
  const AIRPORTS = rawData.airports;
  const ALL_ROUTES = rawData.routes;

  const TIERS = [
    { id: 0, label: '0', range: '0 pts', color: '#0D9488', max: 0 },
    { id: 1, label: '1k – 2.5k', range: '1,000 – 2,500 pts', color: '#2563EB', max: 2500 },
    { id: 2, label: '3.2k – 5.8k', range: '3,200 – 5,800 pts', color: '#D97706', max: 5800 },
    { id: 3, label: '6.3k – 16.8k', range: '6,300 – 16,800 pts', color: '#E81932', max: 16800 },
    { id: 4, label: '21k+', range: '21,000 – 56,300 pts', color: '#4338CA', max: Infinity },
  ];

  const REGIONS = [
    'All',
    'Domestic',
    'Southeast Asia',
    'East Asia',
    'South Asia',
    'Australia',
    'Central Asia',
    'West Asia',
    'Middle East',
  ];

  const POINT_STEPS = Array.from(new Set(ALL_ROUTES.map((r) => r.points))).sort((a, b) => a - b);
  const MAX_POINTS = POINT_STEPS[POINT_STEPS.length - 1] || 56300;

  // Build Origin Hubs
  const hubMap = new Map();
  ALL_ROUTES.forEach((r) => {
    if (!hubMap.has(r.origin)) {
      hubMap.set(r.origin, {
        name: r.origin,
        code: r.originCode,
        country: r.originCountryGroup,
        dests: new Set(),
      });
    }
    hubMap.get(r.origin).dests.add(r.destination);
  });

  const ORIGIN_HUBS = Array.from(hubMap.values()).sort(
    (a, b) => b.dests.size - a.dests.size || a.name.localeCompare(b.name)
  );
  const ORIGIN_SET = new Set(ORIGIN_HUBS.map((h) => h.name));

  const state = {
    view: 'map',
    origin: 'ALL',
    maxPoints: MAX_POINTS,
    region: 'All',
    pointsback: false,
    search: '',
    sortBy: 'pts-asc',
    enabledTiers: new Set([0, 1, 2, 3, 4]),
    selectedCity: null,
    alwaysShowTags: false,
    tableRegion: 'All',
    tableSearch: '',
    walletBalance: 12500,
  };

  function effectivePoints(rawPts) {
    return state.pointsback ? Math.round(rawPts * 0.5) : rawPts;
  }

  function getTier(pts) {
    for (let i = 0; i < TIERS.length; i++) {
      if (pts <= TIERS[i].max) return TIERS[i];
    }
    return TIERS[TIERS.length - 1];
  }

  function fmt(pts) {
    return Number(pts).toLocaleString('en-US');
  }

  function fmtShort(pts) {
    if (pts === 0) return '0';
    if (pts >= 1000) {
      const k = pts / 1000;
      return (Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1).replace(/\.0$/, '')) + 'k';
    }
    return String(pts);
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getDestinations(ignoreTierFilter) {
    const byDest = new Map();

    for (let i = 0; i < ALL_ROUTES.length; i++) {
      const r = ALL_ROUTES[i];
      if (state.origin !== 'ALL' && r.origin !== state.origin) continue;
      if (state.region !== 'All' && r.region !== state.region) continue;

      const pts = effectivePoints(r.points);
      let item = byDest.get(r.destination);
      if (!item) {
        const ap = AIRPORTS[r.destination];
        if (!ap) continue;
        item = {
          city: r.destination,
          code: ap.code,
          lat: ap.lat,
          lng: ap.lng,
          country: ap.country,
          minPoints: pts,
          rawMinPoints: r.points,
          bestOrigin: r.origin,
          bestOriginCode: r.originCode,
          routesCount: 0,
        };
        byDest.set(r.destination, item);
      }
      item.routesCount += 1;
      if (pts < item.minPoints) {
        item.minPoints = pts;
        item.rawMinPoints = r.points;
        item.bestOrigin = r.origin;
        item.bestOriginCode = r.originCode;
      }
    }

    const q = state.search.trim().toLowerCase();
    const out = [];

    byDest.forEach((d) => {
      if (d.minPoints > state.maxPoints) return;
      if (q) {
        const hay = `${d.city} ${d.code} ${d.country}`.toLowerCase();
        if (!hay.includes(q)) return;
      }
      d.tier = getTier(d.minPoints);
      if (!ignoreTierFilter && !state.enabledTiers.has(d.tier.id)) return;
      out.push(d);
    });

    out.sort((a, b) => {
      if (state.sortBy === 'pts-asc') return a.minPoints - b.minPoints || a.city.localeCompare(b.city);
      if (state.sortBy === 'pts-desc') return b.minPoints - a.minPoints || a.city.localeCompare(b.city);
      return a.city.localeCompare(b.city);
    });

    return out;
  }

  function getRoutesForCity(city) {
    const seen = new Map();
    ALL_ROUTES.forEach((r) => {
      if (r.destination !== city) return;
      const existing = seen.get(r.origin);
      if (!existing || r.points < existing.points) {
        seen.set(r.origin, r);
      }
    });
    return Array.from(seen.values()).sort(
      (a, b) => a.points - b.points || a.origin.localeCompare(b.origin)
    );
  }

  function curvedArc(p1, p2) {
    const lat1 = p1[0], lng1 = p1[1];
    const lat2 = p2[0], lng2 = p2[1];
    const dLat = lat2 - lat1;
    const dLng = lng2 - lng1;
    const dist = Math.sqrt(dLat * dLat + dLng * dLng);
    if (dist < 0.01) return [p1, p2];

    const midLat = (lat1 + lat2) / 2;
    const midLng = (lng1 + lng2) / 2;
    const offset = Math.min(dist * 0.14, 5.5);
    const ctrlLat = midLat + (dLng / dist) * offset;
    const ctrlLng = midLng - (dLat / dist) * offset;

    const pts = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const u = 1 - t;
      pts.push([
        u * u * lat1 + 2 * u * t * ctrlLat + t * t * lat2,
        u * u * lng1 + 2 * u * t * ctrlLng + t * t * lng2,
      ]);
    }
    return pts;
  }

  // DOM References
  const els = {
    brandHomeLink: document.getElementById('brandHomeLink'),
    navMapViewBtn: document.getElementById('navMapViewBtn'),
    navTableViewBtn: document.getElementById('navTableViewBtn'),
    mapWorkspace: document.getElementById('mapWorkspace'),
    tableWorkspace: document.getElementById('tableWorkspace'),
    originSelect: document.getElementById('originSelect'),
    pointsSlider: document.getElementById('pointsSlider'),
    pointsReadout: document.getElementById('pointsReadout'),
    regionSelect: document.getElementById('regionSelect'),
    pointsbackToggle: document.getElementById('pointsbackToggle'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    resultsCount: document.getElementById('resultsCount'),
    resetBtn: document.getElementById('resetBtn'),
    sortSelect: document.getElementById('sortSelect'),
    destList: document.getElementById('destList'),
    legendBar: document.getElementById('legendBar'),
    toggleLabelsBtn: document.getElementById('toggleLabelsBtn'),
    resetViewBtn: document.getElementById('resetViewBtn'),
    detailCard: document.getElementById('detailCard'),
    detailCloseBtn: document.getElementById('detailCloseBtn'),
    detailCountry: document.getElementById('detailCountry'),
    detailCity: document.getElementById('detailCity'),
    detailCode: document.getElementById('detailCode'),
    detailFareKicker: document.getElementById('detailFareKicker'),
    detailTierDot: document.getElementById('detailTierDot'),
    detailPointsFigure: document.getElementById('detailPointsFigure'),
    detailTaxesNote: document.getElementById('detailTaxesNote'),
    detailRoutesHeading: document.getElementById('detailRoutesHeading'),
    detailRoutesList: document.getElementById('detailRoutesList'),
    detailOriginSwitchBtn: document.getElementById('detailOriginSwitchBtn'),
    mobileFilterTrigger: document.getElementById('mobileFilterTrigger'),
    mobileOriginSummary: document.getElementById('mobileOriginSummary'),
    mobileBudgetSummary: document.getElementById('mobileBudgetSummary'),
    mobileToggleListBtn: document.getElementById('mobileToggleListBtn'),
    closeMobileFiltersBtn: document.getElementById('closeMobileFiltersBtn'),
    applyMobileFiltersBtn: document.getElementById('applyMobileFiltersBtn'),
    openInfoBtn: document.getElementById('openInfoBtn'),
    closeInfoBtn: document.getElementById('closeInfoBtn'),
    infoDrawerBackdrop: document.getElementById('infoDrawerBackdrop'),
    tableRegionTabs: document.getElementById('tableRegionTabs'),
    tableSearchInput: document.getElementById('tableSearchInput'),
    routesTableBody: document.getElementById('routesTableBody'),
    tableSummaryText: document.getElementById('tableSummaryText'),
    headerWalletBtn: document.getElementById('headerWalletBtn'),
    headerWalletPts: document.getElementById('headerWalletPts'),
    headerBookBtn: document.getElementById('headerBookBtn'),
    detailBookBtn: document.getElementById('detailBookBtn'),
    directoryBookBtn: document.getElementById('directoryBookBtn'),
    drawerBookBtn: document.getElementById('drawerBookBtn'),
    bookingBackdrop: document.getElementById('bookingBackdrop'),
    closeBookingBtn: document.getElementById('closeBookingBtn'),
    checkoutStepLabel: document.getElementById('checkoutStepLabel'),
    checkoutRouteStrip: document.getElementById('checkoutRouteStrip'),
    ckOriginCode: document.getElementById('ckOriginCode'),
    ckOriginCity: document.getElementById('ckOriginCity'),
    ckDestCode: document.getElementById('ckDestCode'),
    ckDestCity: document.getElementById('ckDestCity'),
    ckOriginSelect: document.getElementById('ckOriginSelect'),
    paxMinusBtn: document.getElementById('paxMinusBtn'),
    paxPlusBtn: document.getElementById('paxPlusBtn'),
    paxCountText: document.getElementById('paxCountText'),
    ckFormView: document.getElementById('ckFormView'),
    ckConfirmView: document.getElementById('ckConfirmView'),
    ckDateGrid: document.getElementById('ckDateGrid'),
    ckFlightSelect: document.getElementById('ckFlightSelect'),
    ckBaseLabel: document.getElementById('ckBaseLabel'),
    ckBasePts: document.getElementById('ckBasePts'),
    ckTaxesLabel: document.getElementById('ckTaxesLabel'),
    ckTaxesPts: document.getElementById('ckTaxesPts'),
    ckTotalPts: document.getElementById('ckTotalPts'),
    ckWalletBalanceText: document.getElementById('ckWalletBalanceText'),
    ckMeterWallet: document.getElementById('ckMeterWallet'),
    ckMeterTopup: document.getElementById('ckMeterTopup'),
    ckUsingPtsText: document.getElementById('ckUsingPtsText'),
    ckShortfallLegend: document.getElementById('ckShortfallLegend'),
    ckShortfallLegendPts: document.getElementById('ckShortfallLegendPts'),
    ckUseSliderWrap: document.getElementById('ckUseSliderWrap'),
    ckUsePtsSlider: document.getElementById('ckUsePtsSlider'),
    ckFullCoveredBox: document.getElementById('ckFullCoveredBox'),
    ckRemainingAfterText: document.getElementById('ckRemainingAfterText'),
    ckTopupModule: document.getElementById('ckTopupModule'),
    ckCalcTopupPts: document.getElementById('ckCalcTopupPts'),
    ckCalcTopupCash: document.getElementById('ckCalcTopupCash'),
    ckCashEarnPts: document.getElementById('ckCashEarnPts'),
    earnTagCard: document.getElementById('earnTagCard'),
    earnTagBnpl: document.getElementById('earnTagBnpl'),
    earnTagFpx: document.getElementById('earnTagFpx'),
    bnplInstallmentText: document.getElementById('bnplInstallmentText'),
    confirmPaymentBtn: document.getElementById('confirmPaymentBtn'),
    confirmPaymentBtnText: document.getElementById('confirmPaymentBtnText'),
    ckConfirmPnr: document.getElementById('ckConfirmPnr'),
    ckConfirmSub: document.getElementById('ckConfirmSub'),
    ckLedgerRows: document.getElementById('ckLedgerRows'),
    bookReturnBtn: document.getElementById('bookReturnBtn'),
    doneBookingBtn: document.getElementById('doneBookingBtn'),
  };

  // Map Setup
  let map = null;
  let pinsLayer = null;
  let arcsLayer = null;
  let originLayer = null;
  const markerMap = new Map();

  function initMap() {
    if (!window.L) return;

    map = L.map('reward-map', {
      center: [12.0, 108.0],
      zoom: 4,
      minZoom: 2,
      maxZoom: 12,
      zoomControl: false,
      worldCopyJump: true,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 16,
      }
    ).addTo(map);

    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 16,
        opacity: 0.72,
      }
    ).addTo(map);

    arcsLayer = L.layerGroup().addTo(map);
    originLayer = L.layerGroup().addTo(map);
    pinsLayer = L.layerGroup().addTo(map);

    map.on('zoomend', () => {
      renderMap(getDestinations(false), false);
    });
  }

  function initControls() {
    // Origin Dropdown
    const byGroup = new Map();
    ORIGIN_HUBS.forEach((h) => {
      if (!byGroup.has(h.country)) byGroup.set(h.country, []);
      byGroup.get(h.country).push(h);
    });

    let html = `<option value="ALL">All departure airports (129)</option>`;
    byGroup.forEach((hubs, country) => {
      html += `<optgroup label="${esc(country)}">`;
      hubs.forEach((h) => {
        html += `<option value="${esc(h.name)}">${esc(h.name)} (${esc(h.code)})</option>`;
      });
      html += `</optgroup>`;
    });
    els.originSelect.innerHTML = html;

    els.originSelect.addEventListener('change', (e) => {
      state.origin = e.target.value;
      refresh(true);
    });

    // Slider
    els.pointsSlider.min = '0';
    els.pointsSlider.max = String(POINT_STEPS.length - 1);
    els.pointsSlider.value = String(POINT_STEPS.length - 1);
    els.pointsSlider.addEventListener('input', () => {
      state.maxPoints = POINT_STEPS[Number(els.pointsSlider.value)];
      updateSliderText();
      refresh(false);
    });
    updateSliderText();

    // Region Select
    els.regionSelect.innerHTML = REGIONS.map(
      (r) => `<option value="${esc(r)}">${r === 'All' ? 'All regions' : esc(r)}</option>`
    ).join('');
    els.regionSelect.addEventListener('change', (e) => {
      state.region = e.target.value;
      refresh(true);
    });

    // 50% Pointsback Toggle
    els.pointsbackToggle.addEventListener('change', (e) => {
      state.pointsback = e.target.checked;
      refresh(false);
      if (state.selectedCity) openCityDetail(state.selectedCity, false);
    });

    // Search & Sort
    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      els.clearSearchBtn.style.display = state.search ? 'inline-flex' : 'none';
      refresh(false);
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.search = '';
      els.searchInput.value = '';
      els.clearSearchBtn.style.display = 'none';
      refresh(false);
    });

    els.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      refresh(false);
    });

    els.resetBtn.addEventListener('click', resetAll);

    // Map Top-Right Utilities
    els.toggleLabelsBtn.addEventListener('click', () => {
      state.alwaysShowTags = !state.alwaysShowTags;
      els.toggleLabelsBtn.classList.toggle('active', state.alwaysShowTags);
      els.toggleLabelsBtn.textContent = state.alwaysShowTags ? 'Hide point tags' : 'Show point tags';
      renderMap(getDestinations(false), false);
    });

    els.resetViewBtn.addEventListener('click', () => {
      renderMap(getDestinations(false), true);
    });

    // View Switcher (Map vs Directory Table)
    els.navMapViewBtn.addEventListener('click', () => switchView('map'));
    els.navTableViewBtn.addEventListener('click', () => switchView('table'));
    els.brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('map');
    });

    // Info Drawer
    els.openInfoBtn.addEventListener('click', () => {
      els.infoDrawerBackdrop.hidden = false;
    });
    els.closeInfoBtn.addEventListener('click', () => {
      els.infoDrawerBackdrop.hidden = true;
    });
    els.infoDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === els.infoDrawerBackdrop) els.infoDrawerBackdrop.hidden = true;
    });

    // Mobile Sheet Controls
    els.mobileFilterTrigger.addEventListener('click', () => {
      els.mapWorkspace.classList.remove('mobile-list-open');
      els.mapWorkspace.classList.toggle('mobile-filters-open');
    });
    els.mobileToggleListBtn.addEventListener('click', () => {
      els.mapWorkspace.classList.remove('mobile-filters-open');
      els.mapWorkspace.classList.toggle('mobile-list-open');
    });
    els.closeMobileFiltersBtn.addEventListener('click', () => {
      els.mapWorkspace.classList.remove('mobile-filters-open', 'mobile-list-open');
    });
    els.applyMobileFiltersBtn.addEventListener('click', () => {
      els.mapWorkspace.classList.remove('mobile-filters-open');
    });
  }

  function switchView(mode) {
    state.view = mode;
    const isMap = mode === 'map';
    els.mapWorkspace.hidden = !isMap;
    els.tableWorkspace.hidden = isMap;
    els.navMapViewBtn.classList.toggle('active', isMap);
    els.navTableViewBtn.classList.toggle('active', !isMap);
    els.navMapViewBtn.setAttribute('aria-selected', String(isMap));
    els.navTableViewBtn.setAttribute('aria-selected', String(!isMap));
    if (isMap && map) {
      setTimeout(() => map.invalidateSize(), 40);
    } else if (!isMap) {
      renderDirectoryTable();
    }
  }

  function updateSliderText() {
    if (state.maxPoints >= MAX_POINTS) {
      els.pointsReadout.textContent = 'No limit';
    } else if (state.maxPoints === 0) {
      els.pointsReadout.textContent = '0 pts only';
    } else {
      els.pointsReadout.textContent = `Up to ${fmt(state.maxPoints)} pts`;
    }
  }

  function renderLegendBar() {
    els.legendBar.innerHTML = TIERS.map((t) => {
      const on = state.enabledTiers.has(t.id);
      return `
        <button type="button" class="key-btn${on ? '' : ' off'}" data-tier="${t.id}" title="${esc(t.range)}">
          <span class="key-dot" style="background:${t.color}"></span>
          <span>${esc(t.label)}</span>
        </button>
      `;
    }).join('');
  }

  els.legendBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.key-btn');
    if (!btn) return;
    const id = Number(btn.dataset.tier);
    if (state.enabledTiers.has(id)) {
      state.enabledTiers.delete(id);
      if (state.enabledTiers.size === 0) TIERS.forEach((t) => state.enabledTiers.add(t.id));
    } else {
      state.enabledTiers.add(id);
    }
    refresh(false);
  });

  function renderList(destinations) {
    const isFiltered =
      state.origin !== 'ALL' ||
      state.maxPoints < MAX_POINTS ||
      state.region !== 'All' ||
      state.pointsback ||
      state.search.trim() !== '' ||
      state.enabledTiers.size < TIERS.length;

    els.resultsCount.textContent = `${destinations.length} destination${destinations.length === 1 ? '' : 's'}`;
    els.mobileToggleListBtn.textContent = `List (${destinations.length})`;
    els.mobileOriginSummary.textContent =
      state.origin === 'ALL' ? 'All departure airports' : `From ${state.origin}`;
    els.mobileBudgetSummary.textContent =
      state.maxPoints >= MAX_POINTS ? 'Any points' : `Up to ${fmt(state.maxPoints)} pts`;
    els.resetBtn.classList.toggle('visible', isFiltered);

    if (destinations.length === 0) {
      els.destList.innerHTML = `<div class="empty-box">No destinations match your filters.</div>`;
      return;
    }

    els.destList.innerHTML = destinations
      .map((d) => {
        const active = state.selectedCity === d.city;
        const sub =
          state.origin === 'ALL'
            ? `${d.country} · from ${d.bestOriginCode}`
            : d.country;
        return `
          <div class="dest-row${active ? ' active' : ''}" data-city="${esc(d.city)}">
            <div class="dest-left">
              <span class="tier-dot" style="background:${d.tier.color}"></span>
              <div class="dest-info">
                <div class="dest-city-line">
                  <span class="dest-city">${esc(d.city)}</span>
                  <span class="dest-iata">${esc(d.code)}</span>
                </div>
                <div class="dest-meta">${esc(sub)}</div>
              </div>
            </div>
            <div class="dest-right">
              <span class="dest-pts-from">from</span>
              <span class="dest-pts-val">${fmt(d.minPoints)} pts</span>
            </div>
          </div>
        `;
      })
      .join('');
  }

  els.destList.addEventListener('click', (e) => {
    const row = e.target.closest('.dest-row');
    if (!row) return;
    els.mapWorkspace.classList.remove('mobile-list-open');
    openCityDetail(row.dataset.city, true);
  });

  els.destList.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.dest-row');
    const city = row ? row.dataset.city : null;
    markerMap.forEach((m, c) => {
      const el = m.getElement();
      if (el && el.firstElementChild) {
        el.firstElementChild.classList.toggle('is-active', c === city || c === state.selectedCity);
      }
    });
  });

  els.destList.addEventListener('mouseleave', () => {
    markerMap.forEach((m, c) => {
      const el = m.getElement();
      if (el && el.firstElementChild) {
        el.firstElementChild.classList.toggle('is-active', c === state.selectedCity);
      }
    });
  });

  function renderMap(destinations, fitView) {
    if (!map) return;

    pinsLayer.clearLayers();
    originLayer.clearLayers();
    arcsLayer.clearLayers();
    markerMap.clear();

    const zoom = map.getZoom();
    const showTags = state.alwaysShowTags || zoom >= 6;
    const bounds = [];

    if (state.origin !== 'ALL' && AIRPORTS[state.origin]) {
      const oAp = AIRPORTS[state.origin];
      bounds.push([oAp.lat, oAp.lng]);
      const oIcon = L.divIcon({
        className: 'pin-wrap',
        html: `<div class="origin-hub-pin"><span class="origin-hub-ring"></span><span>${esc(oAp.code)}</span></div>`,
        iconSize: [0, 0],
      });
      L.marker([oAp.lat, oAp.lng], { icon: oIcon, zIndexOffset: 1200 })
        .bindTooltip(`Departing: ${state.origin} (${oAp.code})`, {
          className: 'clean-tip',
          direction: 'top',
          offset: [0, -12],
        })
        .addTo(originLayer);

      // Subtle flight arcs from chosen origin
      destinations.forEach((d) => {
        const sel = state.selectedCity === d.city;
        L.polyline(curvedArc([oAp.lat, oAp.lng], [d.lat, d.lng]), {
          color: sel ? d.tier.color : '#9096A0',
          weight: sel ? 2.4 : 1,
          opacity: sel ? 0.9 : 0.25,
          dashArray: sel ? null : '3 5',
          interactive: false,
        }).addTo(arcsLayer);
      });
    } else if (state.selectedCity && AIRPORTS[state.selectedCity]) {
      const dAp = AIRPORTS[state.selectedCity];
      getRoutesForCity(state.selectedCity).forEach((r) => {
        const oAp = AIRPORTS[r.origin];
        if (!oAp) return;
        const t = getTier(effectivePoints(r.points));
        L.polyline(curvedArc([oAp.lat, oAp.lng], [dAp.lat, dAp.lng]), {
          color: t.color,
          weight: 2,
          opacity: 0.75,
          dashArray: '4 5',
          interactive: false,
        }).addTo(arcsLayer);
      });
    }

    destinations.forEach((d) => {
      bounds.push([d.lat, d.lng]);
      const isSel = state.selectedCity === d.city;
      const useTag = showTags || isSel;
      const label = zoom >= 7 || isSel ? `${esc(d.code)} · ${fmtShort(d.minPoints)}` : fmtShort(d.minPoints);

      const pinHtml = useTag
        ? `<div class="pin-tag${isSel ? ' is-active' : ''}" style="--pin-c:${d.tier.color}"><span class="pin-tag-dot"></span><span>${label}</span></div>`
        : `<div class="pin-dot${isSel ? ' is-active' : ''}" style="--pin-c:${d.tier.color}"></div>`;

      const marker = L.marker([d.lat, d.lng], {
        icon: L.divIcon({ className: 'pin-wrap', html: pinHtml, iconSize: [0, 0] }),
        zIndexOffset: isSel ? 1000 : 400 - d.tier.id * 40,
      });

      marker.bindTooltip(
        `<strong>${esc(d.city)} (${esc(d.code)})</strong> · From ${fmt(d.minPoints)} pts`,
        { className: 'clean-tip', direction: 'top', offset: [0, -10] }
      );

      marker.on('click', () => openCityDetail(d.city, false));
      marker.addTo(pinsLayer);
      markerMap.set(d.city, marker);
    });

    if (fitView && bounds.length > 0) {
      const leftPad = window.innerWidth > 1024 ? 410 : 36;
      if (bounds.length === 1) {
        map.flyTo(bounds[0], 6, { duration: 0.55 });
      } else {
        map.flyToBounds(bounds, {
          paddingTopLeft: [leftPad, 44],
          paddingBottomRight: [44, 68],
          maxZoom: 7,
          duration: 0.6,
        });
      }
    }
  }

  function openCityDetail(city, panToPin) {
    state.selectedCity = city;
    const ap = AIRPORTS[city];
    if (!ap) return;

    const routes = getRoutesForCity(city);
    if (!routes.length) return;

    const primary =
      state.origin !== 'ALL'
        ? routes.find((r) => r.origin === state.origin) || routes[0]
        : routes[0];

    const pts = effectivePoints(primary.points);
    const tier = getTier(pts);

    els.detailCountry.textContent = ap.country;
    els.detailCity.textContent = city;
    els.detailCode.textContent = ap.code;

    els.detailFareKicker.textContent =
      state.pointsback
        ? `Net points from ${primary.origin} (after 50% Pointsback)`
        : `One-way base fare from ${primary.origin} (${primary.originCode})`;

    els.detailTierDot.style.background = tier.color;
    els.detailPointsFigure.textContent = `${fmt(pts)} points`;
    els.detailTaxesNote.textContent =
      '+ taxes, fees and carrier charges · 60-day advance booking';

    els.detailRoutesHeading.textContent = `Available departure airports (${routes.length})`;
    els.detailRoutesList.innerHTML = routes
      .map((r) => {
        const rPts = effectivePoints(r.points);
        const rTier = getTier(rPts);
        const isCurrent = state.origin === r.origin;
        return `
          <div class="detail-route-row${isCurrent ? ' selected' : ''}" data-origin="${esc(r.origin)}">
            <span class="detail-route-origin">${esc(r.origin)}<span>${esc(r.originCode)}</span></span>
            <span class="detail-route-pts">
              <span class="key-dot" style="background:${rTier.color}"></span>
              <span>${fmt(rPts)} pts</span>
            </span>
          </div>
        `;
      })
      .join('');

    if (ORIGIN_SET.has(city) && state.origin !== city) {
      els.detailOriginSwitchBtn.style.display = 'block';
      els.detailOriginSwitchBtn.textContent = `Explore routes departing from ${city}`;
      els.detailOriginSwitchBtn.onclick = () => {
        state.selectedCity = null;
        els.detailCard.classList.remove('open');
        state.origin = city;
        els.originSelect.value = city;
        refresh(true);
      };
    } else {
      els.detailOriginSwitchBtn.style.display = 'none';
    }

    els.detailCard.classList.add('open');

    els.destList.querySelectorAll('.dest-row').forEach((row) => {
      row.classList.toggle('active', row.dataset.city === city);
    });

    renderMap(getDestinations(false), false);

    if (map && panToPin) {
      map.flyTo([ap.lat, ap.lng], Math.max(map.getZoom(), 5), { duration: 0.5 });
    }
  }

  els.detailCloseBtn.addEventListener('click', () => {
    state.selectedCity = null;
    els.detailCard.classList.remove('open');
    els.destList.querySelectorAll('.dest-row.active').forEach((r) => r.classList.remove('active'));
    renderMap(getDestinations(false), false);
  });

  els.detailRoutesList.addEventListener('click', (e) => {
    const row = e.target.closest('.detail-route-row');
    if (!row) return;
    const orig = row.dataset.origin;
    const city = state.selectedCity;
    state.origin = orig;
    els.originSelect.value = orig;
    refresh(false);
    if (city) openCityDetail(city, true);
  });

  function resetAll() {
    state.origin = 'ALL';
    state.maxPoints = MAX_POINTS;
    state.region = 'All';
    state.pointsback = false;
    state.search = '';
    state.sortBy = 'pts-asc';
    state.enabledTiers = new Set([0, 1, 2, 3, 4]);
    state.selectedCity = null;

    els.originSelect.value = 'ALL';
    els.pointsSlider.value = String(POINT_STEPS.length - 1);
    els.regionSelect.value = 'All';
    els.pointsbackToggle.checked = false;
    els.searchInput.value = '';
    els.clearSearchBtn.style.display = 'none';
    els.sortSelect.value = 'pts-asc';
    els.detailCard.classList.remove('open');

    updateSliderText();
    refresh(true);
  }

  // Directory Table View
  function initDirectoryTable() {
    els.tableRegionTabs.innerHTML = REGIONS.map(
      (r) =>
        `<button type="button" class="dir-tab${r === state.tableRegion ? ' active' : ''}" data-region="${esc(r)}">${r === 'All' ? 'All regions' : esc(r)}</button>`
    ).join('');

    els.tableRegionTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.dir-tab');
      if (!btn) return;
      state.tableRegion = btn.dataset.region;
      els.tableRegionTabs.querySelectorAll('.dir-tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.region === state.tableRegion);
      });
      renderDirectoryTable();
    });

    els.tableSearchInput.addEventListener('input', (e) => {
      state.tableSearch = e.target.value;
      renderDirectoryTable();
    });

    els.routesTableBody.addEventListener('click', (e) => {
      const bookLink = e.target.closest('[data-book-row]');
      const tr = e.target.closest('tr[data-origin][data-dest]');
      if (!tr) return;
      if (bookLink) {
        e.stopPropagation();
        openBookingModal(tr.dataset.origin, tr.dataset.dest);
        return;
      }
      state.origin = tr.dataset.origin;
      els.originSelect.value = state.origin;
      switchView('map');
      refresh(false);
      openCityDetail(tr.dataset.dest, true);
    });
  }

  function renderDirectoryTable() {
    const q = state.tableSearch.trim().toLowerCase();
    const rows = ALL_ROUTES.filter((r) => {
      if (state.tableRegion !== 'All' && r.region !== state.tableRegion) return false;
      if (q) {
        const dc = AIRPORTS[r.destination] ? AIRPORTS[r.destination].country : '';
        const hay = `${r.region} ${r.origin} ${r.originCode} ${r.destination} ${r.destCode} ${dc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    els.tableSummaryText.textContent = `${rows.length} one-way routes shown across ${REGIONS.length - 1} regions. Click any route to inspect on the map or book directly with points.`;

    els.routesTableBody.innerHTML = rows
      .map((r) => {
        const pts = effectivePoints(r.points);
        const tier = getTier(pts);
        const dc = AIRPORTS[r.destination] ? AIRPORTS[r.destination].country : '';
        return `
          <tr data-origin="${esc(r.origin)}" data-dest="${esc(r.destination)}">
            <td style="color:#686D76;">${esc(r.region)}</td>
            <td><strong>${esc(r.origin)}</strong> <span style="color:#9096A0;">${esc(r.originCode)}</span></td>
            <td><strong>${esc(r.destination)}</strong> <span style="color:#9096A0;">${esc(r.destCode)} · ${esc(dc)}</span></td>
            <td class="num-col">
              <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
                <span class="key-dot" style="background:${tier.color}"></span>
                <span>${fmt(pts)} pts</span>
              </span>
            </td>
            <td class="action-col"><span class="table-map-link" data-book-row="1">Book →</span></td>
          </tr>
        `;
      })
      .join('');
  }

  /* ==========================================================================
     Streamlined Single-View Points Checkout & Instant Top-Up Flow
     ========================================================================== */
  const booking = {
    origin: 'Kuala Lumpur',
    dest: 'Bali',
    region: 'Southeast Asia',
    basePointsPerPax: 4800,
    dateOffsetIndex: 0,
    dateSurcharge: 0,
    flightIndex: 0,
    pax: 1,
    pointsFromWallet: 12500,
    payMethod: 'card',
    earnRatePerMyr: 6, // AirAsia Visa = 6 pts/MYR, BNPL = 3 pts/MYR, FPX = 2 pts/MYR
    dates: [],
    flights: [],
  };

  function getTaxesInPoints(region) {
    if (region === 'Domestic') return 6600;
    if (region === 'Southeast Asia') return 11500;
    if (region === 'East Asia' || region === 'South Asia') return 16500;
    return 22000;
  }

  function buildAdvanceDates(basePts) {
    const start = new Date();
    start.setDate(start.getDate() + 62);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const deltas = [0, 0, 800, 0, 1500];
    const out = [];
    for (let i = 0; i < 5; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      out.push({
        shortLabel: `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`,
        fullLabel: `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`,
        delta: deltas[i],
        pts: basePts + deltas[i],
      });
    }
    return out;
  }

  function buildFlightOptions(originCode, destCode, region) {
    const carrier =
      region === 'Australia' || region === 'Central Asia' || region === 'West Asia' || region === 'Middle East'
        ? 'D7'
        : originCode === 'DMK' || originCode === 'BKK' || originCode === 'CNX' || originCode === 'HKT'
        ? 'FD'
        : originCode === 'CGK' || originCode === 'DPS'
        ? 'QZ'
        : originCode === 'MNL' || originCode === 'CEB'
        ? 'Z2'
        : 'AK';
    const seed = (originCode.charCodeAt(0) * 7 + destCode.charCodeAt(1) * 13) % 700 + 110;
    return [
      { code: `${carrier} ${seed}`, dep: '08:35', arr: '11:40' },
      { code: `${carrier} ${seed + 4}`, dep: '15:20', arr: '18:25' },
      { code: `${carrier} ${seed + 8}`, dep: '20:45', arr: '23:50' },
    ];
  }

  function updateHeaderWalletDisplay() {
    els.headerWalletPts.textContent = `${fmt(state.walletBalance)} pts`;
    document.querySelectorAll('.ck-bal-chip').forEach((chip) => {
      chip.classList.toggle('active', Number(chip.dataset.setBal) === state.walletBalance);
    });
  }

  function resolveRoutePair(preferredOrigin, preferredDest) {
    let dest = preferredDest || state.selectedCity;
    if (!dest) {
      if (state.origin !== 'ALL') {
        const firstFromOrigin = ALL_ROUTES.find((r) => r.origin === state.origin);
        dest = firstFromOrigin ? firstFromOrigin.destination : 'Bali';
      } else {
        dest = 'Bali';
      }
    }
    const routesForDest = getRoutesForCity(dest);
    if (!routesForDest.length) return ALL_ROUTES[0];
    const wantOrigin = preferredOrigin && preferredOrigin !== 'ALL' ? preferredOrigin : state.origin;
    return routesForDest.find((r) => r.origin === wantOrigin) || routesForDest[0];
  }

  function openBookingModal(preferredOrigin, preferredDest) {
    els.infoDrawerBackdrop.hidden = true;
    const route = resolveRoutePair(preferredOrigin, preferredDest);
    if (!route) return;

    booking.dest = route.destination;
    booking.origin = route.origin;
    booking.region = route.region;
    booking.basePointsPerPax = route.points;
    booking.dateOffsetIndex = 0;
    booking.dateSurcharge = 0;
    booking.flightIndex = 0;
    booking.pax = 1;

    const routesToDest = getRoutesForCity(booking.dest);
    els.ckOriginSelect.innerHTML = routesToDest
      .map(
        (r) =>
          `<option value="${esc(r.origin)}"${r.origin === booking.origin ? ' selected' : ''}>From ${esc(r.origin)} (${esc(r.originCode)})</option>`
      )
      .join('');

    els.ckFormView.hidden = false;
    els.ckConfirmView.hidden = true;
    els.checkoutRouteStrip.hidden = false;
    els.checkoutStepLabel.textContent = 'Points checkout';

    hydrateBookingRoute(true);
    els.bookingBackdrop.hidden = false;
  }

  function hydrateBookingRoute(resetSlider) {
    const oAp = AIRPORTS[booking.origin] || { code: 'KUL' };
    const dAp = AIRPORTS[booking.dest] || { code: 'DPS' };

    els.ckOriginCode.textContent = oAp.code;
    els.ckOriginCity.textContent = booking.origin;
    els.ckDestCode.textContent = dAp.code;
    els.ckDestCity.textContent = booking.dest;
    els.paxCountText.textContent = String(booking.pax);

    booking.dates = buildAdvanceDates(booking.basePointsPerPax);
    booking.flights = buildFlightOptions(oAp.code, dAp.code, booking.region);
    booking.dateSurcharge = booking.dates[booking.dateOffsetIndex]?.delta || 0;

    renderBookingDates();
    renderFlightSelect();
    syncCheckoutTotals(resetSlider);
  }

  function renderBookingDates() {
    els.ckDateGrid.innerHTML = booking.dates
      .map(
        (d, idx) => `
        <button type="button" class="ck-date-btn${idx === booking.dateOffsetIndex ? ' selected' : ''}" data-date-idx="${idx}">
          <span class="ck-date-day">${esc(d.shortLabel)}</span>
          <span class="ck-date-pts">${fmt(d.pts)} pts</span>
        </button>
      `
      )
      .join('');
  }

  function renderFlightSelect() {
    els.ckFlightSelect.innerHTML = booking.flights
      .map(
        (f, idx) =>
          `<option value="${idx}"${idx === booking.flightIndex ? ' selected' : ''}>${esc(f.code)} · ${esc(f.dep)} – ${esc(f.arr)} Direct</option>`
      )
      .join('');
  }

  function computeBookingTotals() {
    const baseTotal = (booking.basePointsPerPax + booking.dateSurcharge) * booking.pax;
    const taxesTotal = getTaxesInPoints(booking.region) * booking.pax;
    const allInTotal = baseTotal + taxesTotal;
    return { baseTotal, taxesTotal, allInTotal };
  }

  function syncCheckoutTotals(resetToMaxWallet) {
    const { baseTotal, taxesTotal, allInTotal } = computeBookingTotals();
    const guestWord = booking.pax === 1 ? '1 guest' : `${booking.pax} guests`;

    els.ckBaseLabel.textContent = `Base fare (${guestWord})`;
    els.ckBasePts.textContent = `${fmt(baseTotal)} pts`;
    els.ckTaxesLabel.textContent = `Taxes & fees (${guestWord}, in points)`;
    els.ckTaxesPts.textContent = `${fmt(taxesTotal)} pts`;
    els.ckTotalPts.textContent = `${fmt(allInTotal)} pts`;

    const maxUsable = Math.min(state.walletBalance, allInTotal);
    const minUsable = Math.min(500, maxUsable);

    els.ckUsePtsSlider.min = String(minUsable);
    els.ckUsePtsSlider.max = String(maxUsable);
    els.ckUsePtsSlider.step = '100';

    if (resetToMaxWallet || booking.pointsFromWallet > maxUsable || booking.pointsFromWallet < minUsable) {
      booking.pointsFromWallet = Math.max(minUsable, Math.round(maxUsable * 0.5));
    }
    els.ckUsePtsSlider.value = String(booking.pointsFromWallet);

    renderPaymentBreakdown(allInTotal);
  }

  function renderPaymentBreakdown(allInTotal) {
    const used = booking.pointsFromWallet;
    const shortfall = Math.max(0, allInTotal - used);
    const cashMyrNum = shortfall / 100;
    const cashMyr = cashMyrNum.toFixed(2);
    const monthlyBnpl = (cashMyrNum / 3).toFixed(2);

    const walletPct = allInTotal > 0 ? Math.min(100, (used / allInTotal) * 100) : 100;
    els.ckWalletBalanceText.textContent = `${fmt(state.walletBalance)} pts`;
    els.ckMeterWallet.style.width = `${walletPct}%`;
    els.ckMeterWallet.style.background = shortfall === 0 ? '#0D9488' : '#111315';
    els.ckMeterTopup.style.width = `${Math.max(0, 100 - walletPct)}%`;
    els.ckUsingPtsText.textContent = `${fmt(used)} pts`;

    // Live points earned on the cash portion for each payment method
    const ptsCard = Math.round(cashMyrNum * 6);
    const ptsBnpl = Math.round(cashMyrNum * 3);
    const ptsFpx = Math.round(cashMyrNum * 2);
    const activeEarnedPts = Math.round(cashMyrNum * booking.earnRatePerMyr);

    els.earnTagCard.textContent = `+${fmt(ptsCard)} pts`;
    els.earnTagBnpl.textContent = `+${fmt(ptsBnpl)} pts`;
    els.earnTagFpx.textContent = `+${fmt(ptsFpx)} pts`;
    els.bnplInstallmentText.textContent = `3 × MYR ${monthlyBnpl} (0%)`;

    if (shortfall === 0) {
      els.ckShortfallLegend.hidden = true;
      els.ckFullCoveredBox.hidden = false;
      els.ckTopupModule.hidden = true;
      els.ckRemainingAfterText.textContent = `Covered in full by your balance · ${fmt(state.walletBalance - used)} pts remaining`;
      els.confirmPaymentBtnText.textContent = `Redeem ${fmt(allInTotal)} pts & book`;
    } else {
      els.ckShortfallLegend.hidden = false;
      els.ckShortfallLegendPts.textContent = `+${fmt(shortfall)} pts`;
      els.ckFullCoveredBox.hidden = true;
      els.ckTopupModule.hidden = false;

      els.ckCalcTopupPts.textContent = `${fmt(shortfall)} pts`;
      els.ckCalcTopupCash.textContent = `MYR ${cashMyr}`;
      els.ckCashEarnPts.textContent = `+${fmt(activeEarnedPts)} pts`;

      if (booking.payMethod === 'bnpl') {
        els.confirmPaymentBtnText.textContent = `Pay MYR ${monthlyBnpl}/mo (BNPL) & book`;
      } else {
        els.confirmPaymentBtnText.textContent = `Top up MYR ${cashMyr} & book`;
      }
    }

    updateHeaderWalletDisplay();
  }

  function completePointsBooking() {
    const { allInTotal } = computeBookingTotals();
    const used = booking.pointsFromWallet;
    const shortfall = Math.max(0, allInTotal - used);
    const cashMyrNum = shortfall / 100;
    const cashMyr = cashMyrNum.toFixed(2);
    const earnedOnCash = shortfall > 0 ? Math.round(cashMyrNum * booking.earnRatePerMyr) : 0;

    const openingBal = state.walletBalance;
    const closingBal = Math.max(0, openingBal - used) + earnedOnCash;

    state.walletBalance = closingBal;
    updateHeaderWalletDisplay();

    const selectedMethodInput = document.querySelector('input[name="topupMethod"]:checked');
    const methodLabel = selectedMethodInput ? selectedMethodInput.value : 'Card';

    const oAp = AIRPORTS[booking.origin] || { code: 'KUL' };
    const dAp = AIRPORTS[booking.dest] || { code: 'DPS' };
    const dateObj = booking.dates[booking.dateOffsetIndex] || { fullLabel: 'Upcoming date' };
    const flightObj = booking.flights[booking.flightIndex] || { code: 'AK 120', dep: '08:35' };

    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let pnr = 'AAR-';
    for (let i = 0; i < 5; i++) pnr += chars[Math.floor(Math.random() * chars.length)];

    els.ckConfirmPnr.textContent = `Booking ref · ${pnr}`;
    els.ckConfirmSub.textContent = `${booking.origin} (${oAp.code}) → ${booking.dest} (${dAp.code}) · ${dateObj.fullLabel} · ${flightObj.code} (${flightObj.dep})`;

    let ledgerHtml = `
      <div class="ck-ledger-row">
        <span>Points used from wallet</span>
        <span class="pts-minus">−${fmt(used)} pts</span>
      </div>
    `;
    if (shortfall > 0) {
      ledgerHtml += `
        <div class="ck-ledger-row">
          <span>Top-up redeemed (${esc(methodLabel)} · MYR ${cashMyr})</span>
          <span>${fmt(shortfall)} pts</span>
        </div>
        <div class="ck-ledger-row">
          <span>Points earned on cash portion</span>
          <span class="pts-plus">+${fmt(earnedOnCash)} pts</span>
        </div>
      `;
    }
    ledgerHtml += `
      <div class="ck-ledger-row">
        <span>Updated AA Rewards balance</span>
        <span>${fmt(closingBal)} pts</span>
      </div>
    `;
    els.ckLedgerRows.innerHTML = ledgerHtml;

    const reverseExists = ALL_ROUTES.some(
      (r) => r.origin === booking.dest && r.destination === booking.origin
    );
    if (reverseExists) {
      els.bookReturnBtn.style.display = 'inline-flex';
      els.bookReturnBtn.textContent = `Book return (${dAp.code} → ${oAp.code})`;
      els.bookReturnBtn.onclick = () => openBookingModal(booking.dest, booking.origin);
    } else {
      els.bookReturnBtn.style.display = 'none';
    }

    els.checkoutRouteStrip.hidden = true;
    els.ckFormView.hidden = true;
    els.ckConfirmView.hidden = false;
    els.checkoutStepLabel.textContent = 'Confirmed';
  }

  function initBookingListeners() {
    const openDefault = () => openBookingModal(state.origin, state.selectedCity);
    els.detailBookBtn.addEventListener('click', openDefault);
    els.headerBookBtn.addEventListener('click', openDefault);
    els.directoryBookBtn.addEventListener('click', openDefault);
    els.drawerBookBtn.addEventListener('click', openDefault);
    els.headerWalletBtn.addEventListener('click', openDefault);

    els.closeBookingBtn.addEventListener('click', () => {
      els.bookingBackdrop.hidden = true;
    });
    els.doneBookingBtn.addEventListener('click', () => {
      els.bookingBackdrop.hidden = true;
    });
    els.bookingBackdrop.addEventListener('click', (e) => {
      if (e.target === els.bookingBackdrop) els.bookingBackdrop.hidden = true;
    });

    els.ckOriginSelect.addEventListener('change', (e) => {
      const match = getRoutesForCity(booking.dest).find((r) => r.origin === e.target.value);
      if (match) {
        booking.origin = match.origin;
        booking.region = match.region;
        booking.basePointsPerPax = match.points;
        hydrateBookingRoute(true);
      }
    });

    els.paxMinusBtn.addEventListener('click', () => {
      if (booking.pax > 1) {
        booking.pax -= 1;
        els.paxCountText.textContent = String(booking.pax);
        syncCheckoutTotals(true);
      }
    });

    els.paxPlusBtn.addEventListener('click', () => {
      if (booking.pax < 6) {
        booking.pax += 1;
        els.paxCountText.textContent = String(booking.pax);
        syncCheckoutTotals(true);
      }
    });

    els.ckDateGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.ck-date-btn');
      if (!btn) return;
      booking.dateOffsetIndex = Number(btn.dataset.dateIdx);
      booking.dateSurcharge = booking.dates[booking.dateOffsetIndex]?.delta || 0;
      renderBookingDates();
      syncCheckoutTotals(false);
    });

    els.ckFlightSelect.addEventListener('change', (e) => {
      booking.flightIndex = Number(e.target.value);
    });

    els.ckUsePtsSlider.addEventListener('input', (e) => {
      booking.pointsFromWallet = Number(e.target.value);
      renderPaymentBreakdown(computeBookingTotals().allInTotal);
    });

    document.querySelectorAll('[data-split-pct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-split-pct]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.splitPct;
        const allInTotal = computeBookingTotals().allInTotal;
        const maxUsable = Math.min(state.walletBalance, allInTotal);
        const minUsable = Math.min(500, maxUsable);
        if (mode === 'custom') {
          els.ckUseSliderWrap.hidden = false;
        } else {
          els.ckUseSliderWrap.hidden = true;
          const pct = Number(mode || 50) / 100;
          booking.pointsFromWallet = Math.max(minUsable, Math.round(maxUsable * pct));
          els.ckUsePtsSlider.value = String(booking.pointsFromWallet);
          renderPaymentBreakdown(allInTotal);
        }
      });
    });

    document.querySelectorAll('.ck-bal-chip[data-set-bal]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.walletBalance = Number(chip.dataset.setBal);
        syncCheckoutTotals(true);
      });
    });

    document.querySelectorAll('.ck-pay-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('.ck-pay-option').forEach((o) => o.classList.remove('selected'));
        opt.classList.add('selected');
        const radio = opt.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        booking.payMethod = opt.dataset.method || 'card';
        booking.earnRatePerMyr = Number(opt.dataset.rate) || 2;
        renderPaymentBreakdown(computeBookingTotals().allInTotal);
      });
    });

    els.confirmPaymentBtn.addEventListener('click', () => {
      els.confirmPaymentBtn.disabled = true;
      const prev = els.confirmPaymentBtnText.textContent;
      els.confirmPaymentBtnText.textContent = 'Confirming...';
      setTimeout(() => {
        els.confirmPaymentBtn.disabled = false;
        els.confirmPaymentBtnText.textContent = prev;
        completePointsBooking();
      }, 280);
    });

    updateHeaderWalletDisplay();
  }

  function refresh(fitView) {
    renderLegendBar();
    const destinations = getDestinations(false);
    renderList(destinations);
    renderMap(destinations, fitView);
  }

  initControls();
  initMap();
  initDirectoryTable();
  initBookingListeners();
  refresh(true);
})();
