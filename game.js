// Access Key Management - Tier System
const ACCESS_KEY_STORAGE = 'countryBattleRoyale_accessKey';
const ACCESS_TIER_STORAGE = 'countryBattleRoyale_accessTier';
const TRIAL_MODE_STORAGE = 'countryBattleRoyale_trialMode';
const TRIAL_BATTLES_STORAGE = 'countryBattleRoyale_trialBattles';
const TRIAL_DATE_STORAGE = 'countryBattleRoyale_trialDate';

// Tier definitions
const ACCESS_TIERS = {
    ULTIMATE: {
        name: 'Ultimate Access',
        price: '€12.99',
        features: ['All continents', 'All features', 'Remove unlimited countries'],
        continents: ['all'],
        maxRemovals: 9999
    },
    STANDARD: {
        name: 'Standard Access',
        price: '€4.99',
        features: ['Single continent OR World', 'All features', 'Remove up to 50 countries'],
        continents: [], // will be set per key
        maxRemovals: 50
    },
    TRIAL: {
        name: 'Trial Mode',
        price: 'Free',
        features: ['World only', '5 battles per day', 'Enforced sequence'],
        continents: ['all'],
        maxRemovals: 0,
        maxBattlesPerDay: 5
    }
};

// Trial system functions
function isTrialMode() {
    return localStorage.getItem(TRIAL_MODE_STORAGE) === 'true';
}

function isAutoBattleRoyale() {
    return localStorage.getItem('countryBattleRoyale_autoMode') === 'true';
}

function isControversialMatch(country1, country2) {
    const rules = window.CountryBattleMapSoundRules;
    if (!rules || !Array.isArray(rules.controversialPairs)) return false;
    const key = [country1, country2].sort().join('|');
    return rules.controversialPairs.some(pair => pair.slice().sort().join('|') === key);
}

function configureBattleSpeedForMatch() {
    const slider = document.getElementById('battle-speed');
    const controversial = isControversialMatch(selectedCountries.country1, selectedCountries.country2);
    const savedSpeed = parseInt(localStorage.getItem('battleSpeedSetting') || '2', 10);
    const userSpeed = [1, 2, 3].includes(savedSpeed) ? savedSpeed : 2;
    battleSpeed.current = controversial ? 1 : userSpeed;
    if (slider) {
        slider.value = String(battleSpeed.current);
        slider.disabled = controversial;
        slider.title = controversial
            ? 'Controversial battles automatically use slow speed.'
            : '';
    }
    return controversial;
}

function enableTrialMode() {
    localStorage.setItem(TRIAL_MODE_STORAGE, 'true');
    resetTrialBattlesIfNewDay();
    // Force trial users to use 'all' (world) continent
    localStorage.setItem('selectedContinent', 'all');
}

function getTrialBattlesUsed() {
    resetTrialBattlesIfNewDay();
    return parseInt(localStorage.getItem(TRIAL_BATTLES_STORAGE) || '0', 10);
}

function getTrialBattlesRemaining() {
    return ACCESS_TIERS.TRIAL.maxBattlesPerDay - getTrialBattlesUsed();
}

function incrementTrialBattle() {
    const used = getTrialBattlesUsed();
    localStorage.setItem(TRIAL_BATTLES_STORAGE, (used + 1).toString());
}

function hasTrialBattlesRemaining() {
    return getTrialBattlesRemaining() > 0;
}

function resetTrialBattlesIfNewDay() {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem(TRIAL_DATE_STORAGE);
    
    if (storedDate !== today) {
        localStorage.setItem(TRIAL_DATE_STORAGE, today);
        localStorage.setItem(TRIAL_BATTLES_STORAGE, '0');
    }
}

function disableTrialMode() {
    localStorage.removeItem(TRIAL_MODE_STORAGE);
    localStorage.removeItem(TRIAL_BATTLES_STORAGE);
    localStorage.removeItem(TRIAL_DATE_STORAGE);
}

// Trial sequence management
const TRIAL_SEQUENCE_STORAGE = 'countryBattleRoyale_trialSequence';
const TRIAL_COUNTRY1_STORAGE = 'countryBattleRoyale_trialCountry1';
const TRIAL_COUNTRY2_STORAGE = 'countryBattleRoyale_trialCountry2';

function setTrialSequenceStep(step) {
    // step: 'wheel', 'arrow', 'map', 'battle', or 'complete'
    localStorage.setItem(TRIAL_SEQUENCE_STORAGE, step);
}

function getTrialSequenceStep() {
    return localStorage.getItem(TRIAL_SEQUENCE_STORAGE) || 'wheel';
}

function setTrialCountry1(countryName) {
    localStorage.setItem(TRIAL_COUNTRY1_STORAGE, countryName);
}

function getTrialCountry1() {
    return localStorage.getItem(TRIAL_COUNTRY1_STORAGE);
}

function setTrialCountry2(countryName) {
    localStorage.setItem(TRIAL_COUNTRY2_STORAGE, countryName);
}

function getTrialCountry2() {
    return localStorage.getItem(TRIAL_COUNTRY2_STORAGE);
}

function clearTrialSequenceData() {
    localStorage.removeItem(TRIAL_SEQUENCE_STORAGE);
    localStorage.removeItem(TRIAL_COUNTRY1_STORAGE);
    localStorage.removeItem(TRIAL_COUNTRY2_STORAGE);
}

function resetTrialSequence() {
    clearTrialSequenceData();
    setTrialSequenceStep('wheel');
}

// Storage for used keys
const USED_KEYS_STORAGE = 'countryBattleRoyale_usedKeys';

// Function to validate access key with server
async function validateAccessKey(key, chosenContinent = null) {
    try {
        const usedKeysStr = localStorage.getItem(USED_KEYS_STORAGE) || '';
        const usedKeys = usedKeysStr ? usedKeysStr.split(',').map(k => k.trim()).filter(k => k) : [];
        const payload = { key, usedKeys };
        if (chosenContinent) {
            payload.chosenContinent = chosenContinent;
        }
        
        const response = await fetch('/.netlify/functions/validateKey', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            console.error('Validation request failed:', response.status);
            return { valid: false, error: 'SERVER_ERROR', message: 'Failed to validate key. Please try again.' };
        }

        return await response.json();
    } catch (error) {
        console.error('Error validating access key:', error);
        return { valid: false, error: 'NETWORK_ERROR', message: 'Network error. Please check your connection.' };
    }
}


// Function to mark a key as used
function markKeyAsUsed(key) {
    const usedKeysStr = localStorage.getItem(USED_KEYS_STORAGE) || '';
    const usedKeys = usedKeysStr ? usedKeysStr.split(',').map(k => k.trim()).filter(k => k) : [];
    
    if (!usedKeys.includes(key)) {
        usedKeys.push(key);
        localStorage.setItem(USED_KEYS_STORAGE, usedKeys.join(','));
    }
    // Don't delete from VALID_ACCESS_KEYS - we need it for validation
}

// Function to check if a key has been used
function isKeyUsed(key) {
    const usedKeysStr = localStorage.getItem(USED_KEYS_STORAGE) || '';
    const usedKeys = usedKeysStr ? usedKeysStr.split(',').map(k => k.trim()).filter(k => k) : [];
    return usedKeys.includes(key);
}

function checkAccessKey() {
    // Check if trial mode is enabled
    if (isTrialMode()) {
        return true; // Trial users have limited access
    }
    
    const storedKey = localStorage.getItem(ACCESS_KEY_STORAGE);
    const storedTier = localStorage.getItem(ACCESS_TIER_STORAGE);
    if (storedKey && storedTier) {
        return true;
    }
    return false;
}

function getAccessInfo() {
    // Check if trial mode is enabled
    if (isTrialMode()) {
        return ACCESS_TIERS.TRIAL;
    }
    
    const storedKey = localStorage.getItem(ACCESS_KEY_STORAGE);
    const storedTier = localStorage.getItem(ACCESS_TIER_STORAGE);
    const storedContinents = localStorage.getItem('countryBattleRoyale_continents');
    
    if (storedKey && storedTier) {
        const keyInfo = {
            tier: storedTier,
            continents: storedContinents ? JSON.parse(storedContinents) : ['all']
        };
        
        // Check if there are additional continents from multiple Standard keys
        const additionalContinents = localStorage.getItem('countryBattleRoyale_additionalContinents');
        if (additionalContinents) {
            try {
                const continents = JSON.parse(additionalContinents);
                return {
                    tier: storedTier,
                    continents: continents
                };
            } catch (e) {
                return keyInfo;
            }
        }
        
        return keyInfo;
    }
    return null;
}

function hasAccessToContinent(continent) {
    const accessInfo = getAccessInfo();
    if (!accessInfo) return false;
    
    // Trial mode: only 'all' (world) is accessible
    if (isTrialMode()) {
        return continent === 'all';
    }
    
    // Ultimate tier: 'all' grants access to everything
    if (accessInfo.tier === 'ULTIMATE' && accessInfo.continents.includes('all')) {
        return true;
    }
    
    // Standard tier: check for direct continent match
    return accessInfo.continents.includes(continent);
}

const CONTINENT_CHOICE_OPTIONS = [
    { value: 'americas', label: 'Americas', icon: '🌎' },
    { value: 'europe', label: 'Europe', icon: '🌍' },
    { value: 'asia_australia', label: 'Asia + Australia', icon: '🌏' },
    { value: 'africa', label: 'Africa', icon: '🌍' },
    { value: 'all', label: 'Worldwide', icon: '🌐' }
];

function resetContinentChoiceView() {
    const mainView = document.getElementById('accessMainView');
    const choiceView = document.getElementById('continentChoiceView');
    if (mainView) mainView.style.display = '';
    if (choiceView) choiceView.style.display = 'none';
}

function openContinentChoiceStep(availableContinents, onConfirm) {
    const mainView = document.getElementById('accessMainView');
    const choiceView = document.getElementById('continentChoiceView');
    const grid = document.getElementById('continentChoiceGrid');
    const confirmBtn = document.getElementById('confirmContinentChoice');
    const cancelBtn = document.getElementById('cancelContinentChoice');

    if (!mainView || !choiceView || !grid || !confirmBtn || !cancelBtn) return;

    const currentAccess = getAccessInfo();
    const ownedContinents = (currentAccess && currentAccess.tier === 'STANDARD' && Array.isArray(currentAccess.continents))
        ? currentAccess.continents
        : [];
    const allowedSet = Array.isArray(availableContinents) && availableContinents.length > 0
        ? new Set(availableContinents)
        : null;

    let selectedContinent = null;
    grid.innerHTML = '';

    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    newConfirmBtn.disabled = true;
    newConfirmBtn.textContent = 'Unlock Selected Region';

    const newCancelBtn = cancelBtn.cloneNode(true);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

    CONTINENT_CHOICE_OPTIONS.forEach(opt => {
        if (allowedSet && !allowedSet.has(opt.value)) return;
        const alreadyOwned = ownedContinents.includes(opt.value);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'continent-choice-card';
        card.dataset.continent = opt.value;
        card.disabled = alreadyOwned;
        card.innerHTML = `
            <span class="continent-choice-icon">${opt.icon}</span>
            <span>${opt.label}</span>
            <span class="continent-choice-status">${alreadyOwned ? '✅ Already unlocked' : 'Click to select'}</span>
        `;

        if (!alreadyOwned) {
            card.addEventListener('click', () => {
                grid.querySelectorAll('.continent-choice-card').forEach(el => {
                    el.classList.remove('selected');
                    const statusEl = el.querySelector('.continent-choice-status');
                    if (statusEl && !el.disabled) statusEl.textContent = 'Click to select';
                });
                card.classList.add('selected');
                const statusEl = card.querySelector('.continent-choice-status');
                if (statusEl) statusEl.textContent = 'Selected';
                selectedContinent = opt.value;
                newConfirmBtn.disabled = false;
                newConfirmBtn.textContent = `Unlock ${opt.label}`;
            });
        }

        grid.appendChild(card);
    });

    newCancelBtn.addEventListener('click', () => {
        resetContinentChoiceView();
    });

    newConfirmBtn.addEventListener('click', async () => {
        if (!selectedContinent) return;
        newConfirmBtn.disabled = true;
        const prevText = newConfirmBtn.textContent;
        newConfirmBtn.textContent = 'Activating...';
        try {
            await onConfirm(selectedContinent);
        } finally {
            newConfirmBtn.disabled = false;
            newConfirmBtn.textContent = prevText;
        }
    });

    mainView.style.display = 'none';
    choiceView.style.display = 'block';
}

