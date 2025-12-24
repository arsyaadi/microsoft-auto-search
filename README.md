# Microsoft Rewards Auto-Search Chrome Extension

A Chrome extension that automates Bing searches to earn Microsoft Rewards points. Includes desktop search, mobile search (via user agent switching), and news reading simulation.

## ⚠️ Disclaimer

**USE AT YOUR OWN RISK**: This extension automates searches which may violate Microsoft Rewards Terms of Service. Your Microsoft account could be suspended or banned. This tool is for educational purposes only.

## ✨ Features

- 🖥️ **Desktop Search Automation** - Performs up to 35 searches daily (~150 points)
- 📱 **Mobile Search Automation** - Performs up to 25 searches daily with mobile user agent (~100 points)
- 📰 **News Reading Simulation** - Randomly clicks on search results to simulate human behavior
- 🎲 **Smart Randomization** - Random delays (3-8 seconds) and varied search terms
- 📊 **Progress Tracking** - Real-time progress display and daily statistics
- 🎨 **Modern UI** - Beautiful popup with gradient design and smooth animations

## 🚀 Installation

1. **Download or Clone this Repository**
   ```bash
   git clone <your-repo-url>
   cd bot-auto-search
   ```



2. **Load Extension in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `bot-auto-search` folder
   - The extension icon should appear in your toolbar

## 📖 Usage

1. **Click the extension icon** in your Chrome toolbar
2. **Log in to Microsoft Rewards** at https://rewards.bing.com/ (if not already logged in)
3. **Choose your search mode:**
   - Click **"Start Desktop"** to run desktop searches
   - Click **"Start Mobile"** to run mobile searches with user agent spoofing
4. **Monitor progress** in the popup window
5. **Stop anytime** by clicking the "Stop" button

### Daily Limits

- Desktop: 35 searches (~150 points)
- Mobile: 25 searches (~100 points)
- Counters reset automatically at midnight

### Tips for Best Results

- Run searches at different times of day
- Don't run both desktop and mobile simultaneously
- Let the extension complete all searches in one session
- Check Microsoft Rewards dashboard to verify points

## 🛠️ How It Works

### Architecture

```
Popup UI (popup.html/js/css)
    ↓
Background Service Worker (background.js)
    ↓
Content Script (content.js)
    ↓
Bing Search Pages
```

### Components

1. **Background Service Worker** (`background.js`)
   - Orchestrates search sessions
   - Manages user agent switching via `declarativeNetRequest` API
   - Tracks search counts and progress
   - Implements random delays

2. **Content Script** (`content.js`)
   - Runs on Bing search pages
   - Simulates human behavior by randomly clicking results
   - Focuses on news articles when detected

3. **Popup Interface** (`popup.html/js/css`)
   - User-friendly control panel
   - Real-time progress tracking
   - Statistics display

4. **Utilities**
   - `config.js` - Configuration constants and helper functions
   - `searchTerms.js` - Database of 80+ search terms
   - `userAgents.js` - Mobile and desktop user agent strings

### User Agent Switching

For mobile searches, the extension uses Chrome's `declarativeNetRequest` API to modify the User-Agent header, making Bing think you're browsing from a mobile device.

### Randomization

To avoid detection:
- Random delays between searches (3-8 seconds)
- 80+ diverse search terms
- Random result clicking (30% chance)
- Varied news reading duration (5-15 seconds)

## 📁 Project Structure

```
bot-auto-search/
├── manifest.json          # Extension configuration
├── background.js          # Service worker (main logic)
├── content.js            # Content script (page interactions)
├── popup.html            # Popup UI structure
├── popup.css             # Popup styling
├── popup.js              # Popup logic
├── utils/
│   ├── config.js         # Configuration & constants
│   ├── searchTerms.js    # Search term database
│   └── userAgents.js     # User agent strings
├── icons/
│   ├── icon16.svg        # 16x16 icon
│   ├── icon48.svg        # 48x48 icon
│   └── icon128.svg       # 128x128 icon
└── README.md             # This file
```

## 🔧 Configuration

Edit `utils/config.js` to customize:

- `DESKTOP_SEARCH_LIMIT` - Number of desktop searches (default: 35)
- `MOBILE_SEARCH_LIMIT` - Number of mobile searches (default: 25)
- `MIN_DELAY` / `MAX_DELAY` - Delay range between searches (default: 3-8 seconds)
- `MIN_NEWS_DELAY` / `MAX_NEWS_DELAY` - Time spent on news articles (default: 5-15 seconds)

## 🐛 Troubleshooting

### Extension doesn't appear
- Make sure you enabled Developer Mode in `chrome://extensions/`
- Reload the extension after making changes

### Searches not counting
- Ensure you're logged in to Microsoft Rewards
- Check that you haven't exceeded daily limits
- Try manually searching on Bing to verify your account status

### Points not showing up
- Points may take a few minutes to appear
- Some searches might not count if detected as automated
- Check your Microsoft Rewards dashboard

### User agent not switching
- Verify the extension has `declarativeNetRequest` permission
- Check Chrome DevTools Network tab to see User-Agent header
- Reload the extension

## 📝 Development

### Making Changes

1. Edit the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Adding Search Terms

Edit `utils/searchTerms.js` and add terms to the `SEARCH_TERMS` array.

### Debugging

- Background worker: `chrome://extensions/` → Click "service worker" link
- Content script: Open DevTools on a Bing search page
- Popup: Right-click extension icon → "Inspect popup"

## ⚖️ Legal & Ethics

This extension is provided **for educational purposes only**. Automated searching:

- May violate Microsoft Rewards Terms of Service
- Could result in account suspension or ban
- Might be considered fraudulent activity
- Is not endorsed by Microsoft

**Use responsibly and at your own risk.**

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

This project is provided as-is for educational purposes. No warranty or guarantee is provided.

## 🙏 Credits

Built with ❤️ for learning Chrome extension development and automation techniques.

---

**Remember**: The best way to earn Microsoft Rewards is through legitimate use of Bing and Microsoft products! 🎯
