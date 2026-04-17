function addEggReal() {

    if (typeof scene === "undefined") return;

    let egg =
        new THREE.Mesh(

            new THREE.SphereGeometry(0.5, 32, 32),

            new THREE.MeshStandardMaterial({
                color: 0xffffcc
            })

        );

    egg.position.set(-2, 4, 0);

    scene.add(egg);

    function dropEgg() {

        requestAnimationFrame(dropEgg);

        egg.position.y -= 0.05;

        if (egg.position.y <= 1) {

            scene.remove(egg);

        }

    }

    dropEgg();

}