function showAccessModal() {
    resetContinentChoiceView();
    const modal = document.getElementById('accessKeyModal');
    if (modal) {
        modal.classList.add('active');
        document.body.classList.add('access-blocked');
    }
}

function hideAccessModal() {
    resetContinentChoiceView();
    const modal = document.getElementById('accessKeyModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('access-blocked');
    }
}

async function initAccessKeySystem() {
    const hasAccess = checkAccessKey();
    
    // Hide trial tier card if user already used trial today
    const trialUsedToday = localStorage.getItem('countryBattleRoyale_trialDate') === new Date().toDateString();
    const trialCard = document.getElementById('trialTierCard');
    if (trialCard && trialUsedToday) {
        trialCard.style.display = 'none';
    }
    
    // Show/hide close button based on access status
    const closeBtn = document.getElementById('accessModalClose');
    if (closeBtn && hasAccess) {
        closeBtn.style.display = 'block';
        closeBtn.addEventListener('click', hideAccessModal);
    }
    
    if (!hasAccess) {
        showAccessModal();
    }

    // Submit access key button
    const submitBtn = document.getElementById('submitAccessKey');
    const accessInput = document.getElementById('accessKeyInput');
    
    if (submitBtn && accessInput) {
        // Remove any existing listeners
        const newSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        
        newSubmitBtn.addEventListener('click', async () => {
            const enteredKey = accessInput.value.trim().toUpperCase();
            
            if (!enteredKey) {
                showNotification('❌ Please enter an access key.', 'error');
                return;
            }
            
            // Disable button and show loading
            newSubmitBtn.disabled = true;
            newSubmitBtn.textContent = 'Validating...';
            
            try {
                // Validate key with server
                const validation = await validateAccessKey(enteredKey);
                
                if (!validation.valid) {
                    showNotification(`❌ ${validation.message}`, 'error');
                    accessInput.value = '';
                    accessInput.focus();
                    return;
                }
                
                // Key is valid!
                const newKeyInfo = {
                    tier: validation.tier,
                    continents: validation.continents,
                    maxRemovals: validation.maxRemovals
                };

                const existingKey = localStorage.getItem(ACCESS_KEY_STORAGE);
                const existingTier = localStorage.getItem(ACCESS_TIER_STORAGE);

                if (existingKey && existingTier === 'ULTIMATE' && newKeyInfo.tier !== 'ULTIMATE') {
                    showNotification('ℹ️ You already have Ultimate Access (all continents unlocked).', 'info');
                    accessInput.value = '';
                    hideAccessModal();
                    return;
                }

                const finalizeActivation = (finalKeyInfo, chosenLabel = null, isServerManaged = false) => {
                    // Mark static keys as used locally; server-managed keys enforce locking on the server
                    if (!isServerManaged) {
                        markKeyAsUsed(enteredKey);
                    }

                    // Disable trial mode when activating a paid key
                    if (isTrialMode()) {
                        disableTrialMode();
                    }

                    // Handle multiple keys or upgrade
                    if (existingKey && existingTier) {
                        // If new key is Ultimate, upgrade/replace
                        if (finalKeyInfo.tier === 'ULTIMATE') {
                            localStorage.setItem(ACCESS_KEY_STORAGE, enteredKey);
                            localStorage.setItem(ACCESS_TIER_STORAGE, finalKeyInfo.tier);
                            localStorage.setItem('countryBattleRoyale_continents', JSON.stringify(finalKeyInfo.continents));
                            localStorage.removeItem('countryBattleRoyale_additionalContinents');
                            showNotification('✅ Upgraded to Ultimate Access! All continents unlocked!', 'success');
                        }
                        // If both are Standard, accumulate continents
                        else if (existingTier === 'STANDARD' && finalKeyInfo.tier === 'STANDARD') {
                            const currentAccess = getAccessInfo();
                            const existingContinents = (currentAccess && Array.isArray(currentAccess.continents))
                                ? currentAccess.continents
                                : JSON.parse(localStorage.getItem('countryBattleRoyale_continents') || '[]');
                            const combinedContinents = [...new Set([...existingContinents, ...finalKeyInfo.continents])];
                            localStorage.setItem(ACCESS_KEY_STORAGE, enteredKey);
                            localStorage.setItem(ACCESS_TIER_STORAGE, 'STANDARD');
                            localStorage.setItem('countryBattleRoyale_continents', JSON.stringify(combinedContinents));
                            localStorage.setItem('countryBattleRoyale_additionalContinents', JSON.stringify(combinedContinents));
                            if (finalKeyInfo.continents[0]) {
                                localStorage.setItem('selectedContinent', finalKeyInfo.continents[0]);
                            }
                            showNotification(
                                chosenLabel
                                    ? `✅ ${chosenLabel} unlocked! You now have access to multiple regions.`
                                    : '✅ Access key added! You now have access to multiple continents.',
                                'success'
                            );
                        }
                    } else {
                        // First key activation
                        localStorage.setItem(ACCESS_KEY_STORAGE, enteredKey);
                        localStorage.setItem(ACCESS_TIER_STORAGE, finalKeyInfo.tier);
                        localStorage.setItem('countryBattleRoyale_continents', JSON.stringify(finalKeyInfo.continents));
                        if (finalKeyInfo.continents[0]) {
                            localStorage.setItem('selectedContinent', finalKeyInfo.continents[0]);
                        }
                        const tierName = ACCESS_TIERS[finalKeyInfo.tier].name;
                        showNotification(
                            chosenLabel
                                ? `✅ ${chosenLabel} unlocked! Welcome!`
                                : `✅ ${tierName} activated! Welcome!`,
                            'success'
                        );
                    }

                    hideAccessModal();

                    // Redirect to wheel-screen after successful activation
                    setTimeout(() => {
                        window.location.href = 'wheel-screen.html';
                    }, 1500);
                };

                if (validation.requiresContinentChoice) {
                    openContinentChoiceStep(validation.availableContinents, async (chosenContinent) => {
                        let resolvedContinents = [chosenContinent];
                        if (validation.serverManaged) {
                            const confirmResult = await validateAccessKey(enteredKey, chosenContinent);
                            if (!confirmResult.valid) {
                                showNotification(`❌ ${confirmResult.message || 'Could not save continent choice.'}`, 'error');
                                return;
                            }
                            if (Array.isArray(confirmResult.continents) && confirmResult.continents.length > 0) {
                                resolvedContinents = confirmResult.continents;
                            }
                        }
                        const chosenOption = CONTINENT_CHOICE_OPTIONS.find(opt => opt.value === resolvedContinents[0]);
                        finalizeActivation(
                            { ...newKeyInfo, continents: resolvedContinents },
                            chosenOption ? chosenOption.label : resolvedContinents[0],
                            Boolean(validation.serverManaged)
                        );
                    });
                    return;
                }

                const restoredOption = validation.restored && Array.isArray(newKeyInfo.continents)
                    ? CONTINENT_CHOICE_OPTIONS.find(opt => opt.value === newKeyInfo.continents[0])
                    : null;
                finalizeActivation(
                    newKeyInfo,
                    restoredOption ? restoredOption.label : null,
                    Boolean(validation.serverManaged)
                );
            } catch (error) {
                console.error('Error during key validation:', error);
                showNotification('❌ Failed to validate key. Please try again.', 'error');
                accessInput.value = '';
                accessInput.focus();
            } finally {
                // Re-enable button
                newSubmitBtn.disabled = false;
                newSubmitBtn.textContent = 'Activate Key';
            }
        });

        // Allow Enter key to submit
        accessInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                newSubmitBtn.click();
            }
        });
    }

    // Tier selection buttons
    const tierButtons = document.querySelectorAll('[data-tier]');
    tierButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tier = btn.getAttribute('data-tier');
            
            // Handle Trial tier
            if (tier === 'TRIAL') {
                enableTrialMode();
                showNotification('✅ Trial Mode activated! You have 5 battles per day. Starting with Country Wheel...', 'success');
                hideAccessModal();
                
                // Redirect to wheel-screen for trial users (enforced sequence)
                setTimeout(() => {
                    window.location.href = 'wheel-screen.html';
                }, 1500);
                return;
            }
            
            const tierInfo = ACCESS_TIERS[tier];
            
            // Open Buy Me a Coffee with tier info in URL (for tracking)
            const bmcUrl = `https://buymeacoffee.com/countrybattleroyale`;
            window.open(bmcUrl, '_blank');
            
            showNotification(`🔄 Redirecting to payment for ${tierInfo.name}...`, 'info');
        });
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        font-family: 'Orbitron', sans-serif;
        font-size: 1rem;
        z-index: 10001;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        animation: slideDown 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize access key system on page load
document.addEventListener('DOMContentLoaded', () => {
    initAccessKeySystem();
});

// Game state management
let selectedCountries = {
    country1: null,
    country2: null
};

let isBattling = false;

// === Sound System (normalized & trimmed) ===
// Configuration: battle sound files and their desired maximum playback duration.
const soundConfig = {
    explosion: { file: 'sound-effects/battles/Big Explosion Sound Effect-[AudioTrimmer.com].mp3', maxDuration: 500 },
    lightning: { file: 'sound-effects/battles/Minecraft lightning bolt sound effect(1)-[AudioTrimmer.com].mp3', maxDuration: 2800 },
    tsunami: { file: 'sound-effects/battles/Tsunami Wave Sound Effect-[AudioTrimmer.com].mp3', maxDuration: 2000 },
    volcano: { file: 'sound-effects/battles/Volcano Eruption - Sound Effect [HD].mp3', maxDuration: 2000 },
    dragon: { file: "sound-effects/battles/Dragon's Fire Breath - Sound Effect for editing.mp3", maxDuration: 1500 },
    storm: { file: 'sound-effects/battles/Tornado - Sound Effect (HD).mp3', maxDuration: 1500 },
    flashbang: { file: 'sound-effects/battles/Deploying Flashbang.mp3', maxDuration: 2200 },
    vase: { file: 'sound-effects/battles/Vase Breaking (Sound Effect).mp3', maxDuration: 1200 },
    victory: { file: 'sound-effects/battles/Victory Sound Effect (For Video Editing).mp3', maxDuration: 3500 },
    hit: { file: 'sound-effects/battles/pop-cartoon-328167.mp3', maxDuration: 350 }
};
let audioCtx = null;
let globalGain = null;
let sfxBuffers = {}; // key -> { buffer, peak }
let soundsLoaded = false;
let pendingPlayQueue = []; // queue play requests until loaded
const TARGET_ACTIVE_RMS = 0.16;
const MAX_NORMALIZED_PEAK = 0.92;
let masterVolume = 0.9; // default 90%

function analyzeAudioPower(audioBuffer){
    let peak = 0;
    let activeSquareSum = 0;
    let activeSamples = 0;
    const sampleStride = 2;
    for(let channel=0; channel<audioBuffer.numberOfChannels; channel++){
        const samples = audioBuffer.getChannelData(channel);
        for(let index=0; index<samples.length; index+=sampleStride){
            const absolute = Math.abs(samples[index]);
            if(absolute > peak) peak = absolute;
            if(absolute >= 0.01){
                activeSquareSum += samples[index] * samples[index];
                activeSamples++;
            }
        }
    }
    const activeRms = activeSamples ? Math.sqrt(activeSquareSum / activeSamples) : Math.max(peak, 0.001);
    const rmsGain = TARGET_ACTIVE_RMS / Math.max(activeRms, 0.001);
    const peakSafeGain = MAX_NORMALIZED_PEAK / Math.max(peak, 0.001);
    return {
        peak,
        activeRms,
        normalizationGain: Math.max(0.1, Math.min(3, rmsGain, peakSafeGain))
    };
}

