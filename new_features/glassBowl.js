// SAFE GLASS BOWL ADD

if (typeof scene !== "undefined") {

    let bowlGeometry =
        new THREE.SphereGeometry(
            3,
            64,
            64,
            0,
            Math.PI * 2,
            0,
            Math.PI / 2
        );
let bowlMaterial =
    new THREE.MeshPhysicalMaterial({

        color: 0xffffff,

        transparent: true,

        opacity: 0.18,

        transmission: 1,

        roughness: 0,

        metalness: 0,

        thickness: 1.2,

        clearcoat: 1,

        clearcoatRoughness: 0,

        reflectivity: 1,

        envMapIntensity: 1.5

    });
    let glassBowl =
        new THREE.Mesh(
            bowlGeometry,
            bowlMaterial
        );

    glassBowl.position.set(0, 0, 0);

    scene.add(glassBowl);
    glassBowl.castShadow = true;

    glassBowl.receiveShadow = true; 
}

