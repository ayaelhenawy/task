import { IEngine } from './IEngine.js';

export class ElectricEngine extends IEngine {
    onStart()            { console.log("[ElectricEngine] Started"); }
    onStop()             { console.log("[ElectricEngine] Stopped"); }
    onSpeedChange(speed) { console.log(`[ElectricEngine] Speed: ${speed} km/h`); }
    getName()            { return "ElectricEngine"; }
}
