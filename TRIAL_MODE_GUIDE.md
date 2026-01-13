# 🎮 Trial Mode - Complete Guide

## 📊 Overview

Your Country Battle Royale game now includes a **FREE Trial Mode** that allows users to try the game without payment. Trial users get **3 battles per day** with specific restrictions and an enforced gameplay sequence.

---

## 🆓 Trial Mode Features

### What's Included:
- ✅ **Completely FREE** - No payment required
- ✅ **3 battles per day** - Resets at midnight
- ✅ **World/All Countries only** - No continent selection
- ✅ **Progress saved** - Stats and rankings persist
- ⚠️ **Enforced sequence** - Must follow: Wheel → Arrow → Battle

### Restrictions:
- ❌ Cannot select specific continents (World only)
- ❌ Cannot remove countries
- ❌ Cannot navigate freely between screens
- ❌ Limited to 3 battles per 24-hour period

---

## 🎯 How Trial Mode Works

### Activation

1. **Access Modal**
   - When user opens the game without an access key
   - Modal displays three tiers: Trial (FREE), Ultimate, and Standard
   - User clicks "Start Free Trial" button

2. **Automatic Setup**
   - Trial mode is activated immediately
   - User is redirected to Country Wheel screen
   - Daily battle count starts at 0/3

### The Enforced Sequence

Trial users MUST follow this exact sequence for each battle:

```
Step 1: Country Wheel → Select first country
    ↓
Step 2: Arrow Spinner → Select second country (random)
    ↓
Step 3: Battle Arena → Fight and view results
    ↓
    Back to Step 1 (if battles remaining)
```

**Key Points:**
- Users cannot skip steps or navigate freely
- Navigation buttons are hidden in trial mode
- Each screen displays current step and battles remaining
- After battle completes, user is automatically redirected to Wheel

---

## 💾 Technical Implementation

### localStorage Keys

```javascript
// Trial mode status
'countryBattleRoyale_trialMode' = 'true'

// Daily battle tracking
'countryBattleRoyale_trialBattles' = '0' to '3'
'countryBattleRoyale_trialDate' = 'Mon Jan 13 2026'

// Sequence tracking
'countryBattleRoyale_trialSequence' = 'wheel' | 'arrow' | 'battle'
'countryBattleRoyale_trialCountry1' = 'CountryName'
'countryBattleRoyale_trialCountry2' = 'CountryName'
```

### Core Functions

**In game.js:**
```javascript
isTrialMode()                  // Check if trial is active
enableTrialMode()              // Activate trial mode
disableTrialMode()             // Deactivate (when key entered)
getTrialBattlesUsed()          // Get current battle count
getTrialBattlesRemaining()     // Get remaining battles
hasTrialBattlesRemaining()     // Check if user can battle
incrementTrialBattle()         // Add 1 to battle count
resetTrialBattlesIfNewDay()    // Reset count at midnight
setTrialSequenceStep(step)     // Set current sequence step
getTrialSequenceStep()         // Get current step
resetTrialSequence()           // Reset to wheel step
```

---

## 🖥️ Screen-Specific Behavior

### wheel-screen.html (Step 1)

**What Happens:**
- Continent selector forced to "World" and disabled
- Navigation buttons hidden
- "Remove Country" button hidden
- Trial info banner shows: "Step 1: Country Wheel | X/3 Battles Remaining"
- When wheel spins and selects country:
  - Country stored in `TRIAL_COUNTRY1_STORAGE`
  - Sequence step set to 'arrow'
  - Auto-redirect to arrow-screen.html after 2 seconds

**Limit Check:**
- If user has 0 battles remaining, wheel is disabled
- Modal appears: "Daily Limit Reached"
- Options: Upgrade Now or Close

### arrow-screen.html (Step 2)

**What Happens:**
- Navigation buttons hidden
- Trial info banner shows: "Step 2: Arrow Spinner | X/3 Battles Remaining"
- If user tries to access directly, redirected back to wheel
- When arrow spins:
  - Random country selected (different from country1)
  - Country stored in `TRIAL_COUNTRY2_STORAGE`
  - Sequence step set to 'battle'
  - Auto-redirect to index.html after 2 seconds

### index.html (Step 3 - Battle Arena)

**What Happens:**
- Navigation buttons hidden
- Battle mode selector hidden
- Trial info banner shows: "Step 3: Battle | X/3 Battles Remaining"
- If user tries to access directly, redirected back to wheel
- Countries auto-selected from storage
- Battle auto-starts after 1 second
- When "New Battle" clicked:
  - Battle count incremented
  - Sequence reset to 'wheel'
  - If battles remaining: redirect to wheel
  - If no battles remaining: redirect to wheel with limit message

---

## 📈 User Flow Diagram

