import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


// ======================
// Cena
// ======================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0xcccccc);


// ======================
// Câmera
// ======================

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 1, 5);


// ======================
// Renderer
// ======================

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.shadowMap.enabled = true;

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

document.body.appendChild(
  renderer.domElement
);


// ======================
// Luz ambiente
// ======================

const ambientLight =
  new THREE.AmbientLight(0xffffff, 2);

scene.add(ambientLight);


// ======================
// Luz direcional
// ======================

const directionalLight =
  new THREE.DirectionalLight(0xffffff, 2);

directionalLight.position.set(5, 10, 5);

directionalLight.castShadow = true;

scene.add(directionalLight);


// ======================
// OrbitControls
// ======================

const controls = new OrbitControls(
  camera,
  renderer.domElement
);

controls.enableDamping = true;


// ======================
// Loader GLB
// ======================

const loader = new GLTFLoader();

loader.load(

  './models/modelo.glb',

  function (gltf) {

    console.log('Modelo carregado!');

    const model = gltf.scene;

    model.scale.set(1, 1, 1);

    scene.add(model);
  },

  undefined,

  function (error) {

    console.error(error);
  }
);


// ======================
// Resize
// ======================

window.addEventListener(
  'resize',
  () => {

    camera.aspect =
      window.innerWidth /
      window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
  }
);


// ======================
// Loop
// ======================

function animate() {

  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
}

animate();