/**
 * INVENTORY SYSTEM (Phase 2)
 */

export class Inventory {
    constructor() {
        this.items = {};
    }

    addItem(name, count = 1) {
        if (!this.items[name]) {
            this.items[name] = 0;
        }
        this.items[name] += count;
        console.log(`Added ${count}x ${name} to inventory. Total: ${this.items[name]}`);
    }

    hasItem(name, count = 1) {
        return (this.items[name] || 0) >= count;
    }
}
