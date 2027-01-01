// Auto-update footer year + Pause off-screen 3D rendering
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();
let heroVisible = true;
let companionVisible = true;
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.target.id === 'robotCanvas') heroVisible = e.isIntersecting;
      if (e.target.id === 'robotCanvas2') companionVisible = e.isIntersecting;
    });
  }, { threshold: 0.05 });
  const c1 = document.getElementById('robotCanvas');
  const c2 = document.getElementById('robotCanvas2');
  if (c1) obs.observe(c1);
  if (c2) obs.observe(c2);
}

// Meteor Shower + Catch the Meteor Mini-Game
const meteorBox = document.getElementById('meteorShower');
const meteorScoreEl = document.getElementById('meteorScore');
let meteorScore = 0;
if (meteorBox) {
  setInterval(() => {
    const m = document.createElement('div');
    m.className = 'meteor';
    m.style.pointerEvents = 'auto';
    m.style.cursor = 'pointer';
    m.style.left = `${20 + Math.random() * 90}%`;
    m.style.top = `${-10 + Math.random() * 30}%`;
    m.addEventListener('click', () => {
      meteorScore += 1;
      if (meteorScoreEl) meteorScoreEl.textContent = `🌠 Meteors: ${meteorScore}`;
      playSciFiChime(740);
      m.remove();
    });
    meteorBox.appendChild(m);
    setTimeout(() => m.remove(), 1100);
  }, 380);
}

// Mouse Spark Trail
let lastSpark = 0;
window.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastSpark < 45) return;
  lastSpark = now;
  const s = document.createElement('div');
  s.className = 'spark-dot';
  s.style.left = `${e.clientX}px`;
  s.style.top = `${e.clientY}px`;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 550);
});

// Roaming Mini Drone (All Sides + Center)
const miniDrone = document.getElementById('miniDrone');
if (miniDrone) {
  let droneT = 0;
  function moveDrone() {
    droneT += 0.012;
    const w = window.innerWidth - 60;
    const h = window.innerHeight - 60;
    const x = w * 0.5 + Math.sin(droneT) * (w * 0.42);
    const y = h * 0.5 + Math.sin(droneT * 1.7) * (h * 0.38);
    const tilt = Math.cos(droneT) * 15;
    miniDrone.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
    requestAnimationFrame(moveDrone);
  }
  moveDrone();
}

// Cutie Puppy Corner Widget
const cutiePuppy = document.getElementById('cutiePuppy');
const puppyBubble = document.getElementById('puppyBubble');
if (cutiePuppy && puppyBubble) {
  cutiePuppy.addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate(35);
    playHapticBuzz();
    puppyBubble.classList.remove('hidden');
    speak('Woof!');
    setTimeout(() => puppyBubble.classList.add('hidden'), 1800);
  });
}

// Hanging Pull-Cord (Wooden Taar): Drag/Swing with Mouse or Finger + Click to Toggle Theme
const themeCord = document.getElementById('themeCord');
const cordWire = themeCord ? themeCord.querySelector('.cord-wire') : null;
let cordDragging = false;
let cordStart = { x: 0, y: 0 };
let cordMoved = false;

function swingCord() {
  if (!themeCord) return;
  themeCord.classList.remove('swing');
  void themeCord.offsetWidth;
  themeCord.classList.add('swing');
}
if (themeCord) {
  themeCord.addEventListener('pointerenter', () => { if (!cordDragging) swingCord(); });
  themeCord.addEventListener('pointerdown', (e) => {
    cordDragging = true;
    cordMoved = false;
    cordStart = { x: e.clientX, y: e.clientY };
    themeCord.setPointerCapture(e.pointerId);
  });
  themeCord.addEventListener('pointermove', (e) => {
    if (!cordDragging) return;
    const dx = e.clientX - cordStart.x;
    const dy = Math.max(0, e.clientY - cordStart.y);
    if (Math.abs(dx) > 4 || dy > 4) cordMoved = true;
    const angle = Math.max(-28, Math.min(28, -dx * 0.35));
    themeCord.style.transform = `rotate(${angle}deg)`;
    if (cordWire) cordWire.style.height = `${105 + Math.min(50, dy * 0.6)}px`;
  });
  themeCord.addEventListener('pointerup', (e) => {
    if (!cordDragging) return;
    const dy = e.clientY - cordStart.y;
    cordDragging = false;
    themeCord.style.transform = '';
    if (cordWire) cordWire.style.height = '';
    swingCord();
    if (!cordMoved || dy > 25) {
      if (navigator.vibrate) navigator.vibrate([40, 20, 40]);
      playHapticBuzz();
      document.body.classList.toggle('light-theme');
    }
  });
}

// Tactile Vibration + Haptic Buzz Sound on Every Button
let audioCtx = null;
function playHapticBuzz() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(65, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.055);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.06);
  } catch (e) {}
}

document.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate([40, 20, 40]);
    playHapticBuzz();
    btn.classList.remove('vibrate-tap');
    void btn.offsetWidth;
    btn.classList.add('vibrate-tap');
  });
});

// Loader with max fallback timeout + Auto Welcome Greeting
let welcomed = false;
function triggerWelcomeGreeting() {
  if (welcomed) return;
  welcomed = true;
  const toast = document.getElementById('welcomeToast');
  if (toast) {
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 5000);
  }
  isWaving = true;
  spawnEmoji('👋', 4);
  setTimeout(() => { isWaving = false; }, 2500);
  speak('नमस्ते! NEXUS 9 रोबोटिक्स में आपका स्वागत है।');
}
function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('fade-out');
  triggerWelcomeGreeting();
}
window.addEventListener('load', () => setTimeout(hideLoader, 500));
setTimeout(hideLoader, 1500);
// Fallback: browsers block audio before first user gesture, so speak on first tap if needed
window.addEventListener('pointerdown', () => {
  if (window.speechSynthesis && !window.speechSynthesis.speaking && !window._voiceGreeted) {
    window._voiceGreeted = true;
    speak('नमस्ते! NEXUS 9 रोबोटिक्स में आपका स्वागत है।');
  }
}, { once: true });

