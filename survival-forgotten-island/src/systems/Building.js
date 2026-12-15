/**
 * BUILDING SYSTEM (Phase 3)
 */

export class Building {
    constructor(scene, inventory) {
        this.scene = scene;
        this.inventory = inventory;
    }

    placeStructure(type, position) {
        if (!this.inventory.hasItem(type, 1)) {
            console.log(`Cannot build ${type}: Not in inventory!`);
            return false;
        }

        // Build structure mesh
        let geometry, material, color;
        if (type === 'campfire') {
            geometry = new THREE.CylinderGeometry(0.8, 0.8, 0.3, 8);
            color = 0xff4500;
        } else if (type === 'shelter') {
            geometry = new THREE.ConeGeometry(2, 3, 4);
            color = 0x8b4513;
        } else {
            return false;
        }

        material = new THREE.MeshLambertMaterial({ color: color });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.copy(position);
        mesh.position.y += 0.5;

        this.scene.add(mesh);
        console.log(`Successfully built ${type} at position:`, position);
        return true;
    }
}
