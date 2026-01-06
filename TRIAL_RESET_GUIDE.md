# 🔄 How to Reset Your Trial & Become a New User

## Method 1: Reset Trial Data (Recommended for Testing)
Open your browser's Developer Console and run these commands:

```javascript
// Reset ONLY trial data (keeps other settings)
localStorage.removeItem('countryBattleRoyale_trialBattles');
localStorage.removeItem('countryBattleRoyale_trialDate');
location.reload();
```

## Method 2: Reset Everything (Full New User Experience)
```javascript
// Clear ALL game data (access key, trials, stats, everything)
localStorage.clear();
location.reload();
```

## Method 3: Reset Just Access Key
```javascript
// Remove access key only (become trial user again)
localStorage.removeItem('countryBattleRoyale_accessKey');
location.reload();
```

## Method 4: Browser Settings (No Code)

### Chrome/Edge:
1. Press `F12` to open DevTools
2. Go to **Application** tab
3. Expand **Local Storage** in left sidebar
4. Click on your site URL
5. Right-click and select **Clear**
6. Refresh the page

### Firefox:
1. Press `F12` to open DevTools
2. Go to **Storage** tab
3. Expand **Local Storage**
4. Click on your site URL
5. Right-click and select **Delete All**
6. Refresh the page

### Safari:
1. Go to Safari → Preferences → Advanced
2. Check "Show Develop menu"
3. Develop → Show Web Inspector
4. Go to Storage tab
5. Select Local Storage → Your site
6. Clear all items

## Quick Test Commands

### Check Current Status:
```javascript
console.log('Access Key:', localStorage.getItem('countryBattleRoyale_accessKey'));
console.log('Battles Used Today:', localStorage.getItem('countryBattleRoyale_trialBattles'));
console.log('Trial Date:', localStorage.getItem('countryBattleRoyale_trialDate'));
```

### Set Custom Battle Count:
```javascript
// Set to 0 battles used (3 remaining)
localStorage.setItem('countryBattleRoyale_trialBattles', '0');
location.reload();

// Set to 2 battles used (1 remaining)
localStorage.setItem('countryBattleRoyale_trialBattles', '2');
location.reload();

// Set to 3 battles used (0 remaining)
localStorage.setItem('countryBattleRoyale_trialBattles', '3');
location.reload();
```

### Grant Instant Access:
```javascript
localStorage.setItem('countryBattleRoyale_accessKey', 'DEMO2026');
location.reload();
```

## Valid Access Keys (for testing):
- `DEMO2026`
- `PREMIUM`
- `VIP2026`

## Trial System Details:
- **Free battles per day:** 3
- **Resets:** Automatically at midnight (local time)
- **Storage:** Browser localStorage (per domain)
- **No account needed:** Everything is stored locally

## Notes for Development:
- Each browser has separate localStorage
- Incognito/Private mode has separate storage
- Clearing browser history may clear localStorage
- localStorage persists across page reloads
- Different URLs/ports have different storage

---
**Need to test the trial experience?** Use Method 1 to reset just the trial counter!