// Mouse-following 2D Robot Eyes
document.addEventListener('mousemove', (e) => {
  const pupils = [document.getElementById('pupilLeft'), document.getElementById('pupilRight')];
  pupils.forEach((pupil) => {
    if (!pupil) return;
    const rect = pupil.parentElement.getBoundingClientRect();
    const eyeX = rect.left + rect.width / 2;
    const eyeY = rect.top + rect.height / 2;
    const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
    const dist = 7;
    pupil.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
  });
});

// Three.js 3D Robot
const canvas = document.getElementById('robotCanvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
camera.position.set(0, 0.8, window.innerWidth < 768 ? 8.2 : 6.0);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio || 2);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

// 3D Starfield Particles
const starGeo = new THREE.BufferGeometry();
const starCount = 180;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount * 3; i++) starPos[i] = (Math.random() - 0.5) * 22;
starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x00f3ff, size: 0.06 }));
scene.add(stars);

// Lights (Realistic Studio + Space Rim)
const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.9);
scene.add(hemiLight);
const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
keyLight.position.set(5, 8, 6);
scene.add(keyLight);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
scene.add(ambientLight);
const blueLight = new THREE.PointLight(0x00f3ff, 2.2, 20);
blueLight.position.set(4, 4, 4);
scene.add(blueLight);
const purpleLight = new THREE.PointLight(0xbc13fe, 2.0, 20);
purpleLight.position.set(-4, -2, 3);
scene.add(purpleLight);

// Robot Group
const robot = new THREE.Group();
scene.add(robot);

const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, metalness: 0.25, roughness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.08, reflectivity: 1.0 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.3 });
const neonMat = new THREE.MeshStandardMaterial({ color: 0x00f3ff, emissive: 0x00f3ff, emissiveIntensity: 1.8 });
const purpleMat = new THREE.MeshStandardMaterial({ color: 0xbc13fe, emissive: 0xbc13fe, emissiveIntensity: 1.2 });

// Rounded Glossy White Torso
const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 1.35, 32), bodyMat);
robot.add(torso);

// Chest Badge
const core = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.14), darkMat);
core.position.set(0, 0.1, 0.72);
const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), purpleMat);
coreGlow.position.set(0, 0.1, 0.78);
robot.add(core, coreGlow);

// Cute Rounded Head + Dark Visor
const headGroup = new THREE.Group();
headGroup.position.set(0, 1.32, 0);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.78, 32, 32), bodyMat);
head.scale.set(1.15, 0.9, 0.95);
headGroup.add(head);

const visor = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 0.25), darkMat);
visor.position.set(0, 0.02, 0.64);
headGroup.add(visor);

// Glowing Cyan Eyes & Smile
const eyeGeo = new THREE.TorusGeometry(0.12, 0.035, 12, 24, Math.PI);
const leftEye = new THREE.Mesh(eyeGeo, neonMat);
leftEye.position.set(-0.26, 0.06, 0.76);
const rightEye = new THREE.Mesh(eyeGeo, neonMat);
rightEye.position.set(0.26, 0.06, 0.76);
const smile = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 12, 24, Math.PI), neonMat);
smile.rotation.z = Math.PI;
smile.position.set(0, -0.06, 0.76);
headGroup.add(leftEye, rightEye, smile);

// Glowing Cyan Ear-Pods
const earGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.16, 24);
const leftEar = new THREE.Mesh(earGeo, neonMat);
leftEar.rotation.z = Math.PI / 2;
leftEar.position.set(-0.92, 0.02, 0);
const rightEar = new THREE.Mesh(earGeo, neonMat);
rightEar.rotation.z = Math.PI / 2;
rightEar.position.set(0.92, 0.02, 0);
headGroup.add(leftEar, rightEar);

// Glowing Antenna Bulb
const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42), bodyMat);
antenna.position.set(0, 0.86, 0);
const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), neonMat);
bulb.position.set(0, 1.1, 0);
headGroup.add(antenna, bulb);
robot.add(headGroup);

// Rounded Arms
const armGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.95, 20);
const leftArm = new THREE.Mesh(armGeo, bodyMat);
leftArm.position.set(-0.95, 0.05, 0);
const rightArm = new THREE.Mesh(armGeo, bodyMat);
rightArm.position.set(0.95, 0.05, 0);
robot.add(leftArm, rightArm);

// Rounded Legs
const legGeo = new THREE.CylinderGeometry(0.2, 0.22, 0.85, 20);
const leftLeg = new THREE.Mesh(legGeo, bodyMat);
leftLeg.position.set(-0.36, -1.05, 0.15);
const rightLeg = new THREE.Mesh(legGeo, bodyMat);
rightLeg.position.set(0.36, -1.05, 0.15);
robot.add(leftLeg, rightLeg);

// Glowing Cyan Base Platform
const basePlatform = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.55, 0.12, 36), darkMat);
basePlatform.position.set(0, -1.52, 0);
const baseRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.045, 12, 48), neonMat);
baseRing.rotation.x = Math.PI / 2;
baseRing.position.set(0, -1.46, 0);
robot.add(basePlatform, baseRing);

// Hologram Energy Shield
const holoShield = new THREE.Mesh(
  new THREE.IcosahedronGeometry(2.15, 1),
  new THREE.MeshBasicMaterial({ color: 0x00f3ff, wireframe: true, transparent: true, opacity: 0.28 })
);
holoShield.visible = false;
robot.add(holoShield);

// Laser Eyes Beams
const laserMat = new THREE.MeshBasicMaterial({ color: 0xff2a55 });
const laserGeo = new THREE.CylinderGeometry(0.03, 0.03, 6, 8);
const leftLaser = new THREE.Mesh(laserGeo, laserMat);
leftLaser.rotation.x = Math.PI / 2;
leftLaser.position.set(-0.26, 0.06, 3.8);
const rightLaser = new THREE.Mesh(laserGeo, laserMat);
rightLaser.rotation.x = Math.PI / 2;
rightLaser.position.set(0.26, 0.06, 3.8);
leftLaser.visible = rightLaser.visible = false;
headGroup.add(leftLaser, rightLaser);

// Controls State
let autoRotate = false;
let rotateSpeed = 1.0;
let isWaving = false;
let isHovering = false;
let isVibrating = false;
let activeEmote = 'none';
let isDragging = false;
let isSleeping = false;
let mouseNorm = { x: 0, y: 0 };
let lastActivity = Date.now();
let prevMouse = { x: 0, y: 0 };

