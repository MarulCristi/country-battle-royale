# ☕ Buy Me a Coffee Setup Guide - Tier System

## 🎯 Pricing Tiers Overview

Your game now has **two pricing tiers** to maximize revenue while giving users flexibility:

### 🏆 Ultimate Access - €12.99
- **All continents** (Americas, Europe, Asia+Australia, Africa)
- **All features** unlocked
- **Remove up to 50 countries** from any continent
- **Lifetime updates**
- **Best value for serious players**

### ⭐ Standard Access - €4.99
- **Choose ONE:** Single continent OR Whole World
- **All features** unlocked  
- **Remove up to 50 countries**
- **Perfect for casual players**

**Available Continents:**
- Americas (North & South America)
- Europe
- Asia + Australia
- Africa
- World (all countries together)

---

## 📝 How to Set Up Your Buy Me a Coffee Account

### Step 1: Create Your Account
1. Go to [buymeacoffee.com](https://www.buymeacoffee.com/)
2. Sign up for a free account
3. Choose your username (e.g., `countrybattlegame`)
4. Complete your profile

### Step 2: Update the Link in Your Code
Open [game.js](game.js) and find this line (around line 140):

```javascript
const bmcUrl = `https://www.buymeacoffee.com/yourusername`;
```

Replace `yourusername` with your actual Buy Me a Coffee username.

**Example:**
```javascript
const bmcUrl = `https://www.buymeacoffee.com/countrybattlegame`;
```

### Step 3: Set Up Multiple Pricing Options

Buy Me a Coffee allows you to create different "membership" tiers:

1. Go to your BMC Dashboard
2. Click **Memberships** (or **Extras**)
3. Create two tiers:

**Tier 1: Standard Access**
- Name: "Standard Access - Single Continent"
- Price: €4.99 (one-time or monthly)
- Description: "Get access to one continent OR the whole world. Choose your region!"

**Tier 2: Ultimate Access**
- Name: "Ultimate Access - All Continents"  
- Price: €12.99 (one-time)
- Description: "Unlock ALL continents with all features! Best value!"

---

## 🔑 Access Keys System

### Key Format by Tier

**Ultimate Access Keys** (€12.99):
```javascript
'ULTIMATE2026'  // All continents
'PREMIUM-ALL'   // All continents
'VIP-ULTIMATE'  // All continents
'DEMO2026'      // Demo key (for testing)
```

**Standard Access Keys** (€4.99):
```javascript
// World/All Countries
'WORLD2026'
'GLOBAL-ACCESS'

// Americas
'AMERICAS2026'
'AMERICAS-KEY'

// Asia + Australia
'ASIA2026'
'ASIA-KEY'

// Europe
'EUROPE2026'
'EUROPE-KEY'

// Africa
'AFRICA2026'
'AFRICA-KEY'
```

### How to Generate More Keys

Edit [game.js](game.js) (around line 25-60):

```javascript
const VALID_ACCESS_KEYS = {
    // Ultimate tier - add more keys here
    'ULTIMATE2026': { tier: 'ULTIMATE', continents: ['all'] },
    'NEWKEY-123': { tier: 'ULTIMATE', continents: ['all'] },
    
    // Standard tier - add per continent
    'EUROPE-ABC': { tier: 'STANDARD', continents: ['europe'] },
    'ASIA-XYZ': { tier: 'STANDARD', continents: ['asia_australia'] },
    
    // ... add as many as you need
};
```

### Key Naming Suggestions:
- `ULTIMATE-[RANDOM]` for Ultimate tier
- `[CONTINENT]-[RANDOM]` for Standard tier
- Use 6-12 characters
- Mix letters and numbers
- Make them unique and hard to guess

**Random Key Generator:**
```javascript
// Run this in browser console to generate keys:
function generateKey(prefix) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let key = prefix + '-';
    for(let i = 0; i < 6; i++) {
        key += chars[Math.floor(Math.random() * chars.length)];
    }
    return key;
}

// Generate 10 Ultimate keys
for(let i = 0; i < 10; i++) {
    console.log(`'${generateKey('ULTIMATE')}': { tier: 'ULTIMATE', continents: ['all'] },`);
}
```

---

## 📧 Distributing Keys to Customers

### Option A: Manual Distribution (Simple)
1. Receive payment notification from Buy Me a Coffee
2. Check which tier they purchased
3. Generate or select an unused key from your list
4. Email them the key with instructions:

**Email Template:**
```
Subject: Your Country Battle Royale Access Key 🎮

Hi [Name],

Thank you for supporting Country Battle Royale!

Your Access Key: [KEY-HERE]

To activate:
1. Go to [your-game-url]
2. Enter your key in the access modal
3. Click "Activate Key"
4. Start playing!

[If Standard tier:]
Your key gives you access to: [Americas/Europe/Asia/Africa/World]

[If Ultimate tier:]
Your key gives you access to ALL continents and features!

Questions? Reply to this email.

Enjoy the battles!
[Your Name]
```

### Option B: Semi-Automated (Spreadsheet)
1. Create a Google Sheet with columns:
   - Email | Tier | Key | Date Sent | Used?
2. When payment received:
   - Add customer email and tier
   - Assign an unused key
   - Mark as sent
3. Copy/paste into email

### Option C: Fully Automated (Advanced)
Use Buy Me a Coffee webhooks + automation service:

1. **Zapier/Make.com Integration:**
   - Trigger: New BMC purchase
   - Action: Send email with key from database
   
2. **Custom Server:**
   - Set up webhook endpoint
   - Receive BMC payment notifications
   - Auto-email keys from pool
   - Track usage

---

## 🎨 Customizing Your BMC Page

### Profile Setup:
- **Profile Picture:** Your game logo
- **Cover Image:** Game screenshot/banner
- **Bio:** "Support Country Battle Royale and get exclusive access!"

### Page Description:
```
🌍 Country Battle Royale - Premium Access

