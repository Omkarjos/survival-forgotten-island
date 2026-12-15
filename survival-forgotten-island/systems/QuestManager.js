/**
 * QUEST MANAGER SYSTEM
 * Mission tracking and objective completion
 */

export class QuestManager {
    constructor() {
        this.quests = {
            'survival-1': {
                name: 'First Night',
                description: 'Survive your first night on the island',
                objectives: [
                    { id: 'collect-wood', text: 'Collect 5 wood', target: 5, current: 0, completed: false },
                    { id: 'collect-stone', text: 'Collect 3 stone', target: 3, current: 0, completed: false }
                ]
            },
            'survival-2': {
                name: 'Basic Shelter',
                description: 'Build a basic shelter before nightfall',
                objectives: [
                    { id: 'build-shelter', text: 'Build a shelter', target: 1, current: 0, completed: false }
                ]
            }
        };

        this.currentQuest = 'survival-1';
        this.updateUI();
    }

    updateUI() {
        const quest = this.quests[this.currentQuest];
        if (!quest) return;

        const objectivesHTML = quest.objectives
            .map(obj => {
                const progress = Math.min(obj.current, obj.target);
                const completed = obj.current >= obj.target;
                return `
                    <div style="margin: 5px 0;">
                        <span style="width: 20px; display: inline-block;">${completed ? '✓' : '❌'}</span>
                        <span style="margin-left: 5px;">${obj.text}</span>
                        <span style="font-size: 11px; color: #888;">(${progress}/${obj.target})</span>
                    </div>
                `;
            })
            .join('');

        const hudSection = document.getElementById('quest-objectives');
        if (hudSection) {
            hudSection.innerHTML = `
                <strong>${quest.name}</strong>: ${quest.description}<br>
                ${objectivesHTML}
            `;
        }
    }

    updateObjective(objectiveId, amount = 1) {
        const quest = this.quests[this.currentQuest];
        if (!quest) return;

        const objective = quest.objectives.find(o => o.id === objectiveId);
        if (!objective) return;

        objective.current = Math.min(objective.target, objective.current + amount);
        objective.completed = objective.current >= objective.target;

        // Check if all objectives are complete
        const allComplete = quest.objectives.every(o => o.completed);
        if (allComplete) {
            this.advanceQuest();
        }

        this.updateUI();
    }

    advanceQuest() {
        // Move to next quest
        const questKeys = Object.keys(this.quests);
        const currentIndex = questKeys.indexOf(this.currentQuest);

        if (currentIndex < questKeys.length - 1) {
            this.currentQuest = questKeys[currentIndex + 1];
            this.updateUI();
            console.log(`Advanced to quest: ${this.currentQuest}`);
        } else {
            console.log('All quests complete! Victory!');
        }
    }
}