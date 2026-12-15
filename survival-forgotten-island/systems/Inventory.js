/**
 * INVENTORY SYSTEM
 * Grid-based item storage with stack support
 */

export class Inventory {
    constructor() {
        this.slots = {}; // { 'item-name': count }
    }

    addItem(itemName, count = 1) {
        if (!this.slots[itemName]) {
            this.slots[itemName] = 0;
        }
        this.slots[itemName] = Math.min(99, this.slots[itemName] + count);
        console.log(`Added ${count}x ${itemName}. Total: ${this.slots[itemName]}`);
    }

    hasItem(itemName, count = 1) {
        return (this.slots[itemName] || 0) >= count;
    }

    removeItem(itemName, count = 1) {
        if (!this.slots[itemName]) return false;
        this.slots[itemName] = Math.max(0, this.slots[itemName] - count);
        if (this.slots[itemName] === 0) {
            delete this.slots[itemName];
        }
        return true;
    }

    getItemCount(itemName) {
        return this.slots[itemName] || 0;
    }

    getAllItems() {
        return this.slots;
    }
}