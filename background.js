// Background service worker for Microsoft Rewards automation
import { CONFIG, getRandomDelay, shouldResetCounters } from './utils/config.js';
import { getUniqueSearchTerms } from './utils/searchTerms.js';
import { getUserAgent } from './utils/userAgents.js';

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

// Reset session counters on startup (browser open)
chrome.runtime.onStartup.addListener(async () => {
  console.log('Browser started, resetting session counters');
  await chrome.storage.local.set({
    [CONFIG.STORAGE_KEYS.DESKTOP_COUNT]: 0,
    [CONFIG.STORAGE_KEYS.MOBILE_COUNT]: 0,
    [CONFIG.STORAGE_KEYS.IS_RUNNING]: false
  });
});

// Initialize storage with default values
async function initializeStorage() {
  const storage = await chrome.storage.local.get([
    CONFIG.STORAGE_KEYS.DESKTOP_COUNT,
    CONFIG.STORAGE_KEYS.MOBILE_COUNT,
    CONFIG.STORAGE_KEYS.LAST_RESET_DATE,
    CONFIG.STORAGE_KEYS.LIFETIME_DESKTOP_COUNT,
    CONFIG.STORAGE_KEYS.LIFETIME_MOBILE_COUNT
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
chrome.runtime.onMessage.addListener((request, sendResponse) => {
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
    [CONFIG.STORAGE_KEYS.IS_RUNNING]: false,
    [CONFIG.STORAGE_KEYS.DESKTOP_COUNT]: 0,
    [CONFIG.STORAGE_KEYS.MOBILE_COUNT]: 0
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
  
  // Update session count and lifetime count
  const lifetimeKey = automationState.currentMode === CONFIG.MODES.DESKTOP
    ? CONFIG.STORAGE_KEYS.LIFETIME_DESKTOP_COUNT
    : CONFIG.STORAGE_KEYS.LIFETIME_MOBILE_COUNT;

  const storage = await chrome.storage.local.get([storageKey, lifetimeKey]);
  const newCount = (storage[storageKey] || 0) + 1;
  const newLifetimeCount = (storage[lifetimeKey] || 0) + 1;
  
  await chrome.storage.local.set({ 
    [storageKey]: newCount,
    [lifetimeKey]: newLifetimeCount 
  });
  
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
    CONFIG.STORAGE_KEYS.MOBILE_LIMIT,
    CONFIG.STORAGE_KEYS.LIFETIME_DESKTOP_COUNT,
    CONFIG.STORAGE_KEYS.LIFETIME_MOBILE_COUNT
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
    mobileLimit: storage[CONFIG.STORAGE_KEYS.MOBILE_LIMIT] || CONFIG.MOBILE_SEARCH_LIMIT,
    lifetimeDesktopCount: storage[CONFIG.STORAGE_KEYS.LIFETIME_DESKTOP_COUNT] || 0,
    lifetimeMobileCount: storage[CONFIG.STORAGE_KEYS.LIFETIME_MOBILE_COUNT] || 0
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
