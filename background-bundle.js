// Configuration constants for Microsoft Rewards automation
const CONFIG = {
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
    CURRENT_MODE: 'currentMode'
  },
  
  // User agent modes
  MODES: {
    DESKTOP: 'desktop',
    MOBILE: 'mobile'
  }
};

// Get random delay between min and max
function getRandomDelay(min = CONFIG.MIN_DELAY, max = CONFIG.MAX_DELAY) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Get random news delay
function getNewsDelay() {
  return getRandomDelay(CONFIG.MIN_NEWS_DELAY, CONFIG.MAX_NEWS_DELAY);
}

// Check if we need to reset daily counters
function shouldResetCounters(lastResetDate) {
  if (!lastResetDate) return true;
  
  const today = new Date().toDateString();
  const lastReset = new Date(lastResetDate).toDateString();
  
  return today !== lastReset;
}
// Random search terms to use for Microsoft Rewards automation
const SEARCH_TERMS = [
  // Technology
  "artificial intelligence news",
  "latest smartphone technology",
  "cloud computing trends",
  "cybersecurity updates",
  "software development",
  "machine learning applications",
  "web development frameworks",
  "blockchain technology",
  "quantum computing",
  "5G technology",
  
  // News & Current Events
  "world news today",
  "breaking news",
  "technology news",
  "business news",
  "science discoveries",
  "space exploration",
  "climate change updates",
  "political developments",
  "economic forecast",
  "health news",
  
  // Entertainment
  "new movies 2024",
  "popular tv shows",
  "music releases",
  "gaming news",
  "streaming services",
  "celebrity news",
  "sports updates",
  "upcoming concerts",
  "book recommendations",
  "podcast trends",
  
  // Lifestyle
  "healthy recipes",
  "fitness tips",
  "travel destinations",
  "home improvement ideas",
  "fashion trends",
  "cooking techniques",
  "meditation benefits",
  "productivity hacks",
  "sustainable living",
  "interior design",
  
  // Education & Learning
  "online courses",
  "learning programming",
  "language learning apps",
  "educational resources",
  "study techniques",
  "career development",
  "skill building",
  "professional certifications",
  "free tutorials",
  "knowledge sharing",
  
  // General Interest
  "weather forecast",
  "stock market updates",
  "cryptocurrency prices",
  "real estate trends",
  "automotive news",
  "environmental issues",
  "social media trends",
  "digital marketing",
  "e-commerce growth",
  "remote work tips",
  
  // Science & Nature
  "wildlife conservation",
  "ocean exploration",
  "astronomy discoveries",
  "medical breakthroughs",
  "renewable energy",
  "scientific research",
  "biology findings",
  "chemistry innovations",
  "physics theories",
  "environmental protection",
  
  // Hobbies & Interests
  "photography tips",
  "gardening advice",
  "DIY projects",
  "arts and crafts",
  "outdoor activities",
  "pet care tips",
  "woodworking ideas",
  "camping gear",
  "fishing techniques",
  "hiking trails"
];

// Get a random search term
function getRandomSearchTerm() {
  const randomIndex = Math.floor(Math.random() * SEARCH_TERMS.length);
  return SEARCH_TERMS[randomIndex];
}

// Get a random variation of a search term
function getSearchTermVariation(baseTerm) {
  const variations = [
    baseTerm,
    `${baseTerm} 2024`,
    `${baseTerm} latest`,
    `${baseTerm} news`,
    `what is ${baseTerm}`,
    `best ${baseTerm}`,
    `how to ${baseTerm}`,
    `${baseTerm} guide`,
    `${baseTerm} tips`,
    `${baseTerm} trends`
  ];
  
  const randomIndex = Math.floor(Math.random() * variations.length);
  return variations[randomIndex];
}

// Get unique random search terms
function getUniqueSearchTerms(count) {
  const shuffled = [...SEARCH_TERMS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, SEARCH_TERMS.length));
}
// User agent strings for desktop and mobile simulation
const USER_AGENTS = {
  MOBILE: [
    // iPhone User Agents
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1',
    
    // Android User Agents
    'Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (Linux; Android 12; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36'
  ],
  
  DESKTOP: [
    // Windows User Agents
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/119.0',
    
    // macOS User Agents
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'
  ]
};

// Get random mobile user agent
function getRandomMobileUA() {
  const mobileUAs = USER_AGENTS.MOBILE;
  return mobileUAs[Math.floor(Math.random() * mobileUAs.length)];
}

// Get random desktop user agent
function getRandomDesktopUA() {
  const desktopUAs = USER_AGENTS.DESKTOP;
  return desktopUAs[Math.floor(Math.random() * desktopUAs.length)];
}

