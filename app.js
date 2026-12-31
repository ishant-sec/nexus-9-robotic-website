// Loader
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('fade-out');
  }, 600);
});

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
camera.position.set(0, 1.2, 6);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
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

const bodyMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.75, roughness: 0.25 });
const neonMat = new THREE.MeshStandardMaterial({ color: 0x00f3ff, emissive: 0x00f3ff, emissiveIntensity: 1.5 });
const purpleMat = new THREE.MeshStandardMaterial({ color: 0xbc13fe, emissive: 0xbc13fe, emissiveIntensity: 1.0 });

// Torso
const torso = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.7, 0.9), bodyMat);
robot.add(torso);

// Core Reactor
const core = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 24), neonMat);
core.position.set(0, 0.1, 0.45);
robot.add(core);

// Head
const headGroup = new THREE.Group();
headGroup.position.set(0, 1.35, 0);
const head = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.85, 0.85), bodyMat);
headGroup.add(head);

// 3D Eyes
const eyeGeo = new THREE.SphereGeometry(0.11, 16, 16);
const leftEye = new THREE.Mesh(eyeGeo, neonMat);
leftEye.position.set(-0.24, 0.08, 0.43);
const rightEye = new THREE.Mesh(eyeGeo, neonMat);
rightEye.position.set(0.24, 0.08, 0.43);
headGroup.add(leftEye, rightEye);

// Antenna
const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.45), purpleMat);
antenna.position.set(0, 0.65, 0);
headGroup.add(antenna);
robot.add(headGroup);

// Arms
const armGeo = new THREE.BoxGeometry(0.32, 1.2, 0.32);
const leftArm = new THREE.Mesh(armGeo, bodyMat);
leftArm.position.set(-0.98, 0.1, 0);
const rightArm = new THREE.Mesh(armGeo, bodyMat);
rightArm.position.set(0.98, 0.1, 0);
robot.add(leftArm, rightArm);

// Legs
const legGeo = new THREE.BoxGeometry(0.38, 1.1, 0.42);
const leftLeg = new THREE.Mesh(legGeo, bodyMat);
leftLeg.position.set(-0.38, -1.45, 0);
const rightLeg = new THREE.Mesh(legGeo, bodyMat);
rightLeg.position.set(0.38, -1.45, 0);
robot.add(leftLeg, rightLeg);

// Controls State
let autoRotate = true;
let rotateSpeed = 1.0;
let isWaving = false;
let isHovering = false;
let isDragging = false;
let prevMouse = { x: 0, y: 0 };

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

// Animation Loop
let clock = 0;
function animate() {
  requestAnimationFrame(animate);
  clock += 0.03;

  if (autoRotate && !isDragging) {
    robot.rotation.y += 0.01 * rotateSpeed;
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

  renderer.render(scene, camera);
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

// Voice Synthesis
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1.05;
  utter.pitch = 0.95;
  window.speechSynthesis.speak(utter);
}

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
  let reply = 'Interesting! Main NEXUS-9 hoon — aap mujhe "rotate", "wave", "hover", ya "reset" bol sakte hain, ya robotics ke baare mein pooch sakte hain.';

  if (q.includes('rotate')) {
    autoRotate = !autoRotate;
    reply = autoRotate ? 'Auto-rotation enabled.' : 'Auto-rotation paused.';
  } else if (q.includes('wave')) {
    isWaving = true;
    reply = 'Waving my right arm! Hello!';
  } else if (q.includes('hover') || q.includes('jump')) {
    isHovering = !isHovering;
    reply = isHovering ? 'Hover thrusters engaged!' : 'Hover thrusters disengaged.';
  } else if (q.includes('reset')) {
    robot.rotation.set(0, 0, 0);
    isWaving = false;
    isHovering = false;
    reply = 'All actuators reset to default pose.';
  } else if (q.includes('hello') || q.includes('hi') || q.includes('namaste')) {
    reply = 'Namaste! Welcome to NEXUS-9 Robotics. How can I assist you today?';
  }

  addMessage('NEXUS-9', reply, 'bot');
  speak(reply);
}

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
