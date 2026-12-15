/**
 * SURVIVAL STATS SYSTEM
 * Manages hunger, thirst, health, and their decay over time
 */

export class SurvivalStats {
    constructor() {
        this.stats = {
            health: 100,
            hunger: 100,
            thirst: 100,
            temperature: 50 // 0=cold, 100=hot
        };

        this.lastUpdate = performance.now();
        this.decayRates = {
            hunger: CONFIG?.hungerDecayRate || 0.1, // per second
            thirst: CONFIG?.thirstDecayRate || 0.15,
            temperature: 0.01
        };
    }

    update() {
        const now = performance.now();
        const deltaTime = (now - this.lastUpdate) / 1000;
        this.lastUpdate = now;

        // Hunger decay
        this.stats.hunger = Math.max(0, this.stats.hunger - this.decayRates.hunger * deltaTime);

        // Thirst decay
        this.stats.thirst = Math.max(0, this.stats.thirst - this.decayRates.thirst * deltaTime);

        // Temperature fluctuation (based on time of day, weather, etc.)
        this.stats.temperature = Math.max(0, Math.min(100,
            this.stats.temperature + (Math.random() - 0.5) * 0.5 * deltaTime));

        // Health regeneration only when well-fed and hydrated
        if (this.stats.hunger > 50 && this.stats.thirst > 50) {
            // Slow health regen when healthy conditions met
            this.stats.health = Math.min(100, this.stats.health + 0.01 * deltaTime);
        }
    }

    addResource(resource, amount) {
        switch (resource) {
            case 'food':
                this.stats.hunger = Math.min(100, this.stats.hunger + amount);
                break;
            case 'water':
                this.stats.thirst = Math.min(100, this.stats.thirst + amount);
                break;
            case 'healing':
                this.stats.health = Math.min(100, this.stats.health + amount);
                break;
        }
    }
}