// Get user agent by mode
function getUserAgent(mode) {
  return mode === 'mobile' ? getRandomMobileUA() : getRandomDesktopUA();
}
// Background service worker for Microsoft Rewards automation




let automationState = {
  isRunning: false,
  currentMode: null,
  currentSearchIndex: 0,
  totalSearches: 0,
  currentTabId: null
};

// Initialize storage on install
chrome.runtime.onInstalled.addListener(async () => {
  console.log('Microsoft Rewards Auto-Search installed');
  await initializeStorage();
});

// Initialize storage with default values
async function initializeStorage() {
  const storage = await chrome.storage.local.get([
    CONFIG.STORAGE_KEYS.DESKTOP_COUNT,
    CONFIG.STORAGE_KEYS.MOBILE_COUNT,
    CONFIG.STORAGE_KEYS.LAST_RESET_DATE
  ]);
  
  const today = new Date().toISOString();
  
  if (shouldResetCounters(storage[CONFIG.STORAGE_KEYS.LAST_RESET_DATE])) {
    await chrome.storage.local.set({
      [CONFIG.STORAGE_KEYS.DESKTOP_COUNT]: 0,
      [CONFIG.STORAGE_KEYS.MOBILE_COUNT]: 0,
      [CONFIG.STORAGE_KEYS.LAST_RESET_DATE]: today
    });
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startDesktopSearch') {
    startSearchSession(CONFIG.MODES.DESKTOP);
    sendResponse({ success: true });
  } else if (request.action === 'startMobileSearch') {
    startSearchSession(CONFIG.MODES.MOBILE);
    sendResponse({ success: true });
  } else if (request.action === 'stopSearch') {
    stopSearchSession();
    sendResponse({ success: true });
  } else if (request.action === 'getStatus') {
    getStatus().then(status => sendResponse(status));
    return true; // Keep channel open for async response
  } else if (request.action === 'searchCompleted') {
    handleSearchCompleted();
    sendResponse({ success: true });
  }
  return true;
});

// Start search session
async function startSearchSession(mode) {
  if (automationState.isRunning) {
    console.log('Automation already running');
    return;
  }
  
  // Reset counters if needed
  await initializeStorage();
  
  // Get current counts and limits
  const storage = await chrome.storage.local.get([
    CONFIG.STORAGE_KEYS.DESKTOP_COUNT,
    CONFIG.STORAGE_KEYS.MOBILE_COUNT,
    CONFIG.STORAGE_KEYS.DESKTOP_LIMIT,
    CONFIG.STORAGE_KEYS.MOBILE_LIMIT
  ]);
  
  const currentCount = mode === CONFIG.MODES.DESKTOP 
    ? storage[CONFIG.STORAGE_KEYS.DESKTOP_COUNT] || 0
    : storage[CONFIG.STORAGE_KEYS.MOBILE_COUNT] || 0;
  
  // Use stored limit or default from config
  const limit = mode === CONFIG.MODES.DESKTOP 
    ? (storage[CONFIG.STORAGE_KEYS.DESKTOP_LIMIT] || CONFIG.DESKTOP_SEARCH_LIMIT)
    : (storage[CONFIG.STORAGE_KEYS.MOBILE_LIMIT] || CONFIG.MOBILE_SEARCH_LIMIT);
  
  if (currentCount >= limit) {
    console.log(`Already completed ${limit} ${mode} searches today`);
    return;
  }
  
  // Get the currently active tab
  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!activeTab) {
    console.error('No active tab found');
    return;
  }
  
  automationState.isRunning = true;
  automationState.currentMode = mode;
  automationState.currentSearchIndex = 0;
  automationState.totalSearches = limit - currentCount;
  automationState.currentTabId = activeTab.id; // Use current tab
  
  await chrome.storage.local.set({
    [CONFIG.STORAGE_KEYS.IS_RUNNING]: true,
    [CONFIG.STORAGE_KEYS.CURRENT_MODE]: mode
  });
  
  console.log(`Starting ${mode} search session: ${automationState.totalSearches} searches in tab ${activeTab.id}`);
  
  // Set user agent for mobile mode
  if (mode === CONFIG.MODES.MOBILE) {
    await setUserAgent(getUserAgent('mobile'));
    // Add a small delay to ensure rule propagates
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  // Start first search
  performNextSearch();
}

// Stop search session
async function stopSearchSession() {
  automationState.isRunning = false;
  
  // Remove user agent override if mobile mode
  if (automationState.currentMode === CONFIG.MODES.MOBILE) {
    await removeUserAgent();
  }
  
  // Do NOT close the tab since we are using the user's active tab
  // We just stop the automation loop
  
  automationState.currentMode = null;
  automationState.currentSearchIndex = 0;
  automationState.totalSearches = 0;
  automationState.currentTabId = null;
  
  await chrome.storage.local.set({
    [CONFIG.STORAGE_KEYS.IS_RUNNING]: false
  });
  
  console.log('Search session stopped');
}

