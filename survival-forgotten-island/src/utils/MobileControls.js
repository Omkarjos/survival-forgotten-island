/**
 * MOBILE INPUT MANAGER (Phase 5)
 */

export class MobileControls {
    constructor() {
        this.container = document.getElementById('mobile-controls');
        this.stick = document.getElementById('joystick-stick');
        this.base = document.getElementById('joystick-base');

        this.isActive = false;
        this.dir = { x: 0, z: 0 };

        this.init();
    }

    init() {
        this.base.addEventListener('touchstart', (e) => this.start(e));
        window.addEventListener('touchmove', (e) => this.move(e));
        window.addEventListener('touchend', () => this.end());
    }

    start(e) {
        this.isActive = true;
    }

    move(e) {
        if (!this.isActive) return;
        const touch = e.touches[0];
        const rect = this.base.getBoundingClientRect();

        // Calculate joystick offset
        let x = touch.clientX - (rect.left + rect.width / 2);
        let z = touch.clientY - (rect.top + rect.height / 2);

        // Clamp
        const dist = Math.min(Math.sqrt(x*x + z*z), 40);
        const angle = Math.atan2(z, x);

        this.stick.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px)`;

        this.dir.x = (Math.cos(angle) * dist) / 40;
        this.dir.z = (Math.sin(angle) * dist) / 40;
    }

    end() {
        this.isActive = false;
        this.stick.style.transform = `translate(0, 0)`;
        this.dir = { x: 0, z: 0 };
    }
}
