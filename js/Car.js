export class Car {
    constructor(engine) {
        this.engine  = engine;
        this.speed   = 0;
        this.running = false;
    }

    start() {
        this.running = true;
        console.log(`[Car] Start (${this.engine.getName()})`);
        this.engine.onStart();
    }

    stop() {
        this.running = false;
        this.speed   = 0;
        console.log("[Car] Stop");
        this.engine.onStop();
    }

    accelerate() {
        if (!this.running) { console.log("[Car] Not running"); return; }
        if (this.speed < 200) this.speed = Math.min(this.speed + 20, 200);
        console.log(`[Car] Speed: ${this.speed} km/h`);
        this.engine.onSpeedChange(this.speed);
    }

    brake() {
        if (!this.running) { console.log("[Car] Not running"); return; }
        if (this.speed > 0) this.speed = Math.max(this.speed - 20, 0);
        console.log(`[Car] Speed: ${this.speed} km/h`);
        this.engine.onSpeedChange(this.speed);
    }

    replaceEngine(newEngine) {
        console.log(`[Car] Replace: ${this.engine.getName()} -> ${newEngine.getName()}`);
        if (this.running) this.engine.onStop();
        this.engine = newEngine;
        if (this.running) this.engine.onStart();
    }
}
