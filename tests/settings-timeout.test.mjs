import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

const requiredSnippets = [
  'https://www.googletagmanager.com/gtag/js?id=G-K9NR3V94RC',
  "gtag('config', 'G-K9NR3V94RC')",
  "title: ''",
  'id="timer-title"',
  'id="setting-title"',
  'class="settings-title-row"',
  "document.getElementById('setting-title').value = this.state.title",
  "this.state.title = document.getElementById('setting-title').value.trim()",
  "this.titleDisplay.innerText = this.state.title",
  "if (e.key === 'Enter' && this.isOverlayActive())",
  "this.saveSettings()",
  "settingsOverlay.addEventListener('mousedown', () => this.closeSettings())",
  "settingsModal.addEventListener('mousedown', (e) => e.stopPropagation())",
  '<div id="timer-title"></div>',
  "safeGetLocalStorage(key)",
  "safeSetLocalStorage(key, value)",
  "const saved = this.safeGetLocalStorage('conf-timer-v9')",
  "this.safeSetLocalStorage('conf-timer-v9', JSON.stringify(this.state))",
  "yellowSound: 'bell'",
  'yellowRepeat: 1',
  "redSound: 'bell'",
  'redRepeat: 2',
  "timeoutSound: 'gong'",
  'timeoutRepeat: 1',
  'id="setting-timeout-sound"',
  'id="setting-timeout-repeat"',
  "timer.testAlert('timeout')",
  "document.getElementById('setting-timeout-sound').value = this.state.timeoutSound",
  "document.getElementById('setting-timeout-repeat').value = this.state.timeoutRepeat",
  "this.state.timeoutSound = document.getElementById('setting-timeout-sound').value",
  "this.state.timeoutRepeat = parseInt(document.getElementById('setting-timeout-repeat').value)",
  "this.playAlert(this.state.timeoutSound, this.state.timeoutRepeat)",
  "const spacing = type === 'gong' ? 4.5 : type === 'bowl' ? 4.0 : 0.22;",
  'getNoiseBuffer()',
  'applyGainEnvelope(param, time, points)',
  'playModalTone(',
  'playNoiseBand(',
  'createDynamicsCompressor()',
  '<option value="bowl">Singing Bowl</option>',
  "if (type === 'bowl') this.triggerBowl(now + delay);",
  'triggerBowl(time)'
];

for (const snippet of requiredSnippets) {
  assert.ok(
    html.includes(snippet),
    `Expected index.html to include: ${snippet}`
  );
}

assert.equal(
  html.match(/<option value="bowl">Singing Bowl<\/option>/g)?.length,
  4,
  'Expected Singing Bowl option to be available for all four stages'
);

assert.equal(
  html.match(
    /<option value="none">N\/A<\/option>\s*<option value="bell">Call Bell<\/option>\s*<option value="bowl">Singing Bowl<\/option>\s*<option value="gong">Gong<\/option>/g
  )?.length,
  4,
  'Expected all four sound dropdowns to order options as N/A, Call Bell, Singing Bowl, Gong'
);

assert.ok(
  !html.includes('Gong.mp3') && !html.includes('Gong.ogg') && !html.includes('new Audio('),
  'Expected index.html to synthesize audio without external audio files'
);

assert.ok(
  html.includes("['start', 'yellow', 'red', 'timeout']"),
  'Expected Timeout to participate in settings enable/disable UI updates'
);

const settingsTitleStyle = html.match(/\.settings-title-row \{(?<body>[\s\S]*?)\}/);
assert.ok(settingsTitleStyle, 'Expected settings title row styles to exist');
assert.ok(
  !settingsTitleStyle.groups.body.includes('display: none'),
  'Expected Settings Title row to remain visible'
);

const timerTitleStyle = html.match(/#timer-title \{(?<body>[\s\S]*?)\}/);
assert.ok(timerTitleStyle, 'Expected timer title styles to exist');
assert.ok(
  timerTitleStyle.groups.body.includes('position: absolute') &&
  timerTitleStyle.groups.body.includes('top: 2rem') &&
  timerTitleStyle.groups.body.includes('left: 2rem') &&
  timerTitleStyle.groups.body.includes('height: clamp(28px, 4.5vh, 44px)'),
  'Expected clock Title to sit at the top-left with the same height as top-right buttons'
);

assert.ok(
  !html.includes("settingsOverlay.addEventListener('mouseup'") &&
  !html.includes("settingsOverlay.addEventListener('click'") &&
  !html.includes("document.getElementById('settings-overlay').onclick = () => this.closeSettings()"),
  'Expected Settings overlay close to use mousedown, not click'
);