function initAudioContextIfNeeded(){
    if(!audioCtx){
        const storedVolume = Number.parseFloat(localStorage.getItem('battleMasterVolume'));
        if(Number.isFinite(storedVolume)) masterVolume = Math.min(1, Math.max(0, storedVolume));
        audioCtx = window.CountryBattleAudio
            ? window.CountryBattleAudio.getContext()
            : new (window.AudioContext || window.webkitAudioContext)();
        if(!audioCtx) return;
        globalGain = audioCtx.createGain();
        globalGain.gain.value = masterVolume;
        globalGain.connect(audioCtx.destination);
        audioCtx.resume().catch(() => {});
    }
}

async function loadAllSounds(){
    if(window.CountryBattleAudio?.isLocalDirectorAvailable
        && await window.CountryBattleAudio.isLocalDirectorAvailable()){
        soundsLoaded = true;
        setupVolumeUI();
        pendingPlayQueue.forEach(k => playSfx(k));
        pendingPlayQueue = [];
        return;
    }
    initAudioContextIfNeeded();
    const entries = Object.entries(soundConfig);
    await Promise.all(entries.map(async ([key, cfg]) => {
        try {
            const response = await fetch(cfg.file);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
            sfxBuffers[key] = { buffer: audioBuffer, ...analyzeAudioPower(audioBuffer) };
        } catch(e){
            console.warn('Failed to load sound', key, e);
        }
    }));
    soundsLoaded = true;
    // Apply stored volume
    const stored = localStorage.getItem('battleMasterVolume');
    if(stored !== null){
        masterVolume = parseFloat(stored);
        if(globalGain) globalGain.gain.value = masterVolume;
    }
    setupVolumeUI();
    // Flush queued plays
    pendingPlayQueue.forEach(k => playSfx(k));
    pendingPlayQueue = [];
}

async function playSfx(key){
    // if not loaded yet, queue
    if(!soundsLoaded){
        pendingPlayQueue.push(key);
        return;
    }
    const config = soundConfig[key];
    if(config && window.CountryBattleAudio?.playLocalEffect){
        const localPlayback = await window.CountryBattleAudio.playLocalEffect(config.file, {
            category: 'battle',
            maxDurationMs: config.maxDuration
        });
        if(localPlayback.handled) return;
    }
    const entry = sfxBuffers[key];
    if(!entry){
        return; // silently ignore missing
    }
    if(window.CountryBattleAudio){
        const canPlay = await window.CountryBattleAudio.waitUntilRunning({ prompt: true });
        if(!canPlay) return;
    } else if(audioCtx && audioCtx.state === 'suspended'){
        await audioCtx.resume().catch(() => {});
        if(audioCtx.state !== 'running') return;
    }
    const { buffer, normalizationGain } = entry;
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    const gainNode = audioCtx.createGain();
    // Active-RMS normalization equalizes perceived power while the peak cap
    // prevents transient-heavy clips from clipping.
    gainNode.gain.value = normalizationGain;
    source.connect(gainNode).connect(globalGain);
    const now = audioCtx.currentTime;
    const maxDurSec = (soundConfig[key]?.maxDuration || (buffer.duration*1000)) / 1000;
    source.start(now);
    // Stop early to trim tail / unify duration
    const stopTime = Math.min(buffer.duration, maxDurSec);
    source.stop(now + stopTime);
}

// Kick off loading after DOM ready (non-blocking)
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(loadAllSounds, 0);
});
window.addEventListener('pagehide', () => {
    pendingPlayQueue.length = 0;
    sfxBuffers = {};
});
window.addEventListener('pageshow', event => {
    if (event.persisted) window.location.reload();
});
// === End Sound System ===

// Master volume UI setup
function setupVolumeUI(){
    const wrap = document.getElementById('sound-control');
    const slider = document.getElementById('master-volume');
    const label = document.getElementById('vol-value');
    if(!wrap || !slider || !label) return;
    wrap.style.display='flex';
    // Initialize with current masterVolume
    slider.value = Math.round(masterVolume*100);
    label.textContent = `${Math.round(masterVolume*100)}%`;
    slider.addEventListener('input', () => {
        const v = parseInt(slider.value,10);
        masterVolume = Math.min(Math.max(v,0),100)/100;
        if(globalGain) globalGain.gain.value = masterVolume;
        label.textContent = `${v}%`;
        localStorage.setItem('battleMasterVolume', masterVolume.toString());
        window.CountryBattleAudio?.setMasterVolume(masterVolume);
    });
}

// Battle speed settings
let battleSpeed = {
    current: 2, // Default to medium (1=slow, 2=medium, 3=fast)
    settings: {
        1: { // Slow
            baseTotalSec: 20,        // target center
            variationRangeSec: 5,    // total possible spread (max - min) <= 5s
            attackInterval: 2200,
            projectileSpeed: 1400,
            tensionDelay: 1000       // per tension tick (3 ticks)
        },
        2: { // Medium
            baseTotalSec: 15,
            variationRangeSec: 3,    // <=3s spread
            attackInterval: 1600,
            projectileSpeed: 1200,
            tensionDelay: 700
        },
        3: { // Fast
            baseTotalSec: 10,
            variationRangeSec: 1,    // <=1s spread
            attackInterval: 700,
            projectileSpeed: 900,
            tensionDelay: 350
        }
    }
};
// Helper: pick final total duration with bounded randomness around base
function computeTotalDurationSec(speedCfg){
    const half = speedCfg.variationRangeSec / 2; // symmetric +/- half range
    const delta = (Math.random() * speedCfg.variationRangeSec) - half; // in [-half, +half]
    let total = speedCfg.baseTotalSec + delta;
    // clamp just in case
    const min = speedCfg.baseTotalSec - half;
    const max = speedCfg.baseTotalSec + half;
    if(total < min) total = min;
    if(total > max) total = max;
    return total;
}

// Randomized sarcastic commentary pools (moved here so available before functions execute)
const battleStartCommentaryOptions = [
    () => "⚔️ The battle begins! Both countries unleash their power!", // original
    () => `⚔️ ${selectedCountries.country1} vs ${selectedCountries.country2} — treaties? never heard of them.`,
    () => `😏 ${selectedCountries.country1} looked at ${selectedCountries.country2} and said 'lil bro really queued for this?'`,
    () => `🔥 ${selectedCountries.country1} spins up an attack while ${selectedCountries.country2} is still buffering.`,
    () => `🎲 RNG gods are awake. ${selectedCountries.country1} and ${selectedCountries.country2} are basically rolling dice aggressively.`,
    () => `🧨 Someone told ${selectedCountries.country1} this was a friendly match. ${selectedCountries.country2} disagreed violently.`,
    () => `🌪️ ${selectedCountries.country1} and ${selectedCountries.country2} skipped foreplay and went straight to chaos.`,
    () => `🛰️ Satellite imagery now just shows two flags and a lot of questionable decisions.`
];

const finalPhaseCommentaryOptions = [
    () => "💫 The dust settles... Who emerges victorious?", // original
    () => "⏳ Time slows. Confidence does not.",
    () => "🧮 Math time: which win percentage was lying?",
    () => "🤡 One of these countries talked big. We'll find out which in a second.",
    () => `🫥 ${selectedCountries.country1} and ${selectedCountries.country2} both trying to look unbothered. They're not.`,
    () => "👀 Crowd leans in. Even the projectiles are waiting.",
    () => "🌀 Plot armor loading... please wait.",
    () => "💀 Someone's about to be statistics." 
];

// Get current continent and its countries
let currentContinent = getCurrentContinent();
let continentCountries = getCountriesByContinent(currentContinent);
let continentData = null;

// Initialize the game
document.addEventListener('DOMContentLoaded', function() {
    initializeCountryData();
    continentData = getCurrentContinentData();
    let mapPreselection = null;
    try {
        const storedMapSelection = JSON.parse(localStorage.getItem('countryBattleRoyale_mapSelection') || 'null');
        const attackerActive = storedMapSelection && continentCountries[storedMapSelection.attacker] && !continentData.countries[storedMapSelection.attacker]?.eliminated;
        const defenderActive = storedMapSelection && continentCountries[storedMapSelection.defender] && !continentData.countries[storedMapSelection.defender]?.eliminated;
        if (storedMapSelection && storedMapSelection.continent === currentContinent && attackerActive && defenderActive && storedMapSelection.attacker !== storedMapSelection.defender) {
            mapPreselection = storedMapSelection;
        }
    } catch (error) {
        console.warn('Could not load the map battle selection.', error);
    }
    // Preselect country1 from wheel if present
    // Only preselect from wheel if not a reload-cleared state
    let pre = localStorage.getItem('wheelSelectedCountry');
    try { const nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]; const reloaded = nav ? nav.type==='reload' : (performance.navigation && performance.navigation.TYPE_RELOAD); if(reloaded){ pre=null; } } catch(e) {}
    if(pre && continentCountries[pre] && (!continentData.countries[pre] || !continentData.countries[pre].eliminated)){
        selectedCountries.country1 = pre; // assign early
    }
    if (mapPreselection) {
        selectedCountries.country1 = mapPreselection.attacker;
        selectedCountries.country2 = mapPreselection.defender;
    }
    renderCountryGrids();
    renderLeaderboard();
    setupEventListeners();
    if(selectedCountries.country1){
        // Update UI for preselected first country and hide its grid selection
        try {
            updateSelectedCountryDisplay(selectedCountries.country1,1);
            const grid1 = document.getElementById('country-grid-1');
            if(grid1){ grid1.style.display='none'; }
            const header1 = grid1?.previousElementSibling; // h3 element
            if(header1 && header1.tagName === 'H3'){ header1.textContent = 'First Country'; }
            // Mark ball display
        } catch(e) {}
    }
    if (mapPreselection && selectedCountries.country2) {
        try {
            updateSelectedCountryDisplay(selectedCountries.country2, 2);
            const grid2 = document.getElementById('country-grid-2');
            const search2 = document.getElementById('search-country-2');
            if (grid2) grid2.style.display = 'none';
            if (search2) search2.style.display = 'none';
            const countryHeaders = document.querySelectorAll('.country-selector h3');
            if (countryHeaders[0]) countryHeaders[0].textContent = 'Map Attacker';
            if (countryHeaders[1]) countryHeaders[1].textContent = 'Map Defender';
            updateBattleButton();
        } catch (error) {
            console.warn('Could not display the map battle selection.', error);
        }
    }
    if (mapPreselection && isAutoBattleRoyale() && !isTrialMode()) {
        setTimeout(() => {
            if (isAutoBattleRoyale() && !isBattling && selectedCountries.country1 && selectedCountries.country2) {
                startBattle();
            }
        }, 1400);
    }
    // Load saved battle speed
    const savedSpeed = localStorage.getItem('battleSpeedSetting');
    if(savedSpeed && ['1','2','3'].includes(savedSpeed)){
        battleSpeed.current = parseInt(savedSpeed,10);
        const slider = document.getElementById('battle-speed');
        if(slider) slider.value = savedSpeed;
    }
    
    // Set initial visibility of battle speed controls based on battle mode
    const battleMode = localStorage.getItem('battleMode') || 'advanced';
    const battleControls = document.querySelector('.battle-controls');
    if (battleControls) {
        battleControls.style.display = battleMode === 'simple' ? 'none' : 'block';
    }
});

