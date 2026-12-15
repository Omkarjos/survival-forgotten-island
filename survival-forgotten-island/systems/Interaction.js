/**
 * INTERACTION SYSTEM
 * Raycasting for resource collection and object interaction
 */

export class Interaction {
    constructor(scene, playerMesh, inventory) {
        this.scene = scene;
        this.playerMesh = playerMesh;
        this.inventory = inventory;
        this.raycaster = new THREE.Raycaster();
        this.interactableObjects = [];
        this.currentTarget = null;

        // Initialize interactable resources
        this.initResources();

        // UI reference
        this.promptElement = document.getElementById('interaction-prompt');
    }

    initResources() {
        // Find existing resource objects in the scene
        this.scene.traverse(obj => {
            if (obj.userData && obj.userData.type === 'resource') {
                this.interactableObjects.push(obj);
            }
        });
    }

    update() {
        // Raycast from player camera position
        if (!this.playerMesh) return;

        const playerPos = this.playerMesh.position;
        const direction = new THREE.Vector3(0, 0, -1); // Forward direction

        // Rotate direction based on player yaw
        // For simplicity, we'll check objects within reach distance
        const range = 3;

        this.raycaster.set(playerPos, direction);
        const intersects = this.raycaster.intersectObjects(this.interactableObjects, true);

        if (intersects.length > 0) {
            const closest = intersects[0].object;
            this.currentTarget = closest;

            // Show interaction prompt
            if (this.promptElement) {
                this.promptElement.textContent = 'Press [E] to Collect';
                this.promptElement.style.display = 'block';
            }

            // Highlight the object
            closest.material.emissive = new THREE.Color(0x333333);
        } else {
            this.currentTarget = null;
            if (this.promptElement) {
                this.promptElement.style.display = 'none';
            }
        }
    }

    collectResource(object) {
        if (!object.userData || !object.userData.type) return;

        const type = object.userData.type;
        let amount = 1;

        // Different resources give different amounts
        if (type === 'wood') amount = 1;
        if (type === 'stone') amount = 1;

        // Add to inventory
        this.inventory.addItem(type, amount);

        // Remove from scene
        if (object.parent) {
            object.parent.remove(object);
        }

        // Hide prompt
        if (this.promptElement) {
            this.promptElement.style.display = 'none';
        }

        // Play collection sound (placeholder)
        console.log(`Collected ${amount}x ${type}`);
    }
}