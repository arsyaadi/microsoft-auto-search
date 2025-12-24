// Popup script for Microsoft Rewards Auto-Search
import { CONFIG } from './utils/config.js';

// DOM elements
const desktopBtn = document.getElementById('desktopBtn');
const mobileBtn = document.getElementById('mobileBtn');
const stopBtn = document.getElementById('stopBtn');
const desktopCountEl = document.getElementById('desktopCount');
const mobileCountEl = document.getElementById('mobileCount');
const desktopLimitInput = document.getElementById('desktopLimitInput');
const mobileLimitInput = document.getElementById('mobileLimitInput');
const desktopPointsEl = document.getElementById('desktopPoints');
const mobilePointsEl = document.getElementById('mobilePoints');
const desktopHistoryEl = document.getElementById('desktopHistory');
const mobileHistoryEl = document.getElementById('mobileHistory');
const statusEl = document.getElementById('status');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const progressMode = document.getElementById('progressMode');
const progressCurrent = document.getElementById('progressCurrent');
const progressTotal = document.getElementById('progressTotal');

// Initialize popup
async function init() {
  // Set up event listeners first so buttons work immediately
  desktopBtn.addEventListener('click', startDesktopSearch);
  mobileBtn.addEventListener('click', startMobileSearch);
  stopBtn.addEventListener('click', stopSearch);
  
  // Add listeners for limit inputs
  desktopLimitInput.addEventListener('change', saveLimits);
  mobileLimitInput.addEventListener('change', saveLimits);

  // Get and display current status
  await updateStatus();
  
  // Update status every 2 seconds
  setInterval(updateStatus, 2000);
}

// Save limits to storage
async function saveLimits() {
  const desktopLimit = parseInt(desktopLimitInput.value) || CONFIG.DESKTOP_SEARCH_LIMIT;
  const mobileLimit = parseInt(mobileLimitInput.value) || CONFIG.MOBILE_SEARCH_LIMIT;
  
  await chrome.storage.local.set({
    [CONFIG.STORAGE_KEYS.DESKTOP_LIMIT]: desktopLimit,
    [CONFIG.STORAGE_KEYS.MOBILE_LIMIT]: mobileLimit
  });
}

// Update status display
async function updateStatus() {
  try {
    const status = await chrome.runtime.sendMessage({ action: 'getStatus' });
    
    // Update counts
    desktopCountEl.textContent = status.desktopCount;
    mobileCountEl.textContent = status.mobileCount;
    
    // Update limits (only if not focused to allow editing)
    if (document.activeElement !== desktopLimitInput) {
      desktopLimitInput.value = status.desktopLimit;
    }
    if (document.activeElement !== mobileLimitInput) {
      mobileLimitInput.value = status.mobileLimit;
    }
    
    // Calculate points
    const desktopPoints = status.desktopCount * CONFIG.DESKTOP_POINTS_PER_SEARCH;
    const mobilePoints = status.mobileCount * CONFIG.MOBILE_POINTS_PER_SEARCH;
    desktopPointsEl.textContent = desktopPoints;
    mobilePointsEl.textContent = mobilePoints;
    
    // Update history
    desktopHistoryEl.textContent = status.lifetimeDesktopCount || 0;
    mobileHistoryEl.textContent = status.lifetimeMobileCount || 0;
    
    // Update UI based on running state
    if (status.isRunning) {
      // Show progress
      progressSection.style.display = 'block';
      progressMode.textContent = status.currentMode === 'desktop' ? 'Desktop' : 'Mobile';
      
      const completed = status.currentSearchIndex;
      const total = status.totalSearches;
      progressCurrent.textContent = completed;
      progressTotal.textContent = total;
      
      const percentage = total > 0 ? (completed / total) * 100 : 0;
      progressFill.style.width = percentage + '%';
      
      // Update buttons
      desktopBtn.style.display = 'none';
      mobileBtn.style.display = 'none';
      stopBtn.style.display = 'block';
      
      // Disable inputs while running
      desktopLimitInput.disabled = true;
      mobileLimitInput.disabled = true;
      
      // Update status message
      statusEl.textContent = `🔄 Running ${status.currentMode} searches... (${completed}/${total})`;
      statusEl.classList.add('pulsing');
    } else {
      // Hide progress
      progressSection.style.display = 'none';
      
      // Enable inputs
      desktopLimitInput.disabled = false;
      mobileLimitInput.disabled = false;
      
      // Update buttons
      desktopBtn.style.display = 'block';
      mobileBtn.style.display = 'block';
      stopBtn.style.display = 'none';
      
      // Disable buttons if limits reached
      if (status.desktopCount >= status.desktopLimit) {
        desktopBtn.disabled = true;
        desktopBtn.querySelector('.btn-text').textContent = 'Desktop Complete ✓';
      } else {
        desktopBtn.disabled = false;
        desktopBtn.querySelector('.btn-text').textContent = 'Start Desktop';
      }
      
      if (status.mobileCount >= status.mobileLimit) {
        mobileBtn.disabled = true;
        mobileBtn.querySelector('.btn-text').textContent = 'Mobile Complete ✓';
      } else {
        mobileBtn.disabled = false;
        mobileBtn.querySelector('.btn-text').textContent = 'Start Mobile';
      }
      
      // Update status message
      const totalPoints = desktopPoints + mobilePoints;
      if (status.desktopCount >= status.desktopLimit && status.mobileCount >= status.mobileLimit) {
        statusEl.textContent = `🎉 All searches complete! ${totalPoints} points earned today!`;
      } else {
        statusEl.textContent = `✨ Ready to earn more rewards! ${totalPoints} points so far.`;
      }
      statusEl.classList.remove('pulsing');
    }
  } catch (error) {
    console.error('Error updating status:', error);
    statusEl.textContent = '❌ Error connecting to extension';
  }
}

// Start desktop search
async function startDesktopSearch() {
  try {
    statusEl.textContent = '🚀 Starting desktop searches...';
    await chrome.runtime.sendMessage({ action: 'startDesktopSearch' });
    await updateStatus();
  } catch (error) {
    console.error('Error starting desktop search:', error);
    statusEl.textContent = '❌ Error starting desktop search';
  }
}

// Start mobile search
async function startMobileSearch() {
  try {
    statusEl.textContent = '🚀 Starting mobile searches...';
    await chrome.runtime.sendMessage({ action: 'startMobileSearch' });
    await updateStatus();
  } catch (error) {
    console.error('Error starting mobile search:', error);
    statusEl.textContent = '❌ Error starting mobile search';
  }
}

// Stop search
async function stopSearch() {
  try {
    statusEl.textContent = '⏹️ Stopping searches...';
    await chrome.runtime.sendMessage({ action: 'stopSearch' });
    await updateStatus();
  } catch (error) {
    console.error('Error stopping search:', error);
    statusEl.textContent = '❌ Error stopping search';
  }
}

// Initialize when popup opens
init();