// Setup event listeners
function setupEventListeners() {
    document.getElementById('battle-btn').addEventListener('click', startBattle);
    document.getElementById('new-battle-btn').addEventListener('click', seeBattleOnMap);
    document.getElementById('reset-btn').addEventListener('click', resetAllStats);
    const resetCountryBtn = document.getElementById('reset-country-stats-btn');
    if (resetCountryBtn) resetCountryBtn.addEventListener('click', resetCountryStats);
    
    // Search functionality for country grids
    const search1 = document.getElementById('search-country-1');
    const search2 = document.getElementById('search-country-2');
    if(search1) {
        search1.addEventListener('input', () => renderCountryGrids());
    }
    if(search2) {
        search2.addEventListener('input', () => renderCountryGrids());
    }
    
    // NEW: battle speed slider
    const speedSlider = document.getElementById('battle-speed');
    if(speedSlider){
        speedSlider.addEventListener('input', () => {
            const val = parseInt(speedSlider.value, 10);
            if([1,2,3].includes(val)){
                battleSpeed.current = val;
                localStorage.setItem('battleSpeedSetting', val.toString());
                updateCommentary(val === 1 ? '🐢 Slow mode: drawn-out clash loading.' : val === 2 ? '⚖️ Medium speed: balanced chaos engaged.' : '🚀 Fast mode: blink and it\'s over.');
            }
        });
    }
    // Restore country events
    const restoreBtn = document.getElementById('restore-btn');
    const restorePanel = document.getElementById('restore-panel');
    const restoreSelect = document.getElementById('restore-select');
    const restoreConfirm = document.getElementById('restore-confirm');
    const restoreCancel = document.getElementById('restore-cancel');

    if (restoreBtn) {
        restoreBtn.addEventListener('click', () => {
            populateRestoreSelect();
            if (restorePanel) restorePanel.style.display = 'block';
        });
    }
    if (restoreCancel) restoreCancel.addEventListener('click', () => { if (restorePanel) restorePanel.style.display='none'; });
    if (restoreConfirm) restoreConfirm.addEventListener('click', () => {
        if (!restoreSelect || !restoreSelect.value) return;
        const c = restoreSelect.value;
        continentData = getCurrentContinentData();
        if (continentData.countries[c]) {
            continentData.countries[c].eliminated = false;
            // remove from eliminatedCountries array
            if (Array.isArray(continentData.eliminatedCountries)) {
                continentData.eliminatedCountries = continentData.eliminatedCountries.filter(x => x !== c);
            }
            if (typeof saveBattleData === 'function') saveBattleData();
            renderCountryGrids();
            renderLeaderboard();
            populateRestoreSelect();
            if (restorePanel) restorePanel.style.display='none';
            updateCommentary(`🩺 ${c} has been restored to the arena!`);
        }
    });
}

// Render country selection grids
function renderCountryGrids() {
    const grid1 = document.getElementById('country-grid-1');
    const grid2 = document.getElementById('country-grid-2');
    const search1 = document.getElementById('search-country-1');
    const search2 = document.getElementById('search-country-2');
    if(!grid2) return;
    if(grid1) grid1.innerHTML = '';
    grid2.innerHTML = '';
    continentData = getCurrentContinentData();
    continentCountries = getCountriesByContinent(currentContinent);
    
    const removedStr = localStorage.getItem('countryBattleRoyale_removedCountries');
    let removed = {};
    if (removedStr) {
        removed = JSON.parse(removedStr);
    }
    
    // Get search values
    const searchValue1 = search1 ? search1.value.toLowerCase().trim() : '';
    const searchValue2 = search2 ? search2.value.toLowerCase().trim() : '';
    
    Object.keys(continentCountries).forEach(country => {
        if (continentData.countries[country]?.eliminated || removed[country]) return;
        
        const countryLower = country.toLowerCase();
        
        if(!selectedCountries.country1 && grid1){
            // Filter by search1
            if(!searchValue1 || countryLower.includes(searchValue1)) {
                const ball1 = createCountryBall(country, () => selectCountry(country, 1));
                grid1.appendChild(ball1);
            }
        }
        
        // Filter by search2
        if(!searchValue2 || countryLower.includes(searchValue2)) {
            const ball2 = createCountryBall(country, () => selectCountry(country, 2));
            grid2.appendChild(ball2);
        }
        
        // Highlight preselected
        if(selectedCountries.country1 === country){
            // update display if not yet set
            updateSelectedCountryDisplay(country,1);
        }
    });
    if(selectedCountries.country1 && grid1){
        // hide first grid since preselected
        grid1.style.display='none';
        if(search1) search1.style.display='none';
    }
}

// Create a country ball element
function createCountryBall(country, clickHandler) {
    const ball = document.createElement('div');
    ball.className = 'country-ball';
    ball.style.backgroundImage = `url(${continentCountries[country].flag})`;
    ball.title = country;
    ball.addEventListener('click', clickHandler);
    return ball;
}

// Select a country for battle
function selectCountry(country, position) {
    if (isBattling) return;
    
    // Remove previous selection
    const gridId = `country-grid-${position}`;
    const grid = document.getElementById(gridId);
    const previousSelected = grid.querySelector('.selected');
    if (previousSelected) {
        previousSelected.classList.remove('selected');
    }
    
    // Add selection to clicked country
    const countryBalls = grid.querySelectorAll('.country-ball');
    countryBalls.forEach(ball => {
        if (ball.title === country) {
            ball.classList.add('selected');
        }
    });
    
    // Update selected country
    selectedCountries[`country${position}`] = country;
    
    // Update display
    updateSelectedCountryDisplay(country, position);
    
    // Check if battle can start
    updateBattleButton();
}

// Update the selected country display
function updateSelectedCountryDisplay(country, position) {
    const countryBall = document.getElementById(`country-ball-${position}`);
    const countryName = document.getElementById(`country-name-${position}`);
    const stats = document.getElementById(`stats-${position}`);
    continentData = getCurrentContinentData();
    continentCountries = getCountriesByContinent(currentContinent);
    countryBall.style.backgroundImage = `url(${continentCountries[country].flag})`;
    countryName.textContent = country;
    const countryData = continentData.countries[country];
    stats.innerHTML = `
        <div>Wins: ${countryData.wins}</div>
    `; // removed Losses line
}

// Update battle button state
function updateBattleButton() {
    const battleBtn = document.getElementById('battle-btn');
    const canBattle = selectedCountries.country1 && selectedCountries.country2 && selectedCountries.country1 !== selectedCountries.country2 && !isBattling;
    if(battleBtn) battleBtn.disabled = !canBattle;
}

// Start the battle
async function startBattle() {
    if (!selectedCountries.country1 || !selectedCountries.country2 || isBattling) return;
    if (window.CountryBattleAudio) {
        const canPlayAudio = await window.CountryBattleAudio.waitUntilRunning({ prompt: true });
        if (!canPlayAudio) return;
    }
    configureBattleSpeedForMatch();
    
    // Check battle mode
    const battleMode = localStorage.getItem('battleMode') || 'advanced';
    
    // Show/hide battle speed controls based on mode
    const battleControls = document.querySelector('.battle-controls');
    if (battleControls) {
        battleControls.style.display = battleMode === 'simple' ? 'none' : 'block';
    }
    
    if (battleMode === 'simple') {
        // Simple mode: just show winner with suspense
        await runSimpleBattle();
    } else {
        // Advanced mode: full animation
        await runAdvancedBattle();
    }
}

// Simple battle mode - just show winner with suspense
async function runSimpleBattle() {
    isBattling = true;
    document.querySelector('.selection-panel').style.display = 'none';
    const battleArena = document.getElementById('battle-arena');
    battleArena.style.display = 'block';
    // Ensure fighters container is visible in simple mode
    const fightersDiv = battleArena.querySelector('.fighters');
    if (fightersDiv) fightersDiv.style.display = 'grid';
    // Ensure mid-spacer is hidden at start
    const midSpacer = document.getElementById('mid-spacer');
    if (midSpacer) midSpacer.style.display = 'none';
    
    // Remove "rectangle" styles for simple mode
    battleArena.style.background = 'transparent';
    battleArena.style.border = 'none';
    battleArena.style.boxShadow = 'none';
    battleArena.style.backdropFilter = 'none';
    
    const fighter1Ball = document.getElementById('fighter-1');
    const fighter2Ball = document.getElementById('fighter-2');
    // Use containers for positioning to keep text with ball
    const fighter1 = fighter1Ball.parentElement;
    const fighter2 = fighter2Ball.parentElement;

    const fighterName1 = document.getElementById('fighter-name-1');
    const fighterName2 = document.getElementById('fighter-name-2');
    const winPercentage1 = document.getElementById('win-percentage-1');
    const winPercentage2 = document.getElementById('win-percentage-2');
    const battleEffects = document.getElementById('battle-effects');
    
    // Set fighter images
    fighter1Ball.style.backgroundImage = `url(${continentCountries[selectedCountries.country1].flag})`;
    fighter2Ball.style.backgroundImage = `url(${continentCountries[selectedCountries.country2].flag})`;
    
    // Set fighter names
    fighterName1.textContent = selectedCountries.country1;
    fighterName2.textContent = selectedCountries.country2;
    
    // Calculate win percentages
    const percentages = calculateWinPercentage(selectedCountries.country1, selectedCountries.country2);
    winPercentage1.textContent = `${percentages.country1.toFixed(1)}% chance`;
    winPercentage2.textContent = `${percentages.country2.toFixed(1)}% chance`;
    
    // Reset display
    document.getElementById('battle-result').style.display = 'none';
    battleEffects.innerHTML = '';
    
    // Hide the center battle effects area for simple mode
    battleEffects.style.display = 'none';
    
    // Position fighters toward edges but slightly lower for visibility (absolute inside arena)
    fighter1.style.position = 'absolute';
    fighter1.style.left = '30%';
    fighter1.style.top = '60%';
    fighter1.style.transform = 'translate(-50%, -50%)';
    fighter1.style.zIndex = '10';

    fighter2.style.position = 'absolute';
    fighter2.style.right = '30%';
    fighter2.style.left = 'auto';
    fighter2.style.top = '60%';
    fighter2.style.transform = 'translate(50%, -50%)';
    fighter2.style.zIndex = '10';
    
    updateCommentary('');
    
    // Wait for suspense
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    updateCommentary('');
    
    // Add more suspense
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Determine winner (using decimal random for float percentage comparison)
    const battleRandom = parseFloat((Math.random() * 100).toFixed(1));
    const winner = battleRandom <= percentages.country1 ? selectedCountries.country1 : selectedCountries.country2;
    const loser = winner === selectedCountries.country1 ? selectedCountries.country2 : selectedCountries.country1;
    
    // Update data
    updateBattleResults(winner, loser);
    
    // Show winner dramatically (hidden in simple mode)
    const battleMode = localStorage.getItem('battleMode') || 'advanced';
    if (battleMode !== 'simple') {
        updateCommentary(`🏆 ${winner} wins!`);
    }
    
    // // Hide loser, highlight winner — keep them on their sides
    // const winnerElement = winner === selectedCountries.country1 ? fighter1 : fighter2;
    // const loserElement = winner === selectedCountries.country1 ? fighter2 : fighter1;

    // Ensure explicit side placement so winner doesn't snap to center
    // if (winner === selectedCountries.country1) {
    //     winnerElement.style.left = '20%';
    //     winnerElement.style.right = '';
    //     loserElement.style.right = '20%';
    //     loserElement.style.left = '';
    // } else {
    //     winnerElement.style.right = '20%';
    //     winnerElement.style.left = 'auto';
    //     loserElement.style.left = '20%';
    //     loserElement.style.right = '';
    // }

    const winnerIsCountry1 = winner === selectedCountries.country1;
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Show spacer to prevent centering, but no movement
    if (midSpacer) midSpacer.style.display = 'block';
    
    // Show detailed results (battle-effects stays hidden)
    await showBattleResults(winner, loser, percentages, battleRandom);

    // Ensure both fighters remain inside the fighters container and set final visual states:
    // try {
    //     // Remove winner/loser classes IMMEDIATELY to prevent CSS animations (green glow, etc.)
    //     fighter1.classList.remove('winner','loser');
    //     fighter2.classList.remove('winner','loser');
        
    //     // Ensure DOM order is unchanged; rely on CSS grid-column to position elements
    //     const fightersContainer = battleArena.querySelector('.fighters');
    //     // Reset winner size to normal (not oversized) and keep on its side
    //     const winnerBall = (winner === selectedCountries.country1 ? fighter1 : fighter2).querySelector('.country-ball-battle');
    //     const loserBall = (winner === selectedCountries.country1 ? fighter2 : fighter1).querySelector('.country-ball-battle');

    //     // Make both visible
    //     (fighter1).style.opacity = '1';
    //     (fighter2).style.opacity = '1';

    //     // Place them on their sides with normalized scale (match initial 30% positions)
    //     if (winner === selectedCountries.country1) {
    //         fighter1.style.left = '30%'; fighter1.style.right = '';
    //         fighter1.style.transform = 'translate(-50%, -50%) scale(1)';
    //         fighter2.style.right = '30%'; fighter2.style.left = '';
    //         fighter2.style.transform = 'translate(50%, -50%) scale(0.95)';
    //     } else {
    //         fighter2.style.right = '30%'; fighter2.style.left = '';
    //         fighter2.style.transform = 'translate(50%, -50%) scale(1)';
    //         fighter1.style.left = '30%'; fighter1.style.right = '';
    //         fighter1.style.transform = 'translate(-50%, -50%) scale(0.95)';
    //     }

    //     // Inline override to keep loser visible (slightly dimmed) and winner modestly highlighted with ONLY gold
    //     if (winnerBall) {
    //         winnerBall.style.transform = 'scale(1)';
    //         winnerBall.style.opacity = '1';
    //         winnerBall.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease, filter 0.4s ease';
    //         winnerBall.style.boxShadow = '0 6px 18px rgba(255,215,0,0.45)';
    //         winnerBall.style.filter = 'drop-shadow(0 0 18px gold)';
    //         winnerBall.style.borderColor = '#FFD700'; // Override green border from CSS
    //     }
    //     if (loserBall) {
    //         loserBall.style.transform = 'scale(0.95)';
    //         loserBall.style.opacity = '0.85';
    //         loserBall.style.filter = 'grayscale(40%) brightness(0.85)';
    //         loserBall.style.transition = 'transform 0.4s ease, filter 0.4s ease, opacity 0.4s ease';
    //     }
    // } catch (e) {
    //     console.warn('Final fighter placement error', e);
    // }
    
    renderLeaderboard();
    renderCountryGrids();
}

