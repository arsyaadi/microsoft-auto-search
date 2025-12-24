// Configuration constants for Microsoft Rewards automation
export const CONFIG = {
  // Search limits
  DESKTOP_SEARCH_LIMIT: 100,
  MOBILE_SEARCH_LIMIT: 50,
  
  // Points per search (approximate)
  DESKTOP_POINTS_PER_SEARCH: 3,
  MOBILE_POINTS_PER_SEARCH: 3,
  
  // Delay ranges (in milliseconds)
  MIN_DELAY: 7000,  // 3 seconds
  MAX_DELAY: 10000,  // 8 seconds
  
  // News reading delay
  MIN_NEWS_DELAY: 5000,  // 5 seconds
  MAX_NEWS_DELAY: 15000, // 15 seconds
  
  // Bing URLs
  // Bing URLs - Using QBRE form code which is standard for manual searches
  BING_SEARCH_URL: 'https://www.bing.com/search?form=QBRE&q=',
  BING_HOME_URL: 'https://www.bing.com',
  
  // Helper to generate random hex string for cvid
  generateCvid: function() {
    const chars = '0123456789ABCDEF';
    let cvid = '';
    for (let i = 0; i < 32; i++) {
      cvid += chars[Math.floor(Math.random() * chars.length)];
    }
    return cvid;
  },
  // Storage keys
  STORAGE_KEYS: {
    DESKTOP_COUNT: 'desktopSearchCount',
    MOBILE_COUNT: 'mobileSearchCount',
    DESKTOP_LIMIT: 'desktopSearchLimit',
    MOBILE_LIMIT: 'mobileSearchLimit',
    LAST_RESET_DATE: 'lastResetDate',
    IS_RUNNING: 'isRunning',
    CURRENT_MODE: 'currentMode',
    LIFETIME_DESKTOP_COUNT: 'lifetimeDesktopCount',
    LIFETIME_MOBILE_COUNT: 'lifetimeMobileCount'
  },
  
  // User agent modes
  MODES: {
    DESKTOP: 'desktop',
    MOBILE: 'mobile'
  }
};

// Get random delay between min and max
export function getRandomDelay(min = CONFIG.MIN_DELAY, max = CONFIG.MAX_DELAY) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Get random news delay
export function getNewsDelay() {
  return getRandomDelay(CONFIG.MIN_NEWS_DELAY, CONFIG.MAX_NEWS_DELAY);
}

// Check if we need to reset daily counters
export function shouldResetCounters(lastResetDate) {
  if (!lastResetDate) return true;
  
  const today = new Date().toDateString();
  const lastReset = new Date(lastResetDate).toDateString();
  
  return today !== lastReset;
}
