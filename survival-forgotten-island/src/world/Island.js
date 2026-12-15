/**
 * PROCEDURAL ISLAND ENVIRONMENT (Phase 1)
 */
export class Island {
    constructor(scene) {
        // Ground Plane
        const geometry = new THREE.PlaneGeometry(200, 200, 50, 50);
        const material = new THREE.MeshLambertMaterial({ color: 0x4a7c2a });
        const ground = new THREE.Mesh(geometry, material);
        ground.rotation.x = -Math.PI / 2;
        scene.add(ground);

        // Water
        const waterGeo = new THREE.PlaneGeometry(500, 500);
        const waterMat = new THREE.MeshLambertMaterial({ color: 0x1e90ff, transparent: true, opacity: 0.8 });
        const water = new THREE.Mesh(waterGeo, waterMat);
        water.rotation.x = -Math.PI / 2;
        water.position.y = -0.5;
        scene.add(water);

        // Some simple trees as placeholder geometry
        for (let i = 0; i < 20; i++) {
            this.addTree(scene, Math.random() * 100 - 50, Math.random() * 100 - 50);
        }
    }

    addTree(scene, x, z) {
        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.5, 0.5, 5),
            new THREE.MeshLambertMaterial({ color: 0x4b3621 })
        );
        trunk.position.set(x, 2.5, z);
        scene.add(trunk);

        const leaves = new THREE.Mesh(
            new THREE.ConeGeometry(3, 4),
            new THREE.MeshLambertMaterial({ color: 0x228b22 })
        );
        leaves.position.set(x, 6, z);
        scene.add(leaves);
    }
}