// Advanced battle mode - full animation
async function runAdvancedBattle() {
    if (!selectedCountries.country1 || !selectedCountries.country2 || isBattling) return;
    
    // Restore arena styles for advanced mode
    const battleArena = document.getElementById('battle-arena');
    battleArena.style.background = '';
    battleArena.style.border = '';
    battleArena.style.boxShadow = '';
    battleArena.style.backdropFilter = '';
    
    // Clear any simple mode positioning and restore grid layout
    const fightersDiv = battleArena.querySelector('.fighters');
    if (fightersDiv) {
        fightersDiv.style.display = 'grid';
        fightersDiv.style.gridTemplateColumns = '1fr auto 1fr';
        fightersDiv.style.position = '';
        fightersDiv.style.minHeight = '';
    }
    const fighter1Container = battleArena.querySelector('.fighter-1');
    const fighter2Container = battleArena.querySelector('.fighter-2');
    if (fighter1Container) {
        fighter1Container.style.position = '';
        fighter1Container.style.left = '';
        fighter1Container.style.right = '';
        fighter1Container.style.top = '';
        fighter1Container.style.transform = '';
        fighter1Container.style.zIndex = '';
        fighter1Container.style.filter = '';
        fighter1Container.style.opacity = '';
        fighter1Container.style.transition = '';
    }
    if (fighter2Container) {
        fighter2Container.style.position = '';
        fighter2Container.style.left = '';
        fighter2Container.style.right = '';
        fighter2Container.style.top = '';
        fighter2Container.style.transform = '';
        fighter2Container.style.zIndex = '';
        fighter2Container.style.filter = '';
        fighter2Container.style.opacity = '';
        fighter2Container.style.transition = '';
    }
    const midSpacer = document.getElementById('mid-spacer');
    if (midSpacer) midSpacer.style.display = 'none';
    const battleEffects = document.getElementById('battle-effects');
    if (battleEffects) {
        battleEffects.style.display = '';
        battleEffects.style.position = '';
        battleEffects.style.left = '';
        battleEffects.style.top = '';
        battleEffects.style.transform = '';
    }

    // Ensure current speed matches slider & persisted value
    const slider = document.getElementById('battle-speed');
    if(slider && [1,2,3].includes(parseInt(slider.value,10))){
        battleSpeed.current = parseInt(slider.value,10);
    }
    isBattling = true;
    document.querySelector('.selection-panel').style.display = 'none';
    battleArena.style.display = 'block';
    setupBattleArena();
    const percentages = calculateWinPercentage(selectedCountries.country1, selectedCountries.country2);
    const currentSpeed = battleSpeed.settings[battleSpeed.current];
    // Build tension first (takes 3 * tensionDelay)
    await buildTension();
    // Determine total duration with constrained randomness
    const targetTotalSec = computeTotalDurationSec(currentSpeed);
    const tensionTimeSec = (3 * currentSpeed.tensionDelay) / 1000;
    const finaleSec = 2; // animation wrap-up inside playBattleAnimation
    let internalBattleSec = targetTotalSec - tensionTimeSec - finaleSec;
    if(internalBattleSec < 1) internalBattleSec = 1; // guarantee at least some action
    console.log('[BattleDuration]', { speed: battleSpeed.current, targetTotalSec, tensionTimeSec, finaleSec, internalBattleSec });
    await playBattleAnimation(internalBattleSec);
    const battleRandom = parseFloat((Math.random() * 100).toFixed(1)); // outcome roll with decimal precision
    const winner = battleRandom <= percentages.country1 ? selectedCountries.country1 : selectedCountries.country2;
    const loser = winner === selectedCountries.country1 ? selectedCountries.country2 : selectedCountries.country1;
    console.log('Battle Results:', { country1: selectedCountries.country1, country2: selectedCountries.country2, percentages, battleRandom, winner, loser });
    updateBattleResults(winner, loser);
    await showBattleResults(winner, loser, percentages, battleRandom);
    renderLeaderboard();
    renderCountryGrids();
}

// Setup battle arena with country fighters
function setupBattleArena() {
    const fighter1 = document.getElementById('fighter-1');
    const fighter2 = document.getElementById('fighter-2');
    const fighterName1 = document.getElementById('fighter-name-1');
    const fighterName2 = document.getElementById('fighter-name-2');
    const winPercentage1 = document.getElementById('win-percentage-1');
    const winPercentage2 = document.getElementById('win-percentage-2');
    
    // Set fighter images
    fighter1.style.backgroundImage = `url(${continentCountries[selectedCountries.country1].flag})`;
    fighter2.style.backgroundImage = `url(${continentCountries[selectedCountries.country2].flag})`;
    
    // Set fighter names
    fighterName1.textContent = selectedCountries.country1;
    fighterName2.textContent = selectedCountries.country2;
    
    // Calculate and show win percentages
    const percentages = calculateWinPercentage(selectedCountries.country1, selectedCountries.country2);
    winPercentage1.textContent = `${percentages.country1.toFixed(1)}% chance`;
    winPercentage2.textContent = `${percentages.country2.toFixed(1)}% chance`;
    
    // Reset battle result display
    document.getElementById('battle-result').style.display = 'none';
}

// Play epic battle animation with diverse attacks - SIMPLIFIED VERSION
function playBattleAnimation(battleDuration = 10) {
    return new Promise(resolve => {

        const fighter1 = document.querySelector('.fighter-1');
        const fighter2 = document.querySelector('.fighter-2');
        const battleEffects = document.getElementById('battle-effects');
        
        // Clear previous effects
        battleEffects.innerHTML = '';
        
        // Add fighting state
        fighter1.classList.add('fighting');
        fighter2.classList.add('fighting');

        
        // Keep the arena caption focused on the current attack only.
        updateCommentary('');

        const availableAttacks = {
            [selectedCountries.country1]: [...continentCountries[selectedCountries.country1].attacks],
            [selectedCountries.country2]: [...continentCountries[selectedCountries.country2].attacks]
        };

          // Simplified battle with dynamic attack intervals based on speed
        let attackCount = 0;
        const currentSpeed = battleSpeed.settings[battleSpeed.current];
        const maxAttacks = Math.floor(battleDuration * 1000 / currentSpeed.attackInterval);
        
        let attackInterval = null;
        const performAttack = () => {
             attackCount++;
            
            if (attackCount > maxAttacks) {
                clearInterval(attackInterval);
                
                updateCommentary('');
                
                fighter1.style.transition = 'all 1s ease-out';
                fighter2.style.transition = 'all 1s ease-out';
                fighter1.style.transform = 'scale(0) rotate(360deg)';
                fighter2.style.transform = 'scale(0) rotate(-360deg)';
                fighter1.style.opacity = '0';
                fighter2.style.opacity = '0';
                
                setTimeout(() => {
                    // Clean up
                    fighter1.classList.remove('fighting');
                    fighter2.classList.remove('fighting');
                    battleEffects.innerHTML = '';
                    
                    // Reset styles
                    fighter1.style.transform = '';
                    fighter2.style.transform = '';
                    fighter1.style.opacity = '';
                    fighter2.style.opacity = '';
                    fighter1.style.transition = '';
                    fighter2.style.transition = '';
                    
                    resolve();
                }, 2000);
                
                return;
            }
            
            const attacker = Math.random() < 0.5 ? selectedCountries.country1 : selectedCountries.country2;
            const attackerData = continentCountries[attacker]; // Get full country data
            
            // --- NEW: Pick an unrepeated attack or refill if empty ---
            if (availableAttacks[attacker].length === 0) {
                availableAttacks[attacker] = [...attackerData.attacks]; // Refill if ran out
            }
            const attackIndex = Math.floor(Math.random() * availableAttacks[attacker].length);
            const attack = availableAttacks[attacker].splice(attackIndex, 1)[0]; // Remove and use this attack

            // Helper: strip emojis from attack labels so commentary stays plain-text
            const stripEmojis = (s) => {
                if (!s) return s;
                try {
                    return s.replace(/[\u{1F300}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F1E6}-\u{1F1FF}]/gu, '').trim();
                } catch (e) {
                    return s; // fallback if regex unsupported
                }
            };

            const attackLabel = `<strong>${stripEmojis(attack) || attack}</strong>`;

            // Commentary always shows the attack (plain text)
            /* Historical commentary variants intentionally disabled. Long
               automatic runs should render only the attack name.
            const commentaryOptions = [
                `${attacker} uses ${attackLabel}.`,
                `${attacker} attacks with ${attackLabel}.`,
                `${attackLabel} hits its mark!`,
                `${attacker} unleashes ${attackLabel}.`,
                `A sudden ${attackLabel} from ${attacker}!`,
                `Devastating! ${attacker} lands a ${attackLabel}.`,
                `${attacker} goes on the offensive with ${attackLabel}.`,
                `Ouch! ${attacker}'s ${attackLabel} looks painful.`,
                `${attacker} surprises the enemy with ${attackLabel}.`,
                `The crowd gasps as ${attacker} uses ${attackLabel}.`,
                `No holding back! ${attacker} strikes with ${attackLabel}.`,
                `${attackLabel} from ${attacker} shakes the battlefield!`,
                `A classic move—${attacker} executes ${attackLabel}.`,
                `${attacker} tries to wrap it up with ${attackLabel}.`,
                `Critical strike! ${attacker}'s ${attackLabel} lands clean.`
            ];

            */
            updateCommentary(attackLabel);
            showAttackAnimation(attack, attacker);
            
        };
        // The first country-ball attack now starts immediately. Previously the
        // first interval tick made its visual and sound feel about two seconds late.
        attackInterval = setInterval(performAttack, currentSpeed.attackInterval);
        performAttack();
    });
}

// === Restored projectile & impact helper functions ===
function createProjectileAttack(isFromCountry1, emoji) {
    const battleEffects = document.getElementById('battle-effects');
    const currentSpeed = battleSpeed.settings[battleSpeed.current];
    const projectile = document.createElement('div');
    projectile.className = 'battle-projectile';
    projectile.innerHTML = emoji;
    projectile.style.position = 'absolute';
    projectile.style.fontSize = '3rem';
    projectile.style.zIndex = '1000';
    projectile.style.pointerEvents = 'none';

    const animationDuration = currentSpeed.projectileSpeed / 1000; // seconds
    if (isFromCountry1) {
        projectile.style.left = '10%';
        projectile.style.top = '50%';
        projectile.style.transform = 'translate(-50%, -50%)';
        projectile.style.animation = `slideLeftToRight ${animationDuration}s ease-in-out forwards`;
    } else {
        projectile.style.right = '10%';
        projectile.style.top = '50%';
        projectile.style.transform = 'translate(50%, -50%)';
        projectile.style.animation = `slideRightToLeft ${animationDuration}s ease-in-out forwards`;
    }
    battleEffects.appendChild(projectile);

    setTimeout(() => {
        createImpactEffect(isFromCountry1 ? '90%' : '10%', '50%', emoji);
        if (projectile.parentNode) projectile.remove();
    }, currentSpeed.projectileSpeed);
}

