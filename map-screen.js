(function () {
    'use strict';

    const WORLD_TO_GAME_ALIASES = {
        'United States of America': 'United States',
        'Dem. Rep. Congo': 'Democratic Republic of the Congo',
        'Congo': 'Republic of the Congo',
        'Central African Rep.': 'Central African Republic',
        'Dominican Rep.': 'Dominican Republic',
        'Eq. Guinea': 'Equatorial Guinea',
        'Bosnia and Herz.': 'Bosnia and Herzegovina',
        'Czechia': 'Czech Republic',
        'N. Macedonia': 'North Macedonia',
        'Macedonia': 'North Macedonia',
        'S. Sudan': 'South Sudan',
        'W. Sahara': 'Morocco',
        'Western Sahara': 'Morocco',
        'eSwatini': 'Eswatini',
        'Swaziland': 'Eswatini',
        'Ivory Coast': "Côte d'Ivoire",
        "Côte d'Ivoire": 'Ivory Coast',
        'Lao PDR': 'Laos',
        'N. Korea': 'North Korea',
        'S. Korea': 'South Korea',
        'Solomon Is.': 'Solomon Islands',
        'Marshall Is.': 'Marshall Islands',
        'St. Vin. and Gren.': 'Saint Vincent and the Grenadines',
        'Antigua and Barb.': 'Antigua and Barbuda',
        'St. Kitts and Nevis': 'Saint Kitts and Nevis',
        'São Tomé and Principe': 'Sao Tome and Principe',
        'Vatican': 'Vatican City',
        'Brunei Darussalam': 'Brunei',
        'Timor-Leste': 'East Timor',
        'Türkiye': 'Turkey',
        'Russian Federation': 'Russia',
        'Iran (Islamic Republic of)': 'Iran',
        'Bolivia (Plurinational State of)': 'Bolivia',
        'Venezuela (Bolivarian Republic of)': 'Venezuela',
        'United Republic of Tanzania': 'Tanzania',
        'Republic of Moldova': 'Moldova',
        'Syrian Arab Republic': 'Syria',
        'Palestine': 'Palestinian Territories'
    };

    const BORDER_DATA_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-10m.json';
    const RAY_STEP_KM = 5;
    const MAX_RAY_DISTANCE_KM = {
        americas: 10000,
        asia_australia: 9000,
        africa: 7500,
        europe: 5500,
        all: 20000
    };
    const CONTINENT_DISPLAY_LONGITUDES = {
        americas: -90,
        asia_australia: 115,
        africa: 20,
        europe: 25
    };

    let map;
    let countryLayer;
    let centerLayer;
    let territoryLayer;
    let attackLayer;
    let attackRenderer;
    let arrowMarker;
    let featureByGameName = new Map();
    let centerByGameName = new Map();
    let bboxByGameName = new Map();
    let visibleFeatures = [];
    let selectedTarget = null;
    let selectedContinent = 'all';
    let attackerName = null;
    let attackBearing = 0;
    let resolutionMode = false;
    let browseMode = false;
    let pendingBattle = null;
    let territoryEventsCache = null;
    let selectedAttackDistance = 0;
    let automaticContinueTimer = null;
    const mergedFeatureCache = new Map();
    const ownershipAdjacencyCache = new Map();

    const PASTEL_COUNTRY_COLORS = [
        '#ffd66b', '#ffb77d', '#bde997', '#a9e8cb', '#f3b5c8',
        '#d7c4ef', '#a9d8ef', '#f6e4a5', '#c8dfa3', '#ffc59f'
    ];

    // These countries have multipart or dateline-crossing geometry whose mathematical
    // centroid is not a useful point on the mainland. Coordinates are [longitude, latitude].
    const MAINLAND_CENTER_OVERRIDES = {
        Russia: [105, 61],
        India: [79, 22.8],
        'United States': [-98.5, 39.5],
        Canada: [-106, 56],
        France: [2.3, 46.4]
    };

    function isTrialMode() {
        return localStorage.getItem('countryBattleRoyale_trialMode') === 'true';
    }

    function isAutoBattleRoyale() {
        return localStorage.getItem('countryBattleRoyale_autoMode') === 'true';
    }

    function updateMapAutoModeButton() {
        const button = document.getElementById('map-auto-mode-btn');
        if (!button) return;
        const enabled = isAutoBattleRoyale();
        button.setAttribute('aria-pressed', String(enabled));
        button.textContent = enabled ? '■ Auto Battle Royale: ON' : '▶ Auto Battle Royale: OFF';
    }

    function initMapAutoModeButton() {
        const button = document.getElementById('map-auto-mode-btn');
        if (!button) return;
        updateMapAutoModeButton();
        button.addEventListener('click', () => {
            const enabled = !isAutoBattleRoyale();
            localStorage.setItem('countryBattleRoyale_autoMode', String(enabled));
            if (!enabled && automaticContinueTimer) {
                window.clearTimeout(automaticContinueTimer);
                automaticContinueTimer = null;
                const continueButton = document.getElementById('continue-btn');
                if (continueButton && selectedTarget) continueButton.textContent = 'Continue to Battle';
            }
            updateMapAutoModeButton();
            if (enabled && selectedTarget) scheduleAutomaticContinue(selectedAttackDistance);
        });
    }

    function initMapVolumeControl() {
        const wrap = document.getElementById('sound-control');
        const slider = document.getElementById('master-volume');
        const label = document.getElementById('vol-value');
        if (!wrap || !slider || !label) return;
        const stored = Number.parseFloat(localStorage.getItem('battleMasterVolume'));
        const volume = Number.isFinite(stored) ? Math.min(1, Math.max(0, stored)) : 0.9;
        slider.value = String(Math.round(volume * 100));
        label.textContent = `${slider.value}%`;
        wrap.style.display = 'flex';
        slider.addEventListener('input', () => {
            const nextVolume = Math.min(100, Math.max(0, Number.parseInt(slider.value, 10) || 0));
            label.textContent = `${nextVolume}%`;
            localStorage.setItem('battleMasterVolume', String(nextVolume / 100));
        });
    }

    function readAccessInfo() {
        if (isTrialMode()) return { tier: 'TRIAL', continents: ['all'] };
        const key = localStorage.getItem('countryBattleRoyale_accessKey');
        const tier = localStorage.getItem('countryBattleRoyale_accessTier');
        if (!key || !tier) return null;
        let continents = ['all'];
        try {
            const stored = localStorage.getItem('countryBattleRoyale_continents');
            if (stored) continents = JSON.parse(stored);
            const additional = localStorage.getItem('countryBattleRoyale_additionalContinents');
            if (additional) continents = JSON.parse(additional);
        } catch (error) {
            console.warn('Could not read continent permissions.', error);
        }
        return { tier, continents };
    }

    function hasContinentAccess(continent) {
        const access = readAccessInfo();
        if (!access) return false;
        if (access.tier === 'TRIAL') return continent === 'all';
        if (access.tier === 'ULTIMATE' && access.continents.includes('all')) return true;
        return access.continents.includes(continent);
    }

    function guardAccessAndSequence() {
        selectedContinent = window.getCurrentContinent ? getCurrentContinent() : (localStorage.getItem('selectedContinent') || 'all');
        if (isTrialMode()) {
            selectedContinent = 'all';
            localStorage.setItem('selectedContinent', 'all');
            const step = localStorage.getItem('countryBattleRoyale_trialSequence') || 'wheel';
            if (step !== 'map' && step !== 'territory') {
                browseMode = true;
            }
        }
        if (!hasContinentAccess(selectedContinent)) {
            window.location.replace('wheel-screen.html');
            return false;
        }
        return true;
    }

    function normalizeCountryName(name) {
        return String(name || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/&/g, 'and')
            .replace(/\bthe\b/g, '')
            .replace(/[^a-z0-9]/g, '');
    }

    function createGameNameLookup(gameCountries) {
        const lookup = new Map();
        Object.keys(gameCountries).forEach(name => lookup.set(normalizeCountryName(name), name));
        return lookup;
    }

    function resolveGameName(worldName, gameLookup) {
        const aliased = WORLD_TO_GAME_ALIASES[worldName];
        if (aliased && gameLookup.has(normalizeCountryName(aliased))) {
            return gameLookup.get(normalizeCountryName(aliased));
        }
        return gameLookup.get(normalizeCountryName(worldName)) || null;
    }

    function getActiveCountrySet() {
        const active = new Set(Object.keys(getCountriesByContinent(selectedContinent)));
        try {
            const saved = JSON.parse(localStorage.getItem('asianBattleRoyaleData') || '{}');
            const data = saved.continents && saved.continents[selectedContinent];
            if (data && data.countries) {
                Object.entries(data.countries).forEach(([name, stats]) => {
                    if (stats && stats.eliminated) active.delete(name);
                });
            }
        } catch (error) {
            console.warn('Could not read eliminated countries.', error);
        }
        // A defeated country's entire former polygon is divided among the winner
        // and neighbouring countries, even when the winner's share is below 100%.
        readTerritoryEvents()
            .filter(event => event.continent === selectedContinent)
            .forEach(event => active.delete(event.loser));
        return active;
    }

    function initMap() {
        map = L.map('map', {
            zoomControl: true,
            minZoom: 1,
            maxZoom: 10,
            worldCopyJump: selectedContinent === 'all',
            preferCanvas: true,
            zoomAnimation: true,
            markerZoomAnimation: false,
            fadeAnimation: true,
            zoomSnap: 0.5,
            zoomDelta: 0.5,
            wheelPxPerZoomLevel: 120,
            wheelDebounceTime: 35,
            easeLinearity: 0.3
        }).setView([20, 20], 2);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 10,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        map.createPane('countriesPane');
        map.getPane('countriesPane').style.zIndex = 410;
        map.createPane('territoryPane');
        map.getPane('territoryPane').style.zIndex = 430;
        map.createPane('labelsPane');
        map.getPane('labelsPane').style.zIndex = 650;
        map.getPane('labelsPane').style.transition = 'opacity 0.12s ease';
        map.createPane('attackPane');
        map.getPane('attackPane').style.zIndex = 620;
        map.getPane('attackPane').style.pointerEvents = 'none';

        centerLayer = L.layerGroup().addTo(map);
        territoryLayer = L.layerGroup().addTo(map);
        attackLayer = L.layerGroup().addTo(map);
        attackRenderer = L.svg({ pane: 'attackPane' });
        if (isTrialMode()) document.querySelector('.screen-switch').hidden = true;
        initTerritoryControl();
        initRankingsPanel();
        initMapAdminControls();
        document.getElementById('continue-btn').addEventListener('click', continueToBattle);
        document.getElementById('country-search').addEventListener('submit', handleCountrySearch);
        map.on('zoomstart', () => {
            map.getPane('labelsPane').style.opacity = '0';
        });
        map.on('zoomend', () => {
            if (featureByGameName.size) renderCountryLabels();
            window.requestAnimationFrame(() => { map.getPane('labelsPane').style.opacity = '1'; });
        });
    }

    function calculateFixedCenter(feature) {
        const override = MAINLAND_CENTER_OVERRIDES[feature.properties && feature.properties.gameName];
        if (override) return turf.point(override);
        const mainland = largestTerritory(feature);
        let center = turf.centerOfMass(mainland);
        try {
            if (!turf.booleanPointInPolygon(center, mainland)) center = turf.pointOnFeature(mainland);
        } catch (error) {
            center = turf.pointOnFeature(mainland);
        }
        return center;
    }

    function colorForCountry(name) {
        let hash = 0;
        for (let index = 0; index < name.length; index += 1) hash = ((hash << 5) - hash + name.charCodeAt(index)) | 0;
        return PASTEL_COUNTRY_COLORS[Math.abs(hash) % PASTEL_COUNTRY_COLORS.length];
    }

    function renderTerritoryShares(event) {
        const panel = document.getElementById('territory-shares');
        const list = document.getElementById('territory-share-list');
        if (!panel || !list || !event || !Array.isArray(event.owners)) return;
        document.getElementById('territory-divided-country').textContent = event.loser;
        const countryData = getCountriesByContinent(selectedContinent);
        list.innerHTML = event.owners.map(owner => {
            const share = Number(owner.share) || 0;
            const formattedShare = share.toFixed(1).replace(/\.0$/, '');
            const flag = countryData[owner.name] && countryData[owner.name].flag;
            const flagHtml = flag
                ? `<img src="${escapeHtml(flag)}" alt="${escapeHtml(owner.name)} flag">`
                : '<span class="territory-share-flag" aria-hidden="true">•</span>';
            return `<div class="territory-share" style="--owner-color:${colorForCountry(owner.name)}">
                ${flagHtml}
                <span><strong>${formattedShare}%</strong><small>${escapeHtml(owner.name)}</small></span>
            </div>`;
        }).join('');
        panel.hidden = false;
    }

    function initRankingsPanel() {
        const panel = document.getElementById('map-rankings');
        const toggle = document.getElementById('rankings-toggle');
        if (!panel || !toggle) return;
        const collapsed = localStorage.getItem('countryBattleRoyale_rankingsCollapsed') === 'true';
        panel.classList.toggle('collapsed', collapsed);
        toggle.textContent = collapsed ? 'Rankings' : 'Hide';
        toggle.setAttribute('aria-expanded', String(!collapsed));
        toggle.addEventListener('click', () => {
            const isCollapsed = panel.classList.toggle('collapsed');
            localStorage.setItem('countryBattleRoyale_rankingsCollapsed', String(isCollapsed));
            toggle.textContent = isCollapsed ? 'Rankings' : 'Hide';
            toggle.setAttribute('aria-expanded', String(!isCollapsed));
        });
    }

    function renderMapRankings() {
        const list = document.getElementById('map-rankings-list');
        if (!list || typeof getCurrentContinentData !== 'function') return;
        const data = getCurrentContinentData();
        if (!data || !data.countries) return;
        const countryData = getCountriesByContinent(selectedContinent);
        const activeCountries = getActiveCountrySet();
        const rankings = Object.entries(data.countries)
            .filter(([name, stats]) => activeCountries.has(name) && !(stats && stats.eliminated))
            .sort((first, second) => {
                const winDifference = (second[1].wins || 0) - (first[1].wins || 0);
                return winDifference || (first[1].losses || 0) - (second[1].losses || 0);
            });
        list.innerHTML = rankings.map(([name, stats], index) => {
            const flag = countryData[name] && countryData[name].flag;
            const power = Math.min(50 + ((stats.wins || 0) * 3), 75);
            return `<div class="map-ranking-item">
                <span class="map-rank">#${index + 1}</span>
                ${flag ? `<img src="${escapeHtml(flag)}" alt="">` : '<span></span>'}
                <strong>${escapeHtml(name)}</strong>
                <small>${stats.wins || 0}W · ${power}%</small>
            </div>`;
        }).join('');
    }

    const CONTINENT_LABELS = {
        americas: 'Americas',
        asia_australia: 'Asia + Australia',
        africa: 'Africa',
        europe: 'Europe',
        all: 'All Countries'
    };

    function permittedContinents() {
        return Object.keys(CONTINENT_LABELS).filter(hasContinentAccess);
    }

    function eliminatedCountriesFor(continent) {
        const saved = battleData && battleData.continents && battleData.continents[continent];
        const eliminated = new Set();
        if (saved && saved.countries) {
            Object.entries(saved.countries).forEach(([name, stats]) => {
                if (stats && stats.eliminated) eliminated.add(name);
            });
        }
        readTerritoryEvents()
            .filter(event => event.continent === continent)
            .forEach(event => eliminated.add(event.loser));
        return Array.from(eliminated).sort((first, second) => first.localeCompare(second));
    }

    function populateRestoreCountries() {
        const continent = document.getElementById('restore-continent-select').value;
        const countrySelect = document.getElementById('restore-country-select');
        const countries = eliminatedCountriesFor(continent);
        countrySelect.innerHTML = countries.length
            ? countries.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('')
            : '<option value="">No eliminated countries</option>';
        document.getElementById('map-admin-confirm').disabled = !countries.length;
    }

    function openMapAdmin(mode) {
        const modal = document.getElementById('map-admin-modal');
        const restoreFields = document.getElementById('restore-country-fields');
        const resetList = document.getElementById('reset-continent-list');
        const confirm = document.getElementById('map-admin-confirm');
        const continents = permittedContinents();
        modal.dataset.mode = mode;
        modal.hidden = false;
        document.getElementById('map-admin-status').textContent = '';
        restoreFields.hidden = mode !== 'restore';
        resetList.hidden = mode !== 'reset';

        if (mode === 'restore') {
            document.getElementById('map-admin-title').textContent = 'Bring Back a Country';
            document.getElementById('map-admin-description').textContent = 'Restores the country and removes the conquest that eliminated it.';
            const continentSelect = document.getElementById('restore-continent-select');
            continentSelect.innerHTML = continents.map(continent =>
                `<option value="${continent}">${CONTINENT_LABELS[continent]}</option>`
            ).join('');
            continentSelect.value = continents.includes(selectedContinent) ? selectedContinent : continents[0];
            confirm.textContent = 'Bring Back';
            populateRestoreCountries();
        } else {
            document.getElementById('map-admin-title').textContent = 'Reset Stats';
            document.getElementById('map-admin-description').textContent = 'Select one or more continents. Battle records, eliminations, and territory changes will be cleared for each selection.';
            resetList.innerHTML = continents.map(continent => `<label class="reset-continent-option">
                <input type="checkbox" value="${continent}" ${continent === selectedContinent ? 'checked' : ''}>
                <span>${CONTINENT_LABELS[continent]}</span>
            </label>`).join('');
            confirm.textContent = 'Reset Selected';
            confirm.disabled = false;
        }
        window.setTimeout(() => confirm.focus(), 0);
    }

    function closeMapAdmin() {
        document.getElementById('map-admin-modal').hidden = true;
    }

    function removeCountriesFromManualRemoval(countryNames) {
        try {
            const removed = JSON.parse(localStorage.getItem('countryBattleRoyale_removedCountries') || '{}');
            countryNames.forEach(name => delete removed[name]);
            localStorage.setItem('countryBattleRoyale_removedCountries', JSON.stringify(removed));
        } catch (error) {
            console.warn('Could not update manually removed countries.', error);
        }
    }

    function restoreEliminatedCountry() {
        const continent = document.getElementById('restore-continent-select').value;
        const country = document.getElementById('restore-country-select').value;
        if (!continent || !country) return;
        const data = battleData.continents[continent];
        if (!data || !data.countries[country]) return;

        data.countries[country].eliminated = false;
        data.eliminatedCountries = (data.eliminatedCountries || []).filter(name => name !== country);
        removeCountriesFromManualRemoval([country]);
        saveTerritoryEvents(readTerritoryEvents().filter(event =>
            !(event.continent === continent && event.loser === country)
        ));
        mergedFeatureCache.clear();
        if (typeof saveBattleData === 'function') saveBattleData();
        if (continent === selectedContinent) {
            document.getElementById('territory-shares').hidden = true;
            refreshOwnershipDisplay();
            renderMapRankings();
        }
        closeMapAdmin();
    }

    function resetSelectedContinents() {
        const selected = Array.from(document.querySelectorAll('#reset-continent-list input:checked'))
            .map(input => input.value);
        const status = document.getElementById('map-admin-status');
        if (!selected.length) {
            status.textContent = 'Select at least one continent.';
            return;
        }

        const resetCountryNames = new Set();
        selected.forEach(continent => {
            const data = battleData.continents[continent];
            if (!data) return;
            Object.keys(data.countries).forEach(country => {
                resetCountryNames.add(country);
                data.countries[country] = {
                    wins: 0,
                    losses: 0,
                    winPercentage: 50,
                    battlesPlayed: 0,
                    lastBattle: null,
                    eliminated: false
                };
            });
            data.totalBattles = 0;
            data.eliminatedCountries = [];
        });

        saveTerritoryEvents(readTerritoryEvents().filter(event => !selected.includes(event.continent)));
        removeCountriesFromManualRemoval(Array.from(resetCountryNames));
        if (pendingBattle && selected.includes(pendingBattle.continent)) {
            pendingBattle = null;
            resolutionMode = false;
            localStorage.removeItem('countryBattleRoyale_pendingTerritoryBattle');
            localStorage.removeItem('countryBattleRoyale_mapMode');
            localStorage.removeItem('countryBattleRoyale_mapSelection');
        }
        mergedFeatureCache.clear();
        if (typeof saveBattleData === 'function') saveBattleData();
        if (selected.includes(selectedContinent)) {
            document.getElementById('territory-shares').hidden = true;
            refreshOwnershipDisplay();
            renderMapRankings();
        }
        closeMapAdmin();
    }

    function initMapAdminControls() {
        document.getElementById('bring-back-country-btn').addEventListener('click', () => openMapAdmin('restore'));
        document.getElementById('reset-map-stats-btn').addEventListener('click', () => openMapAdmin('reset'));
        document.getElementById('restore-continent-select').addEventListener('change', populateRestoreCountries);
        document.getElementById('map-admin-close').addEventListener('click', closeMapAdmin);
        document.getElementById('map-admin-cancel').addEventListener('click', closeMapAdmin);
        document.getElementById('map-admin-modal').addEventListener('click', event => {
            if (event.target.id === 'map-admin-modal') closeMapAdmin();
        });
        document.getElementById('map-admin-confirm').addEventListener('click', () => {
            const mode = document.getElementById('map-admin-modal').dataset.mode;
            if (mode === 'restore') restoreEliminatedCountry();
            if (mode === 'reset') resetSelectedContinents();
        });
    }

    function initTerritoryControl() {
        const select = document.getElementById('territory-percentage');
        const resolved = document.getElementById('territory-resolved');
        if (!select || !resolved) return;
        if (resolutionMode && pendingBattle) {
            document.getElementById('territory-control').hidden = true;
            document.getElementById('territory-shares').hidden = false;
            return;
        }
        const saved = localStorage.getItem('countryBattleRoyale_territoryAttackSetting') || '100';
        select.value = ['100', '75', '50', '25', 'random'].includes(saved) ? saved : '100';
        select.addEventListener('change', () => {
            localStorage.setItem('countryBattleRoyale_territoryAttackSetting', select.value);
        });
    }

    function shiftLongitudeNear(longitude, reference) {
        let shifted = longitude;
        while (shifted - reference > 180) shifted -= 360;
        while (shifted - reference < -180) shifted += 360;
        return shifted;
    }

    function displayReferenceLongitude(fallbackLongitude = 0) {
        if (selectedContinent === 'all') return fallbackLongitude;
        return CONTINENT_DISPLAY_LONGITUDES[selectedContinent] ?? fallbackLongitude;
    }

    function unwrapRing(ring, referenceLongitude) {
        if (!ring.length) return ring;
        const result = [];
        let previousLongitude = shiftLongitudeNear(ring[0][0], referenceLongitude);
        result.push([previousLongitude, ring[0][1]]);
        for (let index = 1; index < ring.length; index += 1) {
            const longitude = shiftLongitudeNear(ring[index][0], previousLongitude);
            result.push([longitude, ring[index][1]]);
            previousLongitude = longitude;
        }
        const averageLongitude = result.reduce((sum, coordinate) => sum + coordinate[0], 0) / result.length;
        const shiftedAverage = shiftLongitudeNear(averageLongitude, referenceLongitude);
        const wholeWorldShift = shiftedAverage - averageLongitude;
        return result.map(coordinate => [coordinate[0] + wholeWorldShift, coordinate[1]]);
    }

    function prepareFeatureForMap(feature, referenceLongitude) {
        const copy = JSON.parse(JSON.stringify(feature));
        if (copy.geometry.type === 'Polygon') {
            copy.geometry.coordinates = copy.geometry.coordinates.map(ring => unwrapRing(ring, referenceLongitude));
        } else if (copy.geometry.type === 'MultiPolygon') {
            copy.geometry.coordinates = copy.geometry.coordinates.map(polygon => polygon.map(ring => unwrapRing(ring, referenceLongitude)));
        }
        return copy;
    }

    function largestTerritory(feature) {
        try {
            const parts = turf.flatten(feature).features;
            if (parts.length > 1) {
                return parts.reduce((largest, part) => turf.area(part) > turf.area(largest) ? part : largest);
            }
        } catch (error) {
            console.warn('Could not isolate the largest continuous territory.', error);
        }
        return feature;
    }

    function assignCrimeaToUkraine() {
        const russia = featureByGameName.get('Russia');
        const ukraine = featureByGameName.get('Ukraine');
        if (!russia) return;

        let russianParts;
        try {
            russianParts = turf.flatten(russia).features;
        } catch (error) {
            console.warn('Could not inspect the Crimea border geometry.', error);
            return;
        }

        const crimeaParts = russianParts.filter(part => {
            const box = turf.bbox(part);
            const point = featureLabelPoint(part).geometry.coordinates;
            return point[0] >= 32 && point[0] <= 37
                && point[1] >= 44 && point[1] <= 47
                && box[0] >= 31
                && box[2] <= 38
                && box[1] >= 43.5
                && box[3] <= 48;
        });
        if (!crimeaParts.length) return;

        const remainingRussianParts = russianParts.filter(part => !crimeaParts.includes(part));
        try {
            const correctedRussia = remainingRussianParts.length === 1
                ? JSON.parse(JSON.stringify(remainingRussianParts[0]))
                : turf.combine(turf.featureCollection(remainingRussianParts)).features[0];
            correctedRussia.properties = { gameName: 'Russia' };

            // Ukraine is intentionally absent from the Asia-only country set.
            // In that mode Crimea is still removed from Russia; in Europe and
            // worldwide mode it is also dissolved directly into Ukraine.
            let completedUkraine = null;
            if (ukraine) {
                completedUkraine = turf.union(turf.featureCollection([ukraine, ...crimeaParts]));
                completedUkraine.properties = { gameName: 'Ukraine' };
            }
            featureByGameName.set('Russia', correctedRussia);
            if (completedUkraine) featureByGameName.set('Ukraine', completedUkraine);
        } catch (error) {
            console.warn('Could not assign Crimea to Ukraine.', error);
        }
    }

    async function loadBordersAndOrigins() {
        const response = await fetch(BORDER_DATA_URL);
        if (!response.ok) throw new Error(`Border data request failed (${response.status})`);
        const topology = await response.json();
        const collection = topojson.feature(topology, topology.objects.countries);
        const gameCountries = getCountriesByContinent(selectedContinent);
        const lookup = createGameNameLookup(gameCountries);

        featureByGameName = new Map();
        collection.features.forEach(feature => {
            const worldName = feature.properties && feature.properties.name;
            const gameName = resolveGameName(worldName, lookup);
            if (!gameName) return;
            feature.properties.gameName = gameName;
            if (featureByGameName.has(gameName)) {
                // The game treats Morocco and Western Sahara as one playable
                // territory, so dissolve their shared internal border here.
                if (gameName === 'Morocco') {
                    try {
                        const completedMorocco = turf.union(turf.featureCollection([
                            featureByGameName.get(gameName),
                            feature
                        ]));
                        completedMorocco.properties = { gameName };
                        featureByGameName.set(gameName, completedMorocco);
                    } catch (error) {
                        console.warn('Could not complete the Morocco territory geometry.', error);
                    }
                }
                return;
            }
            featureByGameName.set(gameName, feature);
        });

        assignCrimeaToUkraine();

        visibleFeatures = Array.from(featureByGameName.values());
        centerByGameName = new Map();
        bboxByGameName = new Map();
        visibleFeatures.forEach(feature => {
            const gameName = feature.properties.gameName;
            centerByGameName.set(gameName, calculateFixedCenter(feature));
            bboxByGameName.set(gameName, turf.bbox(feature));
        });

        applyPendingTerritoryBattle();
        populateCountrySearch();

        refreshOwnershipDisplay();
        renderMapRankings();
    }

    function continentTerritoryEvents() {
        return readTerritoryEvents().filter(event => event.continent === selectedContinent);
    }

    function getFullOwnershipState(events = continentTerritoryEvents()) {
        const directOwner = new Map();
        events.forEach(event => {
            if (Number(event.percentage) >= 100 && event.winner && event.loser) {
                directOwner.set(event.loser, event.winner);
            }
        });

        function finalOwner(name) {
            let current = name;
            const visited = new Set();
            while (directOwner.has(current) && !visited.has(current)) {
                visited.add(current);
                current = directOwner.get(current);
            }
            return current;
        }

        const ownerByCountry = new Map();
        const groups = new Map();
        featureByGameName.forEach((feature, name) => {
            const owner = finalOwner(name);
            ownerByCountry.set(name, owner);
            if (!groups.has(owner)) groups.set(owner, []);
            groups.get(owner).push(name);
        });
        return { ownerByCountry, groups };
    }

    function mergeCountryFeatures(names) {
        const cacheKey = names.slice().sort().join('|');
        if (mergedFeatureCache.has(cacheKey)) return mergedFeatureCache.get(cacheKey);
        const features = names.map(name => featureByGameName.get(name)).filter(Boolean);
        if (!features.length) return null;
        if (features.length === 1) {
            // These features are treated as immutable; keeping the original
            // reference avoids cloning Russia's very large 10m geometry.
            const singleFeature = features[0];
            mergedFeatureCache.set(cacheKey, singleFeature);
            return singleFeature;
        }
        try {
            const dissolved = turf.union(turf.featureCollection(features));
            dissolved.properties = { ...(dissolved.properties || {}), bordersDissolved: true };
            mergedFeatureCache.set(cacheKey, dissolved);
            return dissolved;
        } catch (error) {
            console.warn(`Could not dissolve borders for ${names.join(', ')}.`, error);
            try {
                const combined = turf.combine(turf.featureCollection(features)).features[0];
                combined.properties = { ...(combined.properties || {}), bordersDissolved: false };
                mergedFeatureCache.set(cacheKey, combined);
                return combined;
            } catch (combineError) {
                return null;
            }
        }
    }

    function countriesShareBorder(firstName, secondName) {
        const cacheKey = [firstName, secondName].sort().join('|');
        if (ownershipAdjacencyCache.has(cacheKey)) return ownershipAdjacencyCache.get(cacheKey);
        const firstFeature = featureByGameName.get(firstName);
        const secondFeature = featureByGameName.get(secondName);
        let sharesBorder = false;
        if (firstFeature && secondFeature) {
            const firstBox = bboxByGameName.get(firstName);
            const secondBox = bboxByGameName.get(secondName);
            const boxesCanTouch = firstBox && secondBox
                && firstBox[0] <= secondBox[2]
                && firstBox[2] >= secondBox[0]
                && firstBox[1] <= secondBox[3]
                && firstBox[3] >= secondBox[1];
            if (!boxesCanTouch) {
                ownershipAdjacencyCache.set(cacheKey, false);
                return false;
            }
            try {
                sharesBorder = turf.booleanIntersects(firstFeature, secondFeature);
            } catch (error) {
                console.warn(`Could not compare the borders of ${firstName} and ${secondName}.`, error);
            }
        }
        ownershipAdjacencyCache.set(cacheKey, sharesBorder);
        return sharesBorder;
    }

    function connectedOwnershipComponents(members) {
        // Russia's 10m dateline-spanning polygon is extremely expensive to
        // intersect and must never be dissolved anyway. Treat it as its own
        // visual component and process the remaining countries normally.
        const includesRussia = members.includes('Russia');
        const remaining = new Set(members.filter(name => name !== 'Russia'));
        const components = [];
        while (remaining.size) {
            const first = remaining.values().next().value;
            const component = [];
            const queue = [first];
            remaining.delete(first);
            while (queue.length) {
                const current = queue.shift();
                component.push(current);
                Array.from(remaining).forEach(candidate => {
                    if (!countriesShareBorder(current, candidate)) return;
                    remaining.delete(candidate);
                    queue.push(candidate);
                });
            }
            components.push(component);
        }
        if (includesRussia) components.push(['Russia']);
        return components;
    }

    // Russia's dateline-spanning geometry cannot safely be unioned with a neighbour:
    // polygon dissolving can create world-width horizontal edges. Keep those borders,
    // while still repainting and relabelling both countries for the new owner.
    function ownershipRenderParts(component) {
        return component.includes('Russia')
            ? component.map(name => [name])
            : [component];
    }

    function ownershipPartReference(part, owner) {
        const anchorName = part.includes(owner) ? owner : part[0];
        const center = centerByGameName.get(anchorName);
        return displayReferenceLongitude(center ? center.geometry.coordinates[0] : 0);
    }

    function renderCountries() {
        if (countryLayer) map.removeLayer(countryLayer);
        const activeCountries = getActiveCountrySet();
        const ownership = getFullOwnershipState();
        const dividedCountries = new Set(continentTerritoryEvents().map(event => event.loser));
        const mergedMembers = new Set();
        ownership.groups.forEach(names => {
            if (names.length > 1) names.forEach(name => {
                if (name !== 'Russia') mergedMembers.add(name);
            });
        });
        const attackerCenter = centerByGameName.get(attackerName);
        const referenceLongitude = displayReferenceLongitude(
            attackerCenter ? attackerCenter.geometry.coordinates[0] : 0
        );
        const mapFeatures = visibleFeatures.map(feature => {
            if (selectedContinent !== 'all') return prepareFeatureForMap(feature, referenceLongitude);
            const countryCenter = centerByGameName.get(feature.properties.gameName);
            const countryReference = countryCenter
                ? countryCenter.geometry.coordinates[0]
                : referenceLongitude;
            return prepareFeatureForMap(feature, countryReference);
        });
        countryLayer = L.geoJSON({ type: 'FeatureCollection', features: mapFeatures }, {
            pane: 'countriesPane',
            style(feature) {
                const name = feature.properties.gameName;
                const effectiveOwner = ownership.ownerByCountry.get(name) || name;
                if (mergedMembers.has(name) || dividedCountries.has(name)) {
                    return { color: 'transparent', weight: 0, opacity: 0, fillOpacity: 0 };
                }
                const isAttacker = effectiveOwner === attackerName && !resolutionMode;
                const isActive = activeCountries.has(effectiveOwner);
                return {
                    color: isAttacker ? '#8b5b15' : '#276f79',
                    weight: isAttacker ? 3.4 : 2.15,
                    opacity: isActive ? 1 : 0.58,
                    fillColor: isAttacker ? '#ffd968' : colorForCountry(effectiveOwner),
                    fillOpacity: 1
                };
            },
            onEachFeature(feature, layer) {
                const name = feature.properties.gameName;
                if (mergedMembers.has(name) || dividedCountries.has(name)) return;
                const effectiveOwner = ownership.ownerByCountry.get(name) || name;
                layer.bindTooltip(effectiveOwner, { sticky: true, className: 'country-tooltip' });
            }
        }).addTo(map);
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>'"]/g, character => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
        })[character]);
    }

    function labelMetrics(feature, name, point) {
        const referenceLongitude = displayReferenceLongitude(point.geometry.coordinates[0]);
        const displayMainland = prepareFeatureForMap(largestTerritory(feature), referenceLongitude);
        const box = turf.bbox(displayMainland);
        const bounds = L.latLngBounds([box[1], box[0]], [box[3], box[2]]);
        let territoryWidth = 90;
        let territoryHeight = 36;
        if (bounds.isValid()) {
            const northWest = map.project(bounds.getNorthWest(), map.getZoom());
            const southEast = map.project(bounds.getSouthEast(), map.getZoom());
            territoryWidth = Math.abs(southEast.x - northWest.x);
            territoryHeight = Math.abs(southEast.y - northWest.y);
        }
        const compactName = name.length > 18 ? name.replace(/ and /gi, ' & ') : name;
        const longestWord = compactName.split(/\s+/).reduce((longest, word) => Math.max(longest, word.length), 1);
        const width = Math.max(24, Math.min(220, territoryWidth * 0.78));
        const height = Math.max(18, Math.min(62, territoryHeight * 0.72));
        const widthLimitedSize = width / (longestWord * 0.67);
        const heightLimitedSize = height / (compactName.includes(' ') ? 2.25 : 1.25);
        const fontSize = Math.max(5, Math.min(17, widthLimitedSize, heightLimitedSize));
        return { fontSize, width, height, compactName };
    }

    function addCountryNameLabel(name, feature, point, extraClass = '', scale = 1) {
        const coordinates = point.geometry.coordinates;
        const displayLongitude = shiftLongitudeNear(
            coordinates[0],
            displayReferenceLongitude(coordinates[0])
        );
        const metrics = labelMetrics(feature, name, point);
        const labelWidth = Math.min(280, metrics.width * Math.min(scale, 1.15));
        const labelHeight = Math.min(72, metrics.height * Math.min(scale, 1.15));
        const fontSize = Math.min(22, metrics.fontSize * scale);
        const icon = L.divIcon({
            className: `country-name-icon ${extraClass}`.trim(),
            html: `<span style="font-size:${fontSize.toFixed(1)}px;width:${Math.round(labelWidth)}px;height:${Math.round(labelHeight)}px">${escapeHtml(metrics.compactName)}</span>`,
            iconSize: [labelWidth, labelHeight],
            iconAnchor: [labelWidth / 2, labelHeight / 2]
        });
        L.marker([coordinates[1], displayLongitude], {
            icon,
            pane: 'labelsPane',
            interactive: false,
            keyboard: false
        }).addTo(centerLayer);
    }

    function featureLabelPoint(feature) {
        const mainland = largestTerritory(feature);
        let point = turf.centerOfMass(mainland);
        try {
            if (!turf.booleanPointInPolygon(point, mainland)) point = turf.pointOnFeature(mainland);
        } catch (error) {
            point = turf.pointOnFeature(mainland);
        }
        return point;
    }

    function renderTerritoryOwnerLabels(ownership) {
        continentTerritoryEvents().forEach(event => {
            // A complete conquest already has one label centered across the
            // dissolved winner + former-country polygon.
            if (Number(event.percentage) >= 100) return;
            if (!Array.isArray(event.regions)) return;
            event.regions.forEach(region => {
                const owner = ownership.ownerByCountry.get(region.owner) || region.owner;
                const feature = turf.feature(region.geometry, { owner });
                addCountryNameLabel(owner, feature, featureLabelPoint(feature), 'territory-owner-label');
            });
        });
    }

    function renderCountryLabels() {
        centerLayer.clearLayers();
        const activeCountries = getActiveCountrySet();
        const ownership = getFullOwnershipState();
        ownership.groups.forEach((members, owner) => {
            if (!activeCountries.has(owner)) return;
            connectedOwnershipComponents(members).forEach(component => {
                ownershipRenderParts(component).forEach(part => {
                    const displayFeature = mergeCountryFeatures(part);
                    if (!displayFeature) return;
                    const memberName = part.length === 1 ? part[0] : null;
                    const point = memberName && MAINLAND_CENTER_OVERRIDES[memberName]
                        ? turf.point(MAINLAND_CENTER_OVERRIDES[memberName])
                        : featureLabelPoint(displayFeature);
                    const isMergedTerritory = part.length > 1;
                    addCountryNameLabel(
                        owner,
                        displayFeature,
                        point,
                        isMergedTerritory ? 'merged-country-label' : 'territory-owner-label',
                        isMergedTerritory ? 1.25 : 1
                    );
                });
            });
        });
        renderTerritoryOwnerLabels(ownership);
    }

    function fitSelectedArea() {
        if (!countryLayer) return;
        const bounds = countryLayer.getBounds();
        if (bounds.isValid()) map.fitBounds(bounds, { padding: [28, 28], maxZoom: selectedContinent === 'all' ? 2 : 4 });
    }

    function populateCountrySearch() {
        const datalist = document.getElementById('country-search-list');
        datalist.innerHTML = Array.from(featureByGameName.keys())
            .sort((first, second) => first.localeCompare(second))
            .map(name => `<option value="${escapeHtml(name)}"></option>`)
            .join('');
    }

    function findCountryBySearch(query) {
        const normalizedQuery = normalizeCountryName(query);
        if (!normalizedQuery) return null;
        const names = Array.from(featureByGameName.keys());
        return names.find(name => normalizeCountryName(name) === normalizedQuery)
            || names.find(name => normalizeCountryName(name).startsWith(normalizedQuery))
            || names.find(name => normalizeCountryName(name).includes(normalizedQuery))
            || null;
    }

    function focusCountry(countryName, maxZoom = 6, animate = true, mainlandOnly = false) {
        const feature = featureByGameName.get(countryName);
        const center = centerByGameName.get(countryName);
        if (!feature || !center) return false;
        const focusFeature = mainlandOnly ? largestTerritory(feature) : feature;
        const displayFeature = prepareFeatureForMap(
            focusFeature,
            displayReferenceLongitude(center.geometry.coordinates[0])
        );
        const bounds = L.geoJSON(displayFeature).getBounds();
        if (!bounds.isValid()) return false;
        map.stop();
        map.fitBounds(bounds, {
            paddingTopLeft: [70, 80],
            paddingBottomRight: [70, 190],
            maxZoom,
            animate
        });
        return true;
    }

    function handleCountrySearch(event) {
        event.preventDefault();
        const input = document.getElementById('country-search-input');
        const countryName = findCountryBySearch(input.value);
        if (!countryName) {
            input.setCustomValidity('Choose a country shown on this map.');
            input.reportValidity();
            return;
        }
        input.setCustomValidity('');
        input.value = countryName;
        focusCountry(countryName);
    }

    function focusBattlePair(targetName, targetTerritory = null) {
        const attackerFeature = featureByGameName.get(attackerName);
        const targetFeature = targetTerritory || featureByGameName.get(targetName);
        const attackerCenter = centerByGameName.get(attackerName);
        if (!attackerFeature || !targetFeature || !attackerCenter) return;
        const referenceLongitude = displayReferenceLongitude(attackerCenter.geometry.coordinates[0]);
        const features = [attackerFeature, targetFeature].map(feature =>
            prepareFeatureForMap(largestTerritory(feature), referenceLongitude)
        );
        const bounds = L.geoJSON({ type: 'FeatureCollection', features }).getBounds();
        if (bounds.isValid()) {
            map.stop();
            map.fitBounds(bounds, {
                paddingTopLeft: [90, 70],
                paddingBottomRight: [90, 190],
                maxZoom: 7,
                animate: false
            });
        }
    }

    function pointInBoundingBox(point, bbox) {
        const lon = point[0];
        const lat = point[1];
        return lon >= bbox[0] && lon <= bbox[2] && lat >= bbox[1] && lat <= bbox[3];
    }

    function currentAttackTerritories() {
        const active = getActiveCountrySet();
        const events = continentTerritoryEvents();
        const ownership = getFullOwnershipState(events);
        const dividedCountries = new Set(
            events.filter(event => Number(event.percentage) < 100).map(event => event.loser)
        );
        const territories = [];

        featureByGameName.forEach((feature, originalName) => {
            if (dividedCountries.has(originalName)) return;
            const owner = ownership.ownerByCountry.get(originalName) || originalName;
            if (owner === attackerName || !active.has(owner)) return;
            territories.push({ name: owner, feature, bbox: bboxByGameName.get(originalName) || turf.bbox(feature) });
        });

        events.forEach(event => {
            if (Number(event.percentage) >= 100 || !Array.isArray(event.regions)) return;
            event.regions.forEach(region => {
                const owner = ownership.ownerByCountry.get(region.owner) || region.owner;
                if (owner === attackerName || !active.has(owner) || !region.geometry) return;
                const feature = turf.feature(region.geometry, { owner });
                territories.push({ name: owner, feature, bbox: turf.bbox(feature) });
            });
        });
        return territories;
    }

    function findFirstCountryHit(origin, bearing) {
        const candidates = currentAttackTerritories();

        const maxDistance = MAX_RAY_DISTANCE_KM[selectedContinent] || MAX_RAY_DISTANCE_KM.all;
        for (let distance = RAY_STEP_KM; distance <= maxDistance; distance += RAY_STEP_KM) {
            const point = turf.destination(origin, distance, bearing, { units: 'kilometers' });
            const coordinates = point.geometry.coordinates;
            for (const candidate of candidates) {
                const { name, feature, bbox } = candidate;
                if (!bbox || !pointInBoundingBox(coordinates, bbox)) continue;
                try {
                    if (turf.booleanPointInPolygon(point, feature)) {
                        return {
                            name,
                            point,
                            distance,
                            feature,
                            ownedTerritories: candidates
                                .filter(territory => territory.name === name)
                                .map(territory => territory.feature)
                        };
                    }
                } catch (error) {
                    console.warn(`Could not test ${name}.`, error);
                }
            }
        }
        return null;
    }

    function placeArrow(origin) {
        if (arrowMarker) map.removeLayer(arrowMarker);
        const coordinates = origin.geometry.coordinates;
        const displayLongitude = shiftLongitudeNear(
            coordinates[0],
            displayReferenceLongitude(coordinates[0])
        );
        const storedPng = localStorage.getItem('countryBattleRoyale_arrowPng');
        const fallbackArrow = `<div style="font-size:58px;color:#ffd54a;transform:rotate(${attackBearing - 90}deg);filter:drop-shadow(0 3px 4px #000)">➤</div>`;
        const html = storedPng
            ? `<img src="${storedPng}" alt="Attack arrow pointing ${Math.round(attackBearing)} degrees">`
            : fallbackArrow;
        const bearingRadians = attackBearing * Math.PI / 180;
        const arrowTailRadius = 24.5;
        const tailAnchorX = 42 - Math.sin(bearingRadians) * arrowTailRadius;
        const tailAnchorY = 42 + Math.cos(bearingRadians) * arrowTailRadius;
        const icon = L.divIcon({ className: 'attack-arrow-marker', html, iconSize: [84, 84], iconAnchor: [tailAnchorX, tailAnchorY] });
        arrowMarker = L.marker([coordinates[1], displayLongitude], {
            icon,
            pane: 'labelsPane',
            interactive: false,
            keyboard: false,
            zIndexOffset: 1000
        }).addTo(map);
    }

    function renderAttackRoute(origin, result) {
        attackLayer.clearLayers();
        const routePoints = [];
        const routeReferenceLongitude = displayReferenceLongitude(origin.geometry.coordinates[0]);
        const segmentCount = Math.max(8, Math.min(48, Math.ceil(result.distance / 120)));
        for (let index = 0; index <= segmentCount; index += 1) {
            const point = turf.destination(origin, result.distance * (index / segmentCount), attackBearing, { units: 'kilometers' });
            const coordinates = point.geometry.coordinates;
            routePoints.push([
                coordinates[1],
                shiftLongitudeNear(coordinates[0], routeReferenceLongitude)
            ]);
        }
        L.polyline(routePoints, {
            renderer: attackRenderer,
            className: 'attack-route-line',
            color: '#ff563f',
            weight: 4,
            opacity: 0.92,
            dashArray: '14 10',
            interactive: false
        }).addTo(attackLayer);
        const hitCoordinates = result.point.geometry.coordinates;
        L.circleMarker([
            hitCoordinates[1],
            shiftLongitudeNear(hitCoordinates[0], routeReferenceLongitude)
        ], {
            renderer: attackRenderer,
            radius: 8,
            color: '#fff0a4',
            weight: 3,
            fillColor: '#ff563f',
            fillOpacity: 0.9,
            interactive: false
        }).addTo(attackLayer);
    }

    function showAttackSummary(targetName) {
        const summary = document.getElementById('attack-summary');
        document.getElementById('attack-summary-from').textContent = attackerName;
        document.getElementById('attack-summary-to').textContent = targetName;
        summary.hidden = false;
    }

    function automaticAttackMapDelay(distanceKm) {
        const distance = Number.isFinite(distanceKm) ? distanceKm : 0;
        // Even neighbouring attacks remain visible long enough to understand;
        // long overseas or cross-continent routes get up to 2.5 extra seconds.
        return Math.round(Math.max(3500, Math.min(6000, 3400 + distance * 0.65)));
    }

    function scheduleAutomaticContinue(distanceKm) {
        if (automaticContinueTimer) window.clearTimeout(automaticContinueTimer);
        const continueButton = document.getElementById('continue-btn');
        const autoDelay = automaticAttackMapDelay(distanceKm);
        if (continueButton) continueButton.textContent = `Auto continuing in ${(autoDelay / 1000).toFixed(1)}s…`;
        automaticContinueTimer = window.setTimeout(() => {
            automaticContinueTimer = null;
            if (isAutoBattleRoyale() && selectedTarget) continueToBattle();
        }, autoDelay);
    }

    function highlightTarget(targetName, targetTerritories = null) {
        if (Array.isArray(targetTerritories) && targetTerritories.length) {
            const attackerCenter = centerByGameName.get(attackerName);
            const referenceLongitude = displayReferenceLongitude(
                attackerCenter ? attackerCenter.geometry.coordinates[0] : 0
            );
            const displayTerritories = targetTerritories.map(territory => {
                if (selectedContinent !== 'all') return prepareFeatureForMap(territory, referenceLongitude);
                const originalName = territory.properties && territory.properties.gameName;
                const originalCenter = originalName ? centerByGameName.get(originalName) : null;
                const territoryReference = originalCenter
                    ? originalCenter.geometry.coordinates[0]
                    : featureLabelPoint(territory).geometry.coordinates[0];
                return prepareFeatureForMap(territory, territoryReference);
            });
            L.geoJSON({ type: 'FeatureCollection', features: displayTerritories }, {
                pane: 'attackPane',
                style: {
                    color: '#ff5b4a',
                    weight: 3.2,
                    opacity: 1,
                    fillColor: '#b72d26',
                    fillOpacity: 0.2,
                    interactive: false
                }
            }).addTo(attackLayer);
            return;
        }
        countryLayer.eachLayer(layer => {
            if (layer.feature && layer.feature.properties.gameName === targetName) {
                layer.setStyle({ color: '#ff5b4a', weight: 3, fillColor: '#b72d26', fillOpacity: 0.52 });
                layer.bringToFront();
            }
        });
    }

    function runAttackSelection() {
        if (resolutionMode) {
            resolveTerritoryBattle();
            return;
        }
        if (browseMode) {
            selectedTarget = null;
            attackerName = null;
            attackLayer.clearLayers();
            document.getElementById('target-panel').style.display = 'none';
            document.getElementById('attack-summary').hidden = true;
            document.getElementById('territory-shares').hidden = true;
            fitSelectedArea();
            if (isAutoBattleRoyale()) {
                window.setTimeout(() => {
                    if (isAutoBattleRoyale()) window.location.href = 'wheel-screen.html';
                }, 1800);
            }
            return;
        }
        const origin = centerByGameName.get(attackerName);
        if (!origin) throw new Error(`No border geometry was found for ${attackerName}.`);

        placeArrow(origin);
        const result = findFirstCountryHit(origin, attackBearing);
        const defenderEl = document.getElementById('defender-name');
        const continueBtn = document.getElementById('continue-btn');

        if (!result) {
            selectedTarget = null;
            localStorage.removeItem('countryBattleRoyale_mapSelection');
            document.getElementById('attack-summary').hidden = true;
            attackLayer.clearLayers();
            placeArrow(origin);
            defenderEl.textContent = 'No country in this direction';
            continueBtn.disabled = true;
            if (isAutoBattleRoyale()) {
                defenderEl.textContent = 'No target — choosing a new direction';
                localStorage.removeItem('countryBattleRoyale_attackReady');
                localStorage.removeItem('countryBattleRoyale_attackBearing');
                localStorage.removeItem('countryBattleRoyale_arrowPng');
                if (isTrialMode()) localStorage.setItem('countryBattleRoyale_trialSequence', 'arrow');
                window.setTimeout(() => {
                    if (isAutoBattleRoyale()) window.location.href = 'arrow-screen.html';
                }, 2400);
            }
            return;
        }

        selectedTarget = result.name;
        selectedAttackDistance = result.distance;
        defenderEl.textContent = selectedTarget;
        continueBtn.disabled = false;
        renderAttackRoute(origin, result);
        showAttackSummary(selectedTarget);
        highlightTarget(selectedTarget, result.ownedTerritories);
        focusBattlePair(selectedTarget, result.feature);

        if (isAutoBattleRoyale()) {
            scheduleAutomaticContinue(result.distance);
        }

        const selection = {
            continent: selectedContinent,
            attacker: attackerName,
            defender: selectedTarget,
            bearing: attackBearing,
            distanceKm: Math.round(result.distance),
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('countryBattleRoyale_mapSelection', JSON.stringify(selection));

        if (isTrialMode()) {
            localStorage.setItem('countryBattleRoyale_trialCountry1', attackerName);
            localStorage.setItem('countryBattleRoyale_trialCountry2', selectedTarget);
        }
    }

    function readTerritoryEvents() {
        if (territoryEventsCache) return territoryEventsCache;
        try {
            const events = JSON.parse(localStorage.getItem('countryBattleRoyale_territoryEvents') || '[]');
            territoryEventsCache = Array.isArray(events) ? events : [];
            return territoryEventsCache;
        } catch (error) {
            console.warn('Could not read saved territory events.', error);
            territoryEventsCache = [];
            return territoryEventsCache;
        }
    }

    function saveTerritoryEvents(events) {
        const recentEvents = events.slice(-60);
        try {
            localStorage.setItem('countryBattleRoyale_territoryEvents', JSON.stringify(recentEvents));
            territoryEventsCache = recentEvents;
        } catch (error) {
            console.warn('Territory cache was full; keeping the most recent maps.', error);
            const fallbackEvents = recentEvents.slice(-20);
            localStorage.setItem('countryBattleRoyale_territoryEvents', JSON.stringify(fallbackEvents));
            territoryEventsCache = fallbackEvents;
        }
    }

    function seededRandom(seed) {
        let state = seed >>> 0;
        return function random() {
            state += 0x6D2B79F5;
            let value = state;
            value = Math.imul(value ^ value >>> 15, value | 1);
            value ^= value + Math.imul(value ^ value >>> 7, value | 61);
            return ((value ^ value >>> 14) >>> 0) / 4294967296;
        };
    }

    function findTerritoryNeighbours(loserName, winnerName) {
        const loserCenter = centerByGameName.get(loserName);
        if (!loserCenter) return [];
        const active = getActiveCountrySet();
        // Always use geographic distance. This works for both land borders and
        // islands, and avoids unreliable polygon-touch tests at simplified borders.
        return Array.from(active)
            .filter(name => name !== loserName && name !== winnerName && centerByGameName.has(name))
            .sort((first, second) => turf.distance(loserCenter, centerByGameName.get(first)) - turf.distance(loserCenter, centerByGameName.get(second)))
            .slice(0, 3);
    }

    function createDominantWinnerShares(winnerName, neighbourNames, requestedValue, seed) {
        if (!neighbourNames.length) return [{ name: winnerName, share: 100 }];
        const requestedPercentage = Math.max(1, Math.min(100, Number(requestedValue) || 100));
        const minimumWinningShare = 100 / (neighbourNames.length + 1) + 2;
        const winnerShare = Math.min(100, Math.max(requestedPercentage, minimumWinningShare));
        const owners = [{ name: winnerName, share: winnerShare }];
        const remaining = 100 - winnerShare;
        if (remaining <= 0) return owners;
        const random = seededRandom(seed || 1);
        const equalShare = remaining / neighbourNames.length;
        const safeJitter = Math.max(0, Math.min(0.16, (winnerShare - equalShare) / Math.max(1, equalShare * 3)));
        const weights = neighbourNames.map(() => 1 + (random() - 0.5) * safeJitter * 2);
        const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
        neighbourNames.forEach((name, index) => {
            owners.push({ name, share: remaining * (weights[index] / totalWeight) });
        });
        return owners;
    }

    function buildTerritoryOwners(pending) {
        const neighbours = findTerritoryNeighbours(pending.loser, pending.winner);
        return createDominantWinnerShares(pending.winner, neighbours, pending.percentage, pending.seed);
    }

    function normalizeTerritoryOwnerShares(event) {
        const neighbourNames = findTerritoryNeighbours(event.loser, event.winner);
        event.owners = createDominantWinnerShares(
            event.winner,
            neighbourNames,
            event.percentage,
            event.seed
        );
    }

    function createTerritoryEvent(pending) {
        return {
            ...pending,
            owners: buildTerritoryOwners(pending),
            appliedAt: new Date().toISOString()
        };
    }

    function simplifyCachedRegion(feature) {
        try {
            const areaKm2 = turf.area(feature) / 1000000;
            const tolerance = areaKm2 > 1000000 ? 0.025 : areaKm2 > 100000 ? 0.012 : 0.004;
            return turf.simplify(feature, { tolerance, highQuality: false, mutate: false });
        } catch (error) {
            return feature;
        }
    }

    function clipRingAtFront(ring, scoreCoordinate, threshold, keepHigher) {
        const coordinates = ring.length > 1
            && ring[0][0] === ring[ring.length - 1][0]
            && ring[0][1] === ring[ring.length - 1][1]
            ? ring.slice(0, -1)
            : ring.slice();
        if (coordinates.length < 3) return null;
        const output = [];
        let previous = coordinates[coordinates.length - 1];
        let previousScore = scoreCoordinate(previous);
        let previousInside = keepHigher ? previousScore >= threshold : previousScore <= threshold;

        coordinates.forEach(current => {
            const currentScore = scoreCoordinate(current);
            const currentInside = keepHigher ? currentScore >= threshold : currentScore <= threshold;
            if (currentInside !== previousInside) {
                const denominator = currentScore - previousScore;
                const ratio = Math.abs(denominator) < 1e-12 ? 0.5 : (threshold - previousScore) / denominator;
                output.push([
                    previous[0] + (current[0] - previous[0]) * ratio,
                    previous[1] + (current[1] - previous[1]) * ratio
                ]);
            }
            if (currentInside) output.push([current[0], current[1]]);
            previous = current;
            previousScore = currentScore;
            previousInside = currentInside;
        });

        if (output.length < 3) return null;
        output.push(output[0].slice());
        return output;
    }

    function clipFeatureAtFront(feature, scoreCoordinate, threshold, keepHigher) {
        const sourcePolygons = feature.geometry.type === 'Polygon'
            ? [feature.geometry.coordinates]
            : feature.geometry.coordinates;
        const clippedPolygons = [];
        sourcePolygons.forEach(polygon => {
            const outerRing = clipRingAtFront(polygon[0], scoreCoordinate, threshold, keepHigher);
            if (outerRing) clippedPolygons.push([outerRing]);
        });
        if (!clippedPolygons.length) return null;
        return clippedPolygons.length === 1
            ? turf.polygon(clippedPolygons[0])
            : turf.multiPolygon(clippedPolygons);
    }

    function directionalFrontSlice(remaining, origin, requestedArea) {
        const remainingArea = turf.area(remaining);
        if (requestedArea >= remainingArea * 0.995) return { slice: remaining, remainder: null };
        const territoryCenter = featureLabelPoint(remaining).geometry.coordinates;
        const referenceLongitude = territoryCenter[0];
        const adjustedOriginLongitude = shiftLongitudeNear(origin.geometry.coordinates[0], referenceLongitude);
        const latitudeScale = Math.cos(territoryCenter[1] * Math.PI / 180);
        let directionX = (adjustedOriginLongitude - referenceLongitude) * latitudeScale;
        let directionY = origin.geometry.coordinates[1] - territoryCenter[1];
        const directionLength = Math.hypot(directionX, directionY) || 1;
        directionX /= directionLength;
        directionY /= directionLength;
        const scoreCoordinate = coordinate => {
            const longitude = shiftLongitudeNear(coordinate[0], referenceLongitude);
            return longitude * latitudeScale * directionX + coordinate[1] * directionY;
        };

        let minimumScore = Infinity;
        let maximumScore = -Infinity;
        turf.coordEach(remaining, coordinate => {
            const score = scoreCoordinate(coordinate);
            minimumScore = Math.min(minimumScore, score);
            maximumScore = Math.max(maximumScore, score);
        });

        const targetArea = Math.max(1, Math.min(requestedArea, remainingArea * 0.985));
        let lowThreshold = minimumScore;
        let highThreshold = maximumScore;
        let bestSlice = null;
        let bestThreshold = (minimumScore + maximumScore) / 2;
        let bestDifference = Infinity;
        for (let iteration = 0; iteration < 9; iteration += 1) {
            const threshold = (lowThreshold + highThreshold) / 2;
            const candidate = clipFeatureAtFront(remaining, scoreCoordinate, threshold, true);
            const candidateArea = candidate ? turf.area(candidate) : 0;
            const difference = Math.abs(candidateArea - targetArea);
            if (candidate && difference < bestDifference) {
                bestSlice = candidate;
                bestThreshold = threshold;
                bestDifference = difference;
            }
            if (candidateArea > targetArea) lowThreshold = threshold;
            else highThreshold = threshold;
        }
        if (!bestSlice) return { slice: null, remainder: remaining };
        const remainder = clipFeatureAtFront(remaining, scoreCoordinate, bestThreshold, false);
        return { slice: bestSlice, remainder };
    }

    function partitionTerritoryByDirectionalFronts(loserFeature, event) {
        const totalArea = turf.area(loserFeature);
        let remaining = loserFeature;
        const winner = event.owners.find(owner => owner.name === event.winner) || event.owners[0];
        const otherOwners = event.owners.filter(owner => owner.name !== winner.name);
        const regions = [];

        const winnerOrigin = centerByGameName.get(winner.name) || centerByGameName.get(event.loser);
        const winnerResult = directionalFrontSlice(remaining, winnerOrigin, totalArea * (winner.share / 100));
        if (winnerResult.slice && winnerResult.remainder) {
            regions.push({ owner: winner.name, feature: winnerResult.slice });
            remaining = winnerResult.remainder;
        } else {
            return [{ owner: winner.name, feature: remaining }];
        }

        while (remaining && otherOwners.length > 1) {
            const remainingCenter = featureLabelPoint(remaining);
            const farthestIndex = otherOwners.reduce((selectedIndex, owner, index) => {
                const ownerCenter = centerByGameName.get(owner.name);
                const selectedCenter = centerByGameName.get(otherOwners[selectedIndex].name);
                if (!ownerCenter) return selectedIndex;
                if (!selectedCenter) return index;
                return turf.distance(ownerCenter, remainingCenter) > turf.distance(selectedCenter, remainingCenter)
                    ? index
                    : selectedIndex;
            }, 0);
            const owner = otherOwners.splice(farthestIndex, 1)[0];
            const origin = centerByGameName.get(owner.name) || centerByGameName.get(event.loser);
            const result = directionalFrontSlice(remaining, origin, totalArea * (owner.share / 100));
            if (!result.slice || !result.remainder) {
                otherOwners.push(owner);
                break;
            }
            regions.push({ owner: owner.name, feature: result.slice });
            remaining = result.remainder;
        }

        if (remaining) {
            const finalOwner = otherOwners[0] || winner;
            regions.push({ owner: finalOwner.name, feature: remaining });
        }
        return regions;
    }

    function ensureTerritoryRegions(event) {
        if (event.cacheVersion === 4 && Array.isArray(event.regions) && event.regions.length) return false;
        const loserFeature = featureByGameName.get(event.loser);
        if (!loserFeature || !Array.isArray(event.owners)) return false;

        if (Number(event.percentage) >= 100) {
            event.regions = [{
                owner: event.winner,
                geometry: simplifyCachedRegion(loserFeature).geometry
            }];
            event.cacheVersion = 4;
            event.partitionMethod = 'connected-directional-fronts';
            return true;
        }

        normalizeTerritoryOwnerShares(event);
        const loserCenter = centerByGameName.get(event.loser) || calculateFixedCenter(loserFeature);
        const mapReadyLoserFeature = prepareFeatureForMap(loserFeature, loserCenter.geometry.coordinates[0]);
        const lightweightLoserFeature = simplifyCachedRegion(mapReadyLoserFeature);
        const partitionedRegions = partitionTerritoryByDirectionalFronts(lightweightLoserFeature, event);
        const dividedArea = partitionedRegions.reduce((sum, region) => sum + turf.area(region.feature), 0) || 1;
        event.regions = partitionedRegions.map(region => ({
            owner: region.owner,
            geometry: simplifyCachedRegion(region.feature).geometry
        }));
        event.owners = partitionedRegions.map(region => ({
            name: region.owner,
            share: turf.area(region.feature) / dividedArea * 100
        }));
        event.cacheVersion = 4;
        event.partitionMethod = 'connected-directional-fronts';
        return true;
    }

    function applyPendingTerritoryBattle() {
        if (!pendingBattle || pendingBattle.continent !== selectedContinent) return null;
        const events = readTerritoryEvents();
        let event = events.find(saved => saved.id === pendingBattle.id);
        let changed = false;
        if (!event) {
            event = createTerritoryEvent(pendingBattle);
            events.push(event);
            updateEliminationFromTerritory(event);
            changed = true;
        }
        if (ensureTerritoryRegions(event)) changed = true;
        if (changed) saveTerritoryEvents(events);

        if (!resolutionMode) {
            localStorage.removeItem('countryBattleRoyale_pendingTerritoryBattle');
            localStorage.removeItem('countryBattleRoyale_mapMode');
        }
        return event;
    }

    function renderTerritoryEvent(event) {
        if (Number(event.percentage) >= 100) return;
        const loserFeature = featureByGameName.get(event.loser);
        const referenceCenter = centerByGameName.get(event.winner) || centerByGameName.get(event.loser);
        if (!loserFeature || !referenceCenter || !Array.isArray(event.regions)) return;
        const referenceLongitude = displayReferenceLongitude(referenceCenter.geometry.coordinates[0]);
        const loserDisplayFeature = prepareFeatureForMap(loserFeature, referenceLongitude);
        L.geoJSON(loserDisplayFeature, {
            pane: 'territoryPane',
            style: {
                color: '#276f79',
                weight: 2.7,
                opacity: 1,
                fillColor: colorForCountry(event.winner),
                fillOpacity: 1
            },
            onEachFeature(feature, layer) {
                layer.bindTooltip(`${event.winner} territory`, { sticky: true, className: 'country-tooltip' });
            }
        }).addTo(territoryLayer);
        const features = event.regions.map(region => {
            const regionFeature = turf.feature(region.geometry, { owner: region.owner, formerOwner: event.loser });
            const displayFeature = prepareFeatureForMap(regionFeature, referenceLongitude);
            displayFeature.properties = {
                ...(displayFeature.properties || {}),
                owner: region.owner,
                formerOwner: event.loser
            };
            return displayFeature;
        });
        L.geoJSON({ type: 'FeatureCollection', features }, {
            pane: 'territoryPane',
            style(feature) {
                const ownerColor = colorForCountry(feature.properties.owner);
                return {
                    color: ownerColor,
                    weight: 1.15,
                    opacity: 1,
                    fillColor: ownerColor,
                    fillOpacity: 1
                };
            },
            onEachFeature(feature, layer) {
                layer.bindTooltip(`${feature.properties.owner} territory`, { sticky: true, className: 'country-tooltip' });
            }
        }).addTo(territoryLayer);
    }

    function renderFullOwnershipGroups(events) {
        const ownership = getFullOwnershipState(events);
        ownership.groups.forEach((members, owner) => {
            if (members.length < 2) return;
            connectedOwnershipComponents(members).forEach(component => {
                ownershipRenderParts(component).forEach(part => {
                    // Russia is already painted once in the base country layer
                    // with its effective owner's color. Avoid a second 10m draw.
                    if (part.length === 1 && part[0] === 'Russia') return;
                    const displayPart = mergeCountryFeatures(part);
                    if (!displayPart) return;
                    const displayFeature = prepareFeatureForMap(
                        displayPart,
                        ownershipPartReference(part, owner)
                    );
                    L.geoJSON(displayFeature, {
                        pane: 'territoryPane',
                        style: {
                            color: '#276f79',
                            weight: 2.7,
                            opacity: 1,
                            fillColor: colorForCountry(owner),
                            fillOpacity: 1
                        },
                        onEachFeature(feature, layer) {
                            layer.bindTooltip(owner, { sticky: true, className: 'country-tooltip' });
                        }
                    }).addTo(territoryLayer);
                });
            });
        });
    }

    function renderStoredTerritories() {
        if (!territoryLayer) return;
        territoryLayer.clearLayers();
        const events = continentTerritoryEvents();
        let cacheChanged = false;
        events.forEach(event => {
            if (ensureTerritoryRegions(event)) cacheChanged = true;
        });
        if (cacheChanged) {
            const allEvents = readTerritoryEvents();
            const updatedById = new Map(events.map(event => [event.id, event]));
            saveTerritoryEvents(allEvents.map(event => updatedById.get(event.id) || event));
        }
        renderFullOwnershipGroups(events);
        events.forEach(renderTerritoryEvent);
    }

    function refreshOwnershipDisplay() {
        renderCountries();
        renderStoredTerritories();
        renderCountryLabels();
    }

    function updateEliminationFromTerritory(event) {
        if (typeof initializeCountryData === 'function') initializeCountryData();
        const data = getCurrentContinentData();
        if (!data || !data.countries[event.loser]) return;
        data.countries[event.loser].eliminated = true;
        data.eliminatedCountries = Array.isArray(data.eliminatedCountries) ? data.eliminatedCountries : [];
        data.eliminatedCountries = data.eliminatedCountries.filter(name => name !== event.loser);
        data.eliminatedCountries.push(event.loser);
        if (typeof saveBattleData === 'function') saveBattleData();
    }

    function resolveTerritoryBattle() {
        if (!pendingBattle) return;
        const events = readTerritoryEvents();
        let event = events.find(saved => saved.id === pendingBattle.id);
        if (!event) {
            event = applyPendingTerritoryBattle();
            if (!event) return;
        }

        selectedTarget = event.loser;
        document.getElementById('target-panel').style.display = 'none';
        document.getElementById('attack-summary').hidden = true;
        renderTerritoryShares(event);
        settleTerritoryReview(event);
        if (isTrialMode()) document.getElementById('trial-wheel-return').hidden = false;
        focusCountry(event.loser, 5.5, false, true);
        if (isAutoBattleRoyale()) {
            window.setTimeout(() => {
                if (isAutoBattleRoyale()) window.location.href = 'wheel-screen.html';
            }, 5000);
        }
    }

    function settleTerritoryReview(event) {
        localStorage.removeItem('countryBattleRoyale_pendingTerritoryBattle');
        localStorage.removeItem('countryBattleRoyale_mapMode');
        localStorage.removeItem('countryBattleRoyale_mapSelection');
        localStorage.removeItem('countryBattleRoyale_attackReady');
        if (isTrialMode()) {
            const countedEvent = localStorage.getItem('countryBattleRoyale_lastCountedTerritoryEvent');
            if (countedEvent !== event.id) {
                const used = parseInt(localStorage.getItem('countryBattleRoyale_trialBattles') || '0', 10);
                localStorage.setItem('countryBattleRoyale_trialBattles', (used + 1).toString());
                localStorage.setItem('countryBattleRoyale_lastCountedTerritoryEvent', event.id);
            }
            localStorage.setItem('countryBattleRoyale_trialSequence', 'wheel');
            localStorage.removeItem('countryBattleRoyale_trialCountry1');
            localStorage.removeItem('countryBattleRoyale_trialCountry2');
        }
    }

    function continueToBattle() {
        if (resolutionMode) return;
        if (!selectedTarget) return;
        localStorage.removeItem('countryBattleRoyale_attackReady');
        if (isTrialMode()) localStorage.setItem('countryBattleRoyale_trialSequence', 'battle');
        window.location.href = 'index.html';
    }

    function readAttackState() {
        const sequenceRequiresBrowsing = browseMode;
        try {
            pendingBattle = JSON.parse(localStorage.getItem('countryBattleRoyale_pendingTerritoryBattle') || 'null');
        } catch (error) {
            pendingBattle = null;
        }
        resolutionMode = !!pendingBattle && pendingBattle.continent === selectedContinent;

        if (resolutionMode) {
            browseMode = false;
            attackerName = pendingBattle.winner;
            selectedTarget = pendingBattle.loser;
            attackBearing = Number(pendingBattle.bearing) || 0;
            const eligible = getCountriesByContinent(selectedContinent);
            if (!eligible[attackerName] || !eligible[selectedTarget]) {
                window.location.replace('wheel-screen.html');
                return false;
            }
            document.getElementById('attacker-name').textContent = attackerName;
            document.getElementById('defender-name').textContent = selectedTarget;
            return true;
        }

        if (sequenceRequiresBrowsing) {
            attackerName = null;
            selectedTarget = null;
            return true;
        }

        attackerName = localStorage.getItem('wheelSelectedCountry');
        if (isTrialMode()) attackerName = localStorage.getItem('countryBattleRoyale_trialCountry1') || attackerName;
        const eligible = getCountriesByContinent(selectedContinent);
        if (!attackerName || !eligible[attackerName]) {
            browseMode = true;
            attackerName = null;
            return true;
        }

        if (!getActiveCountrySet().has(attackerName)) {
            const latestResult = readTerritoryEvents()
                .filter(event => event.continent === selectedContinent && event.loser === attackerName)
                .sort((first, second) => String(second.createdAt || '').localeCompare(String(first.createdAt || '')))[0];
            if (!latestResult) {
                browseMode = true;
                attackerName = null;
                return true;
            }
            pendingBattle = latestResult;
            resolutionMode = true;
            attackerName = latestResult.winner;
            selectedTarget = latestResult.loser;
            attackBearing = Number(latestResult.bearing) || 0;
            document.getElementById('attacker-name').textContent = attackerName;
            document.getElementById('defender-name').textContent = selectedTarget;
            return true;
        }

        const storedBearing = localStorage.getItem('countryBattleRoyale_attackBearing');
        const attackReady = localStorage.getItem('countryBattleRoyale_attackReady') === 'true';
        if (!attackReady || storedBearing === null) {
            browseMode = true;
            attackerName = null;
            return true;
        }
        const rawBearing = Number(storedBearing);
        attackBearing = Number.isFinite(rawBearing) ? ((rawBearing % 360) + 360) % 360 : 0;

        document.getElementById('attacker-name').textContent = attackerName;
        document.getElementById('bearing-value').textContent = `${Math.round(attackBearing)}° bearing`;
        document.getElementById('bearing-arrow').style.transform = `rotate(${attackBearing - 90}deg)`;
        return true;
    }

    function showLoadError(error) {
        console.error(error);
        const loading = document.getElementById('map-loading');
        loading.innerHTML = `<strong>Map could not be prepared</strong><span>${error.message || 'Check your connection and try again.'}</span><button class="secondary-map-btn" onclick="window.location.reload()">Try Again</button>`;
    }

    async function start() {
        if (!guardAccessAndSequence() || !readAttackState()) return;
        if (!window.L || !window.topojson || !window.turf) {
            showLoadError(new Error('Required map libraries did not load.'));
            return;
        }
        if (typeof initializeCountryData === 'function') initializeCountryData();
        initMapAutoModeButton();
        initMapVolumeControl();
        initMap();
        try {
            await loadBordersAndOrigins();
            document.getElementById('map-loading').classList.add('hidden');
            runAttackSelection();
        } catch (error) {
            showLoadError(error);
        }
    }

    document.addEventListener('DOMContentLoaded', start);
})();
