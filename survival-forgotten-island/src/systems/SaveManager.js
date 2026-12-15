/**
 * SAVE MANAGER (Phase 5)
 * Handles persistence for player state and environment builds.
 */

export class SaveManager {
    constructor(player, inventory, stats) {
        this.player = player;
        this.inventory = inventory;
        this.stats = stats;
    }

    save() {
        const data = {
            playerPos: this.player.mesh.position.toArray(),
            inventory: this.inventory.items,
            stats: this.stats.stats,
            timestamp: Date.now()
        };
        localStorage.setItem('survival_save', JSON.stringify(data));
        alert("Game Saved!");
    }

    load() {
        const saved = localStorage.getItem('survival_save');
        if (!saved) return;
        const data = JSON.parse(saved);

        this.player.mesh.position.fromArray(data.playerPos);
        this.inventory.items = data.inventory;
        this.stats.stats = data.stats;
        alert("Game Loaded!");
    }
}