function createImpactEffect(x, y, emoji) {
    const battleEffects = document.getElementById('battle-effects');
    const particleCount = 5;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'impact-particle';
        particle.innerHTML = emoji;
        particle.style.position = 'absolute';
        particle.style.fontSize = '2rem';
        particle.style.left = x;
        particle.style.top = y;
        particle.style.transform = 'translate(-50%, -50%)';
        particle.style.zIndex = '999';
        particle.style.pointerEvents = 'none';
        const angle = (360 / particleCount) * i + Math.random() * 30 - 15;
        const distance = 40 + Math.random() * 30;
        const endX = Math.cos(angle * Math.PI / 180) * distance;
        const endY = Math.sin(angle * Math.PI / 180) * distance;
        particle.style.setProperty('--impact-x', `${endX}px`);
        particle.style.setProperty('--impact-y', `${endY}px`);
        particle.style.animation = 'impactExplosion 1s ease-out forwards';
        battleEffects.appendChild(particle);
        setTimeout(() => { if (particle.parentNode) particle.remove(); }, 1100);
    }
}

function createScreenFlash(color = '#ffffff', duration = 150) {
    const flash = document.createElement('div');
    flash.className = 'screen-flash';
    flash.style.background = color;
    document.documentElement.appendChild(flash);
    setTimeout(() => flash.remove(), duration);
}

function applyCameraShake(intensity = 'normal', duration = 1000) {
    const arena = document.querySelector('.battle-arena');
    if (!arena) return;
    arena.classList.add(`shake-${intensity}`);
    setTimeout(() => arena.classList.remove(`shake-${intensity}`), duration);
}
// === End restored helpers ===

// Show specific attack animation - particles slide from attacker to defender
function showAttackAnimation(attack, attacker) {
    const attackIcon = attack.split(' ')[0]; // Get the emoji
    const isAttackerCountry1 = attacker === selectedCountries.country1;
    const defender = isAttackerCountry1 ? selectedCountries.country2 : selectedCountries.country1;
    
    // Create projectile that slides from attacker to defender
    createProjectileAttack(isAttackerCountry1, attackIcon);
    
    // Add screen effect based on broader attack keyword families (scan attacks in countries.js)
    const aLower = attack.toLowerCase();
    if (/(earthquake|tremor|fault|avalanche|shake|collapse)/i.test(attack)) {
        // structural / seismic style events
        applyCameraShake('normal', 1000);
    } else if (/(fire|eruption|volcanic|volcano|lava|flame|burn|dragon|inferno)/i.test(attack)) {
        // fiery / heat based
        createScreenFlash('#FF4500', 200);
    } else if (/(water|tsunami|flood|wave|monsoon|typhoon|cyclone|storm|rain|deluge|sea|ocean)/i.test(attack)) {
        // water / storm / weather surge
        createScreenFlash('#4169E1', 200);
    } else if (/(nuclear|bomb|missile|explosion|blast|ied|detonation|warhead|atomic)/i.test(attack)) {
        // high–intensity explosive / nuclear
        createScreenFlash('#FFFFFF', 300);
        applyCameraShake('extreme', 800);
    }

    // New enhanced environmental effects based on broader keyword matching; if none, play generic hit
    const special = triggerEnhancedEffect(attack, isAttackerCountry1);
    if(!special){
        playSfx('hit');
    }
}

// Map attack keywords to enhanced effects
function triggerEnhancedEffect(attack, fromLeft) {
    ensureBattleEffectStyles();
    const a = attack.toLowerCase();
    if (/tsunami|flood|wave|monsoon|sea level/.test(a)) {
        createTsunamiEffect(fromLeft);
        return true;
    } else if (/volcanic|eruption|lava/.test(a)) {
        createVolcanoEffect(fromLeft);
        return true;
    } else if (/glass|shatter|ceramic|pottery|vase/.test(a)) {
        createExplosionEffect(centerPoint(fromLeft), 'vase');
        return true;
    } else if (/explosion|bomb|nuclear|blast|detonation/.test(a)) {
        const explosiveSound = Math.random() < 0.5 ? 'explosion' : 'flashbang';
        createExplosionEffect(centerPoint(fromLeft), explosiveSound);
        return true;
    } else if (/lightning|electric|thunder|shock/.test(a)) {
        createLightningEffect(fromLeft);
        return true;
    } else if (/smog|gas|cloud|smoke/.test(a)) {
        createSmogEffect(fromLeft); // no specific sound file provided
        return true;
    } else if (/storm|typhoon|cyclone|wind/.test(a)) {
        createStormEffect(fromLeft);
        return true;
    } else if (/dragon breath|dragon/.test(a)) {
        createDragonBreath(fromLeft);
        return true;
    }
    return false; // no special effect
}

function centerPoint(fromLeft){
    return { x: fromLeft ? '55%' : '45%', y: '50%' };
}

function ensureBattleEffectStyles() {
    if (document.getElementById('battle-effect-styles')) return;
    const style = document.createElement('style');
    style.id = 'battle-effect-styles';
    style.textContent = `
    /* === Core legacy keyframes kept === */
    @keyframes explosionPulse {0%{transform:scale(.2);opacity:1}60%{transform:scale(1.3);opacity:.9}100%{transform:scale(0);opacity:0}}
    @keyframes particleFly {0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
    @keyframes tsunamiSweepLeft {0%{transform:translateX(-110%)}100%{transform:translateX(120%)}}
    @keyframes tsunamiSweepRight {0%{transform:translateX(120%)}100%{transform:translateX(-110%)}}
    @keyframes lavaPlume {0%{transform:translate(-50%,0) scale(.3);opacity:0}15%{opacity:1}70%{transform:translate(-50%,-160px) scale(1)}100%{transform:translate(-50%,-180px) scale(.8);opacity:0}}
    @keyframes lavaDrop {0%{transform:translate(-50%,-120px) scale(.6);opacity:1}100%{transform:translate(var(--lx),80px) scale(.2);opacity:0}}
    @keyframes lightningFlash {0%,100%{opacity:0}10%,20%,30%{opacity:1}40%,50%{opacity:0}60%{opacity:1}80%{opacity:0}}
    @keyframes lightningBolt {0%{height:0;opacity:1}70%{height:220px;opacity:1}100%{height:0;opacity:0}}
    @keyframes smogExpand {0%{transform:scale(.3);opacity:.7}70%{transform:scale(1.4);opacity:.5}100%{transform:scale(1.8);opacity:0}}
    @keyframes stormSwirl {0%{transform:rotate(0deg) scale(.2);opacity:.9}80%{transform:rotate(540deg) scale(1.2);opacity:.7}100%{transform:rotate(720deg) scale(0);opacity:0}}
    @keyframes windStreak {0%{transform:translateX(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateX(var(--wind-x));opacity:0}}
    @keyframes flameStream {0%{transform:scaleX(.1) translateX(0);opacity:.9}60%{transform:scaleX(1) translateX(var(--flame-x));opacity:.8}100%{transform:scaleX(1.2) translateX(var(--flame-x));opacity:0}}

    /* === NEW global / full-screen effect keyframes === */
    @keyframes waveEmojiTravelLeft {0%{transform:translateX(-10vw) translateY(var(--rand-y)) scale(.8) rotate(0deg);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateX(110vw) translateY(calc(var(--rand-y) + var(--rand-float))) scale(1.1) rotate(360deg);opacity:0}}
    @keyframes waveEmojiTravelRight {0%{transform:translateX(110vw) translateY(var(--rand-y)) scale(.8) rotate(0deg);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateX(-10vw) translateY(calc(var(--rand-y) + var(--rand-float))) scale(1.1) rotate(-360deg);opacity:0}}
    @keyframes screenWaveSlideLeft {0%{transform:translateX(-100%)}100%{transform:translateX(0)}}
    @keyframes screenWaveSlideRight {0%{transform:translateX(100%)}100%{transform:translateX(0)}}
    @keyframes shockwaveExpand {0%{transform:translate(-50%,-50%) scale(.2);opacity:.9}60%{opacity:.6}100%{transform:translate(-50%,-50%) scale(7);opacity:0}}
    @keyframes boltFall {0%{transform:translateY(-120%) scale(.6);opacity:0}20%{opacity:1}80%{opacity:1}100%{transform:translateY(120%) scale(1);opacity:0}}
    @keyframes smogDrift {0%{transform:translate(var(--sx),var(--sy)) scale(.6);opacity:.0}15%{opacity:.6}80%{opacity:.5}100%{transform:translate(calc(var(--sx) + var(--sx-end)),calc(var(--sy) + var(--sy-end))) scale(1.4);opacity:0}}
    @keyframes stormEmojiSpin {0%{transform:translate(var(--cx),var(--cy)) rotate(0deg) scale(.3);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(calc(var(--cx) + var(--cx-end)),calc(var(--cy) + var(--cy-end))) rotate(1080deg) scale(1);opacity:0}}
    @keyframes dragonCone {0%{transform:scaleX(.05) scaleY(.4) translateX(0);opacity:.9}70%{transform:scaleX(1) scaleY(.6) translateX(var(--cone-x));opacity:.8}100%{transform:scaleX(1.2) scaleY(.3) translateX(var(--cone-x));opacity:0}}

    .explosion-core{position:absolute;border-radius:50%;background:radial-gradient(circle,#fff,#fdd835,#f57c00,#e65100);pointer-events:none;z-index:3200;animation:explosionPulse .9s ease-out forwards;mix-blend-mode:screen;}
    .explosion-particle{position:absolute;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,#fff,#ff9100,#ff3d00);pointer-events:none;z-index:3200;animation:particleFly .8s ease-out forwards;mix-blend-mode:screen;}

    /* Global overlay - FIXED FOR FULL VIEWPORT COVERAGE */
    .global-effect-overlay{position:fixed !important;inset:0 !important;width:auto !important;height:auto !important;min-width:100vw;min-height:100vh;zoom:1 !important;transform:none;pointer-events:none;overflow:hidden;z-index:9999;mix-blend-mode:normal;margin:0;padding:0;border:none;}
    .global-effect-overlay.fullscreen-wave{background:linear-gradient(180deg,rgba(33,150,243,0.15),rgba(3,169,244,0.25),rgba(2,119,189,0.2));backdrop-filter:blur(2px);}
    .tsunami-emoji{position:absolute;font-size:3.2rem;filter:drop-shadow(0 0 6px rgba(255,255,255,0.5));}
    .shockwave{position:absolute;left:50%;top:50%;width:18vmax;height:18vmax;border:4px solid rgba(255,255,255,.9);border-radius:50%;animation:shockwaveExpand 1.4s cubic-bezier(.4,.02,.2,.97) forwards;mix-blend-mode:screen;box-shadow:0 0 35px 5px rgba(255,255,255,.8),0 0 90px 15px rgba(255,140,0,.5);}
    .lightning-bolt-fall{position:absolute;font-size:3rem;color:#fff;text-shadow:0 0 10px #fff,0 0 25px #ffeb3b;animation:boltFall 1s linear forwards;}
    .smog-emoji{position:absolute;font-size:3.5rem;filter:blur(1px) brightness(.9);}
    .storm-emoji{position:absolute;font-size:3.2rem;}
    .dragon-cone{position:absolute;top:50%;transform:translateY(-50%);height:160px;background:linear-gradient(90deg,#fff1,#ffecb3,#ffc107,#ff9800,#e65100,#bf360c);border-radius:0 80px 80px 0;filter:blur(2px) drop-shadow(0 0 14px #ff9800);animation:dragonCone .9s ease-out forwards;mix-blend-mode:screen;}
    .dragon-emoji{position:absolute;font-size:2.4rem;}
    `;
    document.head.appendChild(style);
}