```
User Opens Game
    ↓
No Access Key?
    ↓
[Access Modal Appears]
    ↓
User Clicks "Start Free Trial"
    ↓
Trial Mode Activated (0/3 battles)
    ↓
╔════════════════════════════════╗
║   COUNTRY WHEEL (Step 1)       ║
║   - Spin wheel                 ║
║   - Select country 1           ║
║   - Auto-redirect to arrow     ║
╚════════════════════════════════╝
    ↓ (2 sec delay)
╔════════════════════════════════╗
║   ARROW SPINNER (Step 2)       ║
║   - Spin arrow                 ║
║   - Random country 2 selected  ║
║   - Auto-redirect to battle    ║
╚════════════════════════════════╝
    ↓ (2 sec delay)
╔════════════════════════════════╗
║   BATTLE ARENA (Step 3)        ║
║   - Auto-start battle          ║
║   - View results               ║
║   - Click "New Battle"         ║
╚════════════════════════════════╝
    ↓
Battle count: 1/3
    ↓
[Redirect to Wheel]
    ↓
Repeat for battle 2/3
    ↓
Repeat for battle 3/3
    ↓
╔════════════════════════════════╗
║   LIMIT REACHED                ║
║   - Modal: "Daily Limit"       ║
║   - Options:                   ║
║     • Upgrade Now              ║
║     • Close                    ║
╚════════════════════════════════╝
```

---

## 🔄 Daily Reset

### How It Works:
- Battle count resets automatically at midnight (local time)
- Uses `Date().toDateString()` to track current day
- Function `resetTrialBattlesIfNewDay()` checks on every page load
- If stored date ≠ today's date:
  - Reset battle count to 0
  - Update stored date to today

### Code:
```javascript
function resetTrialBattlesIfNewDay() {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem(TRIAL_DATE_STORAGE);
    
    if (storedDate !== today) {
        localStorage.setItem(TRIAL_DATE_STORAGE, today);
        localStorage.setItem(TRIAL_BATTLES_STORAGE, '0');
    }
}
```

---

## ⬆️ Upgrading from Trial

### When User Enters Access Key:

1. **Access key validated**
2. **Trial mode disabled:**
   ```javascript
   localStorage.removeItem(TRIAL_MODE_STORAGE);
   localStorage.removeItem(TRIAL_BATTLES_STORAGE);
   localStorage.removeItem(TRIAL_DATE_STORAGE);
   localStorage.removeItem(TRIAL_SEQUENCE_STORAGE);
   localStorage.removeItem(TRIAL_COUNTRY1_STORAGE);
   localStorage.removeItem(TRIAL_COUNTRY2_STORAGE);
   ```
3. **Access tier activated** (Standard or Ultimate)
4. **Page reloaded** with full access
5. **All restrictions removed**

### Benefits After Upgrade:
- ✅ Unlimited battles (no daily limit)
- ✅ Free navigation between screens
- ✅ Access to continents (based on tier)
- ✅ Country removal feature
- ✅ Battle mode selection
- ✅ Full customization options

---

## 🎨 UI Elements

