/**
 * DAY/NIGHT CYCLE & ATMOSPHERIC EFFECTS (Phase 4)
 */

export class DayNightCycle {
    constructor(scene, weatherSystem) {
        this.scene = scene;
        this.weather = weatherSystem;
        this.timeOfDay = 0.3; // 0 to 1 (0.3 = Day, 0.8 = Night)
        this.daySpeed = 0.0005;

        // Add fog based on time
        this.initFog();
    }

    initFog() {
        // Dynamic fog based on time of day
        this.scene.fog = new THREE.FogExp2(0x87ceeb, 0.02); // Day fog
        this.scene.fogExp2 = this.scene.fog;
    }

    update() {
        // Progress Day/Night Cycle
        this.timeOfDay += this.daySpeed;
        if (this.timeOfDay > 1) this.timeOfDay = 0;

        // Adjust fog based on time
        if (this.timeOfDay > 0.25 && this.timeOfDay < 0.75) {
            // Day
            this.scene.fogExp2.color.setHex(0x87ceeb);
            this.scene.fogExp2.density = 0.01;
        } else {
            // Night
            this.scene.fogExp2.color.setHex(0x050510);
            this.scene.fogExp2.density = 0.05;
        }

        // Update weather system
        this.weather.update();
    }
}
