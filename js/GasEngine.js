import { IEngine } from './IEngine.js';

export class GasEngine extends IEngine {
    onStart()            { console.log("[GasEngine] Started"); }
    onStop()             { console.log("[GasEngine] Stopped"); }
    onSpeedChange(speed) { console.log(`[GasEngine] Speed: ${speed} km/h`); }
    getName()            { return "GasEngine"; }
}
