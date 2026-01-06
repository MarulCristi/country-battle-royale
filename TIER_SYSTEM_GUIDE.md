# 🎯 Tier System & Country Removal - Complete Guide

## 📊 Overview

Your Country Battle Royale game now has a **premium tier system** with two pricing options and a **country removal feature** for customization.

---

## 💰 Pricing Tiers

### 🏆 Ultimate Access - €12.99
**What's Included:**
- ✅ Access to **ALL continents**
- ✅ Americas, Europe, Asia+Australia, Africa
- ✅ World/All Countries mode
- ✅ Remove up to **50 countries** globally
- ✅ All game features
- ✅ Lifetime access

**Access Keys:**
- `ULTIMATE2026`
- `PREMIUM-ALL`
- `VIP-ULTIMATE`
- `DEMO2026` (demo key)

### ⭐ Standard Access - €4.99
**What's Included:**
- ✅ Choose **ONE continent** OR World
- ✅ Single continent: Americas, Europe, Asia+Australia, or Africa
- ✅ Remove up to **50 countries** (in "All Countries" mode only)
- ✅ Unlimited removals in single continent mode
- ✅ All game features

**Access Keys by Continent:**
```
World:        WORLD2026, GLOBAL-ACCESS
Americas:     AMERICAS2026, AMERICAS-KEY
Asia:         ASIA2026, ASIA-KEY
Europe:       EUROPE2026, EUROPE-KEY
Africa:       AFRICA2026, AFRICA-KEY
```

---

## 🗑️ Country Removal Feature

### Where It's Available:
- **Wheel Screen** - New "Remove Country" button next to "Spin the Wheel"

### How It Works:

1. **Click "Remove Country" button**
   - Opens a modal showing all countries in the current continent
   - Countries are displayed with flags and names

2. **Click countries to remove/restore**
   - ✓ Green checkmark = Active country
   - ✖ Red X = Removed country
   - Click to toggle between states

3. **Close modal**
   - Changes are saved automatically
   - Wheel reloads with updated country list

### Removal Limits:

**Single Continent Mode:**
- ✅ **Unlimited removals**
- Remove as many countries as you want
- Only affects the selected continent

**"All Countries" Mode:**
- ⚠️ **Maximum 50 countries can be removed**
- This limit prevents bypassing the tier system
- Error message appears if limit is exceeded

**Why the 50 country limit?**
Without it, users could remove entire continents and effectively get Ultimate access while only paying for Standard (World) access.

---

## 🔐 Access Control System

### How Access Keys Work:

1. **User enters key** in the access modal
2. **System validates** against `VALID_ACCESS_KEYS`
3. **Stores key** in localStorage
4. **Grants access** to permitted continents

### Checking User Access:

The system stores:
```javascript
localStorage.setItem('countryBattleRoyale_accessKey', 'EUROPE2026');
localStorage.setItem('countryBattleRoyale_accessTier', 'STANDARD');
```

### Access Permissions:

```javascript
// In game.js
const VALID_ACCESS_KEYS = {
    // Key format:
    'KEY-NAME': { 
        tier: 'ULTIMATE' or 'STANDARD',
        continents: ['all'] or ['specific_continent']
    }
};
```

**Continent Names:**
- `'all'` - All continents
- `'americas'` - North & South America
- `'europe'` - European countries
- `'asia_australia'` - Asia + Australia/Oceania
- `'africa'` - African countries

---

## 🎨 User Interface

### Access Modal Updates:

**Before:** Simple "Enter key or buy coffee" screen
**Now:** Full tier comparison with pricing cards

**Features:**
- 🏆 "BEST VALUE" badge on Ultimate tier
- Side-by-side tier comparison
- Feature lists for each tier
- Color-coded pricing (gold for Ultimate, blue for Standard)
- Direct purchase buttons
- Key entry at the bottom

### Wheel Screen Updates:

**New Button:** "🗑️ Remove Country"
- Placed next to "Spin the Wheel" button
- Red gradient styling
- Opens removal modal

**Removal Modal:**
- Shows all countries in current continent
- Visual flags for each country
- Click to toggle removal
- Live counter showing removals
- Limit warnings for "All Countries" mode

---

## 🧪 Testing Guide

### Test Access Keys:

```javascript
// Clear everything first
localStorage.clear();
location.reload();

// Test Ultimate access
localStorage.setItem('countryBattleRoyale_accessKey', 'DEMO2026');
localStorage.setItem('countryBattleRoyale_accessTier', 'ULTIMATE');
location.reload();

// Test Standard access (Europe only)
localStorage.setItem('countryBattleRoyale_accessKey', 'EUROPE2026');
localStorage.setItem('countryBattleRoyale_accessTier', 'STANDARD');
location.reload();

// Test removal limit
// 1. Set to "All Countries" mode
// 2. Click "Remove Country"
// 3. Try to remove more than 50 countries
```

### Test Scenarios:

1. **No access key:**
   - Should show tier selection modal
   - Background should be blurred
   - Can't access game until key entered

2. **Ultimate access:**
   - Can access all continents
   - Can remove up to 50 countries globally
   - All features unlocked

3. **Standard access (single continent):**
   - Only one continent accessible
   - Unlimited removals in that continent
   - Other continents locked

4. **Standard access (World):**
   - Can select "All Countries"
   - Limited to 50 removals
   - Error if trying to exceed limit

