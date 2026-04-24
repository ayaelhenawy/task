import { IEngine }       from './IEngine.js';
import { GasEngine }     from './GasEngine.js';
import { ElectricEngine } from './ElectricEngine.js';

export class HybridEngine extends IEngine {
    constructor() {
        super();
        this.gas      = new GasEngine();
        this.electric = new ElectricEngine();
        this.active   = this.electric;
    }

    pick(speed) {
        return speed < 50 ? this.electric : this.gas;
    }

    onStart() {
        this.active = this.electric;
        console.log("[HybridEngine] Started (electric mode)");
        this.active.onStart();
    }

    onStop() {
        console.log("[HybridEngine] Stopped");
        this.active.onStop();
    }

    onSpeedChange(speed) {
        const next = this.pick(speed);
        if (next !== this.active) {
            console.log(`[HybridEngine] Switch: ${this.active.getName()} -> ${next.getName()} at ${speed} km/h`);
            this.active = next;
        }
        this.active.onSpeedChange(speed);
    }

    getName() { return "HybridEngine"; }
}