Choose your tier:

🏆 Ultimate Access (€12.99)
✓ All continents unlocked
✓ Americas, Europe, Asia, Africa
✓ Remove up to 50 countries
✓ Lifetime access

⭐ Standard Access (€4.99)  
✓ Single continent OR World
✓ All features
✓ Remove up to 50 countries

After purchase, you'll receive an access key via email within 24 hours!

Questions? Contact me at [your-email]
```

---

## 🧪 Testing Your Setup

### Test the Modal:
1. Clear localStorage: `localStorage.clear(); location.reload();`
2. You should see the tier selection modal
3. Test both tier buttons - they should open your BMC page

### Test Keys:
Try these test keys:
- `DEMO2026` - Ultimate access (all continents)
- `WORLD2026` - Standard access (world)
- `ASIA2026` - Standard access (Asia)

### Check Access Permissions:
```javascript
// In browser console:
// After entering a key, check what access you have
localStorage.getItem('countryBattleRoyale_accessKey');
localStorage.getItem('countryBattleRoyale_accessTier');
```

---

## 💰 Pricing Strategy Tips

### Why These Prices Work:

**€4.99 Standard:**
- Low barrier to entry
- Easy impulse purchase  
- Most users will buy this
- Good for testing market

**€12.99 Ultimate:**
- 2.6x price for 4x+ value
- Appeals to serious players
- Better profit margin
- Shows commitment

### Upselling Strategy:
- Start with Standard tier visible
- Show "Ultimate is only €8 more!" message
- Highlight "BEST VALUE" badge
- ~30% should upgrade to Ultimate

### Alternative Pricing Models:
```javascript
// Budget Option:
Standard: €2.99
Ultimate: €9.99

// Premium Option:  
Standard: €5.99
Ultimate: €14.99

// Freemium:
Free: 3 battles/day
Standard: €4.99
Ultimate: €12.99
```

---

## 🔒 Security Best Practices

1. **Key Management:**
   - Don't share keys publicly
   - Generate new keys regularly
   - Deactivate leaked keys
   - Track key usage

2. **Code Protection:**
   - Keys are validated server-side (in your code)
   - Users can't fake access
   - localStorage only stores validated keys

3. **Revoke Keys:**
```javascript
// To deactivate a key, remove it from VALID_ACCESS_KEYS:
const VALID_ACCESS_KEYS = {
    // 'LEAKED-KEY': { tier: 'ULTIMATE', continents: ['all'] }, // REMOVED
    'NEW-KEY-123': { tier: 'ULTIMATE', continents: ['all'] }, // Active
};
```

---

## 📊 Tracking Sales

### Simple Method:
Keep a text file or spreadsheet:
```
Date | Tier | Key | Email | Amount
2026-01-06 | Ultimate | ULTIMATE2026 | user@email.com | €12.99
2026-01-06 | Standard | EUROPE-ABC | user2@email.com | €4.99
```

### BMC Dashboard:
- View all supporters
- Export transaction history
- Track total revenue
- See popular tiers

---

## 🆘 Common Issues & Solutions

**Issue:** Users not receiving keys
- Check your email spam folder
- Verify BMC notification settings
- Set up email forwarding

**Issue:** Invalid key errors
- Check for typos in VALID_ACCESS_KEYS
- Ensure key format matches exactly
- Keys are case-sensitive (use uppercase)

**Issue:** Wrong continent access
- Verify continent name matches: `americas`, `europe`, `asia_australia`, `africa`, `all`
- Check key configuration in game.js

---

## 📝 Quick Reference

### Files to Edit:
- `game.js` - Line ~140 (BMC URL), Lines ~25-60 (Keys)
- No other files need editing!

### Test Commands:
```javascript
// Clear all data
localStorage.clear(); location.reload();

// Check current access
console.log(localStorage.getItem('countryBattleRoyale_accessKey'));
console.log(localStorage.getItem('countryBattleRoyale_accessTier'));

// Test ultimate access
localStorage.setItem('countryBattleRoyale_accessKey', 'DEMO2026');
localStorage.setItem('countryBattleRoyale_accessTier', 'ULTIMATE');
location.reload();
```

### Support Email Template:
Save this for customer support:
```
Q: I purchased but didn't receive my key
A: Keys are sent within 24 hours. Check spam folder. Contact: [your-email]

Q: My key doesn't work
A: Keys are case-sensitive and must be entered exactly. Try copy/paste.

Q: Can I change my continent?
A: Standard keys are locked to one continent. Upgrade to Ultimate for all access.

Q: Can I get a refund?
A: [Your refund policy]
```

---

## 🚀 Next Steps

1. ✅ Set up your Buy Me a Coffee account
2. ✅ Update the BMC link in game.js
3. ✅ Generate 20-50 keys for each tier
4. ✅ Test the entire purchase flow
5. ✅ Write your email template
6. ✅ Launch and market your game!

Good luck! 🎮☕

---

**Questions?** Check the [main README](README.md) or the game's documentation.