const overlayEl = document.getElementById('robotOverlay');
function spawnEmoji(emoji, count = 3) {
  if (!overlayEl) return;
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'float-emoji';
    span.textContent = emoji;
    span.style.left = `${40 + Math.random() * 25}%`;
    span.style.top = `${35 + Math.random() * 20}%`;
    overlayEl.appendChild(span);
    setTimeout(() => span.remove(), 1600);
  }
}

window.addEventListener('mousemove', (e) => {
  lastActivity = Date.now();
  if (isSleeping) isSleeping = false;
  mouseNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouseNorm.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

canvas.addEventListener('mousedown', (e) => {
  isDragging = true;
  prevMouse = { x: e.clientX, y: e.clientY };
});
window.addEventListener('mouseup', () => (isDragging = false));
window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  robot.rotation.y += (e.clientX - prevMouse.x) * 0.01;
  robot.rotation.x += (e.clientY - prevMouse.y) * 0.01;
  prevMouse = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  camera.position.z = Math.min(10, Math.max(3, camera.position.z + e.deltaY * 0.005));
}, { passive: false });

// Mobile Touch Drag
canvas.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1) {
    isDragging = true;
    prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }
}, { passive: true });
canvas.addEventListener('touchmove', (e) => {
  if (!isDragging || e.touches.length !== 1) return;
  robot.rotation.y += (e.touches[0].clientX - prevMouse.x) * 0.012;
  robot.rotation.x += (e.touches[0].clientY - prevMouse.y) * 0.012;
  prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });
canvas.addEventListener('touchend', () => (isDragging = false));

// Animation Loop
let clock = 0;
function animate() {
  requestAnimationFrame(animate);
  clock += 0.03;

  if (Date.now() - lastActivity > 10000) {
    isSleeping = true;
  }

  if (isSleeping) {
    headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, 0.35, 0.05);
    headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, 0, 0.05);
    robot.position.y = Math.sin(clock * 1.2) * 0.04 - 0.1;
    if (Math.random() < 0.015) spawnEmoji('😴', 1);
  } else {
    headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, mouseNorm.x * 0.45, 0.08);
    headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, -mouseNorm.y * 0.25, 0.08);
  }

  if (autoRotate && !isDragging && !isSleeping) {
    robot.rotation.y += 0.01 * rotateSpeed;
  } else if (!isDragging && !isSleeping && activeEmote !== 'surge') {
    robot.rotation.y = THREE.MathUtils.lerp(robot.rotation.y, Math.sin(clock * 0.4) * 0.22, 0.05);
  }
  if (isWaving) {
    rightArm.rotation.z = Math.sin(clock * 4) * 0.8 + 1.2;
  } else {
    rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, 0, 0.1);
  }
  if (isHovering) {
    robot.position.y = Math.sin(clock * 3) * 0.35 + 0.3;
  } else {
    robot.position.y = THREE.MathUtils.lerp(robot.position.y, Math.sin(clock) * 0.08, 0.1);
  }

  // Vibrate & Emote Movements
  if (isVibrating) {
    robot.position.x = (Math.random() - 0.5) * 0.16;
    robot.position.z = (Math.random() - 0.5) * 0.16;
  } else {
    robot.position.x = THREE.MathUtils.lerp(robot.position.x, 0, 0.2);
    robot.position.z = THREE.MathUtils.lerp(robot.position.z, 0, 0.2);
  }

  if (activeEmote === 'dance') {
    robot.rotation.z = Math.sin(clock * 5) * 0.22;
    leftArm.rotation.z = Math.sin(clock * 5) * 0.9 - 0.5;
    rightArm.rotation.z = -Math.sin(clock * 5) * 0.9 + 0.5;
  } else if (activeEmote === 'happy') {
    robot.position.y = Math.abs(Math.sin(clock * 6)) * 0.55;
    headGroup.rotation.z = Math.sin(clock * 6) * 0.18;
  } else if (activeEmote === 'surge') {
    robot.rotation.y += 0.12;
    headGroup.rotation.x = Math.sin(clock * 8) * 0.2;
  } else {
    robot.rotation.z = THREE.MathUtils.lerp(robot.rotation.z, 0, 0.1);
    headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, 0, 0.1);
    headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, 0, 0.1);
    leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, 0, 0.1);
  }

  if (holoShield.visible) {
    holoShield.rotation.y += 0.02;
    holoShield.rotation.x += 0.01;
  }

  if (heroVisible) renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  if (!canvas.parentElement) return;
  camera.aspect = canvas.clientWidth / canvas.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
});

// Control Panel Bindings
const statusEl = document.getElementById('robotStatus');
document.getElementById('btnRotate').addEventListener('click', () => {
  autoRotate = !autoRotate;
  statusEl.textContent = autoRotate ? 'AUTO-ROTATE ON' : 'AUTO-ROTATE OFF';
});
document.getElementById('btnWave').addEventListener('click', () => {
  isWaving = !isWaving;
  statusEl.textContent = isWaving ? 'WAVING ARMS' : 'ONLINE // READY';
});
document.getElementById('btnJump').addEventListener('click', () => {
  isHovering = !isHovering;
  statusEl.textContent = isHovering ? 'HOVER BOOST ACTIVE' : 'ONLINE // READY';
});
document.getElementById('btnReset').addEventListener('click', () => {
  robot.rotation.set(0, 0, 0);
  isWaving = false;
  isHovering = false;
  autoRotate = true;
  statusEl.textContent = 'POSE RESET // READY';
});
document.getElementById('speedSlider').addEventListener('input', (e) => {
  rotateSpeed = parseFloat(e.target.value);
  document.getElementById('speedVal').textContent = `${rotateSpeed.toFixed(1)}x`;
});

// Vibrate & Emotes
const emoteStatusEl = document.getElementById('emoteStatus');
document.getElementById('btnVibrate').addEventListener('click', () => {
  isVibrating = !isVibrating;
  if (isVibrating && navigator.vibrate) navigator.vibrate([120, 60, 120]);
  emoteStatusEl.textContent = isVibrating ? 'VIBRATING' : 'IDLE';
});
document.getElementById('btnDance').addEventListener('click', () => {
  activeEmote = 'dance';
  emoteStatusEl.textContent = 'DANCE EMOTE';
});
document.getElementById('btnHappy').addEventListener('click', () => {
  activeEmote = 'happy';
  spawnEmoji('❤️', 5);
  emoteStatusEl.textContent = 'HAPPY BOUNCE ❤️';
});
document.getElementById('btnSurge').addEventListener('click', () => {
  activeEmote = 'surge';
  emoteStatusEl.textContent = 'POWER SURGE';
});
document.getElementById('btnStopEmote').addEventListener('click', () => {
  isVibrating = false;
  activeEmote = 'none';
  emoteStatusEl.textContent = 'IDLE';
});

