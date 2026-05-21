import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161/build/three.module.js';

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b0b0f, 0.12);

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 7);

const renderer = new THREE.WebGLRenderer({ antialias: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
renderer.domElement.style.filter = 'contrast(1.15) saturate(0.7) brightness(0.9)';
document.body.appendChild(renderer.domElement);

const hudHint = document.getElementById('hint');
const hudBattery = document.getElementById('battery');
const hudStatus = document.getElementById('status');
const overlay = document.getElementById('overlay');

const player = {
  velocity: new THREE.Vector3(),
  direction: new THREE.Vector3(),
  speed: 3,
  battery: 100,
  flashlightOn: true,
  hasCassette: false,
  saved: false,
  heartbeat: 0,
};

const keyState = {};
let pointerLocked = false;
let yaw = Math.PI;

// Lighting
const ambient = new THREE.AmbientLight(0x515161, 0.4);
scene.add(ambient);

const moon = new THREE.DirectionalLight(0x8899ff, 0.3);
moon.position.set(5, 10, -4);
scene.add(moon);

const flashlight = new THREE.SpotLight(0xeae8d4, 1.6, 18, 0.4, 0.45, 2);
flashlight.position.set(0, 1.5, 0);
scene.add(flashlight);
scene.add(flashlight.target);

// Retro floor / station lot
const floorGeo = new THREE.PlaneGeometry(40, 40, 8, 8);
const floorMat = new THREE.MeshLambertMaterial({ color: 0x191a1f });
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// Bus station block
const station = new THREE.Mesh(
  new THREE.BoxGeometry(8, 3.6, 4),
  new THREE.MeshLambertMaterial({ color: 0x2a2b31 })
);
station.position.set(0, 1.8, -2);
scene.add(station);

const stationDoor = new THREE.Mesh(
  new THREE.BoxGeometry(1.4, 2.2, 0.1),
  new THREE.MeshLambertMaterial({ color: 0x101115 })
);
stationDoor.position.set(0, 1.2, 0.08);
station.add(stationDoor);

// Cassette pickup
const cassette = new THREE.Mesh(
  new THREE.BoxGeometry(0.25, 0.12, 0.2),
  new THREE.MeshLambertMaterial({ color: 0x4d2c2f })
);
cassette.position.set(-2, 0.2, -1);
scene.add(cassette);

// Payphone save point
const payphone = new THREE.Group();
const booth = new THREE.Mesh(
  new THREE.BoxGeometry(0.8, 2.6, 0.8),
  new THREE.MeshLambertMaterial({ color: 0x38353d })
);
booth.position.y = 1.3;
payphone.add(booth);
const indicator = new THREE.Mesh(
  new THREE.SphereGeometry(0.09, 8, 8),
  new THREE.MeshBasicMaterial({ color: 0x4d1313 })
);
indicator.position.set(0, 2.35, 0.41);
payphone.add(indicator);
payphone.position.set(4.8, 0, 3.6);
scene.add(payphone);

// Watcher enemy silhouette
const watcher = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.28, 1.5, 3, 6),
  new THREE.MeshLambertMaterial({ color: 0x030303 })
);
watcher.position.set(-6, 1, -10);
scene.add(watcher);

// Atmospheric props
for (let i = 0; i < 24; i++) {
  const p = new THREE.Mesh(
    new THREE.BoxGeometry(0.4 + Math.random() * 1.4, 0.4 + Math.random() * 2.2, 0.4 + Math.random() * 1.4),
    new THREE.MeshLambertMaterial({ color: 0x22242a })
  );
  p.position.set((Math.random() - 0.5) * 34, p.scale.y * 0.8, (Math.random() - 0.5) * 34 - 2);
  scene.add(p);
}

function setOverlay(text, seconds = 1.8) {
  overlay.textContent = text;
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('hidden'), seconds * 1000);
}