// Helper to create / attach a global overlay as a fixed viewport element
function createGlobalOverlay(extraClass=''){ 
    const overlay = document.createElement('div');
    overlay.className = `global-effect-overlay ${extraClass}`.trim();
    // Attach outside the zoomed body so every environmental effect covers the
    // true browser viewport on desktop and mobile.
    document.documentElement.appendChild(overlay);
    return overlay;
}

function createTsunamiEffect(fromLeft){
    playSfx('tsunami');
    const overlay = createGlobalOverlay('fullscreen-wave');
    if(!overlay) return; 
    applyCameraShake('intense',1400);
    const count = 28; // number of wave emojis
    for(let i=0;i<count;i++){
        const span = document.createElement('span');
        span.className='tsunami-emoji';
        span.textContent='🌊';
        const y = Math.random()*90; // vh
        const float = (Math.random()*14-7).toFixed(2)+'vh';
        span.style.setProperty('--rand-y', y.toFixed(2)+'vh');
        span.style.setProperty('--rand-float', float);
        span.style.top = '0'; // we animate using transforms
        span.style.left = '0';
        span.style.animation = `${fromLeft? 'waveEmojiTravelLeft':'waveEmojiTravelRight'} ${1.4 + Math.random()*0.4}s linear ${Math.random()*0.4}s forwards`;
        overlay.appendChild(span);
    }
    // Sliding translucent wall
    const wall = document.createElement('div');
    wall.style.position='absolute';wall.style.top=0;wall.style.bottom=0;wall.style.width='100%';
    wall.style[fromLeft? 'left':'right'] = 0;
    wall.style.background='linear-gradient(90deg,rgba(3,169,244,0.0),rgba(3,169,244,0.4),rgba(3,169,244,0.0))';
    wall.style.animation = `${fromLeft? 'screenWaveSlideLeft':'screenWaveSlideRight'} 0.9s ease-out forwards`;
    overlay.appendChild(wall);
    setTimeout(()=>overlay && overlay.remove(), 1700);
}

function createExplosionEffect(point, soundKey='explosion'){
    playSfx(soundKey);
    const container = document.getElementById('battle-effects');
    // legacy localized explosion
    const core = document.createElement('div');
    core.className='explosion-core';
    core.style.width='220px';
    core.style.height='220px';
    core.style.left=point.x; core.style.top=point.y; core.style.transform='translate(-50%,-50%)';
    container.appendChild(core);
    const particles = 22;
    for(let i=0;i<particles;i++){
        const p=document.createElement('div');
        p.className='explosion-particle';
        p.style.left=point.x; p.style.top=point.y; p.style.transform='translate(-50%,-50%)';
        const angle=(Math.PI*2/particles)*i + Math.random()*0.4;
        const dist=140+Math.random()*120;
        p.style.setProperty('--dx', `${Math.cos(angle)*dist}px`);
        p.style.setProperty('--dy', `${Math.sin(angle)*dist}px`);
        container.appendChild(p);
        setTimeout(()=>p.remove(),800);
    }
    setTimeout(()=>core.remove(),900);
    // NEW: global shockwave + shake
    applyCameraShake('extreme',1000);
    const overlay = createGlobalOverlay();
    if(overlay){
        const shock = document.createElement('div');
        shock.className='shockwave';
        overlay.appendChild(shock);
        setTimeout(()=>overlay.remove(),1400);
    }
}

function createVolcanoEffect(fromLeft){
    playSfx('volcano');
    applyCameraShake('normal',1200);
    const overlay = createGlobalOverlay();
    // central plume remains for local flair (optional keep old if desired)
    const container=document.getElementById('battle-effects');
    const plume=document.createElement('div');
    plume.className='volcano-plume';
    plume.style[fromLeft?'left':'right']='15%';
    if(!fromLeft) plume.style.transform='scaleX(-1)';
    container.appendChild(plume);
    for(let i=0;i<10;i++){
        const drop=document.createElement('div');
        drop.className='lava-drop';
        drop.style.setProperty('--lx', `${(Math.random()*200-100)}px`);
        drop.style.animationDelay = (0.15 + Math.random()*0.45)+'s';
        if(!fromLeft) drop.style.transform='scaleX(-1)';
        container.appendChild(drop);
        setTimeout(()=>drop.remove(),1000);
    }
    if(overlay){
        // add some flying debris emojis
        for(let i=0;i<14;i++){
            const e=document.createElement('span');
            e.textContent = Math.random()<0.7 ? '🔥':'🪨';
            e.style.position='absolute';
            e.style.fontSize='2.2rem';
            e.style.left = fromLeft? '0%':'100%';
            e.style.top = (10+Math.random()*80)+'%';
            const travel = fromLeft? (60+Math.random()*50) : -(60+Math.random()*50);
            const rise = (Math.random()*-40);
            e.style.transition='transform 1.1s linear, opacity 1.1s linear';
            requestAnimationFrame(()=>{e.style.transform=`translate(${travel}vw, ${rise}vh) rotate(${Math.random()*720}deg)`; e.style.opacity='0';});
            overlay.appendChild(e);
        }
        setTimeout(()=>overlay.remove(),1200);
    }
    setTimeout(()=>plume.remove(),1400);
}

function createLightningEffect(fromLeft){
    playSfx('lightning');
    applyCameraShake('normal',800);
    const overlay = createGlobalOverlay();
    if(overlay){
        const flashes = 10;
        for(let i=0;i<flashes;i++){
            const bolt=document.createElement('div');
            bolt.className='lightning-bolt-fall';
            bolt.textContent='⚡';
            bolt.style.left = (10 + Math.random()*80)+'%';
            bolt.style.top='-10%';
            bolt.style.animationDelay = (Math.random()*0.4)+'s';
            overlay.appendChild(bolt);
            setTimeout(()=>bolt.remove(),1000);
        }
        setTimeout(()=>overlay.remove(),1100);
    }
}

function createSmogEffect(fromLeft){
    const overlay = createGlobalOverlay();
    applyCameraShake('mild',1500);
    if(overlay){
        for(let i=0;i<18;i++){
            const cloud=document.createElement('span');
            cloud.className='smog-emoji';
            cloud.textContent = Math.random()<0.5? '💨':'☁️';
            const sx = fromLeft? -20 - Math.random()*20 : 20 + Math.random()*20; // start x offset vw
            const sy = -10 + Math.random()*120; // start y vh
            const ex = fromLeft? (60+Math.random()*50) : -(60+Math.random()*50);
            const ey = (Math.random()*20 - 10);
            cloud.style.setProperty('--sx', sx+'vw');
            cloud.style.setProperty('--sy', sy+'vh');
            cloud.style.setProperty('--sx-end', ex+'vw');
            cloud.style.setProperty('--sy-end', ey+'vh');
            cloud.style.animation='smogDrift 2.4s linear forwards';
            overlay.appendChild(cloud);
        }
        setTimeout(()=>overlay.remove(),2400);
    }
}

function createStormEffect(fromLeft){
    playSfx('storm');
    applyCameraShake('intense',1300);
    const overlay = createGlobalOverlay();
    if(overlay){
        for(let i=0;i<16;i++){
            const e=document.createElement('span');
            e.className='storm-emoji';
            e.textContent = Math.random()<0.5 ? '🌪️':'💨';
            const cx = fromLeft? -10 - Math.random()*20 : 110 + Math.random()*20; // start
            const cy = Math.random()*100; // vh
            const ex = fromLeft? (80+Math.random()*40) : -(80+Math.random()*40);
            const ey = (Math.random()*40 - 20);
            e.style.setProperty('--cx', cx+'vw');
            e.style.setProperty('--cy', cy+'vh');
            e.style.setProperty('--cx-end', ex+'vw');
            e.style.setProperty('--cy-end', ey+'vh');
            e.style.animation='stormEmojiSpin 1.4s linear forwards';
            overlay.appendChild(e);
        }
        setTimeout(()=>overlay.remove(),1500);
    }
}

function createDragonBreath(fromLeft){
    playSfx('dragon');
    applyCameraShake('normal',900);
    const overlay = createGlobalOverlay();
    if(overlay){
        const cone=document.createElement('div');
        cone.className='dragon-cone';
        cone.style.width='0';
        cone.style[fromLeft? 'left':'right']='0';
        cone.style.setProperty('--cone-x', fromLeft? '80vw':'-80vw');
        overlay.appendChild(cone);
        setTimeout(()=>cone.remove(),900);
        // sprinkle flame emojis in cone path
        for(let i=0;i<20;i++){
            const f=document.createElement('span');
            f.className='dragon-emoji';
            f.textContent = Math.random()<0.2 ? '🐉':'🔥';
            f.style.left = fromLeft? '0':'100%';
            f.style.top = (20+Math.random()*60)+'%';
            f.style.opacity='1';
            f.style.transition='transform 0.9s linear, opacity 0.9s linear';
            requestAnimationFrame(()=>{f.style.transform=`translateX(${fromLeft? 80:-80}vw) translateY(${(Math.random()*20-10)}vh) scale(${0.6+Math.random()*0.6}) rotate(${Math.random()*720}deg)`; f.style.opacity='0';});
            overlay.appendChild(f);
        }
        setTimeout(()=>overlay.remove(),900);
    }
}

// ===================== RESTORED CORE GAME FUNCTIONS (previously removed) ===================== //

