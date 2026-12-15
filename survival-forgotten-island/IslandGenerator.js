/**
 * ISLAND GENERATOR
 * Creates the tropical island environment with interactive resources
 */

export class IslandGenerator {
    constructor(scene, renderer) {
        this.scene = scene;
        this.renderer = renderer;
        this.generateIsland();
    }

    generateIsland() {
        // === GROUND PLANE ===
        const groundGeo = new THREE.PlaneGeometry(CONFIG.islandSize, CONFIG.islandSize, 100, 100);
        const groundMat = new THREE.MeshStandardMaterial({
            color: 0x2e8b57,
            roughness: 0.8,
            side: THREE.DoubleSide
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // === BEACH AREA ===
        const beachGeo = new THREE.PlaneGeometry(100, 40, 50, 50);
        const beachMat = new THREE.MeshStandardMaterial({ color: 0xf5e1a4, roughness: 0.9 });
        const beach = new THREE.Mesh(beachGeo, beachMat);
        beach.rotation.x = -Math.PI / 2;
        beach.position.y = 0.01;
        beach.position.z = -50;
        beach.receiveShadow = true;
        this.scene.add(beach);

        // === PALM TREES ===
        for (let i = 0; i < 20; i++) {
            const x = (Math.random() - 0.5) * 80;
            const z = (Math.random() - 0.5) * 80;
            this.createPalmTree(x, z);
        }

        // === FOREST AREA ===
        const treeCount = 40;
        for (let i = 0; i < treeCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 30 + Math.random() * 50;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            this.createTree(x, z);
        }

        // === MOUNTAINS ===
        const mountainCount = 8;
        for (let i = 0; i < mountainCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 70 + Math.random() * 50;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            const height = 15 + Math.random() * 25;
            this.createMountain(x, z, height);
        }

        // === CRASHED AIRCRAFT ===
        this.createAircraftCrash(-20, -15);

        // === RESOURCE NODES ===
        this.placeResources();

        // === OCEAN ===
        const oceanGeo = new THREE.PlaneGeometry(CONFIG.islandSize * 1.5, CONFIG.islandSize * 1.5, 100, 100);
        const oceanMat = new THREE.MeshStandardMaterial({
            color: 0x1a1a40,
            roughness: 0.3,
            transmission: 0.8
        });
        const ocean = new THREE.Mesh(oceanGeo, oceanMat);
        ocean.rotation.x = -Math.PI / 2;
        ocean.position.y = -0.1;
        ocean.receiveShadow = true;
        this.scene.add(ocean);
    }

    createPalmTree(x, z) {
        // Trunk
        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.2, 0.3, 8, 12),
            new THREE.MeshStandardMaterial({ color: 0x8b4513 })
        );
        trunk.position.set(x, 4, z);
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        this.scene.add(trunk);

        // Leaves
        const leaves = new THREE.Mesh(
            new THREE.SphereGeometry(3, 16, 16),
            new THREE.MeshStandardMaterial({ color: 0x2e8b57 })
        );
        leaves.position.set(x, 8, z);
        leaves.castShadow = true;
        leaves.receiveShadow = true;
        this.scene.add(leaves);
    }

    createTree(x, z) {
        // Trunk
        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.3, 0.5, 15, 12),
            new THREE.MeshStandardMaterial({ color: 0x2c3e50 })
        );
        trunk.position.set(x, 7.5, z);
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        this.scene.add(trunk);

        // Foliage
        const leaves = new THREE.Mesh(
            new THREE.SphereGeometry(5, 32, 32),
            new THREE.MeshStandardMaterial({ color: 0x2e8b57 })
        );
        leaves.position.set(x, 16, z);
        leaves.castShadow = true;
        leaves.receiveShadow = true;
        this.scene.add(leaves);

        // Small bushes
        for (let i = 0; i < 2; i++) {
            const bushAngle = Math.random() * Math.PI * 2;
            const bushDist = 2 + Math.random() * 3;
            const bx = x + Math.cos(bushAngle) * bushDist;
            const bz = z + Math.sin(bushAngle) * bushDist;
            const bush = new THREE.Mesh(
                new THREE.SphereGeometry(2, 16, 16),
                new THREE.MeshStandardMaterial({ color: 0x3cb371 })
            );
            bush.position.set(bx, 3, bz);
            bush.castShadow = true;
            bush.receiveShadow = true;
            this.scene.add(bush);
        }
    }

    createMountain(x, z, height) {
        const mountain = new THREE.Mesh(
            new THREE.PlaneGeometry(height * 2, height, 32, 32),
            new THREE.MeshStandardMaterial({ color: 0x708090, roughness: 0.7 })
        );
        mountain.position.set(x, height / 2, z);
        mountain.rotation.x = Math.PI / 2 + Math.random() * 0.3;
        mountain.castShadow = true;
        mountain.receiveShadow = true;
        this.scene.add(mountain);
    }

    createAircraftCrash(x, z) {
        // Main wreckage
        const plane = new THREE.Mesh(
            new THREE.BoxGeometry(15, 8, 10),
            new THREE.MeshStandardMaterial({ color: 0x7f8c8d, roughness: 0.6 })
        );
        plane.position.set(x, 4, z);
        plane.rotation.z = 0.3;
        plane.castShadow = true;
        plane.receiveShadow = true;
        this.scene.add(plane);

        // Debris field
        for (let i = 0; i < 20; i++) {
            const debris = new THREE.Mesh(
                new THREE.BoxGeometry(2, 1, 3),
                new THREE.MeshStandardMaterial({ color: 0x8c6e56, roughness: 0.8 })
            );
            debris.position.set(
                x + (Math.random() - 0.5) * 15,
                1 + Math.random() * 5,
                z + (Math.random() - 0.5) * 10
            );
            debris.rotation.z = Math.random() * Math.PI;
            debris.castShadow = true;
            debris.receiveShadow = true;
            this.scene.add(debris);
        }
    }

    placeResources() {
        const resourceTypes = ['wood', 'stone'];
        const nodeCount = 30;

        for (let i = 0; i < nodeCount; i++) {
            const x = (Math.random() - 0.5) * 90;
            const z = (Math.random() - 0.5) * 90;
            const type = resourceTypes[Math.floor(Math.random() * resourceTypes.length)];

            let mesh;
            let size;

            if (type === 'wood') {
                // Wood log
                mesh = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.8, 0.5, 4, 12),
                    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
                );
                size = 1;
            } else {
                // Stone
                mesh = new THREE.Mesh(
                    new THREE.SphereGeometry(1.5, 32, 32),
                    new THREE.MeshStandardMaterial({ color: 0x708090 })
                );
                size = 1.5;
            }

            mesh.position.set(x, size / 2, z);
            mesh.userData = { type: type, collectible: true };
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            this.scene.add(mesh);
        }
    }
}