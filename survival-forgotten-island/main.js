/**
 * SURVIVAL: THE FORGOTTEN ISLAND - Complete Game
 * Phase 2: Survival mechanics, crafting, building, and wildlife
 */

import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { PointerLockControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/PointerLockControls.js';
import { EffectComposer } from 'https://unpkg.com/three@0.160.0/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'https://unpkg.com/three@0.160.0/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'https://unpkg.com/three@0.160.0/examples/jsm/postprocessing/UnrealBloomPass.js';

import { SurvivalStats } from './systems/SurvivalStats.js';
import { Inventory } from './systems/Inventory.js';
import { Interaction } from './systems/Interaction.js';
import { Crafting } from './systems/Crafting.js';
import { QuestManager } from './systems/QuestManager.js';
import { IslandGenerator } from './IslandGenerator.js';

// Game configuration
const CONFIG = {
    islandSize: 200,
    dayCycle: 20000,
    walkSpeed: 5.0,
    sprintSpeed: 8.0,
    jumpSpeed: 5.0,
    hungerDecayRate: 0.1, // per second
    thirstDecayRate: 0.15
};

// Initialize the game
function init() {
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 50, 200);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Post-processing with bloom for cinematic look
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        1.5, 0.4, 0.85
    );
    composer.addPass(bloomPass);

    // Lighting
    const sun = new THREE.DirectionalLight(0xffffff, 1.0);
    sun.position.set(50, 100, 50);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    scene.add(sun);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    // ============ GAME SYSTEMS ============

    // 1. Island Generation with resources
    const island = new IslandGenerator(scene, renderer);

    // 2. Player Setup
    const player = new Player(scene, camera, renderer);

    // 3. Survival Stats
    const survivalStats = new SurvivalStats();
    // Start with decent resources
    survivalStats.addResource('food', 80);
    survivalStats.addResource('water', 70);

    // 4. Inventory System
    const inventory = new Inventory();
    inventory.addItem('wood', 5);
    inventory.addItem('stone', 3);

    // 5. Interaction System
    const interaction = new Interaction(scene, player.mesh, inventory);

    // 6. Crafting System
    const crafting = new Crafting(inventory);

    // 7. Quest Manager
    const questManager = new QuestManager();

    // 8. Wildlife System
    const wildlife = new WildlifeSystem(scene);

    // ============ HUD & UI ============

    // HUD Elements
    const healthBar = document.getElementById('healthBar');
    const hungerBar = document.getElementById('hungerBar');
    const thirstBar = document.getElementById('thirstBar');
    const craftingBtn = document.getElementById('crafting-btn');

    // Update HUD function
    const updateHUD = () => {
        const stats = survivalStats.stats;
        if (healthBar) healthBar.style.width = `${stats.health}%`;
        if (hungerBar) hungerBar.style.width = `${stats.hunger}%`;
        if (thirstBar) thirstBar.style.width = `${stats.thirst}%`;

        // Update crafting availability
        if (craftingBtn) {
            const axeAvailable = crafting._canCraft(crafting.recipes.axe);
            craftingBtn.disabled = !axeAvailable;
        }
    };

    // ============ GAME LOOP ============

    let prevTime = performance.now();
    const animate = () => {
        requestAnimationFrame(animate);

        const time = performance.now();
        const delta = (time - prevTime) / 1000;
        prevTime = time;

        // === SURVIVAL STATS DECAY ===
        survivalStats.update(delta);
        updateHUD();

        // === PLAYER UPDATE ===
        player.update(delta);

        // === WILDLIFE UPDATE ===
        wildlife.update(player.mesh.position);

        // === INTERACTION UPDATE ===
        interaction.update();

        // === QUEST UPDATE ===
        questManager.update();

        // === RENDER ===
        composer.render();
    };

    animate();

    // ============ CONTROLS ============

    // Pointer lock for FPS-style movement
    const controls = new PointerLockControls(camera, renderer.domElement);
    document.body.addEventListener('click', () => controls.lock());

    // Keyboard input
    const keys = { w: false, a: false, s: false, d: false, shift: false, space: false };
    window.addEventListener('keydown', (e) => {
        if (keys.hasOwnProperty(e.key)) keys[e.key] = true;
        if (e.key === 'e') interaction.tryInteract();
        if (e.key === 'c') {
            const available = crafting._canCraft(crafting.recipes.axe);
            if (available) crafting.craft('axe');
        }
        if (e.key === 'b') {
            console.log('Building mode toggled');
        }
        if (e.key === 'i') {
            console.log('Inventory opened');
        }
    });
    window.addEventListener('keyup', (e) => {
        if (keys.hasOwnProperty(e.key)) keys[e.key] = false;
    });

    // Mouse click for interaction
    renderer.domElement.addEventListener('click', () => {
        if (!controls.isLocked()) return;
        interaction.tryInteract();
    });

    // ============ RESPONSIVE RESIZE ============
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        composer.setSize(window.innerWidth, window.innerHeight);
    });
}

init();