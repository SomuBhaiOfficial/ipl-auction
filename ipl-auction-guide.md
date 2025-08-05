# IPL Auction Application - Developer Guide

## Overview
This is a comprehensive guide for editing and customizing the IPL Auction web application. The application is built with HTML, CSS, and JavaScript, featuring a modern glassmorphism design with full customization capabilities.

## File Structure
```
/ipl-auction-app/
├── index.html          # Main HTML structure
├── style.css          # All styling and animations
├── app.js            # JavaScript functionality
└── README.md         # This guide
```

## How to Edit the Application

### 1. Changing Colors and Theme

**Primary IPL Colors (in style.css)**
```css
:root {
  --ipl-blue: #19388A;
  --ipl-light-blue: #4F91CD;
  --ipl-gold: #FFB300;
  --ipl-orange: #FF6600;
}
```

**To change team colors:**
- Edit the `teams` object in `app.js`
- Modify the `colors` array for each team
- Colors use hex format: `["#primary", "#secondary"]`

### 2. Adding New Players

**Step 1:** Find the `players` array in `app.js` (around line 50)

**Step 2:** Add new player object:
```javascript
{
  "name": "Player Name",
  "basePrice": 50000000,  // Price in paise (₹5 crore)
  "category": "Capped",   // "Capped" or "Uncapped"
  "nationality": "Indian",
  "role": "Batsman",      // "Batsman", "Bowler", "All-rounder", "Wicket-keeper"
  "experience": "5+ years"
}
```

**Step 3:** Save and refresh the application

### 3. Modifying Budget and Rules

**In app.js, find the auction rules section:**
```javascript
this.auctionRules = {
  totalBudget: 1200000000,    // ₹120 crore in paise
  maxSquadSize: 25,           // Maximum players per team
  minSquadSize: 18,           // Minimum players required
  maxOverseasPlayers: 8,      // Maximum foreign players
  rtmCards: 6                 // Right to Match cards
};
```

### 4. Customizing UI Elements

**Changing Header Text (index.html):**
```html
<h1 class="main-title">
    <span class="ipl-text">YOUR TEXT</span>
    <span class="auction-text">HERE</span>
    <span class="year">2025</span>
</h1>
```

**Modifying Button Text:**
- Find button elements in `index.html`
- Change the text between `<button>` and `</button>` tags
- Update corresponding JavaScript event handlers if needed

### 5. Adding New Teams

**Step 1:** Add team to the `teams` object in `app.js`:
```javascript
"New Team Name": {
  "abbreviation": "NTN",
  "colors": ["#COLOR1", "#COLOR2"],
  "totalBudget": 1200000000
}
```

**Step 2:** The team will automatically appear in the dropdown

### 6. Customizing Export Features

**Excel Export Settings (in `exportToExcel()` function):**
```javascript
// Modify what data to include
const exportData = this.purchasedPlayers.map(player => ({
  "Player Name": player.name,
  "Price": player.finalPrice,
  "Category": player.category,
  // Add more fields as needed
}));
```

**PDF Export Customization (in `exportToPDF()` function):**
```javascript
// Change document title
doc.text('YOUR CUSTOM TITLE', 105, 20);

// Modify layout and content
// Add team logo, change colors, etc.
```

### 7. Animation and Visual Effects

**Background Animation (style.css):**
```css
.background-animation {
  /* Modify animation properties */
  animation-duration: 20s;  /* Change speed */
  opacity: 0.1;            /* Change visibility */
}
```

**Button Hover Effects:**
```css
.btn:hover {
  transform: translateY(-2px);  /* Hover lift effect */
  box-shadow: 0 8px 25px rgba(25, 56, 138, 0.3);
}
```

### 8. Adding Sound Effects

**Step 1:** Add audio files to your project folder

**Step 2:** Create audio objects in `app.js`:
```javascript
this.sounds = {
  bid: new Audio('path/to/bid-sound.mp3'),
  buy: new Audio('path/to/buy-sound.mp3'),
  error: new Audio('path/to/error-sound.mp3')
};
```

**Step 3:** Play sounds in functions:
```javascript
increaseBid() {
  this.sounds.bid.play();
  // ... rest of function
}
```

### 9. Data Persistence Customization

**Local Storage Keys (in app.js):**
```javascript
// Change storage keys for different versions
this.storageKeys = {
  session: 'ipl_auction_session_v2',
  players: 'ipl_auction_players_v2',
  settings: 'ipl_auction_settings_v2'
};
```

### 10. Responsive Design Adjustments

**Mobile Breakpoints (style.css):**
```css
/* Tablet */
@media (max-width: 768px) {
  .main-container {
    padding: 1rem;
  }
}

/* Mobile */
@media (max-width: 480px) {
  .auction-section {
    flex-direction: column;
  }
}
```

## Advanced Customizations

### 1. Adding New Currencies
```javascript
// In app.js, add currency conversion
formatCurrency(amount, currency = 'INR') {
  const rates = {
    'INR': 1,
    'USD': 0.012,
    'EUR': 0.011
  };
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency
  }).format(amount * rates[currency]);
}
```

### 2. Custom Validation Rules
```javascript
// Add custom player validation
validatePlayer(player) {
  if (player.basePrice > 500000000) {
    throw new Error('Base price too high!');
  }
  if (!player.name.trim()) {
    throw new Error('Player name required!');
  }
  // Add more validations
}
```

### 3. Multiple Auction Sessions
```javascript
// Save multiple sessions
saveSession(sessionName) {
  const sessionData = {
    players: this.purchasedPlayers,
    budget: this.currentBudget,
    team: this.selectedTeam,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem(`session_${sessionName}`, JSON.stringify(sessionData));
}
```

## Troubleshooting

### Common Issues:

1. **Players not displaying:**
   - Check browser console for JavaScript errors
   - Verify player data format in `app.js`

2. **Export not working:**
   - Ensure external libraries (jsPDF, XLSX) are loaded
   - Check browser console for errors

3. **Styling issues:**
   - Clear browser cache
   - Check CSS syntax in `style.css`

4. **Local storage not working:**
   - Check if running on HTTPS or localhost
   - Verify browser supports localStorage

### Browser Compatibility:
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Performance Optimization

### 1. Lazy Loading
```javascript
// Load players on demand
loadPlayersLazy() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(this.players.slice(0, 10));
    }, 100);
  });
}
```

### 2. Debounced Search
```javascript
// Optimize search performance
const debouncedSearch = debounce((query) => {
  this.filterPlayers(query);
}, 300);
```

## Security Considerations

1. **Input Sanitization:**
```javascript
sanitizeInput(input) {
  return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
}
```

2. **Data Validation:**
```javascript
validateNumber(value, min, max) {
  const num = parseInt(value);
  return !isNaN(num) && num >= min && num <= max;
}
```

## Deployment

### For Local Development:
1. Open `index.html` in a web browser
2. Use a local server for better performance:
   ```bash
   python -m http.server 8000
   # or
   npx serve .
   ```

### For Production:
1. Upload all files to web server
2. Ensure HTTPS for localStorage to work
3. Test on multiple devices and browsers

## Contributing

When making changes:
1. Test thoroughly on different devices
2. Maintain code formatting and comments
3. Update this guide if adding new features
4. Check browser console for errors

## License

This application is for educational and demonstration purposes. IPL and team names are trademarks of their respective owners.

---

*Last updated: August 2025*