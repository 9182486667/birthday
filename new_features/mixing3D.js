// ===== BETTER LIGHTING =====

// Ambient Light
let ambientLight =
    new THREE.AmbientLight(
        0xffffff,
        0.6
    );

scene.add(ambientLight);


// Directional Light
let directionalLight =
    new THREE.DirectionalLight(
        0xffffff,
        1.3
    );

directionalLight.position.set(
    6,
    10,
    8
);

directionalLight.castShadow = true;

scene.add(directionalLight);


// Extra Soft Light
let fillLight =
    new THREE.DirectionalLight(
        0xffffff,
        0.4
    );

fillLight.position.set(
        -5,
        5,
        -5
);

scene.add(fillLight);
// ===== ADD ENVIRONMENT REFLECTION =====

let cubeLoader =
    new THREE.CubeTextureLoader();

let environmentMap =
    cubeLoader.load([
        "https://threejs.org/examples/textures/cube/Bridge2/posx.jpg",
        "https://threejs.org/examples/textures/cube/Bridge2/negx.jpg",
        "https://threejs.org/examples/textures/cube/Bridge2/posy.jpg",
        "https://threejs.org/examples/textures/cube/Bridge2/negy.jpg",
        "https://threejs.org/examples/textures/cube/Bridge2/posz.jpg",
        "https://threejs.org/examples/textures/cube/Bridge2/negz.jpg"
    ]);

scene.environment =
    environmentMap;

// Background color
scene.background =
    new THREE.Color(0xdedede);