// Update battle results in data
function updateBattleResults(winner, loser) {
    continentData = getCurrentContinentData();
    if (!continentData.countries[winner] || !continentData.countries[loser]) return;
    continentData.countries[winner].wins = (continentData.countries[winner].wins || 0) + 1;
    continentData.countries[winner].battlesPlayed = (continentData.countries[winner].battlesPlayed || 0) + 1;
    continentData.countries[winner].lastBattle = new Date().toISOString();

    continentData.countries[loser].losses = (continentData.countries[loser].losses || 0) + 1;
    continentData.countries[loser].battlesPlayed = (continentData.countries[loser].battlesPlayed || 0) + 1;
    continentData.countries[loser].lastBattle = new Date().toISOString();
    // The loser's whole polygon is redistributed: the winner receives the chosen
    // percentage and neighbouring countries receive the remainder.
    continentData.countries[loser].eliminated = true;
    continentData.eliminatedCountries = Array.isArray(continentData.eliminatedCountries)
        ? continentData.eliminatedCountries.filter(name => name !== loser)
        : [];
    continentData.eliminatedCountries.push(loser);

    continentData.totalBattles = (continentData.totalBattles || 0) + 1;

    // Territory ownership is resolved on the map after the user reviews the result.
    const territorySetting = localStorage.getItem('countryBattleRoyale_territoryAttackSetting') || '100';
    const actualPercentage = territorySetting === 'random'
        ? Math.floor(Math.random() * 100) + 1
        : Math.max(1, Math.min(100, parseInt(territorySetting, 10) || 100));
    localStorage.setItem('countryBattleRoyale_pendingTerritoryBattle', JSON.stringify({
        id: `territory-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        continent: currentContinent,
        winner,
        loser,
        setting: territorySetting,
        percentage: actualPercentage,
        seed: Date.now() ^ winner.length ^ (loser.length << 8),
        createdAt: new Date().toISOString()
    }));

    if (typeof saveBattleData === 'function') saveBattleData();
}

function resumeBattleAudioImmediately(){
    if(audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
}

window.addEventListener('pageshow', resumeBattleAudioImmediately);
window.addEventListener('focus', resumeBattleAudioImmediately);
document.addEventListener('visibilitychange', () => {
    if(!document.hidden) resumeBattleAudioImmediately();
});

function seeBattleOnMap() {
    if (!localStorage.getItem('countryBattleRoyale_pendingTerritoryBattle')) {
        newBattle();
        return;
    }
    localStorage.setItem('countryBattleRoyale_mapMode', 'resolution');
    if (isTrialMode()) setTrialSequenceStep('territory');
    if (isAutoBattleRoyale() || isTrialMode()) window.location.replace('map-screen.html');
    else window.location.href = 'map-screen.html';
}

// Show battle results
function showBattleResults(winner, loser, percentages, battleRandom) {
    return new Promise(resolve => {
        const fighter1 = document.querySelector('.fighter-1');
        const fighter2 = document.querySelector('.fighter-2');
        const winnerAnnouncement = document.getElementById('winner-announcement');
        const battleResult = document.getElementById('battle-result');

        if (!fighter1 || !fighter2) return resolve();

        if (winner === selectedCountries.country1) {
            fighter1.classList.add('winner');
            fighter2.classList.add('loser');
        } else {
            fighter2.classList.add('winner');
            fighter1.classList.add('loser');
        }

        if (winnerAnnouncement) {
            winnerAnnouncement.innerHTML = `
                🏆 ${winner} WINS! 🏆<br>
                <small>Roll: ${battleRandom}% | Needed: ${winner === selectedCountries.country1 ? '≤' + percentages.country1 : '>' + percentages.country1}%</small>
            `;
        }

        // Hide commentary container after the winner is announced
        try {
            const commentaryEl = document.getElementById('commentary');
            if (commentaryEl) {
                commentaryEl.style.opacity = '0';
                setTimeout(() => { try { commentaryEl.textContent = ''; commentaryEl.style.display = 'none'; } catch(e){} }, 350);
            }
        } catch (e) { /* ignore */ }

        if (battleResult) battleResult.style.display = 'block';
    // Play victory SFX
    try { playSfx('victory'); } catch(e) { /* ignore */ }
        if (isAutoBattleRoyale()) {
            setTimeout(() => {
                if (isAutoBattleRoyale()) seeBattleOnMap();
            }, 4000);
        }
        setTimeout(resolve, 1000);
    });
}

// Update the attack caption immediately. Avoid queued fade timers during long
// automatic runs; they retained stale strings and eventually fell behind.
function updateCommentary(text) {
    const commentary = document.getElementById('commentary');
    if (!commentary) return;
    // If empty or falsy text, fade out and hide the container
    if (!text) {
        commentary.innerHTML = '';
        commentary.style.display = 'none';
        return;
    }

    // Ensure container is visible when setting text
    commentary.style.display = '';
    commentary.innerHTML = text;
    commentary.style.opacity = '1';
}

// Helper: animate fighter style changes with promise
function animateFighterTo(el, props = {}, ms = 450) {
    return new Promise(resolve => {
        if (!el) return resolve();
        const prevTransition = el.style.transition || '';
        el.style.transition = `all ${ms}ms ease`;
        if (props.left !== undefined) el.style.left = props.left;
        if (props.right !== undefined) el.style.right = props.right;
        if (props.top !== undefined) el.style.top = props.top;
        if (props.transform !== undefined) el.style.transform = props.transform;
        if (props.opacity !== undefined) el.style.opacity = props.opacity;
        const onEnd = () => {
            el.removeEventListener('transitionend', onEnd);
            el.style.transition = prevTransition;
            resolve();
        };
        el.addEventListener('transitionend', onEnd);
        // Fallback if transitionend doesn't fire
        setTimeout(() => {
            try { el.removeEventListener('transitionend', onEnd); } catch (e) {}
            el.style.transition = prevTransition;
            resolve();
        }, ms + 80);
    });
}

// Build dramatic tension
async function buildTension() {
    const currentSpeed = battleSpeed.settings[battleSpeed.current];
    const tensionPhrases = [
        "🥁 The drums of war echo across Asia...",
        "⚡ Ancient powers awaken...",
        "🌪️ The battlefield trembles with anticipation...",
        "🔥 Legends will be written today...",
        "💀 Only one can emerge victorious..."
    ];
    for (let i = 0; i < 3; i++) {
        const phrase = tensionPhrases[Math.floor(Math.random() * tensionPhrases.length)];
        updateCommentary(phrase);
        await new Promise(r => setTimeout(r, currentSpeed.tensionDelay));
    }
}

// Start a new battle (reset UI back to selection)
function newBattle() {
    // Trial mode: increment battle count and reset sequence
    if (isTrialMode()) {
        incrementTrialBattle();
        resetTrialSequence();
        
        // Check if they've used all battles
        if (!hasTrialBattlesRemaining()) {
            // Redirect to wheel which will show the limit message
            window.location.href = 'wheel-screen.html';
            return;
        }
        
        // Redirect back to wheel for next sequence
        window.location.href = 'wheel-screen.html';
        return;
    }
    
    isBattling = false;
    const f1 = document.querySelector('.fighter-1');
    const f2 = document.querySelector('.fighter-2');
    if (f1) f1.className = 'fighter fighter-1';
    if (f2) f2.className = 'fighter fighter-2';

    // Hide mid-spacer and clear any inline positioning/styles applied during previous simple battle
    const midSpacer = document.getElementById('mid-spacer');
    if (midSpacer) midSpacer.style.display = 'none';
    if (f1) {
        f1.style.position = '';
        f1.style.left = '';
        f1.style.right = '';
        f1.style.top = '';
        f1.style.transform = '';
        f1.style.zIndex = '';
        f1.style.opacity = '';
        f1.style.transition = '';
        f1.style.filter = '';
    }
    if (f2) {
        f2.style.position = '';
        f2.style.left = '';
        f2.style.right = '';
        f2.style.top = '';
        f2.style.transform = '';
        f2.style.zIndex = '';
        f2.style.opacity = '';
        f2.style.transition = '';
        f2.style.filter = '';
    }

    const sel = document.querySelector('.selection-panel');
    const arena = document.getElementById('battle-arena');
    if (sel) sel.style.display = 'grid';
    if (arena) arena.style.display = 'none';

    continentData = getCurrentContinentData();
    continentCountries = getCountriesByContinent(currentContinent);
    const wheelSel = localStorage.getItem('wheelSelectedCountry');
    selectedCountries = { country1: (wheelSel && continentCountries[wheelSel] && (!continentData.countries[wheelSel] || !continentData.countries[wheelSel].eliminated)) ? wheelSel : null, country2: null };
    const cn1 = document.getElementById('country-name-1');
    const cn2 = document.getElementById('country-name-2');
    if (cn1) cn1.textContent = selectedCountries.country1 ? selectedCountries.country1 : 'Select a country';
    if (cn2) cn2.textContent = 'Select a country';
    const s1 = document.getElementById('stats-1');
    const s2 = document.getElementById('stats-2');
    if (s1) s1.innerHTML = '';
    if (s2) s2.innerHTML = '';
    const cb1 = document.getElementById('country-ball-1');
    const cb2 = document.getElementById('country-ball-2');
    if (cb1) cb1.style.backgroundImage = selectedCountries.country1 ? `url(${continentCountries[selectedCountries.country1].flag})` : '';
    if (cb2) cb2.style.backgroundImage = '';

    document.querySelectorAll('.country-ball.selected').forEach(ball => ball.classList.remove('selected'));
    renderCountryGrids();
    updateBattleButton();
    updateCommentary('Welcome to the Asian Country Battle Royale! Select two countries to see an epic battle unfold with strategic analysis.');
}

// Render leaderboard
function renderLeaderboard() {
    const leaderboard = document.getElementById('leaderboard');
    if (!leaderboard || leaderboard.closest('[hidden]') || !continentData || !continentData.countries) return;
    const restoreBtn = document.getElementById('restore-btn');
    const eliminatedList = Object.entries(continentData.countries).filter(([_, d]) => d.eliminated);
    if (restoreBtn) restoreBtn.style.display = eliminatedList.length ? 'block':'none';
    const activeEntries = Object.entries(continentData.countries)
        .filter(([_, data]) => !data.eliminated); // only non-eliminated
    const sortedCountries = activeEntries.sort((a, b) => {
        const aWins = (a[1].wins||0), bWins = (b[1].wins||0);
        if (bWins !== aWins) return bWins - aWins; // more wins first
        const aLoss = (a[1].losses||0), bLoss = (b[1].losses||0);
        return aLoss - bLoss; // fewer losses next
    });
    leaderboard.innerHTML = '';
    sortedCountries.forEach(([country, data], index) => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
    // Cap battle power at new 75% maximum (was 80%)
    const currentPercentage = Math.min(50 + ((data.wins||0) * 3), 75);
        item.innerHTML = `
            <div class=\"rank\">#${index + 1}</div>
            <div class=\"leaderboard-country-ball\" style=\"background-image: url(${continentCountries[country]?.flag || ''})\"></div>
            <div>
                <strong>${country}</strong>
                <div class=\"country-stats">
                    ${(data.wins||0)}W | ${currentPercentage}% Battle Power
                </div>
            </div>`;
        leaderboard.appendChild(item);
    });
}

// Reset all statistics for current continent
function resetAllStats() {
    const continentNames = {americas: 'Americas', asia_australia: 'Asia + Australia', africa: 'Africa', europe: 'Europe', all: 'All Countries'};
    const continentName = continentNames[currentContinent] || currentContinent;
    if (!confirm(`Are you sure you want to reset all battle statistics for ${continentName}? This cannot be undone!`)) return;
    continentData = getCurrentContinentData();
    Object.keys(continentData.countries).forEach(country => {
        continentData.countries[country] = {
            wins: 0,
            losses: 0,
            winPercentage: 50,
            battlesPlayed: 0,
            lastBattle: null,
            eliminated: false
        };
    });
    continentData.totalBattles = 0;
    continentData.eliminatedCountries = [];
    // Also clear removed countries in the wheel
    localStorage.removeItem('countryBattleRoyale_removedCountries');
    localStorage.removeItem('countryBattleRoyale_territoryEvents');
    localStorage.removeItem('countryBattleRoyale_pendingTerritoryBattle');
    localStorage.removeItem('countryBattleRoyale_mapMode');
    localStorage.removeItem('countryBattleRoyale_lastCountedTerritoryEvent');
    if (typeof saveBattleData === 'function') saveBattleData();
    renderCountryGrids();
    renderLeaderboard();
    updateCommentary(`All battle statistics for ${continentName} have been reset! Every country starts fresh with equal chances. Let the battles begin anew!`);
}

// Reset individual country statistics (wins/losses only, not elimination)
function resetCountryStats() {
    const continentNames = {americas: 'Americas', asia_australia: 'Asia + Australia', africa: 'Africa', europe: 'Europe', all: 'All Countries'};
    const continentName = continentNames[currentContinent] || currentContinent;
    if (!confirm(`Are you sure you want to reset win/loss statistics for all countries in ${continentName}? Countries will keep their elimination status. This cannot be undone!`)) return;
    continentData = getCurrentContinentData();
    Object.keys(continentData.countries).forEach(country => {
        // Keep elimination status, reset stats
        const wasEliminated = continentData.countries[country].eliminated;
        continentData.countries[country].wins = 0;
        continentData.countries[country].losses = 0;
        continentData.countries[country].winPercentage = 50;
        continentData.countries[country].battlesPlayed = 0;
        continentData.countries[country].lastBattle = null;
        continentData.countries[country].eliminated = wasEliminated;
    });
    continentData.totalBattles = 0;
    if (typeof saveBattleData === 'function') saveBattleData();
    renderCountryGrids();
    renderLeaderboard();
    updateCommentary(`Country statistics for ${continentName} have been reset! Win/loss records cleared while keeping elimination status.`);
}

// Populate restore country select element
function populateRestoreSelect(){
    const select = document.getElementById('restore-select');
    if(!select) return;
    select.innerHTML='';
    continentData = getCurrentContinentData();
    const eliminated = Object.entries(continentData.countries).filter(([_,d])=>d.eliminated);
    if(!eliminated.length){
        const opt=document.createElement('option');
        opt.textContent='No eliminated countries';
        opt.value='';
        select.appendChild(opt);
        return;
    }
    eliminated.forEach(([c,d])=>{
        const opt=document.createElement('option');
        opt.value=c; opt.textContent=c;
        select.appendChild(opt);
    });
}

// Export functions to window for debugging
window.startBattle = startBattle;
window.newBattle = newBattle;
window.resetAllStats = resetAllStats;
