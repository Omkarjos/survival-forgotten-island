/**
 * WEATHER & DAY/NIGHT CYCLE SYSTEM (Phase 4)
 */

export class WeatherSystem {
    constructor(scene) {
        this.scene = scene;
        this.timeOfDay = 0.3; // 0 to 1 (0.3 = Day, 0.8 = Night)
        this.daySpeed = 0.0005;

        // Create Sun light
        this.sun = new THREE.DirectionalLight(0xffffff, 1.0);
        this.sun.position.set(0, 50, 50);
        this.scene.add(this.sun);

        // Ambient night/day light
        this.ambient = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(this.ambient);

        // Rain particles
        this.isRaining = false;
        this.initRain();
    }

    initRain() {
        const rainGeo = new THREE.BufferGeometry();
        const rainCount = 1000;
        const positions = [];

        for (let i = 0; i < rainCount; i++) {
            positions.push(
                Math.random() * 200 - 100,
                Math.random() * 50,
                Math.random() * 200 - 100
            );
        }

        rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        const rainMat = new THREE.PointsMaterial({
            color: 0xaaaaaa,
            size: 0.4,
            transparent: true,
            opacity: 0.6
        });

        this.rainParticles = new THREE.Points(rainGeo, rainMat);
        this.rainParticles.visible = false;
        this.scene.add(this.rainParticles);
    }

    toggleRain() {
        this.isRaining = !this.isRaining;
        this.rainParticles.visible = this.isRaining;
    }

    update() {
        // Progress Day/Night Cycle
        this.timeOfDay += this.daySpeed;
        if (this.timeOfDay > 1) this.timeOfDay = 0;

        // Calculate sun angle and sky color
        const sunAngle = this.timeOfDay * Math.PI * 2;
        this.sun.position.x = Math.cos(sunAngle) * 100;
        this.sun.position.y = Math.sin(sunAngle) * 100;

        if (this.timeOfDay > 0.25 && this.timeOfDay < 0.75) {
            // Day
            this.scene.background.setHex(0x87ceeb);
            this.scene.fog.color.setHex(0x87ceeb);
            this.sun.intensity = 1.0;
        } else {
            // Night
            this.scene.background.setHex(0x050510);
            this.scene.fog.color.setHex(0x050510);
            this.sun.intensity = 0.1;
        }

        // Animate Rain if active
        if (this.isRaining) {
            const positions = this.rainParticles.geometry.attributes.position.array;
            for (let i = 1; i < positions.length; i += 3) {
                positions[i] -= 1.5;
                if (positions[i] < 0) positions[i] = 50;
            }
            this.rainParticles.geometry.attributes.position.needsUpdate = true;
        }
    }
}
