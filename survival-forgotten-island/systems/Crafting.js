/**
 * CRAFTING SYSTEM
 * Recipe-based crafting with resource requirements
 */

export class Crafting {
    constructor(inventory) {
        this.inventory = inventory;
        this.recipes = {
            'axe': {
                name: 'Stone Axe',
                ingredients: { wood: 3, stone: 2 },
                unlocked: false
            },
            'campfire': {
                name: 'Campfire',
                ingredients: { wood: 5, stone: 3 },
                unlocked: false
            },
            'shelter': {
                name: 'Lean-to Shelter',
                ingredients: { wood: 10, leaf: 4 },
                unlocked: false
            }
        };

        this._checkUnlocks();
    }

    _checkUnlocks() {
        // Auto-unlock recipes when player has required resources
        for (const [recipeName, recipe] of Object.entries(this.recipes)) {
            const canCraft = this._canCraft(recipe);
            recipe.unlocked = canCraft;
        }
    }

    _canCraft(recipe) {
        for (const [item, requiredAmount] of Object.entries(recipe.ingredients)) {
            if (!this.inventory.hasItem(item, requiredAmount)) {
                return false;
            }
        }
        return true;
    }

    craft(recipeName) {
        const recipe = this.recipes[recipeName];
        if (!recipe || !recipe.unlocked) {
            console.log(`Recipe ${recipeName} is not unlocked yet`);
            return false;
        }

        // Check if player has resources
        if (!this._canCraft(recipe)) {
            console.log(`Missing resources for ${recipe.name}`);
            return false;
        }

        // Remove resources
        for (const [item, amount] of Object.entries(recipe.ingredients)) {
            this.inventory.removeItem(item, amount);
        }

        // Add crafted item
        this.inventory.addItem(recipeName, 1);
        console.log(`Successfully crafted: ${recipe.name}`);

        // Unlock related recipes
        this._checkUnlocks();

        return true;
    }

    getAvailableRecipes() {
        return Object.entries(this.recipes)
            .filter(([_, recipe]) => recipe.unlocked)
            .map(([name, recipe]) => ({ name, recipe }));
    }
}