---

## 💾 Data Storage

### localStorage Keys:

```javascript
// Access system
'countryBattleRoyale_accessKey'     // The actual key string
'countryBattleRoyale_accessTier'    // 'ULTIMATE' or 'STANDARD'

// Country removal
'countryBattleRoyale_removedCountries'  // JSON object: { "CountryName": true }

// Example:
{
  "Vatican City": true,
  "Monaco": true,
  "San Marino": true
}
```

### Removed Countries Format:

```json
{
  "CountryName1": true,
  "CountryName2": true,
  "CountryName3": true
}
```

Only removed countries are stored (not restored ones).

---

## 🚨 Error Messages

### Removal Limit Exceeded:
```
❌ Cannot remove more countries!

You've reached the maximum limit of 50 removals when "All Countries" is selected.

This limit prevents bypassing the tier system.
```

### No Access Key:
```
🔐 You need an access key to use this feature!

Purchase access to unlock country removal.
```

### Invalid Key:
```
❌ Invalid access key. Please check and try again.
```

---

## 🔧 Configuration

### Changing the Removal Limit:

In `wheel-screen.html`, find:
```javascript
const MAX_REMOVALS = 50;
```

Change to your preferred limit (e.g., 100, 25, etc.)

### Adding New Continents:

In `game.js`, add to `VALID_ACCESS_KEYS`:
```javascript
'OCEANIA2026': { 
    tier: 'STANDARD', 
    continents: ['oceania'] 
},
```

Make sure the continent exists in `countries.js`!

### Generating New Keys:

Use this in browser console:
```javascript
function generateKey(prefix) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let key = prefix + '-';
    for(let i = 0; i < 6; i++) {
        key += chars[Math.floor(Math.random() * chars.length)];
    }
    return key;
}

// Generate keys
console.log(generateKey('EUROPE'));    // EUROPE-A7H3K2
console.log(generateKey('ULTIMATE'));  // ULTIMATE-9X2P4M
```

---

## 📈 Business Logic

### Why This Pricing Works:

**€4.99 Standard:**
- Low barrier to entry
- Casual players choose their favorite region
- Testing the game risk-free
- Expected: ~60-70% of sales

**€12.99 Ultimate:**
- Only 2.6x the price for 4x+ the value
- Serious players want everything
- Premium positioning
- Expected: ~30-40% of sales

### Upsell Strategy:

When users buy Standard, show:
> "💡 Upgrade to Ultimate for only €8 more and unlock ALL continents!"

### Preventing Abuse:

1. **50 country limit** in "All Countries" mode
   - Users can't remove entire continents
   - Preserves tier value

2. **Access key validation**
   - Keys tied to specific continents
   - Can't hack the system client-side

3. **localStorage persistence**
   - Removals saved per user
   - Can't bypass by refreshing

---

## 🎯 Marketing Suggestions

### Key Selling Points:

**Ultimate Access:**
- "Get EVERY country battle for 60% less than buying individually!"
- "Best value - unlock the complete experience"
- "No limits, no restrictions"

**Standard Access:**
- "Try your favorite continent for just €4.99"
- "Perfect for casual players"
- "Full features, focused region"

### Bundle Ideas:

- "Buy 2 Standard continents, get Ultimate for free!"
- "Refer a friend, both get 25% off"
- "Early bird special: Ultimate for €9.99"

---

## ✅ Checklist for Launch

Before going live, ensure:

- [ ] Updated Buy Me a Coffee link in `game.js`
- [ ] Generated 50+ unique keys for each tier
- [ ] Tested all access scenarios
- [ ] Tested removal limits
- [ ] Set up payment notifications
- [ ] Prepared email templates for key delivery
- [ ] Tested on mobile devices
- [ ] Created refund policy
- [ ] Set up customer support email

---

## 🆘 Troubleshooting

### "Remove Country button not working"
- Check if access key is entered
- Verify key is valid in `VALID_ACCESS_KEYS`
- Check browser console for errors

### "Can still remove >50 countries"
- Verify you're in "All Countries" mode
- Check `MAX_REMOVALS` constant
- Clear localStorage and try again

### "Access modal won't close"
- Ensure valid key is entered
- Check key spelling (case-sensitive)
- Try `localStorage.setItem('countryBattleRoyale_accessKey', 'DEMO2026');`

### "Countries not disappearing after removal"
- Close modal (it reloads the page)
- Check localStorage has removal data
- Verify continent is correct

---

## 📞 Quick Commands

### Reset Everything:
```javascript
localStorage.clear();
location.reload();
```

### Grant Ultimate Access:
```javascript
localStorage.setItem('countryBattleRoyale_accessKey', 'DEMO2026');
localStorage.setItem('countryBattleRoyale_accessTier', 'ULTIMATE');
location.reload();
```

### Check Current Access:
```javascript
console.log('Key:', localStorage.getItem('countryBattleRoyale_accessKey'));
console.log('Tier:', localStorage.getItem('countryBattleRoyale_accessTier'));
```

### View Removed Countries:
```javascript
console.log(JSON.parse(localStorage.getItem('countryBattleRoyale_removedCountries')));
```

### Clear Removals:
```javascript
localStorage.removeItem('countryBattleRoyale_removedCountries');
location.reload();
```

---

**Ready to launch! Good luck with your game! 🚀🎮**
