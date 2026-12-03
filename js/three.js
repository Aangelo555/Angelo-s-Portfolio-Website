import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.getElementById('three-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(600, 500, false);
renderer.setPixelRatio(window.devicePixelRatio);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 600/500, 0.1, 100);
camera.position.set(0, 2, 4);

const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 2);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

const controls = new OrbitControls(camera, canvas);
controls.enableZoom = false;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.7;

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/');

const loader = new GLTFLoader();
loader.setDRACOLoader(dracoLoader);
// ----- Loading screen -----
// shows how much of the model has downloaded, then fades out
const modelLoader = document.getElementById('model-loader');
const loaderPercent = document.getElementById('loader-percent');
const loaderFill = document.getElementById('loader-fill');

function showProgress(xhr) {
    // some servers don't send the file size, so just show the moving bar instead
    if (!xhr.lengthComputable) {
        modelLoader.classList.add('no-size');
        return;
    }
    const percent = Math.round((xhr.loaded / xhr.total) * 100);
    loaderPercent.textContent = percent + '%';
    loaderFill.style.width = percent + '%';
}

function showError() {
    modelLoader.classList.add('error');
    modelLoader.querySelector('.loader-label').textContent = "Couldn't load the 3D model";
}

loader.load('./models/gaming_desktop_pc.glb', (gltf) => {
    gltf.scene.scale.set(0.25, 0.25, 0.25);
    gltf.scene.position.set(0.3, -0.1, 0);
    gltf.scene.rotation.set(0, 11, 0);
    scene.add(gltf.scene);

    loaderPercent.textContent = '100%';
    loaderFill.style.width = '100%';
    modelLoader.classList.add('done');
}, showProgress, showError);

// time since last frame, so it spins the same speed on any screen
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    controls.update(clock.getDelta());
    renderer.render(scene, camera);
}
animate();