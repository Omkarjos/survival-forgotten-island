/**
 * INTERACTION & RAYCASTING SYSTEM (Phase 2)
 */

export class Interaction {
    constructor(scene, camera, playerMesh, inventory) {
        this.scene = scene;
        this.camera = camera;
        this.playerMesh = playerMesh;
        this.inventory = inventory;

        this.raycaster = new THREE.Raycaster();
        this.interactiveObjects = [];
        this.promptElement = document.getElementById('interaction-prompt');

        this.initResources();
        this.bindEvents();
    }

    initResources() {
        // Spawn collectible wood and stone primitives on the island
        for (let i = 0; i < 15; i++) {
            this.spawnCollectible('wood', 0x8b4513, Math.random() * 80 - 40, Math.random() * 80 - 40);
            this.spawnCollectible('stone', 0x808080, Math.random() * 80 - 40, Math.random() * 80 - 40);
        }
    }

    spawnCollectible(type, color, x, z) {
        const geometry = new THREE.DodecahedronGeometry(0.6);
        const material = new THREE.MeshLambertMaterial({ color: color });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, 0.6, z);
        mesh.userData = { type: type, isInteractable: true };

        this.scene.add(mesh);
        this.interactiveObjects.push(mesh);
    }

    bindEvents() {
        window.addEventListener('keydown', (e) => {
            if (e.code === 'KeyE' && this.currentTarget) {
                this.collectResource(this.currentTarget);
            }
        });
    }

    collectResource(mesh) {
        const type = mesh.userData.type;
        this.inventory.addItem(type, 1);

        // Remove mesh from scene and array
        this.scene.remove(mesh);
        this.interactiveObjects = this.interactiveObjects.filter(obj => obj !== mesh);
        this.promptElement.classList.add('hidden');
        this.currentTarget = null;
    }

    update() {
        // Raycast from player center to check nearby interactables
        this.currentTarget = null;
        let minDistance = 3.5; // Collection radius

        for (const obj of this.interactiveObjects) {
            const dist = this.playerMesh.position.distanceTo(obj.position);
            if (dist < minDistance) {
                this.currentTarget = obj;
                this.promptElement.textContent = `Press [E] to Collect ${obj.userData.type.toUpperCase()}`;
                this.promptElement.classList.remove('hidden');
                return;
            }
        }

        this.promptElement.classList.add('hidden');
    }
}