function interact() {
  const atCassette = camera.position.distanceTo(cassette.position) < 1.4;
  if (!player.hasCassette && atCassette) {
    player.hasCassette = true;
    scene.remove(cassette);
    hudHint.textContent = 'Cassette found. Reach the payphone and press E to save.';
    setOverlay('ITEM ACQUIRED\nMILES — PLAY ME', 2.2);
    return;
  }

  const atPayphone = camera.position.distanceTo(payphone.position) < 1.8;
  if (atPayphone && player.hasCassette && !player.saved) {
    player.saved = true;
    indicator.material.color.setHex(0x2e8d5b);
    hudHint.textContent = 'Save complete. Leave the lot... if it lets you.';
    setOverlay('SAVE COMPLETE\nCassette recorded', 2);
  }
}

function updateFlashlight(dt) {
  if (player.flashlightOn && player.battery > 0) {
    player.battery = Math.max(0, player.battery - dt * 2.8);
  }

  if (player.battery <= 0) {
    player.flashlightOn = false;
  }

  flashlight.intensity = player.flashlightOn ? 1.6 + Math.sin(performance.now() * 0.02) * 0.12 : 0;
  hudBattery.textContent = `Flashlight Battery: ${Math.floor(player.battery)}%`;
}

function updateWatcher(dt) {
  const dist = camera.position.distanceTo(watcher.position);

  if (dist < 8.5 && player.flashlightOn) {
    watcher.position.lerp(new THREE.Vector3(-12, 1, -14), dt * 0.75);
    player.heartbeat = Math.min(1, player.heartbeat + dt * 1.6);
  } else {
    const sway = Math.sin(performance.now() * 0.0012) * 0.5;
    watcher.position.x = -6 + sway;
    player.heartbeat = Math.max(0, player.heartbeat - dt * 0.6);
  }

  watcher.lookAt(camera.position.x, watcher.position.y, camera.position.z);

  hudStatus.textContent = player.heartbeat > 0.5 ? 'Status: Panicked heartbeat' : player.saved ? 'Status: Uncertain calm' : 'Status: Uneasy';
}

function updateMovement(dt) {
  const forward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const right = new THREE.Vector3(forward.z, 0, -forward.x);

  player.direction.set(0, 0, 0);
  if (keyState['KeyW'] || keyState['ArrowUp']) player.direction.add(forward);
  if (keyState['KeyS'] || keyState['ArrowDown']) player.direction.sub(forward);
  if (keyState['KeyA'] || keyState['ArrowLeft']) player.direction.sub(right);
  if (keyState['KeyD'] || keyState['ArrowRight']) player.direction.add(right);

  if (player.direction.lengthSq() > 0) {
    player.direction.normalize();
  }

  camera.position.addScaledVector(player.direction, player.speed * dt);
  camera.position.y = 1.6;

  camera.position.x = THREE.MathUtils.clamp(camera.position.x, -16, 16);
  camera.position.z = THREE.MathUtils.clamp(camera.position.z, -18, 16);

  camera.rotation.set(0, yaw, 0);
  flashlight.position.copy(camera.position);
  flashlight.target.position.copy(camera.position).add(forward);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener('keydown', (e) => {
  keyState[e.code] = true;
  if (e.code === 'KeyF' && player.battery > 0) player.flashlightOn = !player.flashlightOn;
  if (e.code === 'KeyE') interact();
});

window.addEventListener('keyup', (e) => {
  keyState[e.code] = false;
});

window.addEventListener('click', () => {
  renderer.domElement.requestPointerLock();
});

document.addEventListener('pointerlockchange', () => {
  pointerLocked = document.pointerLockElement === renderer.domElement;
});

window.addEventListener('mousemove', (e) => {
  if (!pointerLocked) return;
  yaw -= e.movementX * 0.0025;
});

setOverlay('VOICEMAIL RECEIVED\n"Miles... come home."', 2.6);

let last = performance.now();
function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  updateMovement(dt);
  updateFlashlight(dt);
  updateWatcher(dt);

  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
