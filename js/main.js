import { CarFactory } from './CarFactory.js';
import { runTest } from './AdjacentCount.js';

// --- Gas Engine ---
console.log("=== Gas Engine ===");
let car = CarFactory.createCar("Gas");
car.start();
car.accelerate();
car.accelerate();
car.brake();
car.stop();

// --- Electric Engine ---
console.log("\n=== Electric Engine ===");
car = CarFactory.createCar("Electric");
car.start();
car.accelerate();
car.accelerate();
car.stop();

// --- Hybrid Engine ---
console.log("\n=== Hybrid Engine ===");
car = CarFactory.createCar("Hybrid");
car.start();
car.accelerate();   // 20 -> electric
car.accelerate();   // 40 -> electric
car.accelerate();   // 60 -> gas (switch)
car.accelerate();   // 80 -> gas
car.brake();        // 60 -> gas
car.brake();        // 40 -> electric (switch)
car.stop();

// --- Replace Engine at Runtime ---
console.log("\n=== Replace Engine at Runtime ===");
car = CarFactory.createCar("Gas");
car.start();
car.accelerate();
CarFactory.replaceEngine(car, "Electric");
car.accelerate();
car.stop();

// --- Problem 2: Adjacent Count ---
console.log("\n=== Adjacent Count ===");
runTest([5, 3, 3, 5, 2, 4, 1], 10, true);
