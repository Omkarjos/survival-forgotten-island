/**
 * WILDLIFE AI SYSTEM (Phase 3)
 */

export class WildlifeAI {
    constructor(scene) {
        this.scene = scene;
        this.animals = [];

        this.spawnDeer(5, 5);
        this.spawnDeer(-10, -15);
    }

    spawnDeer(x, z) {
        const geometry = new THREE.BoxGeometry(1.2, 1.2, 2.5);
        const material = new THREE.MeshLambertMaterial({ color: 0xd2b48c });
        const deer = new THREE.Mesh(geometry, material);
        deer.position.set(x, 0.6, z);

        this.scene.add(deer);
        this.animals.push({ mesh: deer, speed: 0.05, direction: 1, timer: 0 });
    }

    update(playerPosition) {
        for (const animal of this.animals) {
            // Simple wandering AI
            animal.timer++;
            if (animal.timer > 150) {
                animal.direction *= -1;
                animal.timer = 0;
            }
            animal.mesh.position.x += animal.speed * animal.direction;

            // Flee behavior if player is close
            const dist = animal.mesh.position.distanceTo(playerPosition);
            if (dist < 8) {
                // Run away from player
                if (animal.mesh.position.x > playerPosition.x) {
                    animal.mesh.position.x += 0.1;
                } else {
                    animal.mesh.position.x -= 0.1;
                }
            }
        }
    }
}