// Second Companion 3D Robot
const canvas2 = document.getElementById('robotCanvas2');
if (canvas2) {
  const scene2 = new THREE.Scene();
  const camera2 = new THREE.PerspectiveCamera(45, canvas2.clientWidth / canvas2.clientHeight, 0.1, 100);
  camera2.position.set(0, 0.8, 5.2);

  const renderer2 = new THREE.WebGLRenderer({ canvas: canvas2, alpha: true, antialias: true });
  renderer2.setSize(canvas2.clientWidth, canvas2.clientHeight);
  renderer2.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  scene2.add(new THREE.AmbientLight(0xffffff, 0.7));
  const cLight1 = new THREE.PointLight(0xbc13fe, 2.5, 20);
  cLight1.position.set(3, 3, 4);
  scene2.add(cLight1);
  const cLight2 = new THREE.PointLight(0x00f3ff, 2.0, 20);
  cLight2.position.set(-3, -2, 3);
  scene2.add(cLight2);

  const bot2 = new THREE.Group();
  scene2.add(bot2);

  const cBodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.25, roughness: 0.18 });
  const cDarkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.3 });
  const cGlowMat = new THREE.MeshStandardMaterial({ color: 0xff4df0, emissive: 0xff4df0, emissiveIntensity: 1.6 });
  const cEyeMat = new THREE.MeshStandardMaterial({ color: 0x00f3ff, emissive: 0x00f3ff, emissiveIntensity: 1.8 });

  // Cute Rounded White Torso
  const cTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 1.05, 32), cBodyMat);
  bot2.add(cTorso);

  // Cute Glowing Chest Heart/Core
  const cChest = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), cGlowMat);
  cChest.position.set(0, 0.08, 0.56);
  bot2.add(cChest);

  // Cute Rounded Head + Dark Visor
  const cHeadGroup = new THREE.Group();
  cHeadGroup.position.set(0, 1.05, 0);
  const cHead = new THREE.Mesh(new THREE.SphereGeometry(0.66, 32, 32), cBodyMat);
  cHead.scale.set(1.15, 0.9, 0.95);
  cHeadGroup.add(cHead);

  const cVisor = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.52, 0.22), cDarkMat);
  cVisor.position.set(0, 0.02, 0.54);
  cHeadGroup.add(cVisor);

  // Happy Curved Eyes & Smile
  const cLeftEye = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 12, 24, Math.PI), cEyeMat);
  cLeftEye.position.set(-0.22, 0.06, 0.65);
  const cRightEye = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 12, 24, Math.PI), cEyeMat);
  cRightEye.position.set(0.22, 0.06, 0.65);
  const cSmile = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.025, 12, 24, Math.PI), cGlowMat);
  cSmile.rotation.z = Math.PI;
  cSmile.position.set(0, -0.05, 0.65);
  cHeadGroup.add(cLeftEye, cRightEye, cSmile);

  // Glowing Pink Ear-Pods & Antenna Bulb
  const cEarGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.14, 24);
  const cLeftEar = new THREE.Mesh(cEarGeo, cGlowMat);
  cLeftEar.rotation.z = Math.PI / 2;
  cLeftEar.position.set(-0.78, 0.02, 0);
  const cRightEar = new THREE.Mesh(cEarGeo, cGlowMat);
  cRightEar.rotation.z = Math.PI / 2;
  cRightEar.position.set(0.78, 0.02, 0);
  const cAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.35), cBodyMat);
  cAnt.position.set(0, 0.72, 0);
  const cBulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 16), cGlowMat);
  cBulb.position.set(0, 0.92, 0);
  cHeadGroup.add(cLeftEar, cRightEar, cAnt, cBulb);
  bot2.add(cHeadGroup);

  // Cute Rounded Arms & Legs
  const cArmGeo = new THREE.CylinderGeometry(0.13, 0.15, 0.75, 20);
  const cLeftArm = new THREE.Mesh(cArmGeo, cBodyMat);
  cLeftArm.position.set(-0.78, 0.05, 0);
  const cRightArm = new THREE.Mesh(cArmGeo, cBodyMat);
  cRightArm.position.set(0.78, 0.05, 0);
  const cLegGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.65, 20);
  const cLeftLeg = new THREE.Mesh(cLegGeo, cBodyMat);
  cLeftLeg.position.set(-0.28, -0.82, 0.1);
  const cRightLeg = new THREE.Mesh(cLegGeo, cBodyMat);
  cRightLeg.position.set(0.28, -0.82, 0.1);
  bot2.add(cLeftArm, cRightArm, cLeftLeg, cRightLeg);

  // Glowing Base Platform
  const cBase = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.1, 36), cDarkMat);
  cBase.position.set(0, -1.2, 0);
  const cRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.04, 12, 48), cGlowMat);
  cRing.rotation.x = Math.PI / 2;
  cRing.position.set(0, -1.15, 0);
  bot2.add(cBase, cRing);

  let cEmote = 'idle';
  let t2 = 0;

  function animate2() {
    requestAnimationFrame(animate2);
    t2 += 0.04;
    if (cEmote === 'spin') {
      bot2.rotation.y += 0.12;
    } else if (cEmote === 'wave') {
      bot2.rotation.y = Math.sin(t2) * 0.3;
      cRightArm.rotation.z = Math.sin(t2 * 4) * 0.9 + 1.1;
    } else if (cEmote === 'jump') {
      bot2.position.y = Math.abs(Math.sin(t2 * 3)) * 0.8;
    } else if (cEmote === 'shake') {
      bot2.position.x = (Math.random() - 0.5) * 0.2;
      bot2.rotation.z = Math.sin(t2 * 8) * 0.15;
    } else {
      bot2.rotation.y += 0.01;
      bot2.position.y = Math.sin(t2) * 0.08;
      bot2.position.x = THREE.MathUtils.lerp(bot2.position.x, 0, 0.15);
      bot2.rotation.z = THREE.MathUtils.lerp(bot2.rotation.z, 0, 0.15);
      cRightArm.rotation.z = THREE.MathUtils.lerp(cRightArm.rotation.z, 0, 0.15);
    }
    if (companionVisible) renderer2.render(scene2, camera2);
  }
  animate2();

  const cStatus = document.getElementById('companionStatus');
  document.getElementById('cSpin').addEventListener('click', () => { cEmote = 'spin'; cStatus.textContent = 'SPINNING'; });
  document.getElementById('cWave').addEventListener('click', () => { cEmote = 'wave'; cStatus.textContent = 'WAVING'; });
  document.getElementById('cJump').addEventListener('click', () => { cEmote = 'jump'; cStatus.textContent = 'JUMPING'; });
  document.getElementById('cShake').addEventListener('click', () => { cEmote = 'shake'; cStatus.textContent = 'SHAKING'; });
  document.getElementById('cStop').addEventListener('click', () => { cEmote = 'idle'; cStatus.textContent = 'READY'; });
}

