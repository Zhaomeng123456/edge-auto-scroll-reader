const DEFAULTS = {
  enabled: true,
  zoneHeight: 120,
  maxSpeed: 8,
};

let settings = { ...DEFAULTS };
let lastMouseY = -1;
let rafId = null;

function loadSettings() {
  chrome.storage.sync.get(DEFAULTS, (stored) => {
    settings = { ...DEFAULTS, ...stored };
    updateScrollLoop();
  });
}

function getScrollSpeed(mouseY) {
  if (!settings.enabled || mouseY < 0) return 0;
  if (document.documentElement.scrollHeight <= window.innerHeight) return 0;

  const zone = settings.zoneHeight;
  const viewHeight = window.innerHeight;

  if (mouseY < zone) {
    const ratio = (zone - mouseY) / zone;
    return -settings.maxSpeed * ratio;
  }

  if (mouseY > viewHeight - zone) {
    const distFromBottom = viewHeight - mouseY;
    const ratio = (zone - distFromBottom) / zone;
    return settings.maxSpeed * ratio;
  }

  return 0;
}

function tick() {
  const speed = getScrollSpeed(lastMouseY);

  if (speed !== 0) {
    window.scrollBy({ top: speed, behavior: 'instant' });
    rafId = requestAnimationFrame(tick);
  } else {
    rafId = null;
  }
}

function updateScrollLoop() {
  const speed = getScrollSpeed(lastMouseY);

  if (speed !== 0 && rafId === null) {
    rafId = requestAnimationFrame(tick);
  } else if (speed === 0 && rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

window.addEventListener(
  'mousemove',
  (e) => {
    lastMouseY = e.clientY;
    updateScrollLoop();
  },
  { passive: true }
);

window.addEventListener(
  'mouseleave',
  () => {
    lastMouseY = -1;
    updateScrollLoop();
  },
  { passive: true }
);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'sync') return;

  for (const key of Object.keys(changes)) {
    if (key in DEFAULTS) {
      settings[key] = changes[key].newValue;
    }
  }

  updateScrollLoop();
});

loadSettings();
