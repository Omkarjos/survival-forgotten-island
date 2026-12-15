/**
 * PLAYER CONTROLLER (Phase 1)
 */
export class PlayerController {
    constructor(scene, camera) {
        this.camera = camera;
        this.velocity = new THREE.Vector3();
        this.keys = {};

        // Simple placeholder character
        this.mesh = new THREE.Mesh(
            new THREE.BoxGeometry(1, 2, 1),
            new THREE.MeshLambertMaterial({ color: 0xffdbac })
        );
        scene.add(this.mesh);

        window.addEventListener('keydown', (e) => this.keys[e.code] = true);
        window.addEventListener('keyup', (e) => this.keys[e.code] = false);
    }

    update(mobileDir = {x:0, z:0}) {
        const speed = this.keys['ShiftLeft'] ? 0.5 : 0.2;

        if (this.keys['KeyW'] || mobileDir.z < -0.1) this.velocity.z -= speed;
        if (this.keys['KeyS'] || mobileDir.z > 0.1) this.velocity.z += speed;
        if (this.keys['KeyA'] || mobileDir.x < -0.1) this.velocity.x -= speed;
        if (this.keys['KeyD'] || mobileDir.x > 0.1) this.velocity.x += speed;

        this.mesh.position.add(this.velocity);
        this.velocity.multiplyScalar(0.8); // Friction

        // Camera follow
        this.camera.position.set(
            this.mesh.position.x,
            this.mesh.position.y + 5,
            this.mesh.position.z + 10
        );
        this.camera.lookAt(this.mesh.position);
    }
}