### Trial Info Banner
- **Position:** Fixed at top center of screen
- **Color:** Green gradient (#2ecc71 → #27ae60)
- **Content:** "🎮 Trial Mode | Step X: [Screen] | X/3 Battles Remaining"
- **Visible on:** All three screens (wheel, arrow, battle)

### Limit Reached Modal
- **Background:** Dark overlay (90% black)
- **Content Box:** Gradient background with red border
- **Title:** "🚫 Daily Limit Reached"
- **Message:** "You've used all 3 trial battles for today!"
- **Buttons:**
  - "🚀 Upgrade Now" (opens access modal)
  - "Close" or "← Back to Wheel"

### Trial Tier Card (Access Modal)
- **Badge:** "FREE TRIAL" in green
- **Color Scheme:** Green (#2ecc71)
- **Features Listed:**
  - ✅ Whole World only
  - ✅ 3 battles per day
  - ✅ Progress saved
  - ⚠️ Enforced sequence
- **Button:** "Start Free Trial" (green gradient)

---

## 🧪 Testing Checklist

### Basic Functionality
- [ ] Trial activation works from access modal
- [ ] Battle count starts at 0/3
- [ ] Sequence enforcement works (cannot skip steps)
- [ ] Navigation buttons hidden in trial mode
- [ ] Trial banner displays on all screens
- [ ] Auto-redirect works after wheel/arrow spin
- [ ] Countries auto-selected in battle arena

### Battle Counting
- [ ] Battle count increments after each battle
- [ ] Banner updates to show 1/3, 2/3, 3/3
- [ ] After 3rd battle, limit message appears
- [ ] Wheel disabled when limit reached
- [ ] Count resets at midnight (test with date override)

### Restrictions
- [ ] Continent selector locked to "World"
- [ ] Remove country button hidden
- [ ] Battle mode selector hidden
- [ ] Cannot access screens out of sequence

### Upgrading
- [ ] Entering access key disables trial mode
- [ ] All trial localStorage cleared
- [ ] Full access granted after upgrade
- [ ] Restrictions removed

### Edge Cases
- [ ] Direct URL access to arrow/battle redirects to wheel
- [ ] Page refresh maintains sequence state
- [ ] Multiple tab handling
- [ ] Browser back button behavior

---

## 🐛 Troubleshooting

### Issue: Battle count not resetting
**Solution:** Clear localStorage or manually set:
```javascript
localStorage.setItem('countryBattleRoyale_trialDate', new Date().toDateString());
localStorage.setItem('countryBattleRoyale_trialBattles', '0');
```

### Issue: Stuck in wrong sequence step
**Solution:** Reset sequence:
```javascript
localStorage.setItem('countryBattleRoyale_trialSequence', 'wheel');
```

### Issue: Trial mode won't activate
**Solution:** Clear any existing access keys:
```javascript
localStorage.removeItem('countryBattleRoyale_accessKey');
localStorage.removeItem('countryBattleRoyale_accessTier');
```

### Issue: Countries not auto-selecting in battle
**Solution:** Check if countries are stored:
```javascript
console.log(localStorage.getItem('countryBattleRoyale_trialCountry1'));
console.log(localStorage.getItem('countryBattleRoyale_trialCountry2'));
```

---

## 📝 Implementation Files Modified

### game.js
- Added trial mode constants and functions
- Updated `checkAccessKey()` to recognize trial mode
- Updated `getAccessInfo()` to return TRIAL tier
- Updated `hasAccessToContinent()` for world-only access
- Added sequence management functions
- Modified `newBattle()` to handle trial redirect
- Updated access key activation to disable trial

### index.html
- Added trial mode enforcement script
- Added limit check on page load
- Added trial banner UI
- Hidden navigation/mode selector for trial users
- Auto-select countries from storage
- Auto-start battle logic
- Updated access modal with trial tier card

### wheel-screen.html
- Added trial mode enforcement
- Added limit check with modal
- Disabled continent selector for trial
- Hidden navigation and remove buttons
- Updated `finalizeSelection()` to redirect
- Added trial banner UI
- Updated access modal with trial tier card
- Added trial activation logic

### arrow-screen.html
- Added trial mode enforcement
- Added sequence step validation
- Hidden navigation buttons
- Auto-redirect after spin completes
- Random country selection for country2
- Added trial banner UI

### style.css
- Added `.tier-trial` card styles
- Added `.tier-badge-free` badge styles
- Added `.tier-btn-trial` button styles
- Green color scheme for trial elements

---

## 🎯 Business Benefits

### User Acquisition
- **Lower barrier to entry** - Users can try before buying
- **Builds trust** - Users experience the game firsthand
- **Viral potential** - Users more likely to share free option

### Conversion Optimization
- **Daily engagement** - Users return each day for battles
- **FOMO effect** - Limited battles create urgency to upgrade
- **Progressive disclosure** - Users see value before paying

### Retention Strategy
- **Daily habit formation** - 3 battles per day = daily engagement
- **Upgrade pressure** - Hitting limit creates conversion moment
- **Data collection** - Track trial user behavior for optimization

---

## 📊 Analytics to Track

### Key Metrics
1. **Trial Activation Rate** - % of visitors who start trial
2. **Daily Return Rate** - % of trial users who return next day
3. **Average Battles Used** - How many of 3 battles used daily
4. **Upgrade Conversion Rate** - % of trial users who purchase
5. **Time to Conversion** - Days from trial start to purchase
6. **Limit Hit Rate** - % of users who use all 3 battles

### Recommended Events
```javascript
// Track trial activation
gtag('event', 'trial_activated', { method: 'free_trial' });

// Track battle count
gtag('event', 'trial_battle_complete', { battle_number: 1 });

// Track limit reached
gtag('event', 'trial_limit_reached', { upgrade_clicked: false });

// Track upgrades
gtag('event', 'trial_to_paid', { tier: 'ULTIMATE', days_in_trial: 3 });
```

---

## 🚀 Future Enhancements

### Possible Improvements
1. **Email capture** - Collect email before trial starts
2. **Extended trial** - 7-day trial with unlimited battles
3. **Referral system** - Extra battles for sharing
4. **Trial reminder emails** - "You have 2 battles left today!"
5. **Progressive unlocking** - Unlock continents in trial
6. **Trial analytics dashboard** - Show users their trial stats
7. **Social sharing rewards** - Share results for extra battles

### A/B Testing Ideas
- 3 battles vs 5 battles vs unlimited time-based trial
- Enforced sequence vs free navigation
- Different upgrade CTA placements
- Various limit reached messages
- Trial duration (1 day vs 3 days vs 1 week)

---

## ✅ Summary

Your Country Battle Royale game now has a complete **FREE Trial Mode** that:

✅ Allows users to try the game with 3 daily battles
✅ Enforces a specific gameplay sequence
✅ Restricts access to World/All Countries only
✅ Saves progress and statistics
✅ Resets daily at midnight
✅ Provides clear upgrade paths
✅ Seamlessly converts to paid tiers
✅ Maintains all existing paid features

**Trial users experience the core gameplay loop while paid users enjoy unlimited access and advanced features!** 🎮🚀
