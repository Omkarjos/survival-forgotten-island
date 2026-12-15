# SURVIVAL: THE FORGOTTEN ISLAND 🌴

A fully interactive, cinematic 3D open-world survival browser game built using **HTML5**, **CSS3**, **Vanilla JavaScript (ES6 Modules)**, and **Three.js**.

---

## 🎮 Game Features

- **Cinematic 3D Island Environment**: Procedurally generated tropical island complete with beaches, grassy dunes, trees, and ocean water plane rendered via Three.js WebGL.
- **Dynamic Day/Night Cycle & Weather**: Continuous sun rotation, changing atmospheric fog, and toggleable rain particle storms (`R` key).
- **Survival Mechanics**: Real-time decaying **Hunger** and **Thirst** vitals displayed on professional HUD bars.
- **Resource Collection & Interaction**: Proximity-based raycasting allowing players to walk up to wood and stone resources and collect them with `E`.
- **Crafting & Building Systems**: Craft tools and structures (`C` key for crafting axe, `B` key for campfire placement).
- **Wildlife AI**: Wandering deer entities that intelligently flee when the player approaches.
- **Quest & Mission System**: Real-time HUD mission tracker and objective checklists.
- **Save & Load Persistence**: Save and restore your player position, stats, and inventory using browser `localStorage` (`S` to save, `L` to load).
- **Cross-Platform Controls**: Full desktop keyboard/mouse support + responsive touch joystick controls for mobile screens.
- **Web Audio API Sound Synthesizer**: Procedural audio feedback for resource collection and crafting.

---

## 🚀 How to Run Locally

Because ES6 modules are used (`type="module"`), modern browsers require running the project through a local web server (to avoid CORS file restrictions).

1. **Option A (VS Code)**: Open the `survival-forgotten-island` folder in VS Code, right-click `index.html`, and select **"Open with Live Server"**.
2. **Option B (Python)**: Open your terminal in the project directory and run:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

---

## ⌨️ Controls

| Action | Desktop | Mobile |
| :--- | :--- | :--- |
| **Move** | `W`, `A`, `S`, `D` | Virtual Joystick (Bottom Left) |
| **Sprint** | `Hold Shift` | - |
| **Collect Resource** | `E` (when near wood/stone) | Action Button |
| **Craft Axe** | `C` | - |
| **Place Campfire** | `B` | - |
| **Toggle Rain** | `R` | - |
| **Save Game** | `S` | - |
| **Load Game** | `L` | - |

---

## 🛠️ Project Architecture

```text
survival-forgotten-island/
├── index.html
├── README.md
├── src/
│   ├── main.js
│   ├── game.js
│   ├── player/
│   │   ├── PlayerController.js
│   │   └── SurvivalStats.js
│   ├── world/
│   │   ├── Island.js
│   │   ├── Weather.js
│   │   └── DayNightCycle.js
│   ├── systems/
│   │   ├── Inventory.js
│   │   ├── Crafting.js
│   │   ├── Building.js
│   │   ├── Interaction.js
│   │   ├── QuestManager.js
│   │   ├── WildlifeAI.js
│   │   ├── AudioManager.js
│   │   └── SaveManager.js
│   └── utils/
│       └── MobileControls.js
└── styles/
    ├── main.css
    ├── menu.css
    └── mobile.css
```

---

## 📄 License
MIT License. Created as a professional AAA-style browser game portfolio project.
