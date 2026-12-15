/**
 * SURVIVAL STATS SYSTEM (Phase 2)
 * Manages player survival metrics and state.
 */

export class SurvivalStats {
    constructor() {
        this.stats = {
            health: 100,
            hunger: 100,
            thirst: 100
        };

        // Decay rates (per second)
        this.decay = {
            hunger: 0.5,
            thirst: 0.8
        };

        this.lastUpdate = Date.now();
    }

    update() {
        const now = Date.now();
        const deltaTime = (now - this.lastUpdate) / 1000;
        this.lastUpdate = now;

        // Apply decay
        this.stats.hunger = Math.max(0, this.stats.hunger - this.decay.hunger * deltaTime);
        this.stats.thirst = Math.max(0, this.stats.thirst - this.decay.thirst * deltaTime);

        // Update UI Bars
        document.getElementById('health-fill').style.width = `${this.stats.health}%`;
        document.getElementById('hunger-fill').style.width = `${this.stats.hunger}%`;
        document.getElementById('thirst-fill').style.width = `${this.stats.thirst}%`;
    }

    addResource(type, amount) {
        // Simple restoration logic
        if (type === 'food') this.stats.hunger = Math.min(100, this.stats.hunger + amount);
        if (type === 'water') this.stats.thirst = Math.min(100, this.stats.thirst + amount);
    }
}
