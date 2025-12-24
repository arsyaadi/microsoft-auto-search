// Content script for Microsoft Rewards automation
// This script runs on Bing search pages

(function() {
 // Content script for Microsoft Rewards Auto-Search
console.log('Microsoft Rewards Auto-Search content script loaded');

// Check if we need to spoof user agent (Mobile Mode)
chrome.storage.local.get(['currentMode'], (result) => {
  if (result.currentMode === 'mobile') {
    console.log('Mobile mode detected, injecting robust mobile environment spoofer');
    
    const script = document.createElement('script');
    script.textContent = `
      (function() {
        // --- Create a Consistent Mobile Fingerprint ---
        const setupMobileEnvironment = () => {
            // Choose a real, modern mobile user agent
            const mobileUserAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1";

            // Overwrite the user agent
            Object.defineProperty(navigator, 'userAgent', {
                get: () => mobileUserAgent,
                configurable: true
            });

            // Overwrite other navigator properties to match an iPhone
            Object.defineProperty(navigator, 'platform', {
                get: () => "iPhone",
                configurable: true
            });
            Object.defineProperty(navigator, 'vendor', {
                get: () => "Apple Computer, Inc.",
                configurable: true
            });
            Object.defineProperty(navigator, 'hardwareConcurrency', {
                get: () => 6, // iPhone 14 has 6 cores
                configurable: true
            });
            Object.defineProperty(navigator, 'deviceMemory', {
                get: () => 6, // in GB
                configurable: true
            });

            // Overwrite the screen and viewport dimensions
            // iPhone 14 Pro resolution: 393 x 852
            Object.defineProperty(window, 'innerWidth', {
                get: () => 393,
                configurable: true
            });
            Object.defineProperty(window, 'innerHeight', {
                get: () => 852,
                configurable: true
            });
            Object.defineProperty(screen, 'width', {
                get: () => 393,
                configurable: true
            });
            Object.defineProperty(screen, 'height', {
                get: () => 852,
                configurable: true
            });

            // Add touch event support
            Object.defineProperty(window, 'ontouchstart', {
                get: () => () => {},
                configurable: true
            });
            
            console.log('Mobile environment spoofed successfully');
        };

        setupMobileEnvironment();
      })();
    `;
    (document.head || document.documentElement).appendChild(script);
    script.remove();
  }
});
  
  // Random chance to click on a search result (simulate reading)
  const CLICK_CHANCE = 0.0; // 0% chance to click a result (Disabled)
  
  // Wait for page to fully load
  window.addEventListener('load', () => {
    // Small chance to click on a search result to simulate human behavior
    if (Math.random() < CLICK_CHANCE) {
      setTimeout(clickRandomResult, getRandomDelay(1000, 3000));
    }
  });
  
  // Click on a random search result
  function clickRandomResult() {
    // Find all organic search results
    const results = document.querySelectorAll('#b_results .b_algo h2 a');
    
    if (results.length === 0) {
      console.log('No search results found');
      return;
    }
    
    // Click on a random result (prefer top results)
    const index = Math.floor(Math.random() * Math.min(5, results.length));
    const result = results[index];
    
    if (result) {
      console.log('Clicking search result:', result.textContent);
      
      // Check if it's a news article
      const isNews = result.href.includes('news') || 
                     result.closest('.b_algo')?.querySelector('.news_dt');
      
      if (isNews) {
        console.log('News article detected');
      }
      
      // Simulate click
      result.click();
    }
  }
  
  // Get random delay
  function getRandomDelay(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  // Notify background when search is viewed
  setTimeout(() => {
    chrome.runtime.sendMessage({ 
      action: 'searchViewed',
      url: window.location.href 
    }).catch(err => {
      // Ignore errors if background script is not ready
      console.log('Could not send message to background:', err);
    });
  }, 500);
  
})();