// Robot Lab Color Switcher
document.querySelectorAll('.select-robot').forEach((btn) => {
  btn.addEventListener('click', () => {
    const hex = parseInt(btn.dataset.color, 16);
    neonMat.color.setHex(hex);
    neonMat.emissive.setHex(hex);
    statusEl.textContent = 'CORE UPDATED';
    document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
  });
});

let voicePitch = 1.0;
const pitchSlider = document.getElementById('pitchSlider');
if (pitchSlider) {
  pitchSlider.addEventListener('input', (e) => {
    voicePitch = parseFloat(e.target.value);
    document.getElementById('pitchVal').textContent = `${voicePitch.toFixed(1)}x`;
  });
}

// Smooth Voice Synthesis + Voice Selector
const voiceSelect = document.getElementById('voiceSelect');
let availableVoices = [];
function populateVoices() {
  if (!('speechSynthesis' in window)) return;
  availableVoices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('hi') || v.lang.startsWith('en'));
  if (!voiceSelect || !availableVoices.length) return;
  const prev = voiceSelect.value;
  voiceSelect.innerHTML = availableVoices
    .map((v, i) => `<option value="${i}">${v.name} (${v.lang})</option>`)
    .join('');
  const bestIdx = availableVoices.findIndex((v) => v.lang.startsWith('hi') || /Natural|Neural|Google|Aria|Zira|Samantha/i.test(v.name));
  voiceSelect.value = prev || (bestIdx >= 0 ? String(bestIdx) : '0');
}
if ('speechSynthesis' in window) {
  populateVoices();
  window.speechSynthesis.onvoiceschanged = populateVoices;
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const idx = voiceSelect ? parseInt(voiceSelect.value, 10) : -1;
  if (!isNaN(idx) && availableVoices[idx]) utter.voice = availableVoices[idx];
  utter.rate = 0.94;
  utter.pitch = voicePitch;
  window.speechSynthesis.speak(utter);
}

// Sci-Fi Sound Effect
function playSciFiChime(freq = 520) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.17);
  } catch (e) {}
}

// Robot Selfie, Battery Charge & Dance Party
const btnSelfie = document.getElementById('btnSelfie');
if (btnSelfie) {
  btnSelfie.addEventListener('click', () => {
    playSciFiChime(660);
    const link = document.createElement('a');
    link.download = 'nexus-9-selfie.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  });
}
const btnCharge = document.getElementById('btnCharge');
if (btnCharge) {
  btnCharge.addEventListener('click', () => {
    playSciFiChime(440);
    spawnEmoji('⚡', 5);
    const bat = document.getElementById('statBattery');
    if (bat) bat.textContent = '100%';
    statusEl.textContent = 'FULLY CHARGED ⚡';
  });
}
const btnParty = document.getElementById('btnParty');
if (btnParty) {
  btnParty.addEventListener('click', () => {
    playSciFiChime(580);
    activeEmote = 'dance';
    spawnEmoji('🎉', 6);
    statusEl.textContent = 'DANCE PARTY MODE 🎉';
    const cBtn = document.getElementById('cSpin');
    if (cBtn) cBtn.click();
  });
}

// Project Details Modal
const pModal = document.getElementById('projectModal');
const pTitle = document.getElementById('projectModalTitle');
const pDesc = document.getElementById('projectModalDesc');
const pClose = document.getElementById('closeProjectModal');
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', () => {
    if (pTitle) pTitle.textContent = card.dataset.title;
    if (pDesc) pDesc.textContent = card.dataset.desc;
    if (pModal) pModal.classList.remove('hidden');
  });
});
if (pClose && pModal) pClose.addEventListener('click', () => pModal.classList.add('hidden'));
if (pModal) pModal.addEventListener('click', (e) => { if (e.target === pModal) pModal.classList.add('hidden'); });

// Holo Shield, Space Synth & Moods
const btnShield = document.getElementById('btnShield');
if (btnShield) {
  btnShield.addEventListener('click', () => {
    holoShield.visible = !holoShield.visible;
    playSciFiChime(holoShield.visible ? 620 : 320);
    statusEl.textContent = holoShield.visible ? 'HOLO SHIELD ACTIVE 🛡️' : 'ONLINE // READY';
  });
}

let synthOsc = null;
const btnMusic = document.getElementById('btnMusic');
if (btnMusic) {
  btnMusic.addEventListener('click', () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (synthOsc) {
      synthOsc.stop();
      synthOsc = null;
      btnMusic.textContent = '🎧 Space Synth';
    } else {
      synthOsc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      synthOsc.type = 'sine';
      synthOsc.frequency.setValueAtTime(110, audioCtx.currentTime);
      g.gain.setValueAtTime(0.03, audioCtx.currentTime);
      synthOsc.connect(g);
      g.connect(audioCtx.destination);
      synthOsc.start();
      btnMusic.textContent = '🔇 Mute Synth';
    }
  });
}

document.querySelectorAll('.mood-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const m = btn.dataset.mood;
    if (m === 'angry') {
      neonMat.color.setHex(0xff2a55);
      neonMat.emissive.setHex(0xff2a55);
      spawnEmoji('😡', 4);
      statusEl.textContent = 'MOOD: ANGRY 😡';
    } else if (m === 'cool') {
      neonMat.color.setHex(0x00ff88);
      neonMat.emissive.setHex(0x00ff88);
      spawnEmoji('😎', 4);
      statusEl.textContent = 'MOOD: COOL 😎';
    } else {
      neonMat.color.setHex(0x00f3ff);
      neonMat.emissive.setHex(0x00f3ff);
      spawnEmoji('😊', 4);
      statusEl.textContent = 'MOOD: HAPPY 😊';
    }
  });
});

