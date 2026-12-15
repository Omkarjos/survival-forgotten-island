/**
 * MAIN ENTRY POINT - Phase 1
 * Initializes UI navigation, game engine, and loop.
 */

import { Game } from './game.js';

class App {
    constructor() {
        this.game = null;
        this.initUI();
    }

    initUI() {
        const btnStart = document.getElementById('btn-start');
        const btnControls = document.getElementById('btn-controls');
        const btnBack = document.getElementById('btn-back');

        const mainMenu = document.getElementById('main-menu');
        const controlsModal = document.getElementById('controls-modal');
        const loadingScreen = document.getElementById('loading-screen');
        const hud = document.getElementById('hud');
        const progressFill = document.getElementById('progress-fill');

        btnStart.addEventListener('click', () => {
            mainMenu.classList.add('hidden');
            loadingScreen.classList.remove('hidden');

            // Simulate loading progress for cinematic immersion
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 25;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    loadingScreen.classList.add('hidden');
                    hud.classList.remove('hidden');

                    // Initialize Three.js Game Engine
                    this.game = new Game();
                    this.game.start();
                }
                progressFill.style.width = `${progress}%`;
            }, 150);
        });

        btnControls.addEventListener('click', () => {
            mainMenu.classList.add('hidden');
            controlsModal.classList.remove('hidden');
        });

        btnBack.addEventListener('click', () => {
            controlsModal.classList.add('hidden');
            mainMenu.classList.remove('hidden');
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new App();
});
