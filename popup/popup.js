const DEFAULTS = {
  enabled: true,
  zoneHeight: 120,
  maxSpeed: 8,
};

const enabledEl = document.getElementById('enabled');
const zoneHeightEl = document.getElementById('zoneHeight');
const zoneHeightValueEl = document.getElementById('zoneHeightValue');
const maxSpeedEl = document.getElementById('maxSpeed');
const maxSpeedValueEl = document.getElementById('maxSpeedValue');

function updateLabels() {
  zoneHeightValueEl.textContent = `${zoneHeightEl.value} px`;
  maxSpeedValueEl.textContent = `${maxSpeedEl.value} px/帧`;
}

function saveSettings() {
  const settings = {
    enabled: enabledEl.checked,
    zoneHeight: Number(zoneHeightEl.value),
    maxSpeed: Number(maxSpeedEl.value),
  };

  chrome.storage.sync.set(settings);
}

chrome.storage.sync.get(DEFAULTS, (stored) => {
  enabledEl.checked = stored.enabled;
  zoneHeightEl.value = stored.zoneHeight;
  maxSpeedEl.value = stored.maxSpeed;
  updateLabels();
});

enabledEl.addEventListener('change', saveSettings);
zoneHeightEl.addEventListener('input', () => {
  updateLabels();
  saveSettings();
});
maxSpeedEl.addEventListener('input', () => {
  updateLabels();
  saveSettings();
});