document.getElementById('voiceWelcomeBtn').addEventListener('click', () => {
  speak('Welcome to NEXUS 9 Robotics. All systems are online and ready for your command.');
});

// AI Chatbot
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

function addMessage(sender, text, cls) {
  const div = document.createElement('div');
  div.className = `msg ${cls}`;
  div.innerHTML = `<strong>${sender}:</strong> ${text}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function handleCommand(input) {
  const q = input.toLowerCase();
  let reply = 'I am NEXUS-9! Try commands like "rotate", "wave", "hover", or "reset".';

  if (q.includes('rotate')) {
    autoRotate = !autoRotate;
    reply = autoRotate ? 'Auto-rotation enabled.' : 'Auto-rotation paused.';
  } else if (q.includes('wave')) {
    isWaving = true;
    reply = 'Waving my right arm! Hello!';
  } else if (q.includes('dance')) {
    activeEmote = 'dance';
    emoteStatusEl.textContent = 'DANCE EMOTE';
    reply = 'Dancing! Watch my moves!';
  } else if (q.includes('vibrate')) {
    isVibrating = !isVibrating;
    emoteStatusEl.textContent = isVibrating ? 'VIBRATING' : 'IDLE';
    reply = isVibrating ? 'Vibration mode activated!' : 'Vibration stopped.';
  } else if (q.includes('happy')) {
    activeEmote = 'happy';
    spawnEmoji('❤️', 5);
    emoteStatusEl.textContent = 'HAPPY BOUNCE ❤️';
    reply = 'Yay! Feeling super happy!';
  } else if (q.includes('sleep')) {
    isSleeping = true;
    reply = 'Going to sleep mode... Zzz.';
  } else if (q.includes('stop')) {
    isVibrating = false;
    isWaving = false;
    activeEmote = 'none';
    emoteStatusEl.textContent = 'IDLE';
    reply = 'All emotes stopped.';
  } else if (q.includes('hover') || q.includes('jump')) {
    isHovering = !isHovering;
    reply = isHovering ? 'Hover thrusters engaged!' : 'Hover thrusters disengaged.';
  } else if (q.includes('reset')) {
    robot.rotation.set(0, 0, 0);
    isWaving = false;
    isHovering = false;
    reply = 'All actuators reset to default pose.';
  } else if (q.includes('who are you')) {
    reply = 'I am NEXUS-9, an interactive 3D robotics assistant powered by Three.js and Web Speech API.';
  } else if (q.includes('hello') || q.includes('hi') || q.includes('namaste')) {
    reply = 'Hello! Welcome to NEXUS-9 Robotics. How can I assist you today?';
  }

  addMessage('NEXUS-9', reply, 'bot');
  speak(reply);
}

// Suggestion Chips
document.querySelectorAll('.chip-btn').forEach((chip) => {
  chip.addEventListener('click', () => {
    const cmd = chip.dataset.cmd;
    addMessage('You', cmd, 'user');
    setTimeout(() => handleCommand(cmd), 200);
  });
});

// Live Simulated Telemetry
setInterval(() => {
  const t = document.getElementById('statTemp');
  const l = document.getElementById('statLatency');
  if (t) t.textContent = `${(37.8 + Math.random() * 1.4).toFixed(1)} °C`;
  if (l) l.textContent = `${Math.floor(10 + Math.random() * 6)} ms`;
}, 2500);

document.getElementById('sendBtn').addEventListener('click', () => {
  const val = chatInput.value.trim();
  if (!val) return;
  addMessage('You', val, 'user');
  chatInput.value = '';
  setTimeout(() => handleCommand(val), 250);
});

chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('sendBtn').click();
});

// Voice Recognition
const micBtn = document.getElementById('micBtn');
micBtn.addEventListener('click', () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    addMessage('NEXUS-9', 'Voice recognition is not supported in this browser.', 'bot');
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  micBtn.textContent = '🎙️ Listening...';
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    addMessage('You (Voice)', transcript, 'user');
    handleCommand(transcript);
    micBtn.textContent = '🎙️ Speak';
  };
  recognition.onerror = () => {
    micBtn.textContent = '🎙️ Speak';
  };
  recognition.start();
});

// Scroll Progress Bar
window.addEventListener('scroll', () => {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%';
});

// Pro Lab: Color Picker, X-Ray, Backflip, Quake, Theme Presets, WASD, RPS, Jokes/Facts, FPS
const colorPicker = document.getElementById('coreColorPicker');
if (colorPicker) {
  colorPicker.addEventListener('input', (e) => {
    const hex = parseInt(e.target.value.replace('#', ''), 16);
    neonMat.color.setHex(hex);
    neonMat.emissive.setHex(hex);
  });
}
document.getElementById('btnWireframe')?.addEventListener('click', () => {
  bodyMat.wireframe = !bodyMat.wireframe;
  statusEl.textContent = bodyMat.wireframe ? 'X-RAY MODE 🩻' : 'ONLINE // READY';
});
document.getElementById('btnBackflip')?.addEventListener('click', () => {
  let f = 0;
  const flip = setInterval(() => {
    f += 0.25;
    robot.rotation.x = f;
    if (f >= Math.PI * 2) { robot.rotation.x = 0; clearInterval(flip); }
  }, 16);
});
document.getElementById('btnQuake')?.addEventListener('click', () => {
  document.body.classList.remove('quake');
  void document.body.offsetWidth;
  document.body.classList.add('quake');
});
document.querySelectorAll('.theme-preset').forEach((b) => {
  b.addEventListener('click', () => {
    const p = b.dataset.preset;
    const r = document.documentElement.style;
    if (p === 'cyber') { r.setProperty('--neon-blue', '#ff2a85'); r.setProperty('--neon-purple', '#00f3ff'); }
    else if (p === 'matrix') { r.setProperty('--neon-blue', '#00ff66'); r.setProperty('--neon-purple', '#00aa44'); }
    else if (p === 'gold') { r.setProperty('--neon-blue', '#fbbf24'); r.setProperty('--neon-purple', '#f97316'); }
    else { r.setProperty('--neon-blue', '#00f3ff'); r.setProperty('--neon-purple', '#bc13fe'); }
  });
});
window.addEventListener('keydown', (e) => {
  if (document.activeElement.tagName === 'INPUT') return;
  if (e.key === 'a' || e.key === 'A') robot.rotation.y -= 0.15;
  if (e.key === 'd' || e.key === 'D') robot.rotation.y += 0.15;
  if (e.key === 'w' || e.key === 'W') robot.position.y += 0.15;
  if (e.key === 's' || e.key === 'S') robot.position.y -= 0.15;
  if (e.key === ' ') { isHovering = !isHovering; }
});
document.querySelectorAll('.rps-btn').forEach((b) => {
  b.addEventListener('click', () => {
    const moves = ['Rock', 'Paper', 'Scissors'];
    const bot = moves[Math.floor(Math.random() * 3)];
    const user = b.dataset.move;
    const win = (user === 'Rock' && bot === 'Scissors') || (user === 'Paper' && bot === 'Rock') || (user === 'Scissors' && bot === 'Paper');
    const res = user === bot ? `Draw! Both chose ${bot}` : win ? `You Win! ${user} beats ${bot} 🎉` : `NEXUS-9 Wins! ${bot} beats ${user}`;
    document.getElementById('rpsResult').textContent = res;
    speak(res);
  });
});
const jokes = ['Why did the robot go on vacation? To recharge its batteries!', 'I am reading a book on anti-gravity. It is impossible to put down!'];
const facts = ['The word Robot comes from the Czech word Robota, meaning forced labor.', 'NASA Mars rovers have been exploring Mars for over 20 years!'];
document.getElementById('btnJoke')?.addEventListener('click', () => { const j = jokes[Math.floor(Math.random() * jokes.length)]; addMessage('NEXUS-9', j, 'bot'); speak(j); });
document.getElementById('btnFact')?.addEventListener('click', () => { const f = facts[Math.floor(Math.random() * facts.length)]; addMessage('NEXUS-9', f, 'bot'); speak(f); });
document.getElementById('btnClearChat')?.addEventListener('click', () => { chatBox.innerHTML = '<div class="msg bot"><strong>NEXUS-9:</strong> Chat cleared! Ready for new commands.</div>'; });
let frames = 0, lastFps = performance.now();
function trackFps() {
  frames++;
  const now = performance.now();
  if (now - lastFps >= 1000) {
    const el = document.getElementById('fpsCounter');
    if (el) el.textContent = frames;
    frames = 0; lastFps = now;
  }
  requestAnimationFrame(trackFps);
}
trackFps();

// Laser Eyes, Confetti & CRT Mode
document.getElementById('btnLaser')?.addEventListener('click', () => {
  const on = !leftLaser.visible;
  leftLaser.visible = rightLaser.visible = on;
  playSciFiChime(on ? 880 : 300);
  statusEl.textContent = on ? 'LASER EYES ON 🔥' : 'ONLINE // READY';
});
document.getElementById('btnConfetti')?.addEventListener('click', () => {
  spawnEmoji('🎊', 8);
  spawnEmoji('🎉', 6);
  playSciFiChime(680);
});
document.getElementById('btnCRT')?.addEventListener('click', () => {
  document.body.classList.toggle('crt-mode');
});
document.getElementById('btnNight')?.addEventListener('click', () => {
  document.body.classList.toggle('night-vision');
});
let discoTimer = null;
document.getElementById('btnRainbow')?.addEventListener('click', () => {
  if (discoTimer) { clearInterval(discoTimer); discoTimer = null; return; }
  discoTimer = setInterval(() => {
    const c = Math.floor(Math.random() * 0xffffff);
    neonMat.color.setHex(c); neonMat.emissive.setHex(c);
  }, 250);
});
document.getElementById('btnFull')?.addEventListener('click', () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});

// 3D Earth & Solar System (Last Section)
const solarCanvas = document.getElementById('solarCanvas');
if (solarCanvas) {
  const sScene = new THREE.Scene();
  const solarSystem = new THREE.Group();
  sScene.add(solarSystem);
  const sCam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  const sRen = new THREE.WebGLRenderer({ canvas: solarCanvas, alpha: true, antialias: true });
  sRen.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  function resizeSolar() {
    const parent = solarCanvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth || 600;
    const h = parent.clientHeight || 420;
    sCam.aspect = w / h;
    const isMob = w < 768;
    if (typeof solarSystem !== 'undefined') solarSystem.scale.setScalar(isMob ? 0.56 : 0.88);
    sCam.position.set(0, isMob ? 7.8 : 4.2, isMob ? 11.8 : 9.6);
    sCam.lookAt(0, 0, 0);
    sCam.updateProjectionMatrix();
    sRen.setSize(w, h, false);
  }
  resizeSolar();
  if ('ResizeObserver' in window && solarCanvas.parentElement) {
    new ResizeObserver(resizeSolar).observe(solarCanvas.parentElement);
  }
  window.addEventListener('resize', resizeSolar);

  sScene.add(new THREE.AmbientLight(0xffffff, 0.25));
  sScene.add(new THREE.HemisphereLight(0x94a3b8, 0x1e293b, 0.45));
  const sunLight = new THREE.PointLight(0xfff5d6, 4.2, 50);
  sScene.add(sunLight);

  function makeTex(fn) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    fn(c.getContext('2d'), 256, 128);
    return new THREE.CanvasTexture(c);
  }

  const earthTex = makeTex((ctx, w, h) => {
    ctx.fillStyle = '#0f3d7a'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2d6a4f';
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.ellipse(Math.random() * w, Math.random() * h, 14 + Math.random() * 24, 8 + Math.random() * 14, Math.random(), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    for (let i = 0; i < 14; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, 25 + Math.random() * 35, 3);
    }
  });

  const marsTex = makeTex((ctx, w, h) => {
    ctx.fillStyle = '#b44424'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(90,25,10,0.45)';
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 10, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const saturnTex = makeTex((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#a47148'); g.addColorStop(0.2, '#e9c46a');
    g.addColorStop(0.4, '#b07d4f'); g.addColorStop(0.6, '#d4a373');
    g.addColorStop(0.8, '#8d5b34'); g.addColorStop(1, '#e9c46a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xffb703 })
  );
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 128; glowCanvas.height = 128;
  const gCtx = glowCanvas.getContext('2d');
  const g = gCtx.createRadialGradient(64, 64, 4, 64, 64, 60);
  g.addColorStop(0, 'rgba(255, 220, 120, 0.85)');
  g.addColorStop(0.45, 'rgba(251, 133, 0, 0.28)');
  g.addColorStop(0.92, 'rgba(251, 133, 0, 0)');
  gCtx.fillStyle = g; gCtx.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  const corona = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending }));
  corona.scale.set(3.2, 3.2, 1);
  solarSystem.add(sun, corona);

  function addOrbitLine(radius) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(radius - 0.012, radius + 0.012, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
    );
    ring.rotation.x = Math.PI / 2;
    solarSystem.add(ring);
  }

  function makeLabel(text) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 32;
    const ctx = c.getContext('2d');
    ctx.font = 'bold 16px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(text, 64, 22);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
    sp.scale.set(1.1, 0.28, 1);
    return sp;
  }

  const jupiterTex = makeTex((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#c27d48'); g.addColorStop(0.25, '#f1dca7');
    g.addColorStop(0.5, '#d97742'); g.addColorStop(0.75, '#f1dca7'); g.addColorStop(1, '#b56538');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath(); ctx.ellipse(w * 0.6, h * 0.62, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
  });

  const planetSpecs = [
    { name: 'Mercury', r: 1.35, size: 0.14, speed: 0.032, color: 0x9ca3af },
    { name: 'Venus', r: 1.85, size: 0.23, speed: 0.024, color: 0xf59e0b },
    { name: 'Earth', r: 2.45, size: 0.26, speed: 0.018, tex: earthTex, atmo: true, moon: true },
    { name: 'Mars', r: 3.05, size: 0.19, speed: 0.014, tex: marsTex },
    { name: 'Jupiter', r: 3.85, size: 0.48, speed: 0.009, tex: jupiterTex },
    { name: 'Saturn', r: 4.75, size: 0.39, speed: 0.0065, tex: saturnTex, rings: true },
    { name: 'Uranus', r: 5.5, size: 0.28, speed: 0.0045, color: 0x67e8f9 },
    { name: 'Neptune', r: 6.15, size: 0.27, speed: 0.0032, color: 0x2563eb }
  ];

  const planetOrbits = planetSpecs.map((p, idx) => {
    addOrbitLine(p.r);
    const orbit = new THREE.Group();
    orbit.rotation.y = idx * 0.85;
    const holder = new THREE.Group();
    holder.position.set(p.r, 0, 0);
    if (p.rings) holder.rotation.z = 0.42;
    const mat = p.tex
      ? new THREE.MeshStandardMaterial({ map: p.tex, roughness: 0.88, metalness: 0.0 })
      : new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.82, metalness: 0.05 });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.size, 28, 28), mat);
    holder.add(mesh);
    if (p.atmo) {
      holder.add(new THREE.Mesh(new THREE.SphereGeometry(p.size * 1.1, 20, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18 })));
    }
    if (p.moon) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 }));
      m.position.set(0.45, 0.06, 0);
      holder.add(m);
    }
    if (p.rings) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(p.size * 1.35, p.size * 2.1, 48),
        new THREE.MeshStandardMaterial({ color: 0xc8a165, transparent: true, opacity: 0.45, side: THREE.DoubleSide, roughness: 0.88 })
      );
      ring.rotation.x = Math.PI / 2;
      holder.add(ring);
    }
    const lbl = makeLabel(p.name);
    lbl.position.set(0, -p.size - 0.25, 0);
    holder.add(lbl);
    orbit.add(holder);
    solarSystem.add(orbit);
    return { orbit, mesh, speed: p.speed };
  });

  // Interactive Drag & Clamped Zoom on Solar System
  let sDrag = false, sPrev = { x: 0, y: 0 };
  solarCanvas.addEventListener('pointerdown', (e) => { sDrag = true; sPrev = { x: e.clientX, y: e.clientY }; });
  window.addEventListener('pointerup', () => (sDrag = false));
  window.addEventListener('pointermove', (e) => {
    if (!sDrag) return;
    solarSystem.rotation.y += (e.clientX - sPrev.x) * 0.008;
    solarSystem.rotation.x = Math.max(-0.6, Math.min(0.6, solarSystem.rotation.x + (e.clientY - sPrev.y) * 0.006));
    sPrev = { x: e.clientX, y: e.clientY };
  });
  solarCanvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    sCam.position.z = Math.max(6, Math.min(15, sCam.position.z + e.deltaY * 0.008));
  }, { passive: false });

  // Little Stars in Solar System
  const sStarGeo = new THREE.BufferGeometry();
  const sStarPos = new Float32Array(320 * 3);
  for (let i = 0; i < sStarPos.length; i++) sStarPos[i] = (Math.random() - 0.5) * 32;
  sStarGeo.setAttribute('position', new THREE.BufferAttribute(sStarPos, 3));
  sScene.add(new THREE.Points(sStarGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.06 })));

  // Asteroid Belt / Space Rocks + 3D Meteors
  const rockBelt = new THREE.Group();
  const rockGeo = new THREE.DodecahedronGeometry(0.08, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
  for (let i = 0; i < 45; i++) {
    const rock = new THREE.Mesh(rockGeo, rockMat);
    const a = (i / 45) * Math.PI * 2;
    const r = 5.1 + (Math.random() - 0.5) * 0.5;
    rock.position.set(Math.cos(a) * r, (Math.random() - 0.5) * 0.35, Math.sin(a) * r);
    rock.scale.setScalar(0.6 + Math.random() * 1.1);
    rockBelt.add(rock);
  }
  sScene.add(rockBelt);

  const sMeteor = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: 0x00f3ff }));
  sMeteor.position.set(8, 3, -2);
  sScene.add(sMeteor);

  let solarVisible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { solarVisible = es[0].isIntersecting; }, { threshold: 0.05 }).observe(solarCanvas);
  }

  function animateSolar() {
    requestAnimationFrame(animateSolar);
    if (!solarVisible) return;
    sun.rotation.y += 0.005;
    planetOrbits.forEach((p) => {
      p.orbit.rotation.y += p.speed;
      p.mesh.rotation.y += 0.02;
    });
    sRen.render(sScene, sCam);
  }
  animateSolar();
}
