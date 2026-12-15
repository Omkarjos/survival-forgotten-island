/**
 * QUEST / MISSION MANAGER (Phase 3)
 */

export class QuestManager {
    constructor(inventory) {
        this.inventory = inventory;
        this.currentMission = 'MISSION 1: THE CRASH & FIRST RESOURCES';
        this.objectives = [
            { text: 'Collect 5 Wood', target: 'wood', count: 5, completed: false },
            { text: 'Collect 3 Stone', target: 'stone', count: 3, completed: false }
        ];

        this.createHUD();
    }

    createHUD() {
        const hudTop = document.querySelector('.hud-top-left');
        this.questDiv = document.createElement('div');
        this.questDiv.style.marginTop = '15px';
        this.questDiv.style.borderTop = '1px solid rgba(255,255,255,0.1)';
        this.questDiv.style.paddingTop = '10px';
        this.questDiv.innerHTML = `<strong>${this.currentMission}</strong><br><ul id='obj-list' style='padding-left:15px; font-size:0.85rem; color:#a0aec0;'></ul>`;
        hudTop.appendChild(this.questDiv);
        this.updateHUD();
    }

    updateHUD() {
        const list = document.getElementById('obj-list');
        list.innerHTML = '';
        this.objectives.forEach(obj => {
            const current = this.inventory.items[obj.target] || 0;
            const status = current >= obj.count ? '✅' : '❌';
            const li = document.createElement('li');
            li.textContent = `${obj.text} (${Math.min(current, obj.count)}/${obj.count}) ${status}`;
            list.appendChild(li);
        });
    }

    update() {
        this.updateHUD();
    }
}
