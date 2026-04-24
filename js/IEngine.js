export class IEngine {
    onStart()            { throw new Error("Not implemented"); }
    onStop()             { throw new Error("Not implemented"); }
    onSpeedChange(speed) { throw new Error("Not implemented"); }
    getName()            { throw new Error("Not implemented"); }
}