// Perform next search
async function performNextSearch() {
  if (!automationState.isRunning || automationState.currentSearchIndex >= automationState.totalSearches) {
    console.log('Search session completed');
    await stopSearchSession();
    return;
  }
  
  // Get unique search terms
  const searchTerms = getUniqueSearchTerms(automationState.totalSearches);
  const searchTerm = searchTerms[automationState.currentSearchIndex];
  
  console.log(`Search ${automationState.currentSearchIndex + 1}/${automationState.totalSearches}: ${searchTerm}`);
  
  // Create or update tab
  // Construct URL with standard parameters to ensure points are counted
  const encodedTerm = encodeURIComponent(searchTerm);
  const cvid = CONFIG.generateCvid();
  const url = `${CONFIG.BING_SEARCH_URL}${encodedTerm}&qs=n&pq=${encodedTerm}&sc=10-10&cvid=${cvid}&sp=-1&ghc=1`;
  
  if (automationState.currentTabId) {
    // Update existing tab
    await chrome.tabs.update(automationState.currentTabId, { url });
  } else {
    // Create new tab
    const tab = await chrome.tabs.create({ url, active: false });
    automationState.currentTabId = tab.id;
  }
  
  // Wait for random delay before next search
  const delay = getRandomDelay();
  console.log(`Waiting ${delay}ms before next search`);
  
  setTimeout(() => {
    handleSearchCompleted();
  }, delay);
}

// Handle search completion
async function handleSearchCompleted() {
  if (!automationState.isRunning) return;
  
  // Increment counters
  automationState.currentSearchIndex++;
  
  const storageKey = automationState.currentMode === CONFIG.MODES.DESKTOP 
    ? CONFIG.STORAGE_KEYS.DESKTOP_COUNT 
    : CONFIG.STORAGE_KEYS.MOBILE_COUNT;
  
  const storage = await chrome.storage.local.get(storageKey);
  const newCount = (storage[storageKey] || 0) + 1;
  
  await chrome.storage.local.set({ [storageKey]: newCount });
  
  // Perform next search
  performNextSearch();
}

// Get current status
async function getStatus() {
  const storage = await chrome.storage.local.get([
    CONFIG.STORAGE_KEYS.DESKTOP_COUNT,
    CONFIG.STORAGE_KEYS.MOBILE_COUNT,
    CONFIG.STORAGE_KEYS.IS_RUNNING,
    CONFIG.STORAGE_KEYS.CURRENT_MODE,
    CONFIG.STORAGE_KEYS.LAST_RESET_DATE,
    CONFIG.STORAGE_KEYS.DESKTOP_LIMIT,
    CONFIG.STORAGE_KEYS.MOBILE_LIMIT
  ]);
  
  // Check if we need to reset
  if (shouldResetCounters(storage[CONFIG.STORAGE_KEYS.LAST_RESET_DATE])) {
    await initializeStorage();
    storage[CONFIG.STORAGE_KEYS.DESKTOP_COUNT] = 0;
    storage[CONFIG.STORAGE_KEYS.MOBILE_COUNT] = 0;
  }
  
  return {
    isRunning: automationState.isRunning,
    currentMode: automationState.currentMode,
    currentSearchIndex: automationState.currentSearchIndex,
    totalSearches: automationState.totalSearches,
    desktopCount: storage[CONFIG.STORAGE_KEYS.DESKTOP_COUNT] || 0,
    mobileCount: storage[CONFIG.STORAGE_KEYS.MOBILE_COUNT] || 0,
    desktopLimit: storage[CONFIG.STORAGE_KEYS.DESKTOP_LIMIT] || CONFIG.DESKTOP_SEARCH_LIMIT,
    mobileLimit: storage[CONFIG.STORAGE_KEYS.MOBILE_LIMIT] || CONFIG.MOBILE_SEARCH_LIMIT
  };
}

// Set user agent using declarativeNetRequest
async function setUserAgent(userAgent) {
  const rules = [{
    id: 1,
    priority: 1,
    action: {
      type: 'modifyHeaders',
      requestHeaders: [
        {
          header: 'user-agent',
          operation: 'set',
          value: userAgent
        }
      ]
    },
    condition: {
      urlFilter: '*://*.bing.com/*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest']
    }
  }];
  
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1],
    addRules: rules
  });
  
  console.log('User agent set to:', userAgent);
}

// Remove user agent override
async function removeUserAgent() {
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1]
  });
  
  console.log('User agent override removed');
}
