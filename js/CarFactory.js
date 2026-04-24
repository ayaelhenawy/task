import { Car }            from './Car.js';
import { GasEngine }      from './GasEngine.js';
import { ElectricEngine } from './ElectricEngine.js';
import { HybridEngine }   from './HybridEngine.js';

export class CarFactory {
    static createCar(type) {
        return new Car(CarFactory.makeEngine(type));
    }

    static replaceEngine(car, type) {
        car.replaceEngine(CarFactory.makeEngine(type));
    }

    static makeEngine(type) {
        if (type === "Gas")      return new GasEngine();
        if (type === "Electric") return new ElectricEngine();
        return new HybridEngine();
    }
}
