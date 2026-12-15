/**
 * CRAFTING SYSTEM (Phase 3)
 */

export class Crafting {
    constructor(inventory) {
        this.inventory = inventory;
        this.recipes = {
            'axe': { wood: 3, stone: 2 },
            'campfire': { wood: 5, stone: 3 },
            'shelter': { wood: 10, leaves: 6 }
        };
    }

    canCraft(item) {
        const recipe = this.recipes[item];
        if (!recipe) return false;

        for (const [resource, amount] of Object.entries(recipe)) {
            if (!this.inventory.hasItem(resource, amount)) {
                return false;
            }
        }
        return true;
    }

    craft(item) {
        if (!this.canCraft(item)) return false;

        const recipe = this.recipes[item];
        for (const [resource, amount] of Object.entries(recipe)) {
            this.inventory.addItem(resource, -amount);
        }

        this.inventory.addItem(item, 1);
        console.log(`Crafted ${item}!`);
        return true;
    }
}
