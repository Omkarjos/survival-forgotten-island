/**
 * THREE.JS GAME ENGINE - FINAL INTEGRATION
 */
import { Island } from './world/Island.js';
import { PlayerController } from './player/PlayerController.js';
import { SurvivalStats } from './player/SurvivalStats.js';
import { Inventory } from './systems/Inventory.js';
import { Interaction } from './systems/Interaction.js';
import { Crafting } from './systems/Crafting.js';
import { Building } from './systems/Building.js';
import { WildlifeAI } from './systems/WildlifeAI.js';
import { QuestManager } from './systems/QuestManager.js';
import { WeatherSystem } from './world/Weather.js';
import { DayNightCycle } from './world/DayNightCycle.js';
import { AudioManager } from './systems/AudioManager.js';
import { SaveManager } from './systems/SaveManager.js';
import { MobileControls } from './utils/MobileControls.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('webgl-canvas');
        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb);
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

        // Lights
        const ambient = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambient);
        const sun = new THREE.DirectionalLight(0xffffff, 0.8);
        sun.position.set(10, 20, 10);
        sun.castShadow = true;
        this.scene.add(sun);

        // Core
        this.island = new Island(this.scene);
        this.player = new PlayerController(this.scene, this.camera);
        this.stats = new SurvivalStats();
        this.inventory = new Inventory();
        this.interaction = new Interaction(this.scene, this.camera, this.player.mesh, this.inventory);
        this.crafting = new Crafting(this.inventory);
        this.building = new Building(this.scene, this.inventory);
        this.wildlife = new WildlifeAI(this.scene);
        this.questManager = new QuestManager(this.inventory);
        this.audio = new AudioManager();
        this.weather = new WeatherSystem(this.scene);
        this.dayNight = new DayNightCycle(this.scene, this.weather);

        // New Phase 5 Systems
        this.saveManager = new SaveManager(this.player, this.inventory, this.stats);
        this.mobile = new MobileControls();

        // Controls binding
        window.addEventListener('keydown', (e) => {
            if (e.code === 'KeyC') if (this.crafting.craft('axe')) this.audio.playCraft();
            if (e.code === 'KeyS') this.saveManager.save();
            if (e.code === 'KeyL') this.saveManager.load();
        });
    }

    start() {
        this.audio.init();
        document.getElementById('mobile-controls').classList.remove('hidden');
        this.loop();
    }

    loop() {
        requestAnimationFrame(() => this.loop());

        // Update loop
        this.player.update(this.mobile.dir); // Pass mobile joystick dir
        this.stats.update();
        this.interaction.update();
        this.wildlife.update(this.player.mesh.position);
        this.questManager.update();
        this.dayNight.update();

        this.renderer.render(this.scene, this.camera);
    }
}
