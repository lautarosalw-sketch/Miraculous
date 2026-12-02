import * as THREE from 'three';
import './style.css';
import { createParis } from './world/ParisWorld.js';
import { Marinette } from './characters/Marinette.js';
import { CombatSystem } from './combat/CombatSystem.js';
import { StorySystem } from './story/StorySystem.js';
import { createHUD } from './ui/HUD.js';

const app = document.querySelector('#app');

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  60,
  innerWidth / innerHeight,
  0.1,
  200
);

camera.position.set(0, 4, 7);

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));

app.appendChild(renderer.domElement);

createParis(scene);

const marinette = new Marinette();
scene.add(marinette.group);

marinette.group.position.set(0, 0, 0);

const hud = createHUD();
const combat = new CombatSystem();
const story = new StorySystem(hud);

story.start();

const keys = {};

addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
});

addEventListener('keyup', e => {
  keys[e.key.toLowerCase()] = false;
});

hud.root.querySelector('.transform').onclick = () => {
  marinette.transform();
};

hud.root.querySelector('.attack').onclick = () => {
  combat.attack();
};

hud.root.querySelector('.special').onclick = () => {
  hud.show('¡Poder especial activado!');
};

hud.root.querySelector('.dodge').onclick = () => {
  hud.show('¡Esquiva!');
};

let last = performance.now();

function loop(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;

  combat.update(dt);

  const speed = 3 * dt;

    if (keys.w || keys.arrowup) {
    marinette.group.position.z -= speed;
  }

  if (keys.s || keys.arrowdown) {
    marinette.group.position.z += speed;
  }

  if (keys.a || keys.arrowleft) {
    marinette.group.position.x -= speed;
  }

  if (keys.d || keys.arrowright) {
    marinette.group.position.x += speed;
  }

  camera.position.x +=
    (marinette.group.position.x - camera.position.x) * 0.08;

  camera.position.z +=
    (marinette.group.position.z + 7 - camera.position.z) * 0.08;

  camera.lookAt(
    marinette.group.position.x,
    1,
    marinette.group.position.z
  );

  renderer.render(scene, camera);

  requestAnimationFrame(loop);
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

requestAnimationFrame(loop);
